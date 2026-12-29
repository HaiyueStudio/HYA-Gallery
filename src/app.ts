import {COMPLETE_MASK_EFFECTS} from './complete-catalog.ts';
import {MAGIC_MASK_EFFECTS} from './magic-catalog.ts';
import {decodeHyaResourcePack,isHyaResourcePack,encodeHyaDataUri,hyaResourceSha256,type HyaResourcePack} from '@haiyue/animation-spec';
import {inspectEmbeddedMedia,normalizeAttachments,MEDIA_LIMITS,type MediaAttachment} from './media.ts';
import {HYA_PACK_OPTIONS,MAX_HYA_BYTES,MAX_PACK_BYTES} from './hya-format.ts';
import {defineButtonComponents,type HYButton} from '@haiyue/ui/button';
import {defineInputComponents,type HYInput} from '@haiyue/ui/input';
import {defineRangeComponents,type HYRange} from '@haiyue/ui/range';
import {defineSelectComponents,type HYSelect} from '@haiyue/ui/select';
import {defineSwitchComponents,type HYSwitch} from '@haiyue/ui/switch';
import {defineCardComponents} from '@haiyue/ui/card';
import {defineFormItemComponents} from '@haiyue/ui/form-item';
import {parseHya as parseAnimation} from './hya-format.ts';
import {EFFECTS,PENDING_EFFECTS,CATEGORIES,defaults,normalizeParameters,searchEffects,type Effect,type Parameters} from './catalog.ts';
import {compileEffect,presetOf,parsePreset,type Compiled} from './compiler/index.ts';
import {assertNativeAnimation} from './native-policy.ts';
import {validateActor,type ActorImage} from './compiler/actor.ts';
import {HyaPreview} from './preview.ts';
import {compileInteractive,restoreInteractive,cancelCompilation} from './compile-async.ts';
import {download} from './export.ts';
for(const define of [defineButtonComponents,defineInputComponents,defineRangeComponents,defineSelectComponents,defineSwitchComponents,defineCardComponents,defineFormItemComponents])define();
const $=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T;
const set=(id:string,value:string)=>{$(id).textContent=value;};
let exporting=false;
const disable=(id:string,value:boolean)=>$(id).toggleAttribute('disabled',value||(id==='export-all'&&exporting));
const detail=<T>(e:Event)=>(e as CustomEvent<T>).detail;
const onInput=(input:HYInput,change:(value:string)=>void)=>{input.addEventListener('input',()=>change(input.value));input.addEventListener('value-change',()=>change(input.value));};
const urlEffect=new URLSearchParams(location.search).get('effect');
const vectorCategories=new Set(EFFECTS.filter(e=>!e.sourceMatched).map(e=>e.category));
const categories=[...CATEGORIES].sort((a,b)=>Number(vectorCategories.has(b.id))-Number(vectorCategories.has(a.id)));
const actorCount=EFFECTS.filter(e=>e.category==='actors').length;
const vectorCount=EFFECTS.filter(e=>!e.sourceMatched).length;
const total=EFFECTS.length-actorCount;
let effect=EFFECTS.find(e=>e.id===urlEffect)??EFFECTS.find(e=>e.id==='swordplay/swallow-return')??EFFECTS[0],params:Parameters=defaults(effect),actor:ActorImage|undefined;
let category='all',query='',loopFilter='all',compiled:Compiled|null=null,revision=0,gpuReady=false,imported=false;
let attachments:MediaAttachment[]=[],mediaSequence=0,resourcePack:HyaResourcePack|null=null;
let importSequence=0,actorSequence=0,invalidParameters=false,loadedRevision=0;
let importedResource:{binary:ArrayBuffer;filename:string}|null=null;
let timer:ReturnType<typeof setTimeout>|undefined,toastTimer:ReturnType<typeof setTimeout>|undefined,lastTime=0,lastUi=0;
let renderFrame=0,filterKey='';
function toast(message:string):void{set('toast',message);$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3500);}
function selectOptions(id:string,options:{label:string;value:string}[],value:string):void{const el=$<HYSelect>(id);el.options=options;el.value=value;}
selectOptions('speed',[.25,.5,1,1.5,2].map(n=>({label:`${n}×`,value:String(n)})),'1');
selectOptions('loop-filter',[{label:'全部播放方式',value:'all'},{label:'循环动效',value:'loop'},{label:'单次动效',value:'once'}],'all');
selectOptions('background',[{label:'网格',value:'grid'},{label:'深色',value:'dark'},{label:'浅色',value:'light'},{label:'透明棋盘',value:'checker'}],'grid');
selectOptions('zoom',[.75,1,1.5,2].map(n=>({label:`${n}×`,value:String(n)})),'1');
selectOptions('preview-subject',[{label:'纯特效',value:''},...EFFECTS.filter(e=>e.category==='actors').map(e=>({label:e.name,value:e.id}))],'');
selectOptions('category-filter',[{label:`全部分类（${EFFECTS.length}）`,value:'all'},...categories.map(c=>({label:c.name,value:c.id}))],'all');
set('effect-total',String(total));set('migration-status',`${vectorCount} 项原创矢量 · ${total-vectorCount} 项像素特效 · ${actorCount} 项独立角色 / 靶子`);set('library-description',`${total} 项特效 · ${actorCount} 项角色素材`);
const preview=new HyaPreview($<HTMLCanvasElement>('canvas'));
function syncSubject():void{const id=$<HYSelect>('preview-subject').value;preview.setSubject(id?compileEffect(EFFECTS.find(e=>e.id===id)!,{},id==='actors/ice-caster'?actor:undefined).binary:null);document.body.dataset.subject=id;}
$('preview-subject').addEventListener('value-change',syncSubject);
function setRenderError(message:string):void{$('gpu-message').hidden=false;set('gpu-message',`预览不可用：${message}`);document.body.dataset.renderState='error';}
preview.onError=setRenderError;
preview.onFrame=(time,duration,playing)=>{
  const wrapped=time<lastTime;for(const cue of compiled?.cues??[])if((!wrapped&&cue.time>lastTime&&cue.time<=time)||(wrapped&&cue.time<=time)){
    window.dispatchEvent(new CustomEvent('hya-cue',{detail:{effectId:effect.id,...cue}}));document.querySelectorAll<HTMLElement>('.cue').forEach(el=>el.classList.toggle('active',el.dataset.type===cue.type));
  }
  lastTime=time;document.body.dataset.time=time.toFixed(3);document.body.dataset.audioStats=JSON.stringify(preview.audio.stats);
  const now=performance.now();if(now-lastUi<70)return;lastUi=now;
  $<HYRange>('timeline').value=time;set('time',`${time.toFixed(2)} / ${duration.toFixed(2)} s`);$<HYButton>('play').icon=playing?'Ⅱ':'▷';$<HYButton>('play').setAttribute('aria-label',playing?'暂停预览':'播放预览');
    if(preview.player){if(document.body.dataset.renderState!=='error'){const pending=preview.player.runtimeStats.pendingResourceCount>0;$('gpu-message').hidden=!pending;if(pending)set('gpu-message','正在准备原生动效…');}document.body.dataset.proceduralPending=String(preview.player.runtimeStats.proceduralPendingCount??0);document.body.dataset.proceduralTime=String(preview.player.runtimeStats.proceduralFrameTime??-1);document.body.dataset.previewRevision=String(loadedRevision);document.body.dataset.pendingResources=String(preview.player.runtimeStats.pendingResourceCount);document.body.dataset.subjectVisualCount=String(preview.subjectPlayer?.runtimeStats.visualCount??0);document.body.dataset.subjectPending=String(preview.subjectPlayer?.runtimeStats.pendingResourceCount??0);document.body.dataset.visualCount=String(preview.player.runtimeStats.visualCount);document.body.dataset.unsupported=String(preview.player.runtimeStats.unsupportedComponentCount);const origin=preview.originPosition();if(origin){$('origin').style.left=origin[0]+'px';$('origin').style.top=origin[1]+'px';}}
};
const icons:Record<string,string>={all:'▦',swordplay:'╳',armory:'⚔',detonation:'✹',rites:'✡',guardian:'✚',petals:'✿',forge:'♨',polar:'❅',ocean:'≋',tectonic:'▲',tempest:'ϟ',cosmos:'✧',specters:'◉',barrage:'➶',machines:'⬡',scrolls:'❖',auras:'◎',relics:'◆',melee:'╱',fire:'♧',ice:'❄',actors:'♙',weather:'☂',ui:'✦',transitions:'◧',moves:'◎',explosions:'✺',water:'≋',lightning:'ϟ',scifi:'⬡',impacts:'✶',projectiles:'➝',spawn:'↟',arcane:'⌘',holy:'✚',shadow:'◉',status:'◌',nature:'❧',pickups:'◆',critters:'⋈'};
function renderCategories():void{
  $('categories').replaceChildren();for(const c of [{id:'all',name:'全部素材'},...categories]){
    const button=document.createElement('hy-button') as HYButton;button.className='category'+(category===c.id?' active':'');button.setAttribute('aria-pressed',String(category===c.id));button.dataset.category=c.id;button.innerHTML=`<span class="cat-icon">${icons[c.id]??'◇'}</span><span>${c.name}</span><span class="cat-count">${c.id==='all'?EFFECTS.length:EFFECTS.filter(e=>e.category===c.id).length}</span>`;
    button.addEventListener('click',()=>{category=c.id;$<HYSelect>('category-filter').value=category;renderCategories();renderCards();});$('categories').append(button);
  }
}
function renderCards():void{
  const key=JSON.stringify([query,category,loopFilter]),grid=$('cards');
  if(key===filterKey){
    for(const el of grid.querySelectorAll<HTMLElement>('.selected,[data-effect="'+effect.id+'"]')){
      const active=el.dataset.effect===effect.id;
      el.classList.toggle('selected',active);el.setAttribute('aria-pressed',String(active));
    }
    return;
  }
  filterKey=key;
  cancelAnimationFrame(renderFrame);
  const list=searchEffects(query,category,loopFilter);$('cards').replaceChildren();set('result-count',`${list.length} 项素材`);$('empty').hidden=list.length>0;set('empty','没有匹配的动效');if(!list.length&&PENDING_EFFECTS.some(e=>e.category===category))set('empty','该分类正在原生迁移，图集版本已停止交付');
  // A cross-section for the first screen. Library and pack order stay stable.
  if(!query.trim()&&category==='all'){
    const picks=['swordplay/swallow-return','cosmos/planet-cradle','scrolls/painted-dragon','tempest/lightning-strike',
      'specters/puppet-master','guardian/blessing','ocean/sea-dragon','armory/folding-moon','forge/heartfire',
      'melee/sword-slash','barrage/peacock-fan','machines/launch-bay','polar/polar-rift','critters/butterfly',
      'petals/thousand-petals','auras/starlight-ward','rites/luminous-crane','relics/gem-vault','detonation/fusion-star','tectonic/desert-sunset'];
    const rank=new Map(picks.map((id,i)=>[id,i]));
    list.sort((a,b)=>(rank.get(a.id)??999)-(rank.get(b.id)??999));
  }
  let cursor=0;
  function appendBatch(){
    const block=document.createDocumentFragment();
    const end=Math.min(cursor+48,list.length);
    for(;cursor<end;cursor++){
      const e=list[cursor];
      const card=document.createElement('hy-card');card.className='effect-card'+(effect.id===e.id?' selected':'');card.setAttribute('hoverable','');card.setAttribute('role','button');card.setAttribute('aria-label',`选择${e.name}`);card.setAttribute('aria-pressed',String(effect.id===e.id));card.tabIndex=0;card.dataset.effect=e.id;
      const url=new URL(`./assets/${e.id}.svg`,document.baseURI).href;
      card.innerHTML=`<div slot="cover" class="card-image${e.sourceMatched?'':' vector'}"><img decoding="async" src="${url}" alt="${e.name}关键帧" loading="lazy"><span>${e.loop?'循环':'单次'}</span></div><div class="card-description"><strong>${e.name}</strong><span>${e.english}</span><small>${e.categoryName} <i>·</i> ${e.duration.toFixed(1)}s</small></div>`;
      const select=()=>selectEffect(e);card.addEventListener('click',select);card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select();}});block.append(card);
    }
    grid.append(block);
    if(cursor<list.length)renderFrame=requestAnimationFrame(appendBatch);
  }
  appendBatch();
}
function readSaved(e:Effect):void{
  try{const text=localStorage.getItem(`hya-preset:${e.id}`);if(text){const p=parsePreset(JSON.parse(text));params=normalizeParameters(e,p.parameters);actor=p.actorImage?validateActor(p.actorImage):undefined;attachments=normalizeAttachments(p.attachments);}}
  catch{params=defaults(e);actor=undefined;attachments=[];}
}
function selectEffect(e:Effect,provided?:Parameters,providedActor?:ActorImage,providedMedia?:readonly MediaAttachment[],loaded?:Compiled):void {
  const nextMedia=normalizeAttachments(providedMedia);
  clearTimeout(timer);revision++;importSequence++;actorSequence++;mediaSequence++;
  effect=e;params=provided??defaults(e);actor=providedActor;attachments=nextMedia;if(!provided)readSaved(e);imported=false;importedResource=null;invalidParameters=false;
  const url=new URL(location.href);url.searchParams.set('effect',e.id);history.replaceState(null,'',url);
  renderDetails();renderCards();if(loaded)commitCompiled(loaded,revision);else generate();
}
function renderDetails():void{
  $('media-tools').hidden=false;renderMedia();disable('reset',false);disable('save-preset',false);disable('copy-preset',false);
  const mode=$('parameters').previousElementSibling?.querySelector('span');if(mode)mode.textContent='修改后自动生成';
  set('selected-name',effect.name);set('selected-english',effect.english);set('stage-id',effect.id);set('detail-name',effect.name);set('detail-category',effect.categoryName);set('detail-description',effect.description);set('duration',`${effect.duration.toFixed(2)} s`);set('loop-label',effect.loop?'循环':'单次');$('effect-dot').style.background=effect.color;
  $('actor-tools').hidden=!['ice/freeze','actors/ice-caster','lightning/electrified','lightning/charge-up','lightning/thunderclap','shadow/curse','shadow/life-steal',...MAGIC_MASK_EFFECTS,...COMPLETE_MASK_EFFECTS].includes(effect.id);set('actor-name',actor?'已使用自定义角色像素':effect.id!=='actors/ice-caster'?'默认轮廓 · 不包含角色底图':'独立角色 · 可替换 PNG');
  $('parameters').replaceChildren();
  for(const parameter of effect.parameters){
    const field=document.createElement('hy-form-item');field.setAttribute('label',parameter.label);const row=document.createElement('div');row.className='parameter-control';
    if(parameter.type==='number'){
      const range=document.createElement('hy-range') as HYRange;range.setAttribute('aria-label',parameter.label);range.min=parameter.min!;range.max=parameter.max!;range.step=parameter.step??1;range.value=params[parameter.key] as number;
      const number=document.createElement('hy-input') as HYInput;number.type='number';number.setAttribute('aria-label',`${parameter.label}数值`);number.setAttribute('min',String(parameter.min));number.setAttribute('max',String(parameter.max));number.setAttribute('step',String(parameter.step??1));number.value=String(params[parameter.key]);number.className='number-input';
      const change=(value:number)=>{if(!Number.isFinite(value))return;const unchanged=Object.is(params[parameter.key],value);params[parameter.key]=value;range.value=value;number.value=String(value);if(!unchanged)schedule();};range.addEventListener('value-input',event=>change(detail<{value:number}>(event).value));onInput(number,value=>{if(value.trim()===''){params[parameter.key]='';invalidParameters=true;revision++;cancelCompilation();compiled=null;disable('export-hya',true);disable('export-all',true);set('generation-status','请输入有效数值');clearTimeout(timer);return;}change(Number(value));});number.addEventListener('focusout',()=>{const value=Number(number.value);if(Number.isFinite(value)&&number.value.trim()!=='')change(Math.max(parameter.min!,Math.min(parameter.max!,value)));});row.append(range,number);
    } else if(parameter.type==='color'){
      const input=document.createElement('hy-input') as HYInput;input.type='color';input.value=params[parameter.key] as string;input.setAttribute('aria-label',parameter.label);const value=document.createElement('span');value.className='color-hex';value.textContent=input.value.toUpperCase();onInput(input,v=>{if(params[parameter.key]===v)return;params[parameter.key]=v;value.textContent=v.toUpperCase();schedule();});row.append(input,value);
    } else if(parameter.type==='boolean'){
      const input=document.createElement('hy-switch') as HYSwitch;input.checked=Boolean(params[parameter.key]);input.setAttribute('aria-label',parameter.label);input.addEventListener('checked-change',event=>{params[parameter.key]=detail<{checked:boolean}>(event).checked;schedule();});row.append(input);
    } else {
      const input=document.createElement('hy-input') as HYInput;input.value=params[parameter.key] as string;input.setAttribute('aria-label',parameter.label);input.setAttribute('maxlength',String(parameter.maxLength??12));onInput(input,value=>{if(params[parameter.key]===value)return;params[parameter.key]=value;schedule();});row.append(input);
    }
    field.append(row);$('parameters').append(field);
  }
}
function commitCompiled(next:Compiled,request:number,started=performance.now()):void{
    document.body.dataset.compileState='idle';
    if(gpuReady){preview.load(next.binary,true);loadedRevision=request;document.body.dataset.renderState='ready';}compiled=next;params={...next.parameters};lastTime=0;invalidParameters=false;
    set('file-size',`${(next.binary.byteLength/1024).toFixed(1)} KB`);set('generation-status',`已生成 · ${(performance.now()-started).toFixed(0)} ms`);disable('export-hya',false);disable('export-all',false);disable('save-preset',false);disable('copy-preset',false);
    $<HYRange>('timeline').max=next.document.duration;
    set('duration',`${next.document.duration.toFixed(2)} s`);
    set('canvas-size',`${next.document.canvas.width} × ${next.document.canvas.height}`);set('representation-tag',attachments.length?'原生动效 · 附加媒体':effect.category==='actors'?'独立角色素材':effect.nativeBackend?(effect.id==='fire/flamethrower'&&Number(next.parameters.tipBlend)>0?'原生还原 · 末端优化':'原版原生还原'):'原创矢量特效');
    set('resource-info',(attachments.length?`${attachments.length} 项附加媒体 · HYA v3 字节池\n`:'')+(effect.nativeBackend?`实时程序化绘制 · ${effect.loop?'完整循环':'完整单次动效'}\n自包含 HYA，不含图片帧序列`:`${next.document.nodes.length} 个节点 · ${next.document.tracks?.length??0} 条轨道\n自包含 HYA，无外部图片或字体`));
    $('cues').innerHTML=next.cues.length?`<div class="section-label">招式时序</div>${next.cues.map(c=>`<span class="cue" data-type="${c.type}"><i></i>${c.label}<small>${c.time.toFixed(2)}s</small></span>`).join('')}`:'';
    document.body.dataset.resourceMode='editable';document.body.dataset.compiledEffect=effect.id;document.body.dataset.binaryBytes=String(next.binary.byteLength);document.body.dataset.parameters=JSON.stringify(next.parameters);document.body.dataset.generationRevision=String(revision);
}
function schedule():void{revision++;cancelCompilation();compiled=null;imported=false;importedResource=null;invalidParameters=false;set('generation-status','参数已修改，正在重新生成…');disable('export-hya',true);disable('export-all',true);clearTimeout(timer);timer=setTimeout(generate,160);}
async function generate():Promise<void>{
  clearTimeout(timer);const request=++revision;const started=performance.now();
  compiled=null;document.body.dataset.compileState='working';set('generation-status','正在生成素材…');disable('export-hya',true);disable('export-all',true);disable('save-preset',true);disable('copy-preset',true);
  try{
    const next=await compileInteractive(effect,{...params},actor,attachments);if(request!==revision)return;document.body.dataset.compileState='idle';
    commitCompiled(next,request,started);
  }catch(error){if(request!==revision)return;document.body.dataset.compileState='idle';compiled=null;invalidParameters=true;disable('export-hya',true);disable('export-all',true);set('generation-status',String(error));toast(String(error));}
}
onInput($<HYInput>('search'),value=>{query=value;renderCards();});
$('search').addEventListener('search',()=>{query=$<HYInput>('search').value;renderCards();});
$('loop-filter').addEventListener('value-change',event=>{loopFilter=detail<{value:string}>(event).value;renderCards();});
$('category-filter').addEventListener('value-change',event=>{category=detail<{value:string}>(event).value;renderCategories();renderCards();});
$('clear-search').addEventListener('click',()=>{query='';category='all';loopFilter='all';$<HYInput>('search').value='';$<HYSelect>('loop-filter').value='all';$<HYSelect>('category-filter').value='all';renderCategories();renderCards();});
$('play').addEventListener('click',()=>preview.playPause());$('restart').addEventListener('click',()=>{lastTime=0;preview.restart();});$('step').addEventListener('click',()=>{const t=(preview.player?.currentTime??0)+1/30;lastTime=t;preview.seek(t);});
$('timeline').addEventListener('value-input',event=>{const t=detail<{value:number}>(event).value;lastTime=t;preview.seek(t);});
$('speed').addEventListener('value-change',event=>{preview.speed=Number(detail<{value:string}>(event).value);preview.player?.setSpeed(preview.speed);preview.subjectPlayer?.setSpeed(preview.speed);});
$('zoom').addEventListener('value-change',event=>{preview.scale=Number(detail<{value:string}>(event).value);preview.setTransform();});
$('flip').addEventListener('checked-change',event=>{preview.flip=detail<{checked:boolean}>(event).checked;preview.setTransform();});
$('repeat').addEventListener('checked-change',event=>{preview.repeat=detail<{checked:boolean}>(event).checked;if(preview.player)preview.player.loop=preview.repeat;});
$('show-origin').addEventListener('checked-change',event=>$('origin').hidden=!detail<{checked:boolean}>(event).checked);
$('background').addEventListener('value-change',event=>$('stage').dataset.background=detail<{value:string}>(event).value);
$('reset').addEventListener('click',()=>{actorSequence++;params=defaults(effect);actor=undefined;attachments=[];mediaSequence++;try{localStorage.removeItem(`hya-preset:${effect.id}`);}catch{}renderDetails();generate();});
$('export-hya').addEventListener('click',()=>{if(importedResource){download(importedResource.filename,importedResource.binary,'application/vnd.haiyue.animation');toast('已原样导出导入的 HYA');return;}if(!compiled){toast('请等待当前参数生成成功');return;}download(effect.id.split('/')[1]+'.hya',compiled.binary,'application/vnd.haiyue.animation');toast('已导出当前参数的 HYA 素材');});
$('save-preset').addEventListener('click',()=>{if(!compiled){toast('请先生成有效参数');return;}try{localStorage.setItem(`hya-preset:${effect.id}`,JSON.stringify(presetOf(compiled)));}catch{toast('浏览器无法保存预设，已提供文件下载');}download(effect.id.split('/')[1]+'.preset.json',JSON.stringify(presetOf(compiled),null,2),'application/json');toast('预设已保存，可重新导入');});
$('copy-preset').addEventListener('click',async()=>{if(!compiled)return;try{await navigator.clipboard.writeText(JSON.stringify(presetOf(compiled),null,2));toast('已复制参数');}catch{toast('剪贴板不可用，请使用保存预设');}});
async function prebuiltLibrary(format:'zip'|'hyap'):Promise<ArrayBuffer|null>{
  // A static host may return HTTP 204 or its HTML entry point for an
  // unavailable archive. Rebuild locally instead of saving an empty file.
  try{
    const response=await fetch('./assets/library.'+format);
    if(response.status!==200)return null;
    const bytes=await response.arrayBuffer();
    if(format==='hyap')return isHyaResourcePack(bytes)?bytes:null;
    if(bytes.byteLength<22)return null;
    const view=new DataView(bytes),end=bytes.byteLength-22;
    return view.getUint32(0,true)===0x04034b50&&view.getUint32(end,true)===0x06054b50&&
      view.getUint16(end+10,true)===EFFECTS.length*2+4?bytes:null;
  }catch{return null}
}
async function exportLibrary(format:'zip'|'hyap'){
  if(exporting||invalidParameters)return;
  exporting=true;disable('export-all',true);disable('export-pack',true);
  let worker:Worker|undefined;
  try{
    if(!compiled&&!imported)await generate();
    if(!compiled&&!imported)throw Error('当前参数无效，请先修正后导出');
    const current=compiled;
    const filename='hya-gallery-library.'+format;
    const mime=format==='zip'?'application/zip':'application/vnd.haiyue.resource-pack';
    const edited=current&&(current.actorImage||current.attachments?.length||
      JSON.stringify(current.parameters)!==JSON.stringify(defaults(current.effect)));
    let bytes=edited?null:await prebuiltLibrary(format);
    if(!bytes){
      toast(edited?'正在打包素材，将包含当前已生成的修改':'正在本地生成素材包');
      const job=worker=new Worker(new URL('./export-worker.js',document.baseURI),{type:'module'});
      bytes=await new Promise<ArrayBuffer>((resolve,reject)=>{
        job.onmessage=({data})=>data.error?reject(Error(data.error)):resolve(data.bytes);
        job.onerror=e=>reject(Error(e.message||'打包进程启动失败'));
        job.postMessage({current:edited?current:null,format});
      });
    }
    download(filename,bytes,mime);
    toast('已导出 '+EFFECTS.length+' 项素材');
  }catch(error){toast(String(error))}
  finally{
    worker?.terminate();exporting=false;
    disable('export-all',invalidParameters||(!imported&&!compiled));
    disable('export-pack',false);
  }
}
$('export-all').addEventListener('click',()=>void exportLibrary('zip'));
$('export-pack').addEventListener('click',()=>void exportLibrary('hyap'));
$('sound').addEventListener('checked-change',event=>{const enabled=detail<{checked:boolean}>(event).checked;void preview.setSound(enabled).catch(error=>{$<HYSwitch>('sound').checked=false;toast(String(error));});});
$('import').addEventListener('click',()=>$<HTMLInputElement>('file-input').click());
$('file-input').addEventListener('change',async()=>{const input=$<HTMLInputElement>('file-input'),file=input.files?.[0];input.value='';if(!file)return;
  clearTimeout(timer);cancelCompilation();revision++;const sequence=++importSequence;actorSequence++;
  try{const jsonFile=/\.json$/i.test(file.name),limit=jsonFile?MEDIA_LIMITS.maxPresetBytes:/\.hyap$/i.test(file.name)?MAX_PACK_BYTES:MAX_HYA_BYTES;if(file.size>limit)throw new Error(jsonFile?'预设上限为 48 MiB':'单个 HYA 上限为 32 MiB，共享包上限为 64 MiB');const bytes=await file.arrayBuffer();if(sequence!==importSequence)return;
    if(jsonFile){
      const preset=parsePreset(JSON.parse(new TextDecoder().decode(bytes))),e=EFFECTS.find(e=>e.id===preset.effectId);if(!e)throw new Error('预设的动效尚未加入本素材库');selectEffect(e,normalizeParameters(e,preset.parameters),preset.actorImage?validateActor(preset.actorImage):undefined,preset.attachments);toast('已载入预设');return;
    }
    if(isHyaResourcePack(bytes)){const next=decodeHyaResourcePack(bytes,HYA_PACK_OPTIONS);if(!next.entries.length)throw Error('共享资源包为空');await acceptHyaBytes(next.read(next.entries[0]),next.entries[0]+'.hya',sequence);resourcePack=next;selectOptions('pack-entry',next.entries.map(value=>({label:value,value})),next.entries[0]);$('pack-tools').hidden=false;toast(`已载入共享包 · ${next.entries.length} 项 · ${next.blobCount} 个共享字节块`);return;}
    await acceptHyaBytes(bytes,file.name,sequence);
  }catch(error){if(sequence!==importSequence)return;toast(String(error));if(!compiled&&!imported&&!invalidParameters)generate();}
});
async function acceptHyaBytes(bytes:ArrayBuffer,filename:string,sequence:number):Promise<void>{
    const parsed=parseAnimation(bytes);assertNativeAnimation(parsed);const editable=await restoreInteractive(bytes);if(sequence!==importSequence)return;
    if(editable){selectEffect(editable.effect,editable.parameters,editable.actorImage,editable.attachments,editable);toast('已重载实际 HYA，并恢复可编辑参数');return;}
    if(!gpuReady)throw new Error('当前设备无法预览导入的 HYA');preview.load(bytes);compiled=null;imported=true;invalidParameters=false;lastTime=0;importedResource={binary:bytes,filename:filename};
    set('selected-name',parsed.name??filename);set('selected-english','导入的 HYA');set('representation-tag','导入 HYA');set('canvas-size',`${parsed.canvas.width} × ${parsed.canvas.height}`);set('stage-id',filename);set('detail-name',parsed.name??filename);set('detail-category','导入资源');set('detail-description','此资源以原始二进制播放和导出。选择库内素材可继续编辑创作参数。');set('duration',`${parsed.duration.toFixed(2)} s`);set('loop-label',parsed.endBehavior==='loop'?'循环':'单次');set('file-size',`${(bytes.byteLength/1024).toFixed(1)} KB`);set('resource-info',`${parsed.nodes.length} 个节点 · ${parsed.tracks.length} 条轨道\n原始 HYA · 未更改文件内容`);
    $('media-tools').hidden=true;$('parameters').replaceChildren();const mode=$('parameters').previousElementSibling?.querySelector('span');if(mode)mode.textContent='外部资源只读';$('actor-tools').hidden=true;$('cues').replaceChildren();$<HYRange>('timeline').max=parsed.duration;disable('reset',true);disable('save-preset',true);disable('copy-preset',true);disable('export-hya',false);disable('export-all',false);
    document.body.dataset.resourceMode='external';document.body.dataset.compiledEffect='';document.body.dataset.parameters='{}';document.body.dataset.binaryBytes=String(bytes.byteLength);set('generation-status','原始 HYA 已载入，可原样导出');toast('已载入自包含 HYA');
}
$('pack-entry').addEventListener('value-change',()=>{if(!resourcePack)return;const id=$<HYSelect>('pack-entry').value,sequence=++importSequence;void acceptHyaBytes(resourcePack.read(id),id.split('/').at(-1)+'.hya',sequence).catch(error=>toast(String(error)));});
$('close-pack').addEventListener('click',()=>{resourcePack=null;$('pack-tools').hidden=true;});
$('upload-actor').addEventListener('click',()=>$<HTMLInputElement>('actor-input').click());
$('reset-actor').addEventListener('click',()=>{actorSequence++;actor=undefined;renderDetails();generate();});
$('actor-input').addEventListener('change',async()=>{const input=$<HTMLInputElement>('actor-input'),file=input.files?.[0];input.value='';if(!file)return;
  const sequence=++actorSequence,selectedId=effect.id;
  try{if(file.size>2*1024*1024)throw new Error('角色 PNG 上限为 2 MB');const bitmap=await createImageBitmap(file);try{if(sequence!==actorSequence||selectedId!==effect.id||imported)return;if(bitmap.width>64||bitmap.height>96)throw new Error('角色图片上限为 64 × 96 像素');const canvas=document.createElement('canvas');canvas.width=bitmap.width;canvas.height=bitmap.height;const ctx=canvas.getContext('2d')!;ctx.drawImage(bitmap,0,0);const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;const runs:ActorImage['runs']=[];
    for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){const i=(y*canvas.width+x)*4;if(data[i+3]<128)continue;const color='#'+[data[i],data[i+1],data[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('');const last=runs.at(-1);if(last&&last.y===y&&last.x+last.w===x&&last.color===color)last.w++;else runs.push({x,y,w:1,h:1,color});}
    const candidate=validateActor({width:canvas.width,height:canvas.height,runs});compileEffect(effect,params,candidate);actor=candidate;renderDetails();generate();toast(effect.id!=='actors/ice-caster'?'已用新角色轮廓生成技能素材':'已生成独立角色素材');}finally{bitmap.close();}
  }catch(error){if(sequence===actorSequence)toast(String(error));}
});

function renderMedia():void{
 set('media-count',attachments.length+' 项');$('media-list').replaceChildren();
 for(const attachment of attachments){
  const row=document.createElement('div');row.className='media-item';row.dataset.media=attachment.id;const name=document.createElement('strong');name.textContent=attachment.name;row.append(name);
  const sample=document.createElement(attachment.kind==='image'?'img':'audio') as HTMLImageElement|HTMLAudioElement;sample.src=attachment.uri;if(sample instanceof HTMLAudioElement){sample.controls=true;sample.preload='metadata';}else sample.alt=attachment.name;row.append(sample);
  const update=(value:Partial<MediaAttachment>)=>{const current=attachments.find(a=>a.id===attachment.id);if(!current||Object.entries(value).every(([key,next])=>Object.is((current as unknown as Record<string,unknown>)[key],next)))return;attachments=attachments.map(a=>a.id===attachment.id?{...a,...value}:a);schedule();};
  const field=(label:string,control:HTMLElement)=>{const item=document.createElement('hy-form-item');item.setAttribute('label',label);item.append(control);row.append(item);};
  if(attachment.kind==='audio'){
   const gain=document.createElement('hy-range') as HYRange;gain.min=0;gain.max=1;gain.step=.05;gain.value=attachment.volume??1;gain.setAttribute('aria-label',attachment.name+' 音量');gain.addEventListener('value-input',event=>update({volume:detail<{value:number}>(event).value}));field('音量',gain);
   const loop=document.createElement('hy-switch') as HYSwitch;loop.checked=attachment.loop??false;loop.setAttribute('aria-label',attachment.name+' 循环');loop.addEventListener('checked-change',event=>update({loop:detail<{checked:boolean}>(event).checked}));field('循环播放',loop);
   const profile=document.createElement('hy-select') as HYSelect;profile.options=[{label:'短音效 · 共享解码缓存',value:'buffer'},{label:'长音频 · 媒体流',value:'stream'}];profile.value=attachment.playbackProfile??'buffer';profile.setAttribute('aria-label',attachment.name+' 播放模式');profile.addEventListener('value-change',()=>update({playbackProfile:profile.value as 'buffer'|'stream'}));field('播放模式',profile);
   const start=document.createElement('hy-input') as HYInput;start.type='number';start.value=String(attachment.start??0);start.setAttribute('aria-label',attachment.name+' 开始时间');start.setAttribute('min','0');start.setAttribute('max',String(effect.duration));start.setAttribute('step','.05');onInput(start,value=>update({start:value.trim()?Number(value):NaN}));field('开始时间（秒）',start);
  }
  const remove=document.createElement('hy-button');remove.setAttribute('label','移除 '+attachment.name);remove.addEventListener('click',()=>{attachments=attachments.filter(a=>a.id!==attachment.id);renderMedia();schedule();});row.append(remove);$('media-list').append(row);
 }
}
$('upload-media').addEventListener('click',()=>$<HTMLInputElement>('media-input').click());
$('media-input').addEventListener('change',async()=>{
 const input=$<HTMLInputElement>('media-input'),files=Array.from(input.files??[]);input.value='';if(!files.length)return;const sequence=++mediaSequence,selected=effect.id;
 try{const added:MediaAttachment[]=[];for(const file of files){if(file.size>MEDIA_LIMITS.maxResourceBytes)throw Error('单项素材上限为 16 MiB');const bytes=new Uint8Array(await file.arrayBuffer()),mime=file.type||({'wav':'audio/wav','mp3':'audio/mpeg','ogg':'audio/ogg','flac':'audio/flac','png':'image/png','jpg':'image/jpeg','webp':'image/webp'} as Record<string,string>)[file.name.split('.').at(-1)!.toLowerCase()];if(!mime)throw Error('无法识别文件类型');const uri=encodeHyaDataUri(bytes,mime),info=inspectEmbeddedMedia(uri);if(info.kind==='image'){const bitmap=await createImageBitmap(file);bitmap.close();}added.push({id:'media-'+crypto.randomUUID(),name:file.name,kind:info.kind,uri,digest:hyaResourceSha256(bytes),...(info.kind==='image'?{width:info.width,height:info.height}:{volume:1,loop:false,playbackProfile:info.decodedBytes&&info.decodedBytes>32*1024*1024?'stream':'buffer',start:0})});}
 const next=normalizeAttachments([...attachments,...added]);if(sequence!==mediaSequence||selected!==effect.id||imported)return;compileEffect(effect,params,actor,next);attachments=next;renderMedia();schedule();toast('已添加素材；HYA 和预设会一起保存');
 }catch(error){if(sequence===mediaSequence)toast(String(error));}
});

document.addEventListener('keydown',event=>{if(event.key==='/'&&!['INPUT','TEXTAREA'].includes((event.composedPath()[0] as HTMLElement)?.tagName)){event.preventDefault();$<HYInput>('search').focus();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)preview.engine.stop();else if(gpuReady)preview.engine.run();});
window.addEventListener('pagehide',()=>{clearTimeout(timer);cancelCompilation();preview.dispose();cancelAnimationFrame(renderFrame);},{once:true});
readSaved(effect);renderCategories();renderDetails();renderCards();
void generate();
if(PENDING_EFFECTS.some(e=>e.id===urlEffect))toast('该动效正在原生迁移，图集版已停止交付');
void preview.init().then(()=>{gpuReady=true;$('gpu-message').hidden=true;document.body.dataset.renderState='ready';if(compiled&&!imported){preview.load(compiled.binary);loadedRevision=revision;}}).catch(error=>setRenderError(String(error)));
