// Pinned pixelfx brazier native port, MIT/Hugo Duprez.
import {p,P,Paint,palette,NL,WHITE,mix,rand,clamp,sin,cos,rng,wrap,hypot,round} from './core';
import {Burn,drift,spark,ember,floorLight} from './lib';
let H:Array<u32>=[],I:Array<u32>=[];let t:f64=0,fl:f64=0,S:f64=0;
const T:StaticArray<f64>=[-7,-1.5,.5,2,1,7.2,-1.5,.55,2,1,-3,-2.5,.84,2.2,1,3.3,-2.5,.86,2.2,1,-11.5,.5,.2,1.5,0,11.5,.5,.22,1.5,0,-8.3,0,.34,2,0,8.5,0,.38,2,0,-4.7,-.5,.6,2.8,0,4.9,-.5,.64,2.8,0,0,-1,1,3.6,0];
function farRing(d:f64,a:f64):u32{return d>.6?I[2]:0;}
function nearRing(d:f64,a:f64):u32{return sin(a)>0&&d>.55?(d>.85?I[0]:I[3]):0;}
function rim(d:f64,a:f64):u32{return sin(a)<0&&d>.7?(d>.88?I[0]:mix(I[3],H[4],.3*fl)):0;}
function leg(x0:f64,y0:f64,x1:f64,y1:f64):void{p.line(x0,y0,x1,y1,I[0]);p.line(x0+1,y0,x1+1,y1,I[2]);p.line(x0+2,y0,x1+2,y1,I[0]);}
function bowl(x:f64,y:f64,o:Paint):u32{const v=(y+25)/9,hw=15*Math.sqrt(Math.max(0,1-v*v*.9))-(v>.5?(v-.5)*6:0);if(abs(x)>hw+.5||y< -25)return 0;if(abs(x)>hw-.5||v>.92)return I[0];if(y< -24)return mix(I[3],H[4],.5*fl);if(y< -23)return I[2];if(y< -22)return round(x)%4==0?mix(I[4],H[4],.25*fl):I[0];return x< -15*.45?I[2]:x<15*.25?I[1]:I[0];}
function coals(x:f64,y:f64,o:Paint):u32{const top=-26-4*Math.max(0,1-(x/14)*(x/14));if(y<top||y> -24.5||abs(x)>14.5)return 0;const lump=rand(Math.floor((x+Math.floor(y)*1.5)/3),Math.floor(y/2),S+20),edge=y<top+1;if(rand(Math.floor(x),Math.floor(y),S+21)<.16||(edge&&lump<.3))return I[0];const g=(.5+.5*sin((t/3)*Math.PI*4+lump*40))*(edge?.7:1);o.k=.3*g;return g>.72?H[2]:g>.5?H[3]:g>.3?H[4]:g>.15?H[5]:H[6];}
export function drawNative(time:f64):void{t=time;S=P[1];H=palette(16,9,true);I=palette(25,5);const D:f64=3;fl=.74+.16*NL(t,D,7.3,S+1)+.1*NL(t,D,19,S+2);const GLOW=mix(mix(H[3],H[4],.5),WHITE,.25),SPARKS:Array<u32>=[H[1],H[2],H[4],H[5]],EMB:Array<u32>=[H[1],H[2],H[4],H[6]];
 floorLight(0,.5,40,7,GLOW,.32*fl);p.ellipseFn(0,-9,9,1.8,0,farRing);leg(-6,-17,-12,-1);leg(4,-17,10,-1);p.rect(-14,-1,5,1,I[2]);p.rect(-15,0,6,1,I[0]);p.px(-15,-1,I[3]);p.rect(9,-1,5,1,I[2]);p.rect(9,0,6,1,I[0]);p.px(13,-1,I[3]);p.rect(-1,-16,3,15,I[0]);p.rect(0,-16,1,15,mix(I[3],H[4],.15*fl));p.rect(-2,-1,5,1,I[2]);p.rect(-2,0,5,1,I[0]);p.ellipseFn(0,-9,9,1.8,0,nearRing);p.ellipseFn(0,-25,15,3,0,rim);
 const b=new Burn(t,D,S,H,32,T);b.Y=-25;b.leanK=.1;b.spread=7;b.puffRate=8;b.lickRate=4;b.smokeRate=14;b.smokeSize=3;b.smokeLo=1.6;b.smokeHi=2.4;b.emberRate=10;b.glowR=58;b.glowK=1.4;b.wind=3;b.prepare();b.tongues(true);b.tongues(false);p.shade(-15,-31,15,-24,coals);p.shade(-16,-26,16,-16,bowl);b.airborne();b.embers();b.light();
 for(let i=0;i<60;i++){const r=rng(S+600,i),born=r.next()*D,side=r.range(-1,1),x=side*8,y=-25-r.range(4,18),vx=side*r.range(10,40),vy=-r.range(70,150),life=r.range(.7,1.7),a=r.range(0,6.3),w=r.range(1.8,3.2),m=r.range(3,8),big=r.chance(.12);for(let age=wrap(t-born,D);age<life;age+=D){const q=drift(x,y,vx,vy,age,0,-22,1.9,1.9),k=1-age/life,wob=m*(sin(age*w+a)-sin(a))*Math.min(1,age*1.5),wv=m*w*cos(age*w+a)*Math.min(1,age*1.5);if(hypot(q[2]+wv,q[3])>40)spark(q[0]+wob,q[1],q[2]+wv,q[3],k,SPARKS);else ember(q[0]+wob,q[1],k,big?2:1,EMB,age*40+a);}}
}
