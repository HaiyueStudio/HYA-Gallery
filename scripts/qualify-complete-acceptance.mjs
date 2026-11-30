import assert from 'node:assert/strict';
import {readFile,writeFile,copyFile} from 'node:fs/promises';
import {isAbsolute} from 'node:path';
import {createHash} from 'node:crypto';
import {decodeHyaResourcePack} from '@haiyue/animation-spec';
import {EFFECTS,CATEGORIES,PENDING_EFFECTS} from '../src/catalog.ts';
import {COMPLETE_CATEGORIES,COMPLETE_MASK_EFFECTS} from '../src/complete-catalog.ts';
import {compileEffect} from '../src/compiler/index.ts';
import {parseHya,HYA_PARSE_OPTIONS} from '../src/hya-format.ts';
import {assertNativeAnimation} from '../src/native-policy.ts';
import './check-local-dependencies.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex'),json=async p=>JSON.parse(await readFile(p,'utf8'));
const paths={cpu:'docs/complete-native-cpu-acceptance.json',gpu:'docs/complete-native-gpu-acceptance.json',browser:'.artifacts/complete-browser/report.json',media:'.artifacts/complete-media/report.json',paths:'.artifacts/complete-paths/report.json'},runs={};
for(const [name,path]of Object.entries(paths)){
 const r=runs[name]=await json(path);assert.equal(r.status,'passed',path);assert.ok(!r.partial,path+' must cover the full suite');assert.deepEqual(r.consoleErrors??r.errors??[],[]);
 for(const[file,hash]of Object.entries(r.sourceHashes??{}))assert.equal(sha(await readFile(file)),hash,file);
 for(const[file,hash]of Object.entries(r.bundleHashes??{}))assert.equal(sha(await readFile(isAbsolute(file)?file:'dist/'+file)),hash,file);
}
assert.equal(runs.cpu.checks.length,85*4+6);assert.ok(runs.cpu.checks.every(c=>c.differentChannels===0&&c.maxChannelError===0));
assert.equal(runs.gpu.qualified,true);assert.equal(runs.gpu.checks.length,85*2+6);assert.equal(runs.gpu.checks.filter(c=>c.fullCycle).length,91);
const names=[...(await readFile('scripts/complete-browser-qa.mjs','utf8')).matchAll(/await check\('([^']+)'/g)].map(m=>m[1]);assert.equal(new Set(names).size,names.length);assert.deepEqual(runs.browser.checks.map(c=>c.name).sort(),names.sort());assert.ok(runs.browser.checks.every(c=>c.status==='passed'));assert.equal(runs.browser.effects,246);assert.equal(runs.media.checks.length,6);assert.equal(runs.paths.checks.length,5);assert.ok(runs.paths.checks.every(c=>c.hyaLoaded===246));
const tests=await readFile('.artifacts/complete-unit.log','utf8'),testCount=Number(tests.match(/tests\s+(\d+)/)?.[1]);assert.equal(testCount,571);assert.match(tests,/pass\s+571/);assert.match(tests,/fail\s+0/);assert.ok(!(await readFile('.artifacts/complete-typecheck.log','utf8')).includes('error TS'));
assert.equal(EFFECTS.length,246);assert.equal(PENDING_EFFECTS.length,0);assert.equal(CATEGORIES.length,22);assert.equal(EFFECTS.filter(e=>!e.sourceMatched).length,0);
const catalog=await json('assets/catalog.json'),packed=await readFile('assets/library.hyap'),pack=decodeHyaResourcePack(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.byteLength),HYA_PARSE_OPTIONS);assert.equal(catalog.effects.length,246);assert.equal(pack.entries.length,246);
for(const effect of EFFECTS){
 const row=catalog.effects.find(e=>e.id===effect.id),stored=await readFile('assets/'+effect.id+'.hya');assert.equal(sha(stored),row.sha256,effect.id);assert.equal(sha(new Uint8Array(compileEffect(effect).binary)),row.sha256,effect.id+' compiled');assert.equal(sha(new Uint8Array(pack.read(effect.id))),row.sha256,effect.id+' shared');assert.deepEqual(await readFile('dist/assets/'+effect.id+'.hya'),stored);
 const d=parseHya(stored.buffer.slice(stored.byteOffset,stored.byteOffset+stored.byteLength));assertNativeAnimation(d);assert.equal(d.resources.length,0);assert.equal(stored.readUInt16LE(4),3);assert.equal(d.nodes.length,1);assert.equal(d.tracks.length,0);assert.equal(d.nodes[0].components[0].type,'org.haiyue.procedural-raster@1');
}
const actor={width:22,height:32,runs:[{x:7,y:0,w:8,h:7,color:'#ffddaa'},{x:3,y:8,w:16,h:10,color:'#aabbff'},{x:3,y:18,w:5,h:14,color:'#448899'},{x:14,y:18,w:5,h:14,color:'#448899'}]};
const edits=e=>Object.fromEntries(e.parameters.map(p=>[p.key,p.key==='seed'?73:p.key==='light'?.65:p.type==='color'?'#9966bb':p.type==='boolean'?!p.default:p.type==='text'?'HYA!':p.max]));
for(const row of runs.cpu.checks){const effect=EFFECTS.find(e=>e.id===row.id),parameters=row.variant==='default'?{}:row.variant==='min'||row.variant==='max'?Object.fromEntries(effect.parameters.filter(p=>p.type==='number').map(p=>[p.key,p[row.variant]])):edits(effect);assert.equal(sha(new Uint8Array(compileEffect(effect,parameters,row.variant==='custom'?actor:undefined).binary)),row.sha256,row.id+'/'+row.variant);}
for(const row of runs.gpu.checks){const effect=EFFECTS.find(e=>e.id===row.id),custom=row.variant==='custom-silhouette';assert.equal(sha(new Uint8Array(compileEffect(effect,custom?{seed:73}:row.variant==='edited'?edits(effect):{},custom?actor:undefined).binary)),row.sha256,row.id+'/'+row.variant);}
let unchanged=0;for(const row of await json('test/fixtures/pre-complete-hya-sha256.json'))if(!COMPLETE_CATEGORIES.includes(row.id.split('/')[0])){assert.equal(catalog.effects.find(e=>e.id===row.id).sha256,row.sha256);unchanged++;}assert.equal(unchanged,161);
const upstream=await json('vendor/pixelfx/UPSTREAM.json');for(const file of upstream.files){const b=await readFile('vendor/pixelfx/'+file.path);assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),file.sha,file.path);}
assert.equal(upstream.files.filter(f=>/^src\/fx\/[^/]+\/[^_][^/]*\.js$/.test(f.path)).length,244);
const productionGraph=await json('.artifacts/complete-native/production-graph.json');assert.equal(productionGraph.status,'passed');assert.deepEqual(productionGraph.referenceImports,[]);
const visualComparisons=[];for(const category of COMPLETE_CATEGORIES){const path='docs/complete-'+category+'-comparison.png',b=await readFile(path);assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');assert.ok(b.readUInt32BE(16)>=1000&&b.readUInt32BE(20)>=1500);visualComparisons.push({category,path,width:b.readUInt32BE(16),height:b.readUInt32BE(20),sha256:sha(b)});}
const zip=await readFile('assets/library.zip');assert.deepEqual(await readFile('dist/assets/library.zip'),zip);assert.deepEqual(await readFile('dist/assets/library.hyap'),packed);let offset=0,entries=0;while(zip.readUInt32LE(offset)===0x04034b50){const size=zip.readUInt32LE(offset+18),n=zip.readUInt16LE(offset+26),extra=zip.readUInt16LE(offset+28);offset+=30+n+extra+size;entries++;}assert.equal(entries,496);
const report={status:'passed',qualified:true,partial:false,finishedAt:new Date().toISOString(),browser:runs.browser.browser,effects:246,categories:22,sourceFaithful:244,standaloneSubjects:2,prototypes:0,pending:0,newEffects:85,unchangedHya:161,customSilhouettes:COMPLETE_MASK_EFFECTS.length,tests:{passed:testCount,sha256:sha(Buffer.from(tests))},cpu:{cases:runs.cpu.checks.length,frames:runs.cpu.checks.reduce((n,c)=>n+c.frames,0),seeks:runs.cpu.checks.reduce((n,c)=>n+c.seeks,0),arbitraryTimes:runs.cpu.checks.reduce((n,c)=>n+c.arbitraryTimes,0),parameterResets:85,differentChannels:0},gpu:{cases:runs.gpu.checks.length,fullCycles:91,comparisons:runs.gpu.checks.reduce((n,c)=>n+c.samples.length,0),maxChannelError:Math.max(...runs.gpu.checks.flatMap(c=>c.samples.map(s=>s.max))),peakMemoryBytes:Math.max(...runs.gpu.checks.flatMap(c=>c.samples.map(s=>s.stats.proceduralMemoryBytes)))},functionalBrowserChecks:names.length,mediaChecks:6,pathChecks:5,zip:{bytes:zip.length,entries,sha256:sha(zip)},hyap:{bytes:packed.length,entries:pack.entries.length,blobs:pack.blobCount,sha256:sha(packed)},upstreamCommit:upstream.commit,productionGraph,sourceHashes:runs.browser.sourceHashes,bundleHashes:runs.browser.bundleHashes,provenance:await Promise.all(Object.entries(paths).map(async([kind,path])=>({kind,path,sha256:sha(await readFile(path))})))};
report.visualComparisons=visualComparisons;
for(const [name,dest]of [['browser','browser'],['media','media'],['paths','path']])await copyFile(paths[name],'docs/complete-native-'+dest+'-acceptance.json');await writeFile('docs/complete-native-acceptance.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({...report,sourceHashes:undefined,bundleHashes:undefined,provenance:undefined},null,2));
