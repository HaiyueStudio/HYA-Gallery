// Four articulated arms emerge from a live ink pool and clench. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {Puffs,PuffLight,Drops,Ripple,SOOT,FLAME,pick,floorPool,ringFast,outCubic,inCubic} from './lib';
import {Limb,LimbPoint,Snap,arm,drawArm,drawHand} from './limbs';
import {Particles,SPARK as PS_SPARK,MOTE as PS_MOTE,VAPOUR as PS_VAPOUR} from '../advanced/sim';
import {FxLight} from '../advanced/records';
import {Simulation,advance} from '../fire/timeline';
const RX:f64=42,OPEN:f64=.32,SHUT:f64=2.35;
let C:Array<u32>=[],DIM:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),puffs:Puffs=new Puffs(R,[],[],0,[]),drops:Drops=new Drops(),arms:Array<Limb>=[],ripples:Array<Ripple>=[],splats:Array<Ripple>=[],lights:Array<FxLight>=[],t:f64=0,acc:f64=0;
function floor(x:f64):f64{return 0;}
function rx(tt:f64):f64{return RX*outCubic(clamp(tt/OPEN))*(1-inCubic(clamp((tt-SHUT)/.45)));}
function onLand(x:f64,y:f64,v:f64,s:f64):void{const q=new Ripple();q.x=x;q.t0=t;if(abs(x)<rx(t)*.95){q.life=.5;q.w=.6;ripples.push(q);}else{q.s=s;splats.push(q);}}
function splash(x:f64,y:f64,n:f64,k:f64):void{for(let i:f64=0;i<n;i++)drops.add(x+R.range(-2,2),y-1,R.range(-70,70)*k,-R.range(90,220)*k,R.chance(.4)?2:1);ripples.push(new Ripple(x,t,.7,1));const l=new FxLight();l.x=x;l.y=y-7;l.r=30;l.k=.55*k;l.life=.25;l.max=.25;lights.push(l);}
function init():void{C=palette(16,8);DIM=[C[0],C[0],C[1],C[1],C[3],C[4],C[5],C[6]];R=new Rng(u32(P[1]));ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.ground=floor;ps.haze=C[4];puffs=new Puffs(R,[C[7],C[6],C[5],C[4],C[3],C[2],C[1],C[1],C[0]],[mix(C[3],C[2],.55),mix(C[2],C[1],.5)],mix(C[4],C[2],.5),[C[6],C[5],C[4]],true);ripples=[];splats=[];lights=[];drops=new Drops();drops.onLand=onLand;const LAY:Array<Array<f64>>=[[-20,-2.5,1],[17,-2.5,-1],[-30,2.5,1],[28,2.5,-1]],first:StaticArray<f64>=[1,3,0,2],last:StaticArray<f64>=[2,0,3,1];arms=[];for(let i=0;i<4;i++){const a=LAY[i],x=a[0],y=a[1],toward=a[2],q=new Limb();q.x=x+R.range(-3,3);q.y=y;q.back=y<0;q.L=y<0?R.range(44,52):R.range(36,44);q.W=y<0?R.range(3.2,3.8):R.range(3.6,4.2);q.lean=-toward*R.range(.16,.3);q.bend=toward*R.range(.35,.6);q.curve=toward*R.range(.05,.15);q.curl=toward;q.t0=.3+first[i]*.06+R.range(0,.03);q.td=1.45+last[i]*.09+R.range(0,.05);q.ph=R.range(0,TAU);arms.push(q);}t=0;acc=0;}
function draw():void{const r=rx(t),k=r/RX;floorPool(C,r,t,ripples);if(k>0){p.glow(0,-16,80,C[4],.2*k);p.glow(0,-8,r*1.7+12,C[4],.3*k);p.glow(0,0,r*1.15,C[5],.16*k);}puffs.draw(SOOT,new PuffLight(0,6,k,70));ps.draw(1);for(let i=0;i<arms.length;i++){const A=arms[i];if(A.back){const pts=arm(A,t);if(pts.length){drawArm(A,pts,DIM);drawHand(A,pts,DIM,t);}}}for(let i=0;i<arms.length;i++){const A=arms[i];if(!A.back){const pts=arm(A,t);if(pts.length){drawArm(A,pts,C);drawHand(A,pts,C,t);}}}for(let i=0;i<arms.length;i++){const A=arms[i];if(t-A.snap.t0<.22){const u=(t-A.snap.t0)/.22;ringFast(A.snap.x,A.snap.y,2+5*outCubic(u),1,u<.4?C[6]:u<.7?C[5]:C[3]);}}drops.draw(C[1],C[5]);for(let i=0;i<splats.length;i++){const s=splats[i],a=1-(t-s.t0)/.6;p.dot(s.x,-.5,C[1],a*1.5);p.dot(s.x+1,-.5,C[2],a);p.dot(s.x,-1.5,C[5],a);}ps.draw(0);for(let i=0;i<lights.length;i++){const l=lights[i],q=l.life/l.max;p.glow(l.x,l.y,l.r*(.6+.4*q),C[5],l.k*q*q);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}
function $updateObject2(x:f64,y:f64,r:f64,k:f64,life:f64,max:f64):FxLight{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.k=k;q.life=life;q.max=max;return q;}
function $updateObject3(x:f64,y:f64,t0:f64):Snap{const q=new Snap();q.x=x;q.y=y;q.t0=t0;return q;}
function $updateObject4(x:f64,t0:f64,life:f64,w:f64):Ripple{const q=new Ripple();q.x=x;q.t0=t0;q.life=life;q.w=w;return q;}
function update(dt:f64):void{t += dt;
{const $items0:Array<Limb>=arms;for(let $index1:i32=0;$index1<$items0.length;$index1++){let A:Limb=$items0[$index1];{if(!A.up && t >= A.t0)(A.up = true) , splash(A.x,A.y,12.0,1.0);
if(!A.shut && t >= A.t0 + 0.36){A.shut = true;
let pts:Array<LimbPoint>=arm(A,t);
if(pts){let q:LimbPoint=pts[i32(pts.length - 1.0)];
lights.push($updateObject2(q.x,q.y,22.0,0.7,0.2,0.2));
A.snap = $updateObject3(q.x + cos(q.th) * 4.0,q.y + sin(q.th) * 4.0,t);
for(let i:f64=0.0;i < 6.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(60.0,130.0);
ps.spawn(i32(PS_SPARK),A.snap.x,A.snap.y,cos(a) * sp,sin(a) * sp - 20.0,R.range(0.12,0.3));}
puffs.spawn(i32(SOOT),A.snap.x,A.snap.y,0.0,-12.0,0.6,3.5);}}
if(!A.down && t >= A.td + 0.28)(A.down = true) , splash(A.x,A.y,8.0,0.7);}}}
let r:f64=rx(t);
if(r > 8.0 && t < SHUT - 0.4){for(acc += dt * 8.0;acc > 1.0;acc--)puffs.spawn(i32(SOOT),R.range(-0.8,0.8) * r,-R.range(1.0,4.0),R.range(-8.0,8.0),-R.range(14.0,28.0),R.range(0.6,0.85),R.range(3.0,6.0));
if(R.chance(dt * 12.0))ps.spawn(i32(PS_MOTE),R.range(-0.8,0.8) * r,-2.0,R.range(-8.0,8.0),-R.range(30.0,70.0),R.range(0.5,0.9),u32(pick(R,[C[i32(7.0)],C[i32(6.0)],C[i32(5.0)]])),R.range(0.6,1.0));
if(R.chance(dt * 6.0))ps.spawn(i32(PS_VAPOUR),R.range(-0.7,0.7) * r,-R.range(2.0,8.0),R.range(-6.0,6.0),-R.range(10.0,22.0),R.range(0.6,0.9),u32((R.chance(0.5)?C[i32(3.0)]:C[i32(4.0)])),R.range(3.0,6.0));
if(R.chance(dt * 3.0))ripples.push($updateObject4(R.range(-0.7,0.7) * r,t,0.6,0.5));}
{const $items5:Array<Array<Ripple>>=[ripples,splats];for(let $index6:i32=0;$index6<$items5.length;$index6++){let a:Array<Ripple>=$items5[$index6];for(let i:f64=a.length - 1.0;i >= 0.0;i--)if(t - a[i32(i)].t0 > (a[i32(i)].life))a.splice(i32(i),i32(1.0));}}
for(let i:f64=lights.length - 1.0;i >= 0.0;i--)if((lights[i32(i)].life -= dt) <= 0.0)lights.splice(i32(i),i32(1.0));
drops.update(dt);
puffs.update(dt);
ps.update(dt);}
