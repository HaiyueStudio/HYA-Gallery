import {readFile,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const output=new URL('../.artifacts/fire-qa/',import.meta.url),report=JSON.parse(await readFile(new URL('report.json',output),'utf8'));
assert.equal(report.status,'passed');
const rows=[];
for(const check of report.checks.filter(c=>(c.mode==='performance'||c.id!=='fire/fire-ring')&&c.variant!=='original')){
  const poster={campfire:33,torch:27,candle:33,brazier:33,'spirit-flame':33,fireball:16,'fire-breath':20,flamethrower:21,'fire-tornado':27,'fire-ring':37,'flame-pillar':33,meteor:24};const target=poster[check.id.split('/')[1]];const sample=check.samples.find(s=>s.index===target)??check.samples[0];
  const prefix=check.id.replace('/','-')+(check.mode==='performance'?'-act':check.mode==='refined'?'-refined':'-pure')+'-'+sample.index;
  const image=async kind=>'data:image/png;base64,'+(await readFile(new URL(prefix+'-'+kind+'.png',output))).toString('base64');
  rows.push(`<section><h2>${check.id.split('/')[1]}</h2><div><figure><figcaption>Original source</figcaption><img src="${await image('original')}"></figure><figure><figcaption>HYA / WebGPU</figcaption><img src="${await image('hya')}"></figure></div></section>`);
}
const count=report.checks.reduce((n,c)=>n+c.samples.length,0),max=Math.max(...report.checks.flatMap(c=>c.samples.map(s=>s.max)));
const html=`<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:32px;background:#0d1017;color:#d9dfef;font:14px Arial}h1{font-size:24px;margin:0 0 10px}p{color:#939db5;margin:0 0 24px}main{display:grid;grid-template-columns:1fr 1fr;gap:14px}section{border:1px solid #2c3447;border-radius:9px;background:#11131c;padding:14px}h2{font-size:14px;margin:0 0 10px;color:#b5c8eb}section>div{display:flex;justify-content:space-around;gap:10px}figure{margin:0;width:48%;text-align:center}figcaption{font-size:11px;color:#8c98ad;margin-bottom:8px}img{width:100%;height:150px;object-fit:contain;image-rendering:pixelated}</style><h1>Fire · source / HYA comparison</h1><p>12 effects · 14 modes · ${count} GPU samples · maximum channel difference: ${max} / 255</p><main>${rows.join('')}</main>`;
await writeFile(new URL('comparison.html',output),html);
const {chromium}=createRequire(new URL('../../UI/package.json',import.meta.url))('playwright'),browser=await chromium.launch({channel:'chrome',headless:true});
try{const page=await browser.newPage({viewport:{width:1220,height:900}});await page.setContent(html);await page.screenshot({path:new URL('comparison.png',output).pathname.replace(/^\/([A-Za-z]:)/,'$1'),fullPage:true});}finally{await browser.close();}
