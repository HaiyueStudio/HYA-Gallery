import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import type {AnimationSprite2DComponent} from '@haiyue/animation-spec';
import {parseHya as parseAnimation} from '../src/hya-format.ts';
import {EFFECTS,defaults,normalizeParameters,searchEffects} from '../src/catalog.ts';
import {compileEffect,restoreEditable,AUTHORING} from '../src/compiler/index.ts';
import {WEATHER_SOURCES,weatherSpec} from '../src/compiler/weather-source.js';
import {validateEmbeddedResources} from '../src/self-contained.ts';
import {decodePng} from './png-helper.ts';
import {encodePng,pngUri} from '../src/compiler/png.ts';
import {createHash} from 'node:crypto';
// @ts-expect-error Unmodified original JS.
import {createFrame,clearFrame,createFx,composite} from '../vendor/pixelfx/src/core/fx.js';
const effects=EFFECTS.filter(e=>e.category==='weather');
for(const effect of effects)test(`${effect.id}: every effect HYA frame equals original weather source`,()=>{
  const compiled=compileEffect(effect,{}),doc=parseAnimation(compiled.binary),spec=weatherSpec(effect.id,{}),{width,height,box,fps,frameCount}=spec;
  validateEmbeddedResources(doc);assert.ok(compiled.binary.byteLength<32*1024*1024);assert.equal(restoreEditable(compiled.binary)?.effect.id,effect.id);assert.equal(doc.endBehavior,effect.loop?'loop':'hold');
  const atlas=new Map(doc.resources.map(r=>{if(r.type!=='image')throw Error();return [r.id,decodePng(r.uri)];})),instance=createFx(WEATHER_SOURCES[effect.id]),frame=createFrame(width,height,box.x0,box.y0);
  assert.equal(doc.nodes.flatMap(n=>n.components??[]).reduce((n,c)=>n+(c.type==='sprite2d'?c.uvRectTrack!.times.length:0),0),frameCount);
  for(let i=0;i<frameCount;i++){
    if(i)instance.update(1/fps);instance.draw(clearFrame(frame));const reference=new Uint8ClampedArray(width*height*4);composite(frame,reference,null);const [sx,sy]=[0,0],expected=new Uint8Array(reference.length),actual=new Uint8Array(reference.length),t=Math.min(doc.duration,i/fps);
    const visible=doc.nodes.filter(n=>{const track=doc.tracks.find(tr=>tr.node===n.id&&tr.property==='opacity');if(!track)return true;let k=0;while(k<track.times.length-1&&track.times[k+1]<=t)k++;return track.values[k]===1;});assert.equal(visible.length,1,`page overlap/gap at frame ${i}`);
    const sprite=visible[0].components![0] as AnimationSprite2DComponent,png=atlas.get(sprite.resource)!,tr=sprite.uvRectTrack!;let k=0;while(k<tr.times.length-1&&tr.times[k+1]<=t)k++;const x=Math.round(tr.values[k*4]*png.width),y=Math.round(tr.values[k*4+1]*png.height);
    for(let py=0;py<height;py++){actual.set(png.pixels.subarray(((y+py)*png.width+x)*4,((y+py)*png.width+x+width)*4),py*width*4);const ry=py-sy;if(ry<0||ry>=height)continue;const start=Math.max(0,sx),end=Math.min(width,width+sx);expected.set(reference.subarray((ry*width+start-sx)*4,(ry*width+end-sx)*4),(py*width+start)*4);}
    assert.deepEqual(actual,expected,`frame ${i}`);
  }
  const meta=doc.extensions[AUTHORING] as {license:string;source:{frames:number;loop:boolean}};assert.equal(meta.source.frames,frameCount);assert.equal(meta.source.loop,effect.loop);assert.ok(meta.license.includes('Hugo Duprez'));
});

test('All twelve weather effects preserve original durations, options and bilingual search',()=>{
  assert.equal(effects.length,12);assert.equal(searchEffects('','weather').length,12);
  for(const [q,id]of [['雷雨','weather/storm'],['北极光','weather/aurora'],['飘花','weather/cherry-blossoms'],['秋叶','weather/falling-leaves'],['shootng stars','weather/shooting-stars']])assert.equal(searchEffects(q,'weather')[0].id,id);
  for(const e of effects){const mod=WEATHER_SOURCES[e.id],p=defaults(e);assert.equal(e.duration,mod.meta.duration);assert.equal(e.loop,true);for(const [key,value]of Object.entries(mod.meta.options)){if(Array.isArray(value))assert.deepEqual(value,value.map((_,i)=>p[key+i]));else assert.equal(p[key],value);}}
});
for(const effect of effects)test(`${effect.id}: numeric boundaries stay within the long-loop resource budgets`,()=>{
  for(const boundary of ['min','max'] as const){const p=defaults(effect);for(const control of effect.parameters)if(control.type==='number')p[control.key]=control[boundary]!;const c=compileEffect(effect,normalizeParameters(effect,p));validateEmbeddedResources(c.document);assert.ok(c.binary.byteLength<32*1024*1024);assert.ok(c.document.resources.reduce((n,r)=>n+(r.type==='image'?r.width*r.height:0),0)<=32*1024*1024);assert.ok(restoreEditable(c.binary));}
});
test('Lossless PNG row filters preserve RGBA, including partial alpha and non-power-of-two dimensions',()=>{
  const w=193,h=75,pixels=Uint8Array.from({length:w*h*4},(_,i)=>{const c=i%4,x=(i/4|0)%w,y=(i/4/w|0);return c===3?(x+y)%256:c===0?x:c===1?y:x+y;});
  const plain=encodePng(w,h,pixels),filtered=encodePng(w,h,pixels,true);assert.deepEqual(decodePng(pngUri(filtered)).pixels,pixels);assert.ok(filtered.length<plain.length*.5);
});
test('Embedded texture budget accepts 32 Mi pixels and rejects over-budget or external resources',()=>{
  const uri=pngUri(encodePng(4096,4096,new Uint8Array(4096*4096*4))),image={id:'a',type:'image' as const,uri,width:4096,height:4096,mimeType:'image/png'};
  validateEmbeddedResources({resources:[image,{...image,id:'b'}]});assert.throws(()=>validateEmbeddedResources({resources:[image,{...image,id:'b'},{...image,id:'c'}]}),/预算/);assert.throws(()=>validateEmbeddedResources({resources:[{...image,uri:'https://example.com/a.png'}]}),/自包含/);
});
test('A fresh process compiling weather in reverse order preserves packaged bytes',()=>{
  execFileSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',`import fs from 'node:fs';import assert from 'node:assert/strict';import {EFFECTS} from './src/catalog.ts';import {compileEffect} from './src/compiler/index.ts';for(const e of EFFECTS.filter(e=>e.category==='weather').reverse())assert.deepEqual(Buffer.from(compileEffect(e).binary),fs.readFileSync('assets/'+e.id+'.hya'),e.id);`],{stdio:'pipe'});
});
test('All 51 non-weather HYA retain their previous exact bytes',async()=>{
  const baseline=JSON.parse(await readFile('test/fixtures/pre-weather-sha256.json','utf8'));assert.equal(Object.keys(baseline).length,51);for(const e of EFFECTS.filter(e=>e.category!=='weather'))assert.equal(createHash('sha256').update(new Uint8Array(compileEffect(e).binary)).digest('hex'),baseline[e.id],e.id);
});
