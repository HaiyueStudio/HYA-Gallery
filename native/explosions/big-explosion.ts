// Three-beat detonation and rolling mushroom cloud, evaluated at runtime. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,rand,round,sin,cos,pow,exp,hypot,mix,scale,rgb,ri} from './core';
import {Particles,Blazes,FIRE as PS_FIRE,SMOKE as PS_SMOKE,SPARK as PS_SPARK,EMBER as PS_EMBER,BRAND as PS_BRAND,GRIT as PS_GRIT,DUST as PS_DUST,FLAKE as PS_FLAKE,SMOKES as PF_SMOKES,BIG as PF_BIG} from '../advanced/sim';
import {Bits,Bit,TrailPoint,CHUNK as BIT_CHUNK} from '../advanced/bits';
import {Lights,band,flare} from '../advanced/lights';
import {pick,outCubic} from '../advanced/lib';
import {ring,ringAlpha} from '../advanced/shapes';
import {Stone,stone,fireRamp,heatRamp,drawPs,draft,Draft,cull,scorch,rock,dome,glowDome,pool,trail} from './lib';
import {Plume,PlumeOptions,PlumeShape,Column,ColumnOptions} from './plume';
import {Flash,Shock} from './records';
import {Simulation,advance} from '../fire/timeline';
const RAD:f64=30,POWER:f64=1.45,EARTH:f64=1.6,X0:f64=-177,X1:f64=177,Y0:f64=-259,Y1:f64=35;
const SM:Array<u32>=[0xff7f7783,0xff70646e,0xff605057,0xff47393f,0xff2f2429];
class Blast{constructor(public t:f64,public x:f64,public y:f64,public rad:f64,public power:f64,public main:bool=false){}}
const BLASTS:Array<Blast>=[new Blast(0,0,-9,RAD,POWER,true),new Blast(.13,-17,-30,17,.9),new Blast(.25,15,-46,15,.8)];
let F:Array<u32>=[],FR:Array<u32>=[],HR:Array<u32>=[],st:Stone=new Stone(),R:Rng=new Rng(),WARM:u32=0,ps:Particles=new Particles(R,[]),blazes:Blazes=new Blazes(ps),rocks:Bits=new Bits(),lights:Lights=new Lights(),flashes:Array<Flash>=[],rings:Array<Shock>=[],plume:Plume=new Plume(R),column:Column=new Column(R),t:f64=0,next:f64=0;
function floor(x:f64):f64{return 0;}
function onLand(x:f64,y:f64):void{blazes.add(x,y-.25,R.range(3,4.4),R.range(.7,1.25));}
function top():f64{const S=plume.shape();return S.y+S.tube*.45;}
function blastNext(q:Blast):void{blast(q.x,q.y,q.rad,q.power,q.main);}
function init():void{F=palette(16,8);FR=fireRamp(F);HR=heatRamp(FR);st=stone(u32(P[24]));R=new Rng(u32(P[1]));WARM=mix(F[3],F[6],.45);ps=new Particles(R,[F[6],F[5],F[3],F[2]]);ps.ground=floor;ps.onLand=onLand;blazes=new Blazes(ps);rocks=new Bits();rocks.ground=floor;lights=new Lights();flashes=[];rings=[];setupCloud();t=0;next=0;}
function ageRecords(dt:f64):void{for(let i=flashes.length-1;i>=0;i--)if((flashes[i].life-=dt)<=0)flashes.splice(i,1);for(let i=rings.length-1;i>=0;i--)if((rings[i].life-=dt)<=0)rings.splice(i,1);}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $setupCloudObject0(x:f64,y:f64,rise:f64,tau:f64,drift:f64,tube:Array<f64>,ring:Array<f64>,grow:f64,n:f64,size:Array<f64>,swell:f64,spin:f64,spinTau:f64,heat:f64,cool:f64,under:f64,tilt:f64,squash:f64,fade:Array<f64>,spread:f64):PlumeOptions{const q=new PlumeOptions();q.x=x;q.y=y;q.rise=rise;q.tau=tau;q.drift=drift;q.tube=tube;q.ring=ring;q.grow=grow;q.n=n;q.size=size;q.swell=swell;q.spin=spin;q.spinTau=spinTau;q.heat=heat;q.cool=cool;q.under=under;q.tilt=tilt;q.squash=squash;q.fade=fade;q.spread=spread;return q;}
function $setupCloudObject1(w:f64,foot:f64,speed:f64,size:Array<f64>,n:f64,sway:f64):ColumnOptions{const q=new ColumnOptions();q.w=w;q.foot=foot;q.speed=speed;q.size=size;q.n=n;q.sway=sway;return q;}
function setupCloud():void{plume = new Plume(R,$setupCloudObject0(0.0,-34.0,118.0,1.25,4.0,[9.0,21.0],[2.0,19.0],1.0,42.0,[6.0,11.0],0.9,2.6,1.7,1.2,0.42,0.5,0.22,0.72,[4.4,6.4],22.0));
column = new Column(R,$setupCloudObject1(5.0,18.0,85.0,[7.0,11.0],28.0,2.5));}
function $blastObject0(x:f64,y:f64,r:f64,life:f64,max:f64):Flash{const q=new Flash();q.x=x;q.y=y;q.r=r;q.life=life;q.max=max;return q;}
function $blastObject1(x:f64,y:f64,r0:f64,r1:f64,life:f64,max:f64,thick:f64,c:u32):Shock{const q=new Shock();q.x=x;q.y=y;q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.thick=thick;q.c=c;return q;}
function $blastObject2(x:f64,y:f64,r0:f64,r1:f64,life:f64,max:f64,thick:f64,c:u32):Shock{const q=new Shock();q.x=x;q.y=y;q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.thick=thick;q.c=c;return q;}
function $blastObject3(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,heat:f64):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.heat=heat;return q;}
function blast(x:f64,y:f64,rad:f64,power:f64,main:bool):void{if(!main)flashes.push($blastObject0(x,y,rad * 1.05,0.06,0.06));
if(!main)(rings.push($blastObject1(x,y,rad * 0.45,rad * 2.7,0.36,0.36,3.0,u32(F[i32(5.0)]))),rings.push($blastObject2(x,y,rad * 0.3,rad * 1.6,0.24,0.24,1.8,u32(F[i32(3.0)]))));
lights.add(x,(main?y - 24.0:y),(main?72.0:rad * 3.4),WARM,0.6 * power,0.8);
lights.add(x,(main?y - 12.0:y),(main?44.0:rad * 1.6),WHITE,0.6,0.1);
let down:f64=(main?0.25:Math.PI);
for(let i:f64=0.0;i < 5.0;i++)ps.spawn(i32(PS_FIRE),x + R.range(-2.5,2.5),y + R.range(-2.5,2.5),R.range(-20.0,20.0),R.range(-40.0,-10.0),R.range(0.18,0.3),u32(0.0),R.range(rad * 0.4,rad * 0.55));
for(let i:f64=0.0;i < round(26.0 * power);i++){let a:f64=(main?R.range(-Math.PI - down,down):R.range(0.0,TAU)),d:f64=R.range(0.0,rad * 0.55),sp:f64=R.range(40.0,200.0) * power;
ps.spawn(i32(PS_FIRE),x + cos(a) * d,y + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.8 - 40.0,R.range(0.55,1.15),u32(0.0),R.range(rad * 0.22,rad * 0.46),0.0,i32((R.chance(0.45)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));}
for(let i:f64=0.0;i < 5.0;i++){let a:f64=R.range(-Math.PI,0.0),d:f64=R.range(rad * 0.1,rad * 0.5);
ps.spawn(i32(PS_SMOKE),x + cos(a) * d,y + sin(a) * d,cos(a) * 30.0,sin(a) * 20.0 - 30.0,R.range(0.9,1.5),u32(u32(4280687906)),R.range(rad * 0.15,rad * 0.26),R.range(0.06,0.2),i32(PF_BIG));}
for(let i:f64=0.0;i < round(8.0 * power);i++){let a:f64=R.range(-Math.PI,0.0),d:f64=R.range(0.0,rad * 0.7),sp:f64=R.range(15.0,90.0);
ps.spawn(i32(PS_SMOKE),x + cos(a) * d,y + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.6 - 35.0,R.range(1.8,2.8),u32(0.0),R.range(rad * 0.26,rad * 0.4),R.range(0.12,0.45),i32(PF_BIG));}
for(let i:f64=0.0;i < round(80.0 * power);i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(170.0,(main?470.0:380.0));
ps.spawn(i32(PS_SPARK),x,y,cos(a) * sp,sin(a) * sp - 70.0,R.range(0.2,0.65));}
for(let i:f64=0.0;i < round(30.0 * power);i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(30.0,150.0);
ps.spawn(i32(PS_EMBER),x + cos(a) * rad * 0.4,y + sin(a) * rad * 0.4,cos(a) * sp,sin(a) * sp - 75.0,R.range(1.4,3.0),u32(F[i32(3.0)]));}
if(!main)return ;
for(let i:f64=0.0;i < 14.0;i++){let a:f64=-Math.PI / 2.0 + R.range(-1.3,1.3),sp:f64=R.range(160.0,340.0);
ps.spawn(i32(PS_BRAND),x,y,cos(a) * sp,sin(a) * sp,R.range(0.8,1.5));}
for(let i:f64=0.0;i < 18.0;i++){let s:f64=R.sign();
ps.spawn(i32(PS_SMOKE),s * R.range(0.0,RAD * 0.6),-R.range(1.0,6.0),s * R.range(3.0,9.0) * RAD,-R.range(2.0,15.0),R.range(1.3,2.2),u32(st.dust),R.range(8.0,12.0),R.range(0.0,0.06),i32(PF_BIG));}
for(let i:f64=0.0;i < round(EARTH * 12.0);i++)ps.spawn(i32(PS_SMOKE),R.range(-0.3,0.3) * RAD,-R.range(2.0,RAD * 0.6),R.range(-15.0,15.0),-R.range(60.0,190.0) * EARTH * 0.6,R.range(1.6,2.6),u32(st.dust),R.range(8.0,12.0),R.range(0.0,0.15),i32(PF_BIG));
for(let i:f64=0.0;i < round(EARTH * RAD * 4.0);i++){let u:f64=R.range(-1.0,1.0),a:f64=-Math.PI / 2.0 + u * 0.55,sp:f64=R.range(5.0,15.0) * RAD * (1.0 - 0.45 * Math.abs(u));
ps.spawn(i32(PS_GRIT),u * 0.25 * RAD,-1.0,cos(a) * sp,sin(a) * sp,R.range(1.4,2.4),u32(pick(R,[st.light,st.body,st.body,st.shade])),(R.chance(0.45)?2.0:1.0));}
for(let i:f64=0.0;i < 26.0;i++){let big:bool=i < 10.0,hot:bool=R.chance(0.45),sx:f64=R.sign();
rocks.add($blastObject3(i32(BIT_CHUNK),R.range(-0.4,0.4) * RAD,-4.0,sx * R.range(30.0,(big?120.0:150.0)),-R.range((big?280.0:320.0),(big?480.0:560.0)),1.0,0.3,0.3,R.range(3.6,5.0),R.range(0.0,TAU),R.range(-14.0,14.0),(big?R.range(2.6,3.8):R.range(1.2,2.4)),(hot?R.range(0.6,1.0):0.0)));}}
function $updateObject0(x:f64,top:f64,w:f64,up:f64,pull:f64,low:f64,reach:f64,k:f64):Draft{const q=new Draft();q.x=x;q.top=top;q.w=w;q.up=up;q.pull=pull;q.low=low;q.reach=reach;q.k=k;return q;}
function $updateObject3(x:f64,y:f64,t:f64):TrailPoint{const q=new TrailPoint();q.x=x;q.y=y;q.t=t;return q;}
function update(dt:f64):void{t += dt;
while(next < BLASTS.length && t >= BLASTS[i32(next)].t)blastNext(BLASTS[i32(next++)]);
if(t > 0.08)plume.update(dt);
let S:PlumeShape=plume.shape(),k:f64=1.0 - smooth(2.2,3.1,t);
if(t > 0.2 && t < 3.1){if(R.chance(8.0 * k * dt))ps.spawn(i32(PS_SMOKE),R.range(-10.0,10.0),-R.range(1.0,6.0),R.range(-8.0,8.0),-R.range(40.0,80.0),R.range(1.5,2.3),u32(st.dust),R.range(5.0,8.0),0.0,i32(PF_BIG));
if(t < 1.5 && R.chance(16.0 * dt))ps.spawn(i32(PS_FIRE),R.range(-6.0,6.0),-R.range(4.0,14.0),R.range(-10.0,10.0),-R.range(90.0,150.0),R.range(0.5,0.8),u32(0.0),R.range(4.0,7.5),0.0,i32((R.chance(0.5)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));
if(t > 0.45 && R.chance(12.0 * k * dt)){let s:f64=R.sign();
ps.spawn(i32(PS_SMOKE),s * R.range(40.0,120.0),-R.range(1.0,4.0),-s * R.range(10.0,30.0),-R.range(0.0,5.0),R.range(1.3,1.9),u32(st.dust),R.range(3.5,5.5),0.0,i32(PF_BIG));}}
if(t > 0.3 && t < 3.0 && R.chance(10.0 * plume.hot() * dt)){let a:f64=R.range(0.0,TAU);
ps.spawn(i32(PS_EMBER),S.x + cos(a) * (S.ring + S.tube),S.y + sin(a) * S.tube * 0.5,cos(a) * R.range(40.0,90.0),-R.range(10.0,60.0),R.range(1.2,2.4),u32(F[i32(3.0)]));}
if(t > 1.4 && t < 4.6 && R.chance(7.0 * dt))ps.spawn(i32(PS_FLAKE),S.x + R.range(-1.0,1.0) * (S.ring + S.tube),S.y + S.tube * 0.6,R.range(-6.0,6.0),R.range(0.0,10.0),R.range(2.0,3.0),u32(pick(R,[SM[i32(1.0)],SM[i32(2.0)],F[i32(2.0)]])),R.range(0.6,1.2));
column.update(dt,top(),(t > 0.22 && t < 2.5?1.0:0.0));
draft(ps,dt,$updateObject0(0.0,S.y + S.tube * 0.4,9.0 + 7.0 * Math.min(1.0,t),170.0,130.0,12.0,130.0,1.0 - smooth(2.5,3.8,t)));
ageRecords(dt);
{const $items1:Array<Bit>=rocks.list;for(let $index2:i32=0;$index2<$items1.length;$index2++){let b:Bit=$items1[$index2];b.pvy = b.vy;}}
rocks.update(dt);
for(let i:f64=rocks.list.length - 1.0;i >= 0.0;i--){let b:Bit=rocks.list[i32(i)];
if(b.x < X0 + 4.0 || b.x > X1 - 4.0){rocks.list.splice(i32(i),i32(1.0));
continue;}
if(b.heat > 0.0){b.heat = Math.max(0.0,b.heat - dt * 0.3);
if(!b.rest && b.heat > 0.25){b.pts.push($updateObject3(b.x,b.y,t));
if(R.chance(14.0 * dt))ps.spawn(i32(PS_FIRE),b.x,b.y,b.vx * 0.1,b.vy * 0.1 - 8.0,R.range(0.16,0.3),u32(0.0),R.range(1.2,2.2));}else if(b.rest && R.chance(3.0 * b.heat * dt))ps.spawn(i32(PS_SMOKE),b.x,b.y - 1.0,R.range(-3.0,3.0),-R.range(5.0,12.0),R.range(0.8,1.4),u32(0.0),R.range(1.6,2.6));}
let landed:f64=(b.pvy > 0.0 && b.vy <= 0.0) || (b.rest && !b.dusted);
if(landed && b.pvy > 60.0){for(let j:f64=0.0;j < 2.0 + round(b.s);j++)ps.spawn(i32(PS_DUST),b.x + R.range(-1.5,1.5),-0.5,R.sign() * R.range(10.0,50.0),-R.range(2.0,20.0),R.range(0.3,0.7),u32(st.dust),R.range(1.3,1.0 + b.s));
if(b.heat > 0.5 && !b.dusted)blazes.add(b.x,-0.25,R.range(1.2,2.2),0.45);}
if(b.rest)b.dusted = true;
if(b.pts)while(b.pts.length && t - b.pts[i32(0.0)].t > 0.45)b.pts.shift();}
blazes.update(dt);
ps.update(dt);
cull(ps,X0,Y0,X1,Y1);
lights.update(dt);}

function drawBack():void{scorch(HR,t,52.0,3.4,1.0 - smooth(7.2 - 1.6,7.2 - 0.3,t),3.0);
let k:f64=t / 0.6;
if(k < 1.0)band(0.0,0.5,132.0 * outCubic(k),0.16,Math.max(1.0,6.0 * (1.0 - k)),1.15 - k,[st.body,st.light,F[i32(3.0)],F[i32(6.0)]],true);
drawPs(ps,true,FR);
column.draw(top(),FR,SM,1.0 - t / 1.4,plume.hot());
plume.draw(FR,SM);
blazes.draw();}
let $drawLambda2_u:f64=0;
function $drawLambda2(v:f64,a:f64):f64{return ((sin(a) > 0.0?0.0:Math.min(1.0,(1.0 - $drawLambda2_u) * 1.6)));}
function draw():void{let k:f64=t / 0.6;
if(k < 1.0)band(0.0,0.5,132.0 * outCubic(k),0.16,Math.max(1.0,6.0 * (1.0 - k)),1.15 - k,[st.body,st.light,F[i32(3.0)],F[i32(6.0)]],false);
if(t < 0.04){dome(F,0.0,44.0,1.0);
p.glow(0.0,-30.0,68.0,WHITE,0.6);}else if(t < 0.11)dome(F,0.0,38.0 - (t - 0.04) * 120.0,1.0 - (t - 0.04) / 0.07);
{const $items0:Array<Bit>=rocks.list;for(let $index1:i32=0;$index1<$items0.length;$index1++){let b:Bit=$items0[$index1];{if(b.pts)trail(b.pts,t,FR,SM,0.45,0.6 + b.s * 0.3,b.heat);
rock(b,st,FR);}}}
drawPs(ps,false,FR);
if(t < 0.24)flare(0.0,-14.0,70.0 * pow(1.0 - t / 0.24,1.4),1.0 - t / 0.24,F);
if(t < 0.5){let u:f64=t / 0.5,r:f64=34.0 + 80.0 * outCubic(u);
ringAlpha(0.0,0.0,r,Math.max(1.0,3.0 * (1.0 - u) + 0.5),(u < 0.3?F[i32(6.0)]:(u < 0.6?F[i32(5.0)]:F[i32(3.0)])),($drawLambda2_u=u,$drawLambda2));
glowDome(0.0,0.0,r,6.0,F[i32(4.0)],0.35 * (1.0 - u));}
{const $items3:Array<Flash>=flashes;for(let $index4:i32=0;$index4<$items3.length;$index4++){let f:Flash=$items3[$index4];{let k2:f64=f.life / f.max,r:f64=f.r * (0.8 + 0.2 * k2);
p.circle(f.x,f.y,r + 1.2,F[i32(2.0)]);
p.circle(f.x,f.y,r,(k2 > 0.45?F[i32(6.0)]:F[i32(5.0)]));
p.circle(f.x,f.y,r * 0.6,(k2 > 0.45?WHITE:F[i32(6.0)]));}}}
{const $items5:Array<Shock>=rings;for(let $index6:i32=0;$index6<$items5.length;$index6++){let r:Shock=$items5[$index6];{let k2:f64=r.life / r.max,e:f64=1.0 - pow(k2,3.0);
ring(r.x,r.y,r.r0 + (r.r1 - r.r0) * e,Math.max(1.0,r.thick * k2 + 0.4),r.c,Math.min(1.0,k2 * 1.6));}}}
let hot:f64=plume.hot(),flash:f64=Math.max(0.0,1.0 - t / 0.9);
pool(0.0,1.0,150.0,22.0,F[i32(3.0)],0.24 * hot + 0.5 * flash * flash);
lights.draw();}
