// Native V-fan soil, clods that break on landing, dust and crater. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,mix,rgb,ri} from './core';
import {Particles,SMOKE as PS_SMOKE,SPARK as PS_SPARK,GRIT as PS_GRIT,DUST as PS_DUST,BIG as PF_BIG} from '../advanced/sim';
import {Bits,Bit,CHUNK as BIT_CHUNK} from '../advanced/bits';
import {Lights,band} from '../advanced/lights';
import {pick,outCubic} from '../advanced/lib';
import {drawDirt,crater,rock,dome,pool,cull,fadeEdges,Stone} from './lib';
import {Simulation,advance} from '../fire/timeline';
const X0:f64=-127,X1:f64=127,Y0:f64=-203,Y1:f64=31;
let E:Array<u32>=[],F:Array<u32>=[],R:Rng=new Rng(),clod:Stone=new Stone(),DUST:u32=0,SOIL:u32=0,DARK:u32=0,ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),clods:Bits=new Bits(),t:f64=0;
function floor(x:f64):f64{return 0;}
function init():void{E=palette(16,7);F=palette(23,8);R=new Rng(u32(P[1]));clod=new Stone();clod.light=E[5];clod.body=E[3];clod.shade=E[2];DUST=mix(E[4],rgb(150,140,150),.2);SOIL=mix(E[3],rgb(90,80,90),.2);DARK=mix(E[2],rgb(60,52,60),.3);ps=new Particles(R,[F[6],F[5],F[3],F[2]]);ps.ground=floor;lights=new Lights();clods=new Bits();clods.ground=floor;t=0;ignite();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $igniteObject0(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;return q;}
function ignite():void{lights.add(0.0,-10.0,56.0,F[i32(4.0)],0.7,0.22);
lights.add(0.0,-4.0,26.0,WHITE,0.6,0.06);
for(let i:f64=0.0;i < 14.0;i++){let a:f64=-Math.PI / 2.0 + R.range(-0.7,0.7),sp:f64=R.range(160.0,320.0);
ps.spawn(i32(PS_SPARK),0.0,-2.0,cos(a) * sp,sin(a) * sp,R.range(0.15,0.35));}
for(let i:f64=0.0;i < 300.0;i++){let side:f64=R.sign(),a:f64=-Math.PI / 2.0 + side * R.range(0.05,0.62),sp:f64=R.range(150.0,470.0) * (1.0 - 0.3 * Math.abs(a + Math.PI / 2.0));
ps.spawn(i32(PS_GRIT),R.range(-4.0,4.0),-1.0,cos(a) * sp,sin(a) * sp,R.range(1.2,2.2),u32(pick(R,[E[i32(1.0)],E[i32(2.0)],E[i32(2.0)],E[i32(3.0)],E[i32(3.0)],E[i32(4.0)],E[i32(5.0)]])),(R.chance(0.45)?2.0:1.0),R.range(0.0,0.06));}
for(let i:f64=0.0;i < 30.0;i++){let side:f64=R.sign(),a:f64=-Math.PI / 2.0 + side * R.range(0.1,0.6),sp:f64=R.range(200.0,430.0);
clods.add($igniteObject0(i32(BIT_CHUNK),R.range(-5.0,5.0),-2.0,cos(a) * sp,sin(a) * sp,1.0,0.35,0.25,R.range(2.2,3.0),R.range(0.0,TAU),R.range(-12.0,12.0),(i < 12.0?R.range(2.6,3.8):R.range(1.4,2.4))));}
for(let i:f64=0.0;i < 22.0;i++)ps.spawn(i32(PS_SMOKE),R.range(-7.0,7.0),-R.range(2.0,12.0),R.range(-25.0,25.0),-R.range(70.0,180.0),R.range(1.8,2.6),u32((R.chance(0.6)?SOIL:DUST)),R.range(9.0,14.0),R.range(0.0,0.14),i32(PF_BIG));
for(let i:f64=0.0;i < 14.0;i++){let side:f64=R.sign(),a:f64=-Math.PI / 2.0 + side * R.range(0.35,0.6),sp:f64=R.range(110.0,210.0);
ps.spawn(i32(PS_SMOKE),side * R.range(2.0,8.0),-R.range(2.0,8.0),cos(a) * sp,sin(a) * sp,R.range(1.6,2.4),u32((R.chance(0.5)?SOIL:DUST)),R.range(8.0,12.0),R.range(0.02,0.1),i32(PF_BIG));}
for(let i:f64=0.0;i < 16.0;i++){let s:f64=R.sign();
ps.spawn(i32(PS_SMOKE),s * R.range(4.0,16.0),-R.range(1.0,5.0),s * R.range(70.0,200.0),-R.range(2.0,12.0),R.range(1.4,2.2),u32(DUST),R.range(6.0,9.0),R.range(0.02,0.1),i32(PF_BIG));}
for(let i:f64=0.0;i < 8.0;i++)ps.spawn(i32(PS_SMOKE),R.range(-8.0,8.0),-R.range(2.0,8.0),R.range(-40.0,40.0),-R.range(40.0,110.0),R.range(1.2,1.8),u32(DARK),R.range(6.0,9.0),R.range(0.0,0.05));}

function update(dt:f64):void{t += dt;
{const $items0:Array<Bit>=clods.list;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Bit=$items0[$index1];b.pvy = b.vy;}}
clods.update(dt);
for(let i:f64=clods.list.length - 1.0;i >= 0.0;i--){let b:Bit=clods.list[i32(i)];
if(b.x < X0 + 4.0 || b.x > X1 - 4.0){clods.list.splice(i32(i),i32(1.0));
continue;}
let landed:f64=(b.pvy > 0.0 && b.vy <= 0.0) || (b.rest && !b.thud);
if(!landed || b.pvy < 80.0){if(b.rest)b.thud = true;
continue;}
b.thud = b.rest;
for(let j:f64=0.0;j < 2.0 + round(b.s);j++)ps.spawn(i32(PS_DUST),b.x + R.range(-2.0,2.0),-0.5,R.sign() * R.range(15.0,55.0),-R.range(4.0,22.0),R.range(0.35,0.7),u32(DUST),R.range(1.6,1.2 + b.s));
for(let j:f64=0.0;j < round(b.s * 3.0);j++)ps.spawn(i32(PS_GRIT),b.x,-1.0,R.range(-70.0,70.0),-R.range(40.0,140.0),R.range(0.8,1.4),u32(pick(R,[E[i32(2.0)],E[i32(3.0)],E[i32(4.0)]])),1.0);
if(b.s > 2.2 && b.pvy > 200.0)b.s *= 0.6;}
ps.update(dt);
cull(ps,X0,Y0,X1,Y1);
fadeEdges(ps,X0,X1,24.0,Y1);
lights.update(dt);}

function drawBack():void{crater(E,0.0,28.0,outCubic(Math.min(1.0,t / 0.12)),1.0 - smooth(3.6 - 0.7,3.6 - 0.1,t));
let k:f64=t / 0.45;
if(k < 1.0)band(0.0,0.5,90.0 * outCubic(k),0.16,Math.max(1.0,3.0 * (1.0 - k)),1.1 - k,[E[i32(2.0)],E[i32(4.0)],E[i32(5.0)],E[i32(6.0)]],true);
drawDirt(ps,true);}

function draw():void{let k:f64=t / 0.45;
if(k < 1.0)band(0.0,0.5,90.0 * outCubic(k),0.16,Math.max(1.0,3.0 * (1.0 - k)),1.1 - k,[E[i32(2.0)],E[i32(4.0)],E[i32(5.0)],E[i32(6.0)]],false);
if(t < 0.09)dome(F,0.0,15.0 * (1.0 - t * 3.0),1.0 - t / 0.09);
{const $items0:Array<Bit>=clods.list;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Bit=$items0[$index1];rock(b,clod,F);}}
drawDirt(ps,false);
pool(0.0,1.0,60.0,10.0,F[i32(3.0)],0.5 * Math.max(0.0,1.0 - t / 0.3));
lights.draw();}
