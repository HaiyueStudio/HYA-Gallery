// Replaceable static silhouette; no base actor is drawn into the skill.
import {p} from './core';
import {Actor} from '../lightning/actor';
export {Actor} from '../lightning/actor';
export function mask(A:Actor,c:u32,a:f64=1):void{for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++)if(A.on(x,y))p.dot(A.x+x,A.y+y,c,a);}
export function outline(A:Actor,c:u32,a:f64=1):void{for(let y=-1;y<=A.h;y++)for(let x=-1;x<=A.w;x++)if(!A.on(x,y)&&(A.on(x-1,y)||A.on(x+1,y)||A.on(x,y-1)||A.on(x,y+1)))p.dot(A.x+x,A.y+y,c,a);}
export function luma(c:u32):f64{return (.299*(c&255)+.587*((c>>8)&255)+.114*((c>>16)&255))/255;}
