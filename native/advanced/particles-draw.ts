// Original generic FIRE drawing, in list order. MIT/Hugo Duprez.
import {p,pow} from './core';
export const FIRE_RAMP:Array<u32>=[0xffffffff,0xffa6f3ff,0xff6be2ff,0xff3dc2ff,0xff2a8aff,0xff1d56f2,0xff1f28c9,0xff171f8a,0xff12174a];
export function originalFire(x:f64,y:f64,k:f64,size:f64,frac:f64):void{const age=1-k,n=FIRE_RAMP.length,heat=Math.min(.999,pow(age,.62)+frac*.1),idx=i32(Math.min(n-2,Math.floor(heat*(n-1)))),r=size*(.55+.45*Math.min(1,age*7))*(1-age*.55),c=FIRE_RAMP[idx];if(idx>=n-2){p.disc(x,y,r,c,Math.min(1,k*3)*.85);return;}p.circle(x,y,r,FIRE_RAMP[i32(Math.min(n-1,idx+2))]);p.circle(x-r*.16,y-r*.22,r*.78,c);if(r>1.6)p.circle(x,y-r*.9,r*.42,c);if(idx<=3&&r>1.8)p.circle(x-r*.28,y-r*.34,r*.36,FIRE_RAMP[i32(Math.max(0,idx-1))]);if(idx<6)p.glow(x,y,r*2.4+2,c,.18*k);}
