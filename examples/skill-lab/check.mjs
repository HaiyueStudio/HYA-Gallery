import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {extname,resolve,sep} from 'node:path';
import {readFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {AUTHORING,cueTime} from './timing.mjs';
import {parseAnimation,createAnimationShaderParseOptions} from '../../vendor/haiyue/spec.mjs';
import {skills} from './catalog.mjs';

const {chromium}=createRequire(new URL('../../../UI/package.json',import.meta.url))('playwright');
const dist=fileURLToPath(new URL('../../dist/',import.meta.url));
const dir=resolve(dist,'../.artifacts/skill-lab');
await mkdir(dir,{recursive:true});
const types={'.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.hya':'application/vnd.haiyue.animation'};
const server=createServer(async(req,res)=>{
  try {
    const path=resolve(dist,'.'+new URL(req.url,'http://localhost').pathname);
    if(!path.startsWith(resolve(dist)+sep))throw Error();
    const data=await readFile(path);
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'}).end(data);
  }catch {res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const address='http://127.0.0.1:'+server.address().port+'/examples/skill-lab/index.html';
const channel=process.argv[2]??'chrome';
let browser;
try {
  browser=await chromium.launch({channel,headless:true});
  const page=await browser.newPage({viewport:{width:1250,height:970}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,600))});
  const canvas=page.locator('canvas');
  const wait=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))));
  const subset=process.argv.slice(3);
  for(const name of subset)assert(skills.some(s=>s.id===name),'Unknown skill '+name);
  for(const {id,pitch,duration,arena,knobs,at:sample,winter} of skills){
    if(subset.length&&!subset.includes(id))continue;
    const at=sample??duration*(id==='burst' ? .165 : .344);
    await page.goto(address+'?fx='+id+'&time='+at);
    await page.waitForFunction(()=>document.body.dataset.ready||document.body.dataset.failed,null,{timeout:20000});
    await wait();
    assert.deepEqual(errors,[]);
    assert.equal(await page.locator('output').textContent(),(Math.round(at*1000)/1000).toFixed(2)+' s');
    assert.equal(await page.locator('a[download]').getAttribute('href'),id+'.hya');
    const capture=label=>canvas.screenshot({path:resolve(dir,channel+'-'+id+'-'+label+'.png')});
    const start=await capture('default');
    if(pitch!=null){
      const box=await canvas.boundingBox();
      await page.mouse.move(box.x+box.width*.48,box.y+box.height*.45);
      await page.mouse.down();
      await page.mouse.move(box.x+box.width*.66,box.y+box.height*.62,{steps:3});
      await page.mouse.up();
      await wait();
      assert(!start.equals(await capture('drag')),id+' drag did not update');
      for(const view of ['front','side','above','auto']){
        await page.locator('[data-view='+view+']').click();
        await wait();
        const next=await capture(view);
        assert.equal(start.equals(next),view==='auto',id+' '+view);
      }
    }
    if(arena){
      const button=page.locator('#floor');
      await button.click();
      await wait();
      assert(!start.equals(await capture('transparent')),id+' floor must toggle');
      await button.click();
      await wait();
      assert(start.equals(await capture('restore')),id+' floor must restore');
    }
    if(id==='ward'){
      const box=await canvas.boundingBox();
      await page.mouse.click(box.x+box.width*.59,box.y+box.height*.46);
      await page.waitForFunction(()=>document.querySelector('#play').textContent==='暂停');
      await page.locator('#time').evaluate((input,t)=>{
        input.value=t;input.dispatchEvent(new Event('input'));
      },at);
      await page.locator('[data-view=auto]').click();
      await wait();
      assert(!start.equals(await capture('impact')),'impact must move in world space');
    }
    if(knobs){
      // Exercise the edit -> binary download -> fresh HYA player path.
      const alternative={tide:40,comet:-37,judgment:-27,bloom:1,riftcut:-43,glacier:34,salvo:38,seal:.79,aegis:-41,whiteout:.62};
      const change=async(slot,value)=>{
        const input=page.locator('#param'+slot);
        await input.fill(String(value));await input.press('Enter');
      };
      await change(1,alternative[id]);
      if(winter){
        assert.equal(await page.locator('nav a').count(),5);
        assert.equal(await page.locator('#winter').getAttribute('aria-current'),'page');
        const altTime={glacier:.69,salvo:.48,seal:1.33,aegis:1.23,whiteout:2.36};
        await change(5,altTime[id]);
        if(id==='glacier')await change(4,6);
        if(id==='salvo')await change(2,4);
      }
      if(id==='tide'){
        await change(2,155);await change(7,.48);
        await page.locator('#cue').click();
        await wait();
        assert.equal(await page.locator('#time').inputValue(),'0.384');
      }
      await wait();
      const edited=await capture('edited');
      assert(!edited.equals(start),id+' parameter did not change image');
      const time=await page.locator('#time').inputValue();
      const [download]=await Promise.all([
        page.waitForEvent('download',{timeout:9000}),page.locator('a[download]').click()
      ]);
      const bytes=await readFile(await download.path());
      const parsed=parseAnimation(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),createAnimationShaderParseOptions());
      const params=parsed.nodes[0].components[0].parameters;
      assert.equal(params[1].value,alternative[id]);
      assert.equal(params[1].initial,alternative[id]);
      assert.equal(params[3].value,0);
      const impact=parsed.extensions[AUTHORING].events.find(e=>['impact','heal'].includes(e.type));
      assert.equal(impact.time,Number(cueTime(id,params.map(p=>p.value)).toFixed(4)));
      if(id==='tide'){
        assert.equal(params[2].initial,155);
        assert.equal(impact.time,.384);
      }
      const events=parsed.extensions[AUTHORING].events;
      if(id==='glacier'||id==='salvo'){
        const expected=id==='glacier'?[.34,.478,.616,.754,.892,1.03]:[1.04,1.177,1.314,1.451];
        assert.deepEqual(events.filter(e=>e.type==='impact').map(e=>e.time),expected);
      }
      if(id==='aegis')assert.equal(events.find(e=>e.type==='shatter').time,1.85);
      if(winter)assert(events.every(e=>e.time>=0&&e.time<duration));
      await page.route('**/'+id+'.hya',r=>r.fulfill({body:bytes,contentType:types['.hya']}),{times:1});
      await page.goto(address+'?fx='+id+'&time='+time);
      await page.waitForFunction(()=>document.body.dataset.ready||document.body.dataset.failed);
      await wait();
      assert.deepEqual(errors,[]);
      assert.equal(await page.locator('#param1').inputValue(),String(alternative[id]));
      assert(edited.equals(await capture('reloaded')),id+' roundtrip image changed');
    }
    await page.locator('#play').click();
    await page.waitForFunction(x=>Math.abs(Number(document.querySelector('#time').value)-x)>.035,Number(await page.locator('#time').inputValue()),{timeout:8000});
    assert.deepEqual(errors,[]);
    console.log(channel,id,'OK');
  }
}finally{
  await browser?.close();
  server.close();
}
