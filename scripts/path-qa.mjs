import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {parseAnimation} from '@haiyue/animation-spec';

const require=createRequire(new URL('../../UI/package.json',import.meta.url));
const {chromium}=require('playwright');
const workspace=resolve('.'),dist=resolve('dist'),output=resolve(process.env.QA_OUTPUT??'.artifacts/path-qa');
const catalog=JSON.parse(await readFile(resolve(dist,'assets/catalog.json'),'utf8'));
const mappings=[{prefix:'/projects/HYA-Gallery/',dir:workspace},{prefix:'/published/fx/',dir:dist},{prefix:'/',dir:workspace}];
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.hya':'application/vnd.haiyue.animation','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(pathname.endsWith('/favicon.ico')){res.writeHead(204).end();return;}
  const mapping=mappings.find(m=>pathname.startsWith(m.prefix));
  let path=resolve(mapping.dir,decodeURIComponent(pathname.slice(mapping.prefix.length))||'index.html');
  if(!path.startsWith(mapping.dir+sep)){res.writeHead(403).end();return;}
  if((await stat(path)).isDirectory())path=resolve(path,'index.html');
  res.writeHead(200,{'Content-Type':mime[extname(path)]??'application/octet-stream','Cache-Control':'no-store'}).end(await readFile(path));
}catch{res.writeHead(404).end('Not found');}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}`;
const cases=[
  {name:'workspace-root',url:base+'/?effect=arcane%2Frune-circle#preview',expected:'/dist/index.html'},
  {name:'workspace-subdirectory',url:base+'/projects/HYA-Gallery/index.html?effect=arcane%2Frune-circle#preview',expected:'/projects/HYA-Gallery/dist/index.html'},
  {name:'built-subdirectory',url:base+'/published/fx/index.html?effect=arcane%2Frune-circle#preview',expected:'/published/fx/index.html'},
  {name:'example-entry',url:base+'/projects/HYA-Gallery/examples/game-consumer/index.html#preview',expected:'/projects/HYA-Gallery/dist/consumer.html',consumer:true},
];
let liveServer,liveHttp;
if(process.env.QA_LIVE_SERVER_MODULE){
  liveServer=require(process.env.QA_LIVE_SERVER_MODULE);
  liveHttp=liveServer.start({root:workspace,port:0,host:'127.0.0.1',open:false,logLevel:0,watch:[]});
  if(!liveHttp.listening)await new Promise(resolve=>liveHttp.once('listening',resolve));
  cases.push({name:'live-server-package',url:`http://127.0.0.1:${liveHttp.address().port}/?effect=arcane%2Frune-circle#preview`,expected:'/dist/index.html'});
}
if(process.env.QA_LIVE_SERVER_URL)cases.push({name:'actual-live-server',url:new URL('?effect=arcane%2Frune-circle#preview',process.env.QA_LIVE_SERVER_URL).href});
const report={startedAt:new Date().toISOString(),checks:[],screenshots:[]},images=[];
let browser;
async function ready(page){await page.waitForFunction(()=>document.body.dataset.renderState==='ready'&&Number(document.body.dataset.visualCount)>0);assert.equal(await page.locator('body').getAttribute('data-unsupported'),'0');}
try{
  browser=await chromium.launch({channel:'chrome',headless:process.env.QA_HEADED!=='1'});
  for(const entry of cases){
    const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true}),page=await context.newPage();page.setDefaultTimeout(15000);
    const requests=[],errors=[],badResponses=[];
    page.on('request',request=>{if(['script','stylesheet','fetch','xhr'].includes(request.resourceType()))requests.push(request.url());});
    page.on('pageerror',error=>errors.push(error.message));
    page.on('console',message=>{if(message.type()==='error'&&!message.location().url.endsWith('/favicon.ico'))errors.push(message.text());});
    page.on('response',response=>{if(response.status()>=400&&!new URL(response.url()).pathname.endsWith('/favicon.ico'))badResponses.push({url:response.url(),status:response.status()});});
    try{
      await page.goto(entry.url,{waitUntil:'networkidle'});await ready(page);
      const loaded=new URL(page.url());if(entry.expected)assert.equal(loaded.pathname,entry.expected);assert.equal(loaded.hash,'#preview');
      if(!entry.consumer){
        assert.equal(loaded.searchParams.get('effect'),'arcane/rune-circle');assert.equal(await page.locator('body').getAttribute('data-compiled-effect'),'arcane/rune-circle');await page.waitForFunction(n=>document.querySelectorAll('hy-card').length===n,catalog.effects.length);
        const input=page.getByRole('spinbutton',{name:'光照强度数值',exact:true});await input.fill('0.65');await input.press('Tab');await page.waitForFunction(()=>JSON.parse(document.body.dataset.parameters).light===.65&&!document.querySelector('#export-hya').hasAttribute('disabled'));
        const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'下载 .hya 素材',exact:true}).click()]);const bytes=await readFile(await download.path()),doc=parseAnimation(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));assert.equal(doc.extensions['org.haiyue.gallery-authoring@1'].parameters.light,.65);
        const range=page.locator('#timeline');await range.scrollIntoViewIfNeeded();const box=await range.boundingBox();await page.mouse.click(box.x+7+(box.width-14)*.3,box.y+box.height/2);await page.getByRole('button',{name:'播放预览',exact:true}).waitFor();await page.locator('.workspace').evaluate(el=>el.scrollTo(0,0));await page.locator('.inspector-scroll').evaluate(el=>el.scrollTo(0,0));
        const filename=entry.name+'.png';images.push({name:filename,bytes:await page.screenshot()});report.screenshots.push(filename);
        await page.getByRole('link',{name:'打开游戏接入示例',exact:true}).click();await ready(page);
      }
      const site=new URL('./',page.url());
      for(const effect of catalog.effects){await page.locator('#effect select').selectOption(effect.file);await page.waitForFunction(name=>document.querySelector('#status').textContent.includes(name),effect.name);}
      await page.getByRole('link',{name:'返回 HYA Gallery',exact:true}).click();await ready(page);assert.equal(new URL(page.url()).pathname,new URL('index.html',site).pathname);
      for(const file of ['ui-theme.css','style.css','gallery.js','consumer.js','assets/catalog.json']){const response=await context.request.get(new URL(file,site).href);assert.equal(response.status(),200,file);const type=response.headers()['content-type'];assert.ok(extname(file)==='.js'?/^(?:text|application)\/(?:java|ecma)script(?:;|$)/i.test(type):type.startsWith(mime[extname(file)]),file);}
      for(const url of requests){const u=new URL(url);if(u.protocol==='blob:')assert.equal(u.origin,site.origin,'Worker Blob must belong to this site origin');}
      const escaped=requests.filter(url=>{const u=new URL(url);return (u.protocol==='http:'||u.protocol==='https:')&&u.origin===site.origin&&!u.pathname.startsWith(site.pathname);});assert.deepEqual(escaped,[],'Assets must remain inside the site directory');assert.deepEqual(badResponses,[]);assert.deepEqual(errors,[]);
      report.checks.push({name:entry.name,status:'passed',entryURL:entry.url,siteURL:site.href,hyaLoaded:catalog.effects.length,rootPathRequests:escaped,errors,badResponses});console.log('PASS',entry.name,site.href);
    }catch(error){report.checks.push({name:entry.name,status:'failed',error:String(error),errors,badResponses});images.push({name:'failure.png',bytes:await page.screenshot()});throw error;}finally{await context.close();}
  }
  report.status='passed';
}catch(error){report.status='failed';report.error=String(error);process.exitCode=1;console.error(error);}
finally{
  await browser?.close();if(liveHttp){await liveServer.watcher?.close();await new Promise(resolve=>liveHttp.close(resolve));}await new Promise(resolve=>server.close(resolve));await mkdir(output,{recursive:true});
  for(const item of images)await writeFile(resolve(output,item.name),item.bytes);
  report.finishedAt=new Date().toISOString();await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2));console.log('Path QA:',report.status,resolve(output,'report.json'));
}
