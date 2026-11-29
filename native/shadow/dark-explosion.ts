// Pinned void charge, release, sphere, collapse and debris simulation. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,round,noise,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {Puffs,Puff,PuffLight,SOOT,FLAME,pick,attract,sparkle,ringFast,ringLight,halo,unlight,BlackStar,shard,inQuad,outBack} from './lib';
import {band} from '../advanced/lights';
import {Particles,Particle,SPARK as PS_SPARK,MOTE as PS_MOTE,EMBER as PS_EMBER,STREAK as PS_STREAK,DUST as PS_DUST} from '../advanced/sim';
import {Bits,Bit,SHARD as BIT_SHARD} from '../advanced/bits';
import {FxLight,BurstRing} from '../advanced/records';
import {Simulation,advance} from '../fire/timeline';
const Y:f64=-54,RS:f64=16,REL:f64=.52,BURN:f64=1.62,POP:f64=1.84,SMOKE:u32=0xff68545d;
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),embers:Particles=new Particles(R,[]),puffs:Puffs=new Puffs(R,[],[],0,[]),bits:Bits=new Bits(),lights:Array<FxLight>=[],rings:Array<BurstRing>=[],t:f64=0,released:bool=false,collapsing:bool=false,popped:bool=false,acc:f64=0,dustAcc:f64=0,flick:f64=1;
function floor(x:f64):f64{return 0;}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));ps=new Particles(R,[WHITE,C[7],C[6],C[5]]);ps.ground=floor;embers=new Particles(R,[C[7],C[6],C[5],C[4]]);embers.ground=floor;puffs=new Puffs(R,[WHITE,C[7],C[6],C[5],C[5],C[4],C[4],C[3],C[2]],[mix(mix(C[3],C[1],.3),SMOKE,.45),mix(C[1],SMOKE,.3)],mix(mix(C[4],C[2],.5),SMOKE,.4),[C[6],C[5],C[4]],true);bits=new Bits();bits.ground=floor;lights=[];rings=[];t=0;released=false;collapsing=false;popped=false;acc=0;dustAcc=0;flick=1;}
function coreR(tt:f64):f64{return tt<REL-.07?1.5+5*inQuad(tt/REL):1;}
function sphereR(tt:f64):f64{if(tt<REL)return 0;if(tt<BURN)return RS*outBack(clamp((tt-REL)/.14),2.4)*(1+.06*smooth(REL+.3,BURN,tt)+.02*sin(tt*11));if(tt<POP)return RS*1.08*(1-inQuad((tt-BURN)/(POP-BURN)));return 0;}
function starL(tt:f64):f64{return tt<REL||tt>REL+.26?0:60*(1-inQuad(clamp((tt-REL-.05)/.21)));}
function starRot(tt:f64):f64{return .32+(tt-REL)*2.2;}
function burning(tt:f64):f64{return tt<REL?clamp(tt/REL)*.7:tt<BURN?1:tt<POP?1.2:Math.max(0,1-(tt-POP)/.35);}
function light(x:f64,y:f64,r:f64,c:u32,k:f64,life:f64):void{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.c=c;q.k=k;q.life=life;q.max=life;lights.push(q);}
function rim(a:f64,r:f64):Array<f64>{return [cos(a)*r,Y+sin(a)*r];}
let SR:f64=0,HEAT:f64=0,E:f64=0;
function spherePixel(x:f64,y:f64,out:Paint):u32{const dx=x,dy=y-Y,d=Math.sqrt(dx*dx+dy*dy);if(d>E)return 0;if(d<SR-.5){const e=SR-d,ang=atan2(dy,dx);if(e<1.4&&cos(ang-.8)>.55)return C[2];if(SR>8&&pow(dx+SR*.45,2)+pow(dy+SR*.45,2)<1.6)return C[3];return C[0];}const e=d-(SR-.5);if(e<1){out.c=sin(atan2(dy,dx)*7+t*9)>-.6?WHITE:C[7];out.k=.4;return 0;}const ang=atan2(dy+e*.6,dx),top=Math.max(0,-sin(ang)),a1=ang-t*.9,a2=ang+t*1.7,i1=round(a1*9/TAU),i2=round(a2*15/TAU),T1=pow(.5+.5*cos(a1*9),3)*(.55+.45*noise(t*7+i1*3.7,1)),T2=pow(.5+.5*cos(a2*15),4)*(.5+.5*noise(t*11+i2*5.1,2)),h=HEAT*(.3+.95*top)*(1.5+12*Math.max(0,T1)+6*Math.max(0,T2));if(e>h+1)return 0;const u=(e-1)/h;out.c=u<.18?WHITE:u<.4?C[7]:u<.62?C[6]:u<.84?C[5]:C[4];out.a=u<.8?1:(1-u)*5;if(u<.6&&((i32(Math.floor(x)+Math.floor(y)))&1)==0)out.k=.25*(1-u);return 0;}
function sphere(r:f64,heat:f64):void{if(r<.6)return;SR=r;HEAT=heat;E=r+12*heat+2;p.shade(-E,Y-E,E,Y+E,spherePixel);}
function floorRing(r:BurstRing,back:bool):void{if(r.delay>0||!r.hot||r.th<3)return;const q=r.life/r.max,rr=r.r0+(r.r1-r.r0)*(1-q*q*q);if(rr<=-Y)return;const rf=Math.sqrt(rr*rr-Y*Y);band(0,.5,rf,.16,Math.max(1,3*q),Math.min(1,q*1.5),[C[3],C[4],C[5],C[6]],back);if(!back){p.glow(-rf,-2,16,C[5],.4*q);p.glow(rf,-2,16,C[5],.4*q);}}
let ringHot:bool=false,ringRR:f64=0,ringQ:f64=0,CUT:f64=0,BODY:f64=0;
function ringC(v:f64,g:f64):u32{return ringHot?(v>.6?WHITE:v>.3?C[6]:C[5]):v>.5?C[5]:C[4];}
function ringA(v:f64,g:f64):f64{return Y+sin(g)*ringRR>.5?0:Math.min(1,ringQ*1.6);}
function above(x:f64,y:f64):bool{return y<.5;}
function skip(x:f64,y:f64):bool{return x*x+pow(y-Y,2)<CUT*CUT;}
function dark(x:f64,y:f64):bool{return x*x+pow(y-Y,2)<pow(BODY-.5,2);}
function pushParticles():void{for(let i=0;i<embers.list.length;i++){const q=embers.list[i],dx=q.x,dy=q.y-Y,d=hypot(dx,dy)||1,f=90*Math.max(0,1-d/70);q.vx+=dx/d*f;q.vy+=dy/d*f-f*.3;}for(let i=0;i<puffs.list.length;i++){const q=puffs.list[i],dx=q.x,dy=q.y-Y,d=hypot(dx,dy)||1,f=90*Math.max(0,1-d/70);q.vx+=dx/d*f;q.vy+=dy/d*f-f*.3;}}
function ageRecords(dt:f64):void{for(let i=lights.length-1;i>=0;i--){const q=lights[i];if((q.life-=dt)<=0)lights.splice(i,1);}for(let i=rings.length-1;i>=0;i--){const q=rings[i];if(q.delay>0)q.delay-=dt;else if((q.life-=dt)<=0)rings.splice(i,1);}}
function draw():void{const k=burning(t);for(let i=0;i<rings.length;i++)floorRing(rings[i],true);puffs.draw(SOOT,new PuffLight(0,Y,k*flick,84));ps.draw(1);if(k>0)p.glow(0,-3,74,C[4],.24*Math.min(1,k)*flick);const sr=sphereR(t),L=starL(t);for(let i=0;i<rings.length;i++)floorRing(rings[i],false);let cr:f64=0;if(t<REL){const q=t/REL,ring=3+74*(1-inQuad(q)),beat=1+.3*exp(-pow(t-REL*.5,2)/.0015)+.4*exp(-pow(t-REL*.8,2)/.0015);cr=coreR(t)*beat;ringFast(0,Y,ring,1,q>.7?C[6]:C[5],.2+.7*q);if(t>REL-.07)p.circle(0,Y,1.6,WHITE);else sphere(cr,.3+.3*q);halo(0,Y,cr,cr+14+30*q,C[5],(.45+.7*q)*beat);p.glow(0,Y,60+30*q,C[4],.12+.3*q);}const fu=(t-REL)/.12;if(fu>=0&&fu<1){const r=36*(1-.3*fu);p.circle(0,Y,r+1.5,C[5],1.2-fu);p.circle(0,Y,r,fu<.35?WHITE:C[6],1.1-fu);if(fu<.6)p.circle(0,Y,r*.62,WHITE);}for(let i=0;i<rings.length;i++){const r=rings[i];if(r.delay>0)continue;const q=r.life/r.max,rr=r.r0+(r.r1-r.r0)*(1-q*q*q),th=Math.max(1,r.th*q+.4);ringHot=r.hot;ringRR=rr;ringQ=q;ringFast(0,Y,rr,th,0,1,ringC,ringA);if(r.hot)ringLight(0,Y,rr,4,C[5],.4*q,above);}sphere(sr,t<BURN?1:1+.5*clamp((t-BURN)/(POP-BURN)));let star:BlackStar|null=L>0?new BlackStar(Y,L,starRot(t),.5,.4):null;if(star){const age=t-REL,fr=age<.12?36*(1-.3*(age/.12))+1.5:0;CUT=Math.max(fr,sr);star.draw(C[0],age<.1?C[5]:C[4],skip);}puffs.draw(FLAME);for(let i=0;i<bits.list.length;i++)shard(bits.list[i],C,0,Y,Math.min(1,k)*.9);ps.draw(0);embers.draw(0);const pu=(t-POP)/.2;if(pu>=0&&pu<1)sparkle(0,Y,12*(1-pu),C[6],C[5],.7*(1-pu));for(let i=0;i<lights.length;i++){const l=lights[i],q=l.life/l.max;p.glow(l.x,l.y,l.r*(.55+.45*q),l.c,l.k*q*q);}if(sr>1){halo(0,Y,sr-.5,sr+16,C[6],.5*flick*Math.min(1,k));p.glow(0,Y,sr+54,C[4],.5*flick*Math.min(1,k));}BODY=Math.max(sr,cr);const B0=BODY+1;if(B0>2)unlight(-B0,Y-B0,B0,Y+B0,dark);if(star)star.unlight();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}
function $releaseObject0(r0:f64,r1:f64,life:f64,max:f64,th:f64,hot:bool,delay:f64):BurstRing{const q=new BurstRing();q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.th=th;q.hot=hot;q.delay=delay;return q;}
function $releaseObject1(r0:f64,r1:f64,life:f64,max:f64,th:f64,hot:bool,delay:f64):BurstRing{const q=new BurstRing();q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.th=th;q.hot=hot;q.delay=delay;return q;}
function $releaseObject2(r0:f64,r1:f64,life:f64,max:f64,th:f64,hot:bool,delay:f64):BurstRing{const q=new BurstRing();q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.th=th;q.hot=hot;q.delay=delay;return q;}
function $releaseObject4(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;return q;}
function release():void{light(0.0,Y,100.0,C[i32(4.0)],1.25,0.85);
light(0.0,Y,86.0,mix(C[i32(6.0)],WHITE,0.5),1.3,0.22);
rings.push($releaseObject0(RS,104.0,0.46,0.46,3.6,true,0.0));
rings.push($releaseObject1(RS * 0.8,62.0,0.3,0.3,1.6,true,0.02));
rings.push($releaseObject2(RS,124.0,0.62,0.62,1.2,false,0.07));
for(let i:f64=0.0;i < 34.0;i++){let big:bool=i < 20.0,a:f64=R.range(0.0,TAU),$v3:Array<f64>=rim(a,RS * 0.7),x:f64=$v3[0],y:f64=$v3[1],sp:f64=(big?R.range(80.0,170.0):R.range(130.0,220.0));
bits.add($releaseObject4(i32(BIT_SHARD),x,y,cos(a) * sp,sin(a) * sp - R.range(40.0,110.0),0.75,(big?1.3:1.7),0.35,R.range(1.6,2.6),R.range(0.0,TAU),R.range(-16.0,16.0),(big?R.range(6.0,11.0):R.range(3.0,4.5))));}
for(let i:f64=0.0;i < 84.0;i++){let a:f64=R.range(0.0,TAU),$v5:Array<f64>=rim(a,RS * 0.8),x:f64=$v5[0],y:f64=$v5[1],sp:f64=R.range(120.0,235.0);
ps.spawn(i32(PS_SPARK),x,y,cos(a) * sp,sin(a) * sp - 50.0,R.range(0.2,0.7));}
for(let i:f64=0.0;i < 28.0;i++){let a:f64=R.range(0.0,TAU),$v6:Array<f64>=rim(a,RS * 0.9),x:f64=$v6[0],y:f64=$v6[1],sp:f64=R.range(30.0,130.0);
embers.spawn(i32(PS_EMBER),x,y,cos(a) * sp,sin(a) * sp - 40.0,R.range(1.3,2.5));}
for(let i:f64=0.0;i < 24.0;i++){let a:f64=R.range(0.0,TAU),$v7:Array<f64>=rim(a,RS * 0.9),x:f64=$v7[0],y:f64=$v7[1],sp:f64=R.range(15.0,70.0);
puffs.spawn(i32(SOOT),x,y,cos(a) * sp,sin(a) * sp * 0.8 - 14.0,R.range(2.0,2.8),R.range(7.0,12.0),R.range(0.02,0.3));}
for(let i:f64=0.0;i < 12.0;i++){let s:f64=(i % 2.0?1.0:-1.0);
puffs.spawn(i32(SOOT),s * R.range(10.0,40.0),-R.range(2.0,5.0),s * R.range(50.0,120.0),-R.range(0.0,10.0),R.range(1.6,2.4),R.range(5.0,9.0),R.range(0.08,0.2));}
for(let i:f64=0.0;i < 10.0;i++){let a:f64=-Math.PI / 2.0 + R.range(-1.6,1.6),$v8:Array<f64>=rim(a,RS),x:f64=$v8[0],y:f64=$v8[1],sp:f64=R.range(30.0,80.0);
puffs.spawn(i32(FLAME),x,y,cos(a) * sp,sin(a) * sp - 30.0,R.range(0.3,0.6),R.range(2.0,3.6),0.0,R.chance(0.5));}
ps.list.length = 0;
puffs.list = puffs.list.filter((q:Puff)=>q.delay > 0.0);}
function $popObject0(r0:f64,r1:f64,life:f64,max:f64,th:f64,hot:bool,delay:f64):BurstRing{const q=new BurstRing();q.r0=r0;q.r1=r1;q.life=life;q.max=max;q.th=th;q.hot=hot;q.delay=delay;return q;}
function pop():void{light(0.0,Y,56.0,WHITE,0.9,0.18);
light(0.0,Y,120.0,C[i32(5.0)],0.8,0.5);
rings.push($popObject0(2.0,40.0,0.28,0.28,2.0,true,0.0));
for(let i:f64=0.0;i < 26.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(120.0,250.0);
ps.spawn(i32(PS_SPARK),0.0,Y,cos(a) * sp,sin(a) * sp - 40.0,R.range(0.2,0.6));}
for(let i:f64=0.0;i < 14.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(20.0,90.0);
embers.spawn(i32(PS_EMBER),0.0,Y,cos(a) * sp,sin(a) * sp - 30.0,R.range(0.9,1.6));}
for(let i:f64=0.0;i < 10.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(20.0,70.0);
puffs.spawn(i32(SOOT),cos(a) * 3.0,Y + sin(a) * 3.0,cos(a) * sp,sin(a) * sp - 15.0,R.range(1.1,1.7),R.range(3.0,6.0),R.range(0.0,0.08));}
pushParticles();
for(let i:f64=0.0;i < 12.0;i++)puffs.spawn(i32(SOOT),R.range(-6.0,6.0),Y + R.range(-4.0,6.0),R.range(-10.0,10.0),-R.range(20.0,55.0),R.range(1.3,1.8),R.range(7.0,12.0),R.range(0.02,0.2));}

function update(dt:f64):void{t += dt;
flick = 0.88 + 0.12 * sin(t * 37.0) * sin(t * 23.0);
if(t < REL - 0.06){let k:f64=t / REL;
for(acc += dt * (90.0 + 150.0 * k);acc > 1.0;acc--){let a:f64=R.range(0.0,TAU),D:f64=R.range(36.0,84.0),x:f64=cos(a) * D,y:f64=Math.min(-3.0,Y + sin(a) * D),vt:f64=R.range(50.0,110.0),vi:f64=R.range(10.0,40.0);
ps.spawn(i32(PS_MOTE),x,y,-sin(a) * vt - cos(a) * vi,cos(a) * vt - sin(a) * vi,0.9,u32(pick(R,[WHITE,C[i32(6.0)],C[i32(6.0)],C[i32(5.0)]])),R.range(0.7,1.2));}
if(R.chance(0.75)){let a:f64=R.range(0.0,TAU),D:f64=R.range(28.0,70.0),T:f64=R.range(0.18,0.28),v:f64=(D * 3.0) / (exp(3.0 * T) - 1.0);
ps.spawn(i32(PS_STREAK),cos(a) * D,Y + sin(a) * D,-cos(a) * v,-sin(a) * v,T,u32((R.chance(0.5)?C[i32(7.0)]:C[i32(6.0)])));}
if(t < REL - 0.2 && R.chance(0.16)){let a:f64=R.range(0.0,TAU),D:f64=R.range(34.0,60.0);
puffs.spawn(i32(SOOT),cos(a) * D,Y + sin(a) * D,-sin(a) * 40.0,cos(a) * 40.0,R.range(0.6,0.9),R.range(3.0,6.0));}
attract(ps.list,0.0,Y,2200000.0 * (0.3 + k),110.0,0.55,2.5,dt,(q:Particle)=>((q.k == PS_MOTE?1.0:0.0)),420.0);
attract(puffs.list,0.0,Y,1200000.0 * (0.3 + k),90.0,0.7,4.0,dt,null,160.0);}
if(t >= REL && !released){released = true;
release();}
if(released && t < BURN){let sr:f64=sphereR(t);
for(acc += dt * 34.0;acc > 1.0;acc--){let a:f64=-Math.PI / 2.0 + R.gauss() * 1.1,$v0:Array<f64>=rim(a,sr + 1.0),x:f64=$v0[0],y:f64=$v0[1],sp:f64=R.range(10.0,35.0);
puffs.spawn(i32(FLAME),x,y,cos(a) * sp,sin(a) * sp - R.range(10.0,30.0),R.range(0.25,0.45),R.range(1.2,2.2),0.0,R.chance(0.2));}
if(R.chance(dt * 10.0)){let a:f64=-Math.PI / 2.0 + R.range(-1.4,1.4),$v1:Array<f64>=rim(a,sr * 0.9),x:f64=$v1[0],y:f64=$v1[1];
puffs.spawn(i32(SOOT),x,y,cos(a) * 20.0,-R.range(15.0,35.0),R.range(1.2,1.7),R.range(5.0,9.0));}
if(R.chance(dt * 8.0)){let a:f64=R.range(0.0,TAU),$v2:Array<f64>=rim(a,sr),x:f64=$v2[0],y:f64=$v2[1],sp:f64=R.range(110.0,200.0);
ps.spawn(i32(PS_SPARK),x,y,cos(a) * sp,sin(a) * sp - 40.0,R.range(0.2,0.5));}
if(R.chance(dt * 7.0)){let a:f64=-Math.PI / 2.0 + R.range(-1.2,1.2),$v3:Array<f64>=rim(a,sr),x:f64=$v3[0],y:f64=$v3[1];
embers.spawn(i32(PS_EMBER),x,y,cos(a) * 30.0,-R.range(20.0,50.0),R.range(0.9,1.6));}}
if(t >= BURN && !collapsing){collapsing = true;
for(let i:f64=0.0;i < 14.0;i++){let a:f64=R.range(0.0,TAU),D:f64=R.range(26.0,48.0),T:f64=R.range(0.14,0.2),v:f64=(D * 3.0) / (exp(3.0 * T) - 1.0);
ps.spawn(i32(PS_STREAK),cos(a) * D,Y + sin(a) * D,-cos(a) * v,-sin(a) * v,T,u32((R.chance(0.5)?WHITE:C[i32(6.0)])));}}
if(collapsing && !popped){attract(puffs.list,0.0,Y,1400000.0,64.0,0.6,3.0,dt,(q:Puff)=>((q.k == FLAME?1.0:0.35)),200.0);}
if(t >= POP && !popped){popped = true;
pop();}
{const $items4:Array<BurstRing>=rings;for(let $index5:i32=0;$index5<$items4.length;$index5++){let r:BurstRing=$items4[$index5];{if(r.delay > 0.0 || !r.hot || r.th < 3.0)continue;
let rr:f64=r.r0 + (r.r1 - r.r0) * (1.0 - pow(r.life / r.max,3.0)),rf:f64=(rr > -Y?Math.sqrt(rr * rr - Y * Y):0.0);
if(rf > 0.0)for(dustAcc += dt * 60.0;dustAcc > 1.0;dustAcc--){let s:f64=R.sign();
ps.spawn(i32(PS_DUST),s * rf + R.range(-2.0,2.0),-R.range(1.0,3.0),s * R.range(20.0,50.0),-R.range(4.0,14.0),R.range(0.4,0.8),u32(mix(C[i32(2.0)],C[i32(3.0)],R.next())),R.range(1.5,3.0));}}}}
ageRecords(dt);
bits.update(dt);
{const $items6:Array<Bit>=bits.list;for(let $index7:i32=0;$index7<$items6.length;$index7++){let b:Bit=$items6[$index7];{if(b.rest && !b.flat){b.flat = true;
b.a = round(b.a / Math.PI) * Math.PI + R.range(-0.2,0.2);
b.y = -1.0;}
if(b.life < 0.45 && !b.wisp){b.wisp = true;
puffs.spawn(i32(SOOT),b.x,b.y - 1.0,R.range(-4.0,4.0),-R.range(8.0,16.0),R.range(0.6,0.9),R.range(1.4,2.4));}}}}
puffs.update(dt);
ps.update(dt);
embers.update(dt);}
