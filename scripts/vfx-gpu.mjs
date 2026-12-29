import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {mkdir,writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import assert from 'node:assert/strict';
import {originals} from '../src/vfx/catalog.ts';
import {compileEffect} from '../src/compiler/index.ts';
import {EFFECTS} from '../src/catalog.ts';
const require=createRequire(new URL('../../Engine/package.json',import.meta.url));
const {rollup}=require('rollup'),{nodeResolve}=require('@rollup/plugin-node-resolve'),ts=require('typescript');
const {chromium}=createRequire(new URL('../../UI/package.json',import.meta.url))('playwright');
const channel=process.argv[2]||'chrome';
const start=Number(process.argv[3]||0),end=Number(process.argv[4]||originals.length);
const effects=originals.slice(start,end);
const out=resolve('.artifacts/vfx',channel);
await mkdir(out,{recursive:true});
const module=await rollup({input:resolve('src/preview.ts'),plugins:[
  {name:'typescript',transform(text,id){if(id.endsWith('.ts'))return ts.transpileModule(text,{compilerOptions:{target:ts.ScriptTarget.ES2023,module:ts.ModuleKind.ESNext}}).outputText}},
  nodeResolve({browser:true}),require('@rollup/plugin-commonjs')()
],onwarn(w,report){if(w.code!=='CIRCULAR_DEPENDENCY')report(w)}});
const {output:[{code}]}=await module.generate({format:'iife',name:'demo',inlineDynamicImports:true});
await module.close();
const http=createServer((req,res)=>{
  if(req.url==='/viewer.js')return res.writeHead(200,{'Content-Type':'text/javascript'}).end(code);
  if(req.url.startsWith('/fx/')){
    const e=EFFECTS.find(e=>e.id===req.url.slice(4));
    if(e)return res.writeHead(200).end(new Uint8Array(compileEffect(e).binary));
  }
  res.writeHead(200,{'Content-Type':'text/html'}).end('<style>*{margin:0}canvas{width:100%;height:100%}body{background:#11131c}</style><main><canvas></canvas></main><script src="/viewer.js"></script>');
});
await new Promise(r=>http.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({channel,headless:true});
const errors=[],report=[];
try{
  const page=await browser.newPage({viewport:{width:480,height:270}});
  page.on('pageerror',e=>errors.push(e.message.slice(0,300)));
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))});
  await page.goto('http://127.0.0.1:'+http.address().port+'/');
  await page.evaluate(async()=>{
    const p=window.player=new demo.HyaPreview(document.querySelector('canvas'));await p.init();
    window.frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
    window.setEffect=async (id,t)=>{
      const b=await (await fetch('/fx/'+id)).arrayBuffer();const start=performance.now();
      p.load(b,false);p.seek(t);await window.frame();
      return {ms:performance.now()-start,visuals:p.player.runtimeStats.visualCount,errors:p.errors.slice(-3)};
    };
  });
  for(const [j,e]of effects.entries()){
    const i=start+j;
    if(process.env.ONLY && !process.env.ONLY.split(',').includes(String(i)))continue;
    const result=await page.evaluate(([id,t])=>window.setEffect(id,t),[e.id,e.posterTime]);
    if(errors.length||result.errors.length)throw Error(e.id+' '+JSON.stringify([errors.slice(-3),result.errors]));
    const shot=await page.screenshot({path:resolve(out,i+'.png')});
    if(j%25===0)console.log(i,e.id,result,shot.length);
    assert(shot.length>1320,e.id+' looks empty');
    report.push({id:e.id,...result,bytes:shot.length});
    if(j%20===0||process.env.ALL_MOTION){
      await page.evaluate(async t=>{player.seek(t);await window.frame()},e.duration*.25);
      assert(!shot.equals(await page.screenshot()),'Static '+e.id);
      await page.evaluate(async t=>{player.seek(t);await window.frame()},e.posterTime);
      assert(shot.equals(await page.screenshot()),'Unstable seek '+e.id);
      if(e.loop){
        await page.evaluate(async()=>{player.seek(0);await window.frame()});
        const first=await page.screenshot();
        assert(first.length>2000,'Blank loop seam '+e.id);
        await page.evaluate(async t=>{player.seek(t-0.000001);await window.frame()},e.duration);
        const last=await page.screenshot();
        assert(Math.abs(first.length-last.length)<first.length*.035,'Loop seam '+e.id);
      }
    }
  }
  await page.evaluate(()=>window.player.dispose());
  assert.deepEqual(errors,[]);
  console.log(channel,report.length,'passed');
}finally{
  await writeFile(resolve(out,'report-'+start+'.json'),JSON.stringify(report));
  await browser.close();http.close();
}
