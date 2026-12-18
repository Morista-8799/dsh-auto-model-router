// Native DSH settings page. Uses official configForms reads/writes and the
// settings.section slot. React comes from the module loader; no UI package imports.
window.__ModuleLoader__.load({
  id: 'dsh-auto-model-router',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const PACKAGE = 'dsh-auto-model-router'
    const ENTRY = 'dsh-auto-model-router'
    const MAX_PRICE = 10000000
    const en = {
      title: 'Auto model router',
      description: 'Choose a routing objective and enter custom price estimates for your providers.',
      mode: 'Routing objective',
      modeHint: 'Choose which capable model wins a turn within the Auto channel selected in the composer.',
      efficiency: 'Efficiency first',
      efficiencyHint: 'Capability first. Hard tasks may upgrade to a stronger suitable model; price breaks capability ties.',
      price: 'Price first',
      priceHint: 'The cheapest sufficiently capable model wins, even for hard tasks. Hard capabilities such as drawing and vision stay protected.',
      prices: 'Custom provider prices',
      pricesHint: 'Input and output prices per 1M tokens. Exact provider + model matches override other price sources for Auto estimates; other models keep their normal prices.',
      billingHint: 'These estimates affect routing comparisons, not the provider bill. USD is converted using costEstimate.usdToCny from the plugin config (default 7.2).',
      provider: 'Provider',
      providerHint: 'Choose a listed registered provider or enter an exact provider ID.',
      model: 'Model ID',
      modelHint: 'Choose a listed model or enter the exact API model ID. Matching is case-insensitive after the last slash; prices never cross providers.',
      currency: 'Currency',
      input: 'Input price',
      output: 'Output price',
      unit: 'per 1M tokens',
      add: 'Add price',
      remove: 'Remove',
      pending: 'Marked for removal on save',
      restore: 'Restore',
      custom: 'Custom',
      none: 'No custom prices yet. Choose a provider and enter a price below.',
      loading: 'Reading model catalog…',
      catalogError: 'The model catalog is unavailable. Provider and model IDs can still be entered manually.',
      retry: 'Retry catalog',
      partial: 'Some provider catalogs could not be read. Manual entry remains available.',
      outside: 'Not currently listed; this saved price override remains available to routing.',
      providerInvalid: 'Enter a provider ID without spaces, up to 120 characters.',
      modelInvalid: 'Enter a model ID without spaces, up to 240 characters.',
      duplicate: 'This exact provider and model already has a custom price.',
      priceInvalid: 'Enter finite prices from 0 to 10,000,000.',
      unfinished: 'The new price is incomplete. Finish or clear it before saving.',
      save: 'Save',
      saving: 'Saving…',
      discard: 'Discard draft',
      saved: 'Saved. The next routing decision will use this objective and these price overrides.',
      failed: 'The deployment did not accept these settings. Your drafts are preserved.',
      readOnly: 'This deployment stores settings read-only.',
      unavailable: 'The router is not loaded, so these settings are unavailable right now.',
      conflict: 'Settings changed elsewhere. Your draft is preserved; load saved values before editing again.',
      reload: 'Load saved values',
      pendingHint: 'Removals apply only when you save. You can restore them before saving.',
      fieldsHint: 'Prices are drafts until Save. Only routing mode and custom prices are changed.',
    }
    const zh = {
      title: '自动模型路由',
      description: '选择 Auto 的路由目标，并按 provider 录入自定义价格估算。',
      mode: '路由目标',
      modeHint: '在输入框选定的 Auto 通道内，决定每轮由哪个合适的模型胜出。',
      efficiency: '效率优先',
      efficiencyHint: '能力优先。困难任务可升级到更强的合适模型，能力相当时价格决定胜负。',
      price: '价格优先',
      priceHint: '在够用的模型里选择最便宜的，困难任务也一样。看图、画图等硬能力仍受到保护。',
      prices: '自定义 provider 价格',
      pricesHint: '单位为每百万 token，分别填写输入价和输出价。provider 与模型 ID 精确匹配时优先于其他取价来源，仅用于 Auto 路由估算；其余模型仍按原有来源取价。',
      billingHint: '价格覆盖用于路由估算，不代表实际账单。USD 按插件配置的 costEstimate.usdToCny 折算（默认 7.2）。',
      provider: 'Provider',
      providerHint: '可选择目录中的已注册 provider，也可填写准确的 provider ID。',
      model: '模型 ID',
      modelHint: '可选择目录模型，也可填写实际 API 模型 ID。大小写不敏感，比较最后一个斜杠后的名称；价格绝不跨 provider 生效。',
      currency: '币种',
      input: '输入价',
      output: '输出价',
      unit: '每百万 token',
      add: '添加价格',
      remove: '移除',
      pending: '保存后移除',
      restore: '撤销移除',
      custom: '自定义',
      none: '还没有自定义价格。请在下方选择 provider 并填写价格。',
      loading: '正在读取模型目录…',
      catalogError: '模型目录暂不可用，仍可手动填写 provider 和模型 ID。',
      retry: '重试读取目录',
      partial: '部分 provider 目录读取失败，仍可手动输入。',
      outside: '当前目录未列出；此价格覆盖仍可用于路由。',
      providerInvalid: '请输入不含空格、不超过 120 字符的 provider ID。',
      modelInvalid: '请输入不含空格、不超过 240 字符的模型 ID。',
      duplicate: '这个 provider 和精确模型 ID 已有自定义价格。',
      priceInvalid: '请输入 0 到 10000000 之间的有限数值。',
      unfinished: '新增价格还未填完，请补全或清空后再保存。',
      save: '保存',
      saving: '保存中…',
      discard: '放弃草稿',
      saved: '已保存。下一次路由将使用新的目标和价格覆盖。',
      failed: '本部署没有接受这些设置，草稿已保留。',
      readOnly: '本部署的设置为只读。',
      unavailable: '自动模型路由当前未加载，无法读取设置。',
      conflict: '其他位置已经修改了设置，草稿仍保留。请先载入已保存的值再编辑。',
      reload: '载入已保存的值',
      pendingHint: '移除只在保存时生效，保存前仍可撤销。',
      fieldsHint: '所有编辑先保留为草稿，保存时只写入路由目标和自定义价格。',
    }
    function validId(value, limit) {
      if (typeof value !== 'string') return false
      const s = value.trim()
      return s.length > 0 && s.length <= limit && !/\s/.test(s)
    }
    function toPrice(value) {
      if (typeof value === 'number') return Number.isFinite(value) && value >= 0 && value <= MAX_PRICE ? value : undefined
      const s = String(value ?? '').trim()
      if (!/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)) return undefined
      const n = Number(s)
      return Number.isFinite(n) && n >= 0 && n <= MAX_PRICE ? n : undefined
    }
    function bareModel(id) {
      const s = String(id ?? '').trim().toLowerCase()
      return s.slice(s.lastIndexOf('/') + 1)
    }
    function rowKey(row) { return String(row.provider).trim().toLowerCase() + '\0' + bareModel(row.model) }
    function cleanRows(rows) {
      return Array.isArray(rows) ? rows.map(row => ({
        provider: String(row.provider ?? '').trim(),
        model: String(row.model ?? '').trim(),
        currency: row.currency === 'USD' ? 'USD' : 'CNY',
        input: Number(row.input), output: Number(row.output),
      })) : []
    }
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
    const blankPrice = () => ({ provider: '', model: '', currency: 'CNY', input: '', output: '' })
    class SettingsController {
      constructor(form, models) {
        this.form = form
        this.models = models
        this.listeners = new Set()
        this.catalog = []
        this.catalogStatus = 'loading'
        this.catalogPartial = false
        this.catalogGeneration = 0
        this.disposed = false
        this.actions = {
          setMode: mode => this.setMode(mode),
          setProvider: value => this.setProvider(value),
          setDraft: (key, value) => this.setDraft(key, value),
          changeEntry: (index, key, value) => this.changeEntry(index, key, value),
          addPrice: () => this.addPrice(),
          removeEntry: index => this.removeEntry(index),
          restoreEntry: index => this.restoreEntry(index),
          save: () => this.save(),
          reload: () => this.reload(),
          discard: () => this.discard(),
          retryCatalog: () => this.retryCatalog(),
        }
        const store = {
          getSnapshot: () => this.snapshot ?? this.project(),
          subscribe: listener => { this.listeners.add(listener); return () => this.listeners.delete(listener) },
        }
        this.face = { ...this.actions, actions: this.actions, hooks: { autoRouterSettings: store } }
        this.seed()
        this.unsubscribe = form.subscribe(() => this.receive())
        void this.refreshCatalog()
      }
      seed() {
        const s = this.form.getSnapshot()
        this.savedRows = cleanRows(s.value?.customPrices)
        this.savedMode = s.value?.mode === 'price' ? 'price' : 'efficiency'
        this.rows = this.savedRows.map(row => ({ ...row }))
        this.mode = this.savedMode
        this.draft = blankPrice()
        this.pending = []
        this.revision = s.revision
        this.attempted = 0
        this.conflicted = false
        this.savedNotice = false
        this.failed = false
        this.saving = false
        this.snapshot = undefined
      }
      publish() {
        if (this.disposed) return
        this.snapshot = this.project()
        for (const listener of this.listeners) listener()
      }
      seedChanged() { this.savedNotice = false; this.failed = false }
      touch() { this.seedChanged(); this.publish() }
      busy() { return this.disposed || this.saving || this.conflicted || !this.form.getSnapshot().writable }
      hasDraft() {
        return this.mode !== this.savedMode || !same(this.rows, this.savedRows) || this.pending.length > 0 || this.draftEntered()
      }
      dirty() { return this.mode !== this.savedMode || !same(this.rows, this.savedRows) || this.pending.length > 0 || this.draftEntered() }
      draftEntered() { return Boolean(String(this.draft.provider).trim() || String(this.draft.model).trim() || String(this.draft.input).trim() || String(this.draft.output).trim()) }
      receive() {
        if (this.disposed) return
        if (this.saving) { this.receivedWhileSaving = true; return }
        if (this.receivedWhileSaving) { this.receivedWhileSaving = false; if (this.form.getSnapshot().revision !== this.revision && this.hasDraft()) this.conflicted = true; this.publish(); return }
        const s = this.form.getSnapshot()
        if (this.conflicted) { this.publish(); return }
        if (s.revision !== this.revision && this.hasDraft()) { this.conflicted = true; this.publish(); return }
        if (s.revision !== this.revision) this.seed()
        this.publish()
      }
      setMode(mode) {
        if (this.busy() || (mode !== 'efficiency' && mode !== 'price')) return
        this.seedChanged(); this.mode = mode; this.publish()
      }
      setProvider(value) {
        if (this.busy() || typeof value !== 'string') return
        this.seedChanged(); this.draft.provider = value; this.draft.model = ''; this.publish()
      }
      setDraft(key, value) {
        if (this.busy() || !(key in this.draft)) return
        if (key === 'currency' && value !== 'CNY' && value !== 'USD') return
        this.seedChanged(); this.draft[key] = value; this.publish()
      }
      changeEntry(index, key, value) {
        if (this.busy() || !['model', 'input', 'output', 'currency'].includes(key)) return
        const row = this.rows[index]
        if (!row) return
        if (key === 'currency' && value !== 'CNY' && value !== 'USD') return
        this.seedChanged(); row[key] = value; this.publish()
      }
      rowErrors(row, index) {
        return {
          provider: !validId(row.provider, 120),
          model: !validId(row.model, 240),
          input: toPrice(row.input) === undefined,
          output: toPrice(row.output) === undefined,
          duplicate: this.rows.findIndex((other, i) => i !== index && rowKey(other) === rowKey(row)) >= 0,
        }
      }
      invalid() { return this.rows.some((row, index) => Object.values(this.rowErrors(row, index)).some(Boolean)) }
      draftErrors() {
        return {
          provider: !validId(this.draft.provider, 120),
          model: !validId(this.draft.model, 240),
          input: toPrice(this.draft.input) === undefined,
          output: toPrice(this.draft.output) === undefined,
          duplicate: this.rows.some(row => rowKey(row) === rowKey(this.draft)),
        }
      }
      addPrice() {
        if (this.busy() || !this.draftEntered()) return
        this.attempted++
        if (Object.values(this.draftErrors()).some(Boolean)) { this.publish(); return }
        this.rows.push({ ...this.draft })
        this.draft = blankPrice()
        this.seedChanged(); this.publish()
      }
      removeEntry(index) {
        if (this.busy() || index < 0 || index >= this.rows.length) return
        const [row] = this.rows.splice(index, 1)
        this.pending.push(row)
        this.seedChanged(); this.publish()
      }
      restoreEntry(index) {
        const row = this.pending[index]
        if (this.busy() || !row) return
        this.pending.splice(index, 1)
        if (!this.rows.some(other => rowKey(other) === rowKey(row))) this.rows.push({ ...row })
        this.seedChanged(); this.publish()
      }
      payload() {
        return { mode: this.mode, customPrices: this.rows.map(row => ({
          provider: String(row.provider).trim(), model: String(row.model).trim(),
          currency: row.currency === 'USD' ? 'USD' : 'CNY',
          input: toPrice(row.input), output: toPrice(row.output),
        })) }
      }
      async save() {
        if (this.busy()) return
        this.attempted++
        if (this.draftEntered()) {
          this.addPrice()
          if (this.draftEntered()) { this.publish(); return }
        }
        if (!this.dirty() || this.invalid() || this.saving) { this.publish(); return }
        const wanted = this.payload()
        const revision = this.revision
        this.saving = true; this.failed = false; this.savedNotice = false; this.receivedWhileSaving = false; this.publish()
        let accepted = false
        let current = this.form.getSnapshot()
        try {
          accepted = await this.form.mutate([
            { op: 'set', path: ['mode'], value: wanted.mode },
            { op: 'set', path: ['customPrices'], value: wanted.customPrices },
          ], revision)
          current = this.form.getSnapshot()
          accepted = accepted === true && current.status === 'ready' && current.value?.mode === wanted.mode && same(cleanRows(current.value?.customPrices), wanted.customPrices)
        } catch (error) { this.failureDetail = String(error?.message || error).slice(0,240); accepted = false }
        if (this.disposed) return
        this.saving = false
        this.receivedWhileSaving = false
        if (accepted) { this.seed(); this.savedNotice = true }
        else if (current.revision !== revision) { this.conflicted = true; this.failed = false }
        else { this.failed = true }
        this.publish()
      }
      providerList() {
        const map = new Map(this.catalog.map(g => [g.id, g.name]))
        for (const row of [...this.rows, ...this.savedRows]) if (!map.has(row.provider)) map.set(row.provider, row.provider)
        return [...map].map(([id, name]) => ({ id, name })).sort((a, b) => a.id.localeCompare(b.id))
      }
      project() {
        const s = this.form.getSnapshot()
        const models = this.catalog.find(g => g.id.toLowerCase() === this.draft.provider.toLowerCase())?.models ?? []
        return {
          available: s.status === 'ready', writable: s.writable, saving: this.saving, failed: this.failed,
          conflicted: this.conflicted, savedNotice: this.savedNotice, dirty: this.dirty(), invalid: this.invalid(),
          mode: this.mode, rows: this.rows.map((row, index) => ({ index, values: { ...row }, errors: this.rowErrors(row, index) })),
          pending: this.pending.map((row, index) => ({ index, model: row.model, provider: row.provider })),
          draft: { ...this.draft }, draftErrors: this.draftErrors(), attempted: this.attempted > 0,
          providers: this.providerList(), models, catalog: this.catalog, catalogStatus: this.catalogStatus, catalogPartial: this.catalogPartial,
        }
      }
      retryCatalog() {
        if (this.disposed) return undefined
        this.catalogGeneration++
        this.catalogStatus = 'loading'
        return this.refreshCatalog()
      }
      async refreshCatalog() {
        if (this.disposed) return
        if (typeof this.models?.catalog !== 'function') { this.catalogStatus = 'error'; this.publish(); return }
        if (this.catalogRequest && this.catalogRequest.generation === this.catalogGeneration) return this.catalogRequest.promise
        const generation = this.catalogGeneration
        this.catalogStatus = 'loading'; this.publish()
        const promise = (async () => {
          try {
            const response = await this.models.catalog()
            if (this.disposed || generation !== this.catalogGeneration) return
            if (response.ok) {
              this.catalog = response.value.groups.filter(group => group.id !== 'auto-router')
              this.catalogPartial = response.value.failures.length > 0
              this.catalogStatus = 'ready'
            } else { this.catalog = []; this.catalogPartial = false; this.catalogStatus = 'error' }
          } catch {
            if (this.disposed || generation !== this.catalogGeneration) return
            this.catalog = []; this.catalogPartial = false; this.catalogStatus = 'error'
          }
          this.publish()
        })()
        this.catalogRequest = { generation, promise }
        return promise
      }
      reconnect() {
        if (this.disposed) return
        this.catalogPartial = false
        void this.retryCatalog()
      }
      reload() { if (this.saving) return; this.seed(); this.publish() }
      discard() { if (this.saving) return; this.seed(); this.publish() }
      dispose() { this.disposed = true; this.catalogGeneration++; this.unsubscribe?.(); this.listeners.clear() }
    }
    const css = String.raw`
      .amr-settings{display:flex;flex-direction:column;gap:28px;min-width:0;padding:8px 0;color:var(--dsw-alias-label-primary)}
      .amr-settings h2{margin:0 0 -16px;font-size:18px;line-height:28px;font-weight:500}
      .amr-settings h3{margin:0 0 3px;font-size:13px;line-height:22px;font-weight:500}
      .amr-settings h4{margin:0;font-size:13px;line-height:20px;font-weight:500}
      .amr-settings p{margin:0;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
      .amr-settings fieldset{min-width:0;margin:0;padding:0;border:0}
      .amr-card{min-width:0;padding:0 16px;border:0.5px solid var(--dsw-alias-settings-card-stroke);border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-settings-card-fill)}
      .amr-mode-slot{padding:12px 0 16px}
      .amr-mode-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}
      .amr-mode-choice{min-width:0;padding:11px 12px;border:0.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-3);cursor:pointer}
      .amr-mode-choice[data-active=true]{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-bg-layer-1)}
      .amr-mode-choice:has(:disabled){cursor:default;opacity:.55}
      .amr-mode-choice-label{display:flex;align-items:center;gap:8px;font-size:13px;line-height:20px;font-weight:500}
      .amr-mode-choice input{width:14px;height:14px;accent-color:var(--dsw-alias-brand-primary);margin:0}
      .amr-mode-choice p{margin:6px 0 0 22px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.6}
      .amr-mode-choice:has(:focus-visible){outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color);outline-offset:1px}
      .amr-field{display:flex;flex-direction:column;gap:6px;min-width:0;padding:10px 0}
      .amr-field label{font-size:13px;line-height:1.5;font-weight:500}
      .amr-field input,.amr-field select{box-sizing:border-box;width:100%;height:34px;padding:6px 12px;border:0.5px solid var(--dsw-alias-border-l4);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:1.5}
      .amr-field input[aria-invalid=true]{border-color:var(--dsw-alias-state-error-primary)}
      .amr-field input:disabled,.amr-field select:disabled{color:var(--dsw-alias-label-tertiary);cursor:default}
      .amr-field input:focus-visible,.amr-field select:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color);outline-offset:1px;border-color:var(--dsw-alias-state-business-primary)}
      @media (pointer:coarse){.amr-field input,.amr-field select{font-size:16px}}
      .amr-field p{color:var(--dsw-alias-label-tertiary);font-size:12px}
      .amr-price-title{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;padding-top:12px;font-size:13px;line-height:20px;font-weight:500}
      .amr-price-title>span:first-of-type{overflow-wrap:anywhere}
      .amr-tag{display:inline-flex;white-space:nowrap;align-items:center;padding:1px 8px;border-radius:999px;background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-label-secondary);font-size:11px;line-height:17px;font-weight:500}
      .amr-price-row{margin-top:12px;border-top:0.5px solid var(--dsw-alias-border-l2);padding-top:12px}
      .amr-price-grid{display:grid;grid-template-columns:1fr minmax(0,88px) 1fr;gap:12px;align-items:start}
      .amr-price-grid .amr-field{padding:0}
      .amr-provider-group{padding:14px 0;border-top:0.5px solid var(--dsw-alias-border-l2);margin-top:12px}
      .amr-provider-id{color:var(--dsw-alias-label-tertiary);font-size:12px;font-weight:400}
      .amr-add-row{margin-top:12px;border-top:0.5px solid var(--dsw-alias-border-l2);padding-top:14px}
      .amr-error{color:var(--dsw-alias-state-error-primary);margin-top:8px}
      .amr-warning{color:var(--dsw-alias-label-tertiary);margin-top:10px}
      .amr-action{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:0 14px;border:0;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);font:inherit;font-size:14px;line-height:22px;cursor:pointer}
      .amr-action:disabled{opacity:.4;cursor:default}
      .amr-action:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}
      .amr-action:focus-visible,.amr-link:focus-visible{outline:var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color);outline-offset:1px}
      .amr-link{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;height:28px;padding:4px 10px;border:0.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:18px;cursor:pointer}
      .amr-link:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
      .amr-link:disabled{cursor:default;opacity:.4}
      .amr-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0}
      .amr-footer>p{flex:1;min-width:0;color:var(--dsw-alias-label-tertiary)}
      .amr-notice{padding:10px 12px;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-settings-card-fill)}
      .amr-notice-error{color:var(--dsw-alias-state-error-primary)}
      .amr-notice .amr-link{margin-top:8px}
      .amr-remove-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding-top:12px}
      .amr-pending-list{list-style:none;padding:0;margin:6px 0 0;display:flex;flex-direction:column;gap:6px}
      .amr-pending-list li{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
      .amr-pending-list li>span{min-width:0;overflow-wrap:anywhere}
      .amr-empty{padding:0 0 10px;color:var(--dsw-alias-label-tertiary)}
      @media(max-width:460px){.amr-price-grid{grid-template-columns:1fr 1fr}.amr-mode-grid{grid-template-columns:1fr}.amr-footer{align-items:flex-start;flex-direction:column-reverse}.amr-price-grid .amr-currency{grid-column:1 / -1}}
    `
    function ModeChoice({value,mode,disabled,t,onChange}) {
      const selected=mode===value
      return h('label',{className:'amr-mode-choice','data-active':selected},
        h('span',{className:'amr-mode-choice-label'},h('input',{type:'radio',name:'amr-routing-mode',value,checked:selected,disabled,onChange:()=>onChange(value),'aria-describedby':'amr-mode-hint-'+value}),t(value)),
        h('p',{id:'amr-mode-hint-'+value},t(value+'Hint')),
      )
    }
    function ModeCard({state,t,disabled,onChange}) {
      return h('section',{className:'amr-card','aria-labelledby':'amr-mode-title'},h('fieldset',{className:'amr-mode-slot','aria-describedby':'amr-mode-description',disabled},h('h3',{id:'amr-mode-title'},t('mode')),h('p',{id:'amr-mode-description'},t('modeHint')),h('div',{className:'amr-mode-grid',role:'radiogroup','aria-label':t('mode')},['efficiency','price'].map(value=>h(ModeChoice,{key:value,value,mode:state.mode,disabled,t,onChange})))))
    }
    function PriceRow({row,state,t,a,catalog}) {
      const {index,values,errors}=row
      const disabled=!state.writable||state.conflicted||state.saving
      const supplied=catalog.find(group=>String(group.id).toLowerCase()===String(values.provider).toLowerCase())
      const inputDisable=disabled
      return h('div',{className:'amr-price-row',role:'group','aria-label':t('custom')+' '+values.provider+' / '+values.model},
        h('div',{className:'amr-price-title'},h('span',{},values.model),h('span',{className:'amr-tag'},t('custom'))),
        supplied&&!supplied.models.some(m=>bareModel(m.id)===bareModel(values.model))?h('p',{className:'amr-warning'},t('outside')):null,
        h('div',{className:'amr-price-grid'},
          h('div',{className:'amr-field amr-currency'},h('label',{htmlFor:'amr-currency-'+index},t('currency')),h('select',{id:'amr-currency-'+index,value:values.currency,disabled,onChange:event=>a.changeEntry(index,'currency',event.target.value)},h('option',{value:'CNY'},'CNY · ¥'),h('option',{value:'USD'},'USD · $')),h('p',{},t('unit'))),
          ...['input','output'].map(key=>h('div',{className:'amr-field',key},h('label',{htmlFor:'amr-'+key+'-price-'+index},t(key)),h('input',{id:'amr-'+key+'-price-'+index,type:'text',maxLength:32,inputMode:'decimal',disabled:inputDisable,value:String(values[key]),'aria-invalid':errors[key]||undefined,'aria-label':t(key)+' '+values.provider+' / '+values.model,onChange:event=>a.changeEntry(index,key,event.target.value)}),h('p',{},t('unit')))),
        ),
        h('div',{className:'amr-field'},h('label',{htmlFor:'amr-entry-model-'+index},t('model')),h('input',{id:'amr-entry-model-'+index,type:'text',maxLength:240,autoComplete:'off',value:values.model,disabled,'aria-invalid':errors.model||errors.duplicate||undefined,'aria-label':t('model')+' '+values.provider, list:'amr-catalog-model-'+index,onChange:event=>a.changeEntry(index,'model',event.target.value)}),h('datalist',{id:'amr-catalog-model-'+index},(supplied?.models??[]).map(model=>h('option',{key:model.id,value:model.id},model.name))),errors.model ? h('p',{className:'amr-error'},t('modelInvalid')):null),
        h('div',{className:'amr-remove-row'},(errors.input||errors.output)?h('p',{className:'amr-error',role:'alert'},t('priceInvalid')):errors.duplicate?h('p',{className:'amr-error',role:'alert'},t('duplicate')):null,h('button',{type:'button',disabled,className:'amr-link',onClick:()=>a.removeEntry(index)},t('remove'))),
      )
    }
    function ProviderSection({provider,rows,state,t,a}) {
      const disabled=state.saving||state.conflicted||!state.writable
      const supplied=state.catalog.find(g=>g.id.toLowerCase()===provider.toLowerCase())
      return h('section',{className:'amr-provider-group','aria-label':provider},h('div',{className:'amr-price-title'},h('h4',{},supplied?.name || provider),supplied && supplied.name!==provider ? h('span',{className:'amr-provider-id'},supplied.id) : null),
        rows.map(row=>h(PriceRow,{key:row.index,row,state,t,a,catalog:state.catalog})),
      null,
      )
    }
    function PriceForm({state,t,a}) {
      const d=state.draft,e=state.draftErrors,invalid = state.attempted&&Object.values(e).some(Boolean),disabled=state.saving||state.conflicted||!state.writable
      const providers=state.providers
      return h('div',{className:'amr-add-row'},
        h('div',{className:'amr-field'},h('label',{htmlFor:'amr-provider-id'},t('provider')),h('input',{id:'amr-provider-id',list:'amr-provider-options',type:'text',value:d.provider,disabled,maxLength:120,placeholder:t('provider'),onChange:event=>a.setProvider(event.target.value),'aria-invalid':state.attempted&&e.provider||undefined}),h('datalist',{id:'amr-provider-options'},providers.map(p=>h('option',{key:p.id,value:p.id},p.name))),h('p',{},t('providerHint'))),
        h('div',{className:'amr-field'},h('label',{htmlFor:'amr-new-model-id'},t('model')),h('input',{id:'amr-new-model-id','data-new-model':'',type:'text',value:d.model,list:'amr-model-options',disabled,maxLength:240,placeholder:'deepseek-flash','aria-invalid':state.attempted&&e.model||undefined,onChange:event=>a.setDraft('model',event.target.value)}),h('datalist',{id:'amr-model-options'},state.models.map(m=>h('option',{key:m.id,value:m.id},m.name))),h('p',{},t('modelHint'))),
        h('div',{className:'amr-price-grid'},
          h('div',{className:'amr-field amr-currency'},h('label',{htmlFor:'amr-new-currency'},t('currency')),h('select',{id:'amr-new-currency',disabled,value:d.currency,'aria-label':t('currency'),onChange:e=>a.setDraft('currency',e.target.value)},h('option',{value:'CNY'},'CNY · ¥'),h('option',{value:'USD'},'USD · $')),h('p',{},t('unit'))),
          ['input','output'].map(field=>h('div',{className:'amr-field',key:field},h('label',{htmlFor:'amr-new-'+field},t(field)),h('input',{id:'amr-new-'+field,type:'text',value:d[field],disabled,inputMode:'decimal',maxLength:32,placeholder:'0.00',onChange:e=>a.setDraft(field,e.target.value),'aria-invalid':state.attempted&&e[field]||undefined}),h('p',{},t('unit')))),
        ),
        h('div',{className:'amr-remove-row'},h('button',{type:'button',className:'amr-link',disabled,onClick:a.addPrice},t('add')),invalid?h('p',{className:'amr-error',role:'alert'}, e.provider?t('providerInvalid'):e.model?t('modelInvalid'):e.duplicate?t('duplicate'):t('priceInvalid')):null),
      )
    }
    function SettingsPage(props) {
      const s=props.useAutoRouterSettings(v=>v),t=props.t; const a={...props.actions,discard:props.discard}
      const dismiss=React.useRef(a.discard)
      dismiss.current=a.discard
      React.useEffect(()=>()=>dismiss.current?.(),[])
      const locked=s.saving||s.conflicted||!s.writable
      const providers=[...new Set(s.rows.map(row=>row.values.provider))]
      return h('div',{className:'amr-settings','data-auto-router-settings':''},
        h('style',{},css),h('h2',{},t('title')),h('p',{},t('description')),
        s.available?null:h('p',{className:'amr-notice',role:'status'},t('unavailable')),
        !s.available?null:!s.writable?h('p',{className:'amr-notice',role:'status'},t('readOnly')):null,
        s.failed?h('p',{className:'amr-notice amr-notice-error',role:'alert'},t('failed')):null,
        s.conflicted?h('div',{className:'amr-notice','data-conflicted':'',role:'alert'},h('p',{},t('conflict')),h('button',{type:'button',className:'amr-link',onClick:a.reload},t('reload'))):null,
        s.savedNotice?h('p',{className:'amr-notice',role:'status'},t('saved')):null,
        s.available?h(React.Fragment,{},h(ModeCard,{state:s,t,disabled:locked,onChange:a.setMode}),
          h('section',{className:'amr-card','aria-labelledby':'amr-prices-title'},h('div',{className:'amr-price-title'},h('h3',{id:'amr-prices-title'},t('prices')),s.rows.length?h('span',{className:'amr-tag'},t('custom')):null),h('p',{},t('pricesHint')),
            s.catalogStatus==='loading'?h('p',{className:'amr-warning'},t('loading')):null,
            s.catalogStatus==='error'?h('div',{className:'amr-warning',role:'status'},h('p',{},t('catalogError')),h('button',{type:'button',className:'amr-link',onClick:a.retryCatalog},t('retry'))):null,
            s.catalogPartial?h('p',{className:'amr-warning'},t('partial')):null,
            !providers.length?h('p',{className:'amr-empty'},t('none')):null,
            providers.map(provider=>h(ProviderSection,{key:provider,provider,rows:s.rows.filter(r=>r.values.provider===provider),state:s,t,a})),
            s.pending.length?h('div',{className:'amr-warning'},h('p',{},t('pendingHint')),h('ul',{className:'amr-pending-list'},s.pending.map(row=>h('li',{key:row.index},h('span',{},row.model+' — '+t('pending')),h('button',{type:'button',className:'amr-link',disabled:s.saving,onClick:()=>a.restoreEntry(row.index)},t('restore')))))):null,
            h(PriceForm,{state:s,t,a}),
          ),
          h('div',{className:'amr-footer'},h('p',{},t('billingHint')),h('button',{type:'button',className:'amr-action',disabled:locked||!s.dirty||s.invalid,onClick:a.save},s.saving?t('saving'):t('save'))),
        ):null,
      )
    }

    return {
      inject:['slots','locale','configForms','remote','remote.models'],
      apply(ctx){
        const t=ctx.locale.bind(PACKAGE)
        ctx.effect(()=>ctx.locale.register(PACKAGE,{en,zh}),'auto-router: dictionaries')
        const controller = new SettingsController(ctx.configForms.get(ENTRY),ctx.remote.models)
        ctx.effect(()=>()=>controller.dispose(),'auto-router:settings controller')
        for(const event of ['llm/models-updated'])ctx.effect(()=>ctx.remote.$on(event,()=>controller.retryCatalog()),'auto-router:model-invalidations')
        ctx.effect(()=>ctx.on('connection/reset',()=>controller.reconnect()),'auto-router:settings connection')
        ctx.effect(()=>ctx.configForms.whileServed([ENTRY],()=>ctx.slots.inject('settings.section',()=>ctx.slots.register({
          name:'settings.section',id:'auto-router',order:75,label:()=>t('title'),locale:PACKAGE,inject:()=>({...controller.face,actions:controller.actions,discard:controller.actions.discard}),
        },SettingsPage))),'auto-router:native Settings section')
      },
      dictionaries:{en,zh},
      SettingsController,
      SettingsPage,
    }
  },
})
