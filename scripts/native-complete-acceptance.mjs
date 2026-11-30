import {PORTABLE_SOURCES} from './complete-sources.mjs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
let referenceSession=0;
import {COMPLETE_MASK_EFFECTS} from '../src/complete-catalog.ts';
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect,restoreEditable,presetOf} from '../src/compiler/index.ts';
import {parseHya} from '../src/hya-format.ts';
import {portableReference} from './complete-source-reference.mjs';
const output='.artifacts/complete-native';await mkdir(output,{recursive:true});
const report={startedAt:new Date().toISOString(),upstream:'5294518ce7c72e48b6100a744596e0acf57f2826',referenceIsolation:'fresh pinned effect module per variant; original file-scope caches do not cross actor instances',checks:[]};
for(const effect of EFFECTS.filter(e=>['ui','moves','scifi','impacts','projectiles','nature','critters'].includes(e.category)&&(!process.env.QA_EFFECT_FILTER||new RegExp(process.env.QA_EFFECT_FILTER).test(e.id)))){
 const edits=Object.fromEntries(effect.parameters.map(p=>[p.key,p.key==='seed'?73:p.key==='light'?.65:p.type==='color'?'#9966bb':p.type==='boolean'?!p.default:p.type==='number'?p.max:p.type==='text'?'HYA!':p.default]));
 for(const [variant,parameters,actorImage] of [['default',{}],['edited',edits],['min',Object.fromEntries(effect.parameters.filter(p=>p.type==='number').map(p=>[p.key,p.min]))],['max',Object.fromEntries(effect.parameters.filter(p=>p.type==='number').map(p=>[p.key,p.max]))],...(COMPLETE_MASK_EFFECTS.includes(effect.id)?[['custom',edits,{width:22,height:32,runs:[{x:7,y:0,w:8,h:7,color:'#ffddaa'},{x:3,y:8,w:16,h:10,color:'#aabbff'},{x:3,y:18,w:5,h:14,color:'#448899'},{x:14,y:18,w:5,h:14,color:'#448899'}]}]]:[])]){
  PORTABLE_SOURCES[effect.id]=await import(pathToFileURL(resolve('vendor/pixelfx/src/fx/'+effect.id+'.js')).href+'?hyaReference='+(referenceSession++));
  const compiled=compileEffect(effect,parameters,actorImage),doc=parseHya(compiled.binary),component=doc.nodes[0].components[0],module=await WebAssembly.compile(Buffer.from(component.module,'base64')),{exports:e}=await WebAssembly.instantiate(module,{math:Math,env:{abort(){throw Error(effect.id+' aborted');}}});
  assert.equal(doc.resources.length,0);assert.equal(new DataView(compiled.binary).getUint16(4,true),3);assert.equal(restoreEditable(compiled.binary)?.effect.id,effect.id);assert.deepEqual(presetOf(compiled).parameters,compiled.parameters);
  new Float64Array(e.memory.buffer,e.parameters(),component.parameters.length).set(component.parameters);
  const source=portableReference(effect.id,compiled.parameters,actorImage),frames=[],start=performance.now();let diff=0,max=0,nativeMs=0;
  const compare=(index,label)=>{let time=0;for(let i=0;i<index;i++)time+=1/source.fps;const b=frames[index],t=performance.now();e.render(time);nativeMs+=performance.now()-t;const a=new Uint8Array(e.memory.buffer,e.output(),b.length);for(let k=0;k<a.length;k++){const d=Math.abs(a[k]-b[k]);if(d){diff++;max=Math.max(max,d);assert.fail(effect.id+'/'+variant+' '+label+' frame '+index+' channel '+k+': '+a[k]+' != '+b[k]);}}e.__collect();};
  for(let i=0;i<source.frameCount;i++){if(i)source.fx.update(1/source.fps);frames.push(source.render().slice());compare(i,'forward');}
  for(const i of [0,Math.floor(source.frameCount*.73),2,source.frameCount-1,Math.floor(source.frameCount*.25),Math.floor(source.frameCount*.25)])compare(i,'seek/repeat');
  const arbitraryTimes=[.001,1/120,effect.posterTime+.0073,source.duration*.371,source.duration-.0001,source.duration+.0001];
  for(const time of arbitraryTimes){const s=portableReference(effect.id,compiled.parameters,actorImage);s.fx.update(time);const expected=s.render();e.render(time);const actual=new Uint8Array(e.memory.buffer,e.output(),expected.length);assert.deepEqual(actual.slice(),new Uint8Array(expected),effect.id+'/'+variant+' arbitrary '+time);e.__collect();}
  // Editing an existing program must reset the simulation and all mutable state.
  if(variant==='default'){const c=compileEffect(effect,edits),s=portableReference(effect.id,c.parameters);new Float64Array(e.memory.buffer,e.parameters(),c.document.nodes[0].components[0].parameters.length).set(c.document.nodes[0].components[0].parameters);const index=Math.floor(s.frameCount*.4);for(let i=0;i<index;i++)s.fx.update(1/s.fps);const expected=s.render();let time=0;for(let i=0;i<index;i++)time+=1/s.fps;e.render(time);assert.deepEqual(new Uint8Array(e.memory.buffer,e.output(),expected.length).slice(),new Uint8Array(expected),'parameter reset '+effect.id);}
  report.checks.push({id:effect.id,variant,frames:source.frameCount,seeks:6,arbitraryTimes:arbitraryTimes.length,differentChannels:diff,maxChannelError:max,meanNativeMs:nativeMs/(source.frameCount+6),wallMs:performance.now()-start,bytes:compiled.binary.byteLength,sha256:createHash('sha256').update(new Uint8Array(compiled.binary)).digest('hex')});console.log('PASS CPU',effect.id,variant,source.frameCount,'frames + seeks');
 }
 await writeFile(output+'/report.json',JSON.stringify(report,null,2)+'\n');
}
report.status='passed';report.finishedAt=new Date().toISOString();await writeFile(output+'/report.json',JSON.stringify(report,null,2)+'\n');if(!process.env.QA_EFFECT_FILTER)await writeFile('docs/complete-native-cpu-acceptance.json',JSON.stringify(report,null,2)+'\n');
