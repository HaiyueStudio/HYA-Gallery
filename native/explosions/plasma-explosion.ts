// Runtime plasma shell, turbulent filaments, tilted shocks and re-struck arcs. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,noise,round,atan2,sin,cos,pow,exp,hypot,mix} from './core';
import {Particles,MOTE as PS_MOTE,FLAKE as PS_FLAKE,STAR as PS_STAR} from '../advanced/sim';
import {Lights,band,flare} from '../advanced/lights';
import {pick,outCubic} from '../advanced/lib';
import {rng} from '../shadow/lib';
import {ring} from '../advanced/shapes';
import {bolt,forks,BoltOptions,ForkOptions,Path} from '../advanced/bolt';
import {cull} from './lib';
import {Simulation,advance} from '../fire/timeline';
const BALL:f64=.55;
let C:Array<u32>=[],V:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),t:f64=0;
function init():void{C=palette(16,7);V=palette(23,5);R=new Rng(u32(P[1]));ps=new Particles(R,[C[6],C[5],C[4],V[3]]);lights=new Lights();lights.add(0,0,96,C[4],1,.6);lights.add(0,0,40,WHITE,.9,.1);lights.add(0,0,70,V[2],.5,1.1);for(let i=0;i<46;i++){const a=R.range(0,TAU),sp=R.range(140,360);ps.spawn(PS_MOTE,cos(a)*4,sin(a)*4,cos(a)*sp,sin(a)*sp,R.range(.2,.42),pick(R,[C[6],C[5],C[4],V[3]]),R.range(.7,1.1));}for(let i=0;i<26;i++){const a=R.range(0,TAU),sp=R.range(40,140);ps.spawn(PS_FLAKE,cos(a)*10,sin(a)*10,cos(a)*sp,sin(a)*sp,R.range(.8,1.5),pick(R,[C[5],V[3],V[4]]),R.range(.6,1.6));}t=0;}
function tilted(t:f64,C:Array<u32>,V:Array<u32>,back:bool):void{const u=(t-.03)/.5;if(u<=0||u>=1)return;band(0,4,12+86*outCubic(u),.28,Math.max(1,4*(1-u)),1.15-u,[V[1],V[2],C[4],C[5]],back,u<.15);}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}

function shell(t:f64):f64{return 5.0 + 30.0 * outCubic(clamp(t / BALL));}

function update(dt:f64):void{t += dt;
if(t > 0.12 && t < 0.9 && R.chance(30.0 * dt)){let a:f64=R.range(0.0,TAU),r:f64=shell(t);
ps.spawn(i32(PS_STAR),cos(a) * r,sin(a) * r,cos(a) * R.range(10.0,40.0),sin(a) * R.range(10.0,40.0),R.range(0.3,0.6),u32((R.chance(0.5)?C[i32(5.0)]:V[i32(4.0)])),R.range(0.5,1.8));}
ps.update(dt);
cull(ps,-112.0 + 3.0,-100.0 + 3.0,224.0 - 112.0 - 3.0,200.0 - 100.0 - 3.0);
lights.update(dt);}

function drawBack():void{tilted(t,C,V,true);}
let $drawLambda0_r:f64=0;
let $drawLambda0_boil:f64=0;
let $drawLambda0_hollow:f64=0;
let $drawLambda0_u:f64=0;
function $drawLambda0(x:f64,y:f64,out:Paint):u32{let d:f64=hypot(x,y),a:f64=atan2(y,x),edge:f64=$drawLambda0_r * (1.0 + 0.1 * noise(a * 3.0 + $drawLambda0_boil * 0.7,3.0));
if(d > edge)return 0;
let v:f64=d / edge;
if(v < $drawLambda0_hollow * 0.92)return 0;
let n:f64=noise(a * 4.0 + d * 0.25 + $drawLambda0_boil * 0.5,5.0),w:f64=v + n * 0.14,fil:bool=Math.abs(sin(a * 5.0 + d * 0.32 - t * 14.0 + n * 2.5)) < 0.1;
out.k = 0.25 * (1.0 - $drawLambda0_u);
if(v > 0.9)return V[i32(2.0)];
if(fil && v > 0.3)return ($drawLambda0_u < 0.5?WHITE:C[i32(5.0)]);
return (w < 0.32 - $drawLambda0_u * 0.25?WHITE:(w < 0.52?C[i32(5.0)]:(w < 0.72?C[i32(4.0)]:(w < 0.86?(($drawLambda0_u < 0.5?C[i32(3.0)]:V[i32(3.0)])):V[i32(2.0)]))));return 0;}
function $drawObject1(jag:f64,depth:f64):BoltOptions{const q=new BoltOptions();q.jag=jag;q.depth=depth;return q;}
function $drawObject4(count:f64,len:f64,jag:f64):ForkOptions{const q=new ForkOptions();q.count=count;q.len=len;q.jag=jag;return q;}
function $drawObject5(jag:f64,depth:f64):BoltOptions{const q=new BoltOptions();q.jag=jag;q.depth=depth;return q;}
function draw():void{if(t < BALL){let u:f64=t / BALL,r:f64=shell(t),hollow:f64=smooth(0.35,1.0,u),boil:f64=Math.floor(t * 20.0);
p.shade(-r - 3.0,-r - 3.0,r + 3.0,r + 3.0,($drawLambda0_r=r,$drawLambda0_boil=boil,$drawLambda0_hollow=hollow,$drawLambda0_u=u,$drawLambda0));
p.glow(0.0,0.0,r * 1.6 + 6.0,C[i32(4.0)],0.6 * (1.0 - u));}
if(t < 0.07)p.circle(0.0,0.0,9.0 - t * 60.0,WHITE);
if(t < 0.25)flare(0.0,0.0,52.0 * pow(1.0 - t / 0.25,1.3),1.0 - t / 0.25,C);
let u1:f64=t / 0.42;
if(u1 < 1.0){ring(0.0,0.0,8.0 + 84.0 * outCubic(u1),Math.max(1.0,3.0 * (1.0 - u1)),(u1 < 0.25?WHITE:C[i32(5.0)]),1.15 - u1);
p.glowRing(0.0,0.0,8.0 + 84.0 * outCubic(u1),5.0,C[i32(4.0)],0.35 * (1.0 - u1));}
let u2:f64=(t - 0.06) / 0.6;
if(u2 > 0.0 && u2 < 1.0)ring(0.0,0.0,6.0 + 60.0 * outCubic(u2),Math.max(1.0,2.0 * (1.0 - u2)),V[i32(3.0)],1.1 - u2);
let left:f64=1.0 - smooth(0.15,0.85,t),strike:f64=Math.floor(t * 18.0);
if(left > 0.0){let r:Rng=rng(P[1],strike,17.0),n:f64=2.0 + round(4.0 * left);
for(let i:f64=0.0;i < n;i++){let a:f64=r.range(0.0,TAU),L:f64=r.range(26.0,58.0) * (0.45 + 0.55 * left),path:Array<Array<f64>>=bolt(r,0.0,0.0,cos(a) * L,sin(a) * L,$drawObject1(0.28,4.0));
arc(path,C,V,0.8 * left);
if(r.chance(0.5)){const $items2:Array<Array<Array<f64>>>=forks(r,path,$drawObject4(1.0,14.0,0.35));for(let $index3:i32=0;$index3<$items2.length;$index3++){let f:Array<Array<f64>>=$items2[$index3];arc(f,C,V,0.5 * left);}}}
let rs:f64=shell(t);
for(let i:f64=0.0;i < 3.0;i++){let a:f64=r.range(0.0,TAU),b:f64=a + r.range(0.3,0.6);
arc(bolt(r,cos(a) * rs,sin(a) * rs,cos(b) * rs,sin(b) * rs,$drawObject5(0.4,3.0)),C,V,0.6 * left);}}
tilted(t,C,V,false);
ps.draw();
lights.draw();}

function arc(path:Array<Array<f64>>,C:Array<u32>,V:Array<u32>,k:f64):void{if(k <= 0.05)return ;
for(let i:f64=1.0;i < path.length;i++){let $v0:Array<f64>=path[i32(i - 1.0)],ax:f64=$v0[0],ay:f64=$v0[1],$v1:Array<f64>=path[i32(i)],bx:f64=$v1[0],by:f64=$v1[1];
p.glowLine(ax,ay,bx,by,5.0,V[i32(2.0)],0.18 * k);
p.line(ax + 1.0,ay,bx + 1.0,by,C[i32(4.0)],k * 0.8);
p.line(ax,ay,bx,by,(i < path.length * 0.6?WHITE:C[i32(5.0)]),Math.min(1.0,k * 1.4));}}
