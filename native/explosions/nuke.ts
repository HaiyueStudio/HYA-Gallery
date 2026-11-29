// Runtime rolling cap, boiling stem, condensation skirt and ground surge. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,mix,ri} from './core';
import {Particles,FIRE as PS_FIRE,SMOKE as PS_SMOKE,SPARK as PS_SPARK,EMBER as PS_EMBER,GRIT as PS_GRIT,VAPOUR as PS_VAPOUR,SMOKES as PF_SMOKES,BIG as PF_BIG} from '../advanced/sim';
import {Lights,band} from '../advanced/lights';
import {pick,outCubic} from '../advanced/lib';
import {ringAlpha} from '../advanced/shapes';
import {fireRamp,drawPs,draft,Draft,cull,fadeEdges,pool,haze,glowDome} from './lib';
import {Plume,PlumeOptions,PlumeShape,Column,ColumnOptions} from './plume';
import {Simulation,advance} from '../fire/timeline';
const FLASH:f64=.05,LIFT:f64=.07,SKIRT:Array<f64>=[.55,1.75],W:f64=400,H:f64=320,OX:f64=200,OY:f64=284,X0:f64=-197,X1:f64=197,Y0:f64=-281,Y1:f64=33;
const CAP:Array<u32>=[0xff8c91a0,0xff6e6f7c,0xff58545f,0xff3f3740,0xff271f27];
class Veil{a:f64=0;s:f64=0;w:f64=0;e:f64=0;dx:f64=0;dy:f64=0;}
class Skirt{ph:f64=0;v:f64=0;s:f64=0;w:f64=0;e:f64=0;dx:f64=0;dy:f64=0;}
let F:Array<u32>=[],FR:Array<u32>=[],DUST:Array<u32>=[],dust:u32=0,R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),plume:Plume=new Plume(R),column:Column=new Column(R),veil:Array<Veil>=[],skirt:Array<Skirt>=[],t:f64=0,boomed:bool=false;
function floor(x:f64):f64{return 0;}
function lerp(a:f64,b:f64,t:f64):f64{return a+(b-a)*t;}
function top():f64{const S=plume.shape();return S.y+S.tube*.3;}
function fray(x:f64,y:f64,r:f64,ux:f64,uy:f64):void{ps.spawn(PS_SMOKE,x,y,ux*R.range(10,26),uy*R.range(4,12)-R.range(2,8),R.range(1,1.7),CAP[ri(R,0,1)],r*R.range(.3,.45));}
function init():void{F=palette(16,8);FR=fireRamp(F);R=new Rng(u32(P[1]));dust=u32(P[24]);DUST=[mix(dust,WHITE,.22),dust,mix(dust,0xff40303a,.35),mix(dust,0xff30232a,.6),mix(dust,0xff20171c,.8)];ps=new Particles(R,[F[6],F[5],F[3],F[2]]);ps.ground=floor;lights=new Lights();setupCloud();plume.onFray=fray;veil=[];for(let i=0;i<72;i++){const q=new Veil();q.a=-Math.PI*((i+R.range(.2,.8))/72);q.s=R.range(6,10);q.w=R.range(.97,1.06);q.e=R.range(.6,1.3);q.dx=R.range(-1,1);q.dy=R.range(-1,.2);veil.push(q);}skirt=[];for(let i=0;i<110;i++){const q=new Skirt();q.ph=R.range(0,TAU);q.v=R.range(0,1);q.s=R.range(5,9);q.w=R.range(.9,1.06);q.e=R.range(.6,1.3);q.dx=R.range(-1,1);q.dy=R.range(-1,.4);skirt.push(q);}t=0;boomed=false;}
let EH:f64=0,GH:f64=0,SR:f64=0,SU:f64=0,SCY:f64=0;
function hollowC(d:f64):u32{return d<.55*EH?mix(CAP[4],FR[d<.3*EH?5:6],.75*EH):CAP[4];}
function hollowA(d:f64):f64{return (d<.6?.8:d<.85?.5:.22)*(1-GH);}
function underHaze(E:f64,gone:f64,hy:f64,rx:f64,ry:f64):void{EH=E;GH=gone;haze(0,hy,rx,ry,0,1,hollowC,hollowA);}
function shockA(v:f64,a:f64):f64{return SCY+sin(a)*SR>0||abs(cos(a)*SR)>OX-3||SCY+sin(a)*SR<3-OY?0:1.1-SU;}
function shockRing(r:f64,u:f64,cy:f64):void{SR=r;SU=u;SCY=cy;ringAlpha(0,cy,r,Math.max(1,2.5*(1-u)),u<.3?WHITE:F[6],shockA);}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);drawBack();draw();}
function $setupCloudObject0(x:f64,y:f64,rise:f64,tau:f64,drift:f64,tube:Array<f64>,ring:Array<f64>,grow:f64,n:f64,size:Array<f64>,swell:f64,spin:f64,spinTau:f64,heat:f64,cool:f64,under:f64,tilt:f64,squash:f64,fade:Array<f64>,spread:f64,style:f64,inner:bool,hollow:bool,fray:Array<f64>):PlumeOptions{const q=new PlumeOptions();q.x=x;q.y=y;q.rise=rise;q.tau=tau;q.drift=drift;q.tube=tube;q.ring=ring;q.grow=grow;q.n=n;q.size=size;q.swell=swell;q.spin=spin;q.spinTau=spinTau;q.heat=heat;q.cool=cool;q.under=under;q.tilt=tilt;q.squash=squash;q.fade=fade;q.spread=spread;q.style=style;q.inner=inner;q.hollow=hollow;q.fray=fray;return q;}
function $setupCloudObject1(w:f64,foot:f64,speed:f64,size:Array<f64>,n:f64,sway:f64,style:f64):ColumnOptions{const q=new ColumnOptions();q.w=w;q.foot=foot;q.speed=speed;q.size=size;q.n=n;q.sway=sway;q.style=style;return q;}
function setupCloud():void{plume = new Plume(R,$setupCloudObject0(0.0,-26.0,152.0,1.7,3.0,[14.0,26.0],[4.0,46.0],1.6,50.0,[9.5,14.5],0.45,2.4,2.4,1.25,0.42,0.6,0.16,0.48,[6.0,8.3],26.0,1.0,true,true,[4.0,1.6,6.4]));
column = new Column(R,$setupCloudObject1(3.5,22.0,125.0,[5.5,7.0],84.0,1.4,1.0));}

function boom():void{lights.add(0.0,-60.0,150.0,F[i32(4.0)],0.7,1.6);
for(let i:f64=0.0;i < 26.0;i++){let a:f64=R.range(-Math.PI,0.0),d:f64=R.range(4.0,22.0),sp:f64=R.range(40.0,160.0);
ps.spawn(i32(PS_FIRE),cos(a) * d,-26.0 + sin(a) * d,cos(a) * sp,sin(a) * sp * 0.7 - 30.0,R.range(0.6,1.1),u32(0.0),R.range(7.0,12.0),0.0,i32((R.chance(0.5)?(i32(PF_SMOKES)|i32(PF_BIG)):0.0)));}
for(let i:f64=0.0;i < 90.0;i++){let a:f64=R.range(-Math.PI - 0.3,0.3),sp:f64=R.range(200.0,420.0);
ps.spawn(i32(PS_SPARK),cos(a) * 18.0,-26.0 + sin(a) * 18.0,cos(a) * sp,sin(a) * sp - 60.0,R.range(0.3,0.8));}
for(let i:f64=0.0;i < 50.0;i++){let a:f64=R.range(-Math.PI,0.0),sp:f64=R.range(30.0,140.0);
ps.spawn(i32(PS_EMBER),cos(a) * 20.0,-26.0 + sin(a) * 20.0,cos(a) * sp,sin(a) * sp - 60.0,R.range(1.6,3.4),u32(F[i32(3.0)]));}
for(let i:f64=0.0;i < 120.0;i++){let slow:bool=i >= 92.0,a:f64=R.range(0.0,TAU),c:f64=cos(a),s:f64=sin(a),sp:f64=(slow?R.range(110.0,200.0):R.range(240.0,440.0));
ps.spawn(i32(PS_SMOKE),c * 14.0,s * 14.0 * 0.16 - R.range(1.0,3.0),c * sp,s * sp * ((s > 0.0?0.06:0.14)) - R.range(0.0,(slow?6.0:3.0)),R.range(1.8,3.0),u32(dust),(slow?R.range(8.0,11.0):R.range(5.0,9.0)),R.range(0.05,0.2));}
for(let i:f64=0.0;i < 40.0;i++){let u:f64=R.range(-1.0,1.0),a:f64=-Math.PI / 2.0 + u * 0.7,sp:f64=R.range(150.0,380.0) * (1.0 - 0.4 * Math.abs(u));
ps.spawn(i32(PS_GRIT),u * 12.0,-1.0,cos(a) * sp,sin(a) * sp,R.range(1.2,2.0),u32(pick(R,DUST.slice(i32(0.0),i32(3.0)))),(R.chance(0.4)?2.0:1.0));}}
function $updateObject0(x:f64,top:f64,w:f64,up:f64,pull:f64,low:f64,reach:f64,k:f64):Draft{const q=new Draft();q.x=x;q.top=top;q.w=w;q.up=up;q.pull=pull;q.low=low;q.reach=reach;q.k=k;return q;}
function update(dt:f64):void{t += dt;
if(!boomed && t >= LIFT)(boomed = true) , boom();
if(t >= LIFT)plume.update(dt);
let S:PlumeShape=plume.shape(),hot:f64=plume.hot();
column.update(dt,top(),(t > 0.35 && t < 4.9?1.0:0.0));
if(t > 0.9 && t < 4.6 && R.chance(9.0 * dt)){let s:f64=R.sign();
ps.spawn(i32(PS_VAPOUR),s * R.range(50.0,160.0),-R.range(2.0,6.0),-s * R.range(20.0,45.0),-R.range(0.0,6.0),R.range(1.2,1.8),u32(DUST[i32(1.0)]),R.range(5.0,8.0));}
if(t > 0.3 && t < 3.4 && R.chance(14.0 * hot * dt)){let a:f64=R.range(0.0,TAU);
ps.spawn(i32(PS_EMBER),S.x + cos(a) * (S.ring + S.tube),S.y + sin(a) * S.tube * 0.5,cos(a) * R.range(30.0,80.0),-R.range(10.0,50.0),R.range(1.4,2.6),u32(F[i32(3.0)]));}
draft(ps,dt,$updateObject0(0.0,S.y + S.tube * 0.3,9.0,160.0,120.0,14.0,170.0,1.0 - smooth(4.4,5.4,t)));
ps.update(dt);
cull(ps,X0,Y0,X1,Y1);
fadeEdges(ps,X0,X1,34.0,Y1);
lights.update(dt);}

function drawBack():void{if(t < FLASH)return ;
let S:PlumeShape=plume.shape();
let k:f64=(t - LIFT) / 0.8;
if(k > 0.0 && k < 1.0)band(0.0,0.5,196.0 * outCubic(k),0.16,Math.max(1.0,5.0 * (1.0 - k)),1.15 - k,[DUST[i32(2.0)],DUST[i32(0.0)],F[i32(5.0)],F[i32(7.0)]],true);
drawPs(ps,true,FR);
skirtDraw(t,S,veil,skirt,true);
plume.draw(FR,CAP);
let E:f64=plume.ember(),gone:f64=smooth(plume.o.fade[i32(0.0)],plume.o.fade[i32(1.0)] - 0.6,t - LIFT);
if(gone < 1.0){let hy:f64=S.y + S.tube * 0.42,rx:f64=S.ring * 0.7 + 5.0,ry:f64=S.tube * 0.28 + 2.0;
underHaze(E,gone,hy,rx,ry);}
column.draw(top(),FR,DUST,clamp(1.0 - t / 1.8),E * 0.8);
skirtDraw(t,S,veil,skirt,false);
pool(0.0,1.0,140.0,16.0,F[i32(3.0)],0.3 * plume.hot());}

function draw():void{if(t < FLASH){wash(OX,OY,W,H,0.0,-40.0,WHITE,1.6);
return p.circle(0.0,-40.0,64.0,WHITE);}
let k:f64=(t - LIFT) / 0.8;
if(k > 0.0 && k < 1.0)band(0.0,0.5,196.0 * outCubic(k),0.16,Math.max(1.0,5.0 * (1.0 - k)),1.15 - k,[DUST[i32(2.0)],DUST[i32(0.0)],F[i32(5.0)],F[i32(7.0)]],false);
let f:f64=(t - FLASH) / 0.13;
if(f < 1.0){let r:f64=22.0 + 8.0 * f;
p.circle(0.0,-26.0,r + 1.5,F[i32(2.0)]);
p.circle(0.0,-26.0,r,(f < 0.5?F[i32(6.0)]:F[i32(5.0)]));
p.circle(0.0,-26.0,r * 0.62,(f < 0.5?WHITE:F[i32(6.0)]));}
drawPs(ps,false,FR);
let u:f64=(t - FLASH) / 0.7;
if(u < 1.0){let r:f64=30.0 + 250.0 * outCubic(u),cy:f64=-26.0;
;
shockRing(r,u,cy);
glowDome(0.0,cy,r,7.0,F[i32(5.0)],0.3 * (1.0 - u),[3.0 - OX,3.0 - OY,W - OX - 4.0,0.0]);}
let w:f64=exp(-(t - FLASH) / 0.13);
if(w > 0.02)wash(OX,OY,W,H,0.0,-40.0,WHITE,0.9 * w);
lights.draw();}
let $washLambda0_cx:f64=0;
let $washLambda0_rx:f64=0;
let $washLambda0_cy:f64=0;
let $washLambda0_up:f64=0;
let $washLambda0_down:f64=0;
let $washLambda0_c:u32=0;
let $washLambda0_k:f64=0;
function $washLambda0(x:f64,y:f64,out:Paint):u32{let d:f64=hypot((x - $washLambda0_cx) / $washLambda0_rx,(y - $washLambda0_cy) / ((y < $washLambda0_cy?$washLambda0_up:$washLambda0_down)));
out.l = $washLambda0_c;
out.k = $washLambda0_k * (1.0 - smooth(0.0,1.0,d));return 0;}
function wash(OX:f64,OY:f64,W:f64,H:f64,cx:f64,cy:f64,c:u32,k:f64):void{let rx:f64=Math.min(OX + cx,W - OX - cx) - 4.0,up:f64=OY + cy - 4.0,down:f64=H - OY - cy - 4.0;
p.shade(-OX,-OY,W - OX - 1.0,H - OY - 1.0,($washLambda0_cx=cx,$washLambda0_rx=rx,$washLambda0_cy=cy,$washLambda0_up=up,$washLambda0_down=down,$washLambda0_c=c,$washLambda0_k=k,$washLambda0));}

function skirtDraw(t:f64,S:PlumeShape,veil:Array<Veil>,skirt:Array<Skirt>,back:bool):void{let u:f64=(t - SKIRT[i32(0.0)]) / (SKIRT[i32(1.0)] - SKIRT[i32(0.0)]);
if(u <= 0.0 || u >= 1.0)return ;
let a:f64=Math.min(1.0,u / 0.06) * pow(1.0 - u,1.5) * 0.6,capR:f64=(S.ring + S.tube) * 1.1,y0:f64=S.y + S.tube * 0.3,y1:f64=S.y * 0.55;
if(!back){{const $items0:Array<Veil>=veil;for(let $index1:i32=0;$index1<$items0.length;$index1++){let q:Veil=$items0[$index1];{let ev:f64=u * u * q.e,R:f64=capR * q.w * (1.0 + ev * 0.2);
p.disc(cos(q.a) * R + q.dx * ev * 10.0,S.y + sin(q.a) * (S.tube * 1.15 + 6.0) * q.w + q.dy * ev * 8.0,q.s * (1.0 - 0.5 * u),WHITE,a * 0.38);}}}}
{const $items2:Array<Skirt>=skirt;for(let $index3:i32=0;$index3<$items2.length;$index3++){let q:Skirt=$items2[$index3];{let z:f64=sin(q.ph);
if(z < 0.0 != back)continue;
let R:f64=lerp(capR * 0.82,13.0,pow(q.v,0.6)) * q.w,ev:f64=u * u * q.e;
let x:f64=cos(q.ph) * R * (1.0 + ev * 0.25) + q.dx * ev * 10.0,y:f64=lerp(y0,y1,q.v) + z * R * 0.18 + q.dy * ev * 8.0;
p.disc(x,y,q.s * (1.0 - 0.55 * u),WHITE,a * ((back?0.3:0.55)) * (1.0 - q.v * 0.3));}}}
if(u < 0.7){let R:f64=13.0 * 1.25,k:f64=1.0 - u / 0.7;
for(let i:f64=0.0;i < 64.0;i++){let g:f64=(i / 64.0) * TAU,z:f64=sin(g);
if(z < 0.0 != back)continue;
p.dot(cos(g) * R * (1.0 + u * 0.6),y1 + 2.0 + z * R * 0.22,WHITE,k * ((back?0.6:1.0)));}}}
