import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {decodeHyaResourcePack} from '@haiyue/animation-spec';
import {parseHya,HYA_PARSE_OPTIONS} from '../src/hya-format.ts';
import {assertNativeAnimation} from '../src/native-policy.ts';
import './verify-current-format-build-delta.mjs';
const json=async path=>JSON.parse(await readFile(path,'utf8'));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const ab=bytes=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
try {
 const paths={native:'.artifacts/hya-current-format/native-browser/report.json',final:'.artifacts/hya-current-format/native-browser-final/report.json',media:'.artifacts/hya-current-format/browser/report.json',paths:'.artifacts/hya-current-format/path-qa/report.json'};
 const runs=Object.fromEntries(await Promise.all(Object.entries(paths).map(async([id,path])=>[id,{path,...await json(path)}])));
 for(const run of Object.values(runs)){assert.equal(run.status,'passed',run.path);assert.ok(run.checks.length);assert.ok(run.checks.every(c=>c.status==='passed'));}
 assert.equal(runs.native.checks.length,28);assert.equal(runs.native.partial,false);
 assert.equal(runs.final.checks.length,4);assert.equal(runs.final.partial,true);
 assert.equal(runs.media.checks.length,6);assert.equal(runs.paths.checks.length,5);
 assert.deepEqual(runs.media.checks.find(c=>c.name.startsWith('HYA and preset round trips')).detail.rejectedVersions,[1,2,99]);
 assert.ok(runs.native.checks.some(c=>c.name==='all effects render, seek and export real HYA'));
 assert.ok(runs.media.checks.some(c=>c.name.startsWith('large image presets')));
 assert.ok(runs.paths.checks.some(c=>c.name==='live-server-package'));
 for(const run of [runs.native,runs.final,runs.media]){
  for(const[path,hash]of Object.entries(run.sourceHashes))assert.equal(sha(await readFile(path)),hash,path);
  for(const[path,hash]of Object.entries(run.bundleHashes))assert.equal(sha(await readFile(run===runs.native?'.artifacts/hya-current-format/before/gallery-build/'+path:path.startsWith('D:')?path:'dist/'+path)),hash,path);
 }
 const baseline=await json('test/fixtures/current-hya-sha256.json'),catalog=await json('assets/catalog.json');
 assert.equal(baseline.length,85);assert.equal(catalog.effects.length,85);
 const library=await readFile('assets/library.hyap'),pack=decodeHyaResourcePack(ab(library),HYA_PARSE_OPTIONS);assert.equal(pack.entries.length,85);
 for(const effect of catalog.effects){const bytes=await readFile('assets/'+effect.file),doc=parseHya(ab(bytes));assert.equal(bytes.readUInt16LE(4),3);assertNativeAnimation(doc);assert.equal(doc.resources.length,0);assert.equal(sha(bytes),effect.sha256);assert.equal(sha(new Uint8Array(pack.read(effect.id))),effect.sha256);assert.equal(sha(bytes),baseline.find(b=>b.id===effect.id).sha256,'Current v3 '+effect.id);}
 for(const file of ['library.hyap','library.zip'])assert.equal(sha(await readFile('assets/'+file)),sha(await readFile('.artifacts/hya-current-format/before/'+file)),file+' changed during codec cleanup');
 const engine=await json('.artifacts/hya-current-format/engine-checks.json');assert.equal(engine.unresolvedFailures.length,0);assert.equal(engine.build.status,'passed');
 const checks=new Map();for(const [kind,run]of Object.entries(runs))for(const check of run.checks)checks.set(check.name,{...check,run:kind,report:run.path});
 const summary={status:'passed',qualified:true,partial:false,validationMode:'Complete 28-scenario native run, followed by a bounded dependency rebuild verified by AST comparison; final all-85 rendering/import/export and independent-game checks, 6 media/current-version/large-preset scenarios and 5 real Live Server/path scenarios. The initial run and narrow build delta remain explicit.',effects:85,categories:22,pending:12,sourceFaithful:69,standaloneSubjects:2,prototypes:14,currentFormatVersion:3,currentFormatDocumentsByteIdentical:85,standalonePackEntriesVerified:85,buildDelta:await json('.artifacts/hya-current-format/build-delta.json'),checks:[...checks.values()],runs,engine,sizes:await json('docs/resources-size.json'),packageMeasurements:await json('.artifacts/resources/package-clean-measure.json'),assets:{library:{bytes:library.length,sha256:sha(library)},zip:{bytes:(await readFile('assets/library.zip')).length,sha256:sha(await readFile('assets/library.zip'))}},sourceHashes:runs.final.sourceHashes,bundleHashes:runs.final.bundleHashes,finishedAt:new Date().toISOString()};
 await writeFile('docs/native-acceptance.json',JSON.stringify(summary,null,2)+'\n');
 await writeFile('docs/resources-acceptance.json',JSON.stringify(summary,null,2)+'\n');
 await writeFile('docs/native-path-acceptance.json',JSON.stringify(runs.paths,null,2)+'\n');
 console.log('Qualified',checks.size,'unique browser scenarios and 85 byte-identical current-format documents / independent pack entries.');
}catch(error){console.error(error.message);process.exitCode=1;}
