import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {extname,resolve,sep} from 'node:path';
import {readFile,mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {checkPose} from './check-pose.mjs';

const {chromium}=createRequire(new URL('../../../UI/package.json',import.meta.url))('playwright');
const dist=fileURLToPath(new URL('../../dist/',import.meta.url));
const dir=resolve(dist,'../.artifacts/moon-card');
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
const address='http://127.0.0.1:'+server.address().port+'/examples/moon-card/index.html';
const channel=process.argv[2]??'chrome';
const browser=await chromium.launch({channel,headless:true});
try {
  const page=await browser.newPage({viewport:{width:1024,height:858}});
  const errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});
  page.on('console',msg=>{if(msg.type()==='error'){console.error(msg.text().slice(0,900));errors.push(msg.text());}});
  async function open(time){
    await page.goto(address+'?time='+time);
    await page.waitForSelector('body[data-ready],body[data-failed]',{timeout:30000});
    assert.equal(await page.getAttribute('body','data-failed'),null);
    await page.waitForTimeout(250);
  }
  const snap=async name=>page.screenshot({path:resolve(dir,channel+'-'+name+'.png')});
  await open(.5);
  await checkPose(page);
  console.log(channel,await page.evaluate(async()=>{
    const adapter=await navigator.gpu.requestAdapter();
    return [adapter.info.vendor,adapter.info.architecture,document.querySelector('canvas').width];
  }));
  const original=await snap('front');
  const card=page.locator('canvas');
  const front=await card.screenshot();
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(150);
  assert(!original.equals(await page.screenshot()),'HYA frame stepping did not change the card');
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(150);
  assert(original.equals(await page.screenshot()),'Backward seek did not restore the original pose');
  await page.click('[data-level="1"]');
  assert.equal(await page.getAttribute('[data-level="1"]','aria-pressed'),'true');
  await page.mouse.move(500,420);await page.waitForTimeout(320);
  await snap('low');
  assert(!front.equals(await card.screenshot()),'Level preset only changed the UI');
  await page.click('[data-level="5"]');
  await page.mouse.move(510,420);await page.mouse.down();await page.mouse.move(730,545,{steps:8});
  await page.waitForTimeout(230);await snap('drag');
  assert(!front.equals(await card.screenshot()),'Drag did not affect the rendered card');
  await page.mouse.up();
  await page.waitForTimeout(840);
  assert(front.equals(await card.screenshot()),'Drag release did not restore the original pose');
  await page.click('#pause');
  assert.equal(await page.getAttribute('#pause','aria-label'),'暂停');
  await page.waitForTimeout(800);
  await snap('running');
  assert(!front.equals(await card.screenshot()),'Playback clock did not advance');
  await page.click('#focus');
  assert(!await page.isVisible('header'));
  await page.keyboard.press('Escape');
  assert(await page.isVisible('header'));
  await open(0);
  const first=await card.screenshot();
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(150);
  const last=await card.screenshot();
  assert(!first.equals(last),'Reverse step at zero did not wrap');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(150);
  assert(first.equals(await card.screenshot()),'Loop did not restore frame zero');
  let previous=first;
  for(const [time,name] of [[1.7,'palm'],[2.33,'foil'],[2.72,'flight'],[4.62,'return']]){
    await open(time);
    await snap(name);
    const pose=await card.screenshot();
    assert(!pose.equals(previous),'No animation change at '+time);
    previous=pose;
  }
  await open(3.55);
  await snap('back');
  await page.setViewportSize({width:390,height:844});
  await page.waitForTimeout(380);await snap('phone');
  for(const [width,height] of [[390,844],[1040,1280],[1280,720]]){
    await page.setViewportSize({width,height});
    await page.click('#focus');
    const button=await page.locator('#focus').boundingBox();
    assert(button && button.y>=0 && button.y+button.height<=height && button.x+button.width<=width);
    await page.click('#focus');
    assert(await page.isVisible('header'));
  }
  const [save]=await Promise.all([page.waitForEvent('download'),page.locator('a[download]').click()]);
  assert.deepEqual(await readFile(await save.path()),await readFile(new URL('moon-card.hya',import.meta.url)));
  assert.deepEqual(errors,[]);
  console.log(channel,'passed');
} finally {
  await browser.close();
  server.close();
}
