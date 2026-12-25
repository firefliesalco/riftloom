import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Run real league registration, tree construction and stat formatting up to UI initialization.
const code=readFileSync(new URL('../game.js',import.meta.url),'utf8');
const stop=code.indexOf('function tT(t){ma.z=');
assert.ok(stop>0);
const context={console,location:{protocol:'http:',hostname:'localhost'},addEventListener(){},document:{createElement:()=>({style:{},getContext:()=>({})})}};
context.window=context.self=context;
const helpers=code.slice(code.indexOf('var passiveIndex,'),code.indexOf('var V2={travel:'));
vm.runInNewContext(code.slice(0,stop)+`
${helpers}
globalThis.tree=Vt;
globalThis.format=node=>ae(node.mods).map(mod=>Pn(mod));
var L6="",A6,wu,Su,ya=.1;
u=(tag,props,...children)=>({tag,...props,children});
function Vf(){}
function C6(){}
globalThis.box=passiveSearchBox();
globalThis.center=()=>[wu,Su];
})();`,context,{timeout:10000});
const {tree,format,box,center}=context;
const [input,status]=box.children;
const search=value=>{input.oninput({target:{value}});return status.textContent};
const key=(key,shiftKey=false)=>input.onkeydown({key,shiftKey,target:input,preventDefault(){}});
const nodes=tree.filter(n=>n.type!=='gone');
for(const node of nodes)if(node.mods)format(node);
const hits=nodes.filter(n=>n.name==='Red Surge');
assert.equal(hits.length,6);
assert.equal(search('  ReD   SURGE  '),'6 ↵');
key('Enter');
assert.deepEqual([...center()],[hits[0].x,hits[0].y]);
key('Enter',true);
assert.equal(status.textContent,'6/6');
assert.notEqual(search('damage surge rampage'),'No matches');
assert.notEqual(search('Jewel Socket'),'No matches');
assert.equal(search('xyz-no-such-node'),'No matches');
key('Enter');
key('Escape');
assert.equal(status.hidden,true);
assert.equal(input.value,'');
console.log('Validated',nodes.length,'active passives, matching, navigation and clearing');
