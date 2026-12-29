import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EFFECTS,searchEffects} from '../src/catalog.ts';
import {originals,scores} from '../src/vfx/catalog.ts';
import {brushes} from '../src/vfx/compose.ts';
import {compileEffect,restoreEditable} from '../src/compiler/index.ts';
import {parseHya} from '../src/hya-format.ts';

test('1,000 effects exclude both subjects, with distinct vector choreographies',()=>{
  assert.equal(EFFECTS.filter(e=>e.category!=='actors').length,1000);
  assert.equal(originals.length,756);
  assert.equal(new Set(EFFECTS.map(e=>e.name)).size,EFFECTS.length);
  assert.equal(new Set(EFFECTS.map(e=>e.english)).size,EFFECTS.length);
  assert.equal(searchEffects('全息投影','machines')[0].id,'machines/hologram');
  assert.equal(originals.filter(e=>e.loop).length,42);
  const signatures=new Map<string,string>();
  for(const [id,cues]of scores){
    assert.ok(cues.length>=2,id);
    for(const cue of cues){
      assert.equal(typeof brushes[cue.brush],'function',id);
      assert.ok(cue.scale>0&&Math.abs(cue.delay)<.2,id);
    }
    // Excludes recolours, seed changes, layer permutations and timing tweaks.
    const key=cues.map(c=>c.brush).sort().join('+');
    assert.ok(!signatures.has(key),id+' shares '+key+' with '+signatures.get(key));
    signatures.set(key,id);
  }
  assert.equal(signatures.size,originals.length);
  assert.equal(searchEffects('矢量').length,originals.length);
  assert.equal(searchEffects('矢量','all','loop').length,42);
  for(const q of ['武器 劈砍','拖尾','落雷'])assert.ok(searchEffects(q).length>0,q);
  assert.equal(searchEffects('月下燕返')[0].id,'swordplay/swallow-return');
});

test('Upper and lower parameter bounds round-trip in each new category',()=>{
  for(const id of new Set(originals.map(e=>e.category))){
    const e=originals.find(e=>e.category===id)!;
    for(const bound of ['min','max'] as const){
      const input=Object.fromEntries(e.parameters.filter(p=>p.type==='number').map(p=>[p.key,p[bound]!]));
      const c=compileEffect(e,input),a=parseHya(c.binary);
      assert.equal(a.frameRate,60);assert.equal(a.resources.length,0);
      assert.ok(c.binary.byteLength<128*1024,e.id);
      assert.ok(a.tracks.length>0&&a.tracks.every(t=>[...t.times,...t.values].every(Number.isFinite)));
      assert.deepEqual(restoreEditable(c.binary)?.parameters,c.parameters);
    }
  }
});
