// Preserve the established melee/fire rig-cache order before warming ice poses.
import './fire-source.js';
import * as freeze from '../../vendor/pixelfx/src/fx/ice/freeze.js';
import * as nova from '../../vendor/pixelfx/src/fx/ice/frost-nova.js';
import * as spikes from '../../vendor/pixelfx/src/fx/ice/ice-spikes.js';
import * as shatter from '../../vendor/pixelfx/src/fx/ice/ice-shatter.js';
import * as fall from '../../vendor/pixelfx/src/fx/ice/icicle-fall.js';
import * as burst from '../../vendor/pixelfx/src/fx/ice/snowflake-burst.js';
import * as crystal from '../../vendor/pixelfx/src/fx/ice/ice-crystal.js';
import * as lance from '../../vendor/pixelfx/src/fx/ice/ice-lance.js';
import * as breath from '../../vendor/pixelfx/src/fx/ice/frost-breath.js';
import * as vortex from '../../vendor/pixelfx/src/fx/ice/blizzard-vortex.js';
import {createFrame,clearFrame,createFx,composite,painterFor} from '../../vendor/pixelfx/src/core/fx.js';
import {createAct,actBounds,actSpan,actTiming,posed} from '../../vendor/pixelfx/src/core/act.js';
import {iceActor,drawIceActor} from './ice-actor.js';
export const ICE_SOURCES=Object.fromEntries([freeze,nova,spikes,shatter,fall,burst,crystal,lance,breath,vortex].map(m=>['ice/'+m.meta.name.toLowerCase().replaceAll(' ','-'),m]));
for(const mod of Object.values(ICE_SOURCES).filter(m=>m.act))actBounds(mod);
for(const mod of Object.values(ICE_SOURCES).filter(m=>m.act)){const a=createAct(mod);for(let n=0;n<300;n++){posed(a.pose);if(a.done())break;a.update(1/mod.meta.fps);}}
export function iceSpec(id,parameters={},actorImage){
  const mod=ICE_SOURCES[id];if(!mod)throw new Error('Unknown ice source: '+id);
  const isFreeze=id==='ice/freeze',acted=!!mod.act&&(isFreeze?parameters.actor!==false:parameters.performance!==false),options={light:parameters.light??1};
  for(const [key,value]of Object.entries(mod.meta.options))options[key]=Array.isArray(value)?value.map((color,i)=>parameters[key+i]??color):parameters[key]??value;
  const actor=actorImage?iceActor(actorImage):null;if(actor)options.actor=actor;
  const raw=acted?actBounds(mod):{x0:-mod.meta.origin[0],y0:-mod.meta.origin[1],x1:mod.meta.size[0]-mod.meta.origin[0],y1:mod.meta.size[1]-mod.meta.origin[1]},extra=k=>Math.ceil(Math.max(0,(options[k]??0)-(mod.meta.options[k]??0))),reach=extra('reach'),up=extra('height'),left=extra('length');
  const box={x0:Math.floor(raw.x0)-8-left-(id==='ice/frost-nova'?reach:0),y0:Math.floor(raw.y0)-8-up-(id==='ice/frost-nova'?Math.ceil(reach*.3):0),x1:Math.ceil(raw.x1)+8+reach,y1:Math.ceil(raw.y1)+8+(id==='ice/frost-nova'?Math.ceil(reach*.3):0)};
  const fps=mod.meta.fps,loop=!!mod.meta.loop,hitTimes=[];let steps=0;
  if(acted){const a=createAct(mod,options);a.onHit=()=>hitTimes.push((steps+1)/fps);while(!a.done()&&steps<300){a.update(1/fps);steps++;}}else steps=Math.round(mod.meta.duration*fps);
  return {mod,options,acted,actor,box,width:box.x1-box.x0,height:box.y1-box.y0,fps,loop,duration:acted?steps/fps:mod.meta.duration,frameCount:steps+(loop?0:1),origin:[-box.x0,-box.y0],windup:acted?-actSpan(mod).from:0,hitTimes,timing:acted?actTiming(mod):null};
}
export function renderIce(id,parameters={},actorImage){
  const spec=iceSpec(id,parameters,actorImage),{mod,options,acted,actor,box,width,height,fps,frameCount}=spec,instance=(acted?createAct:createFx)(mod,options),frame=createFrame(width,height,box.x0,box.y0),frames=[],hits=[];let index=0;
  if(acted)instance.onHit=h=>hits.push({time:index/fps,...h});
  for(index=0;index<frameCount;index++){
    if(index)instance.update(1/fps);clearFrame(frame);
    if(actor){const fx=acted?instance.fx:instance,active=!acted||instance.t>=0;if(active)fx.draw(frame,'back');if(parameters.actor!==false)drawIceActor(painterFor(frame).place(0,0),actor);if(active)fx.draw(frame,'front');}
    else instance.draw(frame);
    const rgba=new Uint8ClampedArray(width*height*4);composite(frame,rgba,null);const [sx,sy]=acted?instance.shake:[0,0];
    if(!sx&&!sy){frames.push(rgba);continue;}const shifted=new Uint8ClampedArray(rgba.length);for(let y=0;y<height;y++){const dy=y+sy;if(dy<0||dy>=height)continue;const start=Math.max(0,-sx),end=Math.min(width,width-sx);shifted.set(rgba.subarray((y*width+start)*4,(y*width+end)*4),(dy*width+start+sx)*4);}frames.push(shifted);
  }
  return {...spec,frames,hits};
}
