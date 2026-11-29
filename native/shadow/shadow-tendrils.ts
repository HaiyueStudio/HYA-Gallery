// Seven elastic, hooked and illuminated tentacles with a live pool. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {Puffs,PuffLight,Drops,Ripple,SOOT,FLAME,pick,floorPool,outCubic,inCubic} from './lib';
import {Limb,LimbPoint,Whip,spine,tentacle} from './limbs';
import {Particles,SPARK as PS_SPARK,MOTE as PS_MOTE,VAPOUR as PS_VAPOUR,STAR as PS_STAR,EMBER as PS_EMBER} from '../advanced/sim';
import {FxLight} from '../advanced/records';
import {Simulation,advance} from '../fire/timeline';
const RX:f64=40,OPEN:f64=.34,SHUT:f64=2.5,SINK:f64=.5;
let C:Array<u32>=[],DIM:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),puffs:Puffs=new Puffs(R,[],[],0,[]),drops:Drops=new Drops(),tents:Array<Limb>=[],ripples:Array<Ripple>=[],splats:Array<Ripple>=[],lights:Array<FxLight>=[],t:f64=0,acc:f64=0;
function floor(x:f64):f64{return 0;}
function rx(tt:f64):f64{return RX*outCubic(clamp(tt/OPEN))*(1-inCubic(clamp((tt-SHUT)/.45)));}
function onLand(x:f64,y:f64,v:f64,s:f64):void{const q=new Ripple();q.x=x;q.t0=t;if(abs(x)<rx(t)*.95){q.life=.5;q.w=.6;ripples.push(q);}else{q.s=s;splats.push(q);}}
function splash(x:f64,y:f64,n:f64,power:f64):void{for(let i:f64=0;i<n;i++)drops.add(x+R.range(-2,2),y-1,R.range(-70,70)*power,-R.range(90,230)*power,R.chance(.4)?2:1);ripples.push(new Ripple(x,t,.7,1));const l=new FxLight();l.x=x;l.y=y-7;l.r=30;l.k=.6*power;l.life=.25;l.max=.25;lights.push(l);}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));DIM=[C[0],C[0],C[1],C[1],C[3],C[4],C[5],C[6]];ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.ground=floor;ps.haze=C[4];puffs=new Puffs(R,[C[7],C[6],C[5],C[4],C[3],C[2],C[1],C[1],C[0]],[mix(C[3],C[2],.55),mix(C[2],C[1],.5)],mix(C[4],C[2],.5),[C[6],C[5],C[4]],true);ripples=[];splats=[];lights=[];drops=new Drops();drops.onLand=onLand;const rows:Array<Array<f64>>=[[-22,-2.5],[-8,-3],[7,-3],[21,-2.5],[-28,2.5],[-1,3],[27,2.5]],order:StaticArray<f64>=[3,0,5,2,4,1,6],last:StaticArray<f64>=[1,5,0,6,3,2,4];tents=[];for(let i=0;i<7;i++){const x=rows[i][0],y=rows[i][1],back=y<0,sx=Math.sign(x)||1,q=new Limb();q.x=x+R.range(-3,3);q.y=y;q.back=back;q.L=back?R.range(46,62):R.range(32,46);q.W=back?R.range(3.2,4):R.range(3.8,4.6);q.lean=sx*(.06+abs(x)/120)+R.range(-.06,.06);q.curl=R.chance(.75)?-sx:sx;q.lam=R.range(36,50);q.om=R.range(4.5,7)*R.sign();q.ph=R.range(0,TAU);q.A=R.range(.06,.085);q.H=R.range(.15,.32);q.t0=.3+order[i]*.045+R.range(0,.03);q.t1=1.5+last[i]*.1+R.range(0,.05);if(R.chance(.45))q.whip=new Whip(R.range(.9,1.5),R.range(.28,.45)*R.sign());tents.push(q);}t=0;acc=0;}
function draw():void{const r=rx(t),k=r/RX;floorPool(C,r,t,ripples);if(k>0){p.glow(0,-16,86,C[4],.22*k);p.glow(0,-8,r*1.7+12,C[4],.32*k*(.9+.1*sin(t*5)));p.glow(0,0,r*1.15,C[5],.18*k);}puffs.draw(SOOT,new PuffLight(0,6,k,70));ps.draw(1);for(let i=0;i<tents.length;i++){const T=tents[i];if(T.back){const pts=spine(T,t);if(pts.length)tentacle(T,pts,DIM,t);}}for(let i=0;i<tents.length;i++){const T=tents[i];if(!T.back){const pts=spine(T,t);if(pts.length)tentacle(T,pts,C,t);}}drops.draw(C[1],C[5]);for(let i=0;i<splats.length;i++){const s=splats[i],a=1-(t-s.t0)/.6;p.dot(s.x,-.5,C[1],a*1.5);p.dot(s.x+1,-.5,C[2],a);if(s.s>1)p.dot(s.x-1,-.5,C[2],a);p.dot(s.x,-1.5,C[5],a);}ps.draw(0);for(let i=0;i<lights.length;i++){const l=lights[i],q=l.life/l.max;p.glow(l.x,l.y,l.r*(.6+.4*q),C[5],l.k*q*q);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}
function $updateObject2(x:f64,t0:f64,life:f64,w:f64):Ripple{const q=new Ripple();q.x=x;q.t0=t0;q.life=life;q.w=w;return q;}
function update(dt:f64):void{t += dt;
{const $items0:Array<Limb>=tents;for(let $index1:i32=0;$index1<$items0.length;$index1++){let T:Limb=$items0[$index1];{if(!T.up && t >= T.t0){T.up = true;
splash(T.x,T.y,12.0,1.0);
for(let i:f64=0.0;i < 4.0;i++)ps.spawn(i32(PS_SPARK),T.x,T.y - 2.0,R.range(-80.0,80.0),-R.range(120.0,260.0),R.range(0.2,0.45));}
if(!T.down && t >= T.t1 + SINK * 0.8){T.down = true;
splash(T.x,T.y,6.0,0.6);}
if(t > T.t0 + 0.2 && t < T.t1 && R.chance(dt * 1.6)){let pts:Array<LimbPoint>=spine(T,t),q:LimbPoint=pts[i32(Math.floor(R.range(0.3,0.95)*pts.length))];
if(q && q.y < T.y)ps.spawn(i32(PS_STAR),q.x - sin(q.th) * q.w,q.y + cos(q.th) * q.w,0.0,-4.0,R.range(0.25,0.5),u32(C[i32(6.0)]),R.range(1.0,2.2));}}}}
let r:f64=rx(t);
if(r > 8.0 && t < SHUT - 0.4){for(acc += dt * 9.0;acc > 1.0;acc--)puffs.spawn(i32(SOOT),R.range(-0.8,0.8) * r,-R.range(1.0,4.0),R.range(-8.0,8.0),-R.range(14.0,30.0),R.range(0.6,0.85),R.range(3.0,6.0));
if(R.chance(dt * 16.0))ps.spawn(i32(PS_MOTE),R.range(-0.8,0.8) * r,-2.0,R.range(-8.0,8.0),-R.range(30.0,80.0),R.range(0.5,1.0),u32(pick(R,[C[i32(7.0)],C[i32(6.0)],C[i32(6.0)],C[i32(5.0)]])),R.range(0.6,1.1));
if(R.chance(dt * 5.0))ps.spawn(i32(PS_EMBER),R.range(-0.8,0.8) * r,-3.0,R.range(-10.0,10.0),-R.range(20.0,45.0),R.range(0.6,1.0),u32(C[i32(6.0)]));
if(R.chance(dt * 3.0))ripples.push($updateObject2(R.range(-0.7,0.7) * r,t,0.6,0.5));
if(R.chance(dt * 7.0))ps.spawn(i32(PS_VAPOUR),R.range(-0.7,0.7) * r,-R.range(2.0,8.0),R.range(-6.0,6.0),-R.range(10.0,22.0),R.range(0.6,0.9),u32((R.chance(0.5)?C[i32(3.0)]:C[i32(4.0)])),R.range(3.0,6.0));}
{const $items3:Array<Array<Ripple>>=[ripples,splats];for(let $index4:i32=0;$index4<$items3.length;$index4++){let a:Array<Ripple>=$items3[$index4];for(let i:f64=a.length - 1.0;i >= 0.0;i--)if(t - a[i32(i)].t0 > (a[i32(i)].life))a.splice(i32(i),i32(1.0));}}
for(let i:f64=lights.length - 1.0;i >= 0.0;i--)if((lights[i32(i)].life -= dt) <= 0.0)lights.splice(i32(i),i32(1.0));
drops.update(dt);
puffs.update(dt);
ps.update(dt);}
