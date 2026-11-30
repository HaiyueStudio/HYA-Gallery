// Compile authored cue graphs into independent native programs, never source callbacks.
import ts from '../../Engine/node_modules/typescript/lib/typescript.js';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {resolve,dirname,relative} from 'node:path';
import {pathToFileURL} from 'node:url';
import {resolveOptions} from '../vendor/pixelfx/src/core/fx.js';
const sourceRoot=resolve('vendor/pixelfx/src/fx'),nativeRoot=resolve('native'),output=resolve('native/moves');
const moveEvents={};const names=process.argv.slice(2);if(!names.length)names.push(...(await readdir(sourceRoot+'/moves')).filter(n=>n.endsWith('.js')).map(n=>n.slice(0,-3)));
const hand=new Set(['fire/fireball','fire/meteor','ice/ice-lance','ice/snowflake-burst','lightning/lightning-strike','explosions/small-explosion']),mirrored=new Set();
const number=x=>Number.isNaN(x)?'NaN':x===Infinity?'Infinity':x===-Infinity?'-Infinity':String(x)+(Number.isInteger(x)?'.0':'');
const literal=v=>typeof v==='number'?number(v):typeof v==='boolean'?String(v):JSON.stringify(v);
const imports=(source,from,to,map=p=>p)=>source.replace(/(from\s+|import\s*)(['"])(\.[^'"]+)\2/g,(all,start,q,p)=>start+JSON.stringify(('./'+relative(dirname(to),map(resolve(dirname(from),p+'.ts'))).replaceAll('\\','/')).replace(/\.ts$/,'')));
async function mirror(path){
 if(path.startsWith(resolve('native/advanced')+'/')||path.startsWith(resolve('native/advanced')+'\\')){if(path!==resolve('native/advanced/timeline.ts'))return;}if(mirrored.has(path))return;mirrored.add(path);const target=resolve(output,'runtime',relative(nativeRoot,path));await mkdir(dirname(target),{recursive:true});
 if(path===resolve('native/fire/core.ts')){await writeFile(target,"export * from '../../../advanced/core';\n");return;}
 if(path===resolve('native/advanced/timeline.ts')){await mirror(resolve('native/fire/timeline.ts'));await writeFile(target,"export * from '../fire/timeline';\n");return;}let text=await readFile(path,'utf8');
 for(const m of text.matchAll(/(?:from\s+|import\s*)['"](\.[^'"]+)['"]/g))await mirror(resolve(dirname(path),m[1]+'.ts'));
 if(path===resolve('native/fire/timeline.ts')){text+='\nlet cueSteps:i32=-1,cueDt:f64=0;export function setCueStep(n:i32,dt:f64):void{cueSteps=n;cueDt=dt;}\n';text=text.replace('export function advance(sim:Simulation,time:f64):void{','export function advance(sim:Simulation,time:f64):void{if(cueSteps>=0){for(let i:i32=0;i<cueSteps;i++)sim.update(cueDt);return;}');}
 if(path===resolve('native/lightning/lightning-strike.ts')||path===resolve('native/explosions/small-explosion.ts'))text+='\nexport function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{init();advance(new Runner(),time);if(layer==1)drawBack();else draw();}\n';
 else if(hand.has(relative(nativeRoot,path).replaceAll('\\','/').replace(/\.ts$/,'')))text+='\nexport function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{if(layer==0)drawNative(time);}\n';
 text=imports(text,path,target,p=>p.startsWith(resolve('native/advanced')+'/')||p.startsWith(resolve('native/advanced')+'\\')?p===resolve('native/advanced/timeline.ts')?resolve(output,'runtime/advanced/timeline.ts'):p:resolve(output,'runtime',relative(nativeRoot,p)));await writeFile(target,text);
}
function params(meta,opts){const values=new Array(128).fill(0);values[0]=1;let n=6,c=16;for(const[k,v]of Object.entries(meta.options)){const value=opts[k]??v;if(k==='seed')values[1]=value;else if(typeof v==='number'||typeof v==='boolean')values[n++]=Number(value);else for(const col of Array.isArray(v)?value:[value]){if(typeof col==='number')values[c++]=col;else{const q=parseInt(col.slice(1),16);values[c++]=(0xff000000|(q&255)<<16|(q&0xff00)|q>>>16)>>>0;}}}return values;}
async function child(id,label){
 if(hand.has(id)){await mirror(resolve(nativeRoot,id+'.ts'));return './runtime/'+id;}
 const from=resolve(nativeRoot,id+'.ts'),to=resolve(output,'parts',label+'.ts');await mkdir(dirname(to),{recursive:true});let text=await readFile(from,'utf8');
 const file=ts.createSourceFile('program.ts',text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TS),entry=file.statements.find(n=>ts.isFunctionDeclaration(n)&&n.name?.text==='drawNative');if(!entry)throw Error('Missing native entry '+id);
 const body=entry.body.getText(file).slice(1,-1),make=body.match(/savedFx\s*=\s*(\w+)\(o\)/)??body.match(/const fx\s*=\s*(\w+)\(o\)/);let next='';
 if(make){const end=body.indexOf('const frames')>=0?body.indexOf('const frames'):body.indexOf('const fx');next=body.slice(0,end)+`const fx=${make[1]}(o);`;const update=body.match(/fx\.(\w*update)\(/);if(update)next+=`for(let i:i32=0;i<steps;i++)fx.${update[1]}(dt);`;const calls=[...body.matchAll(/fx\.(\w*draw(?:Back)?)\(([^;]*?)\);/g)];if(!calls.length)throw Error('Missing native draws '+id);for(const c of calls)next+=`if(layer==${c[1].includes('Back')?1:0})fx.${c[1]}(${c[2]});`;}
 else{next=body.replace(/((?:scene|shared)_draw(?:Back)?_\d+)\(([^;]*?)\);/g,(_,fn,args)=>`if(layer==${fn.includes('Back')?1:0})${fn}(${args});`);}
 text=text.slice(0,entry.getStart(file))+`export function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{${next}}`+text.slice(entry.end);
 text=imports(text,from,to);await writeFile(to,text);return './parts/'+label;
}
await mkdir(output,{recursive:true});
for(const name of names){
 const path=resolve(sourceRoot,'moves',name+'.js'),original=await readFile(path,'utf8'),file=ts.createSourceFile(name,original,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),globals=[];
 for(const n of file.statements)if(ts.isVariableStatement(n))for(const d of n.declarationList.declarations)if(ts.isIdentifier(d.name)&&!['create','meta','act'].includes(d.name.text))globals.push(d.name.text);
 let captured=original.replace('export const create = chain(','export const nativeCues = (').replace(/from\s+(['"])(\.[^'"]+)\1/g,(_,q,p)=>'from '+JSON.stringify(pathToFileURL(resolve(dirname(path),p)).href));captured+='\nexport const nativeGlobals={'+globals.join(',')+'};\n';
 const mod=await import('data:text/javascript;base64,'+Buffer.from(captured).toString('base64'));moveEvents['moves/'+name]=[...(mod.act?.hits??[]).filter(h=>h.t>=0&&(h.stop||h.push||h.straw)).map(h=>({time:Math.ceil(h.t*30-1e-6)/30,type:'hit',label:'命中',...(h.stop?{duration:h.stop}:{})}))];const cues=mod.nativeCues,identities=new Map();for(const n of file.statements)if(ts.isImportDeclaration(n)&&n.importClause?.namedBindings&&ts.isNamespaceImport(n.importClause.namedBindings)){const imported=await import(pathToFileURL(resolve(dirname(path),n.moduleSpecifier.text)));identities.set(imported.meta,relative(sourceRoot,resolve(dirname(path),n.moduleSpecifier.text)).replaceAll('\\','/').replace(/\.js$/,''));}
 const prelude=["import {PARAM,canvas,round} from '../complete/runtime';"],draws=[];
 function coordinate(v,cue){if(typeof v!=='function')return number(v??0);const f=ts.createSourceFile('coordinate.js','const f='+v.toString(),ts.ScriptTarget.Latest,true,ts.ScriptKind.JS).statements[0].declarationList.declarations[0].initializer,param=f.parameters[0].name.text;let body=f.body.getText(),edits=[];const scan=n=>{if(ts.isIdentifier(n)&&n.text!==param&&!(ts.isPropertyAccessExpression(n.parent)&&n.parent.name===n)){const value=mod.nativeGlobals[n.text]??(n.text==='t'?cue.t:undefined);if(typeof value==='number')edits.push([n.getStart()-f.body.getStart(),n.end-f.body.getStart(),number(value)]);}ts.forEachChild(n,scan);};scan(f.body);for(const[a,b,s]of edits.sort((a,b)=>b[0]-a[0]))body=body.slice(0,a)+s+body.slice(b);return '(('+param+':f64):f64=>'+body+')(t)';}
 let needsTimeline=false;
 for(let i=0;i<cues.length;i++){const q=cues[i],id=identities.get(q.fx.meta);if(!id)throw Error('Unknown cue source '+name+'/'+i);const module=await child(id,name+'-'+i);needsTimeline||=hand.has(id);prelude.push(`import {drawLayer as draw${i}} from '${module}';`);const {fx,t,until,x,y,flip,...opts}=q,values=params(fx.meta,resolveOptions(fx.meta,opts));draws.push({id,i,start:q.t??0,until:q.until??Infinity,duration:fx.meta.duration,loop:fx.meta.loop,x:coordinate(x,q),y:coordinate(y,q),flip:!!flip,values});}
 if(needsTimeline)prelude.push("import {setCueStep} from './runtime/fire/timeline';");
 let body=`const original=PARAM.slice(),seed=PARAM[1],n=abs(time*30-round(time*30))<1e-6?i32(round(time*30))*4:max(1,i32(Math.ceil(time*120-1e-9))),dt=abs(time*30-round(time*30))<1e-6?1.0/30.0/4.0:time/n;let t:f64=0;`;
 for(const q of draws)body+=`let age${q.i}:f64=0,steps${q.i}:i32=0,on${q.i}:bool=false,over${q.i}:bool=false;`;
 body+='for(let j:i32=0;j<n;j++){t+=dt;';for(const q of draws)body+=`if(!over${q.i}&&t>=${number(q.start)}){if(!on${q.i})on${q.i}=true;else{age${q.i}+=dt;steps${q.i}++;}if(t>=${number(q.until)}${q.loop?'':`||age${q.i}>=${number(q.duration)}`})over${q.i}=true;}`;body+='}';
 body+='for(let layer:i32=1;layer>=0;layer--){';for(const q of draws){body+=`if(on${q.i}&&!over${q.i}){PARAM.fill(0);PARAM[0]=1;PARAM[1]=seed+${number(q.i)};`;q.values.forEach((v,i)=>{if(v&&i!==1)body+=`PARAM[${i}]=${number(v)};`;});body+=`canvas.place(${q.x},${q.y},${q.flip});canvas.lightK=1;${hand.has(q.id)?`setCueStep(steps${q.i},dt);`:''}draw${q.i}(${q.loop?`age${q.i}%${number(q.duration)}`:`Math.min(age${q.i},${number(q.duration)})`},layer,steps${q.i},dt);}`;}body+='}PARAM.set(original);canvas.place(0,0);';
 await writeFile(output+'/'+name+'.ts',prelude.join('\n')+'\nexport function drawNative(time:f64):void{'+body+'}\n');console.log('moves/'+name,draws.length+' native cues');
}

if(names.length===12)await writeFile('src/moves-cues.ts','// Authored hit cues; subject performance stays separate.\nexport const MOVE_CUES:Record<string,{time:number;type:string;label:string;duration?:number}[]>='+JSON.stringify(moveEvents,null,2)+';\n');
