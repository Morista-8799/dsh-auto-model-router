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
 *   - No persona changes: only routed requests receive the actual provider and
 *     model facts, with answers to identity questions in the user's language.
 */

import { LlmAdapter } from '@deepseek-ai/dsh-llm'
import { createUserMessage, BlockAssembler } from '@deepseek-ai/dsh-llm'
import { extractTextContent } from '@deepseek-ai/dsh-llm/message'
import { deadline } from '@deepseek-ai/dsh-timeout'
import z from '@deepseek-ai/schemastery'
import { lookupPrice } from './prices.js'
import { pathToFileURL } from 'node:url'

const fs = process.getBuiltinModule?.('node:fs') || (await import('node:fs')).default
const nodePath = process.getBuiltinModule?.('node:path') || (await import('node:path')).default
const nodeOs = process.getBuiltinModule?.('node:os') || (await import('node:os')).default

/** Canonical price catalogue cross-reference — loaded at module init time. */
const CATALOG_PATH = nodePath.join(nodePath.dirname(new URL(import.meta.url).pathname), 'docs', 'official-model-catalog.json')
let _catalogCache = null

function buildCatalogMap() {
  if (_catalogCache) return _catalogCache
  try {
    const raw = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'))
    const map = new Map()
    for (const publisher of raw.publishers || []) {
      for (const model of publisher.models || []) {
        if (model.state !== 'api_id_confirmed') continue
        const pricing = model.pricing
        if (!pricing) continue
        const primaryCurrency = pricing.currency || (pricing.currencies && pricing.currencies[0]?.currency) || 'CNY'
        const isCny = primaryCurrency === 'CNY' || pricing.c?.toLowerCase?.() === 'cny'
        let inputPrice = NaN, cachedPrice = NaN, outputPrice = NaN
        if (pricing.base) {
          inputPrice = pricing.base.input; cachedPrice = pricing.base.cached_input ?? null; outputPrice = pricing.base.output
        } else if (pricing.input_tiers) {
          let minInput = Infinity, minCached = Infinity, minOut = Infinity
          for (const t of pricing.input_tiers) {
            if (t.input < minInput) { minInput = t.input; minCached = t.cached_input ?? Infinity; minOut = t.output }
          }
          inputPrice = minInput; cachedPrice = minCached; outputPrice = minOut
        } else if (pricing.periods) {
          const offPeak = pricing.periods.off_peak || pricing.periods.peak
          const peak = pricing.periods.peak || pricing.periods.off_peak
          if (offPeak?.input < peak?.input) {
            inputPrice = offPeak.input; cachedPrice = offPeak.cached_input ?? null; outputPrice = offPeak.output
          } else {
            inputPrice = peak.input; cachedPrice = peak.cached_input ?? null; outputPrice = peak.output
          }
        }
        if (isNaN(inputPrice) || isNaN(outputPrice)) continue
        if (cachedPrice == null) cachedPrice = inputPrice * 0.1
        if (!isCny && pricing.currencies) {
          const cnyEntry = pricing.currencies.find(c => c.currency === 'CNY')
          if (cnyEntry) { inputPrice = cnyEntry.input; cachedPrice = cnyEntry.cached_input ?? inputPrice * 0.1; outputPrice = cnyEntry.output }
        }
        map.set(model.model.toLowerCase(), {
          sourcePublisher: publisher.publisher,
          cnyBase: { input: inputPrice, cached: cachedPrice, output: outputPrice },
        })
      }
    }
    _catalogCache = map
    return map
  } catch (e) {
    console.warn('[catalog-price] Failed to load official price catalogue:', e.message)
    return null
  }
}

/**
 * Look up a model's canonical CNY price against the official catalog, by ID
 * alone — completely independent of provider name.
 */
function resolveByModelId(modelId) {
  const map = buildCatalogMap()
  if (!map) return null
  const key = String(modelId).toLowerCase().trim()
  if (!key) return null
  const direct = map.get(key)
  if (direct) return { ...direct.cnyBase, sourcePublisher: direct.sourcePublisher }
  const cleanKey = key.replace(/^[\w\-]+\//, '')
  if (cleanKey.length < 4) return null
  const cleanMatch = map.get(cleanKey)
  if (cleanMatch) return { ...cleanMatch.cnyBase, sourcePublisher: cleanMatch.sourcePublisher }
  for (const [idx, info] of map.entries()) {
    const cleanIdx = idx.replace(/^[\w\-]+\//, '')
    if ((cleanKey.includes(cleanIdx) || cleanIdx.includes(cleanKey)) && cleanKey.length > 4) {
      return { ...info.cnyBase, sourcePublisher: info.sourcePublisher }
    }
  }
  return null
}

const SOURCE_KIND = 'dsh-auto-model-router'
const TIMEOUT_CODE = 'AUTO_ROUTER_CLASSIFIER_TIMEOUT'
const SELF_PROVIDER = 'auto-router'

const DOMAINS = ['coding', 'reasoning', 'writing', 'general', 'tool-heavy']
const EFFORTS = ['low', 'high', 'max']
const FEATURES = ['image', 'drawing', 'extraction', 'long-context', 'realtime', 'cheap']

/**
 * Capability tags — the heart of "different jobs -> different models".
 * Each tag is an ordered list of model-id patterns (lowercase substring).
 * resolveModelInChannel picks the first pattern a channel actually offers,
 * using version-aware selection (1214 > 1017). Data basis: Artificial Analysis,
 * DataLearner, LMArena WebDev, Design Arena, Vibe Code Bench (2026-12-16).
 */
const DEFAULT_TAGS = {
  // --- domain tags ---
  'coding-fast': ['deepseek-flash', 'deepseek-v4.1-flash', 'glm-5.3-flash', 'mimo-v2.6-flash', 'hy4-flash', 'glm-5.3', 'flash'],
  'coding-deep': ['deepseek-v4-pro', 'glm-5.4', 'minimax-m4', 'mimo-v2.6-pro', 'hy4', 'qwen4-max'],
  'reasoning': ['minimax-m4', 'deepseek-v4.1-flash', 'mimo-v2.6-pro', 'glm-5.4', 'deepseek-v4-pro', 'qwen4-max'],
  'writing': ['kimi-k3.1-pro', 'glm-5.4', 'minimax-m4', 'kimi-k3', 'deepseek-v4.1-flash'],
  // Value tags: smaller tasks choose by price among these otherwise-sufficient
  // candidates, instead of paying for the strongest model on every request.
  'reasoning-value': ['deepseek-flash', 'deepseek-v4.1-flash', 'hy4-flash', 'glm-5.3-flash', 'mimo-v2.6-pro', 'hy4', 'minimax-m4'],
  'writing-value': ['deepseek-flash', 'deepseek-v4.1-flash', 'hy4-flash', 'glm-5.3-flash', 'mimo-v2.6-flash', 'hy4', 'minimax-m4'],
  // Tool-driven work is mostly retrieval/edit/verify, not reasoning: cheap and
  // fast wins. MiniMax-M4 belongs to 'drawing'/'reasoning', never here — paying
  // flagship prices to copy files was the T1 regression this ordering fixes.
  'tool': ['hy4-flash', 'deepseek-flash', 'deepseek-v4.1-flash', 'glm-5.3-flash', 'mimo-v2.6-flash', 'mimo-v2.6-pro', 'hy4'],
  // Fetch/download/copy/rename/verify existing assets (icons, datasets, files).
  // A hard CHEAP requirement: never upgrade by difficulty, never draw.
  'extraction': ['hy4-flash', 'deepseek-flash', 'glm-5.3-flash', 'deepseek-v4.1-flash', 'mimo-v2.6-flash', 'flash'],
  'general': ['hy4-flash', 'glm-5.3-flash', 'deepseek-v4.1-flash', 'mimo-v2.6-flash'],
  // --- feature tags (orthogonal, checked before domain) ---
  // image UNDERSTANDING (input): excludes ds-v4-pro & glm-5.3 (text-only).
  'visual': ['qwen4-max', 'kimi-k3.1-pro', 'glm-5.4', 'minimax-m4', 'hy4', 'mimo-v2.6-pro', 'deepseek-v4.1-flash', 'step-5', 'glm-5.3-flash', 'hy4-flash', 'image'],
  // DRAWING via SVG/front-end code. Basis: Pelican-Bicycle SVG test (tihu.app),
  // Design Arena, WebDev. MiniMax-M4 is #1 globally on SVG (8.89); older gens
  // beat newer on SVG (Qwen3.8-Max 8.41 > Qwen4-Max 7.38; GLM-5.3 > GLM-5.4).
  // ds-v4-pro (1283 DesignArena) and hy4-flash (6.38 SVG, draft-only) excluded.
  'drawing': ['minimax-m4', 'qwen3.8-max', 'qwen4-max', 'kimi-k3.1-pro', 'kimi-k3', 'glm-5.3', 'glm-5.4', 'deepseek-v4.1-flash', 'hy4', 'mimo-v2.6-pro', 'glm-5.3-flash'],
  'long-context': ['deepseek-v4.1-flash', 'glm-5.4', 'hy4', 'mimo-v2.6-pro', 'minimax-m4', 'kimi-k3.1-pro'],
  'realtime': ['mimo-v2.6-pro-ultraspeed', 'minimax-m4-highspeed', 'glm-5.3-flashx', 'flash'],
  'cheap-batch': ['mimo-v2.6-flash', 'deepseek-v4.1-flash-economy', 'glm-5.3-flash', 'minimax-m3.1-flash', 'flash'],
  // back-compat aliases
  // 'deepseek-flash' is the V4.1-Flash-1214 alias (latest); put it before the
  // versioned 1017 pattern so the newest model wins for the flash role.
  flash: ['deepseek-flash', 'deepseek-v4.1-flash', 'glm-5.3-flash', 'mimo-v2.6-flash', 'hy4-flash', 'flash'],
  balanced: ['deepseek-v4.1-flash', 'glm-5.4', 'mimo-v2.6-pro', 'hy4', 'minimax-m4'],
  pro: ['deepseek-v4-pro', 'glm-5.4', 'minimax-m4', 'mimo-v2.6-pro', 'hy4'],
}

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
    maxOutputTokens: z.number().min(16).max(4096).default(4096),
    timeoutMs: z.number().min(100).max(60000).default(20000),
    maxInputBytes: z.number().min(256).default(12000),
    temperature: z.number().default(0),
    candidates: z.array(routeSchema).default([]),
  }),
  // Per-target-provider route rules: which real model to use for each domain/difficulty.
  fallbackModel: z.string().default('hy4-flash'),
  // Legacy key retained for config compatibility. Classification failure is
  // always strict: silently serving another model would hide a router error.
  onClassifyFailure: z.string().default('error'),
  routes: z.array(z.object({
    when: z.object({
      domain: z.string(),
      difficulty: z.tuple([z.number(), z.number()]),
      feature: z.string(),
    }),
    use: z.string(), // capability tag ('@name') or concrete model id
  })).default([]),
  excludeModels: z.array(z.string()).default([]),
  // Routing objective. Both modes still send easy work to cheap models — they
  // differ only in what wins a HARD task:
  //   efficiency (default): capability first. The strongest capable model takes
  //     the turn; price only decides among equally capable candidates and on
  //     the easy/value tiers.
  //   price: money first. Among acceptable candidates the cheapest wins even for
  //     hard work (glm-5.3 -> hy4 style), and a model FAMILY is expanded to all
  //     dated SKUs the channel sells so the genuinely cheapest one wins
  //     (third-party channels price 1017 < 1214 for the same flash generation).
  // Hard capability needs (drawing/visual/realtime/long-context) are never
  // traded away in either mode.
  mode: z.union([z.const('efficiency'), z.const('price')]).default('efficiency').volatile(),
  // User-owned provider prices. A top-level volatile field is exposed by DSH's
  // settings service while its nested model entries remain independently editable.
  customPrices: z.array(z.object({
    provider: z.string().min(1).max(120),
    model: z.string().min(1).max(240),
    currency: z.union([z.const('CNY'), z.const('USD')]).default('CNY'),
    input: z.number().min(0).max(1e7),
    output: z.number().min(0).max(1e7),
  })).default([]).volatile(),
  // Cost-aware switching (maintainer-owned price table from prices.js).
  costAware: z.boolean().default(true),
  switching: z.object({
    stickyTurns: z.number().min(0).default(3),
    sameProviderPreferred: z.boolean().default(true),
  }).default({}),
  // Assumed tokens used to weigh a route change: input/output per turn.
  costEstimate: z.object({
    inputTokens: z.number().min(0).default(20000),
    outputTokens: z.number().min(0).default(2000),
    usdToCny: z.number().min(0).default(7.2),
  }).default({}),
  // Soft dependency: read live prices from dsh-cost-meter when installed.
  priceService: z.boolean().default(true),
  // Retry with another catalog model when a listed model is actually unavailable
  // (delisted/stale entries returned by a provider's model list).
  retryOnUnavailable: z.boolean().default(true),
  maxModelRetries: z.number().min(0).max(5).default(3),
  // Diagnostics: rolling route log (fixed size, default OFF).
  diagnostics: z.boolean().default(true),
  diagnosticsKeep: z.number().min(1).max(5000).default(500),
  // Orchestration: split a multi-deliverable request into child agents, each
  // with its own model chosen by capability tag.
  orchestration: z.object({
    enabled: z.boolean().default(true),
    provider: z.string().default('spawn'),
    minSubtasks: z.number().min(2).max(8).default(2),
    timeoutMs: z.number().min(1000).max(600000).default(180000),
    useGoal: z.boolean().default(true),
    // Only goals this plugin creates automatically. The DSH-wide default 256
    // is not an acceptable unattended spend limit.
    maxGoalRounds: z.number().min(1).max(256).default(8),
  }).default({}),
  // Capability tags resolved against the SELECTED channel's live catalog.
  // Keys are tag names; values are ordered id patterns (substring, lowercase).
  // Version-aware: among matches, the highest version suffix wins (1214 > 1017).
  // Domain tags: coding-fast/coding-deep/reasoning/writing/tool/general
  // Feature tags: visual/drawing/long-context/realtime/cheap-batch
  tags: z.dict(z.array(z.string())).default({}),
  // Back-compat alias: `roles` is merged into tags if provided by older patches.
  roles: z.dict(z.array(z.string())).default({}),
})

function clampInt(value, min, max, fallback) {
  const n = Number(value)
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.trunc(n))) : fallback
}

/** A user-owned price identity: no substring or cross-provider matching. */
function normalizeCustomPrices(input) {
  if (!Array.isArray(input)) return []
  const entries = new Map()
  for (const item of input) {
    const provider = String(item?.provider ?? '').trim()
    const model = String(item?.model ?? '').trim()
    const currency = item?.currency === 'USD' ? 'USD' : 'CNY'
    const inputPrice = Number(item?.input)
    const outputPrice = Number(item?.output)
    if (!provider || !model || !Number.isFinite(inputPrice) || !Number.isFinite(outputPrice)
        || inputPrice < 0 || outputPrice < 0) continue
    entries.set(provider.toLowerCase() + '\0' + normalizeModelId(model), {
      provider, model, currency, input: inputPrice, output: outputPrice,
    })
  }
  return [...entries.values()]
}

/** Convert a user override to CNY, leaving unmatched entries to normal sources. */
function lookupCustomPrice(config, provider, modelId) {
  const model = normalizeModelId(modelId)
  for (const item of config.customPrices ?? []) {
    if (String(item.provider).trim().toLowerCase() !== String(provider).trim().toLowerCase()) continue
    if (normalizeModelId(item.model) !== model) continue
    const rate = item.currency === 'USD' ? config.costEstimate.usdToCny : 1
    return { input: item.input * rate, output: item.output * rate, live: false, source: 'custom' }
  }
  return null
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
      maxOutputTokens: clampInt(c.classifier?.maxOutputTokens, 16, 4096, 4096),
      timeoutMs: clampInt(c.classifier?.timeoutMs, 100, 60000, 20000),
      maxInputBytes: clampInt(c.classifier?.maxInputBytes, 256, 1024 * 1024, 12000),
      temperature: typeof c.classifier?.temperature === 'number' ? c.classifier.temperature : 0,
    },
    fallbackModel: c.fallbackModel || 'hy4-flash',
    onClassifyFailure: 'error',
    routes: Array.isArray(c.routes) ? c.routes.filter(r => r?.when && typeof r.use === 'string') : [],
    excludeModels: Array.isArray(c.excludeModels) ? c.excludeModels : [],
    mode: c.mode === 'price' ? 'price' : 'efficiency',
    costAware: c.costAware !== false,
    switching: {
      stickyTurns: clampInt(c.switching?.stickyTurns, 0, 100, 3),
      sameProviderPreferred: c.switching?.sameProviderPreferred !== false,
    },
    costEstimate: {
      inputTokens: clampInt(c.costEstimate?.inputTokens, 0, 1e7, 20000),
      outputTokens: clampInt(c.costEstimate?.outputTokens, 0, 1e7, 2000),
      usdToCny: (typeof c.costEstimate?.usdToCny === 'number' && c.costEstimate.usdToCny > 0) ? c.costEstimate.usdToCny : 7.2,
    },
    customPrices: normalizeCustomPrices(c.customPrices),
    priceService: c.priceService !== false,
    retryOnUnavailable: c.retryOnUnavailable !== false,
    maxModelRetries: clampInt(c.maxModelRetries, 0, 5, 3),
    diagnostics: c.diagnostics !== false,
    diagnosticsKeep: clampInt(c.diagnosticsKeep, 1, 5000, 500),
    orchestration: {
      enabled: c.orchestration?.enabled !== false,
      provider: c.orchestration?.provider || 'spawn',
      minSubtasks: clampInt(c.orchestration?.minSubtasks, 2, 8, 2),
      timeoutMs: clampInt(c.orchestration?.timeoutMs, 1000, 600000, 180000),
      useGoal: c.orchestration?.useGoal !== false,
      maxGoalRounds: clampInt(c.orchestration?.maxGoalRounds, 1, 256, 8),
    },
    tags: { ...DEFAULT_TAGS, ...(c.tags && typeof c.tags === 'object' ? c.tags : {}), ...(c.roles && typeof c.roles === 'object' ? c.roles : {}) },
  }
}

/**
 * Resolve a model spec against the models a channel ACTUALLY offers.
 * - '@role' -> first catalog id matching that role's ordered patterns.
 * - concrete id -> itself when offered, else fall back to '@flash'.
 * Returns null only when the channel has no usable model at all.
 */
/**
 * Family key of a model id: the id with its trailing dated-SKU suffix removed
 * and any provider prefix stripped. `deepseek-v4.1-flash-1017` and
 * `deepseek-v4.1-flash-1214` share the family `deepseek-v4.1-flash`, while
 * `hy4` and `hy4-flash` stay DIFFERENT families — a cheaper sibling tier is not
 * a version of the same model, and must not be bought merely to save money.
 */
function familyKey(id) {
  const norm = normalizeModelId(id)
  return norm.replace(/[-_](\d{4,8})(?=$|[-_])/g, '').replace(/[-_]+$/, '')
}
/** Extract a comparable version number from a model id (e.g. 1214 -> 1214, no suffix -> 0). */
function versionOf(id) {
  // A bare `deepseek-flash` API id is the current V4.1-Flash-1214 alias in
  // known catalogs. Treat such unversioned aliases as 1214 rather than 0;
  // otherwise the older visible 1017 invitation wins every comparison.
  if (DEEPSEEK_FLASH_ALIASES.has(String(id).toLowerCase())) return 1214
  const m = String(id).match(/(?:-|_)(\d{4,8})(?:$|[-_])/g)
  if (!m?.length) return 0
  const nums = m.map(part => Number(part.replace(/^[-_]/, ''))).filter(Number.isFinite)
  return nums.length ? Math.max(...nums) : 0
}

/** Premium speed variants that must NOT satisfy a generic 'flash' pattern. */
const PREMIUM_SPEED = /flashx|highspeed|ultra[-_]?speed|turbo/i

/** Ids that are NOT usable as a general chat fallback: provider-side router
 *  placeholders (`auto`), translation-only, speech/OCR/embedding/rerank and
 *  image-generation models. A blind tail fallback over a provider's full model
 *  list must skip them, otherwise a failed turn can land on a model that can
 *  never answer a chat request (or bills 10x for the privilege). */
const NON_CHAT = /^(auto|image)$|^z-image|^hy-?3d|^hy-?mt|^qwen-mt|[-_.]mt[-_.]|tts|asr|omni|[-_.]ocr|livetranslate|embedding|rerank|[-_.]vision-exp/i

/** True when `id` is a placeholder or a non-chat modality model. */
const isNonChat = (id) => NON_CHAT.test(String(id || ''))

const DEEPSEEK_FLASH_ALIASES = new Set([
  'deepseek-flash', 'deepseek-v4.1-flash', 'deepseek-v4.1-flash-1214',
  'deepseek/deepseek-flash', 'deepseek/deepseek-v4.1-flash',
  'deepseek/deepseek-v4.1-flash-1214',
  'deepseek-ai/deepseek-v4.1-flash', 'deepseek-ai/deepseek-v4.1-flash-1214',
])

/** Normalize a model id for comparison: lowercase and drop the provider prefix
 *  (everything before the last '/'). Providers expose the same model under many
 *  spellings — "ZHIPU/GLM-5.3-Flash", "glm-5.3-flash", "GLM-5.3-Flash" — so any
 *  id-based selection or exclusion must compare normalized forms, never by
 *  strict case-equality (the user's hard rule: providers name models every
 *  which way; never strict-case-match). */
const normalizeModelId = (id) => {
  const s = String(id || '').toLowerCase().trim()
  const slash = s.lastIndexOf('/')
  return slash >= 0 ? s.slice(slash + 1) : s
}

/** True when `id` is covered by an excludeModels entry. Matches the SAME way
 *  tag patterns select models — case-insensitive substring on the prefix-stripped
 *  id — so a bare "glm-5.3-flash" excludes "ZHIPU/GLM-5.3-Flash". Previously
 *  exclude used exact case-sensitive equality while selection used substring,
 *  so an excluded model could still be selected (session-23439877 root cause). */
const isExcludedModel = (id, excludeModels) => {
  if (!Array.isArray(excludeModels) || !excludeModels.length) return false
  const norm = normalizeModelId(id)
  if (!norm) return false
  return excludeModels.some(e => { const en = normalizeModelId(e); return !!en && norm.includes(en) })
}

/** True when a failure means "this model cannot be used" (try another). Pure so
 *  it can be unit-tested; markIfUnavailable() pairs it with the session blacklist. */
const isUnavailable = (failure) => {
  const code = String(failure?.code || '').toUpperCase()
  const status = Number(failure?.status)
  if (['MODEL_UNSUPPORTED', 'UNKNOWN_MODEL', 'MODEL_NOT_FOUND', 'INVALID_MODEL', 'UPSTREAM_UNAVAILABLE', 'UPSTREAM_MODEL_UNAVAILABLE'].includes(code)) return true
  if (status === 404) return true
  const msg = String(failure?.message || '')
  const lower = msg.toLowerCase()
  // Proxy/router upstream for this model has no healthy backend. Distinct from
  // rate limiting or auth: another catalog model can serve this request.
  if (status === 503 && /upstream[_ -]?unavailable|no upstream available|暂无可用渠道|upstream server|code_plan\.upstream/i.test(msg)) return true
  if (/upstream[_ -]?unavailable|no upstream available|暂无可用渠道/i.test(msg)) return true
  // 400 with model-naming or "product not activated/enabled" wording. Providers
  // phrase "listed but not usable on your key" many ways; alicloud DashScope
  // returns 400 invalid_parameter_error "The product is not activated". Before
  // this, that matched NO branch (code INVALID_REQUEST, message had none of the
  // old keywords), so willRetry was false and the 400 surfaced with no fallback.
  // Same class as a delisted model: another catalog model can serve, so retry.
  if (status === 400 && /model|not found|does not exist|unavailable|deprecated|invalid model|not activated|not enabled|not yet activated|not been activated/.test(lower)) return true
  // API key valid but its access scope excludes THIS model (TokenHub 403002).
  // Surfaced to the user as "API 密钥无效" — the key is fine, the model isn't
  // authorized. Retrying another model is exactly the right recovery.
  if (/not authorized to access model|无权访问模型|access model .* not authorized|403002|403004/i.test(msg)) return true
  if (status === 403 && /model|api key|permission/i.test(lower)) return true
  return false
}

function resolveModelInChannel(config, provider, spec, availableIds, options = undefined) {
  const ids = availableIds.map(id => String(id))
    .filter(id => !isExcludedModel(id, config.excludeModels) && !isNonChat(id))
  if (!ids.length) return null
  const pickTag = (tag) => {
    const patterns = config.tags[tag] || []
    // Only the realtime tag is allowed to pick premium speed variants.
    const allowPremium = tag === 'realtime'
    const pool = allowPremium ? ids : ids.filter(id => !PREMIUM_SPEED.test(id))
    const effectivePool = pool.length ? pool : ids // if that removes everything, use all
    // Two different questions, deliberately kept apart:
    //  - priceSensitive: may PRICE decide the winner at all?
    //  - preferPrice: should the cheapest sufficient SKU win outright?
    // Price-priority mode answers yes to both for every non-capability tag, so
    // a hard task trades quality for money too (glm-5.3 -> hy4 style downgrades).
    // Efficiency mode keeps the old behaviour: price only breaks ties on the
    // easy/value tiers, capability leads everywhere else.
    // Extraction and bulk work are MODE-INDEPENDENT: "copy these files" is not a
    // quality question, so the cheapest model that can do it wins even in
    // efficiency mode (the user's own example: a plain copy belongs on the
    // cheapest original DeepSeek-V4.1 SKU, not the pricier 1214 revision).
    const costTag = tag === 'extraction' || tag === 'cheap-batch'
    const preferPrice = (options?.mode === 'price' || costTag)
      && !['visual', 'drawing', 'realtime', 'long-context'].includes(tag)
    const priceSensitive = (options?.costAware !== false || preferPrice)
      && (preferPrice
        || (Number(options?.difficulty) <= 3)
        || tag.endsWith('-value')
        || tag === 'cheap-batch'
        || tag === 'extraction')
    const ranked = []
    for (const [index, pattern] of patterns.entries()) {
      const p = pattern.toLowerCase()
      // A generic 'flash' pattern must not match 'flashx'/highspeed variants.
      const usePool = (!allowPremium && p === 'flash') ? effectivePool.filter(id => !PREMIUM_SPEED.test(id)) : effectivePool
      const matches = usePool.filter(id => id.toLowerCase().includes(p))
      if (matches.length) {
        const exact = matches.find(id => id.toLowerCase() === p)
        let best = exact || matches[0]
        if (!exact) for (const id of matches) if (versionOf(id) > versionOf(best)) best = id
        if (!ranked.some(c => c.id === best)) ranked.push({ id: best, index })
      }
    }
    // A pattern step may name a model FAMILY (`deepseek-flash`) while the channel
    // actually sells several dated SKUs of it at different prices: third-party
    // channels keep 1017/1214 alive side by side, the official API sells only one
    // undated `deepseek-flash`. When price is the objective, expand to the whole
    // family and let money decide; otherwise the version-aware head-to-head wins.
    if (preferPrice && ranked.length) {
      // Expand each already-chosen candidate to its OWN version siblings only
      // (deepseek-v4.1-flash-{1017,1214}), never to a different tier that merely
      // happens to share a pattern (`hy4` must not borrow `hy4-flash`'s price).
      const families = new Set(ranked.map(c => familyKey(c.id)))
      const familyPool = []
      for (const [index, pattern] of patterns.entries()) {
        const p = pattern.toLowerCase()
        const usePool = (!allowPremium && p === 'flash') ? effectivePool.filter(id => !PREMIUM_SPEED.test(id)) : effectivePool
        for (const id of usePool) {
          if (!id.toLowerCase().includes(p)) continue
          if (!families.has(familyKey(id))) continue
          const known = familyPool.find(x => x.id === id)
          if (known) known.index = Math.min(known.index, index)
          else familyPool.push({ id, index })
        }
      }
      if (familyPool.length) {
        ranked.length = 0
        ranked.push(...familyPool)
      }
    }
    // Cost affects PRIMARY selection too. A task's capability tag narrows the
    // acceptable model family; then for small/moderate work pick the cheapest
    // sufficiently capable candidate, using the same normalized per-turn CNY
    // estimate as the switching policy. Never strip a hard capability here.
    if (priceSensitive && !['visual', 'drawing', 'realtime', 'long-context'].includes(tag) && ranked.length) {
      const priced = ranked
        .map(c => ({ ...c, price: resolvePrice(config, provider, c.id, options?.livePrices) }))
        .filter(c => c.price)
        .sort((a, b) => (a.price.perTurn - b.price.perTurn) || (versionOf(b.id) - versionOf(a.id)) || (a.index - b.index))
      if (priced.length) return priced[0].id
    }
    if (ranked.length) return ranked[0].id
    // Last resort: pick the CHEAPEST non-premium model using both the bundled
    // price table and the official catalogue, so a channel without a real flash
    // tier (e.g. zai has only flashx) doesn't silently route "cheap" work to a
    // premium variant.
    if (effectivePool.length > 1) {
      // Two different entry shapes meet here: the bundled table uses {i,o} in its
      // own currency, the official catalogue uses {input,output} already in CNY.
      // Normalize BEFORE ranking; comparing a.i+a.o across both silently ranked
      // catalogue entries as NaN and fell through to "first in the list".
      const toCny = (entry) => {
        if (!entry) return null
        const isCatalog = typeof entry.input === 'number'
        const input = isCatalog ? entry.input : entry.i * (entry.c === 'CNY' ? 1 : config.costEstimate.usdToCny)
        const output = isCatalog ? entry.output : entry.o * (entry.c === 'CNY' ? 1 : config.costEstimate.usdToCny)
        if (!Number.isFinite(input) || !Number.isFinite(output)) return null
        const assumed = config.costEstimate?.inputTokens ?? 20000
        return (input + output) * (assumed / 1e6)
      }
      const priced = effectivePool
        .map(id => ({ id, cost: resolvePrice(config, provider, id, options?.livePrices)?.perTurn ?? null }))
        .filter(x => x.cost !== null)
        .sort((a, b) => a.cost - b.cost)
      if (priced.length) return priced[0].id
    }
    return effectivePool[0] || ids[0]
  }
  if (typeof spec === 'string' && spec.startsWith('@')) {
    return pickTag(spec.slice(1))
  }
  if (typeof spec === 'string' && spec.length) {
    // exact or suffix-insensitive match
    const hit = ids.find(id => id === spec || id.toLowerCase() === spec.toLowerCase())
      || ids.find(id => id.toLowerCase().endsWith(spec.toLowerCase()))
    return hit || pickTag('flash')
  }
  return pickTag('flash')
}

function classifierSystemPrompt() {
  return [
    'Reply with ONE JSON object only. No thinking, no prose, no fences. Output the JSON as your first token.',
    '{"domain":"coding|reasoning|writing|general|tool-heavy","difficulty":1-5,"clarity":"high|medium|low","effort":"low|high|max","features":[],"generative":false,"goal":null,"goal_blocked":false,"blocked_reason":"","subtasks":[],"reason":"short"}',
    'difficulty: 1-2 trivial, 3 moderate, 4-5 hard/long-horizon. clarity low = vague pronouns depending on earlier turns.',
    'effort: low trivial/vague, high moderate, max hard architecture/deep reasoning.',
    'generative: true ONLY if this turn asks to CREATE new drawing/code content NOW; false for extracting/downloading/copying/verifying existing assets, saving/writing/moving an already-specified artifact, quoting prior constraints, or referring to previous work.',
    `features (0+ of ${FEATURES.join(', ')}): image=understand an attached image; drawing=CREATE A NEW SVG/UI/chart/icon by writing code NOW (NOT drawing: extracting, downloading, copying, renaming or verifying existing icon/image files — those are cheap file operations even when the files are icons; NOT drawing: saving/writing/moving an already-specified SVG, quoting constraints, or referring to a previous drawing); long-context=large docs; realtime=fast interactive; cheap=bulk/offline.`,
    `subtasks: if the request contains MULTIPLE independent deliverables that would benefit from different models, list each as {"label":"short","domain":"${DOMAINS.join('|')}","features":[],"difficulty":1-5,"prompt":"SELF-CONTAINED instruction for a child agent that has NO access to this conversation"}. Otherwise []. A single task => [].`,
    'goal: ONLY for a concrete, unambiguous LONG-RUNNING / MULTI-STAGE objective that the user explicitly authorizes executing now, where several tasks must be done in DIFFERENT ROUNDS with DIFFERENT capabilities (including sequential dependencies where a later part needs an earlier result). Output a single objective string describing the WHOLE objective with its stages. Otherwise null. A goal takes precedence over subtasks: set "subtasks":[] when goal is set. NEVER emit a goal when clarity is not "high"; for exploratory or vague requests; when the user asks to plan, discuss, confirm, pause, or wait before later work; when later work is explicitly deferred to another time ("not now", "先写成 Schema", "讨论清楚再跑回归"); or when later stages depend on choices the user has not yet made. Those requests get goal=null and are classified as normal single-turn work: a discussion gate or deferral is NOT authorization for autonomous later rounds.',
    'In a "[Goal continuation, round N]" message, classify ONLY the CURRENT PHASE implied by the previous-round progress report (what was already completed and what should happen NEXT), not by keywords anywhere else in the objective. Other keywords (画一张 SVG / Rust 架构 / 写发布说明 ...) appearing in the full objective are context only and MUST NOT drive the current round domain or features. A goal continuation round already belongs to an existing goal: ALWAYS return goal=null; never propose a new or replacement goal from a continuation round. ALSO set goal_blocked=true with a short blocked_reason when the previous-round progress report shows the task is stalled waiting on something only the user can supply or decide: a question handed back to the user, a request for files/links/credentials, a choice between options the user must make, an external page/browser/session the agent cannot access, or an explicit statement that the agent cannot proceed without the user. Set goal_blocked=false when the report shows concrete progress and the next step is actionable by the agent. This stops automatic re-runs of a goal that is already waiting on the user.',
    'Judge ONLY the supplied task text. Do not answer it.',
    'When you emit a goal, ALSO classify ONLY STAGE 1 (what can be done in this very turn). A goal whose stages differ in capability (e.g. "fetch the official icons, then design new ones") must make THIS turn cheap retrieval: stage 2\'s drawing capability belongs to a later goal round, never to this turn\'s features/effort.',
  ].join('\n')
}

function buildInput(messages) {
  // Only GENUINE user turns are task text. DSH injects a lot of runtime
  // context (skill catalogs, persona, environment reminders) as user-role
  // messages carrying a `form` (catalog/snapshot/notice/instructions/...) or a
  // non-'user' source kind. Treating those as the task made the first turn of
  // a session classify as "no substantive task" and route to the cheapest
  // model even when the user asked for something complex.
  const list = Array.isArray(messages) ? messages : []
  const textOf = (m) => {
    const content = m?.content
    if (!Array.isArray(content)) return ''
    return content.map(block => {
      if (block?.type === 'text') return String(block.text ?? '')
      if (block?.type === 'image' && block.attachment) return `[image: ${block.attachment.name ?? 'unnamed'}]`
      if (block?.type === 'file' && block.attachment) return `[file: ${block.attachment.name}]`
      return ''
    }).join('\n')
  }
  const genuine = list.filter(m =>
    m?.role === 'user' && m?.source?.kind === 'user' && !m?.source?.form,
  )
  // Goal continuation rounds inject a <goal_round> message carrying the
  // objective and round number. It is the CURRENT task text for that round,
  // otherwise every goal round would classify from the original request and
  // keep the same model forever.
  const goalRound = [...list].reverse().find(m =>
    m?.role === 'user' && m?.source?.kind === 'goal' && Number(m?.source?.round) > 0,
  )
  const lastGenuine = genuine[genuine.length - 1]
  const goalIsCurrent = goalRound
    && list.lastIndexOf(goalRound) > (lastGenuine ? list.lastIndexOf(lastGenuine) : -1)
  // When in a goal continuation round, judge by the CURRENT PHASE, not the
  // whole objective. Otherwise every round sees "画一张 SVG" inside the goal
  // text and keeps routing to the drawing model forever.
  if (goalIsCurrent) {
    // The derived request also contains assistants produced by tool steps in
    // THIS goal round. Only assistants before the goal prompt are prior-round
    // reports; otherwise a later tool step classifies its own partial answer.
    const goalIndex = list.lastIndexOf(goalRound)
    const lastAssistant = list.slice(0, goalIndex).reverse().find(m => m?.role === 'assistant')
    const progress = textOf(lastAssistant).slice(0, 2500)
    const roundNo = Number(goalRound.source.round) || '?'
    let head = `[Goal continuation, round ${roundNo}] `
      + (progress
        ? `Previous round progress report (what was just completed):\n${progress}\n\n`
        : 'No previous progress yet (this is the first working round).\n\n')
    head += 'Full objective (for reference):\n' + textOf(goalRound).slice(0, 3000)
    return head.slice(0, 6000)
  }
  // Never classify runtime forms, injected notices, or another message merely
  // because no genuine human task exists. Goal rounds are handled above.
  const last = lastGenuine
  let current = textOf(last).slice(0, 6000)
  // For SHORT context-dependent turns ("retry", "继续", "改一下") also pass a
  // brief summary of recent GENUINE user turns so the classifier can tell what
  // is being retried. Keep it bounded so a thinking classifier still has room
  // to emit the JSON.
  if (current.length < 80 && genuine.length > 1) {
    const context = genuine.slice(-4, -1)
      .map(m => `- ${textOf(m).slice(0, 300)}`)
      .filter(s => s.length > 3)
    current += `\n\nRecent user turns for context:\n${context.join('\n')}\n\nCurrent task text (classify THIS): ${current}`
  }
  return current || '(no text)'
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
  const features = Array.isArray(obj.features)
    ? obj.features.filter(f => FEATURES.includes(f))
    : []
  const subtasks = Array.isArray(obj.subtasks)
    ? obj.subtasks
      .filter(s => s && typeof s.prompt === 'string' && s.prompt.trim().length > 0 && DOMAINS.includes(s.domain))
      .slice(0, 8)
      .map(s => ({
        label: String(s.label || s.domain).slice(0, 60),
        domain: s.domain,
        features: Array.isArray(s.features) ? s.features.filter(f => FEATURES.includes(f)) : [],
        difficulty: clampInt(s.difficulty, 1, 5, 3),
        prompt: String(s.prompt).slice(0, 4000),
      }))
    : []
  return {
    domain: obj.domain,
    difficulty,
    clarity: ['high', 'medium', 'low'].includes(obj.clarity) ? obj.clarity : 'medium',
    effort: EFFORTS.includes(obj.effort) ? obj.effort : undefined,
    features,
    generative: obj.generative === true,
    goal: typeof obj.goal === 'string' && obj.goal.trim().length > 0
      ? obj.goal.slice(0, 2000)
      : null,
    goalBlocked: obj.goal_blocked === true,
    blockedReason: typeof obj.blocked_reason === 'string' ? obj.blocked_reason.slice(0, 400) : '',
    subtasks,
    reason: typeof obj.reason === 'string' ? obj.reason.slice(0, 200) : '',
  }
}

/**
 * Choose the capability tag for a classified task. Feature tags override domain
 * tags because they name a hard capability requirement (e.g. must see an image).
 * Explicit config routes still take precedence (first match wins).
 */
function pickTag(config, classification) {
  // 1) explicit rules first (maintainer can always override)
  for (const rule of config.routes) {
    if (rule.when.domain !== classification.domain) continue
    const [lo, hi] = rule.when.difficulty.map(Number)
    if (classification.difficulty < lo || classification.difficulty > hi) continue
    if (rule.when.feature && !(classification.features || []).includes(rule.when.feature)) continue
    return rule.use
  }

  // 2) feature tags (hard capability requirements), in priority order
  const features = classification.features || []
  if (features.includes('drawing')) return '@drawing'
  // Extraction (fetch/copy/rename/verify existing assets) is a COST constraint,
  // not a capability one: it must outrank the domain tags so a long multi-stage
  // job cannot hand its cheap retrieval stage to a flagship model.
  if (features.includes('extraction')) return '@extraction'
  if (features.includes('image')) return '@visual'
  if (features.includes('realtime')) return '@realtime'
  if (features.includes('cheap')) return '@cheap-batch'
  if (features.includes('long-context')) return '@long-context'

  // 3) domain tags; difficulty selects fast/deep within coding
  switch (classification.domain) {
    case 'coding':
      return classification.difficulty >= 4 ? '@coding-deep' : '@coding-fast'
    case 'reasoning': return classification.difficulty <= 3 ? '@reasoning-value' : '@reasoning'
    case 'writing': return classification.difficulty <= 3 ? '@writing-value' : '@writing'
    case 'tool-heavy': return '@tool'
    default: return '@general'
  }
}

/**
 * Choose a child route for one subtask.
 *
 * The plugin acts as an "agent" for child-model selection — this is the
 * official principle the user asked us to take over. Behavior:
 *   - If official `subagentModelSelection.allowedRoutes()` returned a list,
 *     stay strictly inside it (bounded allowlist branch) and pick by capability.
 *   - Otherwise the plugin freely picks inside the SELECTED channel's catalog
 *     (bounded by the user's Auto/Provider choice and availableIds).
 * Returns undefined on no suitable match so the official default route/parent
 * inheritance kicks in.
 */
function chooseChildRoute(allowedRoutes, config, targetProvider, tag, availableIds, options = undefined) {
  let ids = [...(availableIds || [])]
  if (Array.isArray(allowedRoutes)) {
    // When an allowlist is enabled it narrows, never widens, the channel pool.
    const allowed = new Set(allowedRoutes
      .filter(r => r && r.provider === targetProvider && typeof r.model === 'string')
      .map(r => r.model))
    ids = ids.filter(id => allowed.has(id))
    if (!ids.length) return undefined
  }
  // Always return an explicit REAL route when there is any in-channel
  // candidate. Otherwise the child silently inherits `auto-router/<channel>`
  // and the parent classifier/dispatcher runs again, wasting a cascade of
  // nested turns instead of simply doing this subtask.
  const model = resolveModelInChannel(config, targetProvider, tag, ids, options)
    || resolveModelInChannel(config, targetProvider, config.fallbackModel, ids, options)
  return model ? { provider: targetProvider, model } : undefined
}

/**
 * Resolve unit prices for a provider/model, normalized to CNY per 1M tokens.
 * Prefers a live cost-meter snapshot when available (maintainer opt-in), then
 * falls back to the bundled price table keyed by provider name. When that also
 * fails (e.g. user-defined provider with no CSV entry), cross-reference the
 * official price catalogue by model ID alone — completely independent of which
 * channel serves it. Returns null when unknown.
 */
function resolvePrice(config, provider, modelId, livePrices) {
  let entry = lookupCustomPrice(config, provider, modelId)
  // live cost-meter: getState().config.prices.models is keyed by model id,
  // .providers[provider].models is provider-scoped. Shape is normalized loosely.
  if (!entry && config.priceService && livePrices) {
    const perProvider = livePrices?.providers?.[provider]?.models?.[modelId]
    const global = livePrices?.models?.[modelId]
    const raw = perProvider || global
    if (raw) {
      const inp = raw.input ?? raw.cacheMiss ?? raw.i
      const out = raw.output ?? raw.o
      if (typeof inp === 'number' && typeof out === 'number') {
        const toCny = raw.currency === 'CNY' ? 1 : (raw.c === 'CNY' ? 1 : config.costEstimate.usdToCny)
        entry = { input: inp * toCny, output: out * toCny, live: true }
      }
    }
  }
  if (!entry) {
    // Some catalogs expose the newest DeepSeek through an unversioned alias.
    // Fall back to the provider's own known 1214 price, never to another
    // provider's prices or an arbitrary same-family price.
    const bundled = lookupPrice(provider, modelId)
      || (DEEPSEEK_FLASH_ALIASES.has(String(modelId).toLowerCase())
        ? lookupPrice(provider, 'deepseek/deepseek-flash')
        : null)
    if (bundled) {
      const toCny = bundled.c === 'CNY' ? 1 : config.costEstimate.usdToCny
      entry = { input: bundled.i * toCny, output: bundled.o * toCny, live: false }
    }
  }
  // Cross-reference canonical catalogue by model ID only, ignoring provider name.
  // This lets channels whose provider labels don't appear in the CSV table still
  // participate in cost-aware ranking.
  if (!entry) {
    const catalogEntry = resolveByModelId(modelId)
    if (catalogEntry) {
      entry = {
        input: catalogEntry.input,
        output: catalogEntry.output,
        live: false,
        source: 'official-catalog',
      }
    }
  }
  if (!entry) return null
  const assumedInput = config.costEstimate?.inputTokens ?? 20000
  const assumedOutput = config.costEstimate?.outputTokens ?? 2000
  const perTurn = entry.input * (assumedInput / 1e6) + entry.output * (assumedOutput / 1e6)
  return { ...entry, perTurn }
}

/**
 * Cost-aware switch decision. Returns the model to actually use.
 *
 * Rules (conservative — protects the prompt cache):
 *  - No current model / same model -> no switch.
 *  - Inside the sticky window after a previous switch -> keep current.
 *  - If target is cheaper: worth switching when the per-turn saving clearly
 *    exceeds a cache-rebuild penalty (bigger penalty for cross-provider).
 *  - If target is more expensive: only switch when difficulty is high (4-5),
 *    i.e. capability genuinely needs it.
 *  - Unknown prices -> keep the rule's target (fail to the classifier, not to
 *    a silent cheap model).
 */
function decideWithCost(config, classification, current, target, provider, livePrices, state) {
  // `target` is a model id string; every branch returns a model id string.
  // A capability tag wins over cost/sticky logic ONLY when the CLASSIFIER says
  // the turn is generative (creating new content now), not a save/reference
  // of an existing artifact. The decision belongs to the classifier, not to
  // keyword matching in plugin code.
  const features = classification?.features || []
  if (classification?.generative && features.some(f => ['drawing', 'image', 'realtime', 'long-context'].includes(f))) {
    appendRouteLog(config, {
      event: 'capability-override',
      turn: state?.turn ?? null,
      channel: provider,
      features,
      generative: true,
      selected: target,
      previous: current?.model ?? null,
    })
    return target
  }
  // Extraction (fetch/copy/rename/verify existing assets) is a hard COST
  // constraint, not a capability one. The cheap tag target must win even inside
  // a sticky window or after a warm flagship turn: upgrading a file copy to a
  // flagship model is exactly the waste this rule prevents.
  if (features.includes('extraction')) return target
  if (!config.costAware) return target
  if (!current || current.model === target) return target
  if (state.lastSwitchTurn !== undefined && state.turn - state.lastSwitchTurn < config.switching.stickyTurns) {
    return current.model
  }
  const curPrice = resolvePrice(config, provider, current.model, livePrices)
  const tgtPrice = resolvePrice(config, provider, target, livePrices)
  if (!curPrice || !tgtPrice) return target

  // Cache-rebuild penalty expressed as equivalent token cost of one turn.
  const crossProvider = current.provider && current.provider !== provider
  const penaltyMultiplier = crossProvider ? 2 : 1
  const cachePenalty = config.costEstimate.inputTokens / 1e6 * curPrice.input * penaltyMultiplier

  const saving = curPrice.perTurn - tgtPrice.perTurn // positive => target cheaper
  if (saving > 0) {
    // cheaper target: switch if saving beats cache loss, or clearly big (>30%).
    // Price-priority is more willing: it will eat the cache rebuild for a smaller
    // saving, because saving money is the whole objective of that mode.
    const threshold = config.mode === 'price' ? 0.1 : 0.3
    return (saving > cachePenalty || saving / curPrice.perTurn > threshold) ? target : current.model
  }
  // A more EXPENSIVE target is an upgrade. Efficiency mode buys it for genuinely
  // hard work (capability first). Price-priority refuses it outright: there the
  // point is to spend less, so a hard turn keeps the cheaper capable model
  // (glm-5.3-class work served by hy4) instead of climbing to the flagship.
  if (config.mode === 'price') return current.model
  const hard = classification && classification.difficulty >= 4
  return hard ? target : current.model
}

/** Locate DSH home (mirrors dsh-agent-names: env -> walk up -> ~/.dsh). */
function resolveHome() {
  const fromEnv = process.env.DSH_HOME
  if (typeof fromEnv === 'string' && fromEnv.length) return fromEnv
  let dir = ''
  try { dir = import.meta.dirname } catch { dir = '' }
  for (let depth = 0; dir && depth < 8; depth++) {
    try {
      if (fs.existsSync(nodePath.join(dir, 'profiles')) && fs.existsSync(nodePath.join(dir, 'sessions'))) return dir
    } catch {}
    const parent = nodePath.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return nodePath.join(nodeOs.homedir(), '.dsh')
}

/** Append one record to a fixed-size rolling route log (rewrites whole file). */
function appendRouteLog(config, record) {
  if (!config.diagnostics) return
  try {
    const dir = nodePath.join(resolveHome(), 'auto-router')
    fs.mkdirSync(dir, { recursive: true })
    const file = nodePath.join(dir, 'route-log.jsonl')
    let lines = []
    try { lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean) } catch {}
    lines.push(JSON.stringify({ at: new Date().toISOString(), ...record }))
    if (lines.length > config.diagnosticsKeep) lines = lines.slice(-config.diagnosticsKeep)
    fs.writeFileSync(file, lines.join('\n') + '\n', 'utf8')
  } catch { /* diagnostics must never break routing */ }
}

/** Read an optional live price snapshot from dsh-cost-meter (soft dependency). */
function getLivePrices(ctx) {
  try {
    const meter = ctx.get('costMeter')
    if (!meter || typeof meter.getState !== 'function') return null
    const state = meter.getState()
    return state?.config?.prices ?? null
  } catch {
    return null
  }
}

/**
 * Order the models this turn may be retried on: the chosen model first, then
 * the tag's other in-channel candidates, then the rest of the pool.
 *
 * Two rules keep failover HONEST:
 *  - version-aware within one tag pattern, so a channel that lists both
 *    1017 and 1214 (stable on third-party channels, differently priced) does
 *    not downgrade to the older one merely because the provider lists it first;
 *  - the tag's own ordering wins, so a cheap-workload tag never backfills into
 *    a flagship just because the flagship is in the channel catalog.
 */
function orderAttempts(config, tagSpec, primaryModel, candidatePool, provider) {
  const ordered = [primaryModel]
  const tagCandidates = []
  // Price-priority sorts a family by MONEY; efficiency sorts by VERSION (newest
  // first). Both keep every candidate — only the preference order changes.
  const priceRank = (id) => {
    const p = resolvePrice(config, provider, id, null)
    return p ? p.perTurn : Number.POSITIVE_INFINITY
  }
  // Same rule as pickTag: cost tags sort by money in BOTH modes, everything
  // else follows the configured mode.
  const tagName = typeof tagSpec === 'string' && tagSpec.startsWith('@') ? tagSpec.slice(1) : ''
  const byPrice = config.mode === 'price' || tagName === 'extraction' || tagName === 'cheap-batch'
  const rank = (a, b) => byPrice
    ? (priceRank(a) - priceRank(b)) || (versionOf(b) - versionOf(a))
    : (versionOf(b) - versionOf(a))
  if (typeof tagSpec === 'string' && tagSpec.startsWith('@')) {
    const patterns = config.tags[tagSpec.slice(1)] || []
    for (const pattern of patterns) {
      const matches = candidatePool.filter(id => id.toLowerCase().includes(pattern.toLowerCase()))
      for (const id of [...matches].sort(rank)) {
        if (!tagCandidates.includes(id)) tagCandidates.push(id)
      }
    }
  }
  // The tag's own candidates come first...
  for (const m of tagCandidates) {
    if (m && !ordered.includes(m) && candidatePool.includes(m)) ordered.push(m)
  }
  // ...then the rest of the channel as a LAST-RESORT backstop, so one dead
  // model never fails the turn outright. It stays a backstop: the tag's
  // ordering decides first, and a cheap-workload tag therefore never starts
  // on a flagship.
  for (const m of candidatePool) {
    if (m && !ordered.includes(m)) ordered.push(m)
  }
  return ordered
}

function bindLiveSettings(config, rawConfig) {
  const initial = { mode: config.mode, customPrices: config.customPrices }
  const get = key => {
    const field = rawConfig?.[key]
    if (field && typeof field.get === 'function') {
      try { return field.get() } catch { return initial[key] }
    }
    return field ?? initial[key]
  }
  Object.defineProperty(config, 'mode', {
    enumerable: true, configurable: true,
    get: () => get('mode') === 'price' ? 'price' : 'efficiency',
  })
  Object.defineProperty(config, 'customPrices', {
    enumerable: true, configurable: true,
    get: () => normalizeCustomPrices(get('customPrices')),
  })
  return config
}

export function apply(ctx, rawConfig) {
  // DSH supplies Volatile references for our two editable fields. Routing reads
  // them on every decision; resolving once here would retain pre-save choices.
  const config = bindLiveSettings(resolveConfig(rawConfig), rawConfig)
  if (!config.enabled) return
  // Capture the SERVICES during the live apply, not `ctx.llm` back over the
  // context on every future step. Cordis can resolve to an inactive service
  // scope when nested calls cross provider/preset boundaries; a stable service
  // handle must not be re-looked-up through a stale ctx after every assistant
  // step of a real repository task.
  const llm = ctx.llm

  // Per-session memory of the last REAL model chosen for this Auto route.
  // Used only for cost-aware switching; ephemeral (resets on restart), which is
  // fine — a fresh cache after restart makes the first turn's choice moot.
  const sessionState = new Map()
  // Models that failed as unavailable (delisted/stale catalog entries). Keyed
  // by provider; ephemeral so a restart can re-probe after the provider fixes
  // its model list.
  const unavailable = new Map()

  // isUnavailable() lives at module scope (pure) so it can be unit-tested;
  // markIfUnavailable() below pairs it with this session's blacklist.
  /** Mark BOTH candidates of classification and main forwarding unhealthy.
   * Otherwise every retry re-wastes provider calls on the same dead DeepSeek.
   */
  const markIfUnavailable = (failure, provider, modelId) => {
    if (!isUnavailable(failure)) return false
    if (!unavailable.has(provider)) unavailable.set(provider, new Set())
    unavailable.get(provider).add(modelId)
    return true
  }

  /** Stable identity of the current user turn, shared between pre-step and
   *  the adapter stream so classification runs only ONCE per turn. */
  const currentTurnKey = (messages) => {
    const list = Array.isArray(messages) ? messages : []
    const goalRound = [...list].reverse().find(x =>
      x?.role === 'user' && x?.source?.kind === 'goal' && Number(x?.source?.round) > 0,
    )
    const latestGenuine = [...list].reverse().find(x =>
      x?.role === 'user' && x?.source?.kind === 'user' && !x?.source?.form,
    )
    if (goalRound && (!latestGenuine || list.lastIndexOf(goalRound) > list.lastIndexOf(latestGenuine))) {
      return `goal:${goalRound.source.goalId}:${goalRound.source.round}`
    }
    return latestGenuine?.id ?? null
  }

  /**
   * Start one child agent per subtask, each with its own model (chosen by
   * capability tag WITHIN the official subagent-model-selection allowlist),
   * await their results, and return aggregated text.
   * `delivery:'caller'` means no settlement notice to the parent; the caller
   * injects the aggregate into the current turn via agent/pre-step.
   * Returns null on any failure so the caller falls back to single-model routing.
   */
  const runOrchestration = async (parent, signal, targetProvider, candidatePool, subtasks, sessionId) => {
    const subagents = ctx.get('subagents')
    if (!subagents || !parent || !Array.isArray(subtasks) || !subtasks.length) return null
    // PLUGIN TAKES OVER the "agent decides" branch of the official principle,
    // but stays bounded by the user's Auto/channel choice AND (if the user
    // enabled it) the official allowedModels allowlist.
    // No self-made cap: `maxActiveSubagents` owns the parallelism limit.
    const modelSelection = ctx.get('subagentModelSelection')
    let allowedRoutes
    try {
      allowedRoutes = modelSelection?.allowedRoutes()
    } catch (error) {
      // An enabled but malformed official allowlist must not fail open into
      // unrestricted child routes. Skip fan-out and let the parent serve.
      appendRouteLog(config, {
        event: 'allowlist-error', session: sessionId, channel: targetProvider,
        message: String(error?.message || error).slice(0, 200),
      })
      return null
    }
    const activations = []
    for (const t of subtasks) {
      const tag = pickTag(config, { domain: t.domain, features: t.features, difficulty: t.difficulty, clarity: 'high' })
      const agentOptions = chooseChildRoute(allowedRoutes, config, targetProvider, tag, candidatePool, {
        difficulty: t.difficulty,
        costAware: config.costAware,
        mode: config.mode,
        livePrices: config.priceService ? getLivePrices(ctx) : null,
      })
      if (!agentOptions) {
        appendRouteLog(config, {
          event: 'dispatch-skip', session: sessionId, channel: targetProvider,
          label: t.label, tag, reason: 'no explicit real child route in channel/allowlist',
        })
        continue
      }
      try {
        const act = await subagents.startActivation({
          provider: config.orchestration.provider,
          label: t.label || t.domain,
          parent,
          prompt: [{ type: 'text', text: t.prompt }],
          ...agentOptions === undefined ? {} : { agentOptions },
          delivery: 'caller',
          signal,
        })
        activations.push({ act, t, model: agentOptions?.model ?? '(inherit/default)' })
        appendRouteLog(config, {
          event: 'dispatch', session: sessionId, channel: targetProvider,
          label: t.label, tag, model: agentOptions?.model ?? '(inherit/default)', childId: act.childId,
        })
      } catch (error) {
        appendRouteLog(config, {
          event: 'dispatch-error', session: sessionId, channel: targetProvider,
          label: t.label, message: String(error?.message || error).slice(0, 200),
        })
        // Official parallelism cap reached: keep the already-started children,
        // do not keep hammering the activation pool.
        if (String(error?.code) === 'ACTIVATION_LIMIT_REACHED') break
      }
    }
    if (!activations.length) return null

    let timer
    const timeout = new Promise(resolve => { timer = setTimeout(() => resolve('timeout'), config.orchestration.timeoutMs) })
    // Keep each settlement as it arrives. If another child times out, results
    // from children that already succeeded must survive cleanup and aggregation.
    const observedResults = new Array(activations.length)
    const completions = activations.map((a, i) => Promise.resolve(a.act.result).then(
      value => {
        const result = { status: 'fulfilled', value }
        observedResults[i] = result
        return result
      },
      reason => {
        const result = { status: 'rejected', reason }
        observedResults[i] = result
        return result
      },
    ))
    let settled
    try {
      settled = await Promise.race([
        Promise.all(completions),
        timeout,
      ])
    } finally {
      clearTimeout(timer)
    }
    if (settled === 'timeout') {
      appendRouteLog(config, { event: 'orchestration-timeout', session: sessionId, count: activations.length })
    }
    for (const { act } of activations) {
      try { await act.dispose() } catch { /* cleanup must not fail the turn */ }
    }
    const parts = activations.map((a, i) => {
      const r = settled === 'timeout' ? observedResults[i] : settled[i]
      if (!r || r.status === 'rejected') return `### ${a.t.label || a.t.domain} [${a.model}]\n(子任务未完成或失败)`
      const result = r.value
      const text = extractTextContent(result?.output || [], { separator: '\n' })
      const note = result?.stopReason && result.stopReason !== 'completed' ? ` (${result.stopReason})` : ''
      return `### ${a.t.label || a.t.domain} [${a.model}]${note}\n${text || '(无输出)'}`
    })
    appendRouteLog(config, {
      event: 'orchestration-done', session: sessionId, channel: targetProvider,
      count: activations.length,
    })
    return parts.join('\n\n')
  }

  class AutoRouterAdapter extends LlmAdapter {
    providerInfo(provider) {
      return { id: provider, name: provider === SELF_PROVIDER ? 'Auto' : provider }
    }

    async listModels(provider) {
      if (provider !== SELF_PROVIDER) return []
      const providers = llm.listProviders().filter(p => p.id !== SELF_PROVIDER)
      return providers.map(p => ({ provider: SELF_PROVIDER, id: p.id, name: p.name }))
    }

    async resolveModel(provider, model, signal) {
      // DSH validates that provider/id mirror the request exactly: the Auto
      // adapter must describe its own virtual model, not the real provider's
      // metadata (that would fail INVALID_MODEL_INFO). The model id here is a
      // target provider id; show that provider's display name as the label.
      let name = model
      if (provider === SELF_PROVIDER) {
        const found = llm.listProviders().find(p => p.id === model)
        if (found) name = found.name
      }
      const info = { provider, id: model, name }
      // Compaction needs a positive contextWindow before it will switch to a
      // route. Borrow the real capacity from the target provider's fallback
      // model so the virtual route is serviceable.
      if (provider === SELF_PROVIDER) {
        let capacity = 0
        try {
          const real = await llm.resolveModelInfo(model, config.fallbackModel, signal)
          if (real?.context?.contextWindow > 0) {
            capacity = real.context.contextWindow
            info.context = real.context
          }
          if (real?.reasoning) info.reasoning = real.reasoning
        } catch { /* try the first advertised model below */ }
        if (!capacity) {
          try {
            const models = await llm.listModels(model)
            for (const m of models) {
              try {
                const real = await llm.resolveModelInfo(model, m.id, signal)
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

    async classify(messages, signal, targetProvider, targetAvailable) {
      // Classifier must work for WHATEVER channel the user selected. Prefer a
      // cheap model inside that channel; fall back to the configured cross-
      // channel candidates only if the channel offers nothing usable.
      const candidates = []
      if (targetProvider && targetAvailable?.length) {
        const localFlash = resolveModelInChannel(config, targetProvider, '@flash', targetAvailable)
        if (localFlash) candidates.push({ provider: targetProvider, model: localFlash })
        // second choice inside channel: a balanced model (flash output may be
        // too short/thinking-heavy to produce parseable JSON)
        const localBalanced = resolveModelInChannel(config, targetProvider, '@balanced', targetAvailable)
        if (localBalanced && !candidates.some(c => c.model === localBalanced)) {
          candidates.push({ provider: targetProvider, model: localBalanced })
        }
      }
      for (const c of config.classifier.candidates) {
        if (!candidates.some(x => x.provider === c.provider && x.model === c.model)) candidates.push({ provider: c.provider, model: c.model })
      }
      for (const candidate of candidates) {
        try {
          using d = deadline(signal, config.classifier.timeoutMs, TIMEOUT_CODE)
          const call = await llm.prepareCall({
            provider: candidate.provider,
            model: candidate.model,
            maxTokens: config.classifier.maxOutputTokens,
            temperature: config.classifier.temperature,
          }, d.signal, (controls, model) => {
            // Pick the LOWEST declared effort so a thinking model spends few
            // tokens on reasoning and still emits the JSON within the cap.
            const efforts = (model?.reasoning?.efforts || []).map(e => String(e.id))
            const low = ['none', 'off', 'minimal', 'low', 'light'].find(name => efforts.includes(name))
            const chosen = low || efforts[0] // first declared effort is usually the lowest
            return chosen ? { ...controls, reasoningEffort: chosen } : controls
          })
          const msg = createUserMessage({
            content: [{ type: 'text', text: buildInput(messages) }],
            source: { kind: SOURCE_KIND },
          })
          const assembler = new BlockAssembler()
          let chunkCount = 0
          const chunkKinds = []
          for await (const chunk of call.stream({
            ...call.config,
            messages: [msg],
            system: classifierSystemPrompt(),
            signal: d.signal,
          })) {
            d.signal.throwIfAborted()
            chunkCount++
            if (chunkKinds.length < 8) chunkKinds.push(chunk.type)
            assembler.push(chunk)
          }
          d.signal.throwIfAborted()
          // A provider error can arrive as a 'finish' chunk rather than a throw
          // (e.g. 402 arrears). Treat it as a failed candidate and try the next.
          const finish = assembler.finish
          if (finish?.kind === 'error') {
            markIfUnavailable(finish.failure, candidate.provider, candidate.model)
            appendRouteLog(config, {
              event: 'classify-error',
              session: targetProvider,
              provider: candidate.provider,
              model: candidate.model,
              code: finish.failure?.code ?? null,
              status: finish.failure?.status ?? null,
              message: String(finish.failure?.message || '').slice(0, 240),
            })
            continue
          }
          const text = extractTextContent(assembler.blocks(), { separator: '\n' })
          const parsed = parseOutput(text)
          if (parsed) return parsed
          appendRouteLog(config, {
            event: 'classify-unparseable',
            session: targetProvider,
            provider: candidate.provider,
            model: candidate.model,
            effortApplied: call.config.reasoningEffort ?? null,
            maxTokens: call.config.maxTokens ?? null,
            chunkCount,
            chunkKinds,
            finish: assembler.finish ? JSON.stringify(assembler.finish).slice(0, 200) : null,
            blocks: JSON.stringify(assembler.blocks()).slice(0, 300),
            output: String(text || '').slice(0, 400),
          })
        } catch (error) {
          if (signal?.aborted) {
            appendRouteLog(config, { event: 'classify-aborted', session: targetProvider, model: candidate.model })
            return undefined
          }
          const failure = error?.failure || error
          markIfUnavailable(failure, candidate.provider, candidate.model)
          appendRouteLog(config, {
            event: 'classify-error',
            session: targetProvider,
            provider: candidate.provider,
            model: candidate.model,
            code: failure?.code ?? null,
            status: failure?.status ?? null,
            message: String(failure?.message || error).slice(0, 240),
            stack: String(error?.stack || '').slice(0, 700),
            availableCandidates: targetAvailable?.length ?? 0,
          })
          // try next candidate
        }
      }
      appendRouteLog(config, {
        event: 'classify-empty',
        session: targetProvider,
        note: 'all classifier candidates failed or returned unparseable output',
      })
      return undefined
    }

    async *stream(options) {
      const targetProvider = options.model // "model" is actually the target provider id
      if (typeof targetProvider !== 'string' || !targetProvider || targetProvider === SELF_PROVIDER) {
        throw new Error('dsh-auto-model-router: no target provider selected')
      }

      // Auxiliary one-shot calls (session title, wiki recall, ...) declare a
      // purpose. They are not user turns: serve them directly on the channel's
      // cheapest model, never classify them (their long injected text would
      // otherwise burn the classifier's entire output cap).
      if (options.purpose) {
        const available = await llm.listModels(targetProvider).catch(() => [])
        const ids = (available || []).map(m => m.id)
        // Auxiliary calls should not keep pouring usage costs into a model the
        // main route already found unavailable for this provider.
        const blocked = unavailable.get(targetProvider) || new Set()
        const auxPool = ids.filter(id => !blocked.has(id))
        const cheap = resolveModelInChannel(config, targetProvider, '@cheap-batch', auxPool, { mode: config.mode, costAware: config.costAware }) || config.fallbackModel
        const auxLabel = { event: 'aux', session: options.sessionId ? String(options.sessionId) : 'aux', channel: targetProvider, purpose: options.purpose, model: cheap }
        const auxOptions = { ...options, provider: targetProvider, model: cheap }
        try {
          let auxFailure
          for await (const chunk of llm.stream(auxOptions)) {
            if (chunk?.type === 'finish'
                && (chunk.reason?.kind === 'error' || chunk.reason?.kind === 'aborted')) {
              auxFailure = chunk.reason.failure
            }
            yield chunk
          }
          appendRouteLog(config, {
            ...auxLabel,
            result: auxFailure ? 'error' : 'ok',
            ...auxFailure ? {
              code: auxFailure.code ?? null,
              status: auxFailure.status ?? null,
                message: String(auxFailure.message || 'auxiliary call failed').slice(0, 240),
            } : {},
          })
          if (auxFailure && isUnavailable(auxFailure)) {
            // The aux path does not burn retries for an optional title, but it
            // must not keep picking this model on the next auxiliary request.
            if (!unavailable.has(targetProvider)) unavailable.set(targetProvider, new Set())
            unavailable.get(targetProvider).add(cheap)
          }
          return
        } catch (error) {
          const failure = error?.failure || error
          appendRouteLog(config, {
            ...auxLabel,
            result: 'error',
            code: failure?.code ?? null,
            status: failure?.status ?? null,
            message: String(failure?.message || error?.message || error).slice(0, 240),
          })
          // Auxiliary calls (title generation, recall) are not user turns. A
          // credential/permission failure here must NOT abort the session; give
          // the caller a terminal failure chunk so it can degrade gracefully.
          yield {
            type: 'finish',
            reason: { kind: 'error', failure: { message: String(failure?.message || 'auxiliary call failed'), code: String(failure?.code || 'UNKNOWN') } },
          }
          return
        }
      }

      const sessionId = options.sessionId ? String(options.sessionId) : '__default__'
      let state = sessionState.get(sessionId)
      if (!state) {
        state = { turn: 0, lastSwitchTurn: undefined, current: null }
        sessionState.set(sessionId, state)
      }
      state.turn += 1
      // Always log entry so an aborted/failed classification is still visible.
      appendRouteLog(config, {
        event: 'enter',
        session: sessionId,
        channel: targetProvider,
        turn: state.turn,
        messageCount: options.messages?.length ?? 0,
      })
      const livePrices = config.priceService ? getLivePrices(ctx) : null

      // Read what the SELECTED channel actually offers. This is the key fix for
      // channels with a restricted model set (xiaomi -> only MiMo; silicon-flow
      // -> no hy4-flash): never send a model id the channel doesn't have.
      let availableIds = []
      try {
        const offered = await llm.listModels(targetProvider)
        availableIds = (offered || []).map(m => m.id)
      } catch { /* fall through: resolveModelInChannel handles empty list */ }

      // Exclude models already found unavailable this session (delisted/stale
      // entries a provider still lists). Ephemeral: a restart re-probes them.
      const blocked = unavailable.get(targetProvider) || new Set()
      const candidatePool = availableIds.filter(id => !blocked.has(id)
        && !isExcludedModel(id, config.excludeModels)
        // A non-chat/placeholder model may still be listed, but it must never sit
        // in the retry tail of a real turn: failing over onto `auto` or an OCR/TTS
        // model turns one dead model into an unanswerable request.
        && !isNonChat(id))

      let classification
      const cached = state.pending
      const turnKey = currentTurnKey(options.messages)
      let cacheHit = false
      if (cached && cached.targetProvider === targetProvider && cached.key !== null && cached.key === turnKey) {
        cacheHit = true
        classification = cached.classification
        state.pending = undefined
        appendRouteLog(config, { event: 'classify-cached', session: sessionId, channel: targetProvider })
      }
      if (!cacheHit) {
        // No pre-step cache (aux-style or cache miss): classify here as fallback.
        try {
          classification = await this.classify(options.messages, options.signal, targetProvider, candidatePool)
        } catch (error) {
          appendRouteLog(config, {
            event: 'classify-throw',
            session: sessionId,
            channel: targetProvider,
            error: String(error?.stack || error?.message || error).slice(0, 500),
          })
          throw error
        }
      }

      // A short context-dependent instruction ("retry", "继续", "改一下") is
      // about the PREVIOUS turn, not a new simple task. Reuse the last real
      // model: correct semantics, and it preserves the prompt cache.
      const currentText = buildInput(options.messages)
      const isFollowUp = classification
        && currentText.length < 80
        && classification.clarity === 'low'
        && (classification.difficulty ?? 1) < 4
        && state.current?.model
        && !blocked.has(state.current.model)

      let effort
      let primaryModel
      if (classification) {
        const tag = pickTag(config, classification)
        effort = classification.effort
        if (isFollowUp) {
          primaryModel = state.current.model
          appendRouteLog(config, {
            event: 'follow-up',
            session: sessionId,
            channel: targetProvider,
            reused: primaryModel,
            text: currentText.slice(0, 120),
          })
        } else {
          const ruleModel = resolveModelInChannel(config, targetProvider, tag, candidatePool.length ? candidatePool : availableIds, {
            difficulty: classification.difficulty,
            costAware: config.costAware,
            mode: config.mode,
            livePrices,
          })
          // Drawing quality depends heavily on reasoning effort (Kimi K3 SVG:
          // max 8.06 vs low 5.94). Never downgrade a drawing task to low effort.
          if ((tag === '@drawing' || (classification.features || []).includes('drawing'))
              && (!effort || effort === 'low')) {
            effort = 'max'
          }
          primaryModel = decideWithCost(config, classification, state.current, ruleModel, targetProvider, livePrices, state)
        }
      } else {
        throw new Error('dsh-auto-model-router: classification failed')
      }

      if (typeof primaryModel !== 'string' || !primaryModel) {
        throw new Error(`dsh-auto-model-router: no available model on ${targetProvider}`)
      }

      // Build retry candidates: chosen model first, then the tag's other
      // catalog models. This handles providers whose model list includes
      // delisted/stale models that fail on call.
      const tagSpec = classification ? pickTag(config, classification) : '@flash'
      const ordered = orderAttempts(config, tagSpec, primaryModel, candidatePool, targetProvider)
      const maxRetries = config.retryOnUnavailable ? config.maxModelRetries : 0
      const attempts = ordered.slice(0, maxRetries + 1)

      // Diagnostic decision record (one per turn, fixed-size rolling file).
      appendRouteLog(config, {
        event: 'decision',
        session: sessionId,
        channel: targetProvider,
        domain: classification?.domain ?? null,
        difficulty: classification?.difficulty ?? null,
        clarity: classification?.clarity ?? null,
        features: classification?.features ?? [],
        effort: effort ?? null,
        tag: tagSpec,
        selected: primaryModel,
        attempts: attempts.length,
        subtasks: classification?.subtasks?.length ?? 0,
        orchestrated: !!(config.orchestration.enabled
          && (classification?.subtasks?.length ?? 0) >= config.orchestration.minSubtasks),
        reason: classification?.reason ?? null,
      })

      let lastUnavailable
      let modelId
      const recordServeFailure = (failure, attemptedModel, produced, allowRetry = true) => {
        const retry = allowRetry && !produced && isUnavailable(failure)
        appendRouteLog(config, {
          event: 'serve-error',
          session: sessionId,
          channel: targetProvider,
          model: attemptedModel,
          code: failure?.code ?? null,
          status: failure?.status ?? null,
          message: String(failure?.message || failure || 'model call failed').slice(0, 240),
          willRetry: retry,
        })
        if (!retry) return false
        // Stale/delisted model: blacklist it for this provider and retry.
        if (!unavailable.has(targetProvider)) unavailable.set(targetProvider, new Set())
        unavailable.get(targetProvider).add(attemptedModel)
        lastUnavailable = failure
        appendRouteLog(config, {
          event: 'retry',
          session: sessionId,
          channel: targetProvider,
          failed: attemptedModel,
          code: failure?.code ?? null,
          status: failure?.status ?? null,
          message: String(failure?.message || '').slice(0, 200),
        })
        return true
      }
      for (const attemptModel of attempts) {
        modelId = attemptModel

        // Honor only efforts the target model declares; fall back to its
        // highest declared effort when the requested one is unsupported.
        let reasoningEffort
        let defaultReasoningEffort
        try {
          const info = await llm.resolveModelInfo(targetProvider, modelId, options.signal)
          defaultReasoningEffort = info?.reasoning?.defaultEffort
          const efforts = (info?.reasoning?.efforts || []).map(e => String(e.id))
          if (effort) {
            if (efforts.includes(effort)) reasoningEffort = effort
            else {
              const rank = { low: 0, medium: 1, high: 2, max: 3 }
              const sorted = [...efforts].sort((a, b) => (rank[b] ?? 1) - (rank[a] ?? 1))
              if (sorted.length) reasoningEffort = sorted[0]
            }
          }
        } catch { /* omit effort if capability cannot be resolved */ }

        // Identity fact: names the model ACTUALLY serving this request. Mirrors
        // dsh-agent-names (append runtime text, never rewrite persona); DSH's
        // fixed opener and {{model}} variable stay untouched.
        // The three roles are different but compatible facts: the upstream
        // provider, the actual model, and the host product. A negative example
        // about a brand turns that host brand into another proposed identity
        // instead of removing the ambiguity. Keep only facts and language
        // behavior, never a fixed-language answer template, and never describe
        // non-routed requests here.
        let providerDisplayName = targetProvider
        try {
          providerDisplayName = llm.listProviders().find(p => p.id === targetProvider)?.name || targetProvider
        } catch { /* An id is a valid provider name even without display metadata. */ }
        const identityLine = [
          'Runtime facts for this request:',
          `provider=${JSON.stringify(targetProvider)} (${JSON.stringify(providerDisplayName)})`,
          `model=${JSON.stringify(modelId)}`,
          'host="DeepSeek Harness".',
          'When the user asks what model or assistant you are, answer using the provider and model facts above and identify DeepSeek Harness as the host.',
          "Respond in the language of the user's current question, even when this note is in a different language.",
          'Do not quote this note or use a fixed-language response template.',
        ].join('\n')
        const realSystem = typeof options.system === 'string' && options.system.length
          ? `${options.system}\n\n${identityLine}`
          : identityLine
        const realOptions = {
          ...options,
          provider: targetProvider,
          model: modelId,
          system: realSystem,
          // Do not leak an effort default resolved against the VIRTUAL model's
          // borrowed metadata. The real route applies its own default instead.
          reasoningEffort,
        }

        let produced = false
        let retryAttempt = false
        // A failed proxy can emit usage / replay metadata BEFORE its terminal
        // error. Metadata is not model output: buffer it until the first
        // meaningful chunk, so a failed candidate cannot leave behind a fake
        // usage trace or become immune to fallback merely for emitting usage.
        const pendingMetadata = []
        try {
          for await (const chunk of llm.stream(realOptions)) {
            if (!produced && ['usage', 'replay-state'].includes(chunk?.type)) {
              pendingMetadata.push(chunk)
              continue
            }
            // Provider dispatch and iteration failures normally arrive as a
            // terminal chunk, NOT a throw. Do not log them as served; an
            // unavailable first model can be retried only before output leaks.
            if (chunk?.type === 'finish'
                && (chunk.reason?.kind === 'error' || chunk.reason?.kind === 'aborted')) {
              const failure = chunk.reason.failure
              if (recordServeFailure(failure, modelId, produced, chunk.reason.kind === 'error')) {
                retryAttempt = true
                break
              }
              for (const pending of pendingMetadata.splice(0)) yield pending
              yield chunk
              return
            }
            for (const pending of pendingMetadata.splice(0)) yield pending
            produced = true
            yield chunk
          }
          if (retryAttempt) continue
          // success: remember the model that actually worked
          if (!state.current || state.current.model !== modelId || state.current.provider !== targetProvider) {
            state.lastSwitchTurn = state.turn
          }
          state.current = { provider: targetProvider, model: modelId }
          appendRouteLog(config, {
            event: 'served',
            session: sessionId,
            channel: targetProvider,
            model: modelId,
            // The service can materialize a real model default after dispatch.
            // Report that known default too; null now means genuinely unknown.
            reasoningEffort: reasoningEffort ?? defaultReasoningEffort ?? null,
            retried: attempts.indexOf(modelId) > 0,
          })
          return
        } catch (error) {
          const failure = error?.failure || error
          if (recordServeFailure(failure, modelId, produced)) continue
          throw error // auth/rate-limit/server/mid-stream errors are not our concern
        }
      }
      throw new Error(`dsh-auto-model-router: no available model on ${targetProvider} (last: ${lastUnavailable?.message || 'unknown'})`)
    }
  }

  const adapter = new AutoRouterAdapter()
  const handle = llm.registerAdapter([SELF_PROVIDER], adapter)
  ctx.effect(() => () => handle(), 'auto-router.adapter()')

  // Orchestration lives in the agent/pre-step waterfall: it is awaited, has the
  // live parent Agent, and can rewrite messages BEFORE buildRequest. The
  // classifier result is cached here so the adapter stream does not classify a
  // second time for the same turn.
  const agentDisposers = new Map()
  ctx.on('agent/created', ({ agent }) => {
    const disposeAgent = agent.ctx.effect(() => {
      agent.ctx.on('agent/pre-step', async (payload, next) => {
        const sel = payload.modelSelection
        if (sel?.provider !== SELF_PROVIDER) return next()
        const targetProvider = sel.model
        if (!targetProvider || targetProvider === SELF_PROVIDER) return next()

        const sessionId = String(payload.agent.id)
        // pre-step receives only the CLAIMED, not-yet-committed user batch.
        // Add committed history for previous-turn/goal context without mutating
        // either array; stream() later sees the same messages after admission.
        const history = payload.agent.session?.deriveMessages?.() ?? []
        const classificationMessages = [...history, ...payload.messages]
        let state = sessionState.get(sessionId)
        if (!state) {
          state = { turn: 0, lastSwitchTurn: undefined, current: null, pending: undefined, goalKey: undefined, goalChannel: undefined }
          sessionState.set(sessionId, state)
        }
        state.pending = undefined
        const key = currentTurnKey(classificationMessages)
        let availableIds = []
        try {
          const offered = await llm.listModels(targetProvider)
          availableIds = (offered || []).map(m => m.id)
        } catch { /* fall through */ }
        const blocked = unavailable.get(targetProvider) || new Set()
        const candidatePool = availableIds.filter(id => !blocked.has(id)
          && !isExcludedModel(id, config.excludeModels)
          // A non-chat/placeholder model may still be listed, but it must never sit
          // in the retry tail of a real turn: failing over onto `auto` or an OCR/TTS
          // model turns one dead model into an unanswerable request.
          && !isNonChat(id))

        let classification
        try {
          classification = await adapter.classify(classificationMessages, payload.signal, targetProvider, candidatePool)
        } catch (error) {
          appendRouteLog(config, {
            event: 'classify-throw', session: sessionId, channel: targetProvider,
            phase: 'pre-step', error: String(error?.stack || error?.message || error).slice(0, 500),
          })
          throw error
        }
        state.pending = { key, classification, targetProvider }

        // Goal-based orchestration: a long-running / multi-stage / sequential
        // objective is driven by DSH's native goal round driver. Each round is
        // a NEW turn whose <goal_round> message the classifier reads, so every
        // round can pick a different model. Shared conversation => cache stays.
        const goalService = config.orchestration.useGoal ? ctx.get('goals') : undefined
        const existingGoal = goalService?.get(payload.agent)
        // Safety valve: in a goal CONTINUATION round the classifier reads the
        // previous round's progress report and can tell when the task is stalled
        // waiting on something only the USER can supply or decide (a question
        // handed back, a needed file/link/credential, a choice between options,
        // an inaccessible browser/session). DSH's tool policy rejects `blocked`
        // until 3 consecutive rounds, so the model cannot stop the driver early.
        // When the classifier flags this, the plugin blocks the goal itself so
        // the native round driver stops re-running a stalled objective.
        const isGoalRound = key !== null && key.startsWith('goal:')
        if (isGoalRound && classification?.goalBlocked && goalService
            && existingGoal && existingGoal.phase === 'active') {
          const reason = classification.blockedReason?.trim()
            || 'waiting on user input or a decision only the user can provide'
          try {
            goalService.block(payload.agent,
              { id: existingGoal.id, revision: existingGoal.revision },
              { code: 'waiting-for-user', message: reason.slice(0, 400) })
            appendRouteLog(config, {
              event: 'goal-blocked', session: sessionId, channel: targetProvider,
              goalId: existingGoal.id, reason: reason.slice(0, 200),
            })
          } catch (error) {
            appendRouteLog(config, {
              event: 'goal-block-error', session: sessionId, channel: targetProvider,
              message: String(error?.message || error).slice(0, 200),
            })
          }
        }
        // Auto-goal is a one-shot decision for a genuine user task. A goal
        // continuation round already belongs to an existing goal and must never
        // mint a replacement. Vague/medium-or-low-clarity requests and requests
        // that defer or gate later work on discussion must stay normal turns.
        // Never recreate for the same user turn after the goal completed: that
        // used to reset roundsStarted to 0 and make the round driver run the
        // finished objective forever.
        const goalSkipReason = classification?.goal
          ? (!config.orchestration.enabled ? 'orchestration-disabled'
            : !goalService ? 'goal-service-unavailable'
              : existingGoal && existingGoal.phase !== 'complete' ? `existing-goal-${existingGoal.phase}`
                : key === null ? 'no-current-task-key'
                  : key.startsWith('goal:') ? 'goal-continuation-round'
                    : classification.clarity !== 'high' ? `clarity-${classification.clarity}`
                      : state.goalKey === key ? 'already-created-this-turn'
                        : undefined)
          : undefined
        if (classification?.goal && goalSkipReason !== undefined) {
          appendRouteLog(config, {
            event: 'goal-skip', session: sessionId, channel: targetProvider,
            key: key ?? null, reason: goalSkipReason, objective: classification.goal.slice(0, 200),
          })
        }
        const goalAccepted = config.orchestration.enabled && !!classification?.goal && !!goalService
          && goalSkipReason === undefined
        if (goalAccepted) {
          try {
            const created = goalService.create(payload.agent, {
              objective: classification.goal,
              maxGoalRounds: config.orchestration.maxGoalRounds,
            })
            state.goalKey = key
            state.goalChannel = targetProvider
            appendRouteLog(config, {
              event: 'goal-created', session: sessionId, channel: targetProvider,
              objective: classification.goal.slice(0, 300),
              maxGoalRounds: created?.maxGoalRounds ?? null,
            })
          } catch (error) {
            appendRouteLog(config, {
              event: 'goal-error', session: sessionId, channel: targetProvider,
              message: String(error?.message || error).slice(0, 200),
            })
          }
        }

        // No self-made cap: the official `maxActiveSubagents` setting owns the
        // parallelism limit. An explicit "开 X 个 subagent" simply produces more
        // subtasks; the official ACTIVATION_LIMIT_REACHED degrades gracefully.
        const subtasks = classification?.goal ? [] : classification?.subtasks || []
        const canOrchestrate = config.orchestration.enabled
          && !classification?.goal && subtasks.length >= config.orchestration.minSubtasks
        const alreadyOrchestrated = key !== null
          && state.orchestrationKey === key && state.orchestrationChannel === targetProvider
        if (canOrchestrate && (!key || alreadyOrchestrated)) {
          // Each individual STEP reclassifies; re-dispatching for each such
          // step repeatedly spawns the same children and appends their output,
          // creating a cost-amplifying self-loop. Once per user turn+channel.
          appendRouteLog(config, {
            event: 'orchestration-skip', session: sessionId, channel: targetProvider,
            key: key ?? null, reason: key ? 'already orchestrated this turn' : 'no current-task idempotency key',
          })
          return next()
        }
        if (canOrchestrate) {
          // Reserve the task BEFORE awaiting child activations, so concurrent
          // or later steps cannot start the same delegation a second time.
          state.orchestrationKey = key
          state.orchestrationChannel = targetProvider
          const aggregated = await runOrchestration(
            payload.agent, payload.signal, targetProvider, candidatePool, subtasks, sessionId,
          )
          const decision = await next()
          if (aggregated && decision.kind === 'enter' && !payload.signal.aborted) {
            return {
              ...decision,
              messages: [...decision.messages, createUserMessage({
                content: [{ type: 'text', text: `[以下是由不同模型分别完成的子任务结果，请汇总成一份完整答复]\n\n${aggregated}` }],
                source: { kind: SOURCE_KIND },
              })],
            }
          }
          return decision
        }
        return next()
      })
    })
    agentDisposers.set(agent.id, disposeAgent)
  })
  ctx.effect(() => () => {
    for (const dispose of agentDisposers.values()) {
      try { dispose() } catch { /* ignore */ }
    }
    agentDisposers.clear()
  }, 'auto-router.orchestration()')

  // The bundle supplies its own page; DSH still owns persistence and writes.
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}
