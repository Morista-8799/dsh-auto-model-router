import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const catalogUrl = new URL('../docs/official-model-catalog.json', import.meta.url)
const catalog = JSON.parse(await readFile(catalogUrl, 'utf8'))
const knownStates = new Set([
  'api_id_confirmed', 'legacy_still_listed', 'planned_retirement', 'discontinued',
  'migration', 'pending_id_and_price',
])
const isNonNegativeFinite = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0
const checkNumberField = (container, key, { allowNull = false } = {}) => {
  if (allowNull && container[key] === null) return
  assert.ok(
    isNonNegativeFinite(container[key]),
    `price.${key} must be a finite, non-negative number or null when explicitly unknown: ${JSON.stringify(container)}`,
  )
}
const checkRate = (rate) => {
  for (const key of ['input', 'cached_input', 'output']) checkNumberField(rate, key, { allowNull: key === 'cached_input' })
}

assert.equal(catalog.schema_version, 1)
assert.match(catalog.retrieved_on, /^2026-12-17$/)
assert.ok(Array.isArray(catalog.publishers) && catalog.verification?.authenticated_calls === false)

// Allow an official snapshot/legacy alias to point at the model entry itself,
// or to any other introduced canonical model. Forward pointers must never be
// allowed to invent an unproven replacement name.
const canonicalIds = new Set(catalog.publishers.flatMap(vendor =>
  vendor.models.filter(model => model.model).map(model => model.model),
))
let confirmed = 0
let priced = 0
let stopped = 0
let pendingPrice = 0
let tiers = 0
for (const vendor of catalog.publishers) {
  assert.ok(vendor.publisher && Array.isArray(vendor.models) && vendor.models.length > 0)
  for (const model of vendor.models) {
    assert.ok(knownStates.has(model.state), `Unknown state: ${vendor.publisher}/${model.model}/${model.state}`)
    assert.ok(model.model && (model.evidence || model.retirement_note), `Missing model name or official evidence / retirement note: ${vendor.publisher}`)
    if (model.state === 'api_id_confirmed') confirmed++
    if (model.state === 'discontinued') stopped++
    if (model.price_status === 'pending_price') pendingPrice++
    for (const alias of model.aliases || []) {
      assert.ok(alias.id && alias.relation && alias.target, `Malformed alias in ${model.model}`)
      assert.ok(canonicalIds.has(alias.target), `Alias points to an unknown canonical model: ${alias.id} -> ${alias.target}`)
    }
    const pricing = model.pricing
    if (pricing === null) continue
    assert.ok(pricing && typeof pricing === 'object', `Pricing should be null or an object: ${model.model}`)
    let currency
    if (pricing.currencies) {
      assert.ok(Array.isArray(pricing.currencies) && pricing.currencies.length > 0)
      for (const item of pricing.currencies) {
        assert.ok(item.currency && isNonNegativeFinite(item.input) && isNonNegativeFinite(item.output))
        currency = item.currency
        checkRate(item)
      }
    } else {
      assert.ok(pricing.currency, `Missing pricing currency: ${model.model}`)
      currency = pricing.currency
    }
    assert.equal(pricing.unit, 'per_1M_tokens', `Wrong or missing unit for ${model.model}`)
    priced++
    for (const period of Object.values(pricing.periods || {})) checkRate(period)
    for (const tier of pricing.input_tiers || []) {
      if (tier.max_tokens !== undefined) assert.ok(Number.isInteger(tier.max_tokens) && tier.max_tokens > 0)
      if (tier.min_tokens !== undefined) assert.ok(Number.isInteger(tier.min_tokens) && tier.min_tokens >= 0)
      if (tier.min_tokens !== undefined && tier.max_tokens !== undefined) assert.ok(tier.max_tokens > tier.min_tokens, `Reversed token input tier: ${model.model}`)
      checkRate(tier)
      tiers++
    }
    if (pricing.base) {
      checkRate(pricing.base)
      canonicalIds.add(model.model)
    }
  }
}
assert.ok(confirmed > 20)
assert.ok(priced > 20)
assert.ok(pendingPrice >= 3, 'Kimi price gaps must remain explicit instead of substitution from third-party prices')
assert.ok(tiers >= 5, 'Input-length price tiers should be preserved rather than flattened')
console.log(JSON.stringify({
  message: 'PASS: official catalog structure, alias targets, distinct tiers and unpriced pending records verified.',
  publishers: catalog.publishers.length,
  confirmed_model_ids: confirmed,
  models_with_public_prices: priced,
  input_price_tiers: tiers,
  pending_price: pendingPrice,
  explicitly_discontinued_records: stopped,
}))
