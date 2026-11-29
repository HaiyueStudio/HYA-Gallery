// Source-neutral callbacks for blended discs and ellipses, evaluated at runtime.
import {p,Paint,atan2} from './core';
let X:f64=0,Y:f64=0,RX:f64=1,RY:f64=1,C:u32=0,A:f64=1,colorFn:((d:f64,a:f64)=>u32)|null=null,alphaFn:((d:f64,a:f64)=>f64)|null=null;
function discPixel(x:f64,y:f64,sx:i32,sy:i32):void{const dx=x-X,dy=y-Y,d2=dx*dx+dy*dy;if(d2>RX*RX)return;const d=Math.sqrt(d2)/RX,a=atan2(dy,dx);p.blendPx(sx,sy,colorFn?colorFn!(d,a):C,alphaFn?alphaFn!(d,a):A);}
function ellipsePixel(x:f64,y:f64,o:Paint):u32{const dx=(x-X)/RX,dy=(y-Y)/RY,d2=dx*dx+dy*dy;if(d2>1)return 0;const d=Math.sqrt(d2),a=atan2(dy,dx);o.a=alphaFn?alphaFn!(d,a):A;return colorFn?colorFn!(d,a):C;}
export function disc(x:f64,y:f64,r:f64,c:u32,a:f64,cf:((d:f64,a:f64)=>u32)|null=null,af:((d:f64,a:f64)=>f64)|null=null):void{if(r<.5){p.blend(x,y,cf?cf(0,0):c,af?af(0,0):a);return;}X=x;Y=y;RX=r;RY=r;C=c;A=a;colorFn=cf;alphaFn=af;p.each(x-r,y-r,x+r,y+r,discPixel);}
export function ellipse(x:f64,y:f64,rx:f64,ry:f64,c:u32,a:f64=1,cf:((d:f64,a:f64)=>u32)|null=null,af:((d:f64,a:f64)=>f64)|null=null):void{if(rx<=0||ry<=0)return;X=x;Y=y;RX=rx;RY=ry;C=c;A=a;colorFn=cf;alphaFn=af;p.shade(x-rx,y-ry,x+rx,y+ry,ellipsePixel);}
