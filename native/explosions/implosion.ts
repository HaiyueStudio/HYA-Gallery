// Native inward streaks, collapsing void and delayed pop. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,sin,cos,pow,exp,hypot,mix} from './core';
import {Particles,STREAK as PS_STREAK,VAPOUR as PS_VAPOUR,MOTE as PS_MOTE,STAR as PS_STAR} from '../advanced/sim';
import {Lights} from '../advanced/lights';
import {pick,sparkle,inQuad,outCubic} from '../advanced/lib';
import {inCubic} from '../shadow/lib';
import {ring} from '../advanced/shapes';
import {cull} from './lib';
import {Simulation,advance} from '../fire/timeline';
const SUCK:f64=.8,STILL:f64=1.02,VOID:u32=0xff0a0405;
class Grit{a:f64=0;d:f64=0;t0:f64=0;T:f64=0;spin:f64=0;c:u32=0;}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),grit:Array<Grit>=[],rays:Array<f64>=[],t:f64=0,popped:bool=false;
function init():void{C=palette(16,7);R=new Rng(u32(P[1]));ps=new Particles(R,[C[6],C[5],C[4],C[3]]);lights=new Lights();grit=[];for(let i=0;i<70;i++){const t0=R.range(0,.4),q=new Grit();q.a=R.range(0,TAU);q.d=R.range(40,86);q.t0=t0;q.T=R.range(.3,SUCK-.04-t0);q.spin=R.sign()*R.range(.6,1.6);q.c=pick(R,[C[2],C[3],C[4],0xff58444a,0xff80686e]);grit.push(q);}rays=[];for(let i=0;i<4;i++)rays.push(i*TAU/4+Math.PI/4);t=0;popped=false;}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}


function update(dt:f64):void{t += dt;
if(t < SUCK - 0.26){let k:f64=t / SUCK;
for(let n:f64=0.0;n < 1.0 + Math.floor(k * 4.0);n++){if(!R.chance(0.9))continue;
let a:f64=R.range(0.0,TAU),D:f64=R.range(34.0,82.0) * (1.0 - 0.3 * k),T:f64=R.range(0.14,0.24),v:f64=(D * 3.0) / (exp(3.0 * T) - 1.0);
ps.spawn(i32(PS_STREAK),cos(a) * D,sin(a) * D,-cos(a) * v,-sin(a) * v,T,u32((R.chance(0.5)?C[i32(5.0)]:C[i32(4.0)])));}
if(R.chance(14.0 * dt)){let a:f64=R.range(0.0,TAU),D:f64=R.range(50.0,80.0);
ps.spawn(i32(PS_VAPOUR),cos(a) * D,sin(a) * D,-cos(a) * 90.0,-sin(a) * 90.0,R.range(0.4,0.6),u32(C[i32(3.0)]),R.range(3.0,5.0));}}
if(!popped && t >= STILL){popped = true;
lights.add(0.0,0.0,90.0,C[i32(4.0)],1.0,0.4);
lights.add(0.0,0.0,30.0,WHITE,0.9,0.08);
for(let i:f64=0.0;i < 34.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(120.0,330.0);
ps.spawn(i32((R.chance(0.6)?PS_MOTE:PS_STAR)),0.0,0.0,cos(a) * sp,sin(a) * sp,R.range(0.2,0.45),u32(pick(R,[C[i32(6.0)],C[i32(5.0)],C[i32(4.0)]])),R.range(0.8,1.8));}}
ps.update(dt);
cull(ps,-104.0 + 3.0,-92.0 + 3.0,208.0 - 104.0 - 3.0,184.0 - 92.0 - 3.0);
lights.update(dt);}
let $drawLambda2_q:Grit=changetype<Grit>(0);
function $drawLambda2(v:f64):u32{return ((v < 0.5?mix($drawLambda2_q.c,VOID,0.4):$drawLambda2_q.c));}
function draw():void{let k:f64=clamp(t / SUCK);
if(t < STILL){let vr:f64=64.0 * (1.0 - inCubic(k)) + 3.0;
if(k < 1.0){p.disc(0.0,0.0,vr,VOID,0.35 + 0.35 * k);
ring(0.0,0.0,vr + 1.0,1.0,(k < 0.5?C[i32(3.0)]:C[i32(4.0)]),0.5 + 0.5 * k);
p.glowRing(0.0,0.0,vr,5.0,C[i32(4.0)],0.18 + 0.3 * k);}
for(let i:f64=0.0;i < 4.0;i++){let u:f64=(t - i * 0.17) / 0.34;
if(u <= 0.0 || u >= 1.0)continue;
let r:f64=(70.0 - i * 8.0) * (1.0 - inQuad(u)) + 2.0;
ring(0.0,0.0,r,(u > 0.7?2.0:1.0),(u > 0.6?C[i32(5.0)]:C[i32(3.0)]),0.4 + 0.6 * u);}
{const $items0:Array<Grit>=grit;for(let $index1:i32=0;$index1<$items0.length;$index1++){let q:Grit=$items0[$index1];{let u:f64=(t - q.t0) / q.T;
if(u <= 0.0 || u >= 1.0)continue;
let d:f64=q.d * (1.0 - inCubic(u)),a:f64=q.a + q.spin * inQuad(u) * 2.0,x:f64=cos(a) * d,y:f64=sin(a) * d;
let x2:f64=cos(a - q.spin * 0.1) * (d + 4.0 * u * u + 0.5),y2:f64=sin(a - q.spin * 0.1) * (d + 4.0 * u * u + 0.5);
p.lineFn(x2,y2,x,y,0,($drawLambda2_q=q,$drawLambda2));}}}
let still:bool=t > SUCK,jit:f64=(still?((Math.floor(t * 40.0) % 2.0?0.5:-0.5)):0.0),cr:f64=(still?1.6:1.0 + 3.5 * (1.0 - k) * k * 4.0);
p.disc(jit,0.0,cr + 3.5,VOID,0.85);
p.circle(jit,0.0,cr + 1.2,C[i32(4.0)]);
p.circle(jit,0.0,cr,WHITE);
p.glow(0.0,0.0,10.0 + 26.0 * k,C[i32(4.0)],0.3 + 0.5 * k);
if(still)p.glow(0.0,0.0,8.0,WHITE,0.4 + 0.2 * sin(t * 60.0));}else {let q:f64=(t - STILL) / 0.5,e:f64=outCubic(clamp(q));
if(q < 0.08)p.circle(0.0,0.0,6.0 * (1.0 - q / 0.08) + 1.0,WHITE);
if(q < 0.35){let L:f64=(1.0 - q / 0.35) * 34.0 + 3.0;
{const $items3:Array<f64>=rays;for(let $index4:i32=0;$index4<$items3.length;$index4++){let a:f64=$items3[$index4];for(let d:f64=0.0;d <= L;d += 0.5)p.dot(cos(a) * d,sin(a) * d,(d < L * 0.4?WHITE:C[i32(5.0)]),(d < L * 0.7?1.0:1.0 - (d / L - 0.7) / 0.3));}}
{const $items5:Array<f64>=rays;for(let $index6:i32=0;$index6<$items5.length;$index6++){let a:f64=$items5[$index6];for(let d:f64=0.0;d <= L * 0.45;d += 0.5)p.dot(cos(a + Math.PI / 4.0) * d,sin(a + Math.PI / 4.0) * d,C[i32(5.0)],1.0 - d / (L * 0.45));}}}
if(q < 1.0){ring(0.0,0.0,4.0 + 74.0 * e,Math.max(1.0,2.5 * (1.0 - q)),(q < 0.2?WHITE:C[i32(5.0)]),1.15 - q);
ring(0.0,0.0,2.0 + 40.0 * outCubic(clamp(q * 1.4)),1.0,C[i32(4.0)],1.0 - q);}
if(q < 0.6)sparkle(0.0,0.0,5.0 * (1.0 - q / 0.6),WHITE,C[i32(5.0)],0.6);}
ps.draw();
lights.draw();}
