// Three sequential links, re-struck channels, target nodes and grounding. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {rng,pick,zigzag,bowed,stroke,crackle,trace,scorch,sparkle,outCubic,outQuad,Bolt} from './lib';
import {Particles,Lights,SPARK,STREAK,STAR,SMOKE} from '../ice/sim';
import {Simulation,advance} from '../fire/timeline';
const HAND:Array<f64>=[10,-16],HOPS:Array<Array<f64>>=[[58,-22],[104,-30],[150,-19]],pts:Array<Array<f64>>=[HAND,HOPS[0],HOPS[1],HOPS[2]];
const WIND:f64=.12,LEAP:f64=.05,GAP:f64=.075,HOLD:f64=.78,BREAK:f64=.16,ASH:u32=0xff66555b;
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),hot:Particles=new Particles(R,[]),lights:Lights=new Lights(),hit:Array<bool>=[],popped:Array<bool>=[],ground:Array<f64>=[],t:f64=0;
function lerp(a:f64,b:f64,u:f64):f64{return a+(b-a)*u;}
function on(i:f64):f64{return WIND+i*GAP+LEAP;}
function off(i:f64):f64{return HOLD+i*.05;}
function level(i:f64,t:f64):f64{const a=t-on(i);if(a<0)return 0;const ks:StaticArray<f64>=[1,.55,1],j=i32(Math.floor(a*30)),hum=a<.1?(j<3?ks[j]:1):.78+.22*sin(t*61+i)*sin(t*23+i*2),b=t-off(i);return b<0?hum:b<BREAK?hum*(1-b/BREAK)*(i32(Math.floor(b*60))%3==1?.5:1):0;}
function shape(i:i32,f:f64,salt:f64=0):Bolt{const r=rng(P[1],31+salt,i,f),a=pts[i],b=pts[i+1],L=hypot(b[0]-a[0],b[1]-a[1]);return bowed(r,a[0],a[1],b[0],b[1],-L*r.range(.05,.15),.2,.08);}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));ps=new Particles(R,palette(24,4));hot=new Particles(R,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2]);lights=new Lights();hit=[false,false,false];popped=[false,false,false];ground=[];for(let i=0;i<3;i++)ground.push(HOPS[i][0]+R.range(-5,5));t=0;}
function draw():void{for(let i=0;i<3;i++){const a=t-on(i);if(a<0)continue;const T0=Math.min(1,a/.2)*pow(clamp(1-(t-off(i))/.7),1.3)*.9;scorch(ground[i],0,7,T0,1-smooth(1.35,1.75,t));}ps.draw(1);hot.draw(1);const f=i32(Math.floor(t*30+1e-4)),f2=f>>1,kh=t<WIND?t/WIND:level(0,t);if(kh>.02){const r=(1.2+1.6*kh+sin(t*53)*.4)*Math.min(1,kh*1.5);p.circle(10,-16,r+1.2,C[4]);p.circle(10,-16,r,C[6]);p.circle(10,-16,r*.5,WHITE);p.glow(10,-16,18,C[4],.6*kh);if(t>WIND*.5){const r2=rng(P[1],5,f),a=r2.range(0,TAU),d=r2.range(4,8);crackle(zigzag(r2,10,-16,10+cos(a)*d,-16+sin(a)*d,.4,.3),.6*kh,C,.3);}}
 for(let i=0;i<3;i++){const x=HOPS[i][0],y=HOPS[i][1],t0=WIND+i*GAP;if(t>=t0&&t<on(i)){const u=outQuad((t-t0)/LEAP),b=shape(i,-1),trunk=new Bolt([b.paths[0]]);stroke(trunk,1,C,.75,false,0,.5,1,u);const tp=b.paths[0].pts,v=tp[i32(Math.min(tp.length-1,Math.floor(u*(tp.length-1))))];p.circle(v[0],v[1],2,WHITE);p.glow(v[0],v[1],16,C[5],.7);}const k=level(i,t);if(k>0)stroke(shape(i,f2),k,C,.75);else if(t>=off(i)+BREAK&&t<off(i)+BREAK+.35){const g=1-(t-off(i)-BREAK)/.35,b=shape(i,Math.floor((off(i)+BREAK)*15));trace(b.paths[0].pts,g>.5?C[4]:C[2],g*.9);}const a=t-on(i);if(a>=0&&a<.09){const q=a/.09;p.circle(x,y,6*(1-q)+1.5,C[5]);p.circle(x,y,5*(1-q),WHITE);sparkle(x,y,round(10*(1-q)),C[6],C[4],.6);}if(k>.05){const r=(2.6+sin(t*47+i)*.7)*k;p.circle(x,y,r+1.5,C[2]);p.circle(x,y,r+.7,C[5]);p.circle(x,y,r*.6,WHITE);p.glow(x,y,26,C[4],.6*k);p.glow(x,y,8,C[6],.5*k);const r2=rng(P[1],11,i,f);for(let j=0;j<(t-on(i)<.12?2:1);j++){const a0=r2.range(0,TAU),a1=a0+r2.sign()*r2.range(.5,1),d0=r2.range(4,6),d1=r2.range(5,8);crackle(zigzag(r2,x+cos(a0)*d0,y+sin(a0)*d0,x+cos(a1)*d1,y+sin(a1)*d1,.35,0),r2.range(.45,.7)*k,C,.25);}if(r2.next()<.3*k){const gx=ground[i]+r2.range(-3,3);crackle(zigzag(r2,x+r2.range(-2,2),y+3,gx,-.5,.3,.35),.75*k,C,.35);p.glow(gx,-1,12,C[5],.5*k);p.px(gx,-1,WHITE);}}}ps.draw(0);hot.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function update(dt:f64):void{t += dt;
if(t < WIND && R.chance(70.0 * dt)){let a:f64=R.range(0.0,TAU),d:f64=R.range(10.0,24.0),T:f64=R.range(0.06,0.1),v:f64=(d * 3.0) / (exp(3.0 * T) - 1.0);
ps.spawn(i32(STREAK),HAND[i32(0.0)] + cos(a) * d,HAND[i32(1.0)] + sin(a) * d,-cos(a) * v,-sin(a) * v,T,R.chance(0.5)?C[i32(6.0)]:C[i32(5.0)]);}
{const $items1:Array<Array<f64>>=HOPS;for(let $i0:i32=0;$i0<$items1.length;$i0++){let i:f64=f64($i0),$v2:Array<f64>=$items1[$i0],x:f64=$v2[0],y:f64=$v2[1];{if(!hit[i32(i)] && t >= on(i)){hit[i32(i)] = true;
let $v3:Array<f64>=pts[i32(i)],px:f64=$v3[0],py:f64=$v3[1],dir:f64=atan2(y - py,x - px);
lights.add(x,y,56.0,C[i32(4.0)],0.85,0.22);
lights.add(x,y,16.0,WHITE,0.7,0.08);
if(i == 0.0)lights.add(HAND[i32(0.0)],HAND[i32(1.0)],40.0,C[i32(4.0)],0.6,0.15);
for(let j:f64=0.0;j < 18.0;j++){let a:f64=R.chance(0.6)?dir + R.range(-1.1,1.1):R.range(0.0,TAU),sp:f64=R.range(70.0,230.0);
ps.spawn(i32(SPARK),x,y,cos(a) * sp,sin(a) * sp - 40.0,R.range(0.15,0.4));}
for(let j:f64=0.0;j < 5.0;j++)hot.spawn(i32(SPARK),x + R.range(-2.0,2.0),y + 2.0,R.range(-50.0,50.0),R.range(-60.0,20.0),R.range(0.5,0.9));
ps.spawn(i32(STAR),x + R.range(-4.0,4.0),y - R.range(3.0,7.0),0.0,-6.0,R.range(0.25,0.4),C[i32(6.0)],R.range(1.5,2.5));
for(let j:f64=0.0;j < 2.0;j++)ps.spawn(i32(SMOKE),x + R.range(-4.0,4.0),y + R.range(-2.0,3.0),R.range(-6.0,6.0),-R.range(8.0,16.0),R.range(0.7,1.0),mix(ASH,C[i32(2.0)],0.35),R.range(2.0,3.5),R.range(0.1,0.25));}
if(hit[i32(i)] && t < off(i)){if(R.chance(9.0 * dt)){let u:f64=R.next(),$v4:Array<f64>=pts[i32(i)],x0:f64=$v4[0],y0:f64=$v4[1];
ps.spawn(i32(SPARK),lerp(x0,x,u),lerp(y0,y,u) - 2.0,R.range(-60.0,60.0),R.range(-90.0,20.0),R.range(0.1,0.25));}
if(R.chance(7.0 * dt))ps.spawn(i32(SPARK),ground[i32(i)],-1.0,R.range(-70.0,70.0),-R.range(40.0,140.0),R.range(0.12,0.3));
if(R.chance(2.0 * dt))hot.spawn(i32(SPARK),x + R.range(-3.0,3.0),y + 3.0,R.range(-30.0,30.0),R.range(-30.0,10.0),R.range(0.5,0.8));}
if(!popped[i32(i)] && t >= off(i) + BREAK){popped[i32(i)] = true;
for(let j:f64=0.0;j < 7.0;j++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(40.0,140.0);
ps.spawn(i32(SPARK),x,y,cos(a) * sp,sin(a) * sp - 30.0,R.range(0.12,0.3));}
ps.spawn(i32(SMOKE),x,y,R.range(-4.0,4.0),-R.range(10.0,16.0),R.range(0.55,0.7),mix(ASH,C[i32(2.0)],0.35),R.range(2.5,3.5));
lights.add(x,y,30.0,C[i32(4.0)],0.5,0.12);}}}}
ps.update(dt);
hot.update(dt);
lights.update(dt);}
