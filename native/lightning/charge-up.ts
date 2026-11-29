// Accelerating charge beats, inward streaks and branching release. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {rng,pick,zigzag,stroke,crackle,sparkle,flare,outCubic,inQuad} from './lib';
import {ring} from './shapes';
import {Actor} from './actor';
import {Particles,Lights,SPARK,MOTE,STAR,SMOKE} from '../ice/sim';
import {Simulation,advance} from '../fire/timeline';
const CX:f64=15,CY:f64=-21,ASH:u32=0xff66555b,BK:StaticArray<f64>=[1,.7,.95,.5,.8,.35];
class Discharge{constructor(public x1:f64,public y1:f64,public t0:f64){}}
class Arc{constructor(public x:f64,public y:f64,public t:f64,public seed:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),REL:f64=1.6,bolts:Array<Discharge>=[],arcs:Array<Arc>=[],beats:Array<f64>=[],t:f64=0,phase:f64=0,released:bool=false,A:Actor=new Actor();
function level():f64{return clamp(t/REL);}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));REL=P[6];ps=new Particles(R,palette(24,4));lights=new Lights();A=new Actor();bolts=[];for(let i=0;i<8;i++){const a=f64(i)/8*TAU+R.range(-.25,.25),L=R.range(44,72),x1=CX+cos(a)*L,y1=Math.min(0,CY+sin(a)*L);bolts.push(new Discharge(x1,y1,REL+R.range(0,.05)));}arcs=[];beats=[];t=0;phase=0;released=false;}
function draw():void{const k=level(),e=k*k,f=i32(Math.floor(t*30+1e-4));if(t<REL)p.glow(CX*.5,-3,40,C[3],.3*k*k);ps.draw(1);if(t<REL){const jit=k>.85?(f%2?1:-1)*((k-.85)/.15):0,x=CX+jit,y=CY,pr=.5+.5*sin(phase*TAU);for(let j=0;j<A.edge.length;j++){const v=A.edge[j],d=hypot(v[0]+.5-x,v[1]+.5-y);if(d<6+10*k&&e>.08)p.px(v[0],v[1],d<4+6*k&&e>.4?C[6]:C[4]);}for(let j=0;j<beats.length;j++){const q=(t-beats[j])/.22;ring(x,y,4+20*(1-inQuad(q))*(.5+k),1,q>.6?C[6]:C[4],.4+.6*q);}for(let j=0;j<arcs.length;j++){const a=arcs[j];crackle(zigzag(rng(a.seed,f),a.x,a.y,x,y,.35,.4),.85,C,.4);}const r=1.2+6.5*e+pr*(.5+1.2*k);p.circle(x,y,r+1.3,C[2]);p.circle(x,y,r,C[4]);p.circle(x-r*.12,y-r*.12,r*.7,C[5]);p.circle(x,y,r*.38,WHITE);if(r>3)for(let s:f64=0;s<=Math.PI;s+=Math.PI)for(let a:f64=0;a<1.3;a+=.12){const ang=t*10+s+a,rr=r*(.62+.1*sin(a*3));p.dot(x+cos(ang)*rr,y+sin(ang)*rr,a<.5?WHITE:C[6]);}if(k>.35){const q=rng(P[1],5,f),a=q.range(0,TAU),l=q.range(3,6)*(.5+k);crackle(zigzag(q,x+cos(a)*r,y+sin(a)*r,x+cos(a)*(r+l),y+sin(a)*(r+l),.4,.3),.7,C,.3);}p.glow(x,y,12+30*k,C[4],.35+.45*k);p.glow(x,y,6+6*k,C[6],.25+.3*k);}else{const a=t-REL;if(a<.07)for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++)if(A.on(x,y))p.px(A.x+x,A.y+y,a<.035?WHITE:C[6]);if(a<.22){const q=a/.22;flare(CX,CY,46*pow(1-q,1.4),1-q,C);if(q<.3)p.circle(CX,CY,12*(1-q*2.5)+1.5,WHITE);}for(let i=0;i<bolts.length;i++){const b=bolts[i],ba=i32(Math.floor((t-b.t0)*30+1e-4));if(t<b.t0||ba>=BK.length)continue;stroke(zigzag(rng(P[1],3,i,ba>>1),CX,CY,b.x1,b.y1,.25,.75),BK[ba],C,ba==0?.95:.75,ba==0);if(b.y1> -1)p.glow(b.x1,-3,18,C[5],.5*BK[ba]);}const q=a/.45;if(q<1){const r=8+80*outCubic(q);ring(CX,CY,r,Math.max(1,3*(1-q)),q<.25?WHITE:C[5],1.1-q,true);const r2=6+56*outCubic(Math.min(1,q*1.3));ring(CX,CY,r2,1,C[4],.8-q,true);p.glow(CX,CY-6,Math.min(r*.9,46),C[3],.42*(1-q)*(1-q));}if(a>.15&&a<.5){const qq=rng(P[1],8,f),ang=qq.range(0,TAU),l=qq.range(5,10);crackle(zigzag(qq,CX,CY,CX+cos(ang)*l,CY+sin(ang)*l,.45,.3),.8*(1-(a-.15)/.35)+.15,C,.3);}}ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function update(dt:f64):void{t += dt;
let k:f64=level(),e:f64=k * k;
if(t < REL){for(let acc:f64=(60.0 + 360.0 * e) * dt;acc > 0.0;acc--){if(acc < 1.0 && !R.chance(acc))break;
let a:f64=R.range(0.0,TAU),d:f64=R.range(30.0,72.0) * (1.0 - 0.35 * k),life:f64=R.range(0.16,0.26),sp:f64=(d / life) * 0.95;
ps.spawn(i32(MOTE),CX + cos(a) * d,Math.min(-2.0,CY + sin(a) * d),-cos(a) * sp - sin(a) * sp * 0.4,-sin(a) * sp + cos(a) * sp * 0.4,life,pick(R,[C[i32(7.0)],C[i32(6.0)],C[i32(5.0)]]),1.0);}
if(k > 0.2 && R.chance((2.0 + 16.0 * e) * dt)){let a:f64=R.range(0.0,TAU),d:f64=R.range(20.0,40.0);
arcs.push(new Arc(CX + cos(a) * d,Math.min(-3.0,CY + sin(a) * d),t,ri(R,0.0,1000000.0)));}
phase += (1.5 + 11.0 * e) * dt;
if(phase >= 1.0)(phase -= 1.0) , beats.push(t);
if(R.chance(4.0 * e * dt))ps.spawn(i32(STAR),CX + R.range(-14.0,14.0),CY + R.range(-14.0,10.0),0.0,-4.0,R.range(0.2,0.35),C[i32(6.0)],R.range(1.0,2.0));}else if(!released){released = true;
lights.add(CX,CY,110.0,C[i32(4.0)],0.8,0.5);
lights.add(CX,CY,28.0,WHITE,0.6,0.08);
for(let i:f64=0.0;i < 70.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(140.0,330.0) * (sin(a) > 0.4?0.55:1.0);
ps.spawn(i32(sin(a) < -0.2 && R.chance(0.35)?MOTE:SPARK),CX,CY,cos(a) * sp,sin(a) * sp,R.range(0.25,0.55),pick(R,[C[i32(7.0)],C[i32(6.0)],C[i32(5.0)]]),R.range(0.8,1.4));}
for(let i:f64=0.0;i < 10.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(60.0,160.0);
ps.spawn(i32(STAR),CX,CY,cos(a) * sp,sin(a) * sp,R.range(0.4,0.8),R.chance(0.5)?C[i32(6.0)]:C[i32(5.0)],R.range(1.2,2.4));}
for(let i:f64=0.0;i < 4.0;i++)ps.spawn(i32(SMOKE),CX + R.range(-5.0,5.0),CY + R.range(-4.0,4.0),R.range(-12.0,12.0),-R.range(8.0,18.0),R.range(0.6,0.85),mix(ASH,C[i32(4.0)],0.3),R.range(3.0,5.0),R.range(0.05,0.15));}
beats = beats.filter((b:f64)=>t - b < 0.22);
for(let i:f64=arcs.length - 1.0;i >= 0.0;i--)if(t - arcs[i32(i)].t > 0.07)arcs.splice(i32(i),i32(1.0));
ps.update(dt);
lights.update(dt);}