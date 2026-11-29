import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import type {AnimationProceduralRasterComponent} from '@haiyue/animation-spec';
import {EFFECTS,defaults,normalizeParameters} from '../src/catalog.ts';
import {compileEffect,AUTHORING,restoreEditable,fidelityOf} from '../src/compiler/index.ts';
import {parseHya} from '../src/hya-format.ts';
import {instantiateNativeRaster,fixedTime} from '../scripts/native-weather-node.mjs';
import {fireReference} from '../scripts/native-fire-reference.mjs';
const effects=EFFECTS.filter(e=>e.category==='fire'),sha=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
test('All twelve fire HYA contain native programs, no frames, and restore exact editable bytes',()=>{
  assert.equal(effects.length,12);for(const effect of effects){const c=compileEffect(effect),doc=parseHya(c.binary),meta=doc.extensions[AUTHORING] as {source:{license:string};recipeVersion:number;representation:string;fidelity:string};assert.equal(doc.resources.length,0);assert.equal(doc.nodes.length,1);assert.equal(doc.tracks.length,0);assert.equal(doc.nodes[0].components![0].type,'org.haiyue.procedural-raster@1');assert.equal(meta.recipeVersion,9);assert.equal(meta.representation,'native-procedural');assert.equal(meta.fidelity,fidelityOf(effect));assert.match(meta.source.license,/AssemblyScript runtime/);assert.match(meta.source.license,/Apache License/);assert.ok(c.binary.byteLength<128*1024);assert.equal(restoreEditable(c.binary)?.effect.id,effect.id);}
});
for(const effect of effects)for(const mode of ['default','edited','min','max'] as const)test(`${effect.id} ${mode}: original simulation, compositing and native seek agree`,async()=>{
  const params:Record<string,unknown>=mode==='edited'?{seed:73,light:.65,palette4:'#ff66bb'}:{};
  if(mode==='min'||mode==='max')for(const p of effect.parameters)if(p.type==='number')params[p.key]=p[mode];
  const c=compileEffect(effect,params),component=c.document.nodes[0].components![0] as AnimationProceduralRasterComponent,raster=await instantiateNativeRaster(component),count=Math.round(c.document.duration*30),indices=[0,1,Math.floor(effect.posterTime*30),count-1,Math.floor(count*.5),0,...(effect.id==='fire/fire-ring'?[9,19,20,21,22,23,24,28,112,131]:[]),...(effect.id==='fire/meteor'?[18,19,20,21,30,90]:[]),...(effect.id==='fire/flame-pillar'?[16,17,18,58,59,60,73,74]:[])];
  for(const index of indices){const s=fireReference(effect.id,c.parameters);for(let n=0;n<index;n++)s.fx.update(1/30);assert.equal(sha(raster.render(fixedTime(index))),sha(s.render()),`${effect.id} ${mode} frame ${index}`);}
  assert.ok(raster.memoryBytes()<=16*1024*1024);
});
test('Fire ring pure mode retains source timing without actor/target and preserves its last frame',async()=>{
  const effect=effects.find(e=>e.id==='fire/fire-ring')!,c=compileEffect(effect,{performance:false}),raster=await instantiateNativeRaster(c.document.nodes[0].components![0]),count=Math.round(c.document.duration*30);assert.equal(count,118);assert.equal(c.cues.length,0);for(const index of [0,9,10,20,60,117]){const s=fireReference(effect.id,c.parameters);for(let n=0;n<index;n++)s.fx.update(1/30);assert.equal(sha(raster.render(fixedTime(index))),sha(s.render()));}
});
test('Flamethrower original and refined modes each reproduce their independent source recipe',async()=>{
  const effect=effects.find(e=>e.id==='fire/flamethrower')!;for(const tipBlend of [0,1,20,40]){const c=compileEffect(effect,{tipBlend}),raster=await instantiateNativeRaster(c.document.nodes[0].components![0]);assert.equal(fidelityOf(effect,c.parameters),tipBlend?'upstream-native-refined':'upstream-native');for(const index of [0,16,17,18,22,35,47]){const s=fireReference(effect.id,c.parameters);for(let n=0;n<index;n++)s.fx.update(1/30);assert.equal(sha(raster.render(fixedTime(index))),sha(s.render()),`tipBlend=${tipBlend}, frame=${index}`);}}
});
test('Native fire has original loop seams and no stale result on reverse seek',async()=>{
  for(const effect of effects.filter(e=>e.loop)){const c=compileEffect(effect),raster=await instantiateNativeRaster(c.document.nodes[0].components![0]);const first=sha(raster.render(0));raster.render(fixedTime(Math.round(effect.duration*30)-1));assert.equal(sha(raster.render(0)),first,effect.id);const s=fireReference(effect.id,c.parameters);assert.equal(first,sha(s.render()));}
});
test('Fire ring hit-stop cues preserve original authored event times and timing data',()=>{
  const c=compileEffect(effects.find(e=>e.id==='fire/fire-ring')!);assert.equal(c.cues[0].type,'charge');assert.equal(c.cues[1].type,'release');assert.equal(c.cues.filter(c=>c.type==='hit').length,3);assert.equal(c.cues.find(c=>c.duration)?.duration,.1);assert.ok(c.cues.every(cue=>cue.time<c.document.duration));
  assert.match((c.document.extensions![AUTHORING] as {source:{license:string}}).source.license,/Copyright \(c\) 2026 rehan-remade/);
});
test('Fire source and program fingerprints include algorithms and authored pose inputs, never baked poses',async()=>{
  const manifest=JSON.parse(await readFile('native/fire/manifest.json','utf8'));for(const [file,hash]of Object.entries(manifest.sources))assert.equal(sha(await readFile('native/fire/'+file)),hash,file);for(const effect of effects){const p=compileEffect(effect).document.nodes[0].components![0] as AnimationProceduralRasterComponent;assert.equal(sha(Buffer.from(p.module,'base64')),manifest.programs[effect.id]);}
  const rig=await readFile('native/fire/rig-pose-inputs.ts','utf8');assert.match(rig,/pose INPUTS/);assert.ok(!/Uint(?:8|32)Array|\.png|data:image|color\[/.test(rig));
});
