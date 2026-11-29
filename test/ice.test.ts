import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {parseAnimation,type AnimationSprite2DComponent} from '@haiyue/animation-spec';
import {EFFECTS,defaults,normalizeParameters,searchEffects} from '../src/catalog.ts';
import {compileEffect,restoreEditable,presetOf,AUTHORING} from '../src/compiler/index.ts';
import {ICE_SOURCES,iceSpec} from '../src/compiler/ice-source.js';
import {iceActor} from '../src/compiler/ice-actor.js';
import {validateActor,type ActorImage} from '../src/compiler/actor.ts';
import {validateEmbeddedResources} from '../src/self-contained.ts';
import {decodePng} from './png-helper.ts';
// Independent reference calls the unchanged upstream renderer, not renderIce.
// @ts-expect-error Unmodified original JS.
import {createFrame,clearFrame,createFx,composite,painterFor} from '../vendor/pixelfx/src/core/fx.js';
// @ts-expect-error Unmodified original JS.
import {createAct} from '../vendor/pixelfx/src/core/act.js';
const effects=EFFECTS.filter(e=>e.category==='ice');
for(const effect of effects)for(const acted of ICE_SOURCES[effect.id].act?[true,false]:[false])test(`${effect.id}: every ${acted?'acted':'effect'} HYA frame equals original ice source`,()=>{
  const parameters=effect.id==='ice/freeze'?{actor:acted}:{performance:acted},compiled=compileEffect(effect,parameters),doc=parseAnimation(compiled.binary),spec=iceSpec(effect.id,parameters),{width,height,box,fps,frameCount}=spec;
  validateEmbeddedResources(doc);assert.ok(compiled.binary.byteLength<8*1024*1024);assert.equal(restoreEditable(compiled.binary)?.effect.id,effect.id);assert.equal(doc.endBehavior,effect.loop?'loop':'hold');
  const atlas=new Map(doc.resources.map(r=>{if(r.type!=='image')throw Error();return [r.id,decodePng(r.uri)];})),instance=(acted?createAct:createFx)(ICE_SOURCES[effect.id]),frame=createFrame(width,height,box.x0,box.y0);
  assert.equal(doc.nodes.flatMap(n=>n.components??[]).reduce((n,c)=>n+(c.type==='sprite2d'?c.uvRectTrack!.times.length:0),0),frameCount);
  for(let i=0;i<frameCount;i++){
    if(i)instance.update(1/fps);instance.draw(clearFrame(frame));const reference=new Uint8ClampedArray(width*height*4);composite(frame,reference,null);const [sx,sy]=acted?instance.shake:[0,0],expected=new Uint8Array(reference.length),actual=new Uint8Array(reference.length),t=Math.min(doc.duration,i/fps);
    const visible=doc.nodes.filter(n=>{const track=doc.tracks.find(tr=>tr.node===n.id&&tr.property==='opacity');if(!track)return true;let k=0;while(k<track.times.length-1&&track.times[k+1]<=t)k++;return track.values[k]===1;});assert.equal(visible.length,1,`page overlap/gap at frame ${i}`);
    const sprite=visible[0].components![0] as AnimationSprite2DComponent,png=atlas.get(sprite.resource)!,tr=sprite.uvRectTrack!;let k=0;while(k<tr.times.length-1&&tr.times[k+1]<=t)k++;const x=Math.round(tr.values[k*4]*png.width),y=Math.round(tr.values[k*4+1]*png.height);
    for(let py=0;py<height;py++){actual.set(png.pixels.subarray(((y+py)*png.width+x)*4,((y+py)*png.width+x+width)*4),py*width*4);const ry=py-sy;if(ry<0||ry>=height)continue;const start=Math.max(0,sx),end=Math.min(width,width+sx);expected.set(reference.subarray((ry*width+start-sx)*4,(ry*width+end-sx)*4),(py*width+start)*4);}
    assert.deepEqual(actual,expected,`frame ${i}`);
  }
  const meta=doc.extensions[AUTHORING] as {license:string;fidelity:string;recipeVersion:number;source:{frames:number;loop:boolean}};assert.equal(meta.source.frames,frameCount);assert.equal(meta.source.loop,effect.loop);assert.equal(meta.fidelity,'upstream-frames');assert.equal(meta.recipeVersion,6);assert.ok(meta.license.includes('Hugo Duprez'));
});
test('All ten ice recipes expose the original palettes, options and bilingual search',()=>{
  assert.equal(effects.length,10);assert.equal(searchEffects('','ice').length,10);for(const [q,id]of [['冰封','ice/freeze'],['冰环','ice/frost-nova'],['冰锥','ice/icicle-fall'],['冰龙卷','ice/blizzard-vortex'],['frost breaht','ice/frost-breath']])assert.equal(searchEffects(q,'ice')[0].id,id);
  for(const e of effects){const p=defaults(e);for(const [key,value]of Object.entries(ICE_SOURCES[e.id].meta.options)){if(Array.isArray(value))assert.deepEqual(value,value.map((_,i)=>p[key+i]));else assert.equal(p[key],value);}}
});
for(const effect of effects)test(`${effect.id}: numeric parameter limits fit the embedded resource budget`,()=>{
  for(const boundary of ['min','max'] as const){const p=defaults(effect);for(const control of effect.parameters)if(control.type==='number')p[control.key]=control[boundary]!;const c=compileEffect(effect,normalizeParameters(effect,p));validateEmbeddedResources(c.document);assert.ok(c.binary.byteLength<8*1024*1024);assert.ok(restoreEditable(c.binary));}
});
const custom:ActorImage={width:32,height:48,runs:[{x:12,y:4,w:8,h:10,color:'#ffdd99'},{x:8,y:14,w:16,h:18,color:'#9966ee'},{x:8,y:32,w:6,h:12,color:'#55bbcc'},{x:18,y:32,w:6,h:12,color:'#55bbcc'}]};
test('Custom freeze trims and fits a static silhouette, preserves original PNG data and reimports exactly',()=>{
  const actor=iceActor(validateActor(custom));assert.equal(actor.w,15);assert.equal(actor.h,38);assert.equal(actor.x,-7);assert.equal(actor.y,-38);assert.ok(actor.mask.data.some(Boolean));assert.ok(actor.pixels.includes(0xff99ddff));
  const e=effects[0],c=compileEffect(e,{},custom),doc=parseAnimation(c.binary),meta=doc.extensions[AUTHORING] as {fidelity:string;actorImage:ActorImage;source:{actorMode:string;actorSize:number[]}};
  assert.equal(meta.fidelity,'upstream-adapted');assert.equal(meta.source.actorMode,'static-custom');assert.deepEqual(meta.source.actorSize,[15,38]);assert.deepEqual(meta.actorImage,custom);assert.deepEqual(presetOf(c).actorImage,custom);assert.equal(restoreEditable(c.binary)?.key,c.key);
  const spec=iceSpec(e.id,{},custom),frame=createFrame(spec.width,spec.height,spec.box.x0,spec.box.y0),p=painterFor(clearFrame(frame)).place(0,0);for(let y=0;y<actor.h;y++)for(let x=0;x<actor.w;x++)if(actor.pixels[y*actor.w+x])p.px(actor.x+x,actor.y+y,actor.pixels[y*actor.w+x]);const expected=new Uint8ClampedArray(spec.width*spec.height*4);composite(frame,expected,null);
  const png=decodePng(doc.resources[0].type==='image'?doc.resources[0].uri:''),sprite=doc.nodes[0].components![0] as AnimationSprite2DComponent,uv=sprite.uvRectTrack!.values,x=Math.round(uv[0]*png.width),y=Math.round(uv[1]*png.height),actual=new Uint8ClampedArray(expected.length);for(let py=0;py<spec.height;py++)actual.set(png.pixels.subarray(((y+py)*png.width+x)*4,((y+py)*png.width+x+spec.width)*4),py*spec.width*4);assert.deepEqual(actual,expected);
  assert.throws(()=>compileEffect(effects[1],{},custom),/只有霜晶冻结/);
});
test('Ice frames remain deterministic in a fresh process and reverse generation order',()=>{
  execFileSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',`import fs from 'node:fs';import assert from 'node:assert/strict';import {EFFECTS} from './src/catalog.ts';import {compileEffect} from './src/compiler/index.ts';for(const e of EFFECTS.filter(e=>e.category==='ice').reverse())assert.deepEqual(Buffer.from(compileEffect(e).binary),fs.readFileSync('assets/'+e.id+'.hya'),e.id);`],{stdio:'pipe'});
});
test('All 42 non-ice HYA retain their previous exact bytes',async()=>{
  const baseline=JSON.parse(await readFile('test/fixtures/pre-ice-sha256.json','utf8'));assert.equal(Object.keys(baseline).length,42);for(const e of EFFECTS.filter(e=>!['ice','weather'].includes(e.category)))assert.equal(createHash('sha256').update(new Uint8Array(compileEffect(e).binary)).digest('hex'),baseline[e.id],e.id);
});
