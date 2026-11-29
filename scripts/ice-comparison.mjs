import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {EFFECTS} from '../src/catalog.ts';
const output=new URL('../.artifacts/ice-qa/',import.meta.url),report=JSON.parse(await readFile(new URL('report.json',output),'utf8'));assert.equal(report.status,'passed');
const rows=[];
for(const check of report.checks.filter(c=>c.variant==='original'&&(c.mode==='performance'||!['ice/freeze','ice/frost-nova'].includes(c.id)))){
  const effect=EFFECTS.find(e=>e.id===check.id),index=Math.floor(effect.posterTime*30),prefix=check.id.replace('/','-')+(check.mode==='performance'?'-act':'-pure')+'-'+index;
  const image=async kind=>'data:image/png;base64,'+(await readFile(new URL(prefix+'-'+kind+'.png',output))).toString('base64');
  rows.push(`<section><h2>${effect.name} · ${effect.english}</h2><div><figure><figcaption>Original source</figcaption><img src="${await image('original')}"></figure><figure><figcaption>HYA / WebGPU</figcaption><img src="${await image('hya')}"></figure></div></section>`);
}
const count=report.checks.reduce((n,c)=>n+c.samples.length,0),max=Math.max(...report.checks.flatMap(c=>c.samples.map(s=>s.max)));
const html=`<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:32px;background:#0d1017;color:#d9dfef;font:14px "Microsoft YaHei",Arial}h1{font-size:24px;margin:0 0 10px}p{color:#939db5;margin:0 0 24px}main{display:grid;grid-template-columns:1fr 1fr;gap:14px}section{border:1px solid #2c3447;border-radius:9px;background:#11131c;padding:14px}h2{font-size:14px;margin:0 0 10px;color:#b5c8eb}section>div{display:flex;justify-content:space-around;gap:10px}figure{margin:0;width:48%;text-align:center}figcaption{font-size:11px;color:#8c98ad;margin-bottom:8px}img{width:100%;height:160px;object-fit:contain;image-rendering:pixelated}</style><h1>冰霜 · 原版 / HYA 逐帧对照</h1><p>10 effects · 12 original modes + 2 static custom actor modes · ${count} GPU samples · max channel difference: ${max} / 255</p><main>${rows.join('')}</main>`;
await writeFile(new URL('comparison.html',output),html);
const {chromium}=createRequire(new URL('../../UI/package.json',import.meta.url))('playwright'),browser=await chromium.launch({channel:'chrome',headless:true});
try{const page=await browser.newPage({viewport:{width:1220,height:900}});await page.setContent(html);await page.screenshot({path:fileURLToPath(new URL('comparison.png',output)),fullPage:true});}finally{await browser.close();}
