import {ANIMATION_PROCEDURAL_RASTER_EXTENSION_ID as PROCEDURAL,type AnimationDocument} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
import type {ActorImage} from './actor.ts';
import {ICE_META} from '../ice-meta.ts';
import {ICE_PROGRAMS} from './ice-programs.ts';
import {withIceActor} from './ice-input.ts';
import {PIXELFX_LICENSE} from '../third-party.ts';
import {ASSEMBLYSCRIPT_RUNTIME_NOTICE} from '../assemblyscript-notice.ts';
export function buildNativeIce(effect:Effect,parameters:Parameters,actor?:ActorImage):AnimationDocument{
  const meta=ICE_META[effect.id];let module=ICE_PROGRAMS[effect.id];if(!meta||!module)throw Error('缺少冰霜原生程序：'+effect.id);if(actor)module=withIceActor(module,actor);
  const values=new Array<number>(16).fill(0);values[0]=Number(parameters.light);values[1]=Number(parameters.seed);values[6]=Number(parameters.height??parameters.reach??parameters.length??parameters.count??parameters.spread??0);values[7]=Number(effect.id==='ice/ice-spikes'?parameters.reach:parameters.power??0);
  for(const [key,value]of Object.entries(meta.options))if(Array.isArray(value))for(let i=0;i<value.length;i++){const n=parseInt(String(parameters[key+i]??value[i]).slice(1),16);values.push((0xff000000|((n&255)<<16)|(n&0xff00)|(n>>>16))>>>0);}
  const [width,height]=meta.viewport.size;return {format:'haiyue-animation',version:'1.0',name:effect.name,canvas:{width,height,coordinateSystem:'screen-y-down'},duration:meta.duration+(meta.loop?0:1/meta.fps),frameRate:meta.fps,endBehavior:meta.loop?'loop':'hold',resources:[],extensionsUsed:[PROCEDURAL],extensionsRequired:[PROCEDURAL],nodes:[{id:'ice',components:[{type:PROCEDURAL,abi:'wasm32-rgba-v1',module,parameters:values,size:[width,height],position:[width/2,height/2],frameRate:meta.fps}]}],tracks:[]};
}
export function nativeIceSource(effect:Effect,actor?:ActorImage){const meta=ICE_META[effect.id];return {repository:'https://github.com/patch-gg/pixelfx',commit:'5294518ce7c72e48b6100a744596e0acf57f2826',path:`src/fx/${effect.id}.js`,origin:meta.viewport.origin,pixelArt:true,fps:meta.fps,mode:'effect',detachedActors:true,algorithm:'native WASM32; runtime facets, silhouette flood, fracture walks and 120 Hz deterministic simulation; one live RGBA output',effectDuration:meta.duration,finalFrameHold:meta.loop?0:1/meta.fps,...(effect.id==='ice/freeze'?{actorMode:actor?'static-custom-silhouette':'stock-silhouette-input',actorFit:'trim alpha bounds; nearest fit within 24x38; no base actor drawn'}:{}),license:PIXELFX_LICENSE+'\n\n'+ASSEMBLYSCRIPT_RUNTIME_NOTICE};}
export function nativeIceCues(effect:Effect){const events:Record<string,[number,string,string][]>= {'ice/freeze':[[.6,'seal','冰封凝结'],[2.2,'crack','冰面开裂'],[2.52,'burst','爆碎解冻']],'ice/frost-nova':[[.42,'release','新星绽放']],'ice/ice-spikes':[[.04,'release','霜线推进'],[1.42,'burst','冰刺崩解']],'ice/ice-shatter':[[.26,'hit','受击'],[.68,'burst','碎裂']],'ice/icicle-fall':[[.6,'snap','断根'],[.64+Math.sqrt(88/950),'hit','撞地']],'ice/snowflake-burst':[[.16,'burst','雪花爆散']]};return (events[effect.id]??[]).map(([time,type,label])=>({time:Math.ceil(time*30-1e-6)/30,type,label}));}
