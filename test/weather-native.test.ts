import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import type {AnimationProceduralRasterComponent} from '@haiyue/animation-spec';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect,AUTHORING,restoreEditable} from '../src/compiler/index.ts';
import {parseHya} from '../src/hya-format.ts';
import {weatherSpec} from '../src/compiler/weather-source.js';
import {createFrame,clearFrame,createFx,composite} from '../vendor/pixelfx/src/core/fx.js';
import {instantiateNativeRaster} from '../scripts/native-weather-node.mjs';
const weather=EFFECTS.filter(e=>e.category==='weather');
const sha=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
test('All twelve weather effects use the standard native program component',()=>{
  assert.equal(weather.length,12);
  for(const effect of weather){const c=compileEffect(effect),parsed=parseHya(c.binary),meta=parsed.extensions[AUTHORING] as {representation:string;fidelity:string;recipeVersion:number;source:{license:string}};
    assert.equal(parsed.nodes.length,1);assert.equal(parsed.tracks.length,0);assert.equal(parsed.resources.length,0);assert.equal(parsed.nodes[0].components![0].type,'org.haiyue.procedural-raster@1');
    assert.equal(meta.representation,'native-procedural');assert.equal(meta.fidelity,'upstream-native');assert.equal(meta.recipeVersion,8);assert.match(meta.source.license,/Apache License/);assert.match(meta.source.license,/AssemblyScript runtime/);assert.ok(c.binary.byteLength<64*1024);assert.equal(restoreEditable(c.binary)?.effect.id,effect.id);
    const component=parsed.nodes[0].components![0] as AnimationProceduralRasterComponent;assert.equal(component.abi,'wasm32-rgba-v1');assert.ok(!Buffer.from(component.module,'base64').includes(Buffer.from([137,80,78,71,13,10,26,10])));
  }
});
for(const effect of weather)for(const variant of ['default','edited'] as const)test(`${effect.id} ${variant}: native algorithm matches original at seeks, arbitrary times and boundaries`,async()=>{
  const parameters=variant==='default'?{}:{seed:73,light:.65,palette4:'#ff66bb',...(effect.id==='weather/rain'?{density:1.3}:{})},compiled=compileEffect(effect,parameters),component=compiled.document.nodes[0].components![0] as AnimationProceduralRasterComponent,raster=await instantiateNativeRaster(component);
  const spec=weatherSpec(effect.id,compiled.parameters),frame=createFrame(spec.width,spec.height,spec.box.x0,spec.box.y0),reference=new Uint8ClampedArray(spec.width*spec.height*4);
  const times=[0,effect.posterTime,1/30,effect.duration-1/30,1.234567,.137,effect.posterTime,0,...(effect.id==='weather/storm'?[2.633333333,3,3.3,3.433333333,6.466666667,8.666666667]:[]),...(effect.id==='weather/shooting-stars'?[5.2,9.8]:[])];
  for(const time of times){const fx=createFx(spec.mod,spec.options);fx.update(time);fx.draw(clearFrame(frame));composite(frame,reference,null);assert.equal(sha(raster.render(time)),sha(reference),`time=${time}`);}
  assert.ok(raster.memoryBytes()<=16*1024*1024);
});
for(const light of [0,2])test(`native weather retains original light=${light} behavior`,async()=>{
  for(const effect of weather){const c=compileEffect(effect,{light}),raster=await instantiateNativeRaster(c.document.nodes[0].components![0]),s=weatherSpec(effect.id,c.parameters),f=createFrame(s.width,s.height,s.box.x0,s.box.y0),ref=new Uint8ClampedArray(s.width*s.height*4),fx=createFx(s.mod,s.options);fx.update(effect.posterTime);fx.draw(f);composite(f,ref,null);assert.equal(sha(raster.render(effect.posterTime)),sha(ref),effect.id);}
});
test('Compiled program and authoring-source fingerprints are reproducible and current',async()=>{
  const manifest=JSON.parse(await readFile('native/weather/manifest.json','utf8'));
  for(const [file,hash]of Object.entries(manifest.sources))assert.equal(sha(await readFile('native/weather/'+file)),hash,file);
  for(const effect of weather){const component=compileEffect(effect).document.nodes[0].components![0] as AnimationProceduralRasterComponent;assert.equal(sha(Buffer.from(component.module,'base64')),manifest.programs[effect.id]);}
});
