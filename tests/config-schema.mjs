/** Validate the actual Config schema against DSH's installed schemastery. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'

const base = path.dirname(process.env.DSH_INSTALL_DIR || '')
assert.ok(process.env.DSH_INSTALL_DIR, 'Set DSH_INSTALL_DIR before running this test.')
const required = createRequire(import.meta.url)(path.join(base, 'schemastery'))
const z = required.default || required
const source = await readFile(new URL('../index.js', import.meta.url), 'utf8')
const start = source.indexOf('const routeSchema = ')
const end = source.indexOf('function clampInt(', start)
assert.ok(start > 0 && end > start)
const snippet = source.slice(start, end).replace('export const Config =', 'const Config =')
const Config = new Function('z', `${snippet}; return Config`)(z)
const value = Config({ orchestration: { useGoal: true, provider: 'spawn', timeoutMs: 180000 } })
assert.equal(value.orchestration.enabled, true)
assert.equal(value.orchestration.maxSubagents, undefined)
assert.equal(value.orchestration.hardMaxSubagents, undefined)
assert.equal(value.orchestration.provider, 'spawn')
assert.equal(value.orchestration.timeoutMs, 180000)
assert.equal(value.orchestration.maxGoalRounds, 8)
assert.equal(value.classifier.maxOutputTokens, 4096)
assert.equal(value.classifier.timeoutMs, 20000)
console.log('PASS: exact runtime Config schema, including orchestration and goal fields, validates.')
