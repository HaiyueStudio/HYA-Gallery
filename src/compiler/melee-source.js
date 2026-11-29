// Unmodified upstream modules, pinned and attributed in vendor/pixelfx/UPSTREAM.json.
import * as sword from '../../vendor/pixelfx/src/fx/melee/sword-slash.js';
import * as spin from '../../vendor/pixelfx/src/fx/melee/spin-slash.js';
import * as double from '../../vendor/pixelfx/src/fx/melee/double-slash.js';
import * as thrust from '../../vendor/pixelfx/src/fx/melee/thrust.js';
import * as claw from '../../vendor/pixelfx/src/fx/melee/claw-swipe.js';
import * as dagger from '../../vendor/pixelfx/src/fx/melee/dagger-flurry.js';
import * as hammer from '../../vendor/pixelfx/src/fx/melee/hammer-smash.js';
import * as heavy from '../../vendor/pixelfx/src/fx/melee/heavy-cleave.js';
import * as scythe from '../../vendor/pixelfx/src/fx/melee/scythe-reap.js';
import * as spear from '../../vendor/pixelfx/src/fx/melee/spear-sweep.js';
import * as uppercut from '../../vendor/pixelfx/src/fx/melee/uppercut.js';
import * as whip from '../../vendor/pixelfx/src/fx/melee/whip-crack.js';
import {createFrame,clearFrame,createFx,composite} from '../../vendor/pixelfx/src/core/fx.js';
import {createAct,actBounds,actSpan,actTiming,posed} from '../../vendor/pixelfx/src/core/act.js';
export const MELEE_SOURCES=Object.fromEntries([sword,spin,double,thrust,claw,dagger,hammer,heavy,scythe,spear,uppercut,whip].map(m=>['melee/'+m.meta.name.toLowerCase().replaceAll(' ','-'),m]));
export const UPSTREAM_COMMIT='5294518ce7c72e48b6100a744596e0acf57f2826';
// Upstream's rig cache rounds pose keys: the first rasterization wins. Prime it in
// the generation order, so visiting effects or changing parameters cannot change a pose's pixels.
for(const mod of Object.values(MELEE_SOURCES))actBounds(mod);
for(const mod of Object.values(MELEE_SOURCES)){
  const act=createAct(mod);for(let n=0;n<300;n++){posed(act.pose);if(act.done())break;act.update(1/mod.meta.fps);}
}
export function meleeSpec(id,parameters={}) {
  const mod=MELEE_SOURCES[id];if(!mod)throw new Error('Unknown melee source: '+id);
  const acted=parameters.performance!==false,options={seed:parameters.seed??mod.meta.options.seed,light:parameters.light??1};
  for(const key of ['radius','reach','length','stone','outline'])if(parameters[key]!==undefined)options[key]=parameters[key];
  for(const key of ['palette','sparks'])if(mod.meta.options[key])options[key]=mod.meta.options[key].map((v,i)=>parameters[key+i]??v);
  const raw=acted?actBounds(mod):{x0:-mod.meta.origin[0],y0:-mod.meta.origin[1],x1:mod.meta.size[0]-mod.meta.origin[0],y1:mod.meta.size[1]-mod.meta.origin[1]};
  const grow=Math.max(0,...['radius','reach','length'].map(k=>(options[k]??0)-(mod.meta.options[k]??0))),pad=8+Math.ceil(grow);
  const box={x0:Math.floor(raw.x0)-pad,y0:Math.floor(raw.y0)-pad,x1:Math.ceil(raw.x1)+pad,y1:Math.ceil(raw.y1)+pad};
  const instance=(acted?createAct:createFx)(mod,options),span=actSpan(mod),fps=mod.meta.fps;
  let steps=0;const hitTimes=[];if(acted)instance.onHit=()=>hitTimes.push((steps+1)/fps);
  if(acted){while(!instance.done()&&steps<300){instance.update(1/fps);steps++;}}else steps=Math.ceil(mod.meta.duration*fps);
  return {mod,options,acted,box,width:box.x1-box.x0,height:box.y1-box.y0,fps,frameCount:steps+1,duration:steps/fps,origin:[-box.x0,-box.y0],windup:acted?-span.from:0,hitTimes,timing:actTiming(mod)};
}
/** Same 30 Hz update calls as upstream gallery/app.js; createFx substeps simulation at 120 Hz. */
export function renderMelee(id,parameters={}) {
  const spec=meleeSpec(id,parameters),{mod,options,acted,box,width,height,fps,frameCount}=spec;
  const instance=(acted?createAct:createFx)(mod,options),frame=createFrame(width,height,box.x0,box.y0),frames=[],hits=[];
  let frameIndex=0;if(acted)instance.onHit=h=>hits.push({time:frameIndex/fps,...h});
  for(frameIndex=0;frameIndex<frameCount;frameIndex++){
    if(frameIndex)instance.update(1/fps);instance.draw(clearFrame(frame));
    const rgba=new Uint8ClampedArray(width*height*4);composite(frame,rgba,null);
    const [sx,sy]=acted?instance.shake:[0,0];
    if(sx||sy){const shifted=new Uint8ClampedArray(rgba.length);for(let y=0;y<height;y++){const dy=y+sy;if(dy<0||dy>=height)continue;const start=Math.max(0,-sx),end=Math.min(width,width-sx);shifted.set(rgba.subarray((y*width+start)*4,(y*width+end)*4),(dy*width+start+sx)*4);}frames.push(shifted);}else frames.push(rgba);
  }
  return {...spec,frames,hits};
}
