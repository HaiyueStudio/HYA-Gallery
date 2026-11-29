import type {MeleeModule} from './melee-source.js';
export interface FireModule extends MeleeModule {meta:MeleeModule['meta']&{loop:boolean};}
export interface FireSpec {mod:FireModule;options:Record<string,unknown>;acted:boolean;box:{x0:number;y0:number;x1:number;y1:number};width:number;height:number;fps:number;loop:boolean;duration:number;frameCount:number;origin:number[];windup:number;hitTimes:number[];timing:unknown;refinement:{id:string;version:number;blendLength:number}|null;}
export const FIRE_SOURCES:Record<string,FireModule>;
export function fireSpec(id:string,parameters?:Record<string,unknown>):FireSpec;
export function renderFire(id:string,parameters?:Record<string,unknown>):FireSpec&{frames:Uint8ClampedArray[];hits:{time:number;stop?:number;t:number}[]};
