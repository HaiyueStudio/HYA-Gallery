import * as rain from '../../vendor/pixelfx/src/fx/weather/rain.js';
import * as snow from '../../vendor/pixelfx/src/fx/weather/snow.js';
import * as blizzard from '../../vendor/pixelfx/src/fx/weather/blizzard.js';
import * as storm from '../../vendor/pixelfx/src/fx/weather/storm.js';
import * as fog from '../../vendor/pixelfx/src/fx/weather/fog.js';
import * as clouds from '../../vendor/pixelfx/src/fx/weather/clouds.js';
import * as aurora from '../../vendor/pixelfx/src/fx/weather/aurora.js';
import * as stars from '../../vendor/pixelfx/src/fx/weather/shooting-stars.js';
import * as rays from '../../vendor/pixelfx/src/fx/weather/god-rays.js';
import * as flies from '../../vendor/pixelfx/src/fx/weather/fireflies.js';
import * as blossoms from '../../vendor/pixelfx/src/fx/weather/cherry-blossoms.js';
import * as leaves from '../../vendor/pixelfx/src/fx/weather/falling-leaves.js';
import {createFrame,clearFrame,createFx,composite} from '../../vendor/pixelfx/src/core/fx.js';
export const WEATHER_SOURCES=Object.fromEntries([rain,snow,blizzard,storm,fog,clouds,aurora,stars,rays,flies,blossoms,leaves].map(m=>['weather/'+m.meta.name.toLowerCase().replaceAll(' ','-'),m]));
export function weatherSpec(id,parameters={}){
  const mod=WEATHER_SOURCES[id];if(!mod)throw Error('Unknown weather source: '+id);
  const options={light:parameters.light??1};for(const [key,value]of Object.entries(mod.meta.options))options[key]=Array.isArray(value)?value.map((color,i)=>parameters[key+i]??color):parameters[key]??value;
  const [width,height]=mod.meta.size,[ox,oy]=mod.meta.origin,fps=mod.meta.fps,duration=mod.meta.duration;
  return {mod,options,width,height,box:{x0:-ox,y0:-oy,x1:width-ox,y1:height-oy},fps,duration,loop:!!mod.meta.loop,frameCount:Math.round(duration*fps),origin:[ox,oy]};
}
export function renderWeather(id,parameters={}){
  const spec=weatherSpec(id,parameters),{mod,options,width,height,box,fps,frameCount}=spec,instance=createFx(mod,options),frame=createFrame(width,height,box.x0,box.y0),frames=[];
  for(let i=0;i<frameCount;i++){if(i)instance.update(1/fps);instance.draw(clearFrame(frame));const rgba=new Uint8ClampedArray(width*height*4);composite(frame,rgba,null);frames.push(rgba);}
  return {...spec,frames};
}
