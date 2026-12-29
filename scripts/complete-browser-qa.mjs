import {COMPLETE_CATEGORIES,COMPLETE_MASK_EFFECTS} from '../src/complete-catalog.ts';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir,writeFile,readFile,stat,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import {deflateSync} from 'node:zlib';
import {resolve,sep,extname} from 'node:path';
import {EFFECTS,CATEGORIES,PENDING_EFFECTS} from '../src/catalog.ts';
import {compileEffect,AUTHORING} from '../src/compiler/index.ts';
import {assertNativeAnimation} from '../src/native-policy.ts';
import {validateEmbeddedResources} from '../src/self-contained.ts';
import {parseHya as parseAnimation,encodeHya as encodeAnimationBinary} from '../src/hya-format.ts';

const require=createRequire(new URL('../../UI/package.json',import.meta.url));
const {chromium}=require('playwright');
const UI_EFFECT=EFFECTS.find(e=>e.id==='ui/achievement');
const additions=EFFECTS.filter(e=>COMPLETE_CATEGORIES.includes(e.category));
const root=resolve('dist'),output=resolve(process.env.QA_OUTPUT??'.artifacts/complete-browser');
await mkdir(output,{recursive:true});
const sha=buffer=>createHash('sha256').update(buffer).digest('hex');
const bytesOf=buffer=>buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength);
const parse=bytes=>parseAnimation(bytesOf(bytes));
const fingerprintFiles=['src/complete-catalog.ts','src/compiler/complete-native.ts',...COMPLETE_CATEGORIES.flatMap(c=>['src/'+c+'-meta.ts','src/compiler/'+c+'-programs.ts','native/'+c+'/manifest.json']),'src/app.ts','src/preview.ts','src/consumer.ts','src/catalog.ts','src/compiler/index.ts','src/export.ts','src/hya-format.ts','src/compile-async.ts','src/compiler-worker.ts','scripts/complete-browser-qa.mjs','scripts/build.mjs','src/moves-cues.ts','AGENTS.md','vendor/pixelfx/UPSTREAM.json'];
async function fingerprints(){return Object.fromEntries(await Promise.all(fingerprintFiles.map(async path=>[path,sha(await readFile(path))])));}
const sourceHashes=await fingerprints();
async function bundleFingerprints(){const files=[];async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=resolve(dir,entry.name);if(entry.isDirectory())await walk(path);else if(/\.(js|css|html)$/.test(entry.name))files.push(path);}}await walk(root);return Object.fromEntries(await Promise.all(files.sort().map(async path=>[path.slice(root.length+1).replaceAll('\\','/'),sha(await readFile(path))])));}
const bundleHashes=await bundleFingerprints();
function crc32(bytes){let c=0xffffffff;for(const byte of bytes){c^=byte;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;}
function png(width,height,pixel){
  const chunk=(name,data)=>{const type=Buffer.from(name),body=Buffer.concat([type,data]),out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length);body.copy(out,4);out.writeUInt32BE(crc32(body),out.length-4);return out;};
  const head=Buffer.alloc(13);head.writeUInt32BE(width);head.writeUInt32BE(height,4);head[8]=8;head[9]=6;const rows=Buffer.alloc((width*4+1)*height);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)for(const [k,value]of pixel(x,y).entries())rows[y*(width*4+1)+1+x*4+k]=value;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',head),chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]);
}
await writeFile(resolve(output,'custom-actor.png'),png(24,36,(x,y)=>{if(y>=2&&y<=11&&x>=7&&x<=16)return [251,214,154,255];if(y>=12&&y<=25&&x>=4&&x<=19)return [150,115,229,255];if(y>=26&&y<=34&&(x>=4&&x<=9||x>=14&&x<=19))return [94,200,187,255];return [0,0,0,0];}));
await writeFile(resolve(output,'oversize-actor.png'),png(65,97,()=>[255,0,0,255]));
await writeFile(resolve(output,'transparent-actor.png'),png(24,36,()=>[0,0,0,0]));
await writeFile(resolve(output,'invalid.hya'),'not-an-animation');
const rejectedAtlas=structuredClone(compileEffect(UI_EFFECT).document);
rejectedAtlas.resources=[{id:'static',type:'image',uri:'data:image/png;base64,AAAA',width:2,height:1}];
rejectedAtlas.nodes=[{id:'atlas',components:[{type:'sprite2d',resource:'static',size:[2,1],uvRectTrack:{times:[0,rejectedAtlas.duration],values:[0,0,.5,1,.5,0,.5,1],valueSize:4,interpolation:'step'}}]}];
rejectedAtlas.tracks=[];rejectedAtlas.extensions[AUTHORING].representation='embedded-atlas';
await writeFile(resolve(output,'rejected-atlas.hya'),new Uint8Array(encodeAnimationBinary(rejectedAtlas)));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.hya':'application/vnd.haiyue.animation','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const pathname=new URL(req.url,'http://localhost').pathname;if(pathname==='/favicon.ico'){res.writeHead(204).end();return;}const path=resolve(root,'.'+pathname.replace(/^\/$/,'/index.html'));if(!path.startsWith(root+sep)||!(await stat(path)).isFile()){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':mime[extname(path)]??'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(path));}catch{res.writeHead(404).end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base=`http://127.0.0.1:${server.address().port}`;
const report={partial:!!process.env.QA_CHECK_FILTER,filter:process.env.QA_CHECK_FILTER??null,startedAt:new Date().toISOString(),base,effects:EFFECTS.length,categories:CATEGORIES.length,batchTwo:EFFECTS.filter(e=>e.batch===2).map(e=>e.id),checks:[],screenshots:[],consoleErrors:[],sourceHashes,bundleHashes};
let browser,context,page,customExport,weatherExport;
async function check(name,run){if(process.env.QA_CHECK_FILTER&&!new RegExp(process.env.QA_CHECK_FILTER).test(name))return;const started=Date.now();try{const detail=await run();report.checks.push({name,status:'passed',durationMs:Date.now()-started,detail});console.log('PASS',name);}catch(error){report.checks.push({name,status:'failed',durationMs:Date.now()-started,error:String(error),stack:error.stack});console.error('FAIL',name,String(error));try{await page.screenshot({path:resolve(output,'failure.png')});}catch{}throw error;}finally{await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2));}}
async function screenshot(name,stageOnly=false){const path=resolve(output,name+'.png');if(stageOnly)await page.locator('#stage').screenshot({path,animations:'disabled'});else await page.screenshot({path,fullPage:false,animations:'disabled'});report.screenshots.push(name+'.png');return readFile(path);}
async function ready(id){await page.waitForFunction(id=>document.body.dataset.renderState==='ready'&&document.body.dataset.compiledEffect===id&&Number(document.body.dataset.visualCount)>0&&Number(document.body.dataset.pendingResources)===0&&document.body.dataset.previewRevision===document.body.dataset.generationRevision,id,{timeout:45000});assert.equal(await page.locator('body').getAttribute('data-unsupported'),'0');}
async function waitWorkers(count){const end=Date.now()+10000;while(page.workers().length!==count&&Date.now()<end)await page.waitForTimeout(50);assert.equal(page.workers().length,count,'Worker disposal/creation must settle');}
async function choose(effect){await page.locator(`hy-card[data-effect="${effect.id}"]`).click();await ready(effect.id);}
async function generated(){await page.waitForFunction(()=>document.querySelector('#generation-status').textContent.startsWith('已生成')&&!document.querySelector('#export-hya').hasAttribute('disabled'));}
async function seek(time,duration){const range=page.locator('#timeline');await range.scrollIntoViewIfNeeded();const box=await range.boundingBox();await page.mouse.click(box.x+7+(box.width-14)*time/duration,box.y+box.height/2);await page.getByRole('button',{name:'播放预览',exact:true}).waitFor();await page.waitForFunction(t=>Math.abs(Number(document.body.dataset.time)-t)<.015,time);await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));// Mouse input is quantized by the UI range (e.g. requested 1.800 -> actual 1.799). Validate the frame against the actual UI time.
const actualTime=Number(await page.locator('body').getAttribute('data-time'));await page.waitForFunction(t=>Number(document.body.dataset.proceduralTime)<0||Number(document.body.dataset.proceduralPending)===0&&Math.abs(Number(document.body.dataset.proceduralTime)-Math.floor(t*30+1e-6)/30)<.001,actualTime);}
async function download(button,name){const [file]=await Promise.all([page.waitForEvent('download',{timeout:15000}),page.getByRole('button',{name:button,exact:true}).click()]);const path=resolve(output,name??file.suggestedFilename());await file.saveAs(path);return {path,bytes:await readFile(path)};}
async function importFile(path,button='＋ 导入素材'){const [chooser]=await Promise.all([page.waitForEvent('filechooser',{timeout:10000}),page.getByRole('button',{name:button,exact:true}).click()]);await chooser.setFiles(path);}
async function importEditable(path){const before=Number(await page.locator('body').getAttribute('data-generation-revision'));await importFile(path);await page.waitForFunction(revision=>document.body.dataset.resourceMode==='editable'&&Number(document.body.dataset.generationRevision)>revision,before);await generated();}
async function setSwitch(name,checked){const input=page.getByRole('switch',{name,exact:true});if(await input.isChecked()!==checked)await page.locator(`hy-switch[aria-label="${name}"] label`).click();assert.equal(await input.isChecked(),checked);}
function unzip(bytes){const files=new Map();let offset=0;while(bytes.readUInt32LE(offset)===0x04034b50){assert.equal(bytes.readUInt16LE(offset+8),0);const crc=bytes.readUInt32LE(offset+14),size=bytes.readUInt32LE(offset+18),n=bytes.readUInt16LE(offset+26),extra=bytes.readUInt16LE(offset+28),name=bytes.toString('utf8',offset+30,offset+30+n),start=offset+30+n+extra,data=bytes.subarray(start,start+size);assert.equal(crc32(data),crc,name);files.set(name,data);offset=start+size;}assert.equal(bytes.readUInt32LE(offset),0x02014b50);return files;}
try{
  browser=await chromium.launch({channel:'chrome',headless:process.env.QA_HEADED!=='1'});
  context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});page=await context.newPage();page.setDefaultTimeout(45000);
  page.on('pageerror',e=>report.consoleErrors.push({kind:'pageerror',message:e.message}));page.on('console',e=>{if(e.type()==='error')report.consoleErrors.push({kind:'console',message:e.text()});});
  await check('built static entry assets and Live Server root configuration',async()=>{
    assert.equal(JSON.parse(await readFile('.vscode/settings.json','utf8'))['liveServer.settings.root'],'/dist');
    const result=[];for(const [path,type]of [['/','text/html'],['/ui-theme.css','text/css'],['/style.css','text/css'],['/gallery.js','text/javascript'],['/consumer.js','text/javascript']]){const res=await fetch(base+path);assert.equal(res.status,200);assert.ok(res.headers.get('content-type').startsWith(type));result.push({path,status:res.status,mime:res.headers.get('content-type')});}return result;
  });
  await page.goto(base+'/?effect=ui%2Fachievement',{waitUntil:'networkidle'});await ready(UI_EFFECT.id);report.browser=await browser.version();
  await check('all effects render, seek and export real HYA',async()=>{
    const rendered=[];for(const effect of EFFECTS){await choose(effect);await seek(effect.posterTime,effect.duration);await screenshot(effect.id.replace('/','-')+'-default',true);const exported=await download('下载 .hya 素材',effect.id.replace('/','-')+'-default.hya'),doc=parse(exported.bytes),assetPath=resolve('assets',effect.id+'.hya');assert.equal(doc.name,effect.name);validateEmbeddedResources(doc);assertNativeAnimation(doc);assert.equal(doc.resources.length,0);assert.equal(doc.extensions[AUTHORING].effectId,effect.id);assert.equal(sha(exported.bytes),sha(await readFile(assetPath)),'Node and browser must generate identical HYA');await importEditable(assetPath);await ready(effect.id);rendered.push({id:effect.id,bytes:exported.bytes.length,visuals:Number(await page.locator('body').getAttribute('data-visual-count')),sha256:sha(exported.bytes),packagedAssetEditable:true});}return rendered;
  });
  await check('external HYA is read-only and re-exports unchanged bytes',async()=>{
    const doc=structuredClone(compileEffect(UI_EFFECT).document);doc.name='外部测试动效';doc.duration=2.25;const bytes=Buffer.from(encodeAnimationBinary(doc)),path=resolve(output,'external.hya');await writeFile(path,bytes);await importFile(path);await page.waitForFunction(()=>document.body.dataset.resourceMode==='external');assert.equal(await page.locator('#detail-name').innerText(),'外部测试动效');assert.equal(await page.locator('#duration').innerText(),'2.25 s');assert.equal(await page.locator('#parameters input').count(),0);assert.equal(await page.getByRole('button',{name:'保存预设',exact:true}).isEnabled(),false);assert.equal(sha((await download('下载 .hya 素材','external-roundtrip.hya')).bytes),sha(bytes));await importFile(resolve(output,'invalid.hya'));await page.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Error'));assert.equal(await page.locator('body').getAttribute('data-resource-mode'),'external');return {sha256:sha(bytes)};
  });
  await check('playback, frame stepping, presentation controls and repeated switches',async()=>{
    await choose(UI_EFFECT);await seek(.2,UI_EFFECT.duration);const t=Number(await page.locator('body').getAttribute('data-time'));await page.getByRole('button',{name:'下一帧',exact:true}).click();await page.waitForFunction(t=>Number(document.body.dataset.time)>t+.02,t);await page.locator('#background select').selectOption('light');assert.equal(await page.locator('#stage').getAttribute('data-background'),'light');await page.locator('#background select').selectOption('grid');await setSwitch('水平镜像',true);await page.locator('#zoom select').selectOption('1.5');await setSwitch('水平镜像',false);await page.locator('#zoom select').selectOption('1');const switches=44;for(let i=0;i<switches;i++)await choose(EFFECTS[i%EFFECTS.length]);return {switches};
  });
  await check('desktop and mobile controls remain reachable',async()=>{
    await page.setViewportSize({width:390,height:844});await page.locator('#category-filter select').selectOption('critters');assert.equal(await page.locator('hy-card').count(),12);await page.locator('hy-card[data-effect="critters/butterfly"]').waitFor();await page.locator('#category-filter select').selectOption('all');await choose(EFFECTS[2]);await page.getByRole('button',{name:'下载 .hya 素材',exact:true}).scrollIntoViewIfNeeded();assert.ok(await page.getByRole('button',{name:'下载 .hya 素材',exact:true}).isVisible());await screenshot('mobile-inspector');await page.setViewportSize({width:1280,height:900});await choose(UI_EFFECT);const box=await page.locator('.app-header').boundingBox();assert.ok(Math.abs(box.y)<1);await page.locator('.workspace').evaluate(el=>el.scrollTo(0,0));await page.locator('.inspector-scroll').evaluate(el=>el.scrollTo(0,0));await seek(UI_EFFECT.posterTime,UI_EFFECT.duration);const layout=await page.evaluate(()=>({height:innerHeight,elements:['html','body','.app-shell','.sidebar','.workspace','.inspector'].map(selector=>{const el=document.querySelector(selector),r=el.getBoundingClientRect();return {selector,top:r.top,bottom:r.bottom,scrollTop:el.scrollTop};})}));assert.equal(layout.elements.find(e=>e.selector==='.app-shell').scrollTop,0);for(const e of layout.elements.slice(2)){assert.equal(e.top,72,e.selector);assert.equal(e.bottom,layout.height,e.selector);}await screenshot('gallery-desktop');return layout;
  });
  await check('search, loop filters and all categories include original vector effects',async()=>{
    const search=page.getByRole('searchbox',{name:'搜索动效',exact:true});
    for(const [query,id]of [['buterfly','critters/butterfly'],['治愈','holy/heal'],['fire throw','moves/fireball-throw']]){await search.fill(query);await page.waitForFunction(id=>document.querySelector('hy-card')?.dataset.effect===id,id);}
    await search.fill('sowrd');await page.waitForFunction(()=>document.querySelector('hy-card')?.dataset.effect==='melee/sword-slash');await search.fill('');
    await page.locator('#loop-filter select').selectOption('loop');await page.waitForFunction(n=>document.querySelectorAll('hy-card').length===n,EFFECTS.filter(e=>e.loop).length);await page.locator('#loop-filter select').selectOption('all');
    for(const category of CATEGORIES){await page.locator(`#categories hy-button[data-category="${category.id}"]`).click();const count=EFFECTS.filter(e=>e.category===category.id).length;assert.equal(await page.locator('hy-card').count(),count);if(!count)assert.match(await page.locator('#empty').innerText(),/原生迁移/);}
    await page.locator('#categories hy-button[data-category="all"]').click();await page.waitForFunction(n=>document.querySelectorAll('hy-card').length===n,EFFECTS.length);assert.match(await page.locator('#migration-status').innerText(),/756 项原创矢量/);
    return {active:EFFECTS.length,pending:0,categories:CATEGORIES.length};
  });
  await check('all 85 new effects preserve every editable parameter through cold HYA and preset imports',async()=>{
    const results=[];
    for(const effect of additions){
      await choose(effect);await page.locator('#reset').click();await generated();await ready(effect.id);
      const edits={};
      for(const p of effect.parameters){
        const value=p.key==='seed'?73:p.key==='light'?.65:p.type==='color'?'#9966bb':p.type==='boolean'?!p.default:p.type==='text'?'HYA!':p.max;edits[p.key]=value;
        if(p.type==='number'){const input=page.getByRole('spinbutton',{name:p.label+'数值',exact:true});await input.fill(String(value));await input.press('Tab');}
        else if(p.type==='color'){const input=page.locator(`hy-input[aria-label="${p.label}"] input`);await input.fill(value);await input.dispatchEvent('change');}
        else if(p.type==='text'){const input=page.getByRole('textbox',{name:p.label,exact:true});await input.fill(value);await input.press('Tab');}
        else await setSwitch(p.label,value);
      }
      await generated();await ready(effect.id);await seek(effect.posterTime,effect.duration);
      const out=await download('下载 .hya 素材',effect.id.replace('/','-')+'-edited.hya'),preset=await download('保存预设',effect.id.replace('/','-')+'-edited.preset.json'),doc=parse(out.bytes);
      assertNativeAnimation(doc);assert.equal(doc.resources.length,0);assert.deepEqual(doc.extensions[AUTHORING].parameters,compileEffect(effect,edits).parameters);assert.equal(sha(out.bytes),sha(new Uint8Array(compileEffect(effect,edits).binary)));
      await page.reload();await ready(effect.id);await importEditable(out.path);await ready(effect.id);assert.equal(sha((await download('下载 .hya 素材','cold-roundtrip.hya')).bytes),sha(out.bytes));
      await importEditable(preset.path);await ready(effect.id);assert.equal(sha((await download('下载 .hya 素材','preset-roundtrip.hya')).bytes),sha(out.bytes));
      results.push({id:effect.id,parameters:Object.keys(edits),sha256:sha(out.bytes),coldHya:true,coldPreset:true});
    }return results;
  });
  await check('two independent UI text fields and 24-character limits survive round trips',async()=>{
    await choose(UI_EFFECT);await page.locator('#reset').click();await generated();await ready(UI_EFFECT.id);
    for(const [label,value]of [['标题文字','HYA TITLE'],['显示文字','LEVEL UP!']]){const input=page.getByRole('textbox',{name:label,exact:true});assert.equal(await input.getAttribute('maxlength'),'24');await input.fill(value);await input.press('Tab');}
    await generated();await ready(UI_EFFECT.id);const out=await download('下载 .hya 素材','independent-text.hya'),p=parse(out.bytes).extensions[AUTHORING].parameters;assert.equal(p.title,'HYA TITLE');assert.equal(p.text,'LEVEL UP!');await importEditable(out.path);await ready(UI_EFFECT.id);assert.equal(await page.getByRole('textbox',{name:'标题文字',exact:true}).inputValue(),'HYA TITLE');return p;
  });
  await check('invalid inputs preserve valid data and ZIP contains all native assets',async()=>{
    await choose(UI_EFFECT);const input=page.getByRole('spinbutton',{name:'光照强度数值',exact:true});await input.fill('');
    assert.equal(await page.getByRole('button',{name:'下载 .hya 素材',exact:true}).isEnabled(),false);assert.equal(await page.getByRole('button',{name:'下载素材包',exact:true}).isEnabled(),false);
    await input.fill('1');await input.press('Tab');await generated();await ready(UI_EFFECT.id);const valid=await download('下载 .hya 素材','before-atlas-rejection.hya');
    await importFile(resolve(output,'rejected-atlas.hya'));await page.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Error'));assert.equal(sha((await download('下载 .hya 素材','after-atlas-rejection.hya')).bytes),sha(valid.bytes));
    const zip=await download('下载素材包','native-library.zip'),files=unzip(zip.bytes);assert.equal(files.size,EFFECTS.length*2+4);assert.equal(JSON.parse(files.get('catalog.json')).effects.length,EFFECTS.length);
    for(const e of EFFECTS){const doc=parse(files.get(e.id+'.hya'));assertNativeAnimation(doc);assert.equal(doc.resources.length,0);if(e.sourceMatched)assert.equal(doc.nodes[0].components[0].type,'org.haiyue.procedural-raster@1');else assert.ok(doc.nodes.some(n=>n.components?.some(c=>c.type==='org.haiyue.vector-shape@1'))&&doc.tracks.length>0);}return {entries:files.size,bytes:zip.bytes.length,sha256:sha(zip.bytes)};
  });
  await check('6 new custom silhouettes and an independent actor survive PNG HYA and preset imports',async()=>{
    const results=[];
    for(const id of [...COMPLETE_MASK_EFFECTS,'actors/ice-caster']){
      await page.goto(base+'/?effect='+encodeURIComponent(id),{waitUntil:'networkidle'});await ready(id);await page.locator('#reset').click();await generated();await ready(id);const effect=EFFECTS.find(e=>e.id===id),times=[effect.posterTime,...[.1,.2,.4,.7].map(t=>effect.duration*t)],before=[];
      for(const t of times){await seek(t,effect.duration);before.push(sha(await page.locator('#stage').screenshot()));}
      await importFile(resolve(output,'custom-actor.png'),'替换轮廓 PNG');await generated();await ready(id);await page.waitForFunction(()=>document.querySelector('#actor-name').textContent.includes('自定义'));
      let changed=false;for(const [i,t]of times.entries()){await seek(t,effect.duration);changed ||= sha(await page.locator('#stage').screenshot())!==before[i];}assert.ok(changed,id+': custom input must affect a visible phase');
      const out=await download('下载 .hya 素材',id.replace('/','-')+'-custom.hya'),preset=await download('保存预设',id.replace('/','-')+'-custom.preset.json'),doc=parse(out.bytes);assert.equal(doc.resources.length,0);assert.ok(doc.extensions[AUTHORING].actorImage.runs.length>0);
      await page.reload();await ready(id);await importEditable(out.path);await ready(id);assert.equal(sha((await download('下载 .hya 素材','custom-cold.hya')).bytes),sha(out.bytes));await importEditable(preset.path);await ready(id);assert.equal(sha((await download('下载 .hya 素材','custom-preset.hya')).bytes),sha(out.bytes));
      for(const [file,error]of [['transparent-actor.png','可见像素'],['oversize-actor.png','64 × 96']]){await importFile(resolve(output,file),'替换轮廓 PNG');await page.waitForFunction(text=>document.querySelector('#toast').textContent.includes(text),error);assert.equal(sha((await download('下载 .hya 素材','custom-after-reject.hya')).bytes),sha(out.bytes));}
      results.push({id,sha256:sha(out.bytes),visibleChange:changed,preset:true,coldHya:true,rejectedInputs:2});
    }return results;
  });
  await check('all 85 new HYA run in the independent game with isolated instances and local edited files',async()=>{
    await page.goto(base+'/consumer.html',{waitUntil:'networkidle'});await page.waitForFunction(()=>document.body.dataset.renderState==='ready'&&Number(document.body.dataset.pendingResources)===0);const results=[];
    for(const effect of additions){
      await page.locator('#effect select').selectOption(effect.id+'.hya');await page.waitForFunction(name=>document.querySelector('#status').textContent.includes(name)&&Number(document.body.dataset.pendingResources)===0&&Number(document.body.dataset.proceduralTime)>=0,effect.name);await waitWorkers(1);
      await page.getByRole('button',{name:'添加第二个实例',exact:true}).click();await page.waitForFunction(()=>document.body.dataset.instances==='2');await page.waitForFunction(t=>Number(document.body.dataset.secondVisualCount)>0&&Number(document.body.dataset.secondProceduralTime)>=t,Math.min(.1,effect.posterTime));await waitWorkers(2);
      await page.getByRole('button',{name:'移除第二个实例',exact:true}).click();await waitWorkers(1);
      const path=resolve(output,effect.id.replace('/','-')+'-edited.hya'),bytes=await readFile(path);await importFile(path,'载入本地 HYA');await page.waitForFunction(n=>document.querySelector('#effect').value==='__local__'&&document.body.dataset.renderState==='ready'&&Number(document.body.dataset.pendingResources)===0&&Number(document.body.dataset.binaryBytes)===n,bytes.length);await waitWorkers(1);results.push({id:effect.id,twoWorkers:true,secondReleased:true,localEditedHya:true});
    }return results;
  });
  await check('new custom overlays use interchangeable independent game actors',async()=>{
    await page.goto(base+'/consumer.html',{waitUntil:'networkidle'});await page.waitForFunction(()=>document.body.dataset.renderState==='ready');const results=[];
    for(const id of COMPLETE_MASK_EFFECTS){
      const path=resolve(output,id.replace('/','-')+'-custom.hya'),bytes=await readFile(path);await importFile(path,'载入本地 HYA');await page.waitForFunction(n=>document.querySelector('#effect').value==='__local__'&&Number(document.body.dataset.binaryBytes)===n&&Number(document.body.dataset.pendingResources)===0,bytes.length);
      for(const subject of ['actors/ice-caster.hya','actors/training-dummy.hya']){await page.locator('#subject select').selectOption(subject);await page.waitForFunction(file=>document.body.dataset.subject===file&&Number(document.body.dataset.subjectVisualCount)>0&&Number(document.body.dataset.subjectPending)===0,subject);await waitWorkers(2);}
      await importFile(resolve(output,'actors-ice-caster-custom.hya'),'载入角色 HYA');await page.waitForFunction(()=>document.body.dataset.subject==='__local_subject__'&&Number(document.body.dataset.subjectVisualCount)>0&&Number(document.body.dataset.subjectPending)===0);await waitWorkers(2);await screenshot(id.replace('/','-')+'-custom-game');await page.locator('#subject select').selectOption('');await waitWorkers(1);results.push({id,customEffect:true,customActor:true,subjectReleased:true});
    }return results;
  });
  await check('moves remain pure effects when Gallery actors change and expose authored hit cues',async()=>{
    const results=[];
    for(const effect of additions.filter(e=>e.category==='moves')){
      await page.goto(base+'/?effect='+encodeURIComponent(effect.id),{waitUntil:'networkidle'});await ready(effect.id);await seek(effect.posterTime,effect.duration);const pure=await download('下载 .hya 素材','pure-move.hya'),doc=parse(pure.bytes),events=doc.extensions[AUTHORING].events;assert.equal(doc.tracks.length,0);assert.ok(events.some(e=>e.type==='hit'));
      for(const actor of ['actors/ice-caster','actors/training-dummy']){await page.locator('#preview-subject select').selectOption(actor);await page.waitForFunction(()=>Number(document.body.dataset.subjectVisualCount)>0&&Number(document.body.dataset.subjectPending)===0);await seek(effect.posterTime,effect.duration);await waitWorkers(2);assert.equal(sha((await download('下载 .hya 素材','move-with-actor.hya')).bytes),sha(pure.bytes));}
      await page.locator('#preview-subject select').selectOption('');await waitWorkers(1);results.push({id:effect.id,events:events.length,pureSha256:sha(pure.bytes),actors:2});
    }return results;
  });
  await check('subject origins align feet with the skill in screen-down and world-up coordinates, including mirror',async()=>{
    const effect=EFFECTS.find(e=>e.id==='ice/ice-spikes');await page.goto(base+'/?effect='+encodeURIComponent(effect.id),{waitUntil:'networkidle'});await ready(effect.id);await page.locator('#reset').click();await generated();await ready(effect.id);const pure=await download('下载 .hya 素材','alignment-pure.hya'),doc=parse(pure.bytes),origin=doc.extensions[AUTHORING].origin;
    await page.locator('#preview-subject select').selectOption('actors/training-dummy');await page.waitForFunction(()=>Number(document.body.dataset.subjectVisualCount)>0&&Number(document.body.dataset.subjectPending)===0);const results=[];
    for(const flip of [false,true]){await setSwitch('水平镜像',flip);await seek(0,effect.duration);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));const foot=await page.locator('#canvas').evaluate(c=>new Promise(resolve=>requestAnimationFrame(()=>{const copy=document.createElement('canvas');copy.width=c.width;copy.height=c.height;const ctx=copy.getContext('2d');ctx.drawImage(c,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;let y=-1,x0=Infinity,x1=-Infinity,count=0;for(let yy=0;yy<c.height;yy++)for(let xx=0;xx<c.width;xx++){const k=(yy*c.width+xx)*4;if(d[k+3]>240&&d[k]>d[k+1]*1.2&&d[k+1]>d[k+2]*1.2){count++;if(yy>y){y=yy;x0=xx;x1=xx;}else if(yy===y){x0=Math.min(x0,xx);x1=Math.max(x1,xx);}}}resolve({y,x0,x1,count,width:c.width,height:c.height});})));assert.ok(foot.count>200);const expectedX=(flip?doc.canvas.width-origin[0]:origin[0])-.5,expectedY=origin[1]-1;assert.ok(Math.abs(foot.y-expectedY)<=1,JSON.stringify({flip,foot,expectedX,expectedY}));assert.ok(Math.abs((foot.x0+foot.x1)/2-expectedX)<=1,JSON.stringify({flip,foot,expectedX,expectedY}));assert.equal(sha((await download('下载 .hya 素材','alignment-export.hya')).bytes),sha(pure.bytes));await screenshot('subject-origin-'+flip,true);results.push({flip,foot,expectedX,expectedY});}
    await setSwitch('水平镜像',false);await page.locator('#preview-subject select').selectOption('');return results;
  });
  assert.deepEqual(report.consoleErrors,[]);assert.deepEqual(await fingerprints(),sourceHashes,'Source changed during browser QA; rebuild and rerun');assert.deepEqual(await bundleFingerprints(),bundleHashes,'Built site changed during browser QA; rerun');report.status='passed';
}catch(error){report.status='failed';report.error=String(error);console.error(error);process.exitCode=1;try{report.failureState=await page.evaluate(()=>({data:{...document.body.dataset},status:document.querySelector('#generation-status')?.textContent,toast:document.querySelector('#toast')?.textContent,gpu:document.querySelector('#gpu-message')?.textContent}));await page.screenshot({path:resolve(output,'failure.png')});}catch{}}
finally{report.finishedAt=new Date().toISOString();await writeFile(resolve(output,'report.json'),JSON.stringify(report,null,2));await context?.close();await browser?.close();await new Promise(resolve=>server.close(resolve));console.log('Native browser QA:',report.status,'Report:',resolve(output,'report.json'));}
