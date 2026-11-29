import type {Effect,Parameters} from '../catalog.ts';
import {renderWeather} from './weather-source.js';
import {UPSTREAM_COMMIT} from './melee-source.js';
import {frameAtlas} from './frame-atlas.ts';
import {encodePng,pngUri} from './png.ts';
export function buildWeather(effect:Effect,parameters:Parameters){
  const source=renderWeather(effect.id,parameters),poster=pngUri(encodePng(source.width,source.height,source.frames[Math.floor(effect.posterTime*source.fps)],true));
  return {document:frameAtlas(effect.name,source,'weather',true),origin:source.origin,events:[],poster,source:{repository:'https://github.com/patch-gg/pixelfx',commit:UPSTREAM_COMMIT,path:`src/fx/${effect.id}.js`,mode:'effect',fps:source.fps,frames:source.frameCount,pixelArt:true,loop:source.loop,transparentComposite:'upstream composite(frame, rgba, null)',atlas:'compact rectangular pages; lossless PNG None/Sub/Up/Paeth row filters'}};
}
