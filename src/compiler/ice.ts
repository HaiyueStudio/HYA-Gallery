import type {Effect,Parameters} from '../catalog.ts';
import type {ActorImage} from './actor.ts';
import {renderIce} from './ice-source.js';
import {UPSTREAM_COMMIT} from './melee-source.js';
import {frameAtlas} from './frame-atlas.ts';
import {encodePng,pngUri} from './png.ts';
export function buildIce(effect:Effect,parameters:Parameters,actorImage?:ActorImage){
  const source=renderIce(effect.id,parameters,actorImage),events=source.acted?[{time:0,type:'charge',label:effect.id==='ice/freeze'?'冻结前兆':'蓄力'},{time:Math.ceil(source.windup*source.fps)/source.fps,type:'release',label:'冰霜显现'},...source.hits.map(h=>({time:h.time,type:'hit',label:h.stop?'冰霜停顿':'寒冰反馈',duration:h.stop??0}))]:[];
  const poster=pngUri(encodePng(source.width,source.height,source.frames[Math.min(source.frames.length-1,Math.floor(effect.posterTime*source.fps))]));
  return {document:frameAtlas(effect.name,source,'ice'),origin:source.origin,events,poster,source:{repository:'https://github.com/patch-gg/pixelfx',commit:UPSTREAM_COMMIT,path:`src/fx/${effect.id}.js`,mode:actorImage?'custom-actor':source.acted?'performance':'effect',fps:source.fps,frames:source.frames.length,pixelArt:true,loop:source.loop,transparentComposite:'upstream composite(frame, rgba, null)',timing:source.timing,...(source.actor?{actorMode:'static-custom',actorSize:[source.actor.w,source.actor.h],actorFit:'trim alpha bounds; nearest fit within 24x38'}:{})}};
}
