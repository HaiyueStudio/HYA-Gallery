// Lichtenberg burn fern and kinked contact sparks. MIT/Hugo Duprez.
import {p,P,palette,Rng,TAU,WHITE,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,mix,ri} from './core';
import {rng,pick,zigzag,stroke,crackle,Path,Pts,Bolt} from './lib';
import {Particles,Lights,SMOKE} from '../ice/sim';
import {Simulation,advance} from '../fire/timeline';
const SNAP:f64=.05,ASH:u32=0xff80666a;
class Kink{x:f64=0;y:f64=0;age:f64=-SNAP;trail:Pts=[];constructor(public vx:f64,public vy:f64,public life:f64,public next:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),lights:Lights=new Lights(),tree:Array<Path>=[],kinked:Array<Kink>=[],Y0:f64=0,t:f64=0,hit:bool=false;
function grow(x:f64,y:f64,a:f64,len:f64,w:f64,d:f64,depth:i32):void{const pts:Pts=[[x,y,d]];let side=R.sign();for(let s:f64=0;s<len;s+=1.4){a+=R.range(-.3,.3);x+=cos(a)*1.4;y+=sin(a)*1.4;d+=1.4;pts.push([x,y,d]);if(depth<2&&s>2&&R.chance(.24)){side=-side;grow(x,y,a+side*R.range(.55,1.05),(len-s)*R.range(.3,.55),w*.6,d,depth+1);}}tree.push(new Path(pts,w));}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));ps=new Particles(R,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2]);lights=new Lights();tree=[];for(let i=0;i<6;i++)grow(0,0,f64(i)/6*TAU+R.range(-.35,.35),R.range(18,32),1,0,0);Y0=R.range(-14,6);kinked=[];for(let i=0;i<16;i++){const a=R.range(-1.2,1.2)+(R.chance(.7)?0:Math.PI),sp=R.range(130,250);kinked.push(new Kink(cos(a)*sp,sin(a)*sp-40,R.range(.2,.36),R.range(.02,.05)));}t=0;hit=false;}
function draw():void{if(t>=SNAP){const cool=smooth(.45,.85,t),fade=1-smooth(.78,.88,t);for(let j=0;j<tree.length;j++){const br=tree[j];for(let i=1;i<br.pts.length;i++){const a=br.pts[i-1],b=br.pts[i],x=b[0],y=b[1],d=b[2],age=t-SNAP-d/260;if(age<0)break;const k=exp(-age/.22)-cool*.3,c=k>.75?WHITE:k>.45?C[6]:k>.25?C[5]:k>.1?C[4]:k>-.05?C[2]:C[1];p.line(a[0],a[1],x,y,c,fade);if(br.w>=1&&d<9)p.line(a[0]+1,a[1],x+1,y,k>.45?C[5]:C[2],fade);if((i&3)==0&&k>0)p.glow(x,y,5,C[5],.35*k*fade);}}ps.draw(1);}const f=i32(Math.floor(t*30+1e-4));if(t<.32){const r=rng(P[1],2,f),b=zigzag(r,-66,Y0,0,0,.22,.35),u=clamp(t/SNAP),k=t<SNAP?1:t<.2?(f%2?.7:1):.55*(1-(t-.2)/.12);stroke(u<1?new Bolt([b.paths[0]]):b,k,C,t<SNAP+.034?.95:.7,t>=SNAP&&t<SNAP+.034,0,.5,1,u);if(u<1){const tp=b.paths[0].pts,h=tp[i32(Math.floor(u*(tp.length-1)))];p.circle(h[0],h[1],2,WHITE);p.glow(h[0],h[1],14,C[5],.6);}}if(t>=SNAP&&t<.45){const a=(t-SNAP)/.4,r=rng(P[1],5,f),R0=8*(1-a*.6);for(let i=0;i<round(11*(1-a*.5));i++){const ang=r.range(0,TAU),d0=r.range(.5,R0*.5),ang2=ang+r.range(-1.2,1.2),d1=r.range(R0*.55,R0);crackle(zigzag(r,cos(ang)*d0,sin(ang)*d0,cos(ang2)*d1,sin(ang2)*d1,.5,0),.75*(1-a)+.25,C,.25);}p.circle(0,0,3*(1-a)+1,C[5]);p.circle(0,0,2*(1-a)+.5,WHITE);p.glow(0,0,20,C[4],.55*(1-a));if(t<SNAP+.07)p.glow(0,0,9,WHITE,.4);}for(let j=0;j<kinked.length;j++){const s=kinked[j];if(s.age<0||s.age>=s.life)continue;const k=1-s.age/s.life,path=s.trail.concat([[s.x,s.y]]);for(let i=0;i<path.length-1;i++)p.line(path[i][0],path[i][1],path[i+1][0],path[i+1][1],i==path.length-2?(k>.5?WHITE:C[6]):k>.5?C[5]:C[4],.6+.4*(f64(i)/path.length));p.px(s.x,s.y,k>.4?WHITE:C[5]);p.glow(s.x,s.y,4,C[5],.4*k);}if(t>=SNAP)p.glow(0,0,40*Math.max(0,1-t/.85),C[3],.45*exp(-(t-SNAP)*5)*(f%2?.7:1));ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function update(dt:f64):void{t += dt;
if(!hit && t >= SNAP){hit = true;
lights.add(0.0,0.0,60.0,C[i32(4.0)],0.7,0.3);
lights.add(0.0,0.0,14.0,WHITE,0.5,0.07);
for(let i:f64=0.0;i < 3.0;i++)ps.spawn(i32(SMOKE),R.range(-3.0,5.0),R.range(-4.0,2.0),R.range(-5.0,8.0),-R.range(8.0,16.0),R.range(0.55,0.75),mix(ASH,C[i32(4.0)],0.3),R.range(2.5,3.8),R.range(0.08,0.16));}
{const $items1:Array<Kink>=kinked;for(let $i0:i32=0;$i0<$items1.length;$i0++){let s:Kink=$items1[$i0];{if((s.age += dt) < 0.0 || s.age >= s.life)continue;
if((s.next -= dt) <= 0.0){s.next = R.range(0.025,0.055);
let sp:f64=hypot(s.vx,s.vy),a:f64=atan2(s.vy,s.vx) + R.sign() * R.range(0.6,1.3);
s.vx = cos(a) * sp;
s.vy = sin(a) * sp;
s.trail.push([s.x,s.y]);
if(s.trail.length > 4.0)s.trail.shift();}
s.vx -= s.vx * 3.0 * dt;
s.vy -= s.vy * 3.0 * dt - 140.0 * dt;
s.x += s.vx * dt;
s.y += s.vy * dt;}}}
ps.update(dt);
lights.update(dt);}