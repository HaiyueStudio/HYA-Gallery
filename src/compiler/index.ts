import {compose,cuesFor} from '../vfx/compose.ts';
import {scores} from '../vfx/catalog.ts';
import {buildNativeComplete,nativeCompleteSource,nativeCompleteCues} from './complete-native.ts';
import {COMPLETE_CATEGORIES,COMPLETE_MASK_EFFECTS} from '../complete-catalog.ts';
import {buildNativeMagic,nativeMagicSource} from './magic-native.ts';
import {MAGIC_CATEGORIES,MAGIC_MASK_EFFECTS} from '../magic-catalog.ts';
import {buildNativePortable,nativePortableSource,nativePortableCues} from './portable-native.ts';
import {normalizeAttachments,attachMedia,type MediaAttachment} from '../media.ts';
import type {AnimationDocument} from '@haiyue/animation-spec';
import {encodeHya as encodeAnimationBinary,parseHya as parseAnimation} from '../hya-format.ts';
import {EFFECTS,defaults,normalizeParameters,type Effect,type Parameters} from '../catalog.ts';
import {buildNativeElement,nativeElementSource,nativeElementCues,ELEMENT_MASK_EFFECTS} from './element-native.ts';
import {buildNativeWeather,nativeWeatherSource} from './weather-native.ts';
import {buildNativeFire,nativeFireSource,nativeFireCues} from './fire-native.ts';
import {buildNativeLightning,nativeLightningSource,nativeLightningCues,LIGHTNING_MASK_EFFECTS} from './lightning-native.ts';
import {buildNativeIce,nativeIceSource,nativeIceCues} from './ice-native.ts';
import {buildNativeActor,nativeActorSource} from './actor-native.ts';
import {assertNativeAnimation} from '../native-policy.ts';
import {validateActor,type ActorImage} from './actor.ts';
export const AUTHORING='org.haiyue.gallery-authoring@1';
export interface Cue {time:number;type:string;label:string;duration?:number;}
export interface Preset {format:'hya-gallery-preset';version:1;effectId:string;parameters:Parameters;actorImage?:ActorImage;attachments?:MediaAttachment[];}
export interface Compiled {effect:Effect;parameters:Parameters;document:AnimationDocument;binary:ArrayBuffer;key:string;cues:Cue[];actorImage?:ActorImage;poster?:string;attachments?:MediaAttachment[];}
const cache=new Map<string,Compiled>();
let cacheBytes=0;
const defaultAssets=new Map<string,Compiled>();
export const recipeVersionOf=(effect:Effect):number=>scores.has(effect.id)?16:effect.nativeBackend?(COMPLETE_CATEGORIES.includes(effect.category)?15:MAGIC_CATEGORIES.includes(effect.category)?14:['water','melee','transitions'].includes(effect.category)?13:['shadow','explosions'].includes(effect.category)?12:effect.category==='lightning'?11:['ice','actors'].includes(effect.category)?10:effect.category==='fire'?9:8):effect.category==='ice'?6:effect.id==='fire/flamethrower'?5:effect.sourceMatched?(effect.category==='fire'?4:3):effect.batch===2?2:1;
export const fidelityOf=(effect:Effect,parameters:Parameters=defaults(effect),actorImage?:ActorImage):string=>scores.has(effect.id)?'original-vector':effect.nativeBackend?(effect.category==='actors'?(actorImage?'custom-artwork-native':'upstream-artwork-native'):effect.id==='fire/flamethrower'&&Number(parameters.tipBlend)>0?'upstream-native-refined':'upstream-native'):actorImage&&effect.id==='ice/freeze'?'upstream-adapted':effect.id==='fire/flamethrower'&&Number(parameters.tipBlend)>0?'upstream-refined':effect.sourceMatched?'upstream-frames':'reinterpretation';
export const representationOf=(effect:Effect):string=>effect.nativeBackend?'native-procedural':'native';
/** Prime trusted, same-origin generated assets. Keep their exact source pixels and bytes across JS runtimes. */
export function registerDefaultAsset(binary:ArrayBuffer):void {
  const document=parseAnimation(binary);assertNativeAnimation(document);const meta=document.extensions[AUTHORING] as {effectId:string;parameters:Parameters;recipeVersion:number;events:Cue[];source?:{commit:string}}|undefined;
  const effect=EFFECTS.find(e=>e.id===meta?.effectId);
  if(!effect?.sourceMatched||!meta||meta.recipeVersion!==recipeVersionOf(effect)||meta.source?.commit!=='5294518ce7c72e48b6100a744596e0acf57f2826'||JSON.stringify(normalizeParameters(effect,meta.parameters))!==JSON.stringify(defaults(effect)))throw new Error('默认原版资源版本不匹配，请重新生成素材');
  const key=JSON.stringify([effect.id,recipeVersionOf(effect),defaults(effect),null]),previous=cache.get(key);if(previous){cacheBytes-=previous.binary.byteLength;cache.delete(key);}defaultAssets.set(key,{effect,parameters:defaults(effect),document,binary,key,cues:meta.events??[]});
}
// Math trig functions may differ by a few double-precision ULPs across V8 versions.
// New recipes serialize to a fixed subpixel grid so Node-built HYA is editable in browsers.
function roundRecipeNumbers<T>(value:T):T {
  if(typeof value==='number'){const rounded=Math.round(value*1e6)/1e6;return (rounded===0?0:rounded) as T;}
  if(Array.isArray(value))return value.map(roundRecipeNumbers) as T;
  if(ArrayBuffer.isView(value))return Array.from(value as unknown as ArrayLike<number>,roundRecipeNumbers) as T;
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,roundRecipeNumbers(item)])) as T;
  return value;
}
export function compileEffect(effect:Effect,input:Record<string,unknown>={},actorInput?:ActorImage,mediaInput?:readonly MediaAttachment[]):Compiled {
  if(effect.sourceMatched&&!effect.nativeBackend)throw Error(effect.name+' 尚未完成原生迁移，禁止生成图集版');
  if(actorInput&&!['ice/freeze','actors/ice-caster',...LIGHTNING_MASK_EFFECTS,...ELEMENT_MASK_EFFECTS,...MAGIC_MASK_EFFECTS,...COMPLETE_MASK_EFFECTS].includes(effect.id))throw new TypeError('当前素材不支持自定义角色轮廓');
  const attachments=normalizeAttachments(mediaInput);const parameters=normalizeParameters(effect,input),actorImage=actorInput?validateActor(actorInput):undefined;
  const recipeVersion=recipeVersionOf(effect),key=JSON.stringify([effect.id,recipeVersion,parameters,actorImage??null,...(attachments.length?[attachments.map(({uri,...rest})=>rest)]:[])]);const hit=cache.get(key);if(hit){cache.delete(key);cache.set(key,hit);return hit;}
  const canonical=defaultAssets.get(key);if(canonical)return canonical;
  const original=scores.has(effect.id);
  const raw=original?compose(effect,parameters).finish():effect.nativeBackend?(COMPLETE_CATEGORIES.includes(effect.category)?buildNativeComplete(effect,parameters,actorImage):MAGIC_CATEGORIES.includes(effect.category)?buildNativeMagic(effect,parameters,actorImage):['water','melee','transitions'].includes(effect.category)?buildNativePortable(effect,parameters):['shadow','explosions'].includes(effect.category)?buildNativeElement(effect,parameters,actorImage):effect.category==='lightning'?buildNativeLightning(effect,parameters,actorImage):effect.category==='ice'?buildNativeIce(effect,parameters,actorImage):effect.category==='actors'?buildNativeActor(effect,parameters,actorImage):effect.category==='fire'?buildNativeFire(effect,parameters):buildNativeWeather(effect,parameters)):(()=>{throw Error(effect.name+' 尚未实现原生特效');})(),doc=original||effect.batch===2?roundRecipeNumbers(raw):raw;
  const cues:Cue[]=original?cuesFor(effect):COMPLETE_CATEGORIES.includes(effect.category)?nativeCompleteCues(effect):['water','melee','transitions'].includes(effect.category)?nativePortableCues(effect):['shadow','explosions'].includes(effect.category)?nativeElementCues(effect):effect.category==='lightning'?nativeLightningCues(effect,parameters):effect.category==='ice'?nativeIceCues(effect):effect.category==='fire'&&effect.nativeBackend?nativeFireCues(effect,parameters):effect.category==='moves'?[{time:.1,type:'charge',label:'蓄力'},{time:.91,type:'release',label:'释放'},{time:1.48,type:'hit',label:'命中',duration:.16},{time:1.64,type:'recover',label:'恢复'}]:effect.category==='transitions'?[{time:1.35,type:'covered',label:'画面覆盖'},{time:1.65,type:'reveal',label:'开始揭开'}]:[];
  doc.extensionsUsed=[...(doc.extensionsUsed??[]),AUTHORING];
  const fidelity=fidelityOf(effect,parameters,actorImage);
  const source=effect.nativeBackend?(COMPLETE_CATEGORIES.includes(effect.category)?nativeCompleteSource(effect,actorImage):MAGIC_CATEGORIES.includes(effect.category)?nativeMagicSource(effect,actorImage):['water','melee','transitions'].includes(effect.category)?nativePortableSource(effect):['shadow','explosions'].includes(effect.category)?nativeElementSource(effect,actorImage):effect.category==='lightning'?nativeLightningSource(effect,actorImage):effect.category==='ice'?nativeIceSource(effect,actorImage):effect.category==='actors'?nativeActorSource(effect,actorImage):effect.category==='fire'?nativeFireSource(effect,parameters):nativeWeatherSource(effect)):undefined;
  doc.extensions={[AUTHORING]:{version:1,effectId:effect.id,parameters,origin:source?.origin??(original?[160,90]:[160,145]),representation:representationOf(effect),fidelity,recipeVersion,events:cues,...(source?{source}:{}),...(actorImage?{actorImage}:{})}};
  if(attachments.length){attachMedia(doc,attachments);(doc.extensions[AUTHORING] as Record<string,unknown>).attachments=attachments;(doc.extensions[AUTHORING] as Record<string,unknown>).fidelity=fidelity+'-composed';}
  assertNativeAnimation(doc);const binary=encodeAnimationBinary(doc);parseAnimation(binary);
  const result:Compiled={effect,parameters,document:doc,binary,key,cues,...(attachments.length?{attachments}:{}),...(actorImage?{actorImage}:{})};cache.set(key,result);cacheBytes+=binary.byteLength;
  while(cache.size>96||cacheBytes>128*1024*1024){const oldest=cache.keys().next().value!;cacheBytes-=cache.get(oldest)!.binary.byteLength;cache.delete(oldest);}return result;
}
export function presetOf(c:Compiled):Preset {return {format:'hya-gallery-preset',version:1,effectId:c.effect.id,parameters:c.parameters,...(c.attachments?.length?{attachments:c.attachments}:{}),...(c.actorImage?{actorImage:c.actorImage}:{})};}
export function parsePreset(raw:unknown):Preset {const p=raw as Preset;if(p?.format!=='hya-gallery-preset'||p.version!==1||typeof p.effectId!=='string'||!p.parameters||typeof p.parameters!=='object')throw new TypeError('无效的 HYA Gallery preset');return p;}
/** Only promise editable round-trip when the recipe reconstructs the exact imported bytes. */
export function restoreEditable(bytes:ArrayBuffer):Compiled|null {
  const parsed=parseAnimation(bytes),meta=parsed.extensions[AUTHORING] as {effectId?:string;parameters?:Record<string,unknown>;actorImage?:ActorImage;attachments?:MediaAttachment[];recipeVersion?:number}|undefined;
  const effect=EFFECTS.find(e=>e.id===meta?.effectId);if(!effect||!meta?.parameters||meta.recipeVersion!==recipeVersionOf(effect))return null;
  try{const next=compileEffect(effect,meta.parameters,meta.actorImage,meta.attachments),a=new Uint8Array(bytes),b=new Uint8Array(next.binary);if(a.length!==b.length||!a.every((v,i)=>v===b[i]))return null;return {...next,binary:bytes};}catch{return null;}
}
