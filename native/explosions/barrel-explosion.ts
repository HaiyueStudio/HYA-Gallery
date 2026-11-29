// Native strained steel drum, torn plates, spinning lid and burning spilled fuel. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,rand,round,sin,cos,pow,exp,hypot,mix,scale,rgb,ri} from './core';
import {Particles,Blazes,FIRE as PS_FIRE,SMOKE as PS_SMOKE,SPARK as PS_SPARK,EMBER as PS_EMBER,BRAND as PS_BRAND,GRIT as PS_GRIT,DUST as PS_DUST,SMOKES as PF_SMOKES,BIG as PF_BIG} from '../advanced/sim';
import {Bits,Bit,CHUNK as BIT_CHUNK} from '../advanced/bits';
import {Lights,band,flare} from '../advanced/lights';
import {pick,outCubic} from '../advanced/lib';
import {fireRamp,heatRamp,drawPs,cull,fadeEdges,scorch,pool,OUTLINE} from './lib';
import {Simulation,advance} from '../fire/timeline';
const BLOW:f64=.8,BW:f64=8,BH:f64=22,X0:f64=-147,X1:f64=147,Y0:f64=-201,Y1:f64=33,OIL:u32=0xff221a22,SOOT:u32=0xff241a1f;
class Lid{x:f64=0;y:f64=-BH;vx:f64=0;vy:f64=0;a:f64=0;va:f64=0;on:bool=false;rest:bool=false;}
class FuelPool{x:f64=0;w:f64=0;}
let F:Array<u32>=[],FR:Array<u32>=[],HR:Array<u32>=[],C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),blazes:Blazes=new Blazes(ps),lights:Lights=new Lights(),staves:Bits=new Bits(),lid:Lid=new Lid(),pools:Array<FuelPool>=[],t:f64=0,blown:bool=false;
function floor(x:f64):f64{return 0;}
function onLand(x:f64,y:f64):void{blazes.add(x,y-.25,R.range(1.2,2.2),R.range(.6,1));}
function init():void{F=palette(16,8);FR=fireRamp(F);HR=heatRamp(FR);C=palette(24,6);R=new Rng(u32(P[1]));ps=new Particles(R,[F[6],F[5],F[3],F[2]]);ps.ground=floor;ps.onLand=onLand;blazes=new Blazes(ps);lights=new Lights();staves=new Bits();staves.ground=floor;lid=new Lid();pools=[];t=0;blown=false;}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $blowObject0(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,heat:f64):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.heat=heat;return q;}
function $blowObject1(x:f64,w:f64):FuelPool{const q=new FuelPool();q.x=x;q.w=w;return q;}
function blow():void{blown = true;
let y:f64=-BH * 0.5;
lights.add(0.0,y - 20.0,90.0,mix(F[i32(3.0)],F[i32(6.0)],0.45),0.85,0.9);
lights.add(0.0,y,44.0,WHITE,0.7,0.09);
for(let i:f64=0.0;i < 5.0;i++)ps.spawn(i32(PS_FIRE),R.range(-3.0,3.0),y + R.range(-3.0,3.0),R.range(-20.0,20.0),R.range(-40.0,-10.0),R.range(0.18,0.28),u32(0.0),R.range(9.0,12.0));
for(let i:f64=0.0;i < 30.0;i++){let a:f64=R.range(-Math.PI - 0.15,0.15),d:f64=R.range(0.0,8.0),sp:f64=R.range(50.0,190.0);
ps.spawn(i32(PS_FIRE),cos(a) * d,y + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.8 - 40.0,R.range(0.55,1.05),u32(0.0),R.range(5.0,10.0),0.0,i32((R.chance(0.5)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));}
for(let i:f64=0.0;i < 12.0;i++)ps.spawn(i32(PS_FIRE),R.range(-6.0,6.0),y - R.range(0.0,10.0),R.range(-14.0,14.0),-R.range(170.0,300.0),R.range(0.7,1.15),u32(0.0),R.range(6.0,10.0),R.range(0.0,0.12),i32((R.chance(0.7)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));
for(let i:f64=0.0;i < 12.0;i++){let a:f64=R.range(-Math.PI,0.0),d:f64=R.range(4.0,16.0);
ps.spawn(i32(PS_SMOKE),cos(a) * d,y + sin(a) * d,cos(a) * 30.0,-R.range(30.0,90.0),R.range(1.6,2.6),u32(SOOT),R.range(8.0,13.0),R.range(0.1,0.4),i32(PF_BIG));}
for(let i:f64=0.0;i < 90.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(160.0,400.0);
ps.spawn(i32(PS_SPARK),0.0,y,cos(a) * sp,sin(a) * sp - 70.0,R.range(0.2,0.6));}
for(let i:f64=0.0;i < 40.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(30.0,140.0);
ps.spawn(i32(PS_EMBER),cos(a) * 8.0,y + sin(a) * 8.0,cos(a) * sp,sin(a) * sp - 70.0,R.range(1.2,2.6),u32(F[i32(3.0)]));}
for(let i:f64=0.0;i < 14.0;i++){let a:f64=-Math.PI / 2.0 + R.range(-1.2,1.2),sp:f64=R.range(120.0,300.0);
ps.spawn(i32(PS_BRAND),R.range(-4.0,4.0),y,cos(a) * sp,sin(a) * sp,R.range(0.8,1.4));}
for(let i:f64=0.0;i < 9.0;i++){let side:f64=(i % 2.0?1.0:-1.0),a:f64=-Math.PI / 2.0 + side * R.range(0.25,1.15),sp:f64=R.range(170.0,330.0);
staves.add($blowObject0(i32(BIT_CHUNK),side * R.range(2.0,6.0),-R.range(4.0,BH - 4.0),cos(a) * sp,sin(a) * sp,1.0,0.5,0.35,R.range(3.0,3.8),R.range(0.0,TAU),R.range(-16.0,16.0),R.range(9.0,13.0),R.range(0.4,0.9)));}
(lid.on=true,lid.x=0.0,lid.y=-BH,lid.vx=R.range(-40.0,40.0),lid.vy=-R.range(430.0,480.0),lid.a=0.0,lid.va=R.sign() * R.range(10.0,14.0));
for(let i:f64=0.0;i < 7.0;i++){let x:f64=R.range(-34.0,34.0);
pools.push($blowObject1(x,R.range(5.0,10.0)));
blazes.add(x,-0.25,R.range(2.2,3.0),R.range(0.8,1.3));}
for(let i:f64=0.0;i < 12.0;i++){let s:f64=R.sign();
ps.spawn(i32(PS_SMOKE),s * R.range(0.0,10.0),-R.range(1.0,4.0),s * R.range(80.0,220.0),-R.range(2.0,12.0),R.range(1.1,1.8),u32(u32(4286607997)),R.range(6.0,9.0),R.range(0.0,0.05),i32(PF_BIG));}
for(let i:f64=0.0;i < 60.0;i++){let u:f64=R.range(-1.0,1.0),a:f64=-Math.PI / 2.0 + u * 0.7,sp:f64=R.range(120.0,330.0) * (1.0 - 0.4 * Math.abs(u));
ps.spawn(i32(PS_GRIT),u * 6.0,-1.0,cos(a) * sp,sin(a) * sp,R.range(1.1,1.9),u32(pick(R,[u32(4285222746),u32(4283446846),u32(4287130743)])),(R.chance(0.4)?2.0:1.0));}}

function update(dt:f64):void{t += dt;
if(!blown){let k:f64=t / BLOW;
if(R.chance((6.0 + 30.0 * k * k) * dt)){let s:f64=R.sign();
ps.spawn(i32(PS_FIRE),s * R.range(4.0,7.0),-BH + 1.0,s * R.range(20.0,60.0),-R.range(20.0,60.0),R.range(0.15,0.3),u32(0.0),R.range(1.5,3.0));
ps.spawn(i32(PS_SPARK),s * 6.0,-BH + 1.0,s * R.range(40.0,140.0),-R.range(20.0,120.0),R.range(0.1,0.25));}
if(R.chance(10.0 * dt))ps.spawn(i32(PS_SMOKE),R.range(-5.0,5.0),-BH,R.range(-8.0,8.0),-R.range(15.0,35.0),R.range(0.8,1.3),u32(0.0),R.range(2.5,4.0));
if(t >= BLOW)blow();}
if(lid.on && !lid.rest){lid.vy += 950.0 * dt;
lid.vx -= lid.vx * 0.4 * dt;
lid.x += lid.vx * dt;
lid.y += lid.vy * dt;
lid.a += lid.va * dt;
if(lid.y >= -1.0 && lid.vy > 0.0){for(let i:f64=0.0;i < 6.0;i++)ps.spawn(i32(PS_SPARK),lid.x,-1.0,R.range(-90.0,90.0),-R.range(40.0,140.0),R.range(0.1,0.25));
for(let i:f64=0.0;i < 5.0;i++)ps.spawn(i32(PS_DUST),lid.x + R.range(-4.0,4.0),-0.5,R.sign() * R.range(15.0,60.0),-R.range(4.0,18.0),R.range(0.35,0.7),u32(u32(4286607997)),R.range(1.8,3.0));
lid.y = -1.0;
if(lid.vy > 160.0)(lid.vy *= -0.3) , (lid.vx *= 0.5) , (lid.va *= 0.5);else (lid.rest = true) , (lid.a = Math.PI / 2.0);}}
staves.update(dt);
for(let i:f64=staves.list.length - 1.0;i >= 0.0;i--){let b:Bit=staves.list[i32(i)];
if(b.x < X0 + 8.0 || b.x > X1 - 8.0)staves.list.splice(i32(i),i32(1.0));else if(b.heat > 0.0)b.heat = Math.max(0.0,b.heat - dt * 0.35);}
blazes.update(dt);
ps.update(dt);
cull(ps,X0,Y0,X1,Y1);
fadeEdges(ps,X0,X1,24.0,Y1);
lights.update(dt);}

function drawBack():void{if(blown){let u:f64=t - BLOW,out:f64=1.0 - smooth(5.2 - BLOW - 1.0,5.2 - BLOW - 0.2,u);
scorch(HR,u,30.0,2.2,out,3.0);
let left:f64=1.0 - smooth(1.6,3.4,u);
if(left > 0.0){const $items0:Array<FuelPool>=pools;for(let $index1:i32=0;$index1<$items0.length;$index1++){let q:FuelPool=$items0[$index1];for(let x:f64=Math.floor(-q.w * left);x <= Math.ceil(q.w * left);x++){let e:f64=Math.abs(x) / (q.w * left + 0.01);
p.dot(q.x + x,1.0,(rand(Math.floor(q.x + x),Math.floor(t * 12.0)) < 0.25?F[i32(4.0)]:OIL),out * ((e < 0.8?1.0:0.6)));
if(e < 0.6)p.dot(q.x + x,2.0,OIL,out * 0.8);}}}
let k:f64=u / 0.45;
if(k < 1.0)band(0.0,0.5,100.0 * outCubic(k),0.16,Math.max(1.0,4.5 * (1.0 - k)),1.15 - k,[u32(4285087562),u32(4287652718),F[i32(3.0)],F[i32(6.0)]],true);}
drawPs(ps,true,FR);
blazes.draw();}

function draw():void{if(!blown){let k:f64=t / BLOW,jx:f64=sin(t * 70.0) * k * k * 1.4,jy:f64=Math.abs(sin(t * 53.0)) * k * k * 0.8;
drawBarrel(C,jx,-jy,k);
p.glow(0.0,-BH,10.0 + 8.0 * k,F[i32(4.0)],0.25 + 0.35 * k * k * (0.6 + 0.4 * sin(t * 40.0)));}else {let u:f64=t - BLOW,k:f64=u / 0.45;
if(k < 1.0)band(0.0,0.5,100.0 * outCubic(k),0.16,Math.max(1.0,4.5 * (1.0 - k)),1.15 - k,[u32(4285087562),u32(4287652718),F[i32(3.0)],F[i32(6.0)]],false);}
drawPs(ps,false,FR);
{const $items0:Array<Bit>=staves.list;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Bit=$items0[$index1];stave(b,C,FR);}}
if(lid.on)drawLid(C,lid,Math.min(1.0,(5.2 - t) / 0.4));
if(blown){let u:f64=t - BLOW;
if(u < 0.08){let k2:f64=1.0 - u / 0.08,r:f64=18.0 * (0.85 + 0.15 * k2),y:f64=-BH * 0.5;
p.circle(0.0,y,r + 1.4,F[i32(2.0)]);
p.circle(0.0,y,r,(k2 > 0.45?F[i32(6.0)]:F[i32(5.0)]));
p.circle(0.0,y,r * 0.6,(k2 > 0.45?WHITE:F[i32(6.0)]));}
if(u < 0.22)flare(0.0,-BH * 0.5,54.0 * pow(1.0 - u / 0.22,1.4),1.0 - u / 0.22,F);
pool(0.0,1.0,90.0,14.0,F[i32(3.0)],0.5 * Math.max(0.0,1.0 - u / 0.7) + 0.22 * (1.0 - smooth(1.6,3.4,u)));}
lights.draw();}
let $drawBarrelLambda0_x:f64=0;
let $drawBarrelLambda0_y:f64=0;
function $drawBarrelLambda0(px:f64,py:f64,$unused2:Paint):u32{let dx:f64=(px - $drawBarrelLambda0_x) / BW,v:f64=($drawBarrelLambda0_y - py) / BH;
if(Math.abs(dx) > 1.1 || v < 0.0 || v > 1.05)return 0;
let edge:f64=Math.abs(dx) > 0.92 || v > 0.97 || v < 0.04;
if(edge)return OUTLINE;
let rib:f64=Math.abs(v - 0.33) < 0.035 || Math.abs(v - 0.67) < 0.035,ribLit:f64=Math.abs(v - 0.31) < 0.03 || Math.abs(v - 0.65) < 0.03;
let band:f64=v > 0.44 && v < 0.56;
let lit:f64=-dx;
let i:f64=(lit > 0.55?5.0:(lit > 0.15?4.0:(lit > -0.35?3.0:(lit > -0.75?2.0:1.0))));
if(band)return (lit > 0.3?u32(4289779944):(lit > -0.4?u32(4287146168):u32(4283457646)));
if(rib)i = Math.max(1.0,i - 2.0);else if(ribLit)i = Math.min(5.0,i + 1.0);
return C[i32(i)];return 0;}
function $drawBarrelLambda1(d:f64,a:f64):u32{return ((d > 0.7?((sin(a) < 0.0?C[i32(4.0)]:C[i32(2.0)])):C[i32(1.0)]));}
function drawBarrel(C:Array<u32>,x:f64,y:f64,k:f64):void{let bulge:f64=round(k * k * 2.0);
p.shade(x - BW - 1.0,y - BH - 3.0,x + BW + 1.0,y + 0.5,($drawBarrelLambda0_x=x,$drawBarrelLambda0_y=y,$drawBarrelLambda0));
p.ellipseFn(x,y - BH - bulge * 0.5,BW - 0.5,2.2 + bulge * 0.4,0,$drawBarrelLambda1);}

function stave(b:Bit,C:Array<u32>,FR:Array<u32>):void{let fade:f64=Math.min(1.0,b.life / 0.5),ca:f64=cos(b.a),sa:f64=sin(b.a),L:f64=b.s,face:bool=cos(b.a * 1.7) > 0.0;
for(let d:f64=-L / 2.0;d <= L / 2.0;d += 0.5){let bow:f64=(1.0 - pow((2.0 * d / L),2.0)) * 1.2,x:f64=b.x + ca * d - sa * bow,y:f64=b.y + sa * d + ca * bow;
let hot:f64=b.heat > 0.3 && Math.abs(d) > L / 2.0 - 1.0;
p.dot(x + sa,y - ca,OUTLINE,fade);
p.dot(x,y,(hot?FR[i32((b.heat > 0.6?3.0:5.0))]:(face?C[i32(4.0)]:C[i32(1.0)])),fade);
p.dot(x - sa,y + ca,(face?C[i32(2.0)]:OUTLINE),fade);}
if(b.heat > 0.3)p.glow(b.x,b.y,6.0,FR[i32(4.0)],0.25 * b.heat * fade);}
function $drawLidLambda0(d:f64,an:f64):u32{return ((d > 0.65?((sin(an) < 0.0?C[i32(4.0)]:C[i32(2.0)])):C[i32(3.0)]));}
function drawLid(C:Array<u32>,lid:Lid,a:f64):void{let w:f64=Math.max(0.8,Math.abs(cos(lid.a)) * 7.5),h:f64=Math.max(1.2,Math.abs(sin(lid.a)) * 7.5);
let rx:f64=(lid.rest?7.5:w),ry:f64=(lid.rest?1.6:h);
p.ellipse(lid.x,lid.y - ((lid.rest?0.5:0.0)),rx + 0.8,ry + 0.8,OUTLINE,a);
p.ellipseFn(lid.x,lid.y - ((lid.rest?0.5:0.0)),rx,ry,0,$drawLidLambda0,a);}
