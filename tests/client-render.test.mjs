// Exercise the actual settings component tree and its buttons, with no browser mock.
import assert from 'node:assert/strict'
let registration
global.window={__ModuleLoader__:{load(spec){registration=spec}}}
await import('../client.js')
const React={createElement(type,props,...children){return{type,props:{...props},children,kind:'element'}},useRef(value){return{current:value}},useEffect(){},Fragment:Symbol('fragment')}
const {SettingsController,dictionaries,SettingsPage}=registration.factory(name=>{assert.equal(name,'react');return React})
const snapshotRoot={status:'ready',writable:true,revision:1,value:{mode:'price',customPrices:[{provider:'demo',model:'existing-model',currency:'USD',input:1.5,output:3.5}]}}
const form={getSnapshot:()=>snapshotRoot,subscribe:()=>()=>{},async mutate(){throw new Error('render-only controller unexpectedly wrote without User choose save')}}
const ctl=new SettingsController(form,{catalog:async()=>({ok:true,value:{groups:[{id:'demo',name:'Demo Provider',models:[{id:'new-model',name:'New Model'}]}],failures:[]}})})
await ctl.refreshCatalog()
function resolve(node){
  if(node===undefined||node===null||typeof node==='boolean')return node
  if(Array.isArray(node))return node.map(resolve)
  if(typeof node!=='object')return node
  if(typeof node.type==='function')return resolve(node.type(node.props))
  return {...node,children:node.children.map(resolve)}
}
function text(node){if(node===undefined||node===null||typeof node==='boolean')return'';if(Array.isArray(node))return node.map(text).join(' ');if(typeof node!=='object')return String(node);return text(node.children)}
function find(node,pred){const out=[];function walk(n){if(n===undefined||n===null||typeof n==='boolean')return;if(Array.isArray(n)){n.forEach(walk);return}if(typeof n!=='object')return;if(pred(n))out.push(n);walk(n.children)}walk(node);return out}
function render(){return resolve(SettingsPage({useAutoRouterSettings:select=>select(ctl.project()),t:(key,params)=>{let value=dictionaries.zh[key];assert.ok(value!==undefined,'Missing UI copy '+String(key));for(const[k,v]of Object.entries(params??{}))value=value.replaceAll('{'+k+'}',String(v));return value},actions:ctl.face.actions,discard:ctl.face.actions.discard}))}
let tree=render()
assert.equal(tree.type,'div')
for(const label of ['自动模型路由','价格优先','Demo Provider','existing-model'])assert.ok(text(tree).includes(label),label+' is visible in the real component tree')
const add=find(tree,n=>n.type==='button'&&text(n)==='添加价格')[0]
assert.ok(add,'price form receives the add action, not an undefined actions name')
await add.props.onClick()
assert.equal(ctl.project().draft.provider,'')
assert.equal(ctl.project().attempted,false,'blank Add is a no-op; form remains usable')
ctl.face.actions.setProvider('DEMO');assert.equal(ctl.project().models[0].id,'new-model','provider catalogue lookup ignores casing exactly like routing');ctl.face.actions.setDraft('model','new-model');ctl.face.actions.setDraft('input','1.25');ctl.face.actions.setDraft('output','2.5');ctl.face.actions.setDraft('currency','USD');assert.equal(find(render(),n=>n.type==='input'&&n.props.id==='amr-new-model-id')[0].props.list,'amr-model-options','provider catalog resolved by id')
await ctl.face.actions.addPrice()
assert.equal(ctl.rows.length,2)
tree=render();assert.ok(text(tree).includes('new-model'))
assert.equal(ctl.project().invalid,false)
assert.equal(ctl.project().dirty,true)
assert.equal(find(render(),n=>n.type==='button'&&text(n)==='保存')[0].props.disabled,false,'complete new price enables Save without an extra Add click')
form.mutate=async()=>false
await ctl.face.actions.save()
assert.equal(ctl.project().savedNotice,false)
assert.equal(ctl.project().failed,true)
assert.equal(ctl.project().dirty,true)
assert.equal(ctl.rows[0].input,1.5,'refused changes preserve committed rows')
assert.equal(ctl.rows.findIndex(row=>row.model==='new-model'),1,'staged new price is kept after rejected save')
assert.ok(text(render()).includes('没有接受'))
assert.equal(find(render(),n=>n.type==='button'&&text(n)==='保存')[0].props.disabled,false,'a valid refused draft can be retried by the user')
ctl.discard();assert.equal(ctl.rows.length,1,'discard resets refused save draft')
ctl.face.actions.setDraft('model','');ctl.face.actions.changeEntry(0,'input','garbage')
tree=render()
assert.ok(text(tree).includes('每百万 token'),'invalid number control points are rendered in the real form')
assert.equal(ctl.project().invalid,true)
assert.equal(find(tree,n=>n.type==='button'&&text(n)==='保存')[0].props.disabled,true,'invalid existing row blocks save')
ctl.face.actions.changeEntry(0,'input','1.5')
ctl.conflicted=true
tree=render()
assert.ok(text(tree).includes('其他位置已经修改了设置'))
const reload=find(tree,n=>n.type==='button'&&text(n)==='载入已保存的值')[0];assert.ok(reload);reload.props.onClick();assert.equal(ctl.project().conflicted,false)
ctl.dispose()
console.log('PASS: actual SettingsPage component tree: form props, catalog/provider, add/edit input, error references and save-gating resolve without TypeError.')