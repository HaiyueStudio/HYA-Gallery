import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {parseAnimation,type AnimationSprite2DComponent} from '@haiyue/animation-spec';
import {EFFECTS,defaults,normalizeParameters,searchEffects} from '../src/catalog.ts';
import {compileEffect,restoreEditable,AUTHORING} from '../src/compiler/index.ts';
import {FIRE_SOURCES,fireSpec} from '../src/compiler/fire-source.js';
import {validateEmbeddedResources} from '../src/self-contained.ts';
import {decodePng} from './png-helper.ts';
// @ts-expect-error Unmodified original JS.
import {createFrame,clearFrame,createFx,composite} from '../vendor/pixelfx/src/core/fx.js';
// @ts-expect-error Unmodified original JS.
import {createAct} from '../vendor/pixelfx/src/core/act.js';
const effects=EFFECTS.filter(e=>e.category==='fire');
for(const effect of effects)for(const performance of effect.parameters.some(p=>p.key==='performance')?[true,false]:[false])test(`${effect.id}: every ${performance?'acted':'effect'} HYA frame equals original fire source`,()=>{
  const compiled=compileEffect(effect,{performance,tipBlend:0}),doc=parseAnimation(compiled.binary),spec=fireSpec(effect.id,{performance,tipBlend:0}),{width,height,box,fps,frameCount}=spec;
  validateEmbeddedResources(doc);assert.ok(compiled.binary.byteLength<8*1024*1024);assert.equal(restoreEditable(compiled.binary)?.effect.id,effect.id);assert.equal(doc.endBehavior,effect.loop?'loop':'hold');
  const atlas=new Map(doc.resources.map(r=>{if(r.type!=='image')throw Error();return [r.id,decodePng(r.uri)];})),instance=(performance?createAct:createFx)(FIRE_SOURCES[effect.id]),frame=createFrame(width,height,box.x0,box.y0);
  assert.equal(doc.nodes.flatMap(n=>n.components??[]).reduce((n,c)=>n+(c.type==='sprite2d'?c.uvRectTrack!.times.length:0),0),frameCount);
  for(let i=0;i<frameCount;i++){
    if(i)instance.update(1/fps);instance.draw(clearFrame(frame));const reference=new Uint8ClampedArray(width*height*4);composite(frame,reference,null);const [sx,sy]=performance?instance.shake:[0,0],expected=new Uint8Array(reference.length),actual=new Uint8Array(reference.length),t=Math.min(doc.duration,i/fps);
    const visible=doc.nodes.filter(n=>{const track=doc.tracks.find(tr=>tr.node===n.id&&tr.property==='opacity');if(!track)return true;let k=0;while(k<track.times.length-1&&track.times[k+1]<=t)k++;return track.values[k]===1;});assert.equal(visible.length,1,`page overlap/gap at frame ${i}`);
    const sprite=visible[0].components![0] as AnimationSprite2DComponent,png=atlas.get(sprite.resource)!,tr=sprite.uvRectTrack!;let k=0;while(k<tr.times.length-1&&tr.times[k+1]<=t)k++;const x=Math.round(tr.values[k*4]*png.width),y=Math.round(tr.values[k*4+1]*png.height);
    for(let py=0;py<height;py++){actual.set(png.pixels.subarray(((y+py)*png.width+x)*4,((y+py)*png.width+x+width)*4),py*width*4);const ry=py-sy;if(ry<0||ry>=height)continue;const start=Math.max(0,sx),end=Math.min(width,width+sx);expected.set(reference.subarray((ry*width+start-sx)*4,(ry*width+end-sx)*4),(py*width+start)*4);}
    assert.deepEqual(actual,expected,`frame ${i}`);
  }
  const meta=doc.extensions[AUTHORING] as {license:string;source:{frames:number;loop:boolean}};assert.equal(meta.source.frames,frameCount);assert.equal(meta.source.loop,effect.loop);assert.ok(meta.license.includes('Hugo Duprez'));
});
test('Fire category is complete, bilingual and exposes exact original palettes',()=>{
  assert.equal(effects.length,12);assert.equal(searchEffects('','fire').length,12);for(const [q,id]of [['蜡烛','fire/candle'],['火把','fire/torch'],['陨石','fire/meteor'],['龙息','fire/fire-breath'],['flamethrowre','fire/flamethrower']])assert.equal(searchEffects(q,'fire')[0].id,id);
  for(const e of effects){const spec=fireSpec(e.id),p=defaults(e);for(const [key,value]of Object.entries(spec.mod.meta.options)){if(Array.isArray(value))assert.deepEqual(value,value.map((_,i)=>p[key+i]));else assert.equal(p[key],value);}}
});
test('Exact 30 Hz timestamps select the intended frame after float32 serialization',()=>{
  const doc=parseAnimation(compileEffect(effects.find(e=>e.id==='fire/torch')!).binary),track=(doc.nodes[0].components![0] as AnimationSprite2DComponent).uvRectTrack!;
  for(let i=0;i<track.times.length;i++){assert.ok(track.times[i]<=i/30,`frame ${i}: ${track.times[i]} exceeds ${i/30}`);assert.ok(i/30-track.times[i]<2e-6);}
});
for(const effect of effects)test(`${effect.id}: original numeric parameter limits remain self-contained`,()=>{
  for(const boundary of ['min','max'] as const){const p=defaults(effect);for(const control of effect.parameters)if(control.type==='number')p[control.key]=control[boundary]!;const c=compileEffect(effect,normalizeParameters(effect,p));validateEmbeddedResources(c.document);assert.ok(c.binary.byteLength<8*1024*1024);}
});
test('Fresh process reverse order keeps exact fire bytes',()=>{
  execFileSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',`import fs from 'node:fs';import assert from 'node:assert/strict';import {EFFECTS} from './src/catalog.ts';import {compileEffect} from './src/compiler/index.ts';for(const e of EFFECTS.filter(e=>e.category==='fire').reverse())assert.deepEqual(Buffer.from(compileEffect(e).binary),fs.readFileSync('assets/'+e.id+'.hya'),e.id);`],{stdio:'pipe'});
});
test('Other categories retain their existing HYA bytes',async()=>{
  const baseline=JSON.parse(await readFile('test/fixtures/pre-fire-sha256.json','utf8'));for(const e of EFFECTS.filter(e=>!['fire','ice','weather'].includes(e.category))){const old=baseline[e.id];assert.ok(old);const {createHash}=await import('node:crypto');assert.equal(createHash('sha256').update(new Uint8Array(compileEffect(e).binary)).digest('hex'),old,e.id);}
});
