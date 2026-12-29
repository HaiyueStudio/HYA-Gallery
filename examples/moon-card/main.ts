import {Camera2D,Entity,HaiyueEngine,Transform2D} from '@haiyue/engine';
import {parseAnimation} from '@haiyue/animation-spec';
import {Animation2DComponent, Animation2DSystem, Animation2DRenderSystem,
  createAnimationShaderEffects, type AnimationShaderEffect} from '@haiyue/extensions/animation';

const canvas=document.querySelector('canvas')!;
const statusLine=document.querySelector('output')!;
const pause=document.querySelector<HTMLButtonElement>('#pause')!;
const focus=document.querySelector<HTMLButtonElement>('#focus')!;
const screen=document.querySelector<HTMLButtonElement>('#screen')!;
const levels=document.querySelectorAll<HTMLButtonElement>('[data-level]');
const lifetime=new AbortController();
const {signal}=lifetime;
const engine=new HaiyueEngine({canvas,msaaSamples:1,devicePixelRatio:Math.min(devicePixelRatio,2),
  renderProfile:'simple',timestampQuery:false,alphaMode:'premultiplied',clearColor:{r:0,g:0,b:0,a:0}});
let shaders:ReturnType<typeof createAnimationShaderEffects>|undefined;
let effect:AnimationShaderEffect|undefined, player:Animation2DComponent|undefined;
let level=5, drag:number | undefined, returnFrame=0, blend=0, yaw=0, pitch=0;

function fail(error:unknown){
  if(signal.aborted)return;
  console.error(error);
  statusLine.textContent=navigator.gpu?'卡牌加载失败，请检查 WebGPU 和本地素材。':'请使用支持 WebGPU 的浏览器，通过 localhost 或 HTTPS 打开。';
  statusLine.hidden=false;
  document.body.dataset.failed='true';
}
function dispose(){
  if(signal.aborted)return;
  lifetime.abort();
  cancelAnimationFrame(returnFrame);
  engine.destroy();
  shaders?.dispose();
  effect=undefined;
}
function selectLevel(n:number){
  level=n;
  for(const button of levels)button.setAttribute('aria-pressed',String(Number(button.dataset.level)===n));
  effect?.applyPreset(n+'级');
}
function toggle(){
  if(!player)return;
  if(player.playing)player.pause();else player.play();
  pause.setAttribute('aria-label',player.playing?'暂停':'播放');
  pause.title=pause.getAttribute('aria-label')!;
  document.body.classList.toggle('paused',!player.playing);
}
function solo(){
  const clean=document.body.classList.toggle('clean');
  focus.setAttribute('aria-pressed',String(clean));
  focus.title=clean?'退出纯净预览':'纯净预览';
}
function move(e:PointerEvent){
  if(e.pointerId!==drag||!effect)return;
  const rect=canvas.getBoundingClientRect();
  yaw=Math.max(-.66,Math.min(.66,((e.clientX-rect.left)/rect.width-.5)*1.67));
  pitch=Math.max(-.42,Math.min(.42,((e.clientY-rect.top)/rect.height-.5)*1.04));
  effect.setMouse(yaw,pitch,blend);
}
function release(e:PointerEvent){
  if(e.pointerId!==drag)return;
  drag=undefined;
  const start=performance.now(),from=blend;
  function relax(now:number){
    const progress=Math.max(0,Math.min((now-start)/620,1));
    blend=from*(1-progress*progress*(3-2*progress));
    effect?.setMouse(yaw,pitch,blend);
    if(progress<1)returnFrame=requestAnimationFrame(relax);
  }
  returnFrame=requestAnimationFrame(relax);
}
function setupInput(){
  for(const button of levels)button.addEventListener('click',()=>selectLevel(Number(button.dataset.level)),{signal});
  pause.addEventListener('click',toggle,{signal});
  focus.addEventListener('click',solo,{signal});
  screen.hidden=!document.fullscreenEnabled;
  screen.addEventListener('click',async()=>{
    try {if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
    catch {screen.hidden=true;}
  },{signal});
  document.addEventListener('fullscreenchange',()=>{
    screen.title=document.fullscreenElement?'退出全屏':'全屏';
    screen.setAttribute('aria-label',screen.title);
  },{signal});
  canvas.addEventListener('pointerdown',e=>{
    if(!effect||drag!==undefined||e.button!==0)return;
    e.preventDefault();
    cancelAnimationFrame(returnFrame);
    canvas.setPointerCapture(e.pointerId);
    drag=e.pointerId;
    move(e);
    const start=performance.now(),from=blend;
    function engage(now:number){
      const t=Math.min(1,Math.max(0,(now-start)/170));
      blend=1-(1-from)*(1-t)*(1-t);
      effect?.setMouse(yaw,pitch,blend);
      if(t<1)returnFrame=requestAnimationFrame(engage);
    }
    returnFrame=requestAnimationFrame(engage);
  },{signal});
  canvas.addEventListener('pointermove',move,{signal});
  for(const event of ['pointerup','pointercancel','lostpointercapture'] as const)
    canvas.addEventListener(event,release,{signal});
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(player && (e.key==='ArrowLeft'||e.key==='ArrowRight')){
      e.preventDefault();
      if(player.playing)toggle();
      const {duration,frameRate=60}=player.animation;
      const step=e.key==='ArrowRight'?1:-1;
      const count=Math.round(duration*frameRate);
      player.seek(((Math.round(player.currentTime*frameRate)+step+count)%count)/frameRate);
      return;
    }
    if(e.repeat)return;
    if(e.code==='Space' && !(e.target instanceof HTMLButtonElement)){e.preventDefault();toggle();}
    if(e.key==='Escape' && document.body.classList.contains('clean'))solo();
    if(/^[1-5]$/.test(e.key))selectLevel(Number(e.key));
  },{signal});
}
async function start(){
  const [binary]=await Promise.all([
    fetch(document.querySelector<HTMLAnchorElement>('a[download]')!.href,{signal}).then(r=>{
      if(!r.ok)throw Error('HYA '+r.status);
      return r.arrayBuffer();
    }),
    engine.init()
  ]);
  if(signal.aborted)return;
  engine.device.addEventListener('uncapturederror',e=>fail(e.error),{signal});
  engine.on('recovery-failed',e=>fail(e.detail.error));
  shaders=createAnimationShaderEffects({device:engine.device,onError:fail});
  const doc=parseAnimation(binary,shaders.parse);
  const {width,height}=doc.canvas;
  const camera=new Camera2D({width,height,designWidth:width,designHeight:height,viewportMode:'fit'});
  const view=new Entity('Camera').addComponent(camera);
  const scene=engine.createScene({name:doc.name,camera:{type:'2d',entity:view},render2D:false,render3D:false,
    gui:false,view:{clearColor:{r:0,g:0,b:0,a:0}}});
  scene.addSystem(new Animation2DSystem({assetManager:engine.assetManager!,priority:-10}),false);
  scene.addSystem(new Animation2DRenderSystem(engine,view,{loadOp:'clear'}));
  const previewTime=new URLSearchParams(location.search).get('time');
  const fixed=previewTime!==null && Number.isFinite(Number(previewTime));
  player=new Animation2DComponent(doc,{autoplay:!fixed,loop:true,runtimeExtensions:shaders.runtimeExtensions});
  if(fixed)player.seek(Math.max(0,Number(previewTime))%doc.duration);
  scene.add(new Entity('Moon card').addComponent(new Transform2D()).addComponent(player));
  engine.on('resize',()=>camera.resize(engine.displayWidth,engine.displayHeight));
  engine.on('after-update',()=>{
    if(effect||!shaders)return;
    const instance=[...shaders.instances][0];
    if(!instance||instance.pending||instance.destroyed)return;
    effect=instance;
    selectLevel(level);
    if(fixed){pause.title='播放';pause.setAttribute('aria-label','播放');document.body.classList.add('paused');}
    if(!document.body.dataset.failed)statusLine.hidden=true;
    document.body.dataset.ready='true';
  });
  engine.switchScene(scene);
  engine.run();
  setupInput();
}
window.addEventListener('pagehide',dispose,{once:true});
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
void start().catch(error=>{fail(error);dispose();});
