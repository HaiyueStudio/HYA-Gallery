// Steering blood comets, absorbed tails, drops and a silhouette flush. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,sin,cos,pow,hypot} from './core';
import {ringFast,Drops,sparkle,outCubic} from './lib';
import {Actor,luma,outline} from '../advanced/actor';
import {Particles,SPARK as PS_SPARK,EMBER as PS_EMBER} from '../advanced/sim';
import {FxLight,Stain} from '../advanced/records';
import {Simulation,advance} from '../fire/timeline';
const TX:f64=104,TY:f64=-24,HX:f64=1,HY:f64=-20;
class Orb{trail:Array<Array<f64>>=[];done:bool=false;at:f64=0;constructor(public x:f64,public y:f64,public vx:f64,public vy:f64,public home:f64,public size:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),drops:Drops=new Drops(),stains:Array<Stain>=[],lights:Array<FxLight>=[],orbs:Array<Orb>=[],A:Actor=new Actor(),t:f64=0,hit:bool=false,flush:f64=0;
function floor(x:f64):f64{return 0;}
function light(x:f64,y:f64,r:f64,c:u32,k:f64,life:f64):void{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.c=c;q.k=k;q.life=life;q.max=life;lights.push(q);}
function onLand(x:f64,y:f64,v:f64,s:f64):void{const q=new Stain();q.x=x;q.t0=t;stains.push(q);}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));A=new Actor();ps=new Particles(R,[WHITE,C[7],C[6],C[5]]);ps.ground=floor;drops=new Drops();drops.onLand=onLand;stains=[];lights=[];orbs=[];for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.4+R.range(-.12,.12),sp=R.range(100,170),vx=cos(a)*sp+10,vy=sin(a)*sp,home=.36+i*.05+R.range(0,.04),size=R.range(1.6,2.4);orbs.push(new Orb(TX,TY,vx,vy,home,size));}t=0;hit=false;flush=0;}
function draw():void{const k=1-smooth(.1,.9,t);if(k>0){p.disc(TX,TY,6+t*10,C[2],.5*k);p.glow(TX,TY,30,C[4],.35*k);}for(let i=0;i<stains.length;i++){const s=stains[i];p.dot(s.x,-.5,C[3],1-(t-s.t0)/.8);}const fk=Math.min(1,flush)*(1-smooth(1.5,2.05,t));if(fk>.03){for(let my=0;my<A.h;my++)for(let mx=0;mx<A.w;mx++){const c0=A.pixels[my*A.w+mx];if(!c0)continue;const l=luma(c0);p.blend(A.x+mx,A.y+my,l>.6?C[6]:l>.4?C[5]:l>.2?C[4]:C[3],.45*fk);}if(fk>.12)outline(A,fk>.6?C[6]:fk>.3?C[5]:C[3]);p.glow(HX,HY,28,C[5],.45*fk);}if(t<.12)sparkle(TX,TY,10*(1-t/.12),C[7],C[5],.6);const ru=t/.28;if(ru<1)ringFast(TX,TY,4+16*outCubic(ru),Math.max(1,2*(1-ru)),ru<.4?C[7]:C[5]);drops.draw(C[3],C[6]);for(let j=0;j<orbs.length;j++){const b=orbs[j];if(b.done&&t-b.at>.2)continue;const n=b.done?i32(Math.floor(b.trail.length*(1-(t-b.at)/.2))):b.trail.length;for(let i=n-1;i>=1;i--){const u=i/25.0,a=b.trail[i-1],c=b.trail[i],x0=a[0],y0=a[1],x1=c[0],y1=c[1];p.line(x1,y1,x0,y0,u<.15?C[7]:u<.35?C[6]:u<.6?C[5]:u<.8?C[4]:C[2]);if(i<7)p.disc(x1,y1,(b.size+.4)*(1-i/7.0),u<.12?C[6]:C[5],.8);if(i%6==3)p.glow(x1,y1,6,C[5],.2*(1-u));}if(b.done)continue;const pulse=t<b.home?.8+.2*sin(t*30+b.size*9):1;p.circle(b.x,b.y,b.size+.9,C[4]);p.circle(b.x,b.y,b.size*pulse,C[6]);p.px(b.x-.5,b.y-.5,WHITE);p.glow(b.x,b.y,9,C[5],.5);}ps.draw();for(let i=0;i<lights.length;i++){const l=lights[i],q=l.life/l.max;p.glow(l.x,l.y,l.r*(.6+.4*q),l.c,l.k*q*q);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function update(dt:f64):void{t += dt;
if(!hit){hit = true;
light(TX,TY,54.0,C[i32(5.0)],1.0,0.35);
light(TX,TY,18.0,WHITE,1.0,0.08);
for(let i:f64=0.0;i < 14.0;i++)drops.add(TX + R.range(-3.0,3.0),TY + R.range(-3.0,3.0),R.range(-40.0,90.0),R.range(-140.0,-20.0),(R.chance(0.4)?2.0:1.0));
for(let i:f64=0.0;i < 12.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(80.0,170.0);
ps.spawn(i32(PS_SPARK),TX,TY,cos(a) * sp,sin(a) * sp,R.range(0.15,0.35));}}
{const $items0:Array<Orb>=orbs;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Orb=$items0[$index1];{if(b.done)continue;
if(t < b.home){b.vx -= b.vx * 5.0 * dt;
b.vy -= b.vy * 5.0 * dt;}else {let dx:f64=HX - b.x,dy:f64=HY - b.y,d:f64=hypot(dx,dy) || 1.0,pull:f64=2600.0 * Math.min(1.0,(t - b.home) * 3.0);
b.vx += (dx / d) * pull * dt;
b.vy += (dy / d) * pull * dt;
b.vx -= b.vx * 2.2 * dt;
b.vy -= b.vy * 2.2 * dt;
if(d < 6.0){b.done = true;
b.at = t;
flush = Math.min(1.5,flush + 0.45);
light(HX,HY,30.0,C[i32(5.0)],0.8,0.25);
for(let i:f64=0.0;i < 6.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(40.0,100.0);
ps.spawn(i32(PS_SPARK),HX,HY,cos(a) * sp,sin(a) * sp - 20.0,R.range(0.12,0.3));}
for(let i:f64=0.0;i < 3.0;i++)ps.spawn(i32(PS_EMBER),HX + R.range(-8.0,8.0),HY + R.range(-6.0,14.0),R.range(-10.0,10.0),-R.range(15.0,35.0),R.range(0.6,1.1),u32(C[i32(6.0)]));}}
b.x += b.vx * dt;
b.y += b.vy * dt;
b.trail.unshift([b.x,b.y]);
if(b.trail.length > 26.0)b.trail.pop();}}}
flush -= flush * 2.6 * dt;
for(let i:f64=lights.length - 1.0;i >= 0.0;i--)if((lights[i32(i)].life -= dt) <= 0.0)lights.splice(i32(i),i32(1.0));
for(let i:f64=stains.length - 1.0;i >= 0.0;i--)if(t - stains[i32(i)].t0 > 0.8)stains.splice(i32(i),i32(1.0));
drops.update(dt);
ps.update(dt);}
