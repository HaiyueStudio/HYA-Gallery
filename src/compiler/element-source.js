// Source metadata and independent reference only; never linked into production HYA.
import './lightning-source.js';
import {iceActor} from './ice-actor.js';
import * as m0 from '../../vendor/pixelfx/src/fx/explosions/barrel-explosion.js';
import * as m1 from '../../vendor/pixelfx/src/fx/explosions/big-explosion.js';
import * as m2 from '../../vendor/pixelfx/src/fx/explosions/cartoon-pow.js';
import * as m3 from '../../vendor/pixelfx/src/fx/explosions/dirt-explosion.js';
import * as m4 from '../../vendor/pixelfx/src/fx/explosions/firework-burst.js';
import * as m5 from '../../vendor/pixelfx/src/fx/explosions/firework-rocket.js';
import * as m6 from '../../vendor/pixelfx/src/fx/explosions/grenade.js';
import * as m7 from '../../vendor/pixelfx/src/fx/explosions/implosion.js';
import * as m8 from '../../vendor/pixelfx/src/fx/explosions/nuke.js';
import * as m9 from '../../vendor/pixelfx/src/fx/explosions/plasma-explosion.js';
import * as m10 from '../../vendor/pixelfx/src/fx/explosions/small-explosion.js';
import * as m11 from '../../vendor/pixelfx/src/fx/explosions/smoke-bomb.js';
import * as m12 from '../../vendor/pixelfx/src/fx/shadow/black-hole.js';
import * as m13 from '../../vendor/pixelfx/src/fx/shadow/curse.js';
import * as m14 from '../../vendor/pixelfx/src/fx/shadow/dark-explosion.js';
import * as m15 from '../../vendor/pixelfx/src/fx/shadow/eclipse.js';
import * as m16 from '../../vendor/pixelfx/src/fx/shadow/grasping-hands.js';
import * as m17 from '../../vendor/pixelfx/src/fx/shadow/hex-sigil.js';
import * as m18 from '../../vendor/pixelfx/src/fx/shadow/life-steal.js';
import * as m19 from '../../vendor/pixelfx/src/fx/shadow/necro-skulls.js';
import * as m20 from '../../vendor/pixelfx/src/fx/shadow/shadow-flames.js';
import * as m21 from '../../vendor/pixelfx/src/fx/shadow/shadow-tendrils.js';
import * as m22 from '../../vendor/pixelfx/src/fx/shadow/soul-drain.js';
import * as m23 from '../../vendor/pixelfx/src/fx/shadow/void-orb.js';
export const ELEMENT_SOURCES={"explosions/barrel-explosion":m0,"explosions/big-explosion":m1,"explosions/cartoon-pow":m2,"explosions/dirt-explosion":m3,"explosions/firework-burst":m4,"explosions/firework-rocket":m5,"explosions/grenade":m6,"explosions/implosion":m7,"explosions/nuke":m8,"explosions/plasma-explosion":m9,"explosions/small-explosion":m10,"explosions/smoke-bomb":m11,"shadow/black-hole":m12,"shadow/curse":m13,"shadow/dark-explosion":m14,"shadow/eclipse":m15,"shadow/grasping-hands":m16,"shadow/hex-sigil":m17,"shadow/life-steal":m18,"shadow/necro-skulls":m19,"shadow/shadow-flames":m20,"shadow/shadow-tendrils":m21,"shadow/soul-drain":m22,"shadow/void-orb":m23};
export function elementSpec(id,parameters={},actorImage){const mod=ELEMENT_SOURCES[id];if(!mod)throw Error('Unknown native source '+id);const m=mod.meta,options={light:parameters.light??1};for(const [key,value]of Object.entries(m.options))options[key]=Array.isArray(value)?value.map((c,i)=>parameters[key+i]??c):parameters[key]??value;if(actorImage)options.actor=iceActor(actorImage);const factor=id==='explosions/small-explosion'?1.4:1,box={x0:Math.floor(-m.origin[0]*factor)-8,y0:Math.floor(-m.origin[1]*factor)-8,x1:Math.ceil((m.size[0]-m.origin[0])*factor)+8,y1:Math.ceil((m.size[1]-m.origin[1])*factor)+8};return {mod,options,box,width:box.x1-box.x0,height:box.y1-box.y0,fps:m.fps,loop:!!m.loop,duration:m.duration,frameCount:Math.round(m.duration*m.fps)+(m.loop?0:1),origin:[-box.x0,-box.y0]};}
