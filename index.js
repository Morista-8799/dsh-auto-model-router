/**
 * dsh-auto-model-router — a virtual "Auto" provider whose models are the real
 * registered providers. Selecting `Auto / 腾讯云TokenHub` means: classify each
 * request and dispatch it to tencent-cloud using the classified route.
 *
 * Design (user's chosen path 1):
 *   - Register one provider `auto-router`, displayed as "Auto".
 *   - Its model list is derived from the live LLM registry: every other
 *     provider becomes a selectable "model" labelled with its display name.
 *   - `stream()` classifies the current task with a small configured model,
 *     resolves a route within the chosen provider, then forwards the request
 *     to that provider's real adapter.
 *   - No persona / system-prompt changes: the assistant's identity is DSH's
 *     own `{model}` variable, resolved from the real selection on each step.
 */

import { LlmAdapter } from '@deepseek-ai/dsh-llm'
import { createUserMessage, BlockAssembler } from '@deepseek-ai/dsh-llm'
import { extractTextContent } from '@deepseek-ai/dsh-llm/message'
import { deadline } from '@deepseek-ai/dsh-timeout'
import z from '@deepseek-ai/schemastery'

const SOURCE_KIND = 'dsh-auto-model-router'
const TIMEOUT_CODE = 'AUTO_ROUTER_CLASSIFIER_TIMEOUT'
const SELF_PROVIDER = 'auto-router'

const DOMAINS = ['coding', 'reasoning', 'writing', 'general', 'tool-heavy']
const EFFORTS = ['low', 'high', 'max']

export const name = 'dsh-auto-model-router'
export const inject = ['llm']

const routeSchema = z.object({
  provider: z.string(),
  model: z.string(),
  reasoningEffort: z.string(),
})

export const Config = z.object({
  enabled: z.boolean().default(true),
  // Classifier route: fixed, must be a real registered provider/model.
  classifier: z.object({
    provider: z.string().default('tencent-cloud'),
    model: z.string().default('hy4-flash'),
    maxOutputTokens: z.number().min(16).max(64).default(64),
    timeoutMs: z.number().min(100).max(30000).default(6000),
    maxInputBytes: z.number().min(256).default(12000),
    temperature: z.number().default(0),
    candidates: z.array(routeSchema).default([]),
  }),
  // Per-target-provider route rules: which real model to use for each domain/difficulty.
  fallbackModel: z.string().default('hy4-flash'),
  onClassifyFailure: z.string().default('fallback'), // fallback | error
  routes: z.array(z.object({
    when: z.object({
      domain: z.string(),
      difficulty: z.tuple([z.number(), z.number()]),
    }),
    use: z.string(), // model id within the selected target provider
  })).default([]),
  excludeModels: z.array(z.string()).default([]),
})

function clampInt(value, min, max, fallback) {
  const n = Number(value)
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.trunc(n))) : fallback
}

function resolveConfig(raw) {
  const c = raw ?? {}
  const candidates = (Array.isArray(c.classifier?.candidates) && c.classifier.candidates.length)
    ? c.classifier.candidates
    : [{ provider: c.classifier?.provider || 'tencent-cloud', model: c.classifier?.model || 'hy4-flash' }]
  return {
    enabled: c.enabled !== false,
    classifier: {
      candidates: candidates.map(x => ({ provider: x.provider, model: x.model })),
      maxOutputTokens: clampInt(c.classifier?.maxOutputTokens, 16, 64, 64),
      timeoutMs: clampInt(c.classifier?.timeoutMs, 100, 30000, 6000),
      maxInputBytes: clampInt(c.classifier?.maxInputBytes, 256, 1024 * 1024, 12000),
      temperature: typeof c.classifier?.temperature === 'number' ? c.classifier.temperature : 0,
    },
    fallbackModel: c.fallbackModel || 'hy4-flash',
    onClassifyFailure: c.onClassifyFailure === 'error' ? 'error' : 'fallback',
    routes: Array.isArray(c.routes) ? c.routes.filter(r => r?.when && typeof r.use === 'string') : [],
    excludeModels: Array.isArray(c.excludeModels) ? c.excludeModels : [],
  }
}

function classifierSystemPrompt() {
  return [
    'You are a task classifier. Output ONLY one JSON object, no prose, no Markdown fences.',
    'Schema: {"domain":"coding|reasoning|writing|general|tool-heavy","difficulty":1,"clarity":"high|medium|low","effort":"low|high|max","reason":"short"}',
    'difficulty: 1-2 trivial, 3 moderate, 4-5 hard/long-horizon.',
    'clarity: high = self-contained; low = vague pronouns ("it/this/XX") depending on earlier turns.',
    'effort: low for trivial/vague, high for moderate, max for hard architecture/deep reasoning.',
    `Allowed domains: ${DOMAINS.join(', ')}. Allowed efforts: ${EFFORTS.join(', ')}.`,
    'Judge ONLY the supplied task text; do not answer the task.',
  ].join('\n')
}

function buildInput(messages) {
  const parts = []
  for (const m of messages || []) {
    const content = m?.content
    if (!Array.isArray(content)) continue
    for (const block of content) {
      if (block?.type === 'text') parts.push(String(block.text ?? '').slice(0, 4000))
      else if (block?.type === 'image' && block.attachment) {
        const a = block.attachment
        parts.push(`[image: ${a.name ?? 'unnamed'}, ${a.mediaType}, ${a.bytes}B, ${a.width}x${a.height}]`)
      } else if (block?.type === 'file' && block.attachment) {
        parts.push(`[file: ${block.attachment.name}, ${block.attachment.bytes}B]`)
      }
    }
  }
  return parts.join('\n').slice(0, 12000) || '(no text)'
}

function parseOutput(text) {
  if (typeof text !== 'string') return undefined
  let s = text.trim()
  const fenced = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(s)
  if (fenced) s = fenced[1].trim()
  const a = s.indexOf('{'), b = s.lastIndexOf('}')
  if (a < 0 || b <= a) return undefined
  let obj
  try { obj = JSON.parse(s.slice(a, b + 1)) } catch { return undefined }
  if (!DOMAINS.includes(obj.domain)) return undefined
  const difficulty = Number(obj.difficulty)
  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5) return undefined
  return {
    domain: obj.domain,
    difficulty,
    clarity: ['high', 'medium', 'low'].includes(obj.clarity) ? obj.clarity : 'medium',
    effort: EFFORTS.includes(obj.effort) ? obj.effort : undefined,
    reason: typeof obj.reason === 'string' ? obj.reason.slice(0, 200) : '',
  }
}

function pickModel(config, classification, targetProvider) {
  for (const rule of config.routes) {
    if (rule.when.domain !== classification.domain) continue
    const [lo, hi] = rule.when.difficulty.map(Number)
    if (classification.difficulty < lo || classification.difficulty > hi) continue
    if (config.excludeModels.includes(rule.use)) continue
    return rule.use
  }
  return config.fallbackModel
}

export function apply(ctx, rawConfig) {
  const config = resolveConfig(rawConfig)
  if (!config.enabled) return

  class AutoRouterAdapter extends LlmAdapter {
    providerInfo(provider) {
      return { id: provider, name: provider === SELF_PROVIDER ? 'Auto' : provider }
    }

    async listModels(provider) {
      if (provider !== SELF_PROVIDER) return []
      const providers = ctx.llm.listProviders().filter(p => p.id !== SELF_PROVIDER)
      return providers.map(p => ({ provider: SELF_PROVIDER, id: p.id, name: p.name }))
    }

    async resolveModel(provider, model, signal) {
      // DSH validates that provider/id mirror the request exactly: the Auto
      // adapter must describe its own virtual model, not the real provider's
      // metadata (that would fail INVALID_MODEL_INFO). The model id here is a
      // target provider id; show that provider's display name as the label.
      let name = model
      if (provider === SELF_PROVIDER) {
        const found = ctx.llm.listProviders().find(p => p.id === model)
        if (found) name = found.name
      }
      const info = { provider, id: model, name }
      // Compaction needs a positive contextWindow before it will switch to a
      // route. Borrow the real capacity from the target provider's fallback
      // model so the virtual route is serviceable.
      if (provider === SELF_PROVIDER) {
        let capacity = 0
        try {
          const real = await ctx.llm.resolveModelInfo(model, config.fallbackModel, signal)
          if (real?.context?.contextWindow > 0) {
            capacity = real.context.contextWindow
            info.context = real.context
          }
          if (real?.reasoning) info.reasoning = real.reasoning
        } catch { /* try the first advertised model below */ }
        if (!capacity) {
          try {
            const models = await ctx.llm.listModels(model)
            for (const m of models) {
              try {
                const real = await ctx.llm.resolveModelInfo(model, m.id, signal)
                if (real?.context?.contextWindow > 0) {
                  capacity = real.context.contextWindow
                  info.context = real.context
                  break
                }
              } catch { /* next */ }
            }
          } catch { /* leave unset */ }
        }
        if (!capacity) {
          // Conservative fallback: virtually all current provider models are 1M.
          info.context = { contextWindow: 1000000 }
        }
      }
      return info
    }

    async *classify(messages, signal) {
      for (const candidate of config.classifier.candidates) {
        try {
          using d = deadline(signal, config.classifier.timeoutMs, TIMEOUT_CODE)
          const call = await ctx.llm.prepareCall({
            provider: candidate.provider,
            model: candidate.model,
            maxTokens: config.classifier.maxOutputTokens,
            temperature: config.classifier.temperature,
          }, d.signal)
          const msg = createUserMessage({
            content: [{ type: 'text', text: buildInput(messages) }],
            source: { kind: SOURCE_KIND },
          })
          const assembler = new BlockAssembler()
          for await (const chunk of call.stream({
            ...call.config,
            messages: [msg],
            system: classifierSystemPrompt(),
            signal: d.signal,
          })) {
            d.signal.throwIfAborted()
            assembler.push(chunk)
          }
          d.signal.throwIfAborted()
          const text = extractTextContent(assembler.blocks(), { separator: '\n' })
          const parsed = parseOutput(text)
          if (parsed) return parsed
        } catch {
          if (signal?.aborted) return undefined
          // try next candidate
        }
      }
      return undefined
    }

    async *stream(options) {
      const targetProvider = options.model // "model" is actually the target provider id
      if (!targetProvider || targetProvider === SELF_PROVIDER) {
        throw new Error('dsh-auto-model-router: no target provider selected')
      }

      const classification = await (async () => {
        let result
        for await (const value of this.classify(options.messages, options.signal)) {
          result = value
        }
        return result
      })()

      let modelId
      let effort
      if (classification) {
        modelId = pickModel(config, classification, targetProvider)
        effort = classification.effort
      } else {
        if (config.onClassifyFailure === 'error') {
          throw new Error('dsh-auto-model-router: classification failed')
        }
        modelId = config.fallbackModel
      }

      // Honor only efforts the target model declares.
      let reasoningEffort
      if (effort) {
        try {
          const info = await ctx.llm.resolveModelInfo(targetProvider, modelId, options.signal)
          const efforts = (info?.reasoning?.efforts || []).map(e => String(e.id))
          if (efforts.includes(effort)) reasoningEffort = effort
        } catch { /* omit effort if capability cannot be resolved */ }
      }

      // Identity: append a runtime fact naming the ACTUAL model serving this
      // request, so "what model are you" is answered truthfully. This mirrors
      // dsh-agent-names' approach (append context, never rewrite persona):
      // DSH's fixed opener and the persona {{model}} variable stay untouched;
      // we only add one short line at the end of THIS request's system text.
      // The classifier system lives only inside classify(), so nothing leaks.
      const identityLine = `Runtime fact: the model actually serving this request is "${modelId}" on provider "${targetProvider}". If asked which model you are, identify yourself with that exact name (do not substitute a family name like "DeepSeek").`
      const realSystem = typeof options.system === 'string' && options.system.length
        ? `${options.system}\n\n${identityLine}`
        : identityLine

      const realOptions = {
        ...options,
        provider: targetProvider,
        model: modelId,
        system: realSystem,
        ...reasoningEffort ? { reasoningEffort } : {},
      }

      for await (const chunk of ctx.llm.stream(realOptions)) {
        if (options.signal?.aborted) break
        yield chunk
      }
    }
  }

  const handle = ctx.llm.registerAdapter([SELF_PROVIDER], new AutoRouterAdapter())
  ctx.effect(() => () => handle(), 'auto-router.adapter()')
}
