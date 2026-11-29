// Native projected shell, gold-to-colour trails, glitter and delayed crackles. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,sin,cos,pow,exp,hypot,mix} from './core';
import {Particles,SPARK as PS_SPARK,VAPOUR as PS_VAPOUR,STAR as PS_STAR} from '../advanced/sim';
import {Lights} from '../advanced/lights';
import {pick,sparkle,outCubic} from '../advanced/lib';
import {Simulation,advance} from '../fire/timeline';
const RISE:f64=.42,Y0:f64=72,DRAG:f64=2.6,G:f64=88,TRAIL:f64=.34,TURN:f64=.22;
class Star{x:f64=0;y:f64=0;vx:f64=0;vy:f64=0;life:f64=0;age:f64=0;ramp:Array<u32>=[];first:Array<u32>=[];big:bool=false;pts:Array<f64>=[];acc:f64=0;seed:f64=0;}
class Pop{x:f64=0;y:f64=0;t0:f64=0;life:f64=0;c:u32=0;}
let C:Array<u32>=[],K:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),stars:Array<Star>=[],pops:Array<Pop>=[],t:f64=0,burst:bool=false;
function init():void{C=palette(16,7);K=palette(23,7);R=new Rng(u32(P[1]));ps=new Particles(R,[K[6],K[5],K[4],K[3]]);lights=new Lights();stars=[];pops=[];t=0;burst=false;}
function shell(n:f64,speed:f64,ramp:Array<u32>,life:Array<f64>,first:Array<u32>):void{for(let i=0;i<n;i++){const z=R.range(-1,1),a=R.range(0,TAU),s=Math.sqrt(1-z*z),v=speed*R.range(.93,1.05),q=new Star();q.x=0;q.y=0;q.vx=cos(a)*s*v;q.vy=sin(a)*s*v;q.life=R.range(life[0],life[1]);q.age=0;q.ramp=ramp;q.first=first;q.big=R.chance(.2);q.pts=[];q.acc=R.next();q.seed=R.range(0,100);stars.push(q);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $updateObject0(x:f64,y:f64,t0:f64,life:f64,c:u32):Pop{const q=new Pop();q.x=x;q.y=y;q.t0=t0;q.life=life;q.c=c;return q;}
function update(dt:f64):void{t += dt;
if(t < RISE){let y:f64=Y0 * (1.0 - outCubic(t / RISE));
if(R.chance(50.0 * dt))ps.spawn(i32(PS_SPARK),R.range(-0.5,0.5),y + 2.0,R.range(-25.0,25.0),R.range(20.0,70.0),R.range(0.15,0.35));
if(R.chance(14.0 * dt))ps.spawn(i32(PS_VAPOUR),R.range(-1.0,1.0),y + 3.0,R.range(-3.0,3.0),R.range(5.0,15.0),R.range(0.5,0.8),u32(u32(4283974730)),R.range(1.5,2.5));}
if(!burst && t >= RISE){burst = true;
lights.add(0.0,0.0,110.0,C[i32(4.0)],0.6,1.5);
lights.add(0.0,0.0,30.0,WHITE,0.5,0.07);
shell(66.0,236.0,C,[1.35,1.9],K);
shell(26.0,120.0,K,[1.0,1.4],K);
for(let i:f64=0.0;i < 7.0;i++){let a:f64=R.range(0.0,TAU),d:f64=R.range(0.0,8.0);
ps.spawn(i32(PS_VAPOUR),cos(a) * d,sin(a) * d,cos(a) * R.range(10.0,30.0),sin(a) * R.range(10.0,30.0),R.range(2.2,3.0),u32(u32(4283974730)),R.range(6.0,11.0));}
for(let i:f64=0.0;i < 24.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(40.0,140.0);
ps.spawn(i32(PS_SPARK),0.0,0.0,cos(a) * sp,sin(a) * sp,R.range(0.15,0.35));}}
for(let i:f64=stars.length - 1.0;i >= 0.0;i--){let s:Star=stars[i32(i)];
s.age += dt;
let k:f64=s.age / s.life;
if(k >= 1.0){for(let j:f64=0.0;j < 2.0 + ((s.big?1.0:0.0));j++)pops.push($updateObject0(s.x + R.range(-3.0,3.0),s.y + R.range(-3.0,3.0),t + R.range(0.0,0.18),R.range(0.06,0.12),u32((R.chance(0.6)?WHITE:s.ramp[i32(5.0)]))));
stars.splice(i32(i),i32(1.0));
continue;}
s.vx -= s.vx * DRAG * dt;
s.vy -= s.vy * DRAG * dt - G * dt;
s.x += s.vx * dt;
s.y += s.vy * dt;
(s.pts.push(s.x),s.pts.push(s.y),s.pts.push(t));
while(s.pts.length > 3.0 && t - s.pts[i32(2.0)] > TRAIL)s.pts.splice(i32(0.0),i32(3.0));
for(s.acc += dt * ((k < 0.25?4.0:11.0));s.acc > 1.0;s.acc--)ps.spawn(i32(PS_STAR),s.x,s.y,s.vx * 0.15 + R.range(-6.0,6.0),s.vy * 0.15 + R.range(0.0,10.0),R.range(0.35,0.8),u32((R.chance(0.5)?K[i32(5.0)]:WHITE)),(R.chance(0.15)?R.range(1.0,1.6):0.5));}
for(let i:f64=pops.length - 1.0;i >= 0.0;i--)if(t > pops[i32(i)].t0 + pops[i32(i)].life)pops.splice(i32(i),i32(1.0));
ps.update(dt);
lights.update(dt);}

function drawBack():void{ps.draw(1);}
function $drawLambda0(q:f64):u32{return ((q < 0.3?K[i32(5.0)]:K[i32(3.0)]));}
function draw():void{if(t < RISE){let u:f64=t / RISE,y:f64=Y0 * (1.0 - outCubic(u));
p.lineFn(0.0,y,0.0,y + 3.0 + 6.0 * (1.0 - u),0,$drawLambda0);
p.px(0.0,y,WHITE);
p.glow(0.0,y,7.0,K[i32(4.0)],0.5);}
{const $items1:Array<Star>=stars;for(let $index2:i32=0;$index2<$items1.length;$index2++){let s:Star=$items1[$index2];{let k:f64=s.age / s.life,P2:Array<f64>=s.pts,n:f64=P2.length / 3.0;
for(let j:f64=n - 1.0;j > 0.0;j--){let u:f64=(t - P2[i32(j * 3.0 + 2.0)]) / TRAIL;
if(u >= 1.0)break;
let ramp:Array<u32>=(s.age - (t - P2[i32(j * 3.0 + 2.0)]) < TURN?s.first:s.ramp);
let c:u32=(u < 0.3?ramp[i32(5.0)]:(u < 0.6?ramp[i32(4.0)]:ramp[i32(3.0)]));
p.line(P2[i32(j * 3.0)],P2[i32(j * 3.0 + 1.0)],P2[i32(j * 3.0 - 3.0)],P2[i32(j * 3.0 - 2.0)],c,pow(1.0 - u,0.8) * (1.3 - k * 0.6));}
if(k > 0.72 && sin(t * 60.0 + s.seed) < -0.2)continue;
let ramp:Array<u32>=(s.age < TURN?s.first:s.ramp),head:u32=(s.age < 0.04?WHITE:(k < 0.55?ramp[i32((s.age < TURN?5.0:6.0))]:ramp[i32(5.0)]));
p.px(s.x,s.y,head);
if(s.big && k < 0.6 && s.age > 0.06){const $items3:Array<Array<f64>>=[[1.0,0.0],[-1.0,0.0],[0.0,1.0],[0.0,-1.0]];for(let $index4:i32=0;$index4<$items3.length;$index4++){let $v5:Array<f64>=$items3[$index4],dx:f64=$v5[0],dy:f64=$v5[1];p.px(s.x + dx,s.y + dy,ramp[i32(5.0)]);}}
p.glow(s.x,s.y,(s.big?7.0:5.0),ramp[i32(4.0)],((s.big?0.7:0.5)) * (1.0 - k * 0.6) * Math.min(1.0,s.age / 0.2));}}}
{const $items6:Array<Pop>=pops;for(let $index7:i32=0;$index7<$items6.length;$index7++){let q:Pop=$items6[$index7];{let u:f64=(t - q.t0) / q.life;
if(u < 0.0 || u > 1.0)continue;
sparkle(q.x,q.y,2.6 * sin(Math.PI * u),q.c,mix(q.c,C[i32(3.0)],0.5),0.5);}}}
let b:f64=t - RISE;
if(b >= 0.0 && b < 0.28){let u:f64=b / 0.28,L:f64=32.0 * pow(1.0 - u,1.3);
flareRays(0.0,0.0,L,u * 0.6,C,K);
if(b < 0.07)p.circle(0.0,0.0,2.6 - b * 20.0,WHITE);}
ps.draw(0);
lights.draw();}

function flareRays(x:f64,y:f64,L:f64,ang:f64,C:Array<u32>,K:Array<u32>):void{if(L < 1.0)return ;
for(let i:f64=0.0;i < 8.0;i++){let diag:bool=i % 2.0 == 1.0,an:f64=ang + (i * TAU) / 8.0,len:f64=(diag?L * 0.42:L),ca:f64=cos(an),sa:f64=sin(an);
for(let d:f64=0.0;d <= len;d += 0.5){let u:f64=d / len;
p.dot(x + ca * d,y + sa * d,(diag?((u < 0.5?K[i32(5.0)]:K[i32(4.0)])):(u < 0.3?WHITE:(u < 0.65?C[i32(5.0)]:C[i32(4.0)]))),(u < 0.7?1.0:1.0 - (u - 0.7) / 0.35));}}
p.glow(x,y,4.0 + L * 1.2,C[i32(4.0)],0.3);
p.glow(x,y,2.0 + L * 0.3,WHITE,0.25);}
