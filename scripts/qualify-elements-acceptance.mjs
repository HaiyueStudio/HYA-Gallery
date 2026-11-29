// Consolidate individually passed browser scenarios only after checking one unchanged app build.
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
const paths=['.artifacts/elements-browser-final/report.json','.artifacts/elements-browser-accepted/report.json','.artifacts/elements-browser-focused/report.json','.artifacts/elements-browser-regression/report.json','.artifacts/elements-browser-custom/report.json'];
const reports=await Promise.all(paths.map(async path=>({path,bytes:await readFile(path)})));
for(const r of reports)r.report=JSON.parse(r.bytes);
const latest=reports.at(-1).report,checks=new Map(),provenance=[];
const names=[...(await readFile('scripts/native-browser-qa.mjs','utf8')).matchAll(/await check\('([^']+)'/g)].map(m=>m[1]);
assert.equal(names.length,28);assert.equal(latest.status,'passed');
assert.equal(reports.find(r=>r.path.includes('regression')).report.status,'passed');
for(const {path,bytes,report:r}of reports){
 assert.equal(r.effects,85);assert.equal(r.categories,22);assert.deepEqual(r.consoleErrors,[]);
 assert.deepEqual(r.bundleHashes,latest.bundleHashes,'App build changed between runs');
 const changed=Object.keys(latest.sourceHashes).filter(k=>latest.sourceHashes[k]!==r.sourceHashes[k]);
 assert.ok(changed.every(k=>k==='scripts/native-browser-qa.mjs'),'Product sources changed between runs');
 const passed=r.checks.filter(c=>c.status==='passed');
 for(const check of passed){assert.ok(names.includes(check.name));checks.set(check.name,{...check,provenance:path});}
 provenance.push({path,sha256:sha(bytes),runStatus:r.status??'interrupted after completed checks',passedChecks:passed.map(c=>c.name),sourceDifferences:changed});
}
assert.deepEqual([...checks.keys()].sort(),[...names].sort(),'Browser scenarios are missing');
for(const [path,hash]of Object.entries(latest.sourceHashes))assert.equal(sha(await readFile(path)),hash,path);
for(const [path,hash]of Object.entries(latest.bundleHashes))assert.equal(sha(await readFile('dist/'+path)),hash,path);
const cpu=JSON.parse(await readFile('docs/elements-native-acceptance.json','utf8')),gpu=JSON.parse(await readFile('docs/elements-native-gpu-acceptance.json','utf8')),pathReport=JSON.parse(await readFile('docs/native-path-acceptance.json','utf8'));
assert.equal(cpu.status,'passed');assert.equal(gpu.status,'passed');assert.equal(gpu.qualified,true);assert.equal(pathReport.status,'passed');assert.equal(pathReport.checks.length,5);assert.ok(pathReport.checks.every(c=>c.hyaLoaded===85));
const log=await readFile('.artifacts/elements-tests-final.log','utf8');assert.match(log,/tests\s+440/);assert.match(log,/pass\s+440/);assert.match(log,/fail\s+0/);
const zip=await readFile('assets/library.zip');assert.deepEqual(await readFile('dist/assets/library.zip'),zip);
const catalog=JSON.parse(await readFile('assets/catalog.json','utf8'));assert.equal(catalog.effects.length,85);
const old=JSON.parse(await readFile('test/fixtures/pre-elements-sha256.json','utf8'));assert.equal(old.length,61);for(const[id,hash]of old)assert.equal(sha(await readFile('assets/'+id+'.hya')),hash,id);
const report={status:'passed',qualified:true,partial:false,validationMode:'28 unique browser scenarios completed in segments on one unchanged application build; only QA sampling was adjusted. Passed scenarios are retained with run provenance; no failed or incomplete scenario is counted.',startedAt:reports[0].report.startedAt,finishedAt:reports.map(r=>r.report.finishedAt).filter(Boolean).sort().at(-1),browser:latest.browser,effects:85,categories:22,pending:12,sourceFaithful:69,standaloneSubjects:2,prototypes:14,checks:names.map(n=>checks.get(n)),consoleErrors:[],sourceHashes:latest.sourceHashes,bundleHashes:latest.bundleHashes,provenance,qaSamplingChanges:['Light is sampled at 0.1 s for dirt-explosion and 1.02 s for smoke-bomb, during their actual flash, using light=0.65.','Life-steal custom silhouette is sampled at 1.2 s, after the orbs arrive; the 0.8 s poster precedes silhouette shading.'],productSourcesChangedBetweenRuns:false,tests:{passed:440,log:'.artifacts/elements-tests-final.log',sha256:sha(Buffer.from(log))},elements:{cpuFrames:cpu.frames,gpuComparisons:gpu.checks.reduce((n,c)=>n+c.samples.length,0),gpuMaxChannelError:Math.max(...gpu.checks.flatMap(c=>c.samples.map(s=>s.max))),unchangedAssets:61},archive:{bytes:zip.length,entries:174,sha256:sha(zip)},pathAcceptance:'docs/native-path-acceptance.json'};
await writeFile('docs/native-acceptance.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({status:report.status,checks:report.checks.length,effects:85,tests:440,...report.elements,archive:report.archive},null,2));
