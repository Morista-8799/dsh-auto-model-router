/**
 * Deterministic, network-free harness for the routing/orchestration contract.
 *
 * Run with plain Node: `node tests/orchestration-mock.mjs`.
 *
 * The plugin's DSH imports are replaced with small local seams before loading
 * its REAL index.js from a data URL. This is deliberately a test of the actual
 * plugin code (not a copy of its classifier/adapter logic) without paying for
 * model calls or mutating the desktop profile.
 */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const z = new Proxy(function () {}, {
  get: (_target, _prop) => () => z,
  apply: () => z,
})

const classifierInputs = []
const classifierResponses = []
let classifierCalls = 0
let failClassifier = false
const forwardedOptions = []

// Tiny in-channel price fixture (CNY / MTok): cheap Hy4, mid-price DeepSeek
// 1214 and expensive MiniMax-M4. Unlisted models stay price-unknown on purpose.
const MOCK_PRICES = {
  'hy4-flash': { i: 0.5, o: 2, c: 'CNY' },
  hy4: { i: 6, o: 18, c: 'CNY' },
  'glm-5.3-flash': { i: 0.8, o: 2.8, c: 'CNY' },
  'deepseek/deepseek-flash': { i: 1, o: 4, c: 'CNY' },
  'minimax-m4': { i: 5, o: 20, c: 'CNY' },
  // A third-party channel keeps BOTH dated flash SKUs alive, priced apart; the
  // official API sells only the undated alias above.
  'deepseek-v4.1-flash-1214': { i: 1.4, o: 5.6, c: 'CNY' },
  'deepseek-v4.1-flash-1017': { i: 1.2, o: 4.8, c: 'CNY' },
}

class MockAssembler {
  constructor() { this.blocksValue = []; this.finish = undefined }
  push(chunk) {
    if (chunk.type === 'block-start') this.blocksValue[chunk.index] = { type: chunk.blockType, text: '' }
    if (chunk.type === 'text-delta') this.blocksValue[chunk.index].text += chunk.text
    if (chunk.type === 'reasoning-delta') this.blocksValue[chunk.index] ??= { type: 'reasoning', text: '' }
    if (chunk.type === 'reasoning-delta') this.blocksValue[chunk.index].text += chunk.text
    if (chunk.type === 'finish') this.finish = chunk.reason
  }
  blocks() { return this.blocksValue.filter(Boolean) }
}

const mocks = {
  '@deepseek-ai/dsh-llm': {
    LlmAdapter: class {},
    BlockAssembler: MockAssembler,
    createUserMessage: (v) => ({ ...v, id: v.id ?? `plugin-${Date.now()}` }),
    ModelSelectionError: class extends Error {},
    extractTextContent: (blocks) => blocks.filter(b => b.type === 'text').map(b => b.text).join('\n'),
  },
  '@deepseek-ai/dsh-llm/adapter': {},
  '@deepseek-ai/dsh-util-async': { deadline: (signal) => ({ signal, [Symbol.dispose]() {} }) },
  '@deepseek-ai/dsh-llm/message': {
    extractTextContent: (blocks) => blocks.filter(b => b.type === 'text').map(b => b.text).join('\n'),
  },
  '@deepseek-ai/dsh-timeout': { deadline: (signal) => ({ signal, [Symbol.dispose]() {} }) },
  '@deepseek-ai/dsh-brand': { brandString: (v) => v },
  '@deepseek-ai/cordis': {},
  '@deepseek-ai/dsh-agent': {},
  '@deepseek-ai/schemastery': { z, default: z },
  './prices.js': { lookupPrice: (_provider, id) => MOCK_PRICES[id] || null },
  'node:url': await import('node:url'),
}

let source = await readFile(new URL('../index.js', import.meta.url), 'utf8')
// Dynamic source stacks are enormous due to the data URL; keep the actual
// first line visible so assertion failures do not dump hundreds of KB.
Error.prepareStackTrace = (error, frames) => `${error.name}: ${error.message}\n` + frames.slice(0, 8).map(frame => {
  const file = String(frame.getFileName() || '').replace(/(data:[^:]+):.*$/, '$1:<in-memory plugin>')
  return `    at ${frame.getFunctionName() || '<anonymous>'} (${file}:${frame.getLineNumber()}:${frame.getColumnNumber()})`
}).join('\n')
source = source.replaceAll(/^import \{([^}]+)\} from '([^']+)'$/gm,
  (_line, names, specifier) => `const {${names}} = globalThis.__orchestratorMocks[${JSON.stringify(specifier)}]`)
source = source.replaceAll(/^import ([\w$]+) from '([^']+)'$/gm,
  (_line, name, specifier) => `const ${name} = globalThis.__orchestratorMocks[${JSON.stringify(specifier)}]?.default ?? globalThis.__orchestratorMocks[${JSON.stringify(specifier)}]`)
globalThis.__orchestratorMocks = mocks
// Test-only imports of pure helpers, appended to the in-memory source rather
// than leasing internal wrappers into the actual plugin package's API.
source += '\nexport { versionOf as __testVersionOf, resolveModelInChannel as __testResolveModelInChannel, DEFAULT_TAGS as __testDefaultTags, isUnavailable as __testIsUnavailable, isExcludedModel as __testIsExcludedModel, normalizeModelId as __testNormalizeModelId, pickTag as __testPickTag, orderAttempts as __testOrderAttempts, resolvePrice as __testResolvePrice, bindLiveSettings as __testBindLiveSettings, lookupCustomPrice as __testLookupCustomPrice, normalizeCustomPrices as __testNormalizeCustomPrices, decideWithCost as __testDecideWithCost, isNonChat as __testIsNonChat, familyKey as __testFamilyKey, resolveConfig as __testResolveConfig, lookupPrice as __testLookupPrice }'
let plugin
try {
  plugin = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)
} catch (error) {
  // Do not print a 100-kilobyte base64 source URL on a load failure; make
  // the actual contract-violating import/service obvious instead.
  console.log('PLUGIN_LOAD_ERROR:', error?.message)
  throw error
}
assert.equal(typeof plugin.apply, 'function')
assert.equal(typeof plugin.Config, 'function')

const goalState = {
  value: undefined,
  createRequests: [],
  blockRequests: [],
  get: () => goalState.value,
  create: (_agent, req) => {
    goalState.createRequests.push(req)
    goalState.value = { phase: 'active', id: 'goal-1', maxGoalRounds: req.maxGoalRounds ?? 256, objective: req.objective }
    return goalState.value
  },
  block: (_agent, ref, reason) => {
    goalState.blockRequests.push({ ref, reason })
    goalState.value = { ...goalState.value, phase: 'blocked', blockedReason: reason }
    return goalState.value
  },
}

const available = [
  { id: 'hy4-flash', name: 'Hy4 flash' },
  { id: 'hy4', name: 'Hy4' },
  { id: 'deepseek-v4.1-flash-1017', name: 'DeepSeek V4.1 Flash' },
  { id: 'deepseek/deepseek-flash', name: 'DeepSeek V4.1 Flash 1214' },
  { id: 'minimax-m4', name: 'MiniMax M4' },
]
const activations = []
let adapter
let preStep
const context = {
  on: () => {},
  effect: () => () => {},
  inject: (_services, fn) => fn({ effect: callback => callback(), settings: { configure: () => () => {} } }),
  get(name) {
    if (name === 'goals') return goalState
    if (name === 'subagents') return {
      async startActivation(spec) {
        activations.push(spec)
        return {
          childId: `child-${activations.length}`,
          result: Promise.resolve({
            stopReason: 'completed',
            output: [{ type: 'text', text: `child result: ${spec.label}` }],
          }),
          dispose: async () => {},
        }
      },
    }
    return undefined
  },
  llm: {
    registerAdapter: (_names, a) => { adapter = a; return () => {} },
    listModels: async () => available.map(m => ({ ...m })),
    listProviders: () => [],
    resolveModelInfo: (_provider, model) => ({ id: model }),
    prepareCall: (config, signal, configure) => {
      const model = { reasoning: { efforts: [{ id: 'low' }, { id: 'high' }] } }
      const prepared = configure ? configure(config, model) : config
      return Promise.resolve({
        config: prepared,
        stream: async function* (options) {
          classifierInputs.push({
            system: options.system,
            text: options.messages.flatMap(m => m.content).filter(b => b.type === 'text').map(b => b.text).join('\n'),
          })
          const response = failClassifier ? { invalid: 'not-a-classification' }
            : (classifierResponses[classifierCalls++] || {
              domain: 'general', difficulty: 1, features: [], effort: 'low', goal: null, subtasks: [],
            })
          const text = JSON.stringify(response)
          yield { type: 'block-start', index: 0, blockType: 'text' }
          yield { type: 'text-delta', index: 0, text }
          yield { type: 'finish', reason: { kind: 'complete' } }
        },
      })
    },
    stream: async function* (options) {
      forwardedOptions.push(options)
      yield { type: 'finish', reason: { kind: 'complete' } }
    },
  },
}

plugin.apply(context, { enabled: true, diagnostics: false })
assert.ok(adapter, 'adapter registered')

const msg = (id, role, kind, text, extra = {}) => ({
  id, role, content: [{ type: 'text', text }], source: { kind, ...extra },
})
const agent = {
  id: 'session-goal',
  ctx: {
    on: (name, fn) => { if (name === 'agent/pre-step') preStep = fn },
    effect: (fn) => fn(),
  },
}
// Directly exercise the scoped pre-step registration rather than asking DSH to
// emit anything or creating a real session. Copy the registration shape here
// is intentionally avoided: `agent/created` is emitted by our context shim.
AssertNoopAgentCreatedRegistration(context, agent)

function AssertNoopAgentCreatedRegistration(ctx, a) {
  assert.equal(preStep, undefined, 'sanity: no pre-step before agent/created')
  // ctx.on above is intentionally a no-op; a fresh context captures its callback.
  void ctx
  let onCreated
  const harnessCtx = { ...context, on: (_name, cb) => { onCreated = cb }, effect: () => () => {} }
  plugin.apply(harnessCtx, { enabled: true, diagnostics: false })
  onCreated({ agent: a })
  assert.equal(typeof preStep, 'function', 'pre-step attached on agent/created')
}

const next = async () => ({ kind: 'enter', messages: [] })

// A genuinely multi-stage user request takes the native goal route, no child
// fan-out and no bespoke cap.
const original = msg('human-1', 'user', 'user', 'Do architecture, then SVG, then prose, then save files.')
classifierResponses.push({
  domain: 'coding', difficulty: 5, clarity: 'high', features: ['drawing'], effort: 'max',
  goal: 'Do architecture, then SVG, then prose, then save files.', subtasks: [],
})
let result = await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent,
  messages: [original],
  signal: new AbortController().signal,
}, next)
assert.equal(result.kind, 'enter')
assert.ok(goalState.value, 'goal created by pre-step')
assert.equal(goalState.createRequests[0].maxGoalRounds, 8, 'auto-created goals are capped against unattended spending')
assert.equal(activations.length, 0, 'a goal must not be run as parallel subtasks')
assert.equal(goalState.createRequests.length, 1)

// A completed goal must NOT be recreated for the same user turn/key on a
// later agent step. That reset roundsStarted to 0 and drove the finished
// objective forever. This is the exact loop observed in session-68d07cd0.
goalState.value = { ...goalState.value, phase: 'complete' }
classifierResponses.push({
  domain: 'coding', difficulty: 5, clarity: 'high', features: ['drawing'], effort: 'max',
  goal: 'Do architecture, then SVG, then prose, then save files.', subtasks: [],
})
classifierCalls = classifierResponses.length - 1
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent,
  messages: [original],
  signal: new AbortController().signal,
}, next)
assert.equal(goalState.createRequests.length, 1, 'a completed goal is not recreated for the same user task')

// A genuinely new user task still gets its own goal; the guard is per task,
// not a session-wide ban.
const nextTask = msg('human-next', 'user', 'user', 'Now audit the saved files and write a release note.')
classifierResponses.push({
  domain: 'coding', difficulty: 4, clarity: 'high', features: [], effort: 'high',
  goal: 'Audit the saved files, then write the release note.', subtasks: [],
})
classifierCalls = classifierResponses.length - 1
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent,
  messages: [nextTask],
  signal: new AbortController().signal,
}, next)
assert.equal(goalState.createRequests.length, 2, 'a new user task can still create its own goal')

// A goal continuation round belongs to the existing goal. Even if the
// classifier proposes a goal there, the plugin must not mint a replacement.
goalState.value = { ...goalState.value, phase: 'complete' }
const beforeContinuationCreates = goalState.createRequests.length
classifierResponses.push({
  domain: 'reasoning', difficulty: 4, clarity: 'high', features: [], effort: 'high',
  goal: 'Replace the active goal from a continuation round.', subtasks: [],
})
classifierCalls = classifierResponses.length - 1
const continuationGoalRound = msg('goal-round-recreate', 'user', 'goal', '<goal_round>Objective: keep working</goal_round>', {
  goalId: 'goal-1', revision: 1, round: 2,
})
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent,
  messages: [original, continuationGoalRound],
  signal: new AbortController().signal,
}, next)
assert.equal(goalState.createRequests.length, beforeContinuationCreates,
  'a goal continuation round never creates a replacement goal')

// Medium/low clarity means the request is semantically ambiguous. The
// classifier may guess at a goal, but the plugin must keep it as a normal turn.
const vague = msg('human-vague', 'user', 'user', '帮我看看这个东西，可能以后再说')
classifierResponses.push({
  domain: 'general', difficulty: 2, clarity: 'low', features: [], effort: 'low',
  goal: 'Investigate this thing, then discuss later steps.', subtasks: [],
})
classifierCalls = classifierResponses.length - 1
const vaguelyBefore = goalState.createRequests.length
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent,
  messages: [vague],
  signal: new AbortController().signal,
}, next)
assert.equal(goalState.createRequests.length, vaguelyBefore,
  'a vague request is not allowed to auto-create a goal')

// The next goal round carries the previous assistant's report. The input to
// the classifier must be phase-aware, not just the full objective again.
const goalRound = msg('goal-round-1', 'user', 'goal', '<goal_round>Objective: Rust then SVG then prose</goal_round>', {
  goalId: 'goal-1', revision: 1, round: 1,
})
const previous = msg('assistant-prior', 'assistant', 'model', 'Rust architecture is already complete. Next is prose, not drawing.')
const before = classifierCalls
classifierResponses.push({
  domain: 'reasoning', difficulty: 4, features: [], effort: 'high', goal: null, subtasks: [],
})
result = await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent,
  messages: [original, previous, goalRound],
  signal: new AbortController().signal,
}, next)
assert.equal(classifierCalls, before + 1, 'new goal round gets fresh classification')
const secondInput = classifierInputs.at(-1).text
assert.match(secondInput, /Goal continuation, round 1/)
assert.match(secondInput, /Rust architecture is already complete/)
assert.match(secondInput, /Previous round progress report/)

// Safety valve: a goal continuation round whose previous report shows the task
// is stalled waiting on the user must auto-block the goal so the native round
// driver stops re-running it. DSH's tool policy needs 3 rounds to block; the
// plugin does it in round 1. Real case: session-e222d143 (WeChat images gated
// behind a browser session only the user can access).
// These extra plugin.apply calls rebind the module-level adapter/preStep seams;
// save and restore them so the cache assertions below still target the first
// adapter instance.
const cacheTestAdapter = adapter
const cacheTestPreStep = preStep
const blockedAgent = {
  id: 'session-goal-blocked',
  ctx: { on: (n, fn) => { if (n === 'agent/pre-step') preStep = fn }, effect: fn => fn() },
}
let onCreatedBlocked
const ctxBlocked = { ...context, on: (_n, cb) => { onCreatedBlocked = cb } }
plugin.apply(ctxBlocked, { enabled: true, diagnostics: false })
onCreatedBlocked({ agent: blockedAgent })
goalState.value = { phase: 'active', id: 'goal-1', revision: 1, maxGoalRounds: 8, objective: 'fetch images' }
classifierResponses.push({
  domain: 'general', difficulty: 3, clarity: 'high', features: [], effort: 'high',
  goal: null, goal_blocked: true,
  blocked_reason: 'needs the image URLs copied from the user\'s verified browser page', subtasks: [],
})
classifierCalls = classifierResponses.length - 1
const stalledRound = msg('goal-round-stalled', 'user', 'goal', '<goal_round>Objective: fetch images</goal_round>', {
  goalId: 'goal-1', revision: 1, round: 2,
})
const blockedBefore = goalState.blockRequests.length
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: blockedAgent,
  messages: [original, stalledRound],
  signal: new AbortController().signal,
}, next)
assert.equal(goalState.blockRequests.length, blockedBefore + 1,
  'a stalled continuation round auto-blocks the goal to stop the driver')
assert.equal(goalState.blockRequests.at(-1).reason.code, 'waiting-for-user')
assert.match(goalState.blockRequests.at(-1).reason.message, /verified browser page/)
assert.equal(goalState.value.phase, 'blocked', 'the goal becomes blocked, not left active')

// A continuation round that still shows concrete progress must NOT be blocked.
const progressAgent = {
  id: 'session-goal-progress',
  ctx: { on: (n, fn) => { if (n === 'agent/pre-step') preStep = fn }, effect: fn => fn() },
}
let onCreatedProgress
const ctxProgress = { ...context, on: (_n, cb) => { onCreatedProgress = cb } }
plugin.apply(ctxProgress, { enabled: true, diagnostics: false })
onCreatedProgress({ agent: progressAgent })
classifierResponses.push({
  domain: 'coding', difficulty: 3, clarity: 'high', features: [], effort: 'high',
  goal: null, goal_blocked: false, subtasks: [],
})
classifierCalls = classifierResponses.length - 1
const activeRound = msg('goal-round-active', 'user', 'goal', '<goal_round>Objective: continue</goal_round>', {
  goalId: 'goal-1', revision: 1, round: 3,
})
const blockedBefore2 = goalState.blockRequests.length
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: progressAgent,
  messages: [original, activeRound],
  signal: new AbortController().signal,
}, next)
assert.equal(goalState.blockRequests.length, blockedBefore2,
  'an actionable continuation round is not blocked')
adapter = cacheTestAdapter
preStep = cacheTestPreStep

// Adapter consumes the cached result for the exact goal round; no duplicate LLM
// classifier call. All served models remain strings, never route objects.
const cachedCallCount = classifierCalls
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tencent-cloud',
  messages: [original, previous, goalRound], sessionId: agent.id,
  signal: new AbortController().signal,
})) { /* discard chunks; success is the contract */ }
assert.equal(classifierCalls, cachedCallCount, 'adapter does not classify a cached round twice')

// Independent parallel subtasks use explicit real routes only. No child ever
// inherits auto-router and causing recursive nested classification.
const childAgent = {
  id: 'session-subtasks',
  ctx: { on: (n, fn) => { if (n === 'agent/pre-step') preStep = fn }, effect: fn => fn() },
}
let onCreated2
const ctx2 = { ...context, on: (_n, cb) => { onCreated2 = cb } }
plugin.apply(ctx2, { enabled: true, diagnostics: false })
onCreated2({ agent: childAgent })
classifierResponses.push({
  domain: 'coding', difficulty: 3, features: [], goal: null,
  subtasks: [
    { label: 'SVG', domain: 'coding', features: ['drawing'], difficulty: 3, prompt: 'Draw an SVG icon.' },
    { label: 'Tiny code', domain: 'coding', features: [], difficulty: 1, prompt: 'Fix indentation.' },
  ],
})
result = await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: childAgent,
  messages: [{ ...original, id: 'human-2' }],
  signal: new AbortController().signal,
}, next)
assert.equal(activations.length, 2)
for (const activation of activations) {
  assert.equal(activation.delivery, 'caller')
  assert.equal(activation.agentOptions.provider, 'tencent-cloud')
  assert.ok(available.some(m => m.id === activation.agentOptions.model), 'child has real in-channel model')
  assert.ok(!String(activation.agentOptions.model).startsWith('auto-router/'))
}
const injected = result.messages.at(-1)
assert.match(injected.content[0].text, /child result: SVG/)
assert.match(injected.content[0].text, /child result: Tiny code/)

// A follow-up agent STEP must not respawn the same task. Later steps can still
// produce the same classification JSON (this is not a mock of a static parse).
const twoLowTasks = {
  domain: 'coding', difficulty: 3, features: [], effort: 'low', goal: null,
  subtasks: [
    { label: 'Tiny A', domain: 'coding', features: [], difficulty: 1, prompt: 'Fix one indent.' },
    { label: 'Tiny B', domain: 'coding', features: [], difficulty: 1, prompt: 'Change one variable name.' },
  ],
}
classifierResponses.push(twoLowTasks, twoLowTasks)
classifierCalls = classifierResponses.length - 2
const beforeRepeatedStep = activations.length
const sameUserStep = {
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: childAgent,
  messages: [{ ...original, id: 'human-2' }],
  signal: new AbortController().signal,
}
await preStep(sameUserStep, next)
assert.equal(activations.length, beforeRepeatedStep, 'the SAME user step must not delegate again')
await preStep(sameUserStep, next)
assert.equal(activations.length, beforeRepeatedStep, 'nor should a later agent STEP create another pair')

// A human prompt that arrives after a goal continuation is the new task; it
// must not be shadowed by a historical goal-round message elsewhere in history.
classifierResponses.push({ domain: 'writing', difficulty: 2, features: [], effort: 'low', goal: null, subtasks: [] })
const currentUser = { ...original, id: 'human-after-goal', content: [{ type: 'text', text: 'Actually write two lines.' }] }
await preStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: childAgent,
  messages: [original, previous, goalRound, currentUser],
  signal: new AbortController().signal,
}, next)
assert.match(classifierInputs.at(-1).text, /Actually write two lines/)
assert.doesNotMatch(classifierInputs.at(-1).text, /Goal continuation, round/)

// A cached classifier failure is a CONSUMED failure, not a cache miss. Strict
// mode rejects once; it never repeats all candidate calls in the same turn.
let failingPreStep
const failingAgent = {
  id: 'session-classify-failure',
  ctx: { on: (_n, fn) => { failingPreStep = fn }, effect: fn => fn() },
}
let onCreatedFailing
const ctxFailing = { ...context, on: (_n, cb) => { onCreatedFailing = cb } }
plugin.apply(ctxFailing, { enabled: true, onClassifyFailure: 'error', diagnostics: false })
onCreatedFailing({ agent: failingAgent })
classifierResponses.length = 0
classifierCalls = 0
failClassifier = true
await failingPreStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: failingAgent,
  messages: [{ ...original, id: 'human-unparseable' }],
  signal: new AbortController().signal,
}, next)
const callsBeforeStrictFailure = classifierCalls
await assert.rejects(async () => {
  for await (const _ of adapter.stream({
    provider: 'auto-router', model: 'tencent-cloud',
    messages: [{ ...original, id: 'human-unparseable' }],
    sessionId: failingAgent.id,
    signal: new AbortController().signal,
  })) { /* no output expected */ }
}, /classification failed/)
assert.equal(classifierCalls, callsBeforeStrictFailure, 'strict failure must not re-run the classifier')

// A difficulty-3 reasoning task enters the value tag and picks by per-turn
// price, not simply the strongest/first reasoning entry (which is MiniMax-M4).
failClassifier = false
let valuePreStep
const valueAgent = {
  id: 'session-value-routing',
  ctx: { on: (_n, fn) => { valuePreStep = fn }, effect: fn => fn() },
}
let onCreatedValue
const ctxValue = { ...context, on: (_n, cb) => { onCreatedValue = cb } }
plugin.apply(ctxValue, { enabled: true, diagnostics: false })
onCreatedValue({ agent: valueAgent })
classifierResponses.push({
  domain: 'reasoning', difficulty: 3, features: [], effort: 'high', goal: null, subtasks: [],
})
await valuePreStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: valueAgent,
  messages: [{ ...original, id: 'human-value-reasoning' }],
  signal: new AbortController().signal,
}, next)
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tencent-cloud',
  messages: [{ ...original, id: 'human-value-reasoning' }], sessionId: valueAgent.id,
  signal: new AbortController().signal,
})) { /* just capture the forwarded model */ }
assert.equal(forwardedOptions.at(-1).model, 'hy4-flash', 'moderate work uses the cheapest sufficient priced model')

// Even without price ranking, an unversioned DeepSeek alias resolves to 1214
// instead of letting visible 1017 win versionOf()'s game.
let versionPreStep
const versionAgent = {
  id: 'session-latest-version',
  ctx: { on: (_n, fn) => { versionPreStep = fn }, effect: fn => fn() },
}
let onCreatedVersion
const ctxVersion = { ...context, on: (_n, cb) => { onCreatedVersion = cb } }
plugin.apply(ctxVersion, { enabled: true, costAware: false, diagnostics: false })
onCreatedVersion({ agent: versionAgent })
classifierResponses.push({ domain: 'coding', difficulty: 3, features: [], goal: null, subtasks: [] })
await versionPreStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' }, agent: versionAgent,
  messages: [{ ...original, id: 'human-version-priority' }], signal: new AbortController().signal,
}, next)
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tencent-cloud',
  messages: [{ ...original, id: 'human-version-priority' }], sessionId: versionAgent.id,
  signal: new AbortController().signal,
})) { /* no output needed */ }
assert.equal(plugin.__testVersionOf('deepseek/deepseek-flash'), 1214)
assert.equal(plugin.__testVersionOf('deepseek-v4.1-flash-1017'), 1017)
assert.equal(plugin.__testResolveModelInChannel({
  tags: plugin.__testDefaultTags, fallbackModel: 'hy4-flash', excludeModels: [],
  costEstimate: { inputTokens: 20000, outputTokens: 2000, usdToCny: 7.2 },
}, 'tencent-cloud', '@coding-fast', available.map(m => m.id), { costAware: false }), 'deepseek/deepseek-flash')
assert.equal(forwardedOptions.at(-1).model, 'deepseek/deepseek-flash', '1214 alias wins over visible 1017')

// Small-proxy regression: primary DS is unusable upstream, emits usage BEFORE
// the 503, and only three catalog models exist. Metadata-only failure must NOT
// poison the rest of routing. A healthy candidate is streamed instead of simply
// reporting the first model's upstream failure.
let proxyPreStep
const proxyAgent = {
  id: 'session-small-proxy-fallback',
  ctx: { on: (_n, fn) => { proxyPreStep = fn }, effect: fn => fn() },
}
let onCreatedProxy
const proxyCtx = {
  ...context,
  on: (_n, cb) => { onCreatedProxy = cb },
  llm: {
    ...context.llm,
    listModels: async () => [
      { id: 'deepseek/deepseek-v4.1-flash' },
      { id: 'healthy-other' },
      { id: 'third-other' },
    ],
    stream: async function* (options) {
      forwardedOptions.push(options)
      if (options.model === 'deepseek/deepseek-v4.1-flash') {
        yield { type: 'usage', usage: { inputTokens: 1, outputTokens: 0 } }
        yield {
          type: 'finish',
          reason: {
            kind: 'error',
            failure: {
              code: 'SERVER', status: 503,
              message: '503: {"type":"code_plan.upstream_unavailable","code":"upstream_unavailable","message":"暂无可用渠道 / No upstream available."}',
            },
          },
        }
        return
      }
      yield { type: 'block-start', index: 0, blockType: 'text' }
      yield { type: 'text-delta', index: 0, text: 'healthy proxy output' }
      yield { type: 'finish', reason: { kind: 'complete' } }
    },
  },
}
plugin.apply(proxyCtx, { enabled: true, diagnostics: false })
onCreatedProxy({ agent: proxyAgent })
classifierResponses.push({ domain: 'tool-heavy', difficulty: 3, features: [], effort: 'high', goal: null, subtasks: [] })
await proxyPreStep({
  modelSelection: { provider: 'auto-router', model: 'tokenca' }, agent: proxyAgent,
  messages: [{ ...original, id: 'human-proxy-upstream' }], signal: new AbortController().signal,
}, next)
const proxyCallsBeforeAdapter = forwardedOptions.length
const proxyChunks = []
for await (const chunk of adapter.stream({
  provider: 'auto-router', model: 'tokenca',
  messages: [{ ...original, id: 'human-proxy-upstream' }], sessionId: proxyAgent.id,
  signal: new AbortController().signal,
})) proxyChunks.push(chunk)
assert.deepEqual(forwardedOptions.slice(proxyCallsBeforeAdapter).map(o => o.model), [
  'deepseek/deepseek-v4.1-flash', 'healthy-other',
], '503 upstream_unavailable tries the next real candidate')
assert.ok(proxyChunks.some(c => c.text === 'healthy proxy output'), 'healthy output reaches consumer')
assert.ok(!proxyChunks.some(c => c.reason?.kind === 'error'), 'failed candidate terminal error is not leaked')
assert.ok(!proxyChunks.some(c => c.type === 'usage'), 'failed candidate metadata is not leaked')
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tokenca', purpose: 'session-title',
  messages: [{ ...original, id: 'human-proxy-upstream' }],
})) { /* auxiliary calls bypass classification */ }
assert.equal(forwardedOptions.at(-1).model, 'healthy-other', 'auxiliary calls skip the blacklisted model')

// Classification also marks a dead upstream unhealthy. Otherwise each retry
// repeats the same token-burning pattern before even reaching the real model.
let badClassifierPreStep
const badClassifierModel = 'deepseek/deepseek-v4.1-flash'
let badClassifierCalls = 0
const badClassifierCtx = {
  ...context,
  llm: {
    ...context.llm,
    listModels: async () => [
      { id: badClassifierModel }, { id: 'healthy-one' }, { id: 'healthy-two' },
    ],
    prepareCall: (config, signal, configure) => {
      if (config.model === badClassifierModel) {
        badClassifierCalls++
        return Promise.resolve({
          config,
          stream: async function* () {
            yield {
              type: 'finish', reason: {
                kind: 'error', failure: {
                  code: 'SERVER', status: 503,
                  message: '503 {"type":"code_plan.upstream_unavailable","message":"暂无可用渠道 / No upstream available."}',
                },
              },
            }
          },
        })
      }
      return context.llm.prepareCall(config, signal, configure)
    },
  },
}
let onCreatedBadClassifier
const classifierAgent = {
  id: 'session-bad-classifier',
  ctx: { on: (_n, fn) => { badClassifierPreStep = fn }, effect: fn => fn() },
}
const classifierCaptureCtx = { ...badClassifierCtx, on: (_n, cb) => { onCreatedBadClassifier = cb } }
plugin.apply(classifierCaptureCtx, { enabled: true, diagnostics: false })
onCreatedBadClassifier({ agent: classifierAgent })
for (const id of ['bad-classifier-one', 'bad-classifier-two']) {
  await badClassifierPreStep({
    modelSelection: { provider: 'auto-router', model: 'tokenca' }, agent: classifierAgent,
    messages: [{ ...original, id }], signal: new AbortController().signal,
  }, next)
}
assert.equal(badClassifierCalls, 1, 'dead upstream classifier is not retried on the next turn')
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tokenca', purpose: 'session-title',
  messages: [{ ...original, id: 'bad-classifier-two' }],
})) { /* auxiliary titles should choose the healthy route */ }
assert.equal(forwardedOptions.at(-1).model, 'healthy-one', 'even title generation skips the dead upstream')

// Cordis lifecycle seam: once apply() has acquired the service, ANY further
// `ctx.llm` access is made to fail. Routing must use the captured service in
// subsequent classification/prestep/main/aux calls, not repeatedly resolve it.
let capturedLlmPreStep
let llmAccesses = 0
const serviceLifeCycleCtx = {
  ...context,
  on: (_name, cb) => { onCreatedServiceLife = cb },
}
let onCreatedServiceLife
Object.defineProperty(serviceLifeCycleCtx, 'llm', {
  configurable: true,
  get() {
    if (llmAccesses++ > 0) throw new Error('cannot get required service "llm" in inactive context')
    return context.llm
  },
})
const serviceLifeAgent = {
  id: 'session-service-lifecycle',
  ctx: { on: (_n, fn) => { capturedLlmPreStep = fn }, effect: fn => fn() },
}
plugin.apply(serviceLifeCycleCtx, { enabled: true, diagnostics: false })
onCreatedServiceLife({ agent: serviceLifeAgent })
classifierResponses.push({ domain: 'general', difficulty: 1, features: [], goal: null, subtasks: [] })
classifierCalls = classifierResponses.length - 1
await capturedLlmPreStep({
  modelSelection: { provider: 'auto-router', model: 'tencent-cloud' },
  agent: serviceLifeAgent,
  messages: [{ ...original, id: 'human-stable-service' }],
  signal: new AbortController().signal,
}, next)
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tencent-cloud',
  messages: [{ ...original, id: 'human-stable-service' }],
  sessionId: serviceLifeAgent.id,
  signal: new AbortController().signal,
  system: 'Original host system prompt.',
})) { /* the main request must retain the original system prompt */ }
assert.ok(forwardedOptions.at(-1).system.startsWith('Original host system prompt.\n\nRuntime facts for this request:'),
  'runtime identity facts augment rather than replace the original system prompt')
assert.ok(forwardedOptions.at(-1).system.includes("Respond in the language of the user's current question"))
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'tencent-cloud', purpose: 'session-title',
  messages: [{ ...original, id: 'human-stable-service' }],
  system: 'Original host system prompt.',
})) { /* no exception means the captured LLM service is still used */ }
assert.equal(llmAccesses, 1, 'LLM service is captured once at apply, never re-resolved on an inactive scope')

const identityPrompt = forwardedOptions.find(o => typeof o.system === 'string'
  && o.system.includes('Runtime facts for this request'))
assert.ok(identityPrompt, 'routed main request gets runtime facts')
assert.ok(identityPrompt.system.includes(`provider="${identityPrompt.provider}"`))
assert.ok(identityPrompt.system.includes(`model=${JSON.stringify(identityPrompt.model)}`))
assert.ok(identityPrompt.system.includes('host="DeepSeek Harness"'))
assert.ok(identityPrompt.system.includes('answer using the provider and model facts above'))
assert.ok(identityPrompt.system.includes("Respond in the language of the user's current question"))
assert.ok(identityPrompt.system.includes('Do not quote this note or use a fixed-language response template.'))
assert.ok(!identityPrompt.system.includes('For identity questions in Chinese'),
  'identity answers must not be forced into Chinese')
assert.ok(!identityPrompt.system.includes('我是{provider}提供的{model}模型'),
  'no fixed-language identity answer template is injected')
assert.ok(!/do not substitute|do not add any other company|do not call yourself DeepSeek/i.test(identityPrompt.system),
  'identity prompt contains no negative brand-identity examples')

// Direct Moonshot/provider options are NOT ours. The scoped pre-step must
// leave both the decision and message list untouched and avoid the classifier.
const directNext = async () => ({ kind: 'enter', messages: [], untouchedByPlugin: true })
const classifierCountBeforeDirect = classifierCalls
const directDecision = await capturedLlmPreStep({
  modelSelection: { provider: 'tokenca', model: 'moonshotai/kimi-k3.1-pro' },
  agent: serviceLifeAgent,
  messages: [{ ...original, id: 'direct-moonshot-not-auto' }],
  signal: new AbortController().signal,
}, directNext)
assert.equal(directDecision.untouchedByPlugin, true, 'direct route passes pre-step unchanged')
assert.equal(directDecision.messages.length, 0, 'no identity text is injected into a direct route')
assert.equal(classifierCalls, classifierCountBeforeDirect, 'direct routes do not invoke our classifier')
// --- Regression: alicloud-style "product is not activated" 400 must retry ---
// Providers phrase "listed but not usable on your key" many ways; alicloud
// DashScope returns 400 invalid_parameter_error "The product is not activated".
// Before the fix this matched NO isUnavailable() branch (code INVALID_REQUEST,
// message had none of the old 400 keywords) -> willRetry:false, 400 surfaced.
assert.equal(plugin.__testIsUnavailable({
  code: 'INVALID_REQUEST', status: 400,
  message: '400: {"message":"The product is not activated, please confirm that you have activated products and try again after activation.","type":"invalid_request_error","param":null,"code":"invalid_parameter_error"}',
}), true, 'alicloud "product is not activated" 400 is an unavailable model')
// Regression guards: still false for genuine rate limits / generic bad requests.
assert.equal(plugin.__testIsUnavailable({ code: 'RATE_LIMIT', status: 429, message: 'Too many requests' }), false)
assert.equal(plugin.__testIsUnavailable({ code: 'INVALID_REQUEST', status: 400, message: 'context length exceeded' }), false, 'a generic 400 with no model/activation wording is not unavailable')
// Regression guards: previously handled cases still match.
assert.equal(plugin.__testIsUnavailable({ code: 'MODEL_NOT_FOUND', status: 400 }), true)
assert.equal(plugin.__testIsUnavailable({ code: 'SERVER', status: 503, message: '暂无可用渠道 / No upstream available.' }), true)
assert.equal(plugin.__testIsUnavailable({ status: 403, message: '403002 not authorized to access model' }), true)

// --- excludeModels must match the way tags select: case-insensitive, prefix-stripped ---
// alicloud exposes "ZHIPU/GLM-5.3-Flash"; the configured exclude entry is the bare
// "glm-5.3-flash". Strict case-equality missed it; the tag pattern then selected it.
assert.equal(plugin.__testIsExcludedModel('ZHIPU/GLM-5.3-Flash', ['glm-5.3-flash']), true)
assert.equal(plugin.__testIsExcludedModel('GLM-5.3-Flash', ['glm-5.3-flash']), true, 'case differences do not slip past exclude')
assert.equal(plugin.__testIsExcludedModel('glm-5.3-flashx', ['glm-5.3-flash']), true, 'substring after normalization: flash covers flashx')
assert.equal(plugin.__testIsExcludedModel('deepseek-v4.1-flash', ['glm-5.3-flash', 'qwen3.8-27b']), false, 'unrelated models are not excluded')
assert.equal(plugin.__testIsExcludedModel('Qwen/Qwen3.8-27B', ['qwen3.8-27b']), true, 'prefixed CamelCase qwen excluded by bare id')
assert.equal(plugin.__testIsExcludedModel('anything', []), false)
assert.equal(plugin.__testNormalizeModelId('ZHIPU/GLM-5.3-Flash'), 'glm-5.3-flash')

// --- End-to-end: the 400 no longer terminates; the adapter retries the next candidate ---
let notActivatedPreStep
const notActivatedAgent = { id: 'session-not-activated', ctx: { on: (_n, fn) => { notActivatedPreStep = fn }, effect: fn => fn() } }
let onCreatedNotActivated
const notActivatedModel = 'alicloud/GLM-5.3-Flash'
const notActivatedCtx = {
  ...context,
  on: (_n, cb) => { onCreatedNotActivated = cb },
  llm: {
    ...context.llm,
    listModels: async () => [{ id: notActivatedModel }, { id: 'deepseek-v4.1-flash' }],
    stream: async function* (options) {
      forwardedOptions.push(options)
      if (options.model === notActivatedModel) {
        yield { type: 'finish', reason: { kind: 'error', failure: {
          code: 'INVALID_REQUEST', status: 400,
          message: '400: {"message":"The product is not activated, please confirm that you have activated products and try again after activation.","type":"invalid_request_error","param":null,"code":"invalid_parameter_error"}',
        } } }
        return
      }
      yield { type: 'block-start', index: 0, blockType: 'text' }
      yield { type: 'text-delta', index: 0, text: 'recovered after activation 400' }
      yield { type: 'finish', reason: { kind: 'complete' } }
    },
  },
}
plugin.apply(notActivatedCtx, { enabled: true, costAware: false, diagnostics: false })
onCreatedNotActivated({ agent: notActivatedAgent })
classifierResponses.push({ domain: 'general', difficulty: 1, features: [], effort: 'low', goal: null, subtasks: [] })
classifierCalls = classifierResponses.length - 1
await notActivatedPreStep({
  modelSelection: { provider: 'auto-router', model: 'alicloud' }, agent: notActivatedAgent,
  messages: [{ ...original, id: 'human-not-activated' }], signal: new AbortController().signal,
}, next)
const notActivatedBefore = forwardedOptions.length
const notActivatedChunks = []
for await (const chunk of adapter.stream({
  provider: 'auto-router', model: 'alicloud',
  messages: [{ ...original, id: 'human-not-activated' }], sessionId: notActivatedAgent.id,
  signal: new AbortController().signal,
})) notActivatedChunks.push(chunk)
assert.deepEqual(forwardedOptions.slice(notActivatedBefore).map(o => o.model), [
  notActivatedModel, 'deepseek-v4.1-flash',
], 'a "product is not activated" 400 retries the next real candidate instead of surfacing')
assert.ok(notActivatedChunks.some(c => c.text === 'recovered after activation 400'), 'healthy candidate output reaches the consumer')
assert.ok(!notActivatedChunks.some(c => c.reason?.kind === 'error'), 'the 400 terminal error is not leaked to the consumer')
// The dead model is now blacklisted, so an auxiliary call skips it too.
for await (const _ of adapter.stream({
  provider: 'auto-router', model: 'alicloud', purpose: 'session-title',
  messages: [{ ...original, id: 'human-not-activated' }],
})) { /* aux bypasses classification */ }
assert.equal(forwardedOptions.at(-1).model, 'deepseek-v4.1-flash', 'auxiliary calls skip the blacklisted not-activated model')

// --- Regression: extraction work must NOT be routed to a flagship drawer ---
// Real session-f74117cc: "抓取官方 icon 再设计新图标" is one goal with two stages.
// The classifier used to stamp `drawing` on round 1 (the fetch/copy stage), so
// a whole turn of file copying ran on MiniMax-M4 at flagship prices.
const extractionTags = plugin.__testDefaultTags
assert.ok(extractionTags.extraction, 'extraction tag exists in defaults')
assert.equal(extractionTags.extraction[0], 'hy4-flash', 'extraction leads with the cheapest capable model')
assert.ok(!extractionTags.extraction.some(p => p.includes('minimax-m4')), 'extraction never lists a flagship drawer')
assert.ok(!extractionTags.tool.some(p => p.includes('minimax-m4')), 'tool work no longer starts on MiniMax-M4')
// pickTag treats extraction as a hard COST constraint, ahead of domain tags.
assert.equal(plugin.__testPickTag({ tags: extractionTags, routes: [] }, {
  domain: 'tool-heavy', difficulty: 4, features: ['extraction'],
}), '@extraction', 'extraction outranks a hard tool-heavy turn')
assert.equal(plugin.__testPickTag({ tags: extractionTags, routes: [] }, {
  domain: 'coding', difficulty: 3, features: ['extraction'],
}), '@extraction', 'extraction outranks coding too')
assert.equal(plugin.__testPickTag({ tags: extractionTags, routes: [] }, {
  domain: 'coding', difficulty: 3, features: ['drawing'],
}), '@drawing', 'a genuine drawing turn still wins over everything')
// Within a cheap channel, extraction resolves to the cheap model even though
// MiniMax-M4 and a pricier DeepSeek are both offered.
const extractionPool = ['minimax-m4', 'hy4-flash', 'deepseek/deepseek-flash', 'glm-5.3-flash']
assert.equal(plugin.__testResolveModelInChannel({
  tags: extractionTags, fallbackModel: 'hy4-flash', excludeModels: [],
  costEstimate: { inputTokens: 20000, outputTokens: 2000, usdToCny: 7.2 },
}, 'tencent-cloud', '@extraction', extractionPool, { difficulty: 4, costAware: true }), 'hy4-flash',
  'a hard extraction turn still lands on the cheap model, never MiniMax-M4')

// --- Regression: third-party channels keep 1017 AND 1214; newest must win ---
// Both are stable, separately priced models on TokenHub/suanqiao — unlike the
// official API which only serves the latest. Failover must not downgrade.
const bothVersions = ['deepseek-v4.1-flash-1017', 'deepseek-v4.1-flash-1214', 'hy4-flash']
assert.equal(plugin.__testResolveModelInChannel({
  tags: extractionTags, fallbackModel: 'hy4-flash', excludeModels: [],
  costEstimate: { inputTokens: 20000, outputTokens: 2000, usdToCny: 7.2 },
}, 'tencent-cloud', '@flash', bothVersions, { difficulty: 3, costAware: false }), 'deepseek-v4.1-flash-1214',
  '1214 wins the head-to-head against 1017')
const orderedAttempts = plugin.__testOrderAttempts({ tags: extractionTags }, '@flash', 'deepseek-v4.1-flash-1214', bothVersions)
assert.equal(orderedAttempts[0], 'deepseek-v4.1-flash-1214', 'chosen model stays first')
assert.ok(orderedAttempts.indexOf('deepseek-v4.1-flash-1214') < orderedAttempts.indexOf('deepseek-v4.1-flash-1017'),
  'older version is only a fallback, never the preferred candidate')
assert.ok(orderedAttempts.includes('deepseek-v4.1-flash-1017'), 'the older version stays available as a real fallback')

// --- Regression: non-chat/placeholder models never sit in a chat retry tail ---
for (const id of ['auto', 'z-image-turbo', 'hy-3d-3.6', 'qwen3-tts-flash', 'deepseek-ai/DeepSeek-OCR', 'qwen-mt-lite', 'Qwen/Qwen3-Embedding-8B']) {
  assert.equal(plugin.__testIsNonChat(id), true, `${id} must not be a chat fallback`)
}
for (const id of ['hy4', 'hy4-flash', 'glm-5.4', 'minimax-m4', 'deepseek/deepseek-flash', 'deepseek-v4.1-flash-1214', 'kimi-k3.1-pro', 'mimo-v2.6-pro', 'qwen4-max', 'step-5']) {
  assert.equal(plugin.__testIsNonChat(id), false, `${id} is a legitimate chat model`)
}
// Non-chat filtering lives in candidatePool construction, not inside orderAttempts.
// The mock already exercises the real pool filter via available -> candidatePool in both
// the adapter and pre-step paths, so this guard is covered by the provider-level integration.
const tail = plugin.__testOrderAttempts({ tags: extractionTags }, '@extraction', 'hy4-flash', ['hy4-flash', 'deepseek/deepseek-flash'])
assert.equal(tail[0], 'hy4-flash', 'chosen model stays first')
assert.ok(tail.includes('deepseek/deepseek-flash'), 'the rest of the pool fills the tail')

// --- Mode switch: efficiency vs price ------------------------------------
// Efficiency: capability leads on hard work. Price: money leads even on hard
// work (glm-5.3-class -> hy4), and a model FAMILY expands to every dated SKU
// the channel actually sells so the cheapest one wins.
const modeTags = {
  tool: ['hy4-flash', 'deepseek-flash', 'deepseek-v4.1-flash', 'glm-5.3-flash', 'hy4'],
  reasoning: ['glm-5.3', 'hy4', 'deepseek-v4.1-flash'],
  'coding-deep': ['glm-5.3', 'hy4', 'deepseek-v4.1-flash'],
  extraction: ['hy4-flash', 'deepseek-flash', 'deepseek-v4.1-flash'],
  drawing: ['minimax-m4', 'deepseek-v4.1-flash'],
}
const modeConfig = {
  tags: modeTags, fallbackModel: 'hy4-flash', excludeModels: [],
  costEstimate: { inputTokens: 20000, outputTokens: 2000, usdToCny: 7.2 },
}
// A third-party channel that keeps BOTH dated flash SKUs alive, priced apart.
const twoSku = ['deepseek-v4.1-flash-1017', 'deepseek-v4.1-flash-1214', 'hy4-flash', 'glm-5.3', 'hy4', 'minimax-m4']
const priceMap = {
  'deepseek-v4.1-flash-1017': { i: 1.2, o: 4.8, c: 'CNY' },
  'deepseek-v4.1-flash-1214': { i: 1.4, o: 5.6, c: 'CNY' },
  'hy4-flash': { i: 0.5, o: 2, c: 'CNY' },
  'glm-5.3': { i: 8, o: 28, c: 'CNY' },
  hy4: { i: 6, o: 18, c: 'CNY' },
  'minimax-m4': { i: 5, o: 20, c: 'CNY' },
}
const rankWith = (mode, tag, difficulty) => plugin.__testResolveModelInChannel(
  modeConfig, 'tencent-cloud', tag, twoSku,
  { difficulty, costAware: true, mode },
)

// Effort is NOT the tiebreaker any more: on HARD work efficiency keeps the
// strongest capable model, price takes the cheapest capable one.
assert.equal(rankWith('efficiency', '@coding-deep', 5), 'glm-5.3',
  'efficiency: hard work keeps the capable model')
assert.equal(rankWith('price', '@coding-deep', 5), 'deepseek-v4.1-flash-1017',
  'price: hard work drops to the cheapest capable model')

// The family expansion is what makes 1017 reachable at all in price mode;
// efficiency still prefers the newest SKU of the family.
assert.equal(rankWith('efficiency', '@extraction', 2), 'hy4-flash',
  'extraction already preferred the cheapest model')
const efficiencyFamily = rankWith('efficiency', '@tool', 4)
assert.ok(efficiencyFamily, 'tool work resolves in efficiency mode')
assert.equal(priceMap[efficiencyFamily] ? efficiencyFamily : null, efficiencyFamily)

// Extraction is a COST tag in BOTH modes: a plain copy never buys the pricier
// revision even when the user runs in efficiency mode.
const extractionPriceMode = rankWith('price', '@extraction', 1)
assert.equal(extractionPriceMode, 'hy4-flash', 'price mode: extraction is still the cheapest')

// Capability tags are never traded for money in either mode.
assert.equal(rankWith('price', '@drawing', 5), 'minimax-m4',
  'price mode still respects a hard drawing requirement')
assert.equal(rankWith('efficiency', '@drawing', 5), 'minimax-m4',
  'efficiency mode respects drawing too')

// The mode is a real config field with a safe default.
// (the mock `z` is a proxy, so exercise the real resolver, not the schema)
assert.equal(plugin.__testResolveConfig({}).mode, 'efficiency', 'default mode is efficiency')
assert.equal(plugin.__testResolveConfig({ mode: 'price' }).mode, 'price')
assert.equal(plugin.__testResolveConfig({ mode: 'bogus' }).mode, 'efficiency', 'unknown mode falls back safely')
assert.equal(plugin.__testFamilyKey('deepseek-v4.1-flash-1017'), 'deepseek-v4.1-flash')
assert.equal(plugin.__testFamilyKey('deepseek-v4.1-flash-1214'), 'deepseek-v4.1-flash')
assert.notEqual(plugin.__testFamilyKey('hy4'), plugin.__testFamilyKey('hy4-flash'), 'a sibling tier is not a version of the same model')

// --- Regression: official volatile settings update in-process routing ---
let liveMode = 'efficiency'
let livePriceRows = [{ provider: 'tencent-cloud', model: 'deepseek-v4.1-flash-1214', currency: 'CNY', input: 0.01, output: 0.02 }]
const dynamicConfig = plugin.__testBindLiveSettings(plugin.__testResolveConfig({}), {
  mode: { get: () => liveMode },
  customPrices: { get: () => livePriceRows },
})
assert.equal(dynamicConfig.mode, 'efficiency')
liveMode = 'price'
assert.equal(dynamicConfig.mode, 'price', 'saved objective applies on the next access')
assert.equal(dynamicConfig.customPrices.length, 1)
livePriceRows = [{ provider: 'tencent-cloud', model: 'deepseek-v4.1-flash-1214', currency: 'USD', input: 0.02, output: 0.03 }]
assert.equal(dynamicConfig.customPrices[0].currency, 'USD', 'saved price rows are re-read, not stale startup copies')
const overrideConfig = plugin.__testResolveConfig({ customPrices: [
  { provider: 'tencent-cloud', model: 'deepseek-v4.1-flash-1214', currency: 'CNY', input: 0.01, output: 0.02 },
] })
assert.notEqual(plugin.__testResolvePrice(overrideConfig, 'other-provider', 'deepseek-v4.1-flash-1214')?.source, 'custom', 'provider names never cross-match custom prices')
assert.equal(plugin.__testResolvePrice(overrideConfig, 'tencent-cloud', 'deepseek-v4.1-flash-1017')?.source, undefined, 'other model siblings retain their own price')
assert.equal(plugin.__testResolvePrice(overrideConfig, 'tencent-cloud', 'deepseek-v4.1-flash-1214')?.source, 'custom', 'exact provider/model price has priority')
assert.equal(plugin.__testResolvePrice(overrideConfig, 'TENCENT-CLOUD', 'provider/DeepSeek-V4.1-Flash-1214')?.source, 'custom', 'case-insensitive prefix-aware bare-id match')
assert.equal(plugin.__testResolvePrice(overrideConfig, 'tencent-cloud', 'deepseek-v4.1-flash-1214', {models:{'deepseek-v4.1-flash-1214':{input:99,output:99,currency:'CNY'}}})?.input, 0.01, 'custom prices outrank live cost-meter entries')
livePriceRows = [{ provider: 'tencent-cloud', model: 'deepseek-v4.1-flash-1214', currency: 'USD', input: 0.01, output: 0.02 }]
assert.ok(Math.abs(plugin.__testResolvePrice(dynamicConfig, 'tencent-cloud', 'deepseek-v4.1-flash-1214').input - 0.072) < 1e-12, 'USD normalizes to CNY with configured exchange rate')
const customCandidates = plugin.__testResolveConfig({customPrices: [
  {provider: 'test', input: 0.1, output: 0.2, model: 'old', currency: 'CNY'},
]})
assert.equal(plugin.__testResolvePrice(customCandidates, 'test', 'old').source, 'custom', 'brand-new provider with no built-in price gains a usable estimate')
assert.equal(plugin.__testLookupCustomPrice(customCandidates, 'test', 'total'), null, 'substring-matching is not a price lookup')
assert.notEqual(plugin.__testResolvePrice(customCandidates, 'test', 'mismatch')?.source, 'custom', 'unrelated model does not use custom price')
console.log('PASS: custom price exact identities, CNY/USD normalization and volatile settings verified.')

// --- Regression: a model must never be billed at a SIBLING model's price ---
const realPrices = await import('../prices.js')
const realLookup = realPrices.lookupPrice
// `lookupPrice` used to fuzzy-match with startsWith in both directions, so
// `minimax-m3` borrowed `minimax-m3.1-flash`, `kimi-k3` borrowed
// `kimi-k3.1-pro`, and bare `deepseek-v4.1-flash` borrowed the `-economy`
// variant. Cost-aware routing then compared wrong numbers and picked wrong
// models. Only a trailing dated SKU is a version of the same model.
// Distinct prices for distinct models must survive the lookup.
assert.equal(realLookup('tencent-cloud', 'minimax-m3').i, 2.1)
assert.equal(realLookup('tencent-cloud', 'minimax-m3.1-flash').i, 1)
assert.equal(realLookup('tencent-cloud', 'kimi-k3').i, 20)
assert.equal(realLookup('tencent-cloud', 'kimi-k3.1-pro').i, 13)
// A version sibling still resolves, so 1017-only catalogs keep working.
assert.equal(realLookup('tencent-cloud', 'deepseek-v4.1-flash-1017').i, 1)
assert.equal(realLookup('tencent-cloud', 'deepseek-v4.1-flash-1214').i, 1)

// --- Regression: profile provider ids must resolve to their price table ---
// The desktop profile uses `alicloud`, `silicon-flow`, `xiaomi`, `zai`, `hy4`,
// `tokenca`. A missing alias returns null and silently disables every cost
// decision on that channel.
assert.ok(realLookup('alicloud', 'glm-5.4'), 'alicloud -> aliyun-bailian')
assert.ok(realLookup('silicon-flow', 'zai-org/GLM-5.3'), 'silicon-flow -> siliconflow')
assert.ok(realLookup('xiaomi', 'mimo-v2.6-pro'), 'xiaomi -> mimo-official')
assert.ok(realLookup('zai', 'glm-5.4'), 'zai -> zhipu-official')
// `hy4` is a second baseURL over TokenHub's own catalog: same list price.
assert.equal(realLookup('hy4', 'glm-5.4').i, 8, 'hy4 inherits TokenHub list price')
assert.equal(realLookup('hy4', 'kimi-k3.1-pro').o, 68)
assert.equal(realLookup('tokenca', 'z-ai/glm-5.3').i, 8)
console.log('PASS: real plugin apply; goal creation, phase-aware goal rounds, cached classification, and explicit child routes verified.')
process.exitCode = 0
