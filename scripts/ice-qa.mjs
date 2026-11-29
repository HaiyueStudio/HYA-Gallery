import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {createServer} from 'node:http';
import {createHash} from 'node:crypto';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect} from '../src/compiler/index.ts';
import {renderIce,ICE_SOURCES} from '../src/compiler/ice-source.js';
import {parseAnimation} from '@haiyue/animation-spec';
const require=createRequire(new URL('../../Engine/package.json',import.meta.url)),{rollup}=require('rollup'),{nodeResolve}=require('@rollup/plugin-node-resolve'),commonjs=require('@rollup/plugin-commonjs'),ts=require('typescript');
const playwright=createRequire(new URL('../../UI/package.json',import.meta.url))('playwright');
const output=resolve('.artifacts/ice-qa');await mkdir(output,{recursive:true});
const graph=await rollup({input:resolve('scripts/melee-browser-entry.ts'),plugins:[{name:'ts',transform(code,id){if(id.endsWith('.ts'))return {code:ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2023,module:ts.ModuleKind.ESNext}}).outputText,map:null};}},nodeResolve({browser:true,extensions:['.ts','.js']}),commonjs()],onwarn(warn,handler){if(warn.code!=='CIRCULAR_DEPENDENCY')handler(warn);}});
await graph.write({file:resolve(output,'runtime.js'),format:'es',inlineDynamicImports:true});await graph.close();
await writeFile(resolve(output,'index.html'),'<!doctype html><meta charset="utf-8"><style>body{background:#11131c;margin:0}#stage{position:relative;width:320px;height:180px}canvas{position:absolute;width:100%;height:100%;image-rendering:pixelated}</style><div id="stage"><canvas id="canvas"></canvas></div><script type="module" src="./runtime.js"></script>');
const server=createServer(async(req,res)=>{try{const path=resolve(output,'.'+new URL(req.url,'http://localhost').pathname.replace(/^\/$/,'/index.html'));if(!path.startsWith(output+sep)||!(await stat(path)).isFile())throw Error();res.setHeader('Content-Type',extname(path)==='.js'?'text/javascript':'text/html');res.end(await readFile(path));}catch{res.writeHead(404).end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const sourceFiles=['src/preview.ts','src/self-contained.ts','src/compiler/index.ts','src/compiler/ice.ts','src/compiler/ice-source.js','src/compiler/ice-actor.js','src/compiler/frame-atlas.ts','src/compiler/png.ts','src/ice-catalog.ts','vendor/pixelfx/UPSTREAM.json','scripts/melee-browser-entry.ts','scripts/ice-qa.mjs'];
const fingerprints=async()=>Object.fromEntries(await Promise.all(sourceFiles.map(async file=>[file,createHash('sha256').update(await readFile(file)).digest('hex')])));
const sourceHashes=await fingerprints(),custom={width:24,height:36,runs:[{x:8,y:1,w:8,h:10,color:'#ffdd99'},{x:4,y:11,w:16,h:14,color:'#9966ee'},{x:4,y:25,w:6,h:10,color:'#55bbcc'},{x:14,y:25,w:6,h:10,color:'#55bbcc'}]};
const report={upstream:'5294518ce7c72e48b6100a744596e0acf57f2826',startedAt:new Date().toISOString(),checks:[],errors:[],sourceHashes};let browser;
try{
  browser=await playwright.chromium.launch({channel:'chrome',headless:true});report.browser=await browser.version();const page=await browser.newPage({viewport:{width:600,height:400}});page.on('pageerror',e=>report.errors.push(e.message));await page.goto(`http://127.0.0.1:${server.address().port}`);await page.waitForFunction(()=>window.meleeQA);
  for(const effect of EFFECTS.filter(e=>e.category==='ice'))for(const acted of ICE_SOURCES[effect.id].act?[true,false]:[false])for(const actorImage of effect.id==='ice/freeze'?[undefined,custom]:[undefined]){
    const parameters=effect.id==='ice/freeze'?{actor:acted}:{performance:acted},compiled=compileEffect(effect,parameters,actorImage),source=renderIce(effect.id,parameters,actorImage),parsed=parseAnimation(compiled.binary);await page.evaluate(bytes=>window.meleeQA.load(bytes),Buffer.from(compiled.binary).toString('base64'));
    const capture=new Set([0,Math.floor(effect.posterTime*source.fps),Math.floor(source.frameCount*.5),source.frameCount-1,...source.hits.map(h=>Math.round(h.time*source.fps))]),samples=[];
    const compare=async(index,t,images=false,label='frame')=>{const result=await page.evaluate(({t,rgba,images})=>window.meleeQA.compare(t,rgba,images),{t,rgba:Buffer.from(source.frames[index]).toString('base64'),images});const {actualPng,referencePng,...detail}=result;const prefix=effect.id.replace('/','-')+(actorImage?'-custom':'')+(acted?'-act':'-pure')+'-'+index;assert.deepEqual(result.errors,[]);assert.equal(result.stats.unsupportedComponentCount,0);assert.equal(result.stats.pendingResourceCount,0);assert.equal(result.stats.failedResourceCount,0);assert.equal(result.width,source.width);assert.equal(result.height,source.height);assert.ok(result.max<=2&&result.mean<.02,prefix+': max='+result.max+', mean='+result.mean);if(images){await writeFile(resolve(output,prefix+'-hya.png'),Buffer.from(actualPng.split(',')[1],'base64'));await writeFile(resolve(output,prefix+'-original.png'),Buffer.from(referencePng.split(',')[1],'base64'));}samples.push({index,label,...detail});};
    for(let i=0;i<source.frameCount;i++)await compare(i,Math.min(source.duration,i/source.fps),capture.has(i));
    for(const track of parsed.tracks.filter(tr=>tr.property==='opacity'))for(const boundary of track.times.filter(t=>t>0))for(const delta of [-.0001,.0001]){const t=boundary+delta,index=Math.min(source.frameCount-1,Math.floor(t*source.fps));await compare(index,t,true,'page-boundary');}
    if(source.loop){const t=await page.evaluate(()=>window.meleeQA.wrap());assert.ok(t>0&&t<Math.min(.5,source.duration*.5),'Animation must actually wrap');await compare(Math.floor(t*source.fps),t,false,'loop-wrap');}
    report.checks.push({id:effect.id,mode:acted?'performance':'effect',variant:actorImage?'static-custom':'original',loop:source.loop,pages:parsed.resources.length,frames:source.frameCount,sha256:createHash('sha256').update(new Uint8Array(compiled.binary)).digest('hex'),samples});await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2)+'\n');console.log('PASS GPU',effect.id,acted?'act':'pure',actorImage?'custom':'original',source.frameCount,'frames');
  }
  assert.deepEqual(report.errors,[]);assert.deepEqual(await fingerprints(),sourceHashes);await page.evaluate(()=>window.meleeQA.dispose());report.status='passed';
}catch(error){report.status='failed';report.error=String(error);console.error(error);process.exitCode=1;}finally{await browser?.close();await new Promise(r=>server.close(r));report.finishedAt=new Date().toISOString();await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2)+'\n');await writeFile('docs/ice-acceptance.json',JSON.stringify(report,null,2)+'\n');}
