import {Camera2D, Entity, Transform2D, HaiyueEngine} from '@haiyue/engine';
import {Animation2DComponent, Animation2DSystem, Animation2DRenderSystem,
  createAnimationShaderEffects} from '@haiyue/extensions/animation';
import {parseAnimation} from '@haiyue/animation-spec';
import {navigation,configure} from './controls.mjs';
import {skills} from './catalog.mjs';

const args=new URLSearchParams(location.search);
const skill=skills.find(item=>item.id===args.get('fx'))??skills.find(item=>item.winter);
const {id,pitch:basePitch,arena}=skill;
const $=q=>document.querySelector(q),canvas=$('canvas'),button=$('#play'),range=$('#time');
navigation(skills,skill);
$('a[download]').href=id+'.hya';
const fail=e=>{document.body.dataset.failed='true';$('output').textContent=navigator.gpu?'加载失败':'需要 WebGPU';console.error(e)};
try{
  const [bytes,engine]=await Promise.all([fetch(id+'.hya').then(r=>{if(!r.ok)throw Error('HYA '+r.status);return r.arrayBuffer()}),Promise.resolve(new HaiyueEngine({
    canvas,msaaSamples:1,devicePixelRatio:Math.min(2,innerWidth<720?2:1.25),renderProfile:'simple',timestampQuery:false,
    alphaMode:'premultiplied',clearColor:{r:0,g:0,b:0,a:0}}))]);
  await engine.init();
  engine.device.addEventListener('uncapturederror',e=>fail(e.error.message));
  const shader=createAnimationShaderEffects({device:engine.device,onError:fail});
  const doc=parseAnimation(bytes,shader.parse),camera=new Camera2D({width:1152,height:648,designWidth:doc.canvas.width,designHeight:doc.canvas.height,viewportMode:'fit'});
  const view=new Entity('Camera').addComponent(camera);
  const scene=engine.createScene({name:id,camera:{type:'2d',entity:view},render2D:false,render3D:false,gui:false,view:{clearColor:{r:0,g:0,b:0,a:0}}});
  scene.addSystem(new Animation2DSystem({assetManager:engine.assetManager,priority:-10}),false);
  scene.addSystem(new Animation2DRenderSystem(engine,view,{loadOp:'clear'}));
  const player=new Animation2DComponent(doc,{loop:true,autoplay:false,runtimeExtensions:shader.runtimeExtensions});
  scene.add(new Entity(id).addComponent(new Transform2D()).addComponent(player));
  engine.on('resize',()=>camera.resize(engine.displayWidth,engine.displayHeight));
  range.max=doc.duration;
  const seek=t=>{player.pause();player.seek(Math.max(0,Math.min(t,doc.duration-.0001)))};
  range.oninput=()=>seek(Number(range.value));
  button.onclick=()=>player.playing?player.pause():player.play();
  // Use the same pinhole camera as space.wgsl. Intersect the sphere at
  // impact and store the hit direction in world space.
  function strike(x,y){
    const rect=canvas.getBoundingClientRect();
    const u=(x-rect.left-rect.width*.5)/rect.height;
    const v=(rect.top+rect.height*.5-y)/rect.height;
    const d=4.3, focal=1.61, radius=.98;
    const q=u*u+v*v+focal*focal;
    const disc=(d*focal)**2-q*(d*d-radius*radius);
    if(disc<0)return;
    const depth=(d*focal-Math.sqrt(disc))/q;
    const lateral=u*depth, up=v*depth, back=d-focal*depth;
    const horizontal=back*Math.cos(pitch)-up*Math.sin(pitch);
    const nx=lateral*Math.cos(yaw)+horizontal*Math.sin(yaw);
    const ny=up*Math.cos(pitch)+back*Math.sin(pitch);
    const nz=-lateral*Math.sin(yaw)+horizontal*Math.cos(yaw);
    instance.setParameter(1,Number(Math.atan2(nx,nz).toFixed(3)));
    instance.setParameter(2,Number(Math.atan2(ny,Math.hypot(nx,nz)).toFixed(3)));
    player.seek(doc.duration*.226);
    player.play();
  }
  let instance;
  let viewMode='auto',yaw=0,pitch=0,drag;
  const aim=(mode,x,y)=>{
    viewMode=mode;yaw=x;pitch=Math.min(1.54,Math.max(.015,y));
    if(mode==='auto')instance?.setMouse(0,0,0);
    else instance?.setMouse(yaw,pitch,1);
    for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-current',String(b.dataset.view===mode));
  };
  if(basePitch!=null){
    $('section').hidden=false;
    canvas.className='orbit';canvas.title='拖动旋转视角';
    for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>{
      const key=b.dataset.view;
      aim(key,key==='side'?Math.PI/2:0,key==='above'?1.49:.08);
    };
    if(id==='ward'){
      canvas.title='点击球面触发冲击，拖动旋转视角';
      $('section strong').textContent=canvas.title;
      canvas.onpointerup=e=>{
        if(instance&&drag?.id===e.pointerId&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)
          strike(e.clientX,e.clientY);
      };
    }
    canvas.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      if(viewMode==='auto'){
        const angle=2*Math.PI*player.currentTime/doc.duration;
        aim('drag',skill.featured?0:.42+.47*Math.sin(angle),skill.featured?basePitch:basePitch+.09*Math.cos(angle));
      }
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove=e=>{
      if(drag?.id===e.pointerId)aim('drag',drag.yaw-(e.clientX-drag.x)*5/canvas.clientWidth,drag.pitch+(e.clientY-drag.y)*3/canvas.clientHeight);
    };
    canvas.onlostpointercapture=()=>{drag=null};
  }else canvas.onclick=()=>{player.seek(0);player.play()};
  engine.on('after-update',()=>{
    if(document.body.dataset.failed)return;
    if(!document.body.dataset.ready){
      instance=[...shader.instances][0];if(!instance||instance.pending)return;
      if(args.has('yaw')&&Number.isFinite(+args.get('yaw'))&&Number.isFinite(+args.get('pitch')))aim('drag',+args.get('yaw'),+args.get('pitch'));
      else aim(viewMode,yaw,pitch);
      if(arena){
        const floor=$('#floor');
        floor.hidden=false;
        const toggle=on=>{
          instance.setParameter(3,on?1:0);
          floor.setAttribute('aria-pressed',String(on));
        };
        toggle(args.get('floor')!=='0');
        floor.onclick=()=>toggle(floor.getAttribute('aria-pressed')!=='true');
      }
      configure(skill,instance,player,seek,bytes,shader.parse);
      document.body.dataset.ready='true';
      if(args.has('time')&&Number.isFinite(+args.get('time')))seek(+args.get('time'));else player.play();
    }
    const label=player.playing?'暂停':'播放';
    if(button.textContent!==label)button.textContent=label;
    if(Math.abs(range.valueAsNumber-player.currentTime)>.0005)range.value=player.currentTime;
    const seconds=player.currentTime.toFixed(2)+' s';
    if($('output').textContent!==seconds)$('output').textContent=seconds;
  });
  engine.switchScene(scene);engine.run();
  addEventListener('pagehide',e=>{if(!e.persisted){engine.destroy();shader.dispose()}});
}catch(e){fail(e)}
