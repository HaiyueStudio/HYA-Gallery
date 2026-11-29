// Runtime pen sampling, glyph generation, flare and tumbling written fragments. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,noise,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {rng,pick,sparkle,Puffs,PuffLight,SOOT,FLAME,ringFast,outCubic} from './lib';
import {Particles,Particle,SPARK as PS_SPARK,EMBER as PS_EMBER,STREAK as PS_STREAK} from '../advanced/sim';
import {Bits,Bit,SHARD as BIT_SHARD} from '../advanced/bits';
import {FxLight} from '../advanced/records';
import {Simulation,advance} from '../fire/timeline';
const CY:f64=-50,RO:f64=28,RI:f64=22,RC:f64=6,GLYPH:f64=1.62,FLARE:f64=2.6,BREAK:f64=2.74;
class Stroke{constructor(public x:f64,public y:f64,public t:f64){}}
class StrokeSet{pts:Array<Stroke>=[];end:f64=0;}
class Glyph{popped:bool=false;constructor(public x:f64,public y:f64,public segs:Array<Array<Array<f64>>>,public t:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),S:StrokeSet=new StrokeSet(),G:Array<Glyph>=[],ps:Particles=new Particles(R,[]),embers:Particles=new Particles(R,[]),puffs:Puffs=new Puffs(R,[],[],0,[]),bits:Bits=new Bits(),lights:Array<FxLight>=[],t:f64=0,pi:f64=0,flared:bool=false,broke:bool=false;
function floor(x:f64):f64{return 0;}
function circle(r:f64,a0:f64):Array<Array<f64>>{const n=i32(Math.ceil(r*TAU)),out:Array<Array<f64>>=[];for(let i=0;i<=n;i++)out.push([cos(a0+(f64(i)/n)*TAU)*r,CY+sin(a0+(f64(i)/n)*TAU)*r]);return out;}
function strokes():StrokeSet{const paths:Array<Array<Array<f64>>>=[circle(RO,-Math.PI/2)],star:Array<Array<f64>>=[];for(let i=0;i<=7;i++){const a=-Math.PI/2+((i*3)%7)*(TAU/7);star.push([cos(a)*RI,CY+sin(a)*RI]);}paths.push(star);paths.push(circle(RI,-Math.PI/2));paths.push(circle(RC,Math.PI/2));paths.push([[0,CY-3.5],[2,CY],[0,CY+3.5],[-2,CY],[0,CY-3.5]]);const out=new StrokeSet(),speeds:StaticArray<f64>=[420,700,550,380,300];let at:f64=.12;for(let k=0;k<paths.length;k++){const path=paths[k];for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],L=hypot(b[0]-a[0],b[1]-a[1]);for(let d:f64=0;d<L;d+=.5)out.pts.push(new Stroke(a[0]+((b[0]-a[0])*d)/L,a[1]+((b[1]-a[1])*d)/L,at+d/speeds[k]));at+=L/speeds[k];}at+=.04;}out.end=at;return out;}
function glyphs():Array<Glyph>{const out:Array<Glyph>=[];for(let i=0;i<7;i++){const r=rng(P[1],i,31),segs:Array<Array<Array<f64>>>=[[[1,0],[1,2]]];for(let k=0;k<2+(r.next()<.5?1:0);k++){const a:Array<f64>=[ri(r,0,2),ri(r,0,2)],b:Array<f64>=[Math.max(0,Math.min(2,a[0]+ri(r,-1,1))),Math.max(0,Math.min(2,a[1]+ri(r,-1,1)))];if(a[0]!=b[0]||a[1]!=b[1])segs.push([a,b]);}const ang=-Math.PI/2+(i*TAU)/7+Math.PI/7,rr=(RO+RI)/2;out.push(new Glyph(cos(ang)*rr,CY+sin(ang)*rr,segs,GLYPH+i*.07));}return out;}
function pen():Stroke{return S.pts[i32(Math.min(S.pts.length-1,pi))];}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));S=strokes();G=glyphs();ps=new Particles(R,[WHITE,C[7],C[6],C[5]]);ps.ground=floor;embers=new Particles(R,[C[7],C[6],C[5],C[4]]);embers.ground=floor;puffs=new Puffs(R,[WHITE,C[7],C[6],C[5],C[4],C[3],C[2],C[1],C[0]],[mix(C[3],C[2],.5),mix(C[2],C[1],.5)],mix(C[4],C[2],.5),[C[6],C[5],C[4]],true);bits=new Bits();bits.ground=floor;lights=[];t=0;pi=0;flared=false;broke=false;}
function draw():void{puffs.draw(SOOT,new PuffLight(0,CY,broke?.3:0,50));const k=t<BREAK?smooth(.1,.6,t):1-smooth(BREAK,BREAK+.6,t);if(k>0)p.glow(0,CY,52,C[4],.3*k);if(!broke){const hold=t>S.end?.5+.5*sin((t-S.end)*9):0,white=t>=FLARE;for(let i=0;i<S.pts.length;i++){const q=S.pts[i];if(q.t>t)break;const age=t-q.t;p.px(q.x,q.y,white?WHITE:age<.05?WHITE:age<.15?C[7]:age<.35?C[6]:hold>.75?C[6]:C[5]);}if(white)for(let i=0;i<S.pts.length;i++){const q=S.pts[i];if(i32(q.x*2)%3==0)p.light(q.x,q.y,C[6],.5);}for(let i=0;i<G.length;i++){const g=G[i];if(t<g.t)continue;const age=t-g.t,col=white||age<.06?WHITE:age<.2?C[7]:hold>.75?C[7]:C[6];for(let j=0;j<g.segs.length;j++){const a=g.segs[j][0],b=g.segs[j][1];p.line(g.x-2+a[0]*2,g.y-2+a[1]*2,g.x-2+b[0]*2,g.y-2+b[1]*2,col);}if(age<.18)ringFast(g.x,g.y,2+4*(age/.18),1,age<.09?C[7]:C[5]);p.glow(g.x,g.y,6,C[5],.25);}if(t>.12&&t<S.end+.05){const q=pen();sparkle(q.x,q.y,3+sin(t*60),C[7],C[6],.6);p.glow(q.x,q.y,16,C[6],.55);}}const fu=(t-FLARE)/.35,bu=(t-FLARE)/.22;if(bu>0&&bu<1)sparkle(0,CY,18*(1-bu),C[7],C[5],.9*(1-bu));if(fu>0&&fu<1)ringFast(0,CY,RO+3+12*outCubic(fu),Math.max(1,3*(1-fu)),fu<.4?WHITE:fu<.7?C[6]:C[4]);bits.draw();puffs.draw(FLAME);ps.draw();embers.draw();for(let i=0;i<lights.length;i++){const l=lights[i],q=l.life/l.max;p.glow(l.x,l.y,l.r*(.6+.4*q),l.k>1?C[5]:C[6],l.k*q*q);}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function $object2(x:f64,y:f64,r:f64,k:f64,life:f64,max:f64):FxLight{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.k=k;q.life=life;q.max=max;return q;}
function $object3(x:f64,y:f64,r:f64,k:f64,life:f64,max:f64):FxLight{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.k=k;q.life=life;q.max=max;return q;}
function $object4(x:f64,y:f64,r:f64,k:f64,life:f64,max:f64):FxLight{const q=new FxLight();q.x=x;q.y=y;q.r=r;q.k=k;q.life=life;q.max=max;return q;}
function $object5(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function update(dt:f64):void{t += dt;
while(pi < S.pts.length - 1.0 && S.pts[i32(pi + 1.0)].t <= t)pi++;
if(t > 0.12 && t < S.end){let q:Stroke=pen();
if(R.chance(dt * 70.0))ps.spawn(i32(PS_SPARK),q.x,q.y,R.range(-70.0,70.0),R.range(-100.0,20.0),R.range(0.12,0.35));
if(R.chance(dt * 10.0))embers.spawn(i32(PS_EMBER),q.x,q.y,R.range(-12.0,12.0),R.range(5.0,25.0),R.range(0.5,0.9));}
if(t > 0.2 && t < FLARE - 0.05 && R.chance(dt * (8.0 + 14.0 * smooth(0.2,FLARE,t)))){let a:f64=R.range(0.0,TAU),D0:f64=R.range(40.0,60.0),T:f64=R.range(0.22,0.32),v:f64=(D0 * 3.0) / (exp(3.0 * T) - 1.0);
ps.spawn(i32(PS_STREAK),cos(a) * D0,CY + sin(a) * D0,-cos(a) * v,-sin(a) * v,T,u32((R.chance(0.5)?C[i32(7.0)]:C[i32(6.0)])));}
{const $items0:Array<Glyph>=G;for(let $index1:i32=0;$index1<$items0.length;$index1++){let g:Glyph=$items0[$index1];if(!g.popped && t >= g.t){g.popped = true;
lights.push($object2(g.x,g.y,14.0,0.7,0.2,0.2));
for(let i:f64=0.0;i < 4.0;i++)ps.spawn(i32(PS_SPARK),g.x,g.y,R.range(-60.0,60.0),R.range(-70.0,20.0),R.range(0.1,0.25));}}}
if(t >= FLARE && !flared){flared = true;
(lights.push($object3(0.0,CY,96.0,1.4,0.45,0.45)),lights.push($object4(0.0,CY,44.0,1.0,0.14,0.14)));
for(let i:f64=0.0;i < 24.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(60.0,130.0);
ps.spawn(i32(PS_SPARK),cos(a) * 13.0,CY + sin(a) * 13.0,cos(a) * sp,sin(a) * sp - 30.0,R.range(0.2,0.45));}}
if(t >= BREAK && !broke){broke = true;
for(let i:f64=0.0;i < S.pts.length - 1.0;i += 7.0){let q:Stroke=S.pts[i32(i)],n:Stroke=S.pts[i32(i + 1.0)],a:f64=atan2(n.y - q.y,n.x - q.x);
bits.add($object5(i32(BIT_SHARD),q.x,q.y,R.range(-8.0,8.0),R.range(-12.0,6.0),R.range(0.22,0.45),0.6,0.25,R.range(0.8,1.2),a,R.range(-3.0,3.0),R.range(2.5,3.5),u32(pick(R,[C[i32(7.0)],C[i32(6.0)],C[i32(6.0)],C[i32(5.0)]]))));
if(i % 27.0 == 0.0)embers.spawn(i32(PS_EMBER),q.x,q.y,R.range(-10.0,10.0),-R.range(10.0,40.0),R.range(0.6,1.1));}
{const $items6:Array<Glyph>=G;for(let $index7:i32=0;$index7<$items6.length;$index7++){let g:Glyph=$items6[$index7];puffs.spawn(i32(SOOT),g.x,g.y,R.range(-6.0,6.0),-R.range(8.0,18.0),R.range(0.7,1.1),R.range(3.0,5.0));}}
for(let i:f64=0.0;i < 8.0;i++)puffs.spawn(i32(SOOT),R.range(-20.0,20.0),CY + R.range(-20.0,20.0),R.range(-8.0,8.0),-R.range(6.0,16.0),R.range(0.8,1.2),R.range(3.0,6.0),R.range(0.0,0.15));}
for(let i:f64=lights.length - 1.0;i >= 0.0;i--)if((lights[i32(i)].life -= dt) <= 0.0)lights.splice(i32(i),i32(1.0));
bits.update(dt);
ps.update(dt);
embers.update(dt);
puffs.update(dt);}
