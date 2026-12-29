import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {EFFECTS,PENDING_EFFECTS} from '../src/catalog.ts';
import {compileEffect,AUTHORING} from '../src/compiler/index.ts';
import {assertNativeAnimation} from '../src/native-policy.ts';
import {parseHya,encodeHya} from '../src/hya-format.ts';
import {bundle} from '../src/export.ts';

function withdrawnAtlas():ArrayBuffer {const doc=structuredClone(compileEffect(EFFECTS[0]).document);doc.resources=[{id:'static',type:'image',uri:'data:image/png;base64,AAAA',width:2,height:1}];doc.nodes=[{id:'atlas',components:[{type:'sprite2d',resource:'static',size:[2,1],uvRectTrack:{times:[0,doc.duration],values:[0,0,.5,1,.5,0,.5,1],valueSize:4,interpolation:'step'}}]}];doc.tracks=[];(doc.extensions![AUTHORING] as {representation:string}).representation='embedded-atlas';return encodeHya(doc);}

test('All former atlas effects are migrated and the unimplemented guard remains enforced',()=>{
  assert.equal(PENDING_EFFECTS.length,0);
  assert.throws(()=>compileEffect({...EFFECTS[0],nativeBackend:undefined}),/尚未完成原生迁移/);
});

test('Production binaries contain native geometry and tracks, with no raster resources',async()=>{
  const catalog=JSON.parse(await readFile('assets/catalog.json','utf8'));
  assert.deepEqual(catalog.effects.map((e:{id:string})=>e.id),EFFECTS.map(e=>e.id));
  for(const effect of EFFECTS){
    const c=compileEffect(effect),doc=parseHya(c.binary);
    assertNativeAnimation(doc);assert.equal(doc.resources.length,0);
    assert.ok(['native','native-procedural'].includes((doc.extensions[AUTHORING] as {representation:string}).representation));
    for(const node of doc.nodes)for(const component of node.components??[])assert.notEqual(component.type,'sprite2d');
    assert.ok(c.binary.byteLength<1024*1024,effect.id);
  }
});

test('Current-container atlas HYA is refused, even if it is a valid HYA file',async()=>{
  const doc=parseHya(withdrawnAtlas());
  assert.throws(()=>assertNativeAnimation(doc),/图集版已停止交付/);
  // Removing authoring metadata must not bypass the structural UV animation check.
  const anonymous=structuredClone(doc);anonymous.extensions={};assert.throws(()=>assertNativeAnimation(anonymous),/spritesheet/);
});

test('Static image inputs remain permitted; multi-frame sprite UV tracks do not',()=>{
  const doc=structuredClone(compileEffect(EFFECTS[0]).document);
  doc.nodes[0].components=[{type:'sprite2d',resource:'static-art',size:[24,36]}];
  assert.doesNotThrow(()=>assertNativeAnimation(doc));
  doc.nodes[0].components=[{type:'sprite2d',resource:'frames',size:[24,36],uvRectTrack:{times:[0,1],values:[0,0,.5,1,.5,0,.5,1],interpolation:'step'}}];
  assert.throws(()=>assertNativeAnimation(doc),/spritesheet/);
});

test('ZIP export rejects a withdrawn document instead of silently including it',async()=>{
  const binary=withdrawnAtlas();
  assert.throws(()=>bundle([{...compileEffect(EFFECTS[0]),document:parseHya(binary),binary}]),/图集版/);
});

test('Native archive contains 1002 HYA resources, editable presets and explicit migration notice',()=>{
  const bytes=bundle(EFFECTS.map(e=>compileEffect(e))),v=new DataView(bytes.buffer);let offset=0,count=0,hya=0;
  while(v.getUint32(offset,true)===0x04034b50){
    const size=v.getUint32(offset+18,true),n=v.getUint16(offset+26,true),extra=v.getUint16(offset+28,true),name=new TextDecoder().decode(bytes.subarray(offset+30,offset+30+n)),start=offset+30+n+extra,data=bytes.slice(start,start+size);
    if(name.endsWith('.hya')){assertNativeAnimation(parseHya(data.buffer));hya++;}
    if(name==='README.txt')assert.match(new TextDecoder().decode(data),/All 46 former atlas effects have native replacements/);
    assert.ok(!PENDING_EFFECTS.some(e=>name===e.id+'.hya'));
    offset=start+size;count++;
  }
  assert.equal(hya,EFFECTS.length);assert.equal(count,EFFECTS.length*2+4);
});
