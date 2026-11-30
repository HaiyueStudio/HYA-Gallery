import {ANIMATION_PROCEDURAL_RASTER_EXTENSION_ID as PROCEDURAL,type AnimationDocument} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
import type {PortableMeta} from '../portable-catalog.ts';
import type {ActorImage} from './actor.ts';
import {withIceActor} from './ice-input.ts';
import {MAGIC_MASK_EFFECTS} from '../magic-catalog.ts';
import {PIXELFX_LICENSE} from '../third-party.ts';
import {ASSEMBLYSCRIPT_RUNTIME_NOTICE} from '../assemblyscript-notice.ts';
import {ARCANE_META} from '../arcane-meta.ts';
import {ARCANE_PROGRAMS} from './arcane-programs.ts';
import {HOLY_META} from '../holy-meta.ts';
import {HOLY_PROGRAMS} from './holy-programs.ts';
import {SPAWN_META} from '../spawn-meta.ts';
import {SPAWN_PROGRAMS} from './spawn-programs.ts';
import {PICKUPS_META} from '../pickups-meta.ts';
import {PICKUPS_PROGRAMS} from './pickups-programs.ts';
import {STATUS_META} from '../status-meta.ts';
import {STATUS_PROGRAMS} from './status-programs.ts';
export const MAGIC_META:Record<string,PortableMeta>={...ARCANE_META,...HOLY_META,...SPAWN_META,...PICKUPS_META,...STATUS_META};
const PROGRAMS:Record<string,string>={...ARCANE_PROGRAMS,...HOLY_PROGRAMS,...SPAWN_PROGRAMS,...PICKUPS_PROGRAMS,...STATUS_PROGRAMS};
const pack=(color:string)=>{const n=parseInt(color.slice(1),16);return (0xff000000|(n&255)<<16|(n&0xff00)|n>>>16)>>>0;};
export function buildNativeMagic(effect:Effect,parameters:Parameters,actor?:ActorImage):AnimationDocument{
 const meta=MAGIC_META[effect.id];let module=PROGRAMS[effect.id];if(!meta||!module)throw Error('缺少原生程序：'+effect.id);
 if(actor)module=withIceActor(module,actor);const values=new Array<number>(16).fill(0);values[0]=Number(parameters.light);values[1]=Number(parameters.seed);values[5]=actor?1:0;let numeric=6;
 for(const [k,v] of Object.entries(meta.options)){if(k==='seed')continue;if(typeof v==='number'||typeof v==='boolean')values[numeric++]=Number(parameters[k]??v);else if(Array.isArray(v))v.forEach((item,i)=>values.push(typeof item==='number'?Number(parameters[k+i]??item):pack(String(parameters[k+i]??item))));else values.push(pack(String(parameters[k]??v)));}
 const [width,height]=meta.viewport.size;return {format:'haiyue-animation',version:'1.0',name:effect.name,canvas:{width,height,coordinateSystem:'screen-y-down'},duration:effect.duration,frameRate:meta.fps,endBehavior:meta.loop?'loop':'hold',resources:[],extensionsUsed:[PROCEDURAL],extensionsRequired:[PROCEDURAL],nodes:[{id:effect.category,components:[{type:PROCEDURAL,abi:'wasm32-rgba-v1',module,parameters:values,size:[width,height],position:[width/2,height/2],frameRate:meta.fps}]}],tracks:[]};
}
export function nativeMagicSource(effect:Effect,actor?:ActorImage){const m=MAGIC_META[effect.id];return {repository:'https://github.com/patch-gg/pixelfx',commit:'5294518ce7c72e48b6100a744596e0acf57f2826',path:`src/fx/${effect.id}.js`,origin:m.viewport.origin,pixelArt:true,fps:m.fps,mode:'effect',detachedActors:true,...(MAGIC_MASK_EFFECTS.includes(effect.id)?{actorMode:actor?'static-custom-silhouette':'stock-silhouette-input',actorFit:'trim alpha bounds; nearest fit within 24x38; no base actor drawn'}:{}),algorithm:'native WASM32; geometry, procedural fields and deterministic 120 Hz simulation; one live RGBA output',effectDuration:m.duration,finalFrameHold:m.loop?0:1/m.fps,license:PIXELFX_LICENSE+'\n\n'+ASSEMBLYSCRIPT_RUNTIME_NOTICE};}
