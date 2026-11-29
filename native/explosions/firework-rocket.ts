// Native launch, coasting palm fronds, cooling trails and tip crackles. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,sin,cos,pow,exp,hypot,mix} from './core';
import {Particles,SPARK as PS_SPARK,VAPOUR as PS_VAPOUR,STAR as PS_STAR} from '../advanced/sim';
import {Lights} from '../advanced/lights';
import {pick,sparkle,outQuad} from '../advanced/lib';
import {cull} from './lib';
import {Simulation,advance} from '../fire/timeline';
const FLY:f64=1.05,HIGH:f64=192,DRAG:f64=1.35,G:f64=105,TRAIL:f64=1.15;
class Frond{x:f64=0;y:f64=0;vx:f64=0;vy:f64=0;age:f64=0;life:f64=0;pts:Array<f64>=[];acc:f64=0;seed:f64=0;}
class Pop{x:f64=0;y:f64=0;t0:f64=0;life:f64=0;c:u32=0;}
let C:Array<u32>=[],T:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),fronds:Array<Frond>=[],pops:Array<Pop>=[],t:f64=0,burst:bool=false,bx:f64=0,by:f64=0,acc:f64=0;
function at(t:f64):Array<f64>{return [sin(t*8)*1.6*(t/FLY),-8-HIGH*outQuad(clamp(t/FLY))];}
function init():void{C=palette(16,7);T=palette(23,6);R=new Rng(u32(P[1]));ps=new Particles(R,[C[6],C[5],C[4],C[3]]);lights=new Lights();fronds=[];pops=[];t=0;burst=false;bx=0;by=0;acc=0;lights.add(0,-14,24,C[4],.7,.35);for(let i=0;i<18;i++){const a=-Math.PI/2+R.range(-1.2,1.2),sp=R.range(60,180);ps.spawn(PS_SPARK,0,-2,cos(a)*sp,sin(a)*sp*.6,R.range(.15,.4));}for(let i=0;i<5;i++)ps.spawn(PS_VAPOUR,R.range(-3,3),-2,R.range(-20,20),-R.range(2,10),R.range(.6,1),0xff68545a,R.range(3,5));}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $updateObject2(x:f64,y:f64,vx:f64,vy:f64,age:f64,life:f64,pts:Array<f64>,acc:f64,seed:f64):Frond{const q=new Frond();q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.age=age;q.life=life;q.pts=pts;q.acc=acc;q.seed=seed;return q;}
function $updateObject3(x:f64,y:f64,t0:f64,life:f64,c:u32):Pop{const q=new Pop();q.x=x;q.y=y;q.t0=t0;q.life=life;q.c=c;return q;}
function update(dt:f64):void{t += dt;
if(t < FLY){let $v0:Array<f64>=at(t),x:f64=$v0[0],y:f64=$v0[1],$v1:Array<f64>=at(Math.max(0.0,t - 0.02)),x2:f64=$v1[0],y2:f64=$v1[1],vy:f64=(y - y2) / 0.02,vx:f64=(x - x2) / 0.02;
for(acc += dt * 90.0;acc > 1.0;acc--){let a:f64=Math.PI / 2.0 + R.range(-0.45,0.45),sp:f64=R.range(30.0,110.0);
ps.spawn(i32(PS_SPARK),x,y + 4.0,cos(a) * sp + vx * 0.2,sin(a) * sp + vy * 0.15,R.range(0.15,0.4));
if(R.chance(0.25))ps.spawn(i32(PS_STAR),x + R.range(-1.5,1.5),y + R.range(2.0,6.0),R.range(-6.0,6.0),R.range(5.0,20.0),R.range(0.4,0.9),u32((R.chance(0.5)?C[i32(5.0)]:WHITE)),(R.chance(0.15)?1.2:0.5));
if(R.chance(0.18))ps.spawn(i32(PS_VAPOUR),x,y + 5.0,R.range(-4.0,4.0),R.range(4.0,12.0),R.range(0.6,1.1),u32(u32(4283974730)),R.range(1.2,2.2));}}else if(!burst){burst = true;
{const point=at(FLY);bx=point[0];by=point[1];};
lights.add(bx,by,82.0,C[i32(4.0)],0.8,1.6);
lights.add(bx,by,40.0,WHITE,0.6,0.08);
for(let i:f64=0.0;i < 9.0;i++){let a:f64=-Math.PI / 2.0 + ((i - 4.0) / 4.0) * 1.4 + R.range(-0.1,0.1),sp:f64=R.range(180.0,210.0) * (1.0 - 0.12 * Math.abs(i - 4.0) / 4.0);
fronds.push($updateObject2(bx,by,cos(a) * sp,sin(a) * sp,0.0,R.range(1.8,2.15),[],R.next(),R.range(0.0,100.0)));}
for(let i:f64=0.0;i < 6.0;i++)ps.spawn(i32(PS_VAPOUR),bx + R.range(-4.0,4.0),by + R.range(-4.0,4.0),R.range(-20.0,20.0),R.range(-15.0,15.0),R.range(1.8,2.6),u32(u32(4283974730)),R.range(6.0,10.0));
for(let i:f64=0.0;i < 30.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(40.0,160.0);
ps.spawn(i32(PS_SPARK),bx,by,cos(a) * sp,sin(a) * sp,R.range(0.15,0.35));}}
for(let i:f64=fronds.length - 1.0;i >= 0.0;i--){let f:Frond=fronds[i32(i)];
f.age += dt;
let k:f64=f.age / f.life;
if(k >= 1.0){for(let j:f64=0.0;j < 4.0;j++)pops.push($updateObject3(f.x + R.range(-5.0,5.0),f.y + R.range(-5.0,5.0),t + R.range(0.0,0.2),R.range(0.06,0.12),u32((R.chance(0.5)?WHITE:T[i32(3.0)]))));
fronds.splice(i32(i),i32(1.0));
continue;}
f.vx -= f.vx * DRAG * dt;
f.vy -= f.vy * DRAG * dt - G * dt;
f.x += f.vx * dt;
f.y += f.vy * dt;
(f.pts.push(f.x),f.pts.push(f.y),f.pts.push(t));
while(f.pts.length > 3.0 && t - f.pts[i32(2.0)] > TRAIL)f.pts.splice(i32(0.0),i32(3.0));
for(f.acc += dt * 34.0;f.acc > 1.0;f.acc--)ps.spawn(i32(PS_STAR),f.x + R.range(-1.0,1.0),f.y + R.range(-1.0,1.0),f.vx * 0.1 + R.range(-5.0,5.0),R.range(0.0,14.0),R.range(0.5,1.1),u32((R.chance(0.6)?C[i32(5.0)]:WHITE)),(R.chance(0.12)?R.range(1.0,1.5):0.5));}
for(let i:f64=pops.length - 1.0;i >= 0.0;i--)if(t > pops[i32(i)].t0 + pops[i32(i)].life)pops.splice(i32(i),i32(1.0));
ps.update(dt);
cull(ps,-150.0 + 2.0,-288.0 + 2.0,300.0 - 150.0 - 2.0,300.0 - 288.0 - 2.0);
lights.update(dt);}

function drawBack():void{ps.draw(1);}
function $drawLambda1(u:f64):u32{return ((u < 0.4?WHITE:C[i32(5.0)]));}
function draw():void{if(t < FLY){let $v0:Array<f64>=at(t),x:f64=$v0[0],y:f64=$v0[1];
p.line(x,y + 4.0,x,y + 12.0,u32(4281352282));
p.rect(x - 1.0,y - 3.0,3.0,7.0,u32(4282003640));
p.px(x - 1.0,y - 3.0,u32(4285554920));
p.px(x,y - 4.0,u32(4290826456));
let fl:f64=2.0 + ((sin(t * 70.0) > 0.0?1.0:0.0));
p.lineFn(x,y + 4.0,x,y + 4.0 + fl,0,$drawLambda1);
p.glow(x,y + 5.0,9.0,C[i32(4.0)],0.6);}
{const $items2:Array<Frond>=fronds;for(let $index3:i32=0;$index3<$items2.length;$index3++){let f:Frond=$items2[$index3];{let k:f64=f.age / f.life,P2:Array<f64>=f.pts,n:f64=P2.length / 3.0;
for(let j:f64=n - 1.0;j > 0.0;j--){let u:f64=(t - P2[i32(j * 3.0 + 2.0)]) / TRAIL;
if(u >= 1.0)break;
let c:u32=(u < 0.08?C[i32(6.0)]:(u < 0.25?C[i32(5.0)]:(u < 0.5?C[i32(4.0)]:(u < 0.75?C[i32(3.0)]:C[i32(2.0)])))),a:f64=pow(1.0 - u,0.6) * (1.25 - k * 0.45);
p.line(P2[i32(j * 3.0)],P2[i32(j * 3.0 + 1.0)],P2[i32(j * 3.0 - 3.0)],P2[i32(j * 3.0 - 2.0)],c,a);
if(u < 0.7)p.line(P2[i32(j * 3.0)] + 1.0,P2[i32(j * 3.0 + 1.0)],P2[i32(j * 3.0 - 3.0)] + 1.0,P2[i32(j * 3.0 - 2.0)],(u < 0.25?C[i32(5.0)]:(u < 0.5?C[i32(3.0)]:C[i32(2.0)])),a * 0.85);
if(u < 0.35)p.line(P2[i32(j * 3.0)],P2[i32(j * 3.0 + 1.0)] + 1.0,P2[i32(j * 3.0 - 3.0)],P2[i32(j * 3.0 - 2.0)] + 1.0,C[i32(3.0)],a * 0.6);}
if(k > 0.8 && sin(t * 55.0 + f.seed) < 0.0)continue;
p.rect(f.x - 0.5,f.y - 0.5,2.0,2.0,(k < 0.5?WHITE:C[i32(6.0)]));
if(k < 0.6){const $items4:Array<Array<f64>>=[[-1.0,0.0],[2.0,0.0],[0.0,-1.0],[0.0,2.0]];for(let $index5:i32=0;$index5<$items4.length;$index5++){let $v6:Array<f64>=$items4[$index5],dx:f64=$v6[0],dy:f64=$v6[1];p.px(f.x + dx,f.y + dy,C[i32(5.0)]);}}
p.glow(f.x,f.y,10.0,C[i32(4.0)],0.6 * (1.0 - k * 0.5));}}}
{const $items7:Array<Pop>=pops;for(let $index8:i32=0;$index8<$items7.length;$index8++){let q:Pop=$items7[$index8];{let u:f64=(t - q.t0) / q.life;
if(u < 0.0 || u > 1.0)continue;
sparkle(q.x,q.y,2.8 * sin(Math.PI * u),q.c,T[i32(2.0)],0.5);}}}
let b:f64=t - FLY;
if(b >= 0.0 && b < 0.26){let u:f64=b / 0.26,L:f64=30.0 * pow(1.0 - u,1.3);
for(let i:f64=0.0;i < 8.0;i++){let diag:bool=i % 2.0 == 1.0,an:f64=u * 0.5 + (i * TAU) / 8.0,len:f64=(diag?L * 0.45:L),ca:f64=cos(an),sa:f64=sin(an);
for(let d:f64=0.0;d <= len;d += 0.5){let v:f64=d / len;
p.dot(bx + ca * d,by + sa * d,(v < 0.3?WHITE:(v < 0.65?C[i32(5.0)]:C[i32(4.0)])),(v < 0.7?1.0:1.0 - (v - 0.7) / 0.35));}}
if(b < 0.07)p.circle(bx,by,2.5,WHITE);
p.glow(bx,by,4.0 + L * 1.2,C[i32(4.0)],0.35);}
ps.draw(0);
lights.draw();}
