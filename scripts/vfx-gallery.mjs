import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {createHash} from 'node:crypto';
import {decodeHyaResourcePack} from '@haiyue/animation-spec';
import {HYA_PACK_OPTIONS,parseHya} from '../src/hya-format.ts';
import {AUTHORING} from '../src/compiler/index.ts';
const {chromium}=createRequire(new URL('../../UI/package.json',import.meta.url))('playwright');
const channel=process.argv[2]??'chrome',out=resolve('.artifacts/vfx',channel),dist=resolve('dist');
await mkdir(out,{recursive:true});
const catalog=JSON.parse(await readFile(resolve(dist,'assets/catalog.json'),'utf8')).effects;
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.zip':'application/zip'};
const http=createServer(async(req,res)=>{
  try{
    const path=resolve(dist,decodeURIComponent(new URL(req.url,'http://localhost').pathname.slice(1))||'index.html');
    if(!path.startsWith(dist+sep))return res.writeHead(403).end();
    const bytes=await readFile(path);
    res.writeHead(200,{'Content-Type':mime[extname(path)]??'application/octet-stream'}).end(bytes);
  }catch{res.writeHead(404).end()}
});
await new Promise(r=>http.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+http.address().port+'/';
const browser=await chromium.launch({channel,headless:true}),errors=[];
const page=await browser.newPage({viewport:{width:1440,height:940},acceptDownloads:true});
page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
page.on('console',e=>{if(e.type()==='error'){console.log(e.text());errors.push(e.text())}});
page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
const ready=id=>page.waitForFunction(id=>{
  const d=document.body.dataset;
  return d.renderState==='ready'&&d.compiledEffect===id&&+d.visualCount>0&&+d.pendingResources===0&&d.previewRevision===d.generationRevision;
},id);
const cards=n=>page.waitForFunction(n=>document.querySelectorAll('hy-card').length===n,n);
const select=async id=>{await page.locator('hy-card[data-effect="'+id+'"]').click();await ready(id)};
const shot=name=>page.screenshot({path:resolve(out,name+'.png')});
async function download(button,name){
  const [item]=await Promise.all([page.waitForEvent('download',{timeout:90000}),page.locator(button).click()]);
  const p=resolve(out,name);await item.saveAs(p);return readFile(p);
}
const hash=b=>createHash('sha256').update(b).digest('hex');
try{
  await page.goto(base);await ready('swordplay/swallow-return');await cards(1002);
  assert.equal(await page.locator('#effect-total').textContent(),'1000');
  const search=page.getByRole('searchbox',{name:'搜索动效',exact:true});
  await shot('gallery');
  console.log('Ready',browser.version());
  const sample=await download('#export-hya','sample.hya');
  assert.equal(hash(sample),catalog.find(e=>e.id==='swordplay/swallow-return').sha256);
  const defaults=await download('#export-all','defaults.zip');
  assert.equal(hash(defaults),hash(await readFile(resolve(dist,'assets/library.zip'))));
  const pack=await download('#export-pack','defaults.hyap');
  assert.equal(hash(pack),hash(await readFile(resolve(dist,'assets/library.hyap'))));
  for(const [q,count]of [['矢量',756],['武器 劈砍',46],['完全不存在',0],['月下燕返',1],['',1002]]){
    await search.fill(q);await cards(count);
  }
  await select('melee/sword-slash');
  assert.equal(await page.locator('#canvas').evaluate(c=>getComputedStyle(c).imageRendering),'pixelated');
  await select('cosmos/planet-cradle');
  assert.equal(await page.locator('#canvas').evaluate(c=>getComputedStyle(c).imageRendering),'auto');
  await page.locator('#categories [data-category="auras"]').click();await cards(42);
  await select('auras/starlight-ward');
  await page.locator('.workspace').evaluate(n=>n.scrollTop=0);
  await shot('auras');
  assert.deepEqual(errors,[]);
  console.log('Search, category and pixel/vector switches passed');
  const edited=page.locator('hy-input[aria-label="随机种子数值"] input');
  const revision=await page.locator('body').getAttribute('data-generation-revision');
  await edited.fill('1501');await edited.press('Tab');
  await page.waitForFunction(r=>document.body.dataset.generationRevision!==r,revision);
  await ready('auras/starlight-ward');
  const modified=await download('#export-hya','edited.hya');
  assert.equal(parseHya(Uint8Array.from(modified).buffer).extensions[AUTHORING].parameters.seed,1501);
  await page.locator('#reset').click();
  const [chooser]=await Promise.all([page.waitForEvent('filechooser'),page.getByRole('button',{name:'＋ 导入素材',exact:true}).click()]);
  await chooser.setFiles(resolve(out,'edited.hya'));
  await page.waitForFunction(()=>document.querySelector('hy-input[aria-label="随机种子数值"]').value==='1501');
  await ready('auras/starlight-ward');
  console.log('Edited asset reimported');
  const zip=await download('#export-all','edited.zip');
  const byName=new Map(catalog.map(e=>[e.id+'.hya',e.sha256]));
  byName.set('auras/starlight-ward.hya',hash(modified));
  let offset=0,count=0;
  const mismatches=[];
  while(zip.readUInt32LE(offset)===0x04034b50){
    const n=zip.readUInt16LE(offset+26),start=offset+30+n+zip.readUInt16LE(offset+28);
    const filename=zip.toString('utf8',offset+30,offset+30+n);
    offset=start+zip.readUInt32LE(offset+18);
    if(filename.endsWith('.hya')){
      if(hash(zip.subarray(start,offset))!==byName.get(filename))mismatches.push(filename);
      byName.delete(filename);
    }
    count++;
  }
  assert.equal(count,2008);assert.equal(byName.size,0);assert.deepEqual(mismatches,[]);
  console.log('Verified every HYA in browser-generated ZIP',count);
  const custom=await download('#export-pack','edited.hyap');
  const shared=decodeHyaResourcePack(Uint8Array.from(custom).buffer,HYA_PACK_OPTIONS);
  assert.equal(shared.entries.length,catalog.length);
  for(const e of catalog){
    const expected=e.id==='auras/starlight-ward'?hash(modified):e.sha256;
    assert.equal(hash(new Uint8Array(shared.read(e.id))),expected,e.id);
  }
  console.log('Verified every HYA in browser-generated HYAP',shared.entries.length);
  await page.setViewportSize({width:390,height:844});
  await page.locator('#category-filter select').selectOption('relics');await cards(42);
  await select('relics/journeys-end');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.evaluate(()=>window.scrollTo(0,0));await shot('mobile');
  await page.goto(base+'consumer.html');await page.locator('#effect select').selectOption('cosmos/planet-cradle.hya');
  await page.waitForFunction(()=>+document.body.dataset.visualCount>10);
  await shot('consumer');assert.deepEqual(errors,[]);
  console.log('Mobile and game consumer passed');
} catch(e){
  await shot('failure');console.log(await page.locator('#toast').textContent({timeout:500}).catch(()=>''));throw e;
}finally{await browser.close();http.close()}
