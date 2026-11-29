// Pinned pixelfx candle: native algorithm, MIT/Hugo Duprez.
import {p,P,Paint,palette,NL,WHITE,mix,smooth,clamp,round,rng,wrap,sin,hypot} from './core';
import {Noise,flameTongue,floorLight,smokePuff,drift} from './lib';
let H:Array<u32>=[],X:Array<u32>=[],B:Array<u32>=[];let fl:f64=0;
const CALM:StaticArray<f64>=[1,1,5,.8,.88,3,.6,.72,2,.38,.52,1,.18,.3,0];
function dishColor(d:f64,a:f64):u32{return d>.82?B[0]:sin(a)<-.2?(d>.6?mix(B[3],H[3],.3*fl):B[2]):d>.55?B[1]:B[2];}
export function drawNative(t:f64):void{
 const D:f64=4,S=P[1];H=palette(16,9,true);const RT=palette(25,3);X=palette(28,6);B=palette(34,5);const N=new Noise(t,D,.35);
 fl=.86+.08*NL(t,D,2,S+1)+.06*NL(t,D,7,S+2);const stretch=Math.max(0,NL(t,D,.75,S+3)-.3)*.6,h=12*(1+stretch)*(.94+.06*fl),sway=NL(t,D,.5,S+4)*1.6+NL(t,D,1.5,S+5)*.5,GLOW=mix(mix(H[3],H[4],.5),WHITE,.3),cy=-19-h*.4;
 floorLight(0,1,26,5,GLOW,.3*fl);p.glow(sway*.3,cy,38*fl,GLOW,.42*fl);p.glowRing(sway*.3,cy,10,4,H[2],.12*fl);
 p.ellipseFn(0,1,10,2.6,0,dishColor);p.rect(-8,2,17,1,B[1]);p.rect(-7,3,15,1,B[0]);
 const cols:Array<u32>=[X[1],X[4],X[5],X[4],X[4],X[3],X[3],X[2],X[0]];
 for(let i=0;i<9;i++){const x=i-4;p.rect(x,-15,1,14,cols[i]);if(i==2)p.rect(x,-8,1,7,X[4]);}
 p.rect(-3,-1,7,1,X[2]);p.px(-4,-1,X[0]);p.px(4,-1,X[0]);p.rect(-3,-16,7,1,mix(X[5],H[2],.25*fl));p.px(-4,-16,X[1]);p.px(4,-16,X[1]);p.rect(-2,-15,5,1,mix(X[5],H[1],.5*fl));p.rect(-1,-15,3,1,mix(X[4],H[2],.45*fl));
 p.rect(3,-15,1,8,X[4]);p.rect(4,-14,1,7,X[3]);p.px(5,-13,X[0]);p.rect(5,-12,1,5,X[0]);p.rect(3,-7,2,2,X[4]);p.px(5,-7,X[3]);p.px(5,-6,X[2]);p.px(6,-7,X[0]);p.px(6,-6,X[0]);p.rect(3,-5,3,1,X[0]);p.px(3,-14,X[5]);p.rect(-4,-15,1,4,X[4]);p.px(-5,-13,X[1]);p.px(-5,-12,X[1]);p.px(-4,-11,X[3]);
 const run=(t%D)/D,swell=smooth(0,.3,run),slide=smooth(.3,.85,run),set=smooth(.85,1,run);if(set<1&&swell>.15){const by=round(-14+7*slide);p.px(4,by,mix(X[5],H[1],.4*fl));if(swell>.6&&set<.5){p.px(5,by,X[4]);p.px(5,by+1,X[2]);}}
 p.line(0,-16,0,-18,X[0]);p.px(0,-18,H[4]);flameTongue(0,-18,h,2.6,sway,N,S*31,H,CALM,.25,.6);for(let dx=-2;dx<=2;dx++){const a=1-f64(abs(dx))*.2;p.dot(dx,-18,abs(dx)==2?RT[0]:RT[1],a);if(abs(dx)<=1)p.dot(dx,-17,RT[0],.7);}p.px(0,-19,RT[2]);
 for(let i=0;i<6;i++){const r=rng(S+300,i),born=r.next()*D,vx=r.range(-1.5,1.5),vy=-r.range(8,12),life=r.range(1.4,2.2),s=r.range(.8,1.2);for(let age=wrap(t-born,D);age<life;age+=D){const q=drift(sway,-19-h,vx,vy,age,1,-6,1,.8);smokePuff(q[0]+NL(t-age,D,.6,S+60)*(1+age*2),q[1],1-age/life,s,0,false,.6);}}
 for(let i=0;i<10;i++){const r=rng(S+400,i),born=r.next()*D,x=r.range(-20,20),y=r.range(-44,-8),vx=r.range(-3,3),vy=r.range(-4,2),life=r.range(2.5,4),ph=r.range(0,6.3);for(let age=wrap(t-born,D);age<life;age+=D){const xx=x+vx*age+sin(age*1.3+ph)*2,yy=y+vy*age,d=hypot(xx,yy-cy),k=Math.min(1,Math.min(age*2,(life-age)*2))*clamp(1.2-d/26);if(k>.15){p.dot(xx,yy,k>.6?H[1]:H[3],k);p.glow(xx,yy,3,H[2],.2*k);}}}
 p.glow(sway*.5,-19-h*.3,10,H[1],.35*fl);
}
