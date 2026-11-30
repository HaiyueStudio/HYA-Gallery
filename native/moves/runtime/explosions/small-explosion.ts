// Original ground-blast recipe with burning brands, loose earth and glowing scorch. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,rand,round,sin,cos,pow,exp,hypot,mix,scale,rgb,ri} from "./core";
import {Particles,Blazes,FIRE as PS_FIRE,SMOKE as PS_SMOKE,SPARK as PS_SPARK,EMBER as PS_EMBER,BRAND as PS_BRAND,GRIT as PS_GRIT,DUST as PS_DUST,SMOKES as PF_SMOKES,BIG as PF_BIG} from "./../../../advanced/sim";
import {Bits,Bit,CHUNK as BIT_CHUNK} from "./../../../advanced/bits";
import {Lights,band} from "./../../../advanced/lights";
import {pick,outCubic} from "./../../../advanced/lib";
import {ring} from "./../../../advanced/shapes";
import {Stone,stone,rock} from "./lib";
import {Flash,Shock} from "./records";
import {Simulation,advance} from "./../fire/timeline";
const SOOT:u32=0xff120a0d,SOOT2:u32=0xff1d1217,OUTLINE:u32=0xff22141a,WARM:u32=0xff60b0ff,EARTH:f64=1.6;
let F:Array<u32>=[],S:f64=1,RAD:f64=18,POWER:f64=.9,st:Stone=new Stone(),R:Rng=new Rng(),ps:Particles=new Particles(R,[]),blazes:Blazes=new Blazes(ps),rocks:Bits=new Bits(),lights:Lights=new Lights(),flashes:Array<Flash>=[],rings:Array<Shock>=[],Y:f64=0,t:f64=0;
function floor(x:f64):f64{return 0;}
function onLand(x:f64,y:f64):void{blazes.add(x,y-.25,R.range(.9,1.5),R.range(.55,.85));}
function init():void{F=palette(16,8);S=P[6];RAD=18*S;POWER=.9*pow(S,.8);st=stone(u32(P[24]));R=new Rng(u32(P[1]));ps=new Particles(R,[F[6],F[5],F[3],F[2]]);ps.ground=floor;ps.onLand=onLand;blazes=new Blazes(ps);rocks=new Bits();rocks.ground=floor;lights=new Lights();flashes=[];rings=[];Y=-RAD*.3;t=0;ignite();}
function scorch(F:Array<u32>,t:f64,rx0:f64,cool:f64,fade:f64):void{if(fade<=0)return;const rx=rx0*Math.min(1,t/.08),ry:f64=4,heat=F.slice(0).reverse();for(let y:f64=0;y<=2;y++)for(let x=Math.floor(-rx);x<=Math.ceil(rx);x++){const dx=(x+.5)/rx,dy=(y+.5)/ry,d=Math.sqrt(dx*dx+dy*dy);if(d>1)continue;const k=rand(x*31+y,3),T=pow(clamp(1-t/cool),1.4)*(1.25-d)-k*.35;if(T>.06){const c=heat[i32(Math.min(heat.length-1,Math.floor((1-Math.min(1,T))*(heat.length-1))))];p.dot(x,y,c,fade);if((i32(x)&3)==0)p.glow(x+.5,y,6,c,.18*T*fade);}else p.dot(x,y,d<.5?SOOT:SOOT2,(d<.95-k*.3?1:1-d)*fade);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $igniteObject0(r:f64,life:f64,max:f64):Flash{const q=new Flash();q.r=r;q.life=life;q.max=max;return q;}
function $igniteObject1(r0:f64,r1:f64,life:f64,max:f64,thick:f64,c:u32):Shock{const q=new Shock();q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.thick=thick;q.c=c;return q;}
function $igniteObject2(r0:f64,r1:f64,life:f64,max:f64,thick:f64,c:u32):Shock{const q=new Shock();q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.thick=thick;q.c=c;return q;}
function $igniteObject3(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;return q;}
function ignite():void{flashes.push($igniteObject0(RAD * 1.05,0.06,0.06));
(rings.push($igniteObject1(RAD * 0.45,RAD * 2.7,0.34,0.34,3.0,u32(F[i32(5.0)]))),rings.push($igniteObject2(RAD * 0.3,RAD * 1.6,0.22,0.22,1.8,u32(F[i32(3.0)]))));
lights.add(0.0,Y,RAD * 3.4,WARM,0.6 * POWER,0.7);
lights.add(0.0,Y,RAD * 1.6,WHITE,0.6,0.08);
for(let i:f64=0.0;i < 5.0;i++)ps.spawn(i32(PS_FIRE),R.range(-2.5,2.5),Y + R.range(-2.5,2.5),R.range(-20.0,20.0),R.range(-40.0,-10.0),R.range(0.18,0.3),u32(0.0),R.range(RAD * 0.4,RAD * 0.55));
for(let i:f64=0.0;i < round(28.0 * POWER);i++){let a:f64=R.range(0.0,TAU),d:f64=R.range(0.0,RAD * 0.55),sp:f64=R.range(40.0,210.0) * POWER;
ps.spawn(i32(PS_FIRE),cos(a) * d,Y + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.8 - 40.0,R.range(0.55,1.15),u32(0.0),R.range(RAD * 0.22,RAD * 0.46),0.0,i32((R.chance(0.45)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));}
for(let i:f64=0.0;i < 5.0;i++){let a:f64=R.range(0.0,TAU),d:f64=R.range(RAD * 0.1,RAD * 0.5);
ps.spawn(i32(PS_SMOKE),cos(a) * d,Y + sin(a) * d,cos(a) * 30.0,sin(a) * 20.0 - 30.0,R.range(0.9,1.5),u32(rgb(34.0,29.0,38.0)),R.range(RAD * 0.15,RAD * 0.26),R.range(0.06,0.2),i32(PF_BIG));}
for(let i:f64=0.0;i < 5.0;i++)ps.spawn(i32(PS_FIRE),R.range(-RAD * 0.25,RAD * 0.25),Y,R.range(-12.0,12.0),R.range(-180.0,-100.0),R.range(0.8,1.3),u32(0.0),R.range(RAD * 0.24,RAD * 0.36),R.range(0.0,0.1),i32((R.chance(0.6)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));
for(let i:f64=0.0;i < round(10.0 * POWER);i++){let a:f64=R.range(0.0,TAU),d:f64=R.range(0.0,RAD * 0.7),sp:f64=R.range(15.0,100.0);
ps.spawn(i32(PS_SMOKE),cos(a) * d,Y + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.6 - 35.0,R.range(1.8,2.8),u32(0.0),R.range(RAD * 0.26,RAD * 0.44),R.range(0.12,0.45),i32(PF_BIG));}
for(let i:f64=0.0;i < round(80.0 * POWER);i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(140.0,380.0) * POWER;
ps.spawn(i32(PS_SPARK),0.0,Y,cos(a) * sp,sin(a) * sp - 70.0,R.range(0.18,0.6));}
for(let i:f64=0.0;i < round(40.0 * POWER);i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(30.0,150.0);
ps.spawn(i32(PS_EMBER),cos(a) * RAD * 0.4,Y + sin(a) * RAD * 0.4,cos(a) * sp,sin(a) * sp - 75.0,R.range(1.2,2.6),u32(F[i32(3.0)]));}
for(let i:f64=0.0;i < round(R.range(9.0,14.0) * Math.max(0.0,POWER - 0.55));i++){let a:f64=-Math.PI / 2.0 + R.range(-1.35,1.35),sp:f64=R.range(170.0,330.0);
ps.spawn(i32(PS_BRAND),0.0,Y,cos(a) * sp,sin(a) * sp,R.range(0.7,1.3));}
for(let i:f64=0.0;i < round(RAD * 0.5);i++){let s:f64=R.sign();
ps.spawn(i32(PS_SMOKE),s * R.range(0.0,RAD * 0.6),-R.range(1.0,5.0 + RAD * 0.04),s * R.range(3.0,9.5) * RAD,-R.range(2.0,15.0),R.range(1.1,2.0),u32(st.dust),R.range(4.0,7.0) + RAD / 6.0,R.range(0.0,0.06),i32(PF_BIG));}
for(let i:f64=0.0;i < 26.0 * Math.min(1.5,S);i++)rocks.add($igniteObject3(i32(BIT_CHUNK),R.range(-0.4,0.4) * RAD,-3.0,R.range(-9.0,9.0) * RAD * 0.25,-R.range(7.0,16.0) * RAD * 0.9,1.0,0.4,0.3,R.range(1.8,2.6),R.range(0.0,TAU),R.range(-16.0,16.0),ri(R,1.0,3.0)));
for(let i:f64=0.0;i < round(EARTH * RAD * 4.0);i++){let u:f64=R.range(-1.0,1.0),a:f64=-Math.PI / 2.0 + u * 0.5,sp:f64=R.range(5.0,15.0) * RAD * (1.0 - 0.45 * Math.abs(u));
ps.spawn(i32(PS_GRIT),u * 0.25 * RAD,-1.0,cos(a) * sp,sin(a) * sp,R.range(1.2,2.2),u32(pick(R,[st.light,st.body,st.body,st.shade])),(R.chance(0.45)?2.0:1.0));}
for(let i:f64=0.0;i < round(EARTH * 12.0);i++)ps.spawn(i32(PS_SMOKE),R.range(-0.3,0.3) * RAD,-R.range(2.0,RAD * 0.6),R.range(-15.0,15.0),-R.range(60.0,190.0) * EARTH * 0.6,R.range(1.6,2.6),u32(st.dust),R.range(5.0,9.0) * Math.sqrt(S) + RAD / 7.0,R.range(0.0,0.15),i32(PF_BIG));}

function update(dt:f64):void{t += dt;
ageRecords(dt);
rocks.update(dt);
{const $items0:Array<Bit>=rocks.list;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Bit=$items0[$index1];if(b.rest && !b.dusted){b.dusted = true;
for(let i:f64=0.0;i < 3.0;i++)ps.spawn(i32(PS_DUST),b.x + R.range(-1.5,1.5),-0.5,R.sign() * R.range(10.0,55.0) * 0.6,-R.range(2.0,22.0),R.range(0.3,0.65),u32(st.dust),R.range(1.3,2.8));}}}
blazes.update(dt);
ps.update(dt);
lights.update(dt);}

function drawBack():void{scorch(F,t,22.0 * S,1.2 + RAD / 14.0,1.0 - smooth(5.4 - 1.2,5.4 - 0.2,t));
ps.draw(1);
blazes.draw();
let k:f64=t / 0.5;
if(k < 1.0)band(0.0,0.5,80.0 * S * outCubic(k),0.16,Math.max(1.0,(2.0 + RAD / 9.0) * (1.0 - k)),1.15 - k,[st.body,st.light,F[i32(3.0)],F[i32(6.0)]],true);}

function draw():void{let k:f64=t / 0.5;
if(k < 1.0)band(0.0,0.5,80.0 * S * outCubic(k),0.16,Math.max(1.0,(2.0 + RAD / 9.0) * (1.0 - k)),1.15 - k,[st.body,st.light,F[i32(3.0)],F[i32(6.0)]],false);
{const $items0:Array<Bit>=rocks.list;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Bit=$items0[$index1];rock(b,st);}}
ps.draw(0);
{const $items2:Array<Flash>=flashes;for(let $index3:i32=0;$index3<$items2.length;$index3++){let f:Flash=$items2[$index3];{let k2:f64=f.life / f.max,r:f64=f.r * (0.8 + 0.2 * k2);
p.circle(0.0,Y,r + 1.2,F[i32(2.0)]);
p.circle(0.0,Y,r,(k2 > 0.45?F[i32(6.0)]:F[i32(5.0)]));
p.circle(0.0,Y,r * 0.6,(k2 > 0.45?WHITE:F[i32(6.0)]));}}}
{const $items4:Array<Shock>=rings;for(let $index5:i32=0;$index5<$items4.length;$index5++){let r:Shock=$items4[$index5];{let k2:f64=r.life / r.max,e:f64=1.0 - pow(k2,3.0);
ring(0.0,Y,r.r0 + (r.r1 - r.r0) * e,Math.max(1.0,r.thick * k2 + 0.4),r.c,Math.min(1.0,k2 * 1.6));}}}
lights.draw();}

function ageRecords(dt:f64):void{for(let i=flashes.length-1;i>=0;i--)if((flashes[i].life-=dt)<=0)flashes.splice(i,1);for(let i=rings.length-1;i>=0;i--)if((rings[i].life-=dt)<=0)rings.splice(i,1);}

export function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{init();advance(new Runner(),time);if(layer==1)drawBack();else draw();}
