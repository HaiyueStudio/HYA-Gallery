// A runtime skull stamp, ordered fractures, burning eyes and silhouette flood. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,round,noise,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {Puffs,PuffLight,Puff,SOOT,FLAME,pick,attract,sparkle,ringFast,unlight,inQuad,outCubic} from './lib';
import {Actor,luma} from '../advanced/actor';
import {Particles,Particle,SPARK as PS_SPARK,MOTE as PS_MOTE,EMBER as PS_EMBER,VAPOUR as PS_VAPOUR,STAR as PS_STAR,GRIT as PS_GRIT} from '../advanced/sim';
import {Bits,Bit,CHUNK as BIT_CHUNK} from '../advanced/bits';
import {FxLight} from '../advanced/records';
import {Simulation,advance} from '../fire/timeline';
const SY:f64=-60,STAMP:f64=.55,CRACK:f64=1.72,BREAK:f64=1.98,SW:i32=17,SH:i32=18,EYES:Array<Array<f64>>=[[-3.5,1.5],[3.5,1.5]];
const SKULL:Array<string>=["......kkkkk......","....kkhhhhlkk....","...khhhhhhlllk...","..khhhhhllllllk..",".khhhhlllllllmmk.",".khhhllllllllmmk.","khhllllllllllmmdk","khlldddllldddmmdk","khleeeeelleeeeedk","kleeeeeelleeeeedk","kleeeeeemleeeeedk","kmleeeelmmleeedkk",".kmmlllmnnmlmddk.","..kmmlmnnnnmddk..","..kdmlllmmlmddk..","...kgtgtgtgtgk...","...kdgtgtgtgdk...","....kkkkkkkkk...."];
const CRACKS=new Float64Array(SW*SH);
let cracksReady:bool=false,C:Array<u32>=[],K:Array<u32>=[],R:Rng=new Rng(),A:Actor=new Actor(),head:f64=0,ps:Particles=new Particles(R,[]),puffs:Puffs=new Puffs(R,[],[],0,[]),dust:Puffs=new Puffs(R,[],[],0,[]),bits:Bits=new Bits(),lights:Array<FxLight>=[],t:f64=0,stamped:bool=false,broke:bool=false,acc:f64=0;
function floor(x:f64):f64{return 0;}
function inSkull(u:f64,v:f64):bool{return u>=0&&v>=0&&u<SW&&v<SH&&SKULL[i32(v)].charCodeAt(i32(u))!=46;}
function initCracks():void{if(cracksReady)return;cracksReady=true;CRACKS.fill(NaN);const paths:Array<Array<Array<f64>>>=[[[8,1],[7,3],[8,5],[6,6],[5,7]],[[9,1],[10,3],[10,4],[12,6],[12,7]],[[4,3],[3,5],[2,6]],[[13,4],[14,6]]];for(let j=0;j<paths.length;j++){const path=paths[j],len=path.length-1;for(let k=0;k<len;k++){const a=path[k],b=path[k+1],steps=Math.max(abs(b[0]-a[0]),abs(b[1]-a[1]));for(let s:f64=0;s<=steps;s++){const x=round(a[0]+((b[0]-a[0])*s)/steps),y=round(a[1]+((b[1]-a[1])*s)/steps),key=i32(y)*SW+i32(x);if(isNaN(CRACKS[key]))CRACKS[key]=(k+s/Math.max(1,steps))/len;}}}}
function light(x:f64,y:f64,r:f64,c:u32,k:f64,life:f64):void{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.c=c;q.k=k;q.life=life;q.max=life;lights.push(q);}
function init():void{initCracks();C=palette(16,8);K=palette(24,5);R=new Rng(u32(P[1]));A=new Actor();head=A.y;ps=new Particles(R,[WHITE,C[7],C[6],C[5]]);ps.ground=floor;ps.haze=C[4];puffs=new Puffs(R,[WHITE,C[7],C[6],C[5],C[4],C[3],C[2],C[1],C[0]],[mix(C[3],C[2],.5),mix(C[1],C[0],.3)],mix(C[4],C[2],.5),[C[6],C[5],C[4]],true);dust=new Puffs(R,[WHITE,WHITE,WHITE,WHITE,WHITE,WHITE,WHITE,WHITE,WHITE],[mix(K[2],K[1],.4),mix(K[1],K[0],.5)],K[3],[K[4],K[3],K[2]],true);bits=new Bits();bits.ground=floor;lights=[];t=0;stamped=false;broke=false;acc=0;}
let scaleS:f64=1,squash:f64=1,skullX:f64=0,skullY:f64=SY,whiteFrame:bool=false,crack:f64=0;
function skullPixel(x:f64,y:f64,o:Paint):u32{const u=Math.floor((x-skullX)/scaleS+SW/2.0),v=Math.floor((y-skullY)/(scaleS*squash)+SH/2.0);if(!inSkull(u,v))return 0;const ch=SKULL[i32(v)].charCodeAt(i32(u));if(whiteFrame)return ch==101||ch==110?C[5]:WHITE;const ck=CRACKS[i32(v)*SW+i32(u)];if(!isNaN(ck)&&ck<crack)return crack>.55&&(i32(u+v)%2)!=0?C[6]:K[0];return ch==107||ch==103?K[0]:ch==100?K[1]:ch==109?K[2]:ch==108||ch==116?K[3]:ch==104?K[4]:C[0];}
function eyeFire(x:f64,y:f64,k:f64,i:i32):void{if(k<=0)return;const js:StaticArray<f64>=[-.6,.7];for(let j=0;j<2;j++){const q=js[j],h=(1.5+3*(.5+.5*noise(t*8+q*3.1+i*7,4)))*k,sw=noise(t*4+q*2+i*3,8)*1.2;for(let d:f64=1;d<=h;d+=.5){const u=d/h;p.dot(x+q+sw*u*u,y-d,u<.3?C[7]:u<.6?C[6]:u<.85?C[5]:C[4],u<.75?1:(1-u)*4);}}p.px(x,y,WHITE);p.px(x-1,y,C[6]);p.glow(x,y,8,C[5],.5*k);}
function shockColor(v:f64,a:f64):u32{return v>.5?WHITE:C[6];}
function boneMask(x:f64,y:f64):bool{const u=Math.floor(x+SW/2.0),v=Math.floor(y-SY+SH/2.0);return inSkull(u,v)&&SKULL[i32(v)].charCodeAt(i32(u))!=101;}
function draw():void{puffs.draw(SOOT,new PuffLight(0,SY,stamped&&!broke?.8:.3,50));dust.draw(SOOT);ps.draw(1);const flood=smooth(STAMP+.04,STAMP+.42,t),ebb=1-smooth(BREAK+.15,BREAK+.75,t);if(flood>0&&ebb>0){const k=ebb,pulse=.85+.15*sin(t*9);for(let my=0;my<A.h;my++){const u=f64(my)/A.h;if(u>flood+.06)break;const edge=flood<1&&abs(u-flood)<.05,band=flood>=1&&abs(u-(((t-STAMP)*1.3)%1.4)+.2)<.06;for(let mx=0;mx<A.w;mx++){const c0=A.pixels[my*A.w+mx];if(!c0)continue;const l=luma(c0),cc=l>.72?C[6]:l>.5?C[5]:l>.33?C[4]:l>.18?C[3]:C[2];p.blend(A.x+mx,A.y+my,edge?C[7]:band?C[6]:cc,edge?.85:band?.7*k:.6*k*pulse);}}for(let my=-1;my<=A.h;my++)for(let mx=-1;mx<=A.w;mx++)if(!A.on(mx,my)&&(A.on(mx-1,my)||A.on(mx+1,my)||A.on(mx,my-1)||A.on(mx,my+1)))p.dot(A.x+mx,A.y+my,sin(my*.7-t*14+mx*.3)>.2?C[6]:C[4],f64(my)/A.h<=flood?k:0);p.glow(0,A.y+A.h*.45,30,C[4],.3*k*pulse);}if(t<STAMP){const q=t/STAMP;p.glow(0,SY,14+16*q,C[5],.2+.5*q);if(q>.15)ringFast(0,SY,4+30*(1-inQuad(q)),1,q>.7?C[5]:q>.4?C[4]:C[3]);}if(t>=STAMP&&t<BREAK){const u=(t-STAMP)/.1,s=u<1?1.7-.7*inQuad(u):1,land=t-STAMP-.1,sq=land>0?1-.16*exp(-land*18)*cos(land*40):1,shake=t>CRACK?(t-CRACK)*4:0,ox=round(sin(t*61)*shake),oy=land>0?round(sin(t*3.4)*1.2):0;scaleS=s;squash=sq;skullX=ox;skullY=SY+oy;whiteFrame=t<STAMP+.067;crack=smooth(CRACK,BREAK,t);const hw=(SW/2.0)*s+1,hh=(SH/2.0)*s*sq+1;p.shade(ox-hw,SY+oy-hh,ox+hw,SY+oy+hh,skullPixel);const burn=smooth(STAMP+.1,STAMP+.25,t);if(u>=1)for(let i=0;i<2;i++)eyeFire(ox+EYES[i][0],SY+oy+EYES[i][1],burn*(1+.4*smooth(CRACK,BREAK,t)),i);if(u<1.2)sparkle(0,SY,14*(1-u/1.2),C[7],C[5],.6);p.glow(0,SY,26,C[4],.25);}const ru=(t-STAMP-.08)/.3;if(ru>0&&ru<1)ringFast(0,SY+2,10+26*outCubic(ru),Math.max(1,2.5*(1-ru)),0,1.2-ru,shockColor);bits.draw();puffs.draw(FLAME);ps.draw(0);for(let i=0;i<lights.length;i++){const l=lights[i],q=l.life/l.max;p.glow(l.x,l.y,l.r*(.6+.4*q),l.c,l.k*q*q);}if(t>=STAMP+.067&&t<BREAK)unlight(-10,SY-10,10,SY+10,boneMask,.2);}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}
function $updateObject3(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,ramp:Array<u32>):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.ramp=ramp;return q;}
function update(dt:f64):void{t += dt;
if(t < STAMP - 0.05){let k:f64=t / STAMP;
for(acc += dt * (40.0 + 60.0 * k);acc > 1.0;acc--){let a:f64=R.range(0.0,TAU),D:f64=R.range(22.0,44.0);
ps.spawn(i32(PS_MOTE),cos(a) * D,SY + sin(a) * D * 0.8,-sin(a) * 60.0,cos(a) * 60.0,0.8,u32(pick(R,[WHITE,C[i32(7.0)],C[i32(6.0)],C[i32(5.0)]])),R.range(0.6,1.0));}
if(R.chance(dt * 14.0)){let a:f64=R.range(0.0,TAU),D:f64=R.range(20.0,34.0);
puffs.spawn(i32(SOOT),cos(a) * D,SY + sin(a) * D * 0.7,-sin(a) * 40.0,cos(a) * 30.0,R.range(0.5,0.7),R.range(3.0,5.5));}
attract(ps.list,0.0,SY,900000.0 * (0.4 + k),70.0,0.6,2.5,dt,(q:Particle)=>((q.k == PS_MOTE?1.0:0.0)),300.0);
attract(puffs.list,0.0,SY,500000.0 * (0.4 + k),60.0,0.7,3.5,dt,null,120.0);}
if(t >= STAMP && !stamped){stamped = true;
ps.list.length = 0;
puffs.list.length = 0;
light(0.0,SY,64.0,C[i32(5.0)],1.0,0.35);
light(0.0,SY,30.0,WHITE,1.0,0.1);
light(0.0,head + 12.0,40.0,C[i32(4.0)],0.6,0.5);
for(let i:f64=0.0;i < 22.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(80.0,160.0);
ps.spawn(i32(PS_SPARK),cos(a) * 6.0,SY + sin(a) * 6.0,cos(a) * sp,sin(a) * sp - 30.0,R.range(0.2,0.5));}
for(let i:f64=0.0;i < 6.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(20.0,45.0);
puffs.spawn(i32(SOOT),cos(a) * 8.0,SY + sin(a) * 6.0,cos(a) * sp,sin(a) * sp * 0.6 - 10.0,R.range(0.6,0.9),R.range(2.5,4.5));}}
if(stamped && !broke){{const $items0:Array<Array<f64>>=EYES;for(let $index1:i32=0;$index1<$items0.length;$index1++){let $v2:Array<f64>=$items0[$index1],ex:f64=$v2[0],ey:f64=$v2[1];{if(R.chance(dt * 9.0))ps.spawn(i32(PS_EMBER),ex,SY + ey - 3.0,R.range(-10.0,10.0),-R.range(20.0,45.0),R.range(0.5,0.9),u32(C[i32(6.0)]));
if(R.chance(dt * 7.0))puffs.spawn(i32(SOOT),ex + R.range(-1.0,1.0),SY + ey - 3.0,R.range(-5.0,5.0),-R.range(14.0,26.0),R.range(0.5,0.8),R.range(1.4,2.4));}}}
if(R.chance(dt * 8.0))ps.spawn(i32(PS_VAPOUR),R.range(-7.0,7.0),SY + R.range(-6.0,6.0),R.range(-12.0,12.0),R.range(-12.0,4.0),R.range(0.5,0.8),u32((R.chance(0.5)?C[i32(3.0)]:C[i32(4.0)])),R.range(5.0,8.0));
if(R.chance(dt * 12.0))ps.spawn(i32(PS_MOTE),R.range(-4.0,4.0),SY + 9.0,R.range(-6.0,6.0),R.range(40.0,70.0),R.range(0.25,0.4),u32((R.chance(0.5)?C[i32(6.0)]:C[i32(5.0)])),0.8);
if(R.chance(dt * 10.0))puffs.spawn(i32(SOOT),R.range(-3.5,3.5),SY + 9.0,R.range(-3.0,3.0),R.range(14.0,26.0),R.range(0.45,0.7),R.range(1.2,2.2));
if(t > STAMP + 0.3 && R.chance(dt * 5.0))ps.spawn(i32(PS_STAR),R.range(-1.0,1.0) * ((A?A.w / 2.0:10.0)),head + R.range(4.0,(A?A.h - 4.0:30.0)),0.0,-6.0,R.range(0.3,0.5),u32(C[i32(6.0)]),R.range(1.0,2.0));}
if(t >= BREAK && !broke){broke = true;
for(let i:f64=0.0;i < 24.0;i++){let x:f64=0.0,y:f64=0.0;
do (x = R.range(-8.5,8.5)) , (y = R.range(-9.0,9.0));while(!inSkull(Math.floor(x + SW / 2.0),Math.floor(y + SH / 2.0)));
bits.add($updateObject3(i32(BIT_CHUNK),x,SY + y,x * R.range(2.5,6.0) + R.range(-12.0,12.0),R.range(-70.0,10.0),0.85,0.4,0.35,R.range(0.8,1.2),R.range(0.0,TAU),R.range(-14.0,14.0),R.range(1.0,2.4),[K[i32(0.0)],K[i32(1.0)],K[i32(2.0)],K[i32(3.0)],K[i32(4.0)]]));}
for(let i:f64=0.0;i < 26.0;i++)ps.spawn(i32(PS_GRIT),R.range(-7.0,7.0),SY + R.range(-8.0,8.0),R.range(-32.0,32.0),R.range(-60.0,20.0),R.range(0.8,1.3),u32(pick(R,[K[i32(2.0)],K[i32(3.0)],K[i32(3.0)],K[i32(4.0)]])),(R.chance(0.3)?2.0:1.0));
for(let i:f64=0.0;i < 7.0;i++)dust.spawn(i32(SOOT),R.range(-7.0,7.0),SY + R.range(-8.0,6.0),R.range(-25.0,25.0),R.range(-20.0,5.0),R.range(0.5,0.8),R.range(2.0,4.0),R.range(0.0,0.1));
{const $items4:Array<Array<f64>>=EYES;for(let $index5:i32=0;$index5<$items4.length;$index5++){let $v6:Array<f64>=$items4[$index5],ex:f64=$v6[0],ey:f64=$v6[1];puffs.spawn(i32(FLAME),ex,SY + ey,Math.sign(ex) * 6.0,-30.0,0.5,2.6,0.0,false);}}
light(0.0,SY,40.0,C[i32(5.0)],0.5,0.25);}
for(let i:f64=lights.length - 1.0;i >= 0.0;i--)if((lights[i32(i)].life -= dt) <= 0.0)lights.splice(i32(i),i32(1.0));
bits.update(dt);
{const $items7:Array<Bit>=bits.list;for(let $index8:i32=0;$index8<$items7.length;$index8++){let b:Bit=$items7[$index8];if(b.rest && !b.dusted){b.dusted = true;
dust.spawn(i32(SOOT),b.x,-1.5,R.range(-12.0,12.0),-R.range(4.0,10.0),R.range(0.35,0.6),R.range(1.5,2.5));}}}
ps.update(dt);
puffs.update(dt);
dust.update(dt);}

