import type {Effect,Parameters} from '../catalog.ts';
import {renderFire} from './fire-source.js';
import {UPSTREAM_COMMIT} from './melee-source.js';
import {frameAtlas} from './frame-atlas.ts';
import {encodePng,pngUri} from './png.ts';
export function buildFire(effect:Effect,parameters:Parameters){
  const source=renderFire(effect.id,parameters),events=source.acted?[{time:0,type:'charge',label:'蓄力'},{time:Math.ceil(source.windup*source.fps)/source.fps,type:'release',label:'施放'},...source.hits.map(h=>({time:h.time,type:'hit',label:h.stop?'命中停顿':'火环反馈',duration:h.stop??0}))]:effect.id==='fire/flame-pillar'?[{time:.55,type:'erupt',label:'喷发'},{time:1.95,type:'collapse',label:'收束'}]:effect.id==='fire/meteor'?[{time:.62,type:'hit',label:'撞击'}]:[];
  const poster=pngUri(encodePng(source.width,source.height,source.frames[Math.min(source.frames.length-1,Math.floor(effect.posterTime*source.fps))]));
  return {document:frameAtlas(effect.name,source),origin:source.origin,events,poster,source:{repository:'https://github.com/patch-gg/pixelfx',commit:UPSTREAM_COMMIT,path:`src/fx/${effect.id}.js`,mode:source.acted?'performance':'effect',fps:source.fps,frames:source.frames.length,pixelArt:true,loop:source.loop,transparentComposite:'upstream composite(frame, rgba, null)',timing:source.timing,...(source.refinement?{refinement:source.refinement}:{})}};
}
