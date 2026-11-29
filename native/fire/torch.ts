// Pinned pixelfx torch native port, MIT/Hugo Duprez.
import {p,P,Paint,palette,NL,mix,rand,clamp,sin,round} from './core';
import {Burn} from './lib';
let H:Array<u32>=[],W:Array<u32>=[],I:Array<u32>=[];let t:f64=0,fl:f64=0;
const T:StaticArray<f64>=[-1.9,-1,.74,2,1,2.1,-1,.7,2,1,-3.4,.5,.42,1.6,0,3.6,.5,.46,1.6,0,0,0,1,2.9,0];
function plate(x:f64,y:f64,o:Paint):u32{if(x< -5||x>5||y< -5||y>11)return I[0];const rv=abs(x)<.6&&(abs(y+3.5)<.6||abs(y-9.5)<.6);if(rv)return mix(I[4],H[3],.35*fl);if(y< -4||x< -4)return mix(I[3],H[4],.3*fl);if(y>10||x>4)return I[1];return y<2?I[2]:I[1];}
function handle(x:f64,y:f64,o:Paint):u32{const half=1.3+clamp((14-y)/26)*.9;if(abs(x)>half+.5||y>14.5)return 0;if(abs(x)>half-.5||y>13.5)return W[0];const g=rand(Math.floor(y/3),round(x),9);return x<-.3?(g<.3?W[2]:W[4]):g<.4?W[1]:W[2];}
function head(x:f64,y:f64,o:Paint):u32{const v=(y+17.5)/7.5,half=4.6-v*1.9;if(abs(x)>half+.5||y< -17.5||y> -9.5)return 0;if(abs(x)>half-.5||y> -10.5)return W[0];const cord=Math.floor(y-x*.6+40)%3==0,h=rand(Math.floor(x),Math.floor(y),31);if(v<.45){if(h<.42){const g=.5+.5*sin((t/2)*Math.PI*4+h*40);o.k=.3*g;return g>.66?H[2]:g>.33?H[4]:H[5];}return h<.75?W[0]:W[1];}if(cord)return I[2];return x< -1?W[3]:x<1.5?W[2]:W[1];}
export function drawNative(time:f64):void{t=time;H=palette(16,9,true);W=palette(25,6);I=palette(31,5);const S=P[1];fl=.74+.16*NL(t,2,7.3,S+1)+.1*NL(t,2,19,S+2);p.shade(-5.5,-5.5,5.5,11.5,plate);p.shade(-3,-12,3,15,handle);p.rect(-3,-2,7,4,I[0]);p.rect(-2,-1,5,1,mix(I[4],H[3],.3*fl));p.rect(-2,0,5,1,I[2]);
 const b=new Burn(t,2,S,H,20,T);b.Y=-16;b.leanK=.12;b.spread=4;b.puffRate=10;b.lickRate=5;b.smokeRate=7;b.smokeSize=2.3;b.smokeLo=1.3;b.smokeHi=2.1;b.emberRate=7;b.glowR=48;b.glowK=1.25;b.wind=2;b.prepare();b.tongues(true);b.tongues(false);p.shade(-6,-18,6,-9,head);b.airborne();b.embers();b.light();
}
