import type {ActorImage} from './actor.ts';
import type {FireModule} from './fire-source.js';
import type {IceActor} from './ice-actor.js';
export interface IceSpec {mod:FireModule;options:Record<string,unknown>;acted:boolean;actor:IceActor|null;box:{x0:number;y0:number;x1:number;y1:number};width:number;height:number;fps:number;loop:boolean;duration:number;frameCount:number;origin:number[];windup:number;hitTimes:number[];timing:unknown;}
export const ICE_SOURCES:Record<string,FireModule>;
export function iceSpec(id:string,parameters?:Record<string,unknown>,actorImage?:ActorImage):IceSpec;
export function renderIce(id:string,parameters?:Record<string,unknown>,actorImage?:ActorImage):IceSpec&{frames:Uint8ClampedArray[];hits:{time:number;stop?:number;t:number}[]};
