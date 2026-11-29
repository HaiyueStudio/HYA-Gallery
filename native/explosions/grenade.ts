// Native lob, pineapple casing, fuse, shrapnel and ground flash. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,mix,scale,rgb,ri} from './core';
import {Particles,FIRE as PS_FIRE,SMOKE as PS_SMOKE,SPARK as PS_SPARK,EMBER as PS_EMBER,GRIT as PS_GRIT,DUST as PS_DUST,MOTE as PS_MOTE,VAPOUR as PS_VAPOUR,SMOKES as PF_SMOKES,BIG as PF_BIG} from '../advanced/sim';
import {Bits,Bit,SHARD as BIT_SHARD} from '../advanced/bits';
import {Lights,band,flare} from '../advanced/lights';
import {pick,outCubic} from '../advanced/lib';
import {ring,ringAlpha} from '../advanced/shapes';
import {fireRamp,heatRamp,drawPs,cull,fadeEdges,scorch,pool,OUTLINE} from './lib';
import {Simulation,advance} from '../fire/timeline';
const BLOW:f64=1.62,RB:f64=6.2,X0:f64=-157,X1:f64=137,Y0:f64=-167,Y1:f64=27,DUST:u32=0xff80727d;
const METAL:Array<u32>=[0xff463c3a,0xff7c6e6a,0xffb8aca8];
class Grenade{x:f64=-140;y:f64=-70;vx:f64=168;vy:f64=-150;a:f64=0;va:f64=-9;rest:bool=false;}
let F:Array<u32>=[],FR:Array<u32>=[],HR:Array<u32>=[],G:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),bits:Bits=new Bits(),g:Grenade=new Grenade(),t:f64=0,blown:bool=false,bx:f64=0;
function floor(x:f64):f64{return 0;}
function init():void{F=palette(16,8);FR=fireRamp(F);HR=heatRamp(FR);G=palette(24,5);R=new Rng(u32(P[1]));ps=new Particles(R,[F[6],F[5],F[3],F[2]]);ps.ground=floor;lights=new Lights();bits=new Bits();bits.ground=floor;g=new Grenade();t=0;blown=false;bx=0;}
function fuseAt(x:f64,y:f64,a:f64):Array<f64>{return [x+sin(a)*10.4,y-cos(a)*10.4];}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $blastObject0(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function blast():void{blown = true;
bx = g.x;
let y:f64=-5.0;
lights.add(bx,y - 10.0,70.0,mix(F[i32(3.0)],F[i32(6.0)],0.45),0.85,0.5);
lights.add(bx,y,30.0,WHITE,0.7,0.07);
for(let i:f64=0.0;i < 38.0;i++){let a:f64=R.range(-Math.PI + 0.04,-0.04),sp:f64=R.range(380.0,640.0);
ps.spawn(i32(PS_MOTE),bx,y,cos(a) * sp,sin(a) * sp,R.range(0.12,0.26),u32(pick(R,[F[i32(7.0)],F[i32(6.0)],F[i32(5.0)]])),R.range(0.6,0.9));}
for(let i:f64=0.0;i < 60.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(140.0,360.0);
ps.spawn(i32(PS_SPARK),bx,y,cos(a) * sp,sin(a) * sp - 60.0,R.range(0.2,0.55));}
for(let i:f64=0.0;i < 4.0;i++)ps.spawn(i32(PS_FIRE),bx + R.range(-2.0,2.0),y + R.range(-2.0,2.0),R.range(-15.0,15.0),R.range(-30.0,-8.0),R.range(0.16,0.26),u32(0.0),R.range(6.0,8.0));
for(let i:f64=0.0;i < 16.0;i++){let a:f64=R.range(-Math.PI - 0.2,0.2),d:f64=R.range(0.0,6.0),sp:f64=R.range(40.0,150.0);
ps.spawn(i32(PS_FIRE),bx + cos(a) * d,y + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.8 - 30.0,R.range(0.45,0.9),u32(0.0),R.range(3.5,7.0),0.0,i32((R.chance(0.5)?PF_SMOKES:0.0)));}
for(let i:f64=0.0;i < 9.0;i++){let a:f64=R.range(-Math.PI,0.0),d:f64=R.range(2.0,10.0);
ps.spawn(i32(PS_SMOKE),bx + cos(a) * d,y + sin(a) * d,cos(a) * 25.0,-R.range(20.0,60.0),R.range(1.4,2.1),u32(0.0),R.range(6.0,10.0),R.range(0.05,0.3),i32(PF_BIG));}
for(let i:f64=0.0;i < 30.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(30.0,120.0);
ps.spawn(i32(PS_EMBER),bx,y,cos(a) * sp,sin(a) * sp - 50.0,R.range(0.8,1.8),u32(F[i32(3.0)]));}
for(let i:f64=0.0;i < 12.0;i++){let a:f64=R.range(-Math.PI + 0.2,-0.2),sp:f64=R.range(150.0,330.0);
bits.add($blastObject0(i32(BIT_SHARD),bx,y,cos(a) * sp,sin(a) * sp,1.0,0.5,0.3,R.range(1.4,2.1),R.range(0.0,TAU),R.range(-24.0,24.0),R.range(2.0,3.5),u32(pick(R,METAL))));}
for(let i:f64=0.0;i < 70.0;i++){let u:f64=R.range(-1.0,1.0),a:f64=-Math.PI / 2.0 + u * 0.8,sp:f64=R.range(100.0,300.0) * (1.0 - 0.4 * Math.abs(u));
ps.spawn(i32(PS_GRIT),bx + u * 4.0,-1.0,cos(a) * sp,sin(a) * sp,R.range(1.0,1.8),u32(pick(R,[u32(4285222746),u32(4283446846),u32(4287130743)])),(R.chance(0.35)?2.0:1.0));}
for(let i:f64=0.0;i < 10.0;i++){let s:f64=R.sign();
ps.spawn(i32(PS_SMOKE),bx + s * R.range(0.0,6.0),-R.range(1.0,4.0),s * R.range(60.0,180.0),-R.range(2.0,10.0),R.range(1.0,1.7),u32(DUST),R.range(5.0,8.0),R.range(0.0,0.05),i32(PF_BIG));}}

function update(dt:f64):void{t += dt;
if(!blown){if(!g.rest){g.vy += 900.0 * dt;
g.x += g.vx * dt;
g.y += g.vy * dt;
if(g.y >= -RB && g.vy > 0.0){g.y = -RB;
if(g.vy > 90.0){for(let i:f64=0.0;i < 4.0;i++)ps.spawn(i32(PS_DUST),g.x + R.range(-2.0,2.0),-0.5,R.sign() * R.range(10.0,40.0),-R.range(4.0,16.0),R.range(0.3,0.6),u32(DUST),R.range(1.5,2.6));
for(let i:f64=0.0;i < 3.0;i++)ps.spawn(i32(PS_SPARK),g.x,-1.0,R.range(-60.0,60.0),-R.range(40.0,120.0),R.range(0.08,0.16));
g.vy = -g.vy * 0.36;
g.vx *= 0.8;}else g.vy = 0.0;}
if(g.y >= -RB - 0.01 && g.vy == 0.0){g.vx -= g.vx * 2.4 * dt;
g.va = -g.vx / RB;
if(Math.abs(g.vx) < 3.0)(g.rest = true) , (g.vx = 0.0);}
g.a += g.va * dt;}
let tip:Array<f64>=fuse(g),hurry:f64=smooth(BLOW - 0.5,BLOW,t);
if(R.chance((24.0 + 50.0 * hurry) * dt))ps.spawn(i32(PS_SPARK),tip[i32(0.0)],tip[i32(1.0)],R.range(-50.0,50.0),-R.range(30.0,110.0),R.range(0.08,0.2));
if(R.chance(9.0 * dt))ps.spawn(i32(PS_VAPOUR),tip[i32(0.0)],tip[i32(1.0)] - 1.0,R.range(-4.0,4.0),-R.range(10.0,20.0),R.range(0.5,0.9),u32(u32(4287923338)),R.range(1.2,2.0));
if(t >= BLOW)blast();}
bits.update(dt);
for(let i:f64=bits.list.length - 1.0;i >= 0.0;i--)if(bits.list[i32(i)].x < X0 + 3.0 || bits.list[i32(i)].x > X1 - 3.0 || bits.list[i32(i)].y < Y0 + 3.0)bits.list.splice(i32(i),i32(1.0));
ps.update(dt);
cull(ps,X0,Y0,X1,Y1);
fadeEdges(ps,X0,X1,24.0,Y1);
lights.update(dt);}

function drawBack():void{if(blown){let u:f64=t - BLOW;
scorch(HR,u,22.0,1.6,1.0 - smooth(4.2 - BLOW - 0.8,4.2 - BLOW - 0.15,u),2.0);
let k:f64=u / 0.4;
if(k < 1.0)band(bx,0.5,70.0 * outCubic(k),0.16,Math.max(1.0,3.5 * (1.0 - k)),1.15 - k,[u32(4285087562),u32(4287652718),F[i32(3.0)],F[i32(6.0)]],true);}
drawPs(ps,true,FR);}
let $drawLambda0_r:f64=0;
let $drawLambda0_k3:f64=0;
function $drawLambda0(v:f64,an:f64):f64{return ((sin(an) * $drawLambda0_r > 9.0?0.0:Math.min(1.0,(1.0 - $drawLambda0_k3) * 1.6)));}
function draw():void{if(!blown){let shake:f64=smooth(BLOW - 0.45,BLOW,t),jx:f64=shake * sin(t * 90.0) * 0.8;
drawGrenade(G,g.x + jx,g.y,g.a);
let tip:Array<f64>=fuseAt(g.x+jx,g.y,g.a);
p.px(tip[i32(0.0)],tip[i32(1.0)],(sin(t * 50.0) > 0.0?F[i32(6.0)]:F[i32(5.0)]));
p.glow(tip[i32(0.0)],tip[i32(1.0)],6.0 + 3.0 * shake,F[i32(4.0)],0.5 + 0.3 * sin(t * 37.0));}else {let u:f64=t - BLOW,k:f64=u / 0.4;
if(k < 1.0)band(bx,0.5,70.0 * outCubic(k),0.16,Math.max(1.0,3.5 * (1.0 - k)),1.15 - k,[u32(4285087562),u32(4287652718),F[i32(3.0)],F[i32(6.0)]],false);}
bits.draw();
drawPs(ps,false,FR);
if(blown){let u:f64=t - BLOW;
if(u < 0.07){let k2:f64=1.0 - u / 0.07,r:f64=11.0 * (0.8 + 0.2 * k2);
p.circle(bx,-6.0,r + 1.2,F[i32(2.0)]);
p.circle(bx,-6.0,r,(k2 > 0.45?F[i32(6.0)]:F[i32(5.0)]));
p.circle(bx,-6.0,r * 0.6,(k2 > 0.45?WHITE:F[i32(6.0)]));}
if(u < 0.2)flare(bx,-6.0,40.0 * pow(1.0 - u / 0.2,1.4),1.0 - u / 0.2,F);
if(u < 0.3){let k3:f64=u / 0.3,e:f64=1.0 - pow(1.0 - k3,3.0);
let r:f64=8.0 + 40.0 * e;
ringAlpha(bx,-6.0,r,Math.max(1.0,2.5 * (1.0 - k3) + 0.4),F[i32(5.0)],($drawLambda0_r=r,$drawLambda0_k3=k3,$drawLambda0));}
pool(bx,1.0,70.0,12.0,F[i32(3.0)],0.55 * Math.max(0.0,1.0 - u / 0.6));}
lights.draw();}

function fuse(g:Grenade):Array<f64>{let ca:f64=cos(g.a),sa:f64=sin(g.a);
return [g.x + sa * 10.4,g.y - ca * 10.4];}
let $drawGrenadeLambda0_x:f64=0;
let $drawGrenadeLambda0_y:f64=0;
let $drawGrenadeLambda0_ca:f64=0;
let $drawGrenadeLambda0_sa:f64=0;
let $drawGrenadeLambda0_M:Array<u32>=[];
function $drawGrenadeLambda0(px:f64,py:f64,$unused2:Paint):u32{let dx:f64=px - $drawGrenadeLambda0_x,dy:f64=py - $drawGrenadeLambda0_y,u:f64=dx * $drawGrenadeLambda0_ca + dy * $drawGrenadeLambda0_sa,v:f64=-dx * $drawGrenadeLambda0_sa + dy * $drawGrenadeLambda0_ca;
if(v < -5.0 && v > -10.2 && Math.abs(u) < 2.4)return (v < -9.4 || Math.abs(u) > 1.7?$drawGrenadeLambda0_M[i32(0.0)]:(u < -0.6?$drawGrenadeLambda0_M[i32(3.0)]:$drawGrenadeLambda0_M[i32(2.0)]));
if(hypot(u + 3.4,v + 8.0) < 1.9 && hypot(u + 3.4,v + 8.0) > 0.9)return $drawGrenadeLambda0_M[i32(2.0)];
if(u > 2.2 && u < 3.6 && v > -8.6 && v < 2.0)return (u > 3.0?$drawGrenadeLambda0_M[i32(0.0)]:$drawGrenadeLambda0_M[i32(1.0)]);
let e:f64=pow((u / 5.1),2.0) + pow(((v - 0.6) / 6.4),2.0);
if(e > 1.2)return 0;
if(e > 1.0)return OUTLINE;
let lit:f64=-(dx * 0.6 + dy * 0.8) / 6.0,gv:bool=Math.abs(((v + 30.0) % 3.1) - 1.55) < 0.45,gu:bool=Math.abs(((u + 30.0) % 3.4) - 1.7) < 0.45;
let i:f64=Math.max(0.0,Math.min(4.0,round(2.0 + lit * 1.7 - ((gv || gu?1.0:0.0)) + ((e < 0.3 && lit > 0.3?1.0:0.0)))));
return G[i32(i)];return 0;}
function drawGrenade(G:Array<u32>,x:f64,y:f64,a:f64):void{let ca:f64=cos(a),sa:f64=sin(a),M:Array<u32>=[u32(4281740330),u32(4285555294),u32(4289502874),u32(4292793552)];
p.shade(x - 13.0,y - 13.0,x + 13.0,y + 13.0,($drawGrenadeLambda0_x=x,$drawGrenadeLambda0_y=y,$drawGrenadeLambda0_ca=ca,$drawGrenadeLambda0_sa=sa,$drawGrenadeLambda0_M=M,$drawGrenadeLambda0));}
