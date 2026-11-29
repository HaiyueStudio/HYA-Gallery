import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect,restoreEditable,AUTHORING} from '../src/compiler/index.ts';
import {meleeSpec,MELEE_SOURCES} from '../src/compiler/melee-source.js';
import {validateEmbeddedResources} from '../src/self-contained.ts';
// Independent reference path calls unmodified upstream APIs, without the production renderer.
// @ts-expect-error Upstream JavaScript intentionally remains unmodified.
import {createFrame,clearFrame,createFx,composite} from '../vendor/pixelfx/src/core/fx.js';
// @ts-expect-error Upstream JavaScript intentionally remains unmodified.
import {createAct} from '../vendor/pixelfx/src/core/act.js';
export function decodePng(uri:string):{width:number;height:number;pixels:Uint8Array}{
  const bytes=Buffer.from(uri.split(',')[1],'base64'),width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20),parts:Buffer[]=[];
  for(let at=8;at<bytes.length;){const length=bytes.readUInt32BE(at);if(bytes.toString('ascii',at+4,at+8)==='IDAT')parts.push(bytes.subarray(at+8,at+8+length));at+=length+12;}
  const raw=inflateSync(Buffer.concat(parts)),pixels=new Uint8Array(width*height*4);for(let y=0;y<height;y++){assert.equal(raw[y*(width*4+1)],0);pixels.set(raw.subarray(y*(width*4+1)+1,(y+1)*(width*4+1)),y*width*4);}return {width,height,pixels};
}
for(const effect of EFFECTS.filter(e=>e.category==='melee'))for(const performance of [true,false])test(`${effect.id}: ${performance?'complete act':'pure FX'} every exported frame equals original source`,()=>{
  const compiled=compileEffect(effect,{performance}),doc=compiled.document,spec=meleeSpec(effect.id,{performance}),{width,height,fps,box,frameCount}=spec;
  validateEmbeddedResources(doc);assert.ok(compiled.binary.byteLength<1024*1024);assert.equal(restoreEditable(compiled.binary)?.effect.id,effect.id);
  const resource=doc.resources![0];assert.equal(resource.type,'image');if(resource.type!=='image')return;
  const atlas=decodePng(resource.uri),sprite=doc.nodes[0].components![0];assert.equal(sprite.type,'sprite2d');if(sprite.type!=='sprite2d')return;
  assert.equal(sprite.uvRectTrack!.times.length,frameCount);assert.equal(doc.duration,(frameCount-1)/fps);
  const mod=MELEE_SOURCES[effect.id],instance=(performance?createAct:createFx)(mod),frame=createFrame(width,height,box.x0,box.y0);
  for(let i=0;i<frameCount;i++){
    if(i)instance.update(1/fps);instance.draw(clearFrame(frame));const reference=new Uint8ClampedArray(width*height*4);composite(frame,reference,null);
    const [sx,sy]=performance?instance.shake:[0,0],uv=sprite.uvRectTrack!.values,x=Math.round(uv[i*4]*atlas.width),y=Math.round(uv[i*4+1]*atlas.height);
    const expected=new Uint8Array(width*height*4),actual=new Uint8Array(expected.length);
    for(let py=0;py<height;py++)for(let px=0;px<width;px++){
      const rx=px-sx,ry=py-sy,src=(ry*width+rx)*4,dst=((y+py)*atlas.width+x+px)*4,inside=rx>=0&&ry>=0&&rx<width&&ry<height;
      for(let c=0;c<4;c++){actual[(py*width+px)*4+c]=atlas.pixels[dst+c];expected[(py*width+px)*4+c]=inside?reference[src+c]:0;}
    }
    assert.deepEqual(actual,expected,`frame ${i}`);
  }
  const metadata=doc.extensions![AUTHORING] as {license:string;source:{commit:string}};assert.ok(metadata.license.includes('MIT License'));assert.equal(metadata.source.commit,'5294518ce7c72e48b6100a744596e0acf57f2826');
});
test('Pinned source files retain upstream Git blob hashes',async()=>{
  const manifest=JSON.parse(await readFile('vendor/pixelfx/UPSTREAM.json','utf8'));
  for(const file of manifest.files){const bytes=await readFile('vendor/pixelfx/'+file.path);const normalized=Buffer.from(bytes.toString().replaceAll('\r\n','\n'));assert.equal(createHash('sha1').update(`blob ${normalized.length}\0`).update(normalized).digest('hex'),file.sha,file.path);}
});
test('Embedded-resource boundary rejects external URLs and dishonest PNG dimensions',()=>{
  const doc=structuredClone(compileEffect(EFFECTS[0]).document),r=doc.resources![0];if(r.type!=='image')throw Error();r.width=999;assert.throws(()=>validateEmbeddedResources(doc),/尺寸/);r.uri='https://example.com/a.png';assert.throws(()=>validateEmbeddedResources(doc),/自包含/);
});
test('Fresh-process reverse compilation preserves exact default bytes despite upstream pose cache',()=>{
  execFileSync(process.execPath,['--experimental-strip-types','--input-type=module','-e',`import fs from 'node:fs';import assert from 'node:assert/strict';import {EFFECTS} from './src/catalog.ts';import {compileEffect} from './src/compiler/index.ts';for(const e of EFFECTS.filter(e=>e.category==='melee').reverse())assert.deepEqual(Buffer.from(compileEffect(e).binary),fs.readFileSync('assets/'+e.id+'.hya'),e.id);`],{stdio:'pipe'});
});
