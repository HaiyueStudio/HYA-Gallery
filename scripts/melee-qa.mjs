import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {createServer} from 'node:http';
import {createHash} from 'node:crypto';
import {EFFECTS} from '../src/catalog.ts';
import {compileEffect} from '../src/compiler/index.ts';
import {renderMelee} from '../src/compiler/melee-source.js';
const require=createRequire(new URL('../../Engine/package.json',import.meta.url)),{rollup}=require('rollup'),{nodeResolve}=require('@rollup/plugin-node-resolve'),commonjs=require('@rollup/plugin-commonjs'),ts=require('typescript');
const playwright=createRequire(new URL('../../UI/package.json',import.meta.url))('playwright');
const output=resolve('.artifacts/melee-qa');await mkdir(output,{recursive:true});
const graph=await rollup({input:resolve('scripts/melee-browser-entry.ts'),plugins:[{name:'ts',transform(code,id){if(id.endsWith('.ts'))return {code:ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2023,module:ts.ModuleKind.ESNext}}).outputText,map:null};}},nodeResolve({browser:true,extensions:['.ts','.js']}),commonjs()],onwarn(warn,handler){if(warn.code!=='CIRCULAR_DEPENDENCY')handler(warn);}});
await graph.write({file:resolve(output,'runtime.js'),format:'es',inlineDynamicImports:true});await graph.close();
await writeFile(resolve(output,'index.html'),'<!doctype html><meta charset="utf-8"><style>body{background:#11131c;margin:0}#stage{position:relative;width:320px;height:180px}canvas{position:absolute;width:100%;height:100%;image-rendering:pixelated}</style><div id="stage"><canvas id="canvas"></canvas></div><script type="module" src="./runtime.js"></script>');
const server=createServer(async(req,res)=>{try{const path=resolve(output,'.'+new URL(req.url,'http://localhost').pathname.replace(/^\/$/,'/index.html'));if(!path.startsWith(output+sep)||!(await stat(path)).isFile())throw Error();res.setHeader('Content-Type',extname(path)==='.js'?'text/javascript':'text/html');res.end(await readFile(path));}catch{res.writeHead(404).end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const sourceFiles=['src/preview.ts','src/self-contained.ts','src/compiler/melee.ts','src/compiler/melee-source.js','src/compiler/png.ts','src/melee-catalog.ts','vendor/pixelfx/UPSTREAM.json','scripts/melee-browser-entry.ts','scripts/melee-qa.mjs'];
const fingerprints=async()=>Object.fromEntries(await Promise.all(sourceFiles.map(async file=>[file,createHash('sha256').update(await readFile(file)).digest('hex')])));
const sourceHashes=await fingerprints();
const report={upstream:'5294518ce7c72e48b6100a744596e0acf57f2826',startedAt:new Date().toISOString(),checks:[],errors:[],sourceHashes};let browser;
try{
  browser=await playwright.chromium.launch({channel:'chrome',headless:true});const page=await browser.newPage({viewport:{width:600,height:400}});page.on('pageerror',e=>report.errors.push(e.message));await page.goto(`http://127.0.0.1:${server.address().port}`);await page.waitForFunction(()=>window.meleeQA);
  for(const effect of EFFECTS.filter(e=>e.category==='melee'))for(const performance of [true,false]){
    const compiled=compileEffect(effect,{performance}),source=renderMelee(effect.id,{performance});await page.evaluate(bytes=>window.meleeQA.load(bytes),Buffer.from(compiled.binary).toString('base64'));
    const stops=performance?source.hits.reduce((n,h)=>n+(h.stop??0),0):0;
    const indices=[0,...(performance?source.hits.map(h=>Math.round(h.time*source.fps)):[3]),Math.min(source.frameCount-1,Math.round((source.windup+.3)*source.fps)),Math.min(source.frameCount-1,Math.round((source.windup+.42+stops)*source.fps)),source.frameCount-2];
    const samples=[];for(const index of [...new Set(indices)]){const result=await page.evaluate(({t,rgba})=>window.meleeQA.compare(t,rgba),{t:Math.min(compiled.document.duration,(index+.25)/source.fps),rgba:[...source.frames[index]]});const {actualPng,referencePng,...detail}=result;const prefix=effect.id.replace('/','-')+(performance?'-act':'-pure')+'-'+index;await writeFile(resolve(output,prefix+'-hya.png'),Buffer.from(actualPng.split(',')[1],'base64'));await writeFile(resolve(output,prefix+'-original.png'),Buffer.from(referencePng.split(',')[1],'base64'));assert.deepEqual(result.errors,[]);assert.equal(result.stats.unsupportedComponentCount,0);assert.equal(result.width,source.width);assert.equal(result.height,source.height);assert.ok(result.max<=2&&result.mean<.02,`${prefix}: max=${result.max}, mean=${result.mean}`);samples.push({index,...detail});}
    report.checks.push({id:effect.id,mode:performance?'performance':'effect',sha256:createHash('sha256').update(new Uint8Array(compiled.binary)).digest('hex'),samples});console.log('PASS GPU',effect.id,performance?'act':'pure');
  }
  assert.deepEqual(report.errors,[]);assert.deepEqual(await fingerprints(),sourceHashes);await page.evaluate(()=>window.meleeQA.dispose());report.status='passed';
}catch(error){report.status='failed';report.error=String(error);console.error(error);process.exitCode=1;}finally{await browser?.close();await new Promise(r=>server.close(r));await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2)+'\n');await writeFile('docs/melee-acceptance.json',JSON.stringify(report,null,2)+'\n');}
