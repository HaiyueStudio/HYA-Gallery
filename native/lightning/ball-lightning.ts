// Runtime drifting corona, analytic wake and grounded discharge. MIT/Hugo Duprez.
import {p,P,palette,TAU,WHITE,clamp,sin,cos,ri} from './core';
import {rng,cycle,zigzag,stroke,crackle,flight,spark} from './lib';
import {Rng} from './core';
let C:Array<u32>=[],S:Array<u32>=[],t:f64=0,f:i32=0;
function at(t:f64):Array<f64>{const a=t/4*TAU;return [38*sin(a)+9*sin(2*a+1),-42+13*sin(2*a+.4)+6*sin(3*a+.5)];}
function mote(age:f64,life:f64,q:Rng,i:i32):void{const b=at(t-age),k=1-age/life,a=q.range(0,TAU),sp=q.range(4,14),mx=b[0]+cos(a)*sp*age+q.range(-3,3),my=b[1]+sin(a)*sp*age+6*age+q.range(-3,3);if(k>.25||f%2)p.px(mx,my,k>.6?C[6]:k>.3?C[4]:C[3]);p.glow(mx,my,3,C[4],.3*k);}
export function drawNative(time:f64):void{t=time;C=palette(16,8);S=palette(24,4);f=i32(Math.floor(t*30+1e-6))%120;const r=rng(P[1],1,f),pos=at(t),x=pos[0],y=pos[1];
 p.glow(x,-2,30,C[3],.12+.3*clamp((y+60)/40));
 for(let i=14;i>=1;i--){const a=at(t-i*.034),u=f64(i)/14,rr=3*(1-u)+.3;if(u>.6&&(i+f)%2)continue;p.circle(a[0],a[1],rr+.8,u<.35?C[3]:C[2]);p.circle(a[0],a[1],rr,u<.35?C[6]:u<.7?C[5]:C[4]);p.glow(a[0],a[1],7*(1-u)+3,C[4],.25*(1-u));}
 cycle(t,4,40,P[1]+5,.5,1,mote);
 const R0=5.2+.6*sin(t*9)+.4*r.range(-1,1);p.circle(x,y,R0+1.3,C[2]);p.circle(x,y,R0,C[4]);p.circle(x-.4,y-.4,R0*.72,C[5]);
 for(let i=0;i<3;i++){const a=t*(5+i*2.3)+i*2.1,d=R0*.6;p.circle(x+cos(a)*d,y+sin(a)*d*.8,1.2,i?C[6]:WHITE);}p.circle(x-.6,y-.6,R0*.32,WHITE);
 for(let i=0;i<8;i++){if(r.next()<.35)continue;const a=f64(i)/8*TAU+t*2+r.range(-.2,.2),l=r.range(1.5,4);p.line(x+cos(a)*(R0+1),y+sin(a)*(R0+1),x+cos(a)*(R0+1+l),y+sin(a)*(R0+1+l),i%2?C[5]:C[4]);}p.glow(x,y,30,C[4],.3);p.glow(x,y,9,C[6],.1);
 for(let i=0;i<2+(r.next()<.4?1:0);i++){const a=r.range(0,TAU),l=r.range(5,11),x0=x+cos(a)*(R0+1),y0=y+sin(a)*(R0+1),b=a+r.range(-.7,.7);crackle(zigzag(r,x0,y0,x0+cos(b)*l,y0+sin(b)*l,.4,.3),r.range(.4,.7),C,.25);}
 const za=f-62,z=at(62.0/30),gx=z[0]+rng(P[1],3).range(-10,10);if(za>=0&&za<4){const ks:StaticArray<f64>=[1,.6,.9,.4],k=ks[za];stroke(zigzag(rng(P[1],4,f),x,y+R0,gx,0,.28,.4),k,C,.7,za==0);p.circle(gx,-1,2.5*k+1,C[5]);p.px(gx,-1,WHITE);p.glow(gx,-4,34,C[4],.6*k);}
 const sa=(((t-62.0/30)%4)+4)%4;for(let j=0;j<14;j++){const q=rng(P[1],7,j),life=q.range(.25,.55);if(sa>=life)continue;const a=-Math.PI/2+q.range(-1.3,1.3),sp=q.range(50,170),v=flight(gx,-1,cos(a)*sp,sin(a)*sp,sa,.45,2.2,0);spark(v[0],v[1],v[2],v[3],1-sa/life,S);}
}
