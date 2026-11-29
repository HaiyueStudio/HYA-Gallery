// QA/source metadata only; production HYA executes native modules independently.
import './ice-source.js';
import * as ball from '../../vendor/pixelfx/src/fx/lightning/ball-lightning.js';
import * as chain from '../../vendor/pixelfx/src/fx/lightning/chain-lightning.js';
import * as charge from '../../vendor/pixelfx/src/fx/lightning/charge-up.js';
import * as electrified from '../../vendor/pixelfx/src/fx/lightning/electrified.js';
import * as strike from '../../vendor/pixelfx/src/fx/lightning/lightning-strike.js';
import * as plasma from '../../vendor/pixelfx/src/fx/lightning/plasma-ball.js';
import * as arc from '../../vendor/pixelfx/src/fx/lightning/spark-arc.js';
import * as storm from '../../vendor/pixelfx/src/fx/lightning/storm-cloud.js';
import * as tesla from '../../vendor/pixelfx/src/fx/lightning/tesla-coil.js';
import * as thunder from '../../vendor/pixelfx/src/fx/lightning/thunderclap.js';
import * as zap from '../../vendor/pixelfx/src/fx/lightning/zap-hit.js';
import {iceActor} from './ice-actor.js';
export const LIGHTNING_SOURCES=Object.fromEntries([ball,chain,charge,electrified,strike,plasma,arc,storm,tesla,thunder,zap].map(m=>['lightning/'+m.meta.name.toLowerCase().replaceAll(' ','-'),m]));
export function lightningSpec(id,parameters={},actorImage){const mod=LIGHTNING_SOURCES[id];if(!mod)throw Error('Unknown lightning source: '+id);const m=mod.meta,options={light:parameters.light??1};for(const [key,value]of Object.entries(m.options))options[key]=Array.isArray(value)?value.map((c,i)=>parameters[key+i]??c):parameters[key]??value;if(actorImage)options.actor=iceActor(actorImage);const extra=Math.ceil(Math.max(0,(options.reach??0)-(m.options.reach??0))),box={x0:-m.origin[0]-8-extra,y0:-m.origin[1]-8,x1:m.size[0]-m.origin[0]+8+extra,y1:m.size[1]-m.origin[1]+8};return {mod,options,box,width:box.x1-box.x0,height:box.y1-box.y0,fps:m.fps,loop:!!m.loop,duration:m.duration,frameCount:Math.round(m.duration*m.fps)+(m.loop?0:1),origin:[-box.x0,-box.y0]};}
