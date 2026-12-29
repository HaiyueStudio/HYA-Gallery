import {elements} from './elements.ts';
import {emblems} from './emblems.ts';
import {aura,closeBurst} from './aura.ts';
import {fields} from './fields.ts';
import {art} from './art.ts';
import {tech} from './tech.ts';
import {sky} from './sky.ts';
import {nature} from './nature.ts';
import {sacred} from './sacred.ts';
import type {Effect,Parameters} from '../catalog.ts';
import {scores} from './catalog.ts';
import {Scene,type Brush} from './scene.ts';
import {blades} from './blades.ts';
import {hits} from './hits.ts';
export const brushes:Record<string,Brush>={...blades,...hits,...sacred,...nature,...tech,...sky,...art,...elements,...emblems,...fields};
export function compose(effect:Effect,p:Parameters){
  const layers=scores.get(effect.id);
  if(!layers)throw Error('Unknown choreography '+effect.id);
  const s=new Scene(effect,p);
  if(effect.loop)aura(s,layers.map(l=>l.brush).join(' '));
  const first=s.tracks.length,root=s.pivot('effect',160,90,0,.91*s.strength);
  for(const layer of layers){
    const paint=brushes[layer.brush];
    if(!paint)throw Error('Unknown brush '+layer.brush+' in '+effect.id);
    s.beat=layer.delay;
    const group=s.pivot(root,layer.x,layer.y,layer.angle*Math.PI/180,layer.scale);
    paint(s,group);
  }
  s.beat=0;
  const last=layers.at(-1)!;
  s.spray(root,last.x,last.y,Math.PI*1.5,Math.PI*1.75,Math.max(9,23-s.nodes.length),63,'star',-.16);
  s.key(root,'opacity',[[-.42,0],[-.305,1],[.36,1],[.572,0]]);
  if(effect.loop)closeBurst(s,first);
  return s;
}
export function cuesFor(e:Effect){
  return [{time:+(e.duration*.14).toFixed(4),type:'charge',label:'起势'},
    {time:e.posterTime,type:'hit',label:'主击'},
    {time:+(e.duration*.75).toFixed(4),type:'recover',label:'消散'}];
}
