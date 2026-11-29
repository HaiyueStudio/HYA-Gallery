// Native bouncing canister and 52 independently billowing, depth-sorted smoke lobes. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,mix} from './core';
import {Particles,SPARK as PS_SPARK,DUST as PS_DUST,VAPOUR as PS_VAPOUR,GRIT as PS_GRIT} from '../advanced/sim';
import {Lights,flare} from '../advanced/lights';
import {pick} from '../advanced/lib';
import {lobe,cull,fadeEdges,pool,OUTLINE} from './lib';
import {Simulation,advance} from '../fire/timeline';
const POP:f64=.95,R0:f64=4,OY:f64=156,X0:f64=-127,X1:f64=127,Y0:f64=-153,Y1:f64=17;
const BAND:Array<u32>=[0xff18143a,0xff242a7a,0xff344ab8],GRIT:Array<u32>=[0xff6b4f5a,0xff50363e,0xff886c77];
class Canister{x:f64=-70;y:f64=-60;vx:f64=125;vy:f64=-80;va:f64=7;a:f64=0;rest:bool=false;}
class SmokeLobe{kind:i32=0;t0:f64=0;vx:f64=0;vh:f64=0;d:f64=0;r0:f64=0;r1:f64=0;f:f64=0;wob:f64=0;on:bool=false;x:f64=0;h:f64=0;age:f64=0;}
let C:Array<u32>=[],K:Array<u32>=[],SM:Array<u32>=[],SP:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),can:Canister=new Canister(),lobes:Array<SmokeLobe>=[],t:f64=0,popped:bool=false;
function floor(x:f64):f64{return 0;}
function hit(x:f64,sp:f64):void{for(let i=0;i<3;i++)ps.spawn(PS_SPARK,x,-1,R.range(-70,70),-R.range(40,110),R.range(.06,.14));for(let i=0;i<3;i++)ps.spawn(PS_DUST,x+R.range(-2,2),-.5,R.sign()*R.range(10,40),-R.range(4,14),R.range(.3,.55),GRIT[2],R.range(1.4,2.4));}
function step(c:Canister,dt:f64,impact:bool=false):void{if(c.rest)return;c.vy+=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(c.y>=-R0&&c.vy>0){c.y=-R0;if(c.vy>80){if(impact)hit(c.x,c.vy);c.vy=-c.vy*.38;c.vx*=.78;}else c.vy=0;}if(c.vy==0&&c.y>=-R0-.01){c.vx-=c.vx*3*dt;if(abs(c.vx)<2){c.vx=0;c.rest=true;}}c.a+=(c.vy==0?c.vx/R0:c.va)*dt;}
function fuseTip():Array<f64>{return [can.x+sin(can.a)*(R0+2.5),can.y-cos(can.a)*(R0+2.5)];}
function thin(b:SmokeLobe):f64{return smooth(2.5+b.f,3.9+b.f*.6,t);}
function radius(b:SmokeLobe):f64{return (b.r0+(b.r1-b.r0)*(1-exp(-b.age/.28)))*(1+.05*sin(t*3+b.wob))*(1+.35*thin(b));}
function init():void{C=palette(16,7);K=palette(23,5);SP=palette(28,4);SM=[C[5],C[4],C[3],C[2],C[1]];R=new Rng(u32(P[1]));ps=new Particles(R,SP);ps.ground=floor;lights=new Lights();const sim=new Canister();for(let i=0;i<2400&&!sim.rest;i++)step(sim,1.0/240);can=new Canister();can.x-=sim.x;lobes=[];for(let i=0;i<52;i++){const kinds:StaticArray<i32>=[0,0,1,1,2,3],kind=kinds[i%6],side=R.sign(),ang=kind==0||kind==3?(side>0?-R.range(0,.25):Math.PI+R.range(0,.25)):-Math.PI/2+R.range(-.6,.6),speeds:Array<f64>=[R.range(70,170),R.range(0,25),R.range(45,95),R.range(20,60)],sp=speeds[kind],radii:Array<f64>=[R.range(12,17),R.range(16,22),R.range(13,18),R.range(14,19)],r1=radii[kind],t0=kind==3?POP+R.range(.45,1.5):POP+.6*pow(f64(i)/51,1.6)+R.range(0,.03),b=new SmokeLobe();b.kind=kind;b.t0=t0;b.vx=cos(ang)*sp;b.vh=-sin(ang)*sp;b.d=R.range(-1,1);b.r0=R.range(5,8);b.r1=r1;b.f=R.range(-.45,.4);b.wob=R.range(0,TAU);lobes.push(b);}t=0;popped=false;}
function clouds(back:bool):void{const on=new Array<SmokeLobe>();let top:f64=0;for(let i=0;i<lobes.length;i++){const b=lobes[i];if(b.on){on.push(b);top=Math.min(top,-(b.h+radius(b)*1.92));}}const list=new Array<SmokeLobe>();for(let i=0;i<on.length;i++)if((on[i].d<-.35)==back)list.push(on[i]);for(let i=1;i<list.length;i++){const b=list[i];let j=i-1;while(j>=0&&list[j].d>b.d){list[j+1]=list[j];j--;}list[j+1]=b;}for(let i=0;i<list.length;i++){const b=list[i],r=radius(b),y=-(b.h+r*.92)+b.d*2.5,k=thin(b),a=Math.min(1,b.age/.05)*pow(1-k,1.4)*.97*(1-smooth(-OY+34,-OY+6,y-r));if(a<=.01)continue;const shade=(y-top)/Math.max(20,-top)>.55?1:0;lobe(b.x,y,r,SM,SM,0,0,a,b.d,Math.min(2,shade+(k>.6?1:0)),1);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}

function update(dt:f64):void{t += dt;
step(can,dt,true);
if(t < POP){let $v0:Array<f64>=fuseTip(),fx:f64=$v0[0],fy:f64=$v0[1],hurry:f64=smooth(POP - 0.4,POP,t);
if(R.chance((26.0 + 50.0 * hurry) * dt))ps.spawn(i32(PS_SPARK),fx,fy,R.range(-50.0,50.0),-R.range(30.0,100.0),R.range(0.08,0.18));
if(R.chance(8.0 * dt))ps.spawn(i32(PS_VAPOUR),fx,fy - 1.0,R.range(-4.0,4.0),-R.range(10.0,18.0),R.range(0.5,0.8),u32(C[i32(5.0)]),R.range(1.0,1.8));}else if(!popped){popped = true;
lights.add(can.x,-9.0,64.0,C[i32(6.0)],0.75,0.22);
lights.add(can.x,-5.0,22.0,WHITE,0.7,0.06);
for(let i:f64=0.0;i < 30.0;i++){let a:f64=R.range(-Math.PI - 0.35,0.35),sp:f64=R.range(120.0,300.0);
ps.spawn(i32(PS_SPARK),can.x,-5.0,cos(a) * sp,sin(a) * sp - 40.0,R.range(0.15,0.4));}
for(let i:f64=0.0;i < 26.0;i++){let u:f64=R.range(-1.0,1.0),a:f64=-Math.PI / 2.0 + u * 0.9,sp:f64=R.range(80.0,220.0) * (1.0 - 0.35 * Math.abs(u));
ps.spawn(i32(PS_GRIT),can.x + u * 4.0,-1.0,cos(a) * sp,sin(a) * sp,R.range(0.9,1.6),u32(pick(R,GRIT)),(R.chance(0.35)?2.0:1.0));}
(can.vy=-95.0,can.vx=R.range(-25.0,25.0),can.va=R.sign() * 9.0,can.rest=false);}
let wind:f64=6.0 * smooth(1.8,3.2,t);
{const $items1:Array<SmokeLobe>=lobes;for(let $index2:i32=0;$index2<$items1.length;$index2++){let b:SmokeLobe=$items1[$index2];{if(!b.on){if(t < b.t0)continue;
(b.on = true) , (b.x = can.x + R.range(-2.0,2.0)) , (b.h = 1.0);}
b.age += dt;
b.vx -= b.vx * 2.4 * dt;
b.vh += [14.0 * smooth(0.7,1.6,b.age),3.0 + 9.0 * smooth(0.8,1.8,b.age),6.0 + 12.0 * smooth(0.3,1.4,b.age),10.0 * smooth(0.8,1.6,b.age)][i32(b.kind)] * dt;
b.vh -= b.vh * 1.6 * dt;
b.x += (b.vx + wind) * dt;
b.h = Math.max(0.0,b.h + b.vh * dt);
let k:f64=thin(b);
if(k > 0.12 && k < 0.85 && R.chance(1.8 * dt)){let r:f64=radius(b),life:f64=Math.min(R.range(1.0,1.6),5.0 - 0.15 - t);
if(life > 0.3)ps.spawn(i32(PS_VAPOUR),b.x + R.range(-r,r) * 0.5,-(b.h + r * 1.4),wind + R.range(-6.0,10.0),-R.range(8.0,20.0),life,u32(C[i32(4.0)]),r * R.range(0.3,0.45));}}}}
if(t > POP + 0.5 && t < 4.1 && R.chance(4.0 * dt))ps.spawn(i32(PS_VAPOUR),can.x,can.y - 3.0,R.range(-3.0,3.0),-R.range(8.0,16.0),R.range(0.6,0.9),u32(C[i32(4.0)]),R.range(1.5,2.5));
ps.update(dt);
cull(ps,X0,Y0,X1,Y1);
fadeEdges(ps,X0,X1,20.0,Y1);
lights.update(dt);}

function drawBack():void{ps.draw(1);
clouds(true);}

function draw():void{let fade:f64=1.0 - smooth(4.3,4.8,t);
if(fade > 0.0)drawCanister(K,can,t < POP,fade);
if(t < POP){let $v0:Array<f64>=fuseTip(),fx:f64=$v0[0],fy:f64=$v0[1];
p.px(fx,fy,(sin(t * 50.0) > 0.0?WHITE:SP[1]));
p.glow(fx,fy,6.0,SP[2],0.45 + 0.2 * sin(t * 37.0));}
clouds(false);
ps.draw(0);
let u:f64=t - POP;
if(u >= 0.0 && u < 0.067){p.circle(can.x,-5.0,6.5,C[i32(5.0)]);
p.circle(can.x,-5.0,4.5,WHITE);}
if(u >= 0.0 && u < 0.16)flare(can.x,-5.0,22.0 * (1.0 - u / 0.16),1.0 - u / 0.16,[C[i32(3.0)],C[i32(4.0)],C[i32(5.0)],C[i32(6.0)]]);
if(u >= 0.0 && u < 0.35)pool(can.x,1.0,50.0,8.0,C[i32(6.0)],0.5 * (1.0 - u / 0.35));
lights.draw();}
let $drawCanisterLambda0_c:Canister=changetype<Canister>(0);
let $drawCanisterLambda0_a:f64=0;
let $drawCanisterLambda0_sa:f64=0;
let $drawCanisterLambda0_ca:f64=0;
function $drawCanisterLambda0(px:f64,py:f64,out:Paint):u32{let dx:f64=px - $drawCanisterLambda0_c.x,dy:f64=py - $drawCanisterLambda0_c.y,d:f64=hypot(dx,dy);
if(d > R0 + 1.0)return 0;
out.a = $drawCanisterLambda0_a;
if(d > R0)return OUTLINE;
let v:f64=-dx * $drawCanisterLambda0_sa + dy * $drawCanisterLambda0_ca,lit:f64=-(dx * 0.6 + dy * 0.8) / R0;
if(Math.abs(v) < 0.9)return BAND[i32((lit > 0.3?2.0:(lit > -0.4?1.0:0.0)))];
if(d < R0 * 0.5 && lit > 0.45)return K[i32(4.0)];
return K[i32((lit > 0.5?3.0:(lit > 0.0?2.0:(lit > -0.5?1.0:0.0))))];return 0;}
function drawCanister(K:Array<u32>,c:Canister,live:bool,a:f64):void{let ca:f64=cos(c.a),sa:f64=sin(c.a);
p.shade(c.x - R0 - 2.0,c.y - R0 - 2.0,c.x + R0 + 2.0,c.y + R0 + 2.0,($drawCanisterLambda0_c=c,$drawCanisterLambda0_a=a,$drawCanisterLambda0_sa=sa,$drawCanisterLambda0_ca=ca,$drawCanisterLambda0));
let cx:f64=c.x + sa * R0,cy:f64=c.y - ca * R0;
if(live)p.line(cx,cy,cx + sa * 2.5,cy - ca * 2.5,u32(4282935946),a);else p.dot(cx,cy,K[i32(0.0)],a);}
