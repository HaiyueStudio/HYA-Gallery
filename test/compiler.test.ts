import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {isAnimationBinary} from '@haiyue/animation-spec';
import {parseHya as parseAnimation,encodeHya as encodeAnimationBinary} from '../src/hya-format.ts';
import {EFFECTS,CATEGORIES,defaults,normalizeParameters,searchEffects} from '../src/catalog.ts';
import {compileEffect,presetOf,restoreEditable,AUTHORING} from '../src/compiler/index.ts';
import {buildRecipe} from '../src/compiler/recipes.ts';
import {validateActor} from '../src/compiler/actor.ts';
import {thumbnailSvg} from '../src/compiler/thumbnail.ts';
import {bundle} from '../src/export.ts';
const visuals=(doc:unknown)=>JSON.stringify(doc, (key,value)=>key==='extensions'?undefined:value);
for(const effect of EFFECTS.filter(e=>!e.sourceMatched)){
  test(`${effect.id}: valid binary, self-contained resources, complete playback metadata`,()=>{
    const c=compileEffect(effect),parsed=parseAnimation(c.binary);
    assert.ok(isAnimationBinary(c.binary));assert.equal(new TextDecoder().decode(new Uint8Array(c.binary,0,4)),'HYA1');
    assert.equal(parsed.canvas.width,320);assert.equal(parsed.canvas.height,180);assert.equal(parsed.duration,effect.duration);assert.equal(parsed.endBehavior,effect.loop?'loop':'hold');
    assert.equal(parsed.resources.length,0);assert.ok(parsed.nodes.length>20);assert.equal(new Set(parsed.nodes.map(n=>n.id)).size,parsed.nodes.length);
    for(const node of parsed.nodes)for(const c of node.components??[])assert.ok(['shape2d','org.haiyue.vector-shape@1'].includes(c.type));
    assert.deepEqual((parsed.extensions[AUTHORING] as {parameters:unknown}).parameters,defaults(effect));
  });
  test(`${effect.id}: independently regenerated output is deterministic`,()=>{
    const a=encodeAnimationBinary(buildRecipe(effect,defaults(effect)).finish()),b=encodeAnimationBinary(buildRecipe(effect,defaults(effect)).finish());assert.deepEqual(new Uint8Array(a),new Uint8Array(b));
  });
  test(`${effect.id}: every exposed parameter changes visual data`,()=>{
    const base=defaults(effect),original=visuals(buildRecipe(effect,base).finish());
    for(const parameter of effect.parameters){const changed={...base};changed[parameter.key]=parameter.type==='boolean'?!parameter.default:parameter.type==='color'?'#33dd99':parameter.type==='text'?'CRIT!':Number(parameter.default)+(parameter.step??1);assert.notEqual(visuals(buildRecipe(effect,normalizeParameters(effect,changed)).finish()),original,parameter.key);}
  });
  if(effect.loop)test(`${effect.id}: loop track endpoints agree`,()=>{
    const parsed=parseAnimation(compileEffect(effect).binary);
    for(const tr of parsed.tracks){const width=tr.property==='position'||tr.property==='scale'?2:1;for(let i=0;i<width;i++)assert.ok(Math.abs(tr.values[i]-tr.values[tr.values.length-width+i])<1e-4,`${tr.node}.${tr.property}`);}
  });
  if(effect.batch===2)test(`${effect.id}: parameter boundaries stay valid and within resource budget`,()=>{
    for(const bound of ['min','max'] as const){const parameters=defaults(effect);for(const p of effect.parameters)if(p.type==='number')parameters[p.key]=p[bound]!;const compiled=compileEffect(effect,parameters),parsed=parseAnimation(compiled.binary);assert.equal(parsed.resources.length,0);assert.ok(compiled.binary.byteLength<1024*1024);assert.ok(parsed.nodes.length<4096);for(const track of parsed.tracks)assert.ok([...track.times,...track.values].every(Number.isFinite));}
  });
}
test('Chinese aliases, English transpositions, token intersection and loop/category filters',()=>{
  assert.equal(searchEffects('冰霜').length,10);assert.equal(searchEffects('sowrd').length,0);assert.equal(searchEffects('fire throw')[0].id,'moves/fireball-throw');assert.equal(searchEffects('buterfly')[0].id,'critters/butterfly');assert.equal(searchEffects('治愈')[0].id,'holy/heal');assert.equal(searchEffects('完全不存在').length,0);assert.equal(searchEffects('','all','loop').length,EFFECTS.filter(e=>e.loop).length);assert.equal(searchEffects('','ice').length,10);
});

test('Native catalog retains planned categories without presenting pending effects as complete',()=>{
  assert.equal(EFFECTS.length,85);assert.equal(CATEGORIES.length,22);assert.equal(new Set(EFFECTS.map(e=>e.id)).size,EFFECTS.length);assert.equal(EFFECTS.filter(e=>e.batch===2).length,11);
  for(const c of CATEGORIES){const found=searchEffects('',c.id);assert.equal(found.length,c.id==='melee'?0:c.id==='ice'?10:c.id==='lightning'?11:c.id==='actors'?2:['weather','fire','shadow','explosions'].includes(c.id)?12:1);if(found.length){assert.equal(found[0].category,c.id);assert.equal(searchEffects(found[0].id)[0].id,found[0].id);}}
});

test('Missing recipes fail explicitly instead of exporting an empty animation',()=>{
  assert.throws(()=>buildRecipe({...EFFECTS.find(e=>e.category==='ui')!,id:'unknown/missing'},defaults(EFFECTS.find(e=>e.category==='ui')!)),/尚未实现/);
});
test('Fireball hit-stop holds every visual track, including light and opacity',()=>{
  const parsed=parseAnimation(compileEffect(EFFECTS.find(e=>e.category==='moves')!).binary);
  for(const track of parsed.tracks){
    const width=track.property==='position'||track.property==='scale'?2:1;
    const valuesAt=(time:number)=>{let i=0;while(i<track.times.length-1&&track.times[i+1]<=time)i++;const j=Math.min(i+1,track.times.length-1),u=track.interpolation==='step'?0:Math.max(0,Math.min(1,(time-track.times[i])/(track.times[j]-track.times[i]||1)));return Array.from({length:width},(_,k)=>track.values[i*width+k]+(track.values[j*width+k]-track.values[i*width+k])*u);};
    assert.deepEqual(valuesAt(1.50),valuesAt(1.58),`${track.node}.${track.property}`);
  }
});
test('Static actor input remains bounded and is only accepted by supported silhouette effects',()=>{
  const actor=validateActor({width:8,height:12,runs:[{x:2,y:0,w:4,h:12,color:'#88aacc'}]});
  assert.equal(actor.runs.length,1);assert.throws(()=>compileEffect(EFFECTS[0],{},actor),/不支持/);assert.throws(()=>validateActor({width:1000,height:2,runs:[]}));assert.throws(()=>validateActor({width:3,height:3,runs:[{x:2,y:0,w:3,h:1,color:'#ffffff'}]}));
});
test('Reject invalid parameters and unsupported required extensions before rendering',()=>{
  const e=EFFECTS.find(e=>e.category==='ui')!;assert.throws(()=>normalizeParameters(e,{text:'你好'}));assert.throws(()=>normalizeParameters(e,{seed:Infinity}));assert.throws(()=>normalizeParameters(e,{seed:''}));assert.throws(()=>normalizeParameters(e,{seed:'  '}));assert.throws(()=>normalizeParameters(e,{color:'red'}));
  const doc=structuredClone(compileEffect(e).document);doc.extensionsUsed=[...(doc.extensionsUsed??[]),'org.example.unknown@1'];doc.extensionsRequired=['org.example.unknown@1'];assert.throws(()=>parseAnimation(doc),/not registered/);
});
test('Transparent actor data is rejected instead of replacing a valid silhouette',()=>{
  assert.throws(()=>validateActor({width:24,height:36,runs:[]}),/可见像素/);
});

test('Compiled metadata regenerates exactly the exported resource',()=>{
  for(const effect of EFFECTS){const c=compileEffect(effect,{seed:42});const parsed=parseAnimation(c.binary);const p=parsed.extensions[AUTHORING] as {parameters:Record<string,unknown>};assert.deepEqual(new Uint8Array(c.binary),new Uint8Array(compileEffect(effect,p.parameters).binary));assert.equal(restoreEditable(c.binary)?.effect.id,effect.id);}
  const edited=structuredClone(compileEffect(EFFECTS[0]).document);edited.name='Externally edited';assert.equal(restoreEditable(encodeAnimationBinary(edited)),null);
});

test('Recipe versions retain first-batch compatibility and reject stale editable metadata',()=>{
  for(const effect of EFFECTS){const compiled=compileEffect(effect),meta=compiled.document.extensions![AUTHORING] as {recipeVersion:number};assert.equal(meta.recipeVersion,['shadow','explosions'].includes(effect.category)?12:effect.category==='lightning'?11:effect.category==='fire'?9:effect.category==='weather'?8:['ice','actors'].includes(effect.category)?10:effect.id==='fire/flamethrower'?5:effect.sourceMatched?(effect.category==='fire'?4:3):effect.batch===2?2:1);assert.ok(restoreEditable(compiled.binary));}
  const doc=structuredClone(compileEffect(EFFECTS.find(e=>e.batch===2)!).document);(doc.extensions![AUTHORING] as {recipeVersion:number}).recipeVersion=1;assert.equal(restoreEditable(encodeAnimationBinary(doc)),null);
});
test('ZIP contains real binaries and re-editable presets with UTF-8 names',()=>{
  const compiled=EFFECTS.map(e=>compileEffect(e)),bytes=bundle(compiled),view=new DataView(bytes.buffer);let offset=0,count=0;
  while(view.getUint32(offset,true)===0x04034b50){const size=view.getUint32(offset+18,true),nameLength=view.getUint16(offset+26,true),extra=view.getUint16(offset+28,true),name=new TextDecoder().decode(bytes.subarray(offset+30,offset+30+nameLength)),start=offset+30+nameLength+extra;assert.equal(view.getUint16(offset+8,true),0);if(name.endsWith('.hya'))assert.ok(isAnimationBinary(bytes.slice(start,start+size).buffer));offset=start+size;count++;}
  assert.equal(count,EFFECTS.length*2+4);assert.equal(view.getUint32(offset,true),0x02014b50);assert.equal(view.getUint32(bytes.length-22,true),0x06054b50);
});
test('Thumbnails are generated from HYA geometry and remain resource-free',()=>{
  for(const effect of EFFECTS){const c=compileEffect(effect),svg=thumbnailSvg(c.document,effect.posterTime);assert.ok(svg.startsWith('<svg'));assert.ok(svg.includes('<rect')||svg.includes('<path')||svg.includes('<image'));assert.ok(!svg.includes('<script'));assert.ok(!/(?:href|src)=["'](?:https?:|\/\/)/i.test(svg));}
});
test('Checked-in binary assets match fresh default compilation',async()=>{
  for(const effect of EFFECTS){const bytes=await readFile(`assets/${effect.id}.hya`);assert.deepEqual(new Uint8Array(bytes),new Uint8Array(compileEffect(effect).binary));}
});
