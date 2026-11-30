// Shared runtime explosion physics and shading from pinned pixelfx. MIT/Hugo Duprez.
import {p,Paint,WHITE,TAU,Rng,clamp,smooth,rand,noise,mix,scale,rgb,sin,cos,exp,pow,hypot,round} from "./core";
import {Particles,Particle,FIRE as PS_FIRE,SMOKE,DUST,EMBER,VAPOUR,GRIT,BACK} from "./../../../advanced/sim";
import {Bit,TrailPoint} from "./../../../advanced/bits";
export const OUTLINE:u32=0xff22141a,SOOT:u32=0xff120a0d,SOOT2:u32=0xff1d1217;
export class Stone{light:u32=0;body:u32=0;shade:u32=0;dust:u32=0;}
export function stone(c:u32):Stone{const q=new Stone();q.light=mix(scale(c,1.35),WHITE,.08);q.body=c;q.shade=scale(c,.64);q.dust=mix(scale(c,1.2),rgb(150,140,150),.3);return q;}
export function fireRamp(F:Array<u32>):Array<u32>{return [F[7],F[6],F[5],F[4],F[3],F[2],F[1],mix(F[1],F[0],.5),F[0]];}
export function heatRamp(FR:Array<u32>):Array<u32>{const a=FR.slice(0,8);a.push(mix(FR[8],SOOT,.3));a.push(mix(FR[8],SOOT,.65));return a;}
export function fireBall(q:Particle,FR:Array<u32>):void{const k=q.life/q.max,age=1-k,n=FR.length,x=q.x,y=q.y,heat=Math.min(.999,pow(age,.62)+(q.seed%1)*.1),idx=i32(Math.min(n-2,Math.floor(heat*(n-1)))),r=q.size*(.55+.45*Math.min(1,age*7))*(1-age*.55),c=FR[idx];if(idx>=n-2){p.disc(x,y,r,c,Math.min(1,k*3)*.85);return;}p.circle(x,y,r,FR[i32(Math.min(n-1,idx+(idx<=2?3:2)))]);p.circle(x-r*.16,y-r*.22,r*.78,c);if(r>1.6)p.circle(x,y-r*.9,r*.42,c);if(idx<=3&&r>1.8)p.circle(x-r*.28,y-r*.34,r*.36,FR[i32(Math.max(0,idx-1))]);if(idx<6)p.glow(x,y,r*2.4+2,c,.18*k);}
export function drawPs(ps:Particles,back:bool,FR:Array<u32>):void{const all=ps.list,fires=new Array<Particle>(),rest=new Array<Particle>();for(let i=0;i<all.length;i++){const q=all[i];if(q.k==PS_FIRE)fires.push(q);else rest.push(q);}if(!back)for(let i=0;i<fires.length;i++){const q=fires[i];if(q.delay<=0&&!(q.flag&BACK))fireBall(q,FR);}ps.list=rest;ps.draw(back?1:0);ps.list=all;if(back)for(let i=0;i<fires.length;i++){const q=fires[i];if(q.delay<=0&&(q.flag&BACK))fireBall(q,FR);}}
export class Draft{x:f64=0;top:f64=-Infinity;w:f64=12;up:f64=150;squeeze:f64=4;pull:f64=0;low:f64=10;reach:f64=100;k:f64=1;}
export function draft(ps:Particles,dt:f64,o:Draft):void{if(o.k<=0)return;for(let i=0;i<ps.list.length;i++){const q=ps.list[i];if(q.delay>0||!(q.k==SMOKE||q.k==DUST||q.k==PS_FIRE||q.k==EMBER||q.k==VAPOUR)||q.y<o.top)continue;const dx=q.x-o.x,ax=abs(dx),u=ax/o.w;if(u<1){const f=(1-u*u)*o.k;q.vy-=o.up*f*dt;q.vx-=dx*o.squeeze*f*dt;}if(o.pull&&q.y> -o.low&&ax>o.w*.4&&ax<o.reach)q.vx-=Math.sign(dx)*o.pull*o.k*(1-ax/o.reach)*dt;}}
export function cull(ps:Particles,x0:f64,y0:f64,x1:f64,y1:f64):void{for(let i=ps.list.length-1;i>=0;i--){const q=ps.list[i];if(q.x<x0||q.x>x1||q.y<y0||q.y>y1)ps.list.splice(i,1);}}
export function fadeEdges(ps:Particles,x0:f64,x1:f64,w:f64=30,y1:f64=Infinity):void{for(let i=ps.list.length-1;i>=0;i--){const q=ps.list[i];if(q.k!=SMOKE&&q.k!=DUST&&q.k!=VAPOUR)continue;const r=q.size*1.65,e=Math.min((Math.min(q.x-x0,x1-q.x)-r)/w,(y1-q.y-r)/6);if(e<=0)ps.list.splice(i,1);else if(e<1)q.life=Math.min(q.life,q.max*.42*e);}}
let X:f64=0,Y:f64=0,RX:f64=0,RY:f64=0,CC:u32=0,K:f64=0,AA:f64=0,CF:((d:f64)=>u32)|null=null,AF:((d:f64)=>f64)|null=null;
function poolPixel(x:f64,y:f64,out:Paint):u32{const dx=(x-X)/RX,dy=(y-Y)/RY,d=dx*dx+dy*dy;if(d>=1)return 0;const f=1-Math.sqrt(d);out.l=CC;out.k=f*f*K;return 0;}
export function pool(x:f64,y:f64,rx:f64,ry:f64,c:u32,k:f64):void{if(k<=.004||rx<1||ry<.5)return;X=x;Y=y;RX=rx;RY=ry;CC=c;K=k;p.shade(x-rx,y-ry,x+rx,y+ry,poolPixel);}
function hazePixel(x:f64,y:f64,sx:i32,sy:i32):void{const dx=(x-X)/RX,dy=(y-Y)/RY,d2=dx*dx+dy*dy;if(d2>1)return;const d=Math.sqrt(d2);p.blendPx(sx,sy,CF?CF!(d):CC,AF?AF!(d):AA);}
export function haze(x:f64,y:f64,rx:f64,ry:f64,c:u32,a:f64,cf:((d:f64)=>u32)|null=null,af:((d:f64)=>f64)|null=null):void{if(rx<.5||ry<.5)return;X=x;Y=y;RX=rx;RY=ry;CC=c;AA=a;CF=cf;AF=af;p.each(x-rx,y-ry,x+rx,y+ry,hazePixel);}
let RB:Bit=new Bit(),ST:Stone=new Stone(),FR:Array<u32>=[],SM:Array<u32>=[],RR:f64=0,LX:f64=0,LY:f64=0,HEAT:f64=0;
function rockPixel(x:f64,y:f64,out:Paint):u32{const dx=x-RB.x,dy=y-RB.y,d=hypot(dx*1.15,dy);if(d>RR+.9)return 0;out.a=AA;if(d>RR)return OUTLINE;const lit=dx*LX+dy*LY;if(HEAT>.08){const g=HEAT*(1.1-d/(RR+.5))+(lit>.3?HEAT*.45:0);if(g>.5)return FR[g>1?1:g>.8?2:g>.62?3:4];if(g>.32)return FR[5];}return lit<-.4?ST.light:lit>.6?ST.shade:ST.body;}
export function rock(b:Bit,st:Stone,fr:Array<u32>=[]):void{RB=b;ST=st;FR=fr;RR=.6+b.s*.75;AA=Math.min(1,b.life/.5);LX=cos(b.a)*RR*.4;LY=sin(b.a)*RR*.4;HEAT=b.heat;p.shade(b.x-RR-1,b.y-RR-1,b.x+RR+1,b.y+RR+1,rockPixel);if(HEAT>.05)p.glow(b.x,b.y,RR*2+3,FR[3],.32*HEAT*AA);}
function domeGlowPixel(x:f64,y:f64,out:Paint):u32{const d=abs(hypot(x-X,y-Y)-RR)/RX;if(d>=1)return 0;out.l=CC;out.k=(1-d)*(1-d)*K;return 0;}
export function glowDome(x:f64,y:f64,r:f64,w:f64,c:u32,k:f64,box:Array<f64>=[-Infinity,-Infinity,Infinity,Infinity]):void{if(k<=.004||w<1)return;X=x;Y=y;RR=r;RX=w;CC=c;K=k;p.shade(Math.max(box[0],x-r-w),Math.max(box[1],y-r-w),Math.min(box[2],x+r+w),Math.min(box[3],y+.5),domeGlowPixel);}
let DOMEF:Array<u32>=[];
function domePixel(x:f64,y:f64,out:Paint):u32{const d=hypot(x-X,y)/RR;if(d>1+1.4/RR)return 0;return d>1?DOMEF[2]:d>.8?(K>.45?DOMEF[6]:DOMEF[5]):d>.5?(K>.45?WHITE:DOMEF[6]):K>.2?WHITE:DOMEF[6];}
export function dome(F:Array<u32>,x:f64,r:f64,k:f64):void{DOMEF=F;X=x;RR=r;K=k;p.shade(x-r-1.5,-r-1.5,x+r+1.5,.5,domePixel);}
let lineCol:u32=0;
function dirtColor(u:f64):u32{return u<.5?scale(lineCol,.7):lineCol;}
export function drawDirt(ps:Particles,back:bool):void{const all=ps.list,grit=new Array<Particle>(),rest=new Array<Particle>();for(let i=0;i<all.length;i++){const q=all[i];if(q.k==GRIT)grit.push(q);else rest.push(q);}ps.list=rest;ps.draw(back?1:0);ps.list=all;if(back)return;for(let i=0;i<grit.length;i++){const q=grit[i];if(q.delay>0)continue;const k=q.life/q.max,sp=hypot(q.vx,q.vy);if(k<.25&&k*4<.5)continue;if(sp>140){const L=Math.min(5,sp*.012),ux=q.vx/sp,uy=q.vy/sp;lineCol=q.col;p.lineFn(q.x-ux*L,q.y-uy*L,q.x,q.y,0,dirtColor,1);}else{p.px(q.x,q.y,q.col);if(q.size>=2){p.px(q.x+1,q.y,q.col);p.px(q.x,q.y+1,scale(q.col,.8));p.px(q.x+1,q.y+1,scale(q.col,.7));}}}}
let FIRE:f64=0,GLOW:f64=0,ALPHA:f64=0,DARK:f64=0,BACKSHIFT:f64=0,RIM:f64=0,SEAM:f64=0,SOFT:f64=0,STYLE:f64=0;
function D(i:i32):u32{return SM[i32(Math.min(SM.length-1,i+BACKSHIFT+DARK))];}
function lobePixel(lx:f64,ly:f64,sx:i32,sy:i32):void{const dx=(lx-X)/RR,dy=(ly-Y)/RR,d2=dx*dx+dy*dy;if(d2>1)return;const d=Math.sqrt(d2),nz=Math.sqrt(1-d2),sky=-.5*dx-.66*dy+.56*nz,v=FIRE*(1.32-.78*d)+.14*sky*FIRE;let c:u32=0,k:f64=0,solid:bool=false;if(v>.44){let i=i32(Math.min(FR.length-3,Math.max(0,Math.floor((1.3-v)*(FR.length-1)*.78))));if(d>SEAM)i=i32(Math.min(6,Math.max(4,i+2)));else if(d>SEAM-.22)i=i32(Math.min(FR.length-3,i+1));c=FR[i];k=.05*FIRE;solid=true;}else if(STYLE){const lam=-.42*dx-.78*dy+.46*nz;if(lam>.66&&d>.4)c=D(0);else if(lam>.16)c=D(1);else if(lam>-.3)c=D(2);else{c=D(lam<-.64?4:3);const g=GLOW*(.6+.4*dy);if(g>.55){c=FR[g>.8?5:6];k=.08*g;}else if(g>.34)c=mix(c,FR[6],.6);else if(g>.16)c=mix(c,FR[7],.45);}}else{const g=GLOW*(.82*dy+.3*nz);if(g>.45){c=FR[g>.66?4:5];k=.1*GLOW;}else if(g>.3)c=FR[6];else if(g>.2)c=FR[7];else{const s=sky*.5+.5;c=D(s>.8?0:s>.62?1:s>.42?2:s>.22?3:4);}}p.blendPx(sx,sy,c,solid||d<=RIM?ALPHA:ALPHA*SOFT);if(k>0)p.add(sx,sy,c,k);}
export function lobe(x:f64,y:f64,r:f64,fr:Array<u32>,sm:Array<u32>,fire:f64,glow:f64,a:f64,z:f64=0,dark:f64=0,style:f64=0):void{if(r<.7||a<=.01)return;X=x;Y=y;RR=r;FR=fr;SM=sm;FIRE=fire;GLOW=glow;ALPHA=a;DARK=dark;STYLE=style;BACKSHIFT=z<-.35?1:0;RIM=1-Math.min(.35,1.6/r);SEAM=1-Math.min(.3,1.3/r);SOFT=.55+.4*(1-Math.min(1,a));if(p.sn!=0||p.cs!=1){p.each(x-r,y-r,x+r,y+r,lobePixel);return;}const ax=p.tx+(x-r)*p.fx,bx=p.tx+(x+r)*p.fx,sx0=i32(Math.max(p.ox,Math.floor(Math.min(ax,bx)))),sx1=i32(Math.min(p.ox+p.w-1,Math.ceil(Math.max(ax,bx)))),sy0=i32(Math.max(p.oy,Math.floor(p.ty+y-r))),sy1=i32(Math.min(p.oy+p.h-1,Math.ceil(p.ty+y+r)));for(let sy=sy0;sy<=sy1;sy++){const ly=sy+.5-p.ty,q=(ly-y)/r;if(q*q>=1)continue;const hw=r*Math.sqrt(1-q*q),cx=p.tx+x*p.fx;for(let sx=i32(Math.max(sx0,Math.floor(cx-hw-.5))),e=i32(Math.min(sx1,Math.ceil(cx+hw)));sx<=e;sx++)lobePixel((sx+.5-p.tx)*p.fx,ly,sx,sy);}}

export function scorch(HR:Array<u32>,t:f64,rx0:f64,cool:f64,fade:f64,rows:f64=3):void{if(fade <= 0.0)return ;
let rx:f64=rx0 * Math.min(1.0,t / 0.08),ry:f64=rows + 1.5,n:f64=HR.length;
for(let y:f64=0.0;y < rows;y++)for(let x:f64=Math.floor(-rx);x <= Math.ceil(rx);x++){let dx:f64=(x + 0.5) / rx,dy:f64=(y + 0.5) / ry,d:f64=Math.sqrt(dx * dx + dy * dy);
if(d > 1.0)continue;
let k:f64=rand(x * 31.0 + y,3.0),T:f64=pow(clamp(1.0 - t / cool),1.4) * (1.25 - d) - k * 0.35;
let crack:f64=(k > 0.88 && d < 0.85?pow(clamp(1.0 - t / (cool * 2.0)),1.2) * (1.15 - d) * 0.8:0.0),H:f64=Math.max(T,crack);
if(H > 0.06){let c:u32=HR[i32(Math.min(n - 1.0,Math.floor((1.0 - Math.min(1.0,H)) * (n - 1.0))))];
p.dot(x,y,c,fade);
if(((i32(x)&i32(3.0))) == 0.0 || crack > T)p.glow(x + 0.5,y,6.0,c,0.18 * H * fade);}else p.dot(x,y,(d < 0.5?SOOT:SOOT2),((d < 0.95 - k * 0.3?1.0:1.0 - d)) * fade);}}

export function trail(pts:Array<TrailPoint>,t:f64,FR:Array<u32>,SM:Array<u32>,life:f64=.5,w:f64=1,heat:f64=1):void{let lx:f64=NaN,ly:f64=NaN;
for(let i:f64=pts.length - 1.0;i >= 0.0;i--){let q:TrailPoint=pts[i32(i)],age:f64=(t - q.t) / life;
if(age >= 1.0)break;
if(hypot(q.x - lx,q.y - ly) < 1.6)continue;
lx = q.x;
ly = q.y;
let r:f64=w * (0.7 + age * 2.6);
if(age < 0.12 * heat)p.circle(q.x,q.y - age * 6.0,r * 0.8,FR[i32((age < 0.05?3.0:5.0))]);else p.disc(q.x,q.y - age * 6.0,r,SM[i32(Math.min(SM.length - 1.0,1.0 + Math.floor(age * 3.0)))],0.55 * (1.0 - age));}}

export function crater(E:Array<u32>,x:f64,r:f64,k:f64,a:f64=1):void{if(k <= 0.0 || a <= 0.0)return ;
let n:f64=E.length,rx:f64=r * k,ry:f64=Math.max(1.5,r * 0.17 * k);
for(let py:f64=-1.0;py <= Math.ceil(ry) + 1.0;py++)for(let px:f64=Math.floor(-rx - 1.0);px <= Math.ceil(rx + 1.0);px++){let dx:f64=(px + 0.5) / rx,dy:f64=(py + 0.5 - ry * 0.35) / ry,d:f64=Math.sqrt(dx * dx + dy * dy);
if(d > 1.08)continue;
let c:u32=(d > 0.92?((dy < 0.0?E[i32(n - 2.0)]:E[i32(2.0)])):(dy < -0.2?E[i32(0.0)]:(dy < 0.35?E[i32(1.0)]:E[i32(2.0)])));
p.dot(x + px,py,c,a);}
{const $items0:Array<f64>=[-1.0,1.0];for(let $index1:i32=0;$index1<$items0.length;$index1++){let s:f64=$items0[$index1];for(let i:f64=0.0;i < 9.0;i++){let u:f64=i / 8.0,h:f64=round(sin(Math.PI * u) * 2.2 * k + ((rand(i,(s > 0.0?3.0:4.0)) < 0.4?1.0:0.0)) * k);
let hx:f64=x + s * (rx * 0.82 + u * r * 0.55);
for(let j:f64=0.0;j <= h;j++)p.dot(hx,-j,(j == h?E[i32(n - 2.0)]:(j == h - 1.0?E[i32(3.0)]:E[i32(2.0)])),a);}}}
for(let i:f64=0.0;i < 26.0;i++){let s:f64=(rand(i,7.0) < 0.5?-1.0:1.0),d:f64=rx * (1.05 + rand(i,8.0) * 1.4),y:f64=round(rand(i,9.0) * 3.0) - 1.0;
if(rand(i,10.0) < k)p.dot(x + s * d,y,(rand(i,11.0) < 0.5?E[i32(3.0)]:E[i32(2.0)]),a);}}
