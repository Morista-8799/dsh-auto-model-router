/**
 * dsh-auto-model-router — per-turn classification and cost-aware model routing.
 *
 * Design red lines (see README):
 *   - Never touch persona / system-prompt identity. `{provider}` and `{model}`
 *     are resolved by DSH itself from modelSelection, so the assistant always
 *     reports the model that actually did the work.
 *   - Change the real route only through `agent.model.select()` before step
 *     preparation, using an `agent.runMaintenance()` gate.
 *   - No temperature / maxTokens / stop overrides (no supported API).
 */

import { createUserMessage, BlockAssembler } from '@deepseek-ai/dsh-llm'
import { extractTextContent } from '@deepseek-ai/dsh-llm/message'
import { deadline, timeoutOf } from '@deepseek-ai/dsh-timeout'
import { brandString } from '@deepseek-ai/dsh-brand'
import z from '@deepseek-ai/schemastery'

/** Module augmentation equivalent for the error/message source kind. */
const SOURCE_KIND = 'dsh-auto-model-router'
const CLASSIFIER_TIMEOUT_CODE = 'AUTO_ROUTER_CLASSIFIER_TIMEOUT'

const DOMAINS = ['coding', 'reasoning', 'writing', 'general', 'tool-heavy']
const CLARITIES = ['high', 'medium', 'low']
const EFFORTS = ['low', 'high', 'max']

export const name = 'dsh-auto-model-router'
export const inject = ['llm']

const routeSchema = z.object({
  provider: z.string(),
  model: z.string(),
  reasoningEffort: z.string().optional(),
})

export const Config = z.object({
  enabled: z.boolean().default(true),
  classifier: z.object({
    candidates: z.array(routeSchema).min(1),
    maxOutputTokens: z.number().min(16).max(64).default(64),
    timeoutMs: z.number().min(100).max(30000).default(6000),
    maxInputBytes: z.number().min(256).default(12000),
    temperature: z.number().default(0),
  }),
  fallback: routeSchema,
  onClassifyFailure: z.string().default('ask'), // ask | fallback | keep
  askTimeoutMs: z.number().min(1000).default(60000),
  routes: z.array(z.object({
    when: z.object({
      domain: z.string(),
      difficulty: z.tuple([z.number(), z.number()]),
      clarity: z.string().optional(),
    }),
    use: routeSchema,
  })).default([]),
  switching: z.object({
    stickyTurns: z.number().min(0).default(3),
    sameProviderPreferred: z.boolean().default(true),
  }).default({}),
  delegation: z.object({
    enabled: z.boolean().default(false),
    // Delegate route for the flash "implementation" child. Kept in config, not
    // classifier output, so model choice stays deterministic and auditable.
    route: routeSchema,
    toolName: z.string().default('subagent'),
    // Only inject the guidance for these domains.
    domains: z.array(z.string()).default(['coding']),
    minDifficulty: z.number().min(1).max(5).default(3),
  }).default({}),
  excludeModels: z.array(z.string()).default([]),
})

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const key of Object.keys(value)) deepFreeze(value[key])
    Object.freeze(value)
  }
  return value
}

/** Normalize config into a validated, immutable policy object. */
function resolveConfig(raw) {
  const config = raw ?? {}
  const candidates = Array.isArray(config.classifier?.candidates) && config.classifier.candidates.length
    ? config.classifier.candidates
    : [{ provider: 'tencent-cloud', model: 'hy4-flash' }]
  const fallback = config.fallback ?? candidates[0]
  if (!fallback?.provider || !fallback?.model) throw new Error('dsh-auto-model-router: fallback requires provider and model')
  const routes = Array.isArray(config.routes) ? config.routes : []
  return deepFreeze({
    enabled: config.enabled !== false,
    classifier: {
      candidates: candidates.map(c => ({ provider: c.provider, model: c.model })),
      maxOutputTokens: clampInt(config.classifier?.maxOutputTokens, 16, 64, 64),
      timeoutMs: clampInt(config.classifier?.timeoutMs, 100, 30000, 6000),
      maxInputBytes: clampInt(config.classifier?.maxInputBytes, 256, 1024 * 1024, 12000),
      temperature: typeof config.classifier?.temperature === 'number' ? config.classifier.temperature : 0,
    },
    fallback: { provider: fallback.provider, model: fallback.model },
    onClassifyFailure: ['ask', 'fallback', 'keep'].includes(config.onClassifyFailure) ? config.onClassifyFailure : 'ask',
    askTimeoutMs: clampInt(config.askTimeoutMs, 1000, 600000, 60000),
    routes: routes.filter(r => r?.when && r?.use?.provider && r?.use?.model),
    switching: {
      stickyTurns: clampInt(config.switching?.stickyTurns, 0, 100, 3),
      sameProviderPreferred: config.switching?.sameProviderPreferred !== false,
    },
    delegation: {
      enabled: config.delegation?.enabled === true && !!config.delegation?.route?.provider && !!config.delegation?.route?.model,
      route: config.delegation?.route
        ? { provider: config.delegation.route.provider, model: config.delegation.route.model }
        : undefined,
      toolName: config.delegation?.toolName || 'subagent',
      domains: Array.isArray(config.delegation?.domains) ? config.delegation.domains : ['coding'],
      minDifficulty: clampInt(config.delegation?.minDifficulty, 1, 5, 3),
    },
    excludeModels: Array.isArray(config.excludeModels) ? config.excludeModels : [],
  })
}

function clampInt(value, min, max, fallback) {
  const n = Number(value)
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.trunc(n))) : fallback
}

/** Build the classifier's system prompt. Pure text, no identity claims. */
function classifierSystemPrompt(config) {
  return [
    'You are a task classifier. Output ONLY one JSON object, no prose, no Markdown fences.',
    'Schema: {"domain":"coding|reasoning|writing|general|tool-heavy","difficulty":1,"clarity":"high|medium|low","effort":"low|high|max","reason":"short"}',
    'difficulty: 1-2 trivial, 3 moderate, 4-5 hard/long-horizon.',
    'clarity: high = self-contained instruction; medium = some context needed; low = vague pronouns like "it/this/XX", depends on previous turns.',
    'effort: low for trivial or vague tasks, high for moderate, max for hard architecture/deep reasoning.',
    `Allowed domains: ${DOMAINS.join(', ')}. Allowed efforts: ${EFFORTS.join(', ')}.`,
    'Judge ONLY the supplied task text; do not answer the task.',
  ].join('\n')
}

/** Extract text + attachment metadata; never include image/file bytes. */
function buildClassifierInput(message, contextLines) {
  const blocks = Array.isArray(message?.content) ? message.content : []
  const parts = []
  for (const block of blocks) {
    if (block?.type === 'text') parts.push(String(block.text ?? '').slice(0, 4000))
    else if (block?.type === 'image' && block.attachment) {
      const a = block.attachment
      parts.push(`[image attachment: name=${a.name ?? 'unnamed'}, mediaType=${a.mediaType}, bytes=${a.bytes}, ${a.width}x${a.height}]`)
    } else if (block?.type === 'file' && block.attachment) {
      const a = block.attachment
      parts.push(`[file attachment: name=${a.name}, bytes=${a.bytes}]`)
    }
  }
  const goal = contextLines?.goal
  const history = contextLines?.history
  let input = ''
  if (goal) input += `Goal objective: ${goal.objective}\nGoal round: ${goal.round}\n`
  if (history?.length) input += `Recent context:\n${history.join('\n')}\n`
  input += `Task text:\n${parts.join('\n') || '(no text)'}`
  return input
}

/** Strictly parse one classifier JSON output; tolerate code fences. */
function parseClassifierOutput(text) {
  if (typeof text !== 'string') return undefined
  let s = text.trim()
  const fenced = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(s)
  if (fenced) s = fenced[1].trim()
  const start = s.indexOf('{')
  const end = s.lastIndexOf('}')
  if (start < 0 || end <= start) return undefined
  let obj
  try { obj = JSON.parse(s.slice(start, end + 1)) } catch { return undefined }
  if (!DOMAINS.includes(obj.domain)) return undefined
  const difficulty = Number(obj.difficulty)
  if (!Number.isInteger(difficulty) || difficulty < 1 || difficulty > 5) return undefined
  const clarity = CLARITIES.includes(obj.clarity) ? obj.clarity : 'medium'
  const effort = EFFORTS.includes(obj.effort) ? obj.effort : undefined
  if (typeof obj.reason !== 'string' || obj.reason.length > 200) return undefined
  return { domain: obj.domain, difficulty, clarity, effort, reason: obj.reason }
}

/** Resolve a route from config; returns undefined when no rule matches. */
function resolveRoute(config, classification) {
  if (!classification) return undefined
  for (const rule of config.routes) {
    const when = rule.when
    if (when.domain !== classification.domain) continue
    const range = when.difficulty
    if (Array.isArray(range) && range.length === 2) {
      const [lo, hi] = range.map(Number)
      if (classification.difficulty < lo || classification.difficulty > hi) continue
    }
    if (when.clarity && when.clarity !== classification.clarity) continue
    return rule.use
  }
  return undefined
}

function sameRoute(a, b) {
  return a && b && a.provider === b.provider && a.model === b.model && a.reasoningEffort === b.reasoningEffort
}

/** Tier for cost-aware switching: 1 = flash/low, 2 = flagship/high. */
function tierOf(modelId) {
  const id = String(modelId || '').toLowerCase()
  if (/flash|m3\.1|qwen3\.[0-9]+-[0-9]+b|9b|27b|35b/.test(id)) return 1
  return 2
}

/**
 * Decide whether switching is worth it. Returns { select, effort }.
 * - Same tier -> don't switch (protects KV cache).
 * - Cross tier -> switch, preferring the same provider.
 * - Sticky window after a switch -> don't switch again.
 */
function decideSwitch(config, state, current, target, classification) {
  const now = state.turn
  if (state.lastSwitchTurn !== undefined && now - state.lastSwitchTurn < config.switching.stickyTurns) {
    return undefined
  }
  const from = current ?? {}
  const to = target ?? config.fallback
  if (sameRoute(from, to)) return undefined
  const fromTier = tierOf(from.model)
  const toTier = tierOf(to.model)
  if (fromTier === toTier) return undefined
  if (config.switching.sameProviderPreferred && from.provider && to.provider !== from.provider) {
    // Cross-provider switch loses replayState; keep current unless this is a
    // clear high->low downgrade (saves real money on a long run).
    if (!(fromTier === 2 && toTier === 1)) return undefined
  }
  return to
}

/** Read a bounded recent-user-message summary + goal context for the classifier. */
function readClassifierContext(agent, ctx) {
  try {
    const goalService = ctx.get('goals')
    const view = goalService?.get?.(agent)
    const goal = view && view.objective
      ? { objective: view.objective, round: view.roundsStarted ?? 0 }
      : undefined
    const events = Array.isArray(agent?.session?.events) ? agent.session.events : []
    const history = []
    for (let i = events.length - 1; i >= 0 && history.length < 3; i--) {
      const event = events[i]
      if (event?.type !== 'user/message') continue
      const m = event.data
      if (!m || m.source?.kind === 'model-selection' || m.source?.form === 'snapshot') continue
      const text = extractTextContent?.(m.content, { separator: ' ' }) ?? ''
      if (text) history.unshift(`- ${String(text).slice(0, 300)}`)
    }
    return { goal, history }
  } catch {
    return {}
  }
}

/** Call one classifier candidate and return parsed classification. */
async function classifyWithCandidate(ctx, config, candidate, input, signal) {
  using callDeadline = deadline(signal, config.classifier.timeoutMs, CLASSIFIER_TIMEOUT_CODE)
  const call = await ctx.llm.prepareCall({
    provider: candidate.provider,
    model: candidate.model,
    maxTokens: config.classifier.maxOutputTokens,
    temperature: config.classifier.temperature,
  }, callDeadline.signal)
  const message = createUserMessage({
    content: [{ type: 'text', text: input }],
    source: { kind: SOURCE_KIND },
  })
  const options = {
    ...call.config,
    messages: [message],
    system: classifierSystemPrompt(config),
    signal: callDeadline.signal,
  }
  const assembler = new BlockAssembler()
  for await (const chunk of call.stream(options)) {
    callDeadline.signal.throwIfAborted()
    assembler.push(chunk)
  }
  callDeadline.signal.throwIfAborted()
  const finish = assembler.finish
  if (finish?.kind === 'error' || finish?.kind === 'aborted') throw new Error(finish.failure?.message || 'classifier failed')
  const text = extractTextContent(assembler.blocks(), { separator: '\n' })
  const parsed = parseClassifierOutput(text)
  if (!parsed) throw new Error('classifier output not parseable')
  return parsed
}

/** Ask the user what to do after all classifier candidates failed. */
async function askOnFailure(ctx, agent, config, signal) {
  const userQuestions = ctx.get('userQuestions')
  if (!userQuestions) return 'fallback'
  try {
    using askDeadline = deadline(signal, config.askTimeoutMs, 'AUTO_ROUTER_ASK_TIMEOUT')
    const answer = await userQuestions.ask({
      agent,
      signal: askDeadline.signal,
      questions: [{
        id: 'router-failure',
        question: '自动模型分类失败，本次请选择如何处理？',
        header: '模型路由',
        options: [
          { label: '用兜底模型', description: `继续，使用 ${config.fallback.provider}/${config.fallback.model}` },
          { label: '保持当前模型', description: '不改变当前会话模型' },
          { label: '重试分类', description: '再试一次分类器候选' },
        ],
      }],
    })
    const picked = answer?.answers?.[0]
    if (picked?.custom) return 'retry'
    if (picked?.selected?.includes('保持当前模型')) return 'keep'
    if (picked?.selected?.includes('重试分类')) return 'retry'
    return 'fallback'
  } catch (error) {
    if (timeoutOf?.(signal, 'AUTO_ROUTER_ASK_TIMEOUT')) return 'fallback'
    return 'fallback'
  }
}

/** Validate a route against live LLM capabilities; return a safe selection. */
async function validateRoute(ctx, route, effort, signal) {
  if (!route?.provider || !route?.model) return undefined
  const llm = ctx.llm
  if (llm?.resolveCallConfig) {
    try {
      const config = { provider: route.provider, model: route.model }
      if (effort) config.reasoningEffort = brandString(effort)
      await llm.resolveCallConfig(config, signal)
    } catch {
      return undefined // unsupported route or effort -> caller falls back
    }
  }
  return {
    provider: route.provider,
    model: route.model,
    ...effort ? { reasoningEffort: brandString(effort) } : {},
  }
}

export function apply(ctx, rawConfig) {
  const config = resolveConfig(rawConfig)
  if (!config.enabled) return

  // Per-agent state. Kept on the plugin effect so unload clears everything.
  ctx.effect(() => {
    const states = new Map()
    const disposers = new Map()

    ctx.on('agent/created', ({ agent }) => {
      const state = { turn: 0, lastSwitchTurn: undefined, classification: undefined, delegateHint: undefined }
      states.set(agent.id, state)

      const disposeAgent = agent.ctx.effect(() => {
        // Optional task-level delegation guidance. This is NOT identity: it only
        // tells the model how to split an already-classified complex coding task.
        // DSH's own `{model}` variable stays untouched, so identity stays truthful.
        if (config.delegation.enabled && agent.ctx.systemPrompt) {
          agent.ctx.systemPrompt.section({
            name: 'auto-router:delegation',
            order: 9000,
            text: () => {
              const hint = state.delegateHint
              if (!hint) return ''
              const d = config.delegation.route
              const effort = hint.effort ? `, reasoning_effort: "${hint.effort}"` : ''
              return [
                `For this turn, first settle the design/architecture with your current model, then delegate concrete implementation to the "${config.delegation.toolName}" tool using provider: "${d.provider}", model: "${d.model}"${effort}.`,
                'Let the child write the actual code while you keep the overall plan; collect its result before finalizing.',
              ].join('\n')
            },
          })
        }

        agent.ctx.on('agent/inbox/inserted', ({ message }) => {
          // Only route genuine user turns (ordinary or goal continuation),
          // never internal notices/context injections.
          const kind = message?.source?.kind
          if (kind !== 'user' && kind !== 'goal') return

          try {
            // Claim the idle phase synchronously so the driver waits for us.
            agent.runMaintenance(async (signal) => {
              if (signal.aborted) return
              state.turn += 1
              const context = readClassifierContext(agent, ctx)
              const input = buildClassifierInput(message, context)

              let classification
              let lastError
              for (const candidate of config.classifier.candidates) {
                try {
                  classification = await classifyWithCandidate(ctx, config, candidate, input, signal)
                  break
                } catch (error) {
                  if (signal.aborted) return
                  lastError = error
                }
              }

              let policy = config.onClassifyFailure
              if (!classification && policy === 'ask' && lastError) {
                const answer = await askOnFailure(ctx, agent, config, signal)
                if (answer === 'retry') {
                  for (const candidate of config.classifier.candidates) {
                    try {
                      classification = await classifyWithCandidate(ctx, config, candidate, input, signal)
                      break
                    } catch { /* next candidate */ }
                  }
                  policy = classification ? 'fallback' : 'fallback'
                } else if (answer === 'keep') {
                  policy = 'keep'
                }
              }

              let target
              let effort
              if (classification) {
                state.classification = classification
                const ruleRoute = resolveRoute(config, classification)
                const chosen = ruleRoute ?? config.fallback
                effort = classification.effort
                // Low clarity: avoid models the user observed to spin on vague tasks.
                if (classification.clarity === 'low' && config.excludeModels.includes(chosen.model)) {
                  effort = 'low'
                }
                target = chosen

                // Delegation hint is independent of whether we switch the main
                // model: a flagship may already be current, yet still need to
                // hand implementation to a flash child.
                if (config.delegation.enabled && config.delegation.domains.includes(classification.domain)
                    && classification.difficulty >= config.delegation.minDifficulty) {
                  state.delegateHint = { effort: effort === 'low' ? undefined : effort }
                } else {
                  state.delegateHint = undefined
                }
              } else if (policy === 'fallback') {
                target = config.fallback
                state.delegateHint = undefined
              } else if (policy === 'keep') {
                return
              } else {
                // Strict mode: invalid route/classification is a configuration
                // error; surface it instead of silently routing to a cheap model.
                throw new Error(`dsh-auto-model-router: classification failed (${lastError?.message ?? 'unknown'})`)
              }

              const current = agent.model?.current?.()
              const should = decideSwitch(config, state, current, target, classification)
              if (should) {
                const selection = await validateRoute(ctx, should, effort, signal)
                if (!selection) {
                  // Route invalid -> hard error per policy.
                  throw new Error(`dsh-auto-model-router: route ${should.provider}/${should.model} is not available`)
                }
                agent.model.select(selection)
                state.lastSwitchTurn = state.turn
              }
            })
          } catch (error) {
            // If the agent is not idle (e.g. a steering message arrived mid-run)
            // maintenance cannot be claimed; skip routing for that message.
            if (String(error?.message || '').includes('already')) return
            ctx.logger?.warn?.('auto-model-router: routing skipped: %s', error?.message)
          }
        })
      })

      disposers.set(agent.id, disposeAgent)
    })

    return () => {
      for (const dispose of disposers.values()) {
        try { dispose() } catch { /* ignore */ }
      }
      disposers.clear()
      states.clear()
    }
  }, 'auto-model-router.agents()')
}
