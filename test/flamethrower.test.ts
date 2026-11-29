import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {EFFECTS,defaults} from '../src/catalog.ts';
import {compileEffect,restoreEditable,AUTHORING} from '../src/compiler/index.ts';
import {renderFire,fireSpec} from '../src/compiler/fire-source.js';
import * as refined from '../src/compiler/refinements/flamethrower.js';
// @ts-expect-error Original JS kept unmodified.
import * as original from '../vendor/pixelfx/src/fx/fire/flamethrower.js';
// @ts-expect-error Original JS kept unmodified.
import {createFrame,clearFrame,createFx} from '../vendor/pixelfx/src/core/fx.js';
const effect=EFFECTS.find(e=>e.id==='fire/flamethrower')!;
test('Taper joins with a continuous position, width and slope',()=>{
  const reach=112,length=20,{start,end}=refined.tipProfile(reach,reach,length),eps=1e-4;
  assert.equal(refined.tipProfile(start,reach,length).taper,1);assert.equal(refined.tipProfile(start,reach,length).lift,0);assert.equal(refined.tipProfile(end,reach,length).taper,0);
  assert.ok(Math.abs(refined.tipProfile(start+eps,reach,length).taper-1)/eps<1e-4);assert.ok(refined.tipProfile(start+eps,reach,length).lift/eps<1e-4);
  const seam=refined.tipProfile(reach,reach,length);assert.ok(seam.taper>.4&&seam.taper<.8);assert.ok(seam.lift>2);assert.ok(end>reach);
});
test('Refinement is explicit, re-editable and reversible to original rendering',()=>{
  const improved=compileEffect(effect),source=compileEffect(effect,{tipBlend:0});const meta=improved.document.extensions![AUTHORING] as {recipeVersion:number;fidelity:string;source:{refinement:unknown}};
  assert.equal(defaults(effect).tipBlend,20);assert.equal(meta.recipeVersion,5);assert.equal(meta.fidelity,'upstream-refined');assert.ok(meta.source.refinement);assert.equal((source.document.extensions![AUTHORING] as {fidelity:string}).fidelity,'upstream-frames');
  assert.equal(restoreEditable(improved.binary)?.parameters.tipBlend,20);assert.equal(restoreEditable(source.binary)?.parameters.tipBlend,0);assert.notDeepEqual(new Uint8Array(improved.binary),new Uint8Array(source.binary));
});
test('Nozzle and upstream jet pixels retain their original motion throughout the loop',()=>{
  const before=renderFire(effect.id,{tipBlend:0}),after=renderFire(effect.id),prefix=Math.floor(before.origin[0]+Number(before.options.reach)*.25);let changedFrames=0;
  assert.equal(before.frameCount,after.frameCount);assert.equal(before.duration,after.duration);assert.deepEqual(before.origin,after.origin);
  for(let i=0;i<before.frameCount;i++){for(let y=0;y<before.height;y++)assert.deepEqual(after.frames[i].subarray(y*before.width*4,(y*before.width+prefix)*4),before.frames[i].subarray(y*before.width*4,(y*before.width+prefix)*4),`frame ${i}, row ${y}`);if(!Buffer.from(before.frames[i]).equals(Buffer.from(after.frames[i])))changedFrames++;}
  assert.equal(changedFrames,48);
});
function discontinuity(mod:unknown){
  const frame=createFrame(200,120,-38,-68),fx=createFx(mod,{tipBlend:20}),maximum:number[]=[],seam:number[]=[];
  for(let i=0;i<48;i++){if(i)fx.update(1/30);fx.draw(clearFrame(frame));const columns:number[]=[];for(let x=104;x<=124;x++){let count=0;for(let y=-10;y<=18;y++){const c=frame.color[(y+68)*200+x+38],r=c&255,g=c>>>8&255,b=c>>>16&255;if((c>>>24)>220&&r>160&&g>60&&r>=b)count++;}columns.push(count);}maximum.push(Math.max(...columns.slice(0,-1).map((n,k)=>Math.max(0,n-columns[k+1]))));seam.push(Math.max(0,columns[8]-columns[9]));}
  return {maximum:maximum.reduce((a,b)=>a+b)/48,seam:seam.reduce((a,b)=>a+b)/48};
}
test('Rasterized tip has a smaller abrupt cross-section drop than the original',()=>{
  const before=discontinuity(original),after=discontinuity(refined);assert.ok(after.seam<before.seam*.25,JSON.stringify({before,after}));assert.ok(after.maximum<before.maximum*.95,JSON.stringify({before,after}));
});
test('Refined tip repeats exactly at the cycle boundary',()=>{
  const {mod,options,width,height,box,duration}=fireSpec(effect.id),fx=createFx(mod,options),frame=createFrame(width,height,box.x0,box.y0);
  fx.draw(clearFrame(frame));const first=new Uint32Array(frame.color),light=new Uint32Array(frame.light);fx.update(duration);fx.draw(clearFrame(frame));assert.deepEqual(frame.color,first);assert.deepEqual(frame.light,light);
});
test('The other 42 effect binaries retain their previous SHA-256',async()=>{
  const baseline=JSON.parse(await readFile('test/fixtures/pre-flamethrower-sha256.json','utf8'));
  for(const e of EFFECTS.filter(e=>e.id!==effect.id&&!['ice','weather'].includes(e.category)))assert.equal(createHash('sha256').update(new Uint8Array(compileEffect(e).binary)).digest('hex'),baseline[e.id],e.id);
});
