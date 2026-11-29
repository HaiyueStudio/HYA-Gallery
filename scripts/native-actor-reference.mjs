// QA only: independent pinned stock artwork and Target implementation.
import {stockActor} from '../vendor/pixelfx/src/core/actor.js';
import {iceActor} from '../src/compiler/ice-actor.js';
import {Target} from '../vendor/pixelfx/src/core/act.js';
import {mix,hex} from '../vendor/pixelfx/src/core/color.js';
import {createFrame,clearFrame,composite} from '../vendor/pixelfx/src/core/fx.js';
export function actorReference(id,parameters={},actorImage){const f=createFrame(80,88,-40,-76),rgba=new Uint8ClampedArray(80*88*4),actor=actorImage?iceActor(actorImage):stockActor(2),target=new Target(0);let t=0;const fx={update(dt){t+=dt;},get t(){return t;}};return {size:[80,88],width:80,height:88,box:{x0:-40,y0:-76,x1:40,y1:12},duration:2,frameCount:60,fps:30,loop:true,fx,render(){clearFrame(f);const tt=t%2;if(id==='actors/ice-caster'){const up=(Math.floor(tt*3)%2)*(parameters.idle??0);for(let y=0;y<actor.h;y++)for(let x=0;x<actor.w;x++){const c=actor.pixels[y*actor.w+x];if(c)f.color[(actor.y+y-(y<actor.h-4?up:0)-f.oy)*f.w+actor.x+x-f.ox]=c;}}else{target.theta=.04*Math.sin(tt*Math.PI)*(parameters.idle??0);target.draw(f.color,f.w,f.h,-f.ox,-f.oy,false);}const tint=hex(parameters.tint??'#ffffff'),strength=parameters.tintMix??0;for(let i=0;i<f.color.length;i++)if(f.color[i])f.color[i]=mix(f.color[i],tint,strength);composite(f,rgba,null);return rgba;}};}
