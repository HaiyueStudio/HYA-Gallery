// Original modules remain byte-for-byte identical to the pinned upstream Git blobs.
// Prime melee first because the original rig shares a quantized, first-write-wins pose cache.
import './melee-source.js';
import * as campfire from '../../vendor/pixelfx/src/fx/fire/campfire.js';
import * as torch from '../../vendor/pixelfx/src/fx/fire/torch.js';
import * as candle from '../../vendor/pixelfx/src/fx/fire/candle.js';
import * as brazier from '../../vendor/pixelfx/src/fx/fire/brazier.js';
import * as spirit from '../../vendor/pixelfx/src/fx/fire/spirit-flame.js';
import * as fireball from '../../vendor/pixelfx/src/fx/fire/fireball.js';
import * as breath from '../../vendor/pixelfx/src/fx/fire/fire-breath.js';
import * as flamethrower from '../../vendor/pixelfx/src/fx/fire/flamethrower.js';
import * as tornado from '../../vendor/pixelfx/src/fx/fire/fire-tornado.js';
import * as ring from '../../vendor/pixelfx/src/fx/fire/fire-ring.js';
import * as pillar from '../../vendor/pixelfx/src/fx/fire/flame-pillar.js';
import * as meteor from '../../vendor/pixelfx/src/fx/fire/meteor.js';
import * as refinedFlamethrower from './refinements/flamethrower.js';
import {createFrame,clearFrame,createFx,composite} from '../../vendor/pixelfx/src/core/fx.js';
import {createAct,actBounds,actSpan,actTiming,posed} from '../../vendor/pixelfx/src/core/act.js';
export const FIRE_SOURCES=Object.fromEntries([campfire,torch,candle,brazier,spirit,fireball,breath,flamethrower,tornado,ring,pillar,meteor].map(m=>['fire/'+m.meta.name.toLowerCase().replaceAll(' ','-'),m]));
for(const mod of Object.values(FIRE_SOURCES).filter(m=>m.act)){
  actBounds(mod);const a=createAct(mod);for(let n=0;n<300;n++){posed(a.pose);if(a.done())break;a.update(1/mod.meta.fps);}
}
export function fireSpec(id,parameters={}){
  const original=FIRE_SOURCES[id];if(!original)throw new Error('Unknown fire source: '+id);
  const blend=id==='fire/flamethrower'?Number(parameters.tipBlend??20):0;
  const mod=blend>0?refinedFlamethrower:original;
  const acted=!!mod.act&&parameters.performance!==false,options={light:parameters.light??1};
  for(const [key,value]of Object.entries(mod.meta.options))options[key]=Array.isArray(value)?value.map((color,i)=>parameters[key+i]??color):parameters[key]??value;
  if(id==='fire/flamethrower')options.tipBlend=blend;
  const raw=acted?actBounds(mod):{x0:-mod.meta.origin[0],y0:-mod.meta.origin[1],x1:mod.meta.size[0]-mod.meta.origin[0],y1:mod.meta.size[1]-mod.meta.origin[1]};
  const extra=k=>Math.ceil(Math.max(0,(options[k]??0)-(mod.meta.options[k]??0))),radial=extra('radius')*3,reach=extra('reach'),up=extra('height');
  const box={x0:Math.floor(raw.x0)-8-radial-(id==='fire/fire-ring'?reach:0),y0:Math.floor(raw.y0)-8-up-radial,y1:Math.ceil(raw.y1)+8+radial,x1:Math.ceil(raw.x1)+8+radial+reach};
  const fps=mod.meta.fps,loop=!!mod.meta.loop,hitTimes=[];let steps=0;
  if(acted){const a=createAct(mod,options);a.onHit=()=>hitTimes.push((steps+1)/fps);while(!a.done()&&steps<300){a.update(1/fps);steps++;}}else steps=Math.round(mod.meta.duration*fps);
  return {mod,options,acted,box,width:box.x1-box.x0,height:box.y1-box.y0,fps,loop,duration:acted?steps/fps:mod.meta.duration,frameCount:steps+(loop?0:1),origin:[-box.x0,-box.y0],windup:acted?-actSpan(mod).from:0,hitTimes,timing:acted?actTiming(mod):null,refinement:blend>0?{id:'continuous-flamethrower-tip',version:1,blendLength:blend}:null};
}
export function renderFire(id,parameters={}){
  const spec=fireSpec(id,parameters),{mod,options,acted,box,width,height,fps,frameCount}=spec;
  const instance=(acted?createAct:createFx)(mod,options),frame=createFrame(width,height,box.x0,box.y0),frames=[],hits=[];let index=0;
  if(acted)instance.onHit=h=>hits.push({time:index/fps,...h});
  for(index=0;index<frameCount;index++){
    if(index)instance.update(1/fps);instance.draw(clearFrame(frame));const rgba=new Uint8ClampedArray(width*height*4);composite(frame,rgba,null);
    const [sx,sy]=acted?instance.shake:[0,0];if(!sx&&!sy){frames.push(rgba);continue;}
    const shifted=new Uint8ClampedArray(rgba.length);for(let y=0;y<height;y++){const dy=y+sy;if(dy<0||dy>=height)continue;const start=Math.max(0,-sx),end=Math.min(width,width-sx);shifted.set(rgba.subarray((y*width+start)*4,(y*width+end)*4),(dy*width+start+sx)*4);}frames.push(shifted);
  }
  return {...spec,frames,hits};
}
