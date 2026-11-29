export interface MeleeModule {meta:{name:string;desc:string;tags:string[];size:number[];origin:number[];duration:number;fps:number;options:Record<string,number|string|string[]>};act:unknown;}
export interface MeleeSpec {mod:MeleeModule;options:Record<string,unknown>;acted:boolean;box:{x0:number;y0:number;x1:number;y1:number};width:number;height:number;fps:number;frameCount:number;duration:number;origin:number[];windup:number;hitTimes:number[];timing:{hits:{t:number;freeze:number;shake:number;amp:number;push:number}[]};}
export const MELEE_SOURCES:Record<string,MeleeModule>;
export const UPSTREAM_COMMIT:string;
export function meleeSpec(id:string,parameters?:Record<string,unknown>):MeleeSpec;
export function renderMelee(id:string,parameters?:Record<string,unknown>):MeleeSpec&{frames:Uint8ClampedArray[];hits:{time:number;stop?:number;t:number}[]};
