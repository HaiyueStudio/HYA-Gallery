import {ANIMATION_PROCEDURAL_RASTER_EXTENSION_ID as PROCEDURAL,type AnimationDocument} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
import type {PortableMeta} from '../portable-catalog.ts';
import {WATER_META} from '../water-meta.ts';
import {MELEE_META} from '../melee-meta.ts';
import {TRANSITIONS_META} from '../transitions-meta.ts';
import {WATER_PROGRAMS} from './water-programs.ts';
import {MELEE_PROGRAMS} from './melee-programs.ts';
import {TRANSITIONS_PROGRAMS} from './transitions-programs.ts';
import {PIXELFX_LICENSE} from '../third-party.ts';
import {ASSEMBLYSCRIPT_RUNTIME_NOTICE} from '../assemblyscript-notice.ts';
export const PORTABLE_META:Record<string,PortableMeta>={...WATER_META,...MELEE_META,...TRANSITIONS_META};
const PROGRAMS={...WATER_PROGRAMS,...MELEE_PROGRAMS,...TRANSITIONS_PROGRAMS};
const pack=(color:string)=>{const n=parseInt(color.slice(1),16);return (0xff000000|(n&255)<<16|(n&0xff00)|n>>>16)>>>0;};
export function buildNativePortable(effect:Effect,parameters:Parameters):AnimationDocument{
 const meta=PORTABLE_META[effect.id],module=PROGRAMS[effect.id];if(!meta||!module)throw Error('缺少原生程序：'+effect.id);
 const values=new Array<number>(16).fill(0);values[0]=Number(parameters.light);values[1]=Number(parameters.seed);let numeric=6;
 for(const [k,v] of Object.entries(meta.options)){if(k==='seed')continue;if(typeof v==='number'||typeof v==='boolean')values[numeric++]=Number(parameters[k]??v);else if(Array.isArray(v))v.forEach((item,i)=>values.push(typeof item==='number'?Number(parameters[k+i]??item):pack(String(parameters[k+i]??item))));else values.push(pack(String(parameters[k]??v)));}
 const [width,height]=meta.viewport.size;return {format:'haiyue-animation',version:'1.0',name:effect.name,canvas:{width,height,coordinateSystem:'screen-y-down'},duration:effect.duration,frameRate:meta.fps,endBehavior:meta.loop?'loop':'hold',resources:[],extensionsUsed:[PROCEDURAL],extensionsRequired:[PROCEDURAL],nodes:[{id:effect.category,components:[{type:PROCEDURAL,abi:'wasm32-rgba-v1',module,parameters:values,size:[width,height],position:[width/2,height/2],frameRate:meta.fps}]}],tracks:[]};
}
export function nativePortableSource(effect:Effect){const m=PORTABLE_META[effect.id];return {repository:'https://github.com/patch-gg/pixelfx',commit:'5294518ce7c72e48b6100a744596e0acf57f2826',path:`src/fx/${effect.id}.js`,origin:m.viewport.origin,pixelArt:true,fps:m.fps,mode:'effect',detachedActors:m.detachedActors,algorithm:'native WASM32; geometry, procedural fields and deterministic 120 Hz simulation; one live RGBA output',effectDuration:m.duration,finalFrameHold:m.loop?0:1/m.fps,license:PIXELFX_LICENSE+'\n\n'+ASSEMBLYSCRIPT_RUNTIME_NOTICE};}
export function nativePortableCues(effect:Effect){
 // Conservative fully closed moments and the original reveal starts, in source seconds.
 const phases:Record<string,[number,number]>={blinds:[.918,1.02],'burn-away':[1.35,1.5],'crt-off':[.86,1.06],'diamond-wipe':[.9,1.05],'glitch-wipe':[.78,.98],iris:[.99,1.2],'pixel-dissolve':[.97,1.12],'shatter-wipe':[1.01,1.62],'slash-wipe':[.68,.96],'star-iris':[.98,1.16]};
 if(effect.category!=='transitions')return [];const [closed,reveal]=phases[effect.id.split('/')[1]];return [{time:Math.ceil(closed*30-1e-6)/30,type:'covered',label:'画面覆盖'},{time:Math.ceil(reveal*30-1e-6)/30,type:'reveal',label:'开始揭开'}];
}
