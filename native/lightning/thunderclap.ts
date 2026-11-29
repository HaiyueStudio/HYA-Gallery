// Forked radial discharge and a floor shockwave with rolling dust. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {rng,pick,zigzag,stroke,crackle,sparkle,flare,scorch,band,outCubic,outQuad} from './lib';
import {ring} from './shapes';
import {Actor} from './actor';
import {Particles,Lights,SPARK,STREAK,GRIT,SMOKE,BIG} from '../ice/sim';
import {Simulation,advance} from '../fire/timeline';
const CLAP:f64=.12,CY:f64=-22,ASH:u32=0xff66555b,DUST:u32=0xff82636e,STONE:Array<u32>=[0xff7a5b65,0xff63424a,0xff452d34],BK:StaticArray<f64>=[1,.7,.95,.5,.8,.3];
class Discharge{constructor(public down:bool,public x1:f64,public y1:f64,public t0:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),hot:Particles=new Particles(R,[]),lights:Lights=new Lights(),REACH:f64=104,bolts:Array<Discharge>=[],landed:Array<bool>=[],t:f64=0,clapped:bool=false,A:Actor=new Actor();
function front(t:f64):f64{return t<CLAP?0:8+(REACH-8)*outCubic(clamp((t-CLAP)/.5));}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));REACH=P[6];ps=new Particles(R,palette(24,4));hot=new Particles(R,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2]);lights=new Lights();A=new Actor();bolts=[];landed=[];for(let i=0;i<8;i++){const down=i%2==0,side=i%4<2?-1:1,a=down?(side>0?R.range(.35,.75):Math.PI-R.range(.35,.75)):side>0?-R.range(.15,1.2):Math.PI+R.range(.15,1.2),L=down?-CY/sin(a):R.range(40,62),x1=cos(a)*L,y1=down?0:CY+sin(a)*L;bolts.push(new Discharge(down,x1,y1,CLAP+R.range(0,.06)));landed.push(false);}t=0;clapped=false;}
function draw():void{for(let i=0;i<bolts.length;i++){const b=bolts[i];if(b.down&&t>=b.t0)scorch(b.x1,0,9,pow(clamp(1-(t-b.t0)/1.1),1.3),1-smooth(1.4,1.85,t));}const u=(t-CLAP)/.5;if(u>0&&u<1)band(0,.5,front(t),.18,Math.max(2,16*(1-u)),1.25-u,[C[1],C[2],C[4],C[6]],true,u<.15);ps.draw(1);hot.draw(1);const f=i32(Math.floor(t*30+1e-4)),a=t-CLAP;if(a>=0&&a<.07)for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++)if(A.on(x,y))p.px(A.x+x,A.y+y,a<.035?WHITE:C[6]);if(a>=0&&a<.2){const q=a/.2;flare(0,CY,44*pow(1-q,1.4),1-q,C);if(q<.35)p.circle(0,CY,10*(1-q*2)+2,WHITE);p.glow(0,CY,44,C[5],.32*(1-q));}for(let i=0;i<bolts.length;i++){const b=bolts[i],ba=i32(Math.floor((t-b.t0)*30+1e-4));if(t<b.t0||ba>=BK.length)continue;const r=rng(P[1],3,i,ba>>1);stroke(zigzag(r,0,CY,b.x1,b.y1,.25,b.down?.5:.8),BK[ba],C,ba==0?1:.8,ba==0);if(b.down){p.circle(b.x1,-1,3*BK[ba]+1,C[5]);p.px(b.x1,-1,WHITE);p.glow(b.x1,-3,20,C[5],.5*BK[ba]);}else if(ba<2)sparkle(b.x1,b.y1,4,C[6],C[4],.4);}if(u>0&&u<1){band(0,.5,front(t),.18,Math.max(2,16*(1-u)),1.25-u,[C[1],C[2],C[4],C[6]],false,u<.15);for(let s:f64=-1;s<=1;s+=2)p.glow(s*front(t),-3,28,C[4],.45*(1-u));const ua=(t-CLAP)/.26,ra=8+60*outCubic(ua);if(ua<1)ring(0,CY,ra,Math.max(1,2*(1-ua)),ua<.25?C[5]:ua<.6?C[4]:C[3],.85-.85*ua,true);}if(a>.2&&a<.9){const r=rng(P[1],9,f),k=1-(a-.2)/.7;if(r.next()<.8){const x0=r.range(-14,14),y0=r.range(-34,-4),b=r.range(0,TAU),l=r.range(6,13);crackle(zigzag(r,x0,y0,x0+cos(b)*l,y0+sin(b)*l,.4,.3),.85*k+.1,C,.35);}}ps.draw(0);hot.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function update(dt:f64):void{t += dt;
if(t < CLAP && R.chance(60.0 * dt)){let a:f64=R.range(0.0,TAU),d:f64=R.range(16.0,30.0),T:f64=R.range(0.07,0.1),v:f64=(d * 3.0) / (exp(3.0 * T) - 1.0);
ps.spawn(i32(STREAK),cos(a) * d,CY + sin(a) * d * 0.8,-cos(a) * v,-sin(a) * v * 0.8,T,R.chance(0.5)?C[i32(6.0)]:C[i32(5.0)]);}
if(t >= CLAP && !clapped){clapped = true;
lights.add(0.0,CY - 10.0,100.0,C[i32(4.0)],0.65,0.45);
lights.add(0.0,CY,26.0,WHITE,0.5,0.07);
for(let i:f64=0.0;i < 64.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(170.0,380.0) * (sin(a) > 0.4?0.5:1.0);
ps.spawn(i32(SPARK),cos(a) * 6.0,CY + sin(a) * 6.0,cos(a) * sp,sin(a) * sp - 40.0,R.range(0.2,0.55));}
for(let i:f64=0.0;i < 8.0;i++)ps.spawn(i32(SMOKE),R.range(-8.0,8.0),CY + R.range(-6.0,6.0),R.range(-25.0,25.0),-R.range(10.0,30.0),R.range(0.8,1.3),mix(ASH,C[i32(4.0)],0.3),R.range(4.0,7.0),R.range(0.05,0.2));}
{const $items1:Array<Discharge>=bolts;for(let $i0:i32=0;$i0<$items1.length;$i0++){let i:f64=f64($i0),b:Discharge=$items1[$i0];if(b.down && !landed[i32(i)] && t >= b.t0){landed[i32(i)] = true;
lights.add(b.x1,-4.0,46.0,C[i32(4.0)],0.7,0.25);
for(let j:f64=0.0;j < 12.0;j++){let a:f64=-Math.PI / 2.0 + R.range(-1.2,1.2),sp:f64=R.range(70.0,240.0);
ps.spawn(i32(SPARK),b.x1,-1.0,cos(a) * sp,sin(a) * sp,R.range(0.2,0.5));}
for(let j:f64=0.0;j < 5.0;j++)hot.spawn(i32(SPARK),b.x1 + R.range(-2.0,2.0),-1.0,R.range(-80.0,80.0),-R.range(60.0,180.0),R.range(0.4,0.8));}}}
let fr:f64=front(t);
if(t > CLAP && t < CLAP + 0.5){const $items3:Array<f64>=[-1.0,1.0];for(let $i2:i32=0;$i2<$items3.length;$i2++){let s:f64=$items3[$i2];{if(R.chance(70.0 * dt))ps.spawn(i32(SMOKE),s * fr + R.range(-3.0,3.0),-R.range(1.0,4.0),s * R.range(10.0,40.0),-R.range(5.0,20.0),R.range(0.6,1.1),DUST,R.range(3.0,6.0) * (1.0 - 0.4 * (fr / REACH)),0.0,i32(BIG));
if(R.chance(50.0 * dt))ps.spawn(i32(GRIT),s * fr,-1.0,s * R.range(10.0,60.0),-R.range(60.0,180.0),R.range(0.8,1.3),pick(R,STONE),R.chance(0.3)?2.0:1.0);}}}
ps.update(dt);
hot.update(dt);
lights.update(dt);}