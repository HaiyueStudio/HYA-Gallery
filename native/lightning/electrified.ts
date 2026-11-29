// Pure status overlay driven by the supplied static silhouette. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,round,sin,cos,hypot,atan2,wrap,ri} from './core';
import {rng,pick,cycle,zigzag,crackle,flight,spark} from './lib';
import {Actor} from './actor';
const J:StaticArray<f64>=[3,1,22,.7,41,.9];
let C:Array<u32>=[],S:Array<u32>=[],A:Actor=new Actor(true),t:f64=0;
function mote(age:f64,life:f64,q:Rng,i:i32):void{const v=pick(q,A.edge),x0=v[0],y0=v[1],a=atan2(y0+19,x0)+q.range(-.6,.6),sp=q.range(50,110),v2=flight(x0,y0,cos(a)*sp,sin(a)*sp-20,age,.45,2.2,0);spark(v2[0],v2[1],v2[2],v2[3],1-age/life,S);}
export function drawNative(time:f64):void{t=time;C=palette(16,8);S=palette(24,4);A=new Actor(true);const f=i32(Math.floor(t*30+1e-6))%60;let ja:i32=-1,jk:f64=0;for(let i=0;i<6;i+=2)if(f>=J[i]&&f<J[i]+3){ja=i32(f-J[i]);jk=J[i+1];break;}const r0=rng(P[1],4,f);const oc=ja>=0?C[4]:r0.next()<.5?C[2]:C[1];for(let y=-1;y<=A.h;y++)for(let x=-1;x<=A.w;x++)if(!A.on(x,y)&&(A.on(x-1,y)||A.on(x+1,y)||A.on(x,y-1)||A.on(x,y+1)))p.px(A.x+x,A.y+y,oc);p.glow(0,-18,30,C[3],ja>=0?.55*jk:.16+.1*r0.next());p.glow(0,-2,22,C[4],.18);
 if(ja>=0){const lifts:StaticArray<f64>=[1.1,.6,-.2],lift=lifts[ja]*jk;for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const c=A.pixels[y*A.w+x];if(!c)continue;const l=(.299*(c&255)+.587*((c>>8)&255)+.114*((c>>16)&255))/255;p.px(A.x+x,A.y+y,C[1+i32(clamp(round(.4+l*6+lift),0,6))]);}p.glow(0,-19,26,C[5],.5*jk*(1-ja/3.0));}
 const r=rng(P[1],7,f>>1),n=2+(ja>=0?2:ri(r,0,1));for(let i=0;i<n;i++){const a=pick(r,A.edge),ang=r.range(0,TAU),d=r.range(6,14);let bx=a[0]+cos(ang)*d,by=a[1]+sin(ang)*d;for(let k=0;k<10;k++){const c=pick(r,A.edge);if(hypot(c[0]-bx,c[1]-by)<5&&hypot(c[0]-a[0],c[1]-a[1])>4){bx=c[0];by=c[1];}}const k=(f&1?.75:.95)*r.range(.6,1);crackle(zigzag(rng(P[1],8,f,i),a[0],a[1],bx,by,.42,.35),k,C,.4);for(let j=0;j<A.edge.length;j++){const e=A.edge[j];if(hypot(e[0]-a[0],e[1]-a[1])<3.5||hypot(e[0]-bx,e[1]-by)<3)p.px(e[0]-.5,e[1]-.5,C[5]);}}
 if(r.next()<(ja>=0?.9:.35)){const s=r.sign(),x0=s*r.range(3,8);crackle(zigzag(rng(P[1],9,f),x0,-1.5,x0+s*r.range(5,12),-.5,.45,.3),.7,C,.35);p.glow(x0,-1,10,C[5],.35);}
 for(let i=0;i<6;i+=2){const f0=J[i],k=J[i+1],age=wrap(t-f0/30,2);for(let j=0;j<9;j++){const q=rng(P[1],21,f0,j),life=q.range(.18,.4);if(age>=life)continue;const v=pick(q,A.edge),a=atan2(v[1]+19,v[0])+q.range(-.7,.7),sp=q.range(60,150)*k,v2=flight(v[0],v[1],cos(a)*sp,sin(a)*sp-30,age,.45,2.2,0);spark(v2[0],v2[1],v2[2],v2[3],1-age/life,S);}}
 cycle(t,2,8,P[1]+3,.15,.3,mote);
}
