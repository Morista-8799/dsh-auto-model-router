// Actual client.js loaded through DSH's module loader shape, no DOM renderer.
import assert from 'node:assert/strict'
let reg
global.window = { __ModuleLoader__: { load(spec) { reg = spec } } }
await import('../client.js')
const React = { createElement: (type, props, ...children) => ({ type, props, children }) }
const { SettingsController, dictionaries } = reg.factory(name => { assert.equal(name, 'react'); return React })
assert.deepEqual(Object.keys(dictionaries.en), Object.keys(dictionaries.zh))
assert.equal(reg.id, 'dsh-auto-model-router')
const mutationLog = []
function makeForm(initial) {
  let snapshot = { status: 'ready', writable: true, revision: 1, value: { mode: 'efficiency', customPrices: [], ...initial } }
  const listeners = new Set()
  return {
    getSnapshot: () => snapshot,
    subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn) },
    next(value) { snapshot = { ...snapshot, value, revision: snapshot.revision + 1 }; for (const fn of listeners) fn() },
    async mutate(ops, revision) {
      assert.equal(revision, snapshot.revision, 'save is fenced by the read revision')
      mutationLog.push({ revision, ops: structuredClone(ops) })
      const next = { ...snapshot.value }
      for (const op of ops) next[op.path[0]] = op.value
      snapshot = { ...snapshot, value: next, revision: snapshot.revision + 1 }
      return true
    },
  }
}
const models = { async catalog() { return { ok: true, value: { groups: [{ id: 'demo', name: 'Demo', models: [{ id:'a-model', name:'A' }] }], failures: [] } } } }
const initial = [{ provider:'demo', model:'old-model', currency:'CNY', input:1, output:2 }]
const form = makeForm({ customPrices: initial })
const ctl = new SettingsController(form,models)
const a = ctl.face.actions
assert.equal(ctl.face.actions, a, 'stable injected actions object')
assert.equal(typeof ctl.face.hooks.autoRouterSettings.getSnapshot, 'function')
assert.equal(typeof ctl.face.hooks.autoRouterSettings.subscribe, 'function')
assert.equal(ctl.project().available,true)
await ctl.refreshCatalog()
assert.equal(ctl.project().catalogStatus,'ready')
a.setProvider('demo'); assert.equal(ctl.project().models[0].id,'a-model'); a.discard()
let calls=0; const unsubscribeHook=ctl.face.hooks.autoRouterSettings.subscribe(()=>{calls++;})
a.setMode('price'); assert.equal(ctl.project().mode,'price'); assert.equal(ctl.project().dirty,true); assert.ok(calls>0)
await a.save()
assert.equal(form.getSnapshot().value.mode,'price')
assert.deepEqual(mutationLog.at(-1).ops,[{op:'set',path:['mode'],value:'price'},{op:'set',path:['customPrices'],value:initial}],'saving mode preserves existing custom prices without changing other fields')
assert.equal(mutationLog.at(-1).revision,1,'write is fenced by the original read revision')
assert.equal(ctl.project().dirty,false)
assert.equal(ctl.project().savedNotice,true)
assert.equal(ctl.project().attempted,false,'saved state starts with no validation errors')
a.setDraft('model','incomplete'); await a.save(); assert.equal(ctl.project().draft.model,'incomplete','an unfinished draft is preserved, not silently saved')
assert.equal(form.getSnapshot().value.mode,'price')
assert.equal(form.getSnapshot().value.customPrices.length,1)
a.discard(); assert.equal(ctl.project().draft.model,'')
a.setProvider('demo'); a.setDraft('model','a-model'); a.setDraft('input','3.5'); a.setDraft('output','7.25')
a.addPrice(); assert.equal(ctl.project().rows.length,2); assert.equal(ctl.project().rows[1].values.input,'3.5')
a.discard(); a.changeEntry(0,'model','new-model'); assert.equal(ctl.project().rows[0].errors.model,false)
a.setProvider('demo'); a.setDraft('model','a-model'); a.setDraft('input','3.5'); a.setDraft('output','7.25'); a.addPrice(); assert.equal(ctl.project().rows.length,2)
a.discard(); a.setProvider('demo'); a.setDraft('model','a-model'); a.setDraft('input','3.5'); a.setDraft('output','7.25'); a.addPrice(); assert.equal(ctl.project().rows.length,2)
a.setDraft('provider','demo'); a.setDraft('model','a-model'); a.setDraft('input','2'); a.setDraft('output','4'); a.addPrice(); assert.equal(ctl.project().rows.length,2,'duplicate provider/model rejected')
a.discard(); assert.equal(ctl.project().rows.length,1,'discarding resets the uncommitted rows')
a.setProvider('demo'); a.setDraft('model','a-model'); a.setDraft('input','3.5'); a.setDraft('output','7.25'); a.addPrice(); await a.save(); assert.equal(form.getSnapshot().value.customPrices.length,2)
a.changeEntry(1,'input','4'); a.changeEntry(1,'output','8'); a.changeEntry(1,'currency','USD')
a.discard(); assert.equal(ctl.project().rows.length,2)
a.changeEntry(1,'input','4'); a.changeEntry(1,'output','8'); a.changeEntry(1,'currency','USD')
await a.save();
assert.deepEqual(form.getSnapshot().value.customPrices[1],{provider:'demo',model:'a-model',currency:'USD',input:4,output:8})
assert.equal(ctl.project().draft.provider,'')
ctl.discard(); a.removeEntry(0); assert.equal(ctl.project().rows.length,1); assert.equal(ctl.project().pending.length,1)
a.setDraft('input','1'); form.next({mode:'efficiency',customPrices:[{provider:'outside',model:'z',currency:'CNY',input:1,output:1}]})
assert.equal(ctl.project().conflicted,true); assert.equal(ctl.project().draft.input,'1')
a.setMode('efficiency'); assert.equal(ctl.project().mode,'price','conflict locks editing')
await a.save(); assert.equal(form.getSnapshot().value.mode,'efficiency','no stale overwrite of external state')
a.reload(); assert.equal(ctl.project().conflicted,false); assert.equal(ctl.project().rows[0].values.provider,'outside')
a.discard()
a.setProvider('manual-unlisted'); a.setDraft('model','Vendor/NewModel'); a.setDraft('input','0.25'); a.setDraft('output','1.5'); a.addPrice(); await a.save();
assert.deepEqual(form.getSnapshot().value.customPrices,[{provider:'outside',model:'z',currency:'CNY',input:1,output:1},{provider:'manual-unlisted',model:'Vendor/NewModel',currency:'CNY',input:0.25,output:1.5}],'unlisted provider is saved alongside externally accepted data')
assert.equal(ctl.project().draft.provider,'')
const beforeRemove = ctl.project().rows.length
a.removeEntry(0); a.restoreEntry(0); assert.equal(ctl.project().rows.length,beforeRemove,'removal can be undone before saving')
const manualIndex = ctl.rows.findIndex(row=>row.provider==='manual-unlisted')
a.removeEntry(manualIndex); await a.save(); assert.deepEqual(form.getSnapshot().value.customPrices,[{provider:'outside',model:'z',currency:'CNY',input:1,output:1}],'only the manual entry is removed')
a.setProvider('later'); a.setDraft('model','Gone/Model'); a.setDraft('input','1')
ctl.reconnect(); await new Promise(r=>setImmediate(r)); assert.equal(ctl.project().draft.provider,'later'); assert.equal(ctl.project().draft.model,'Gone/Model')
// Retry truly re-requests after a failed catalog read, and rejection is never a save success.
let pendingValue; const rejectation = makeForm({ customPrices: [] })
let reject = true
const failedForm = makeForm({ _rejectFirst: true })
let rejecting = true
rejectation._oldMutate = rejectation.mutate
rejectation.mutate = async (ops, revision) => { if (reject) { reject = false; return false }; return rejectation._oldMutate(ops, revision) }
const failedController = new SettingsController(rejectation, { catalog: async () => ({ok:false,value:{groups:[],failures:[]}}) })
await failedController.refreshCatalog();
assert.equal(failedController.project().catalogStatus,'error')
let retryRequested = false
failedController.models = { catalog: async () => { retryRequested=true; return {ok:true,value:{groups:[],failures:[]}} } }
await failedController.face.actions.retryCatalog()
assert.equal(retryRequested,true)
failedController.face.actions.setMode('price'); await failedController.face.actions.save()
assert.equal(failedController.project().failed,true)
assert.equal(failedController.project().savedNotice,false)
assert.equal(failedController.project().mode,'price')
rejectation.next({mode:'efficiency',customPrices:[]})
assert.equal(failedController.project().conflicted,true,'new Host conflict replaced/old reply can never be accepted as a clean save')
failedController.dispose()
typeof unsubscribeHook === 'function' && unsubscribeHook(); ctl.dispose();
console.log('PASS: client settings mode, custom pricing, validation, undo, conflict detection and catalogue retry')
