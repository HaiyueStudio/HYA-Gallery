import {createRequire} from 'node:module';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const require=createRequire(new URL('../../Engine/package.json',import.meta.url));
const {rollup}=require('rollup'),{nodeResolve}=require('@rollup/plugin-node-resolve'),commonjs=require('@rollup/plugin-commonjs');
const out=resolve('.artifacts/resources/package-measure');await mkdir(out,{recursive:true});
const report={scope:'Local public ESM capability closures; not a release or tarball qualification',closures:{}};
for(const [id,source]of Object.entries({resources:"export {encodeHyaResourcePack,decodeHyaResourcePack,encodeHyaDataUri,normalizeHyaResourceSource} from '@haiyue/animation-spec';",audio:"export {AnimationAudioResources} from '@haiyue/extensions/animation';"})){
 const input=resolve(out,id+'.mjs');await writeFile(input,source);
 const graph=await rollup({input,plugins:[nodeResolve({browser:true}),commonjs()],onwarn(warning,defaultHandler){if(warning.code!=='CIRCULAR_DEPENDENCY')defaultHandler(warning);}});
 const {output}=await graph.generate({format:'es'});let bytes=0,gzip=0;const chunks=[];
 for(const chunk of output)if(chunk.type==='chunk'){const data=Buffer.from(chunk.code);bytes+=data.length;gzip+=gzipSync(data).length;chunks.push({file:chunk.fileName,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')});await writeFile(resolve(out,id+'-'+chunk.fileName),data);}
 report.closures[id]={bytes,gzipBytes:gzip,chunks};await graph.close();
}
for(const id of ['spec','extensions']){try{const entries=JSON.parse(await readFile('.artifacts/resources/pack-'+id+'.json','utf8'));const pack=Array.isArray(entries)?entries[0]:entries.id?entries:Object.values(entries)[0];if(!pack?.id)throw Error('Invalid pack manifest');report[id]={name:pack.name,version:pack.version,bytes:pack.size,unpackedBytes:pack.unpackedSize,files:pack.entryCount,sha1:pack.shasum,integrity:pack.integrity};}catch{}}
await writeFile('.artifacts/resources/package-measure.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
