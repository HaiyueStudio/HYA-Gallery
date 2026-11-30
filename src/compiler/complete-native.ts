import {ANIMATION_PROCEDURAL_RASTER_EXTENSION_ID as PROCEDURAL,type AnimationDocument} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
import {COMPLETE_META,COMPLETE_MASK_EFFECTS} from '../complete-catalog.ts';
import type {ActorImage} from './actor.ts';
import {withIceActor} from './ice-input.ts';
import {UI_PROGRAMS} from './ui-programs.ts';
import {MOVES_PROGRAMS} from './moves-programs.ts';
import {SCIFI_PROGRAMS} from './scifi-programs.ts';
import {IMPACTS_PROGRAMS} from './impacts-programs.ts';
import {PROJECTILES_PROGRAMS} from './projectiles-programs.ts';
import {NATURE_PROGRAMS} from './nature-programs.ts';
import {CRITTERS_PROGRAMS} from './critters-programs.ts';
import {MOVE_CUES} from '../moves-cues.ts';
import {PIXELFX_LICENSE} from '../third-party.ts';
import {ASSEMBLYSCRIPT_RUNTIME_NOTICE} from '../assemblyscript-notice.ts';
const PROGRAMS:Record<string,string>={...UI_PROGRAMS,...MOVES_PROGRAMS,...SCIFI_PROGRAMS,...IMPACTS_PROGRAMS,...PROJECTILES_PROGRAMS,...NATURE_PROGRAMS,...CRITTERS_PROGRAMS};
const pack=(color:string)=>{const n=parseInt(color.slice(1),16);return (0xff000000|(n&255)<<16|(n&0xff00)|n>>>16)>>>0;};
export function buildNativeComplete(effect:Effect,parameters:Parameters,actor?:ActorImage):AnimationDocument{
 const m=COMPLETE_META[effect.id];let module=PROGRAMS[effect.id];if(!m||!module)throw Error('缺少原生程序：'+effect.id);if(actor)module=withIceActor(module,actor);
 const values=new Array<number>(128).fill(0);values[0]=Number(parameters.light??1);values[1]=Number(parameters.seed);values[5]=actor?1:0;let numeric=6,color=16,text=0;
 for(const[k,v]of Object.entries(m.options)){
  if(k==='seed')continue;
  if(typeof v==='number'||typeof v==='boolean')values[numeric++]=Number(parameters[k]??v);
  else if(typeof v==='string'&&!v.startsWith('#')){const s=String(parameters[k]??v),offset=64+text++*32;values[offset]=s.length;for(let i=0;i<s.length;i++)values[offset+1+i]=s.charCodeAt(i);}
  else if(Array.isArray(v))v.forEach((c,i)=>values[color++]=pack(String(parameters[k+i]??c)));
  else values[color++]=pack(String(parameters[k]??v));
 }
 const [width,height]=m.viewport.size;return {format:'haiyue-animation',version:'1.0',name:effect.name,canvas:{width,height,coordinateSystem:'screen-y-down'},duration:effect.duration,frameRate:m.fps,endBehavior:m.loop?'loop':'hold',resources:[],extensionsUsed:[PROCEDURAL],extensionsRequired:[PROCEDURAL],nodes:[{id:effect.category,components:[{type:PROCEDURAL,abi:'wasm32-rgba-v1',module,parameters:values,size:[width,height],position:[width/2,height/2],frameRate:m.fps}]}],tracks:[]};
}
export function nativeCompleteSource(effect:Effect,actor?:ActorImage){const m=COMPLETE_META[effect.id];return {repository:'https://github.com/patch-gg/pixelfx',commit:'5294518ce7c72e48b6100a744596e0acf57f2826',path:`src/fx/${effect.id}.js`,origin:m.viewport.origin,pixelArt:true,fps:m.fps,mode:'effect',detachedActors:true,...(COMPLETE_MASK_EFFECTS.includes(effect.id)?{actorMode:actor?'static-custom-silhouette':'stock-silhouette-input',actorFit:'trim alpha bounds; nearest fit within 24x38; no base actor drawn'}:{}),algorithm:effect.category==='moves'?'native WASM32; authored cue graph, native child geometry and simulation; no effect-id callbacks':'native WASM32; geometry, live text, procedural fields and deterministic simulation; no stored frames',effectDuration:m.duration,finalFrameHold:m.loop?0:1/m.fps,license:PIXELFX_LICENSE+'\n\n'+ASSEMBLYSCRIPT_RUNTIME_NOTICE};}
export function nativeCompleteCues(effect:Effect){return MOVE_CUES[effect.id]??[];}
