import {readFile,readdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const path='docs/local-dependencies.json',snapshot=JSON.parse(await readFile(path,'utf8'));
for(const dependency of snapshot.dependencies){
 const base=resolve(dependency.name==='@haiyue/ui'?'../UI':'../Engine/'+dependency.name.split('/')[1]);
 for(const kind of ['source','dist']){
  const files=[];async function walk(dir){for(const entry of await readdir(base+'/'+dir,{withFileTypes:true})){const path=dir+entry.name;if(entry.isDirectory())await walk(path+'/');else if(/\.(?:js|ts|wgsl|json)$/.test(path)&&!path.endsWith('.d.ts'))files.push(path);}}
  await walk(kind==='source'?'src/':'dist/');const hash=createHash('sha256');for(const file of files.sort())hash.update(file).update('\0').update(await readFile(base+'/'+file)).update('\0');const current={sha256:hash.digest('hex'),files:files.length};
  if(process.argv.includes('--update'))dependency[kind]=current;else assert.deepEqual(current,dependency[kind],dependency.name+' '+kind+' changed; finish the sibling build before updating its snapshot and rerunning affected acceptance');
 }
}
if(process.argv.includes('--update'))await writeFile(path,JSON.stringify(snapshot,null,2)+'\n');
console.log('Verified local Engine/UI sources and build artifacts');
