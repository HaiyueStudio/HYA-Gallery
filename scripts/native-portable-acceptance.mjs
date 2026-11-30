import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect,restoreEditable,presetOf} from '../src/compiler/index.ts';
import {parseHya} from '../src/hya-format.ts';
import {portableReference} from './portable-source-reference.mjs';
const output='.artifacts/portable-native';await mkdir(output,{recursive:true});
const report={startedAt:new Date().toISOString(),upstream:'5294518ce7c72e48b6100a744596e0acf57f2826',checks:[]};
for(const effect of EFFECTS.filter(e=>['water','melee','transitions'].includes(e.category))){
 const edits=Object.fromEntries(effect.parameters.map(p=>[p.key,p.key==='seed'?73:p.key==='light'?.65:p.type==='color'?'#9966bb':p.type==='boolean'?!p.default:p.type==='number'?p.max:p.default]));
 for(const [variant,parameters] of [['default',{}],['edited',edits],['min',Object.fromEntries(effect.parameters.filter(p=>p.type==='number').map(p=>[p.key,p.min]))],['max',Object.fromEntries(effect.parameters.filter(p=>p.type==='number').map(p=>[p.key,p.max]))]]){
  const compiled=compileEffect(effect,parameters),doc=parseHya(compiled.binary),component=doc.nodes[0].components[0],module=await WebAssembly.compile(Buffer.from(component.module,'base64')),{exports:e}=await WebAssembly.instantiate(module,{math:Math,env:{abort(){throw Error(effect.id+' aborted');}}});
  assert.equal(doc.resources.length,0);assert.equal(new DataView(compiled.binary).getUint16(4,true),3);assert.equal(restoreEditable(compiled.binary)?.effect.id,effect.id);assert.deepEqual(presetOf(compiled).parameters,compiled.parameters);
  new Float64Array(e.memory.buffer,e.parameters(),component.parameters.length).set(component.parameters);
  const source=portableReference(effect.id,compiled.parameters),frames=[],start=performance.now();let diff=0,max=0,nativeMs=0;
  const compare=(index,label)=>{let time=0;for(let i=0;i<index;i++)time+=1/source.fps;const b=frames[index],t=performance.now();e.render(time);nativeMs+=performance.now()-t;const a=new Uint8Array(e.memory.buffer,e.output(),b.length);for(let k=0;k<a.length;k++){const d=Math.abs(a[k]-b[k]);if(d){diff++;max=Math.max(max,d);assert.fail(effect.id+'/'+variant+' '+label+' frame '+index+' channel '+k+': '+a[k]+' != '+b[k]);}}e.__collect();};
  for(let i=0;i<source.frameCount;i++){if(i)source.fx.update(1/source.fps);frames.push(source.render().slice());compare(i,'forward');}
  for(const i of [0,Math.floor(source.frameCount*.73),2,source.frameCount-1,Math.floor(source.frameCount*.25),Math.floor(source.frameCount*.25)])compare(i,'seek/repeat');
  const arbitraryTimes=[.001,1/120,effect.posterTime+.0073,source.duration*.371,source.duration-.0001,source.duration+.0001];
  for(const time of arbitraryTimes){const s=portableReference(effect.id,compiled.parameters);s.fx.update(time);const expected=s.render();e.render(time);const actual=new Uint8Array(e.memory.buffer,e.output(),expected.length);assert.deepEqual(actual.slice(),new Uint8Array(expected),effect.id+'/'+variant+' arbitrary '+time);e.__collect();}
  // Editing an existing program must reset the simulation and all mutable state.
  if(variant==='default'){const c=compileEffect(effect,edits),s=portableReference(effect.id,c.parameters);new Float64Array(e.memory.buffer,e.parameters(),c.document.nodes[0].components[0].parameters.length).set(c.document.nodes[0].components[0].parameters);const index=Math.floor(s.frameCount*.4);for(let i=0;i<index;i++)s.fx.update(1/s.fps);const expected=s.render();let time=0;for(let i=0;i<index;i++)time+=1/s.fps;e.render(time);assert.deepEqual(new Uint8Array(e.memory.buffer,e.output(),expected.length).slice(),new Uint8Array(expected),'parameter reset '+effect.id);}
  report.checks.push({id:effect.id,variant,frames:source.frameCount,seeks:6,arbitraryTimes:arbitraryTimes.length,differentChannels:diff,maxChannelError:max,meanNativeMs:nativeMs/(source.frameCount+6),wallMs:performance.now()-start,bytes:compiled.binary.byteLength,sha256:createHash('sha256').update(new Uint8Array(compiled.binary)).digest('hex')});console.log('PASS CPU',effect.id,variant,source.frameCount,'frames + seeks');
 }
 await writeFile(output+'/report.json',JSON.stringify(report,null,2)+'\n');
}
report.status='passed';report.finishedAt=new Date().toISOString();await writeFile(output+'/report.json',JSON.stringify(report,null,2)+'\n');await writeFile('docs/portable-native-cpu-acceptance.json',JSON.stringify(report,null,2)+'\n');
