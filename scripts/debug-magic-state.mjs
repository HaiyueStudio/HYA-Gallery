import {readFile,writeFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {main} from 'assemblyscript/asc';
import {stockActor} from '../vendor/pixelfx/src/core/actor.js';
import {portableParameters} from './magic-source-reference.mjs';
const id=process.argv[2],originalPath=resolve('vendor/pixelfx/src/fx/'+id+'.js'),nativePath=resolve('native/'+id+'.ts');let original=await readFile(originalPath,'utf8'),native=await readFile(nativePath,'utf8');
original=original.replace(/from "([^"]+)"/g,(_,p)=>'from '+JSON.stringify(pathToFileURL(resolve(dirname(originalPath),p)).href));
let appended='';
if(id.endsWith('resurrection')){original=original.replace('const profile =','globalThis.magicQuills=quills;const profile =');const q=native.match(/let (scene_quills_\d+):/)[1];appended=`export function debugLength():i32{return ${q}.length;}export function debugValue(i:i32,j:i32):f64{return ${q}[i].v_off[j];}`;}
else{original+='\nexport {BEAST as magicState};\n';const b=native.match(/let (scene_BEAST_\d+):/)[1];appended=`export function debugLength():i32{return ${b}.v_part.length;}export function debugValue(i:i32,j:i32):f64{if(j==0)return ${b}.v_part[i];if(j==1)return ${b}.v_amb[i];if(j==2)return ${b}.v_down[i];if(j==3)return ${b}.v_rim[i];return ${b}.v_crease[i];}`;}
let errors='';const stream={write(s){errors+=s;}};const out='.artifacts/magic-debug/state-'+id.replace('/','-')+'.wasm';const result=await main(['native/'+id.split('/')[0]+'/build/'+id.split('/')[1]+'-entry.ts','--outFile',out,'--runtime','minimal','--exportRuntime','--initialMemory','32','--maximumMemory','256','--optimizeLevel','2','--shrinkLevel','1','--noAssert'],{stdout:stream,stderr:stream,async readFile(path,base){try{const p=resolve(base??'.',path);return await readFile(p,'utf8')+(p===nativePath?'\n'+appended:p.endsWith(id.split('/')[1]+'-entry.ts')?'\nexport {debugLength,debugValue} from '+JSON.stringify('../'+id.split('/')[1])+';':'');}catch{return null;}}});if(result.error)throw Error(errors.slice(0,2000));
const mod=await import('data:text/javascript;base64,'+Buffer.from(original).toString('base64')),{instance:{exports:e}}=await WebAssembly.instantiate(await readFile(out),{math:Math,env:{abort(m,f,l,c){throw Error('abort '+l+':'+c);}}});
new Float64Array(e.memory.buffer,e.parameters(),128).set(portableParameters(mod.meta));mod.create?.({...mod.meta.options,actor:stockActor(2)});e.render(0);
let diffs=[];for(let i=0;i<e.debugLength();i++)for(let j=0;j<(id.endsWith('resurrection')?2:5);j++){const a=e.debugValue(i,j),b=id.endsWith('resurrection')?globalThis.magicQuills[i].off[j]:mod.magicState[['part','amb','down','rim','crease'][j]][i];if(a!==b)diffs.push({i,j,a,b});}console.log(JSON.stringify({id,length:e.debugLength(),diffs:diffs.slice(0,30),count:diffs.length},null,2));await writeFile('.artifacts/magic-debug/state.json',JSON.stringify({id,diffs},null,2));
