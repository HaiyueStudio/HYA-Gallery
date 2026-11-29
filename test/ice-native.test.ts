import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import type {AnimationProceduralRasterComponent} from '@haiyue/animation-spec';
import {EFFECTS,normalizeParameters} from '../src/catalog.ts';
import {compileEffect,AUTHORING,restoreEditable} from '../src/compiler/index.ts';
import {fitIceActor,withIceActor} from '../src/compiler/ice-input.ts';
import {validateActor} from '../src/compiler/actor.ts';
import {instantiateNativeRaster,fixedTime} from '../scripts/native-weather-node.mjs';
import {iceReference} from '../scripts/native-ice-reference.mjs';
import {actorReference} from '../scripts/native-actor-reference.mjs';
const effects=EFFECTS.filter(e=>e.category==='ice'),actors=EFFECTS.filter(e=>e.category==='actors'),sha=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
test('Ten pure ice spells and two independent subjects contain algorithms with no stored frames',()=>{
 assert.equal(effects.length,10);assert.equal(actors.length,2);for(const effect of [...effects,...actors]){const c=compileEffect(effect),doc=c.document,meta=doc.extensions![AUTHORING] as {recipeVersion:number;source:{mode:string;detachedActors?:boolean;skillIncluded?:boolean;license:string}};assert.equal(doc.resources.length,0);assert.equal(doc.nodes.length,1);assert.equal(doc.tracks.length,0);assert.equal(doc.nodes[0].components![0].type,'org.haiyue.procedural-raster@1');assert.equal(meta.recipeVersion,10);if(effect.category==='ice'){assert.equal(meta.source.mode,'effect');assert.equal(meta.source.detachedActors,true);assert.ok(!effect.parameters.some(p=>['actor','performance'].includes(p.key)));}else assert.equal(meta.source.skillIncluded,false);assert.match(meta.source.license,/Apache License/);assert.ok(c.binary.byteLength<128*1024);assert.equal(restoreEditable(c.binary)?.key,c.key);}
});
for(const effect of effects)for(const mode of ['default','edited','min','max'] as const)test(`${effect.id} ${mode}: native polygons, RNG, contact physics and seeks match upstream`,async()=>{
 const input:Record<string,unknown>=mode==='edited'?{seed:73,light:.65,palette4:'#ff66bb'}:{};if(mode==='min'||mode==='max')for(const p of effect.parameters)if(p.type==='number')input[p.key]=p[mode];
 const c=compileEffect(effect,input),component=c.document.nodes[0].components![0] as AnimationProceduralRasterComponent,raster=await instantiateNativeRaster(component),count=Math.round(effect.duration*30),indices=[0,1,Math.floor(effect.posterTime*30),count-1,Math.floor(count*.5),0];
 for(const index of indices){const s=iceReference(effect.id,c.parameters);for(let i=0;i<index;i++)s.fx.update(1/30);assert.equal(sha(raster.render(fixedTime(index))),sha(s.render()),`${mode} frame ${index}`);}assert.deepEqual(normalizeParameters(effect,input),c.parameters);
});
const custom=validateActor({width:22,height:32,runs:[{x:7,y:0,w:8,h:7,color:'#ffddaa'},{x:3,y:8,w:16,h:10,color:'#aabbff'},{x:3,y:18,w:5,h:14,color:'#448899'},{x:14,y:18,w:5,h:14,color:'#448899'}]});
for(const effect of effects)test(`${effect.id}: arbitrary absolute times and event boundaries preserve upstream substeps`,async()=>{
 const c=compileEffect(effect),r=await instantiateNativeRaster(c.document.nodes[0].components![0]);for(const time of [2.5201,2.5199,.6801,.6799,.4201,.4199,.137,0].filter(t=>t<effect.duration-1/30)){const source=iceReference(effect.id,c.parameters);if(time)source.fx.update(time);assert.equal(sha(r.render(time)),sha(source.render()),`absolute seek ${time}`);}
});
test('Freeze accepts static custom silhouettes, preserves holes and restores a self-contained editable HYA',async()=>{
 const effect=effects.find(e=>e.id==='ice/freeze')!,c=compileEffect(effect,{seed:73},custom),base=compileEffect(effect),component=c.document.nodes[0].components![0] as AnimationProceduralRasterComponent,raster=await instantiateNativeRaster(component);assert.notEqual(component.module,(base.document.nodes[0].components![0] as AnimationProceduralRasterComponent).module);assert.deepEqual(restoreEditable(c.binary)?.actorImage,custom);const a=fitIceActor(custom);assert.ok(a.w<=24&&a.h<=38);assert.equal(a.pixels[(a.h-1)*a.w+Math.floor(a.w/2)],0);
 for(const index of [0,5,14,38,75,82,110,0]){const s=iceReference(effect.id,c.parameters,custom);for(let i=0;i<index;i++)s.fx.update(1/30);assert.equal(sha(raster.render(fixedTime(index))),sha(s.render()),`custom frame ${index}`);}
 assert.throws(()=>withIceActor('AGFzbQEAAAA=',custom),/缺少/);
 const end=raster.render(4);assert.ok(end.every(v=>v===0),'Pure freeze must not leave a character in the exported resource');
});
for(const effect of actors)for(const edited of [false,true])test(`${effect.id}: independent original artwork, idle and tint match`,async()=>{
 const c=compileEffect(effect,edited?{idle:2,tint:'#aabbff',tintMix:.65}:{}),r=await instantiateNativeRaster(c.document.nodes[0].components![0]);for(const index of [0,15,30,59,0]){const s=actorReference(effect.id,c.parameters);for(let i=0;i<index;i++)s.fx.update(1/30);assert.equal(sha(r.render(fixedTime(index))),sha(s.render()));}
});
test('Ice and companion manifests fingerprint every authored algorithm, static input and shared dependency',async()=>{
 for(const dir of ['ice','actors']){const manifest=JSON.parse(await readFile(`native/${dir}/manifest.json`,'utf8'));for(const [file,hash]of Object.entries(manifest.sources))assert.equal(sha(await readFile(`native/${dir}/`+file)),hash,file);for(const effect of dir==='ice'?effects:actors){const p=compileEffect(effect).document.nodes[0].components![0] as AnimationProceduralRasterComponent;assert.equal(sha(Buffer.from(p.module,'base64')),manifest.programs[effect.id]);}}
});

test('Custom companion HYA uses the same fitted static input as the independent freeze silhouette',async()=>{const effect=actors.find(e=>e.id==='actors/ice-caster')!,c=compileEffect(effect,{idle:1,tintMix:.5,tint:'#ffaacc'},custom),r=await instantiateNativeRaster(c.document.nodes[0].components![0]);assert.deepEqual(restoreEditable(c.binary)?.actorImage,custom);for(const index of [0,15,30,59]){const s=actorReference(effect.id,c.parameters,custom);for(let i=0;i<index;i++)s.fx.update(1/30);assert.equal(sha(r.render(fixedTime(index))),sha(s.render()));}});
