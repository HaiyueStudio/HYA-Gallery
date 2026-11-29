// Static stock artwork is an input; idle movement and tint are computed at runtime. MIT/Hugo Duprez.
import {p,P,mix} from '../ice/core';
import {ACTOR} from '../ice/freeze-input';
export function drawNative(t:f64):void{const w=load<i32>(ACTOR+16),h=load<i32>(ACTOR+20),x0=load<i32>(ACTOR+24),y0=load<i32>(ACTOR+28),up=f64(i32(Math.floor(t*3))%2)*P[6];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=load<u32>(ACTOR+32+usize((y*w+x)*4));if(c)p.px(x0+x,y0+y-(y<h-4?up:0),mix(c,u32(P[16]),P[7]));}}
