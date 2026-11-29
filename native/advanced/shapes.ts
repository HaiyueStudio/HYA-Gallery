// Source-neutral rings/arcs with angular shading and floor clipping.
import {p,Paint,atan2,sin,TAU,WHITE} from './core';
let X:f64=0,Y:f64=0,R:f64=0,W:f64=0,A:f64=1,C:u32=0,colors:Array<u32>=[],mode:i32=0,a0:f64=NaN,a1:f64=0,clip:bool=false;
let alphaFn:((v:f64,a:f64)=>f64)|null=null;
function shade(x:f64,y:f64,o:Paint):u32{const dx=x-X,dy=y-Y,d2=dx*dx+dy*dy,r0=Math.max(0,R-W);if(d2>R*R||d2<r0*r0)return 0;const ang=atan2(dy,dx);let u:f64=0;if(!isNaN(a0)){let a=ang-a0;a-=Math.floor(a/TAU)*TAU;if(a>a1-a0)return 0;u=a/(a1-a0);}o.a=mode==3&&alphaFn?alphaFn!(W>0?(Math.sqrt(d2)-r0)/(R-r0||1):1,ang):clip&&Y+sin(ang)*R> -1?0:A;if(mode==1)return ang>2.2&&ang<3.3?colors[5]:ang>.3&&ang<1.3?colors[4]:colors[3];if(mode==2)return u>.25&&u<.7?WHITE:colors[6];return C;}
export function ring(x:f64,y:f64,r:f64,w:f64,c:u32,a:f64=1,clipped:bool=false):void{X=x;Y=y;R=r;W=w;C=c;A=a;mode=0;a0=NaN;clip=clipped;p.shade(x-r,y-r,x+r,y+r,shade);}
export function glassRing(x:f64,y:f64,r:f64,w:f64,C:Array<u32>):void{X=x;Y=y;R=r;W=w;colors=C;A=1;mode=1;a0=NaN;clip=false;p.shade(x-r,y-r,x+r,y+r,shade);}
export function glassArc(x:f64,y:f64,r:f64,w:f64,from:f64,to:f64,C:Array<u32>):void{X=x;Y=y;R=r;W=w;colors=C;A=1;mode=2;a0=from;a1=to;clip=false;p.shade(x-r,y-r,x+r,y+r,shade);}

export function ringAlpha(x:f64,y:f64,r:f64,w:f64,c:u32,fn:(v:f64,a:f64)=>f64):void{X=x;Y=y;R=r;W=w;C=c;mode=3;alphaFn=fn;a0=NaN;clip=false;p.shade(x-r,y-r,x+r,y+r,shade);}
