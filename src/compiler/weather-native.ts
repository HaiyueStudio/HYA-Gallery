import {ASSEMBLYSCRIPT_RUNTIME_NOTICE} from '../assemblyscript-notice.ts';
import {ANIMATION_PROCEDURAL_RASTER_EXTENSION_ID as PROCEDURAL,type AnimationDocument} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
import {WEATHER_META} from '../weather-meta.ts';
import {WEATHER_PROGRAMS} from './weather-programs.ts';
import {PIXELFX_LICENSE} from '../third-party.ts';
export function buildNativeWeather(effect:Effect,parameters:Parameters):AnimationDocument {
  const meta=WEATHER_META[effect.id],module=WEATHER_PROGRAMS[effect.id];if(!meta||!module)throw Error('缺少天气原生程序：'+effect.id);
  const values=[Number(parameters.light),Number(parameters.seed),Number(parameters.density??1),meta.origin[1]];
  for(const [key,value]of Object.entries(meta.options))if(Array.isArray(value))for(let i=0;i<value.length;i++){
    const hex=String(parameters[key+i]??value[i]),n=parseInt(hex.slice(1),16);values.push((0xff000000|((n&255)<<16)|(n&0xff00)|(n>>>16))>>>0);
  }
  return {format:'haiyue-animation',version:'1.0',name:effect.name,canvas:{width:meta.size[0],height:meta.size[1],coordinateSystem:'screen-y-down'},duration:meta.duration,frameRate:meta.fps,endBehavior:meta.loop?'loop':'hold',resources:[],extensionsUsed:[PROCEDURAL],extensionsRequired:[PROCEDURAL],nodes:[{id:'weather',components:[{type:PROCEDURAL,abi:'wasm32-rgba-v1',module,parameters:values,size:[meta.size[0],meta.size[1]],position:[meta.size[0]/2,meta.size[1]/2],frameRate:meta.fps}]}],tracks:[]};
}
export function nativeWeatherSource(effect:Effect){const meta=WEATHER_META[effect.id];return {repository:'https://github.com/patch-gg/pixelfx',commit:'5294518ce7c72e48b6100a744596e0acf57f2826',path:`src/fx/${effect.id}.js`,origin:meta.origin,pixelArt:true,fps:meta.fps,mode:'effect',algorithm:'compiled native WASM32; deterministic fixed-step clock; one live RGBA output',license:PIXELFX_LICENSE+'\n\n'+ASSEMBLYSCRIPT_RUNTIME_NOTICE};}
