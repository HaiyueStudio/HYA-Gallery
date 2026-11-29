// Procedural comic star, halftone, action lines and editable live glyph composition. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,TAU,WHITE,clamp,smooth,rand,round,sin,cos,pow,exp,hypot,atan2} from './core';
import {Particles,SPARK as PS_SPARK,STAR as PS_STAR} from '../advanced/sim';
import {pick,sparkle,outCubic,outBack} from '../advanced/lib';
import {ring} from '../advanced/shapes';
import {cull} from './lib';
import {glyph,glyphWidth} from './font';
import {Simulation,advance} from '../fire/timeline';
const N:f64=14,IN:f64=.05,GO:f64=.66,END:f64=.8;
class Spike{r:f64=0;j:f64=0;}
class ActionLine{a:f64=0;r:f64=0;L:f64=0;t0:f64=0;}
let C:Array<u32>=[],INK:u32=0,R:Rng=new Rng(),ps:Particles=new Particles(R,[]),spikes:Array<Spike>=[],lines:Array<ActionLine>=[],word:Array<i32>=[],t:f64=0,popped:bool=false,burst:bool=false;
function inBack(t:f64,s:f64=1.70158):f64{return (s+1)*t*t*t-s*t*t;}
function init():void{C=palette(16,7);R=new Rng(u32(P[1]));INK=C[0];ps=new Particles(R,[C[6],C[5],C[4],C[3]]);spikes=[];for(let i=0;i<N*2;i++){const q=new Spike();q.r=i%2?R.range(.5,.6):R.range(.85,1.05);q.j=R.next()*100;spikes.push(q);}lines=[];for(let i=0;i<16;i++){const q=new ActionLine();q.a=((i+R.range(.2,.8))/16)*TAU;q.r=R.range(.92,1.08);q.L=R.range(10,17);q.t0=R.range(0,.06);lines.push(q);}word=[];for(let i=0;i<i32(P[95]);i++)word.push(i32(P[96+i]));t=0;popped=false;burst=false;}
function radials(boil:f64):Array<f64>{const a=new Array<f64>();for(let i=0;i<spikes.length;i++)a.push(spikes[i].r*(1+(rand(i,boil,7)-.5)*.08));return a;}
function drawWord(sx:f64,sy:f64):void{let total:f64=-3;for(let i=0;i<word.length;i++)total+=glyphWidth(word[i])+3;let x=-total/2;const offsets:Array<Array<f64>>=[[-2,0],[2,0],[0,-2],[0,2],[-1,-1],[1,-1],[-1,1],[1,1]];for(let i=0;i<word.length;i++){const ch=word[i],u=(t-IN-.04-i*.05)/.12,away=clamp((t-GO)/(END-GO-.04));if(u>0&&away<1){const drop=(1-outBack(clamp(u),2.4))*-14,y=round(-11+drop-i*1.5+sy+away*6),lx=round(x+sx),a=1-away;for(let d=4;d>=1;d--)glyph(ch,lx+d,y+d,d>=3?INK:C[1],a,d==4);for(let j=0;j<offsets.length;j++)glyph(ch,lx+offsets[j][0],y+offsets[j][1],INK,a);glyph(ch,lx,y,0,a,false,C);}x+=glyphWidth(ch)+3;}}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function update(dt:f64):void{t += dt;
if(!burst && t >= IN){burst = true;
for(let i:f64=0.0;i < 22.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(180.0,360.0);
ps.spawn(i32(PS_SPARK),cos(a) * 14.0,sin(a) * 10.0,cos(a) * sp,sin(a) * sp,R.range(0.12,0.3));}}
if(!popped && t >= GO){popped = true;
for(let i:f64=0.0;i < 14.0;i++){let a:f64=R.range(0.0,TAU),sp:f64=R.range(60.0,150.0);
ps.spawn(i32(PS_STAR),cos(a) * 26.0,sin(a) * 18.0,cos(a) * sp,sin(a) * sp,R.range(0.25,0.42),u32(pick(R,[C[i32(6.0)],C[i32(5.0)],C[i32(4.0)]])),R.range(1.2,2.4));}}
ps.update(dt);
cull(ps,-92.0 + 3.0,-72.0 + 3.0,184.0 - 92.0 - 3.0,144.0 - 72.0 - 3.0);}
let $drawLambda0_sx:f64=0;
let $drawLambda0_sy:f64=0;
let $drawLambda0_rot:f64=0;
let $drawLambda0_M:f64=0;
let $drawLambda0_rad:Array<f64>=[];
let $drawLambda0_outer:f64=0;
function $drawLambda0(x:f64,y:f64,$unused2:Paint):u32{let dx:f64=x - $drawLambda0_sx,dy:f64=(y - $drawLambda0_sy) / 0.82,d:f64=hypot(dx,dy);
let u:f64=(((atan2(dy,dx) - $drawLambda0_rot) / TAU) % 1.0 + 1.0) % 1.0 * $drawLambda0_M;
let i:f64=Math.floor(u) % $drawLambda0_M,f:f64=u - Math.floor(u),r:f64=$drawLambda0_rad[i32(i)] + ($drawLambda0_rad[i32((i + 1.0) % $drawLambda0_M)] - $drawLambda0_rad[i32(i)]) * f,e:f64=d / r;
if(e > $drawLambda0_outer + 2.5)return 0;
if(e > $drawLambda0_outer)return INK;
if(e > $drawLambda0_outer * 0.66 + 2.0)return (dx * 0.6 + dy * 0.8 > $drawLambda0_outer * 0.25 && (Math.floor(x) + Math.floor(y) * 2.0) % 4.0 == 0.0 && Math.floor(y) % 2.0 == 0.0?C[i32(4.0)]:C[i32(5.0)]);
if(e > $drawLambda0_outer * 0.66)return INK;
return (e > $drawLambda0_outer * 0.44?C[i32(3.0)]:C[i32(4.0)]);return 0;}
function $drawLambda3(v:f64):u32{return ((v < 0.5?WHITE:C[i32(5.0)]));}
function draw():void{let k:f64=clamp(t / IN);
let s:f64=(t < IN?0.25 + 0.95 * outCubic(k):(t < GO?1.0 + 0.18 * exp(-(t - IN) * 18.0) * cos((t - IN) * 40.0):1.0 - inBack(clamp((t - GO) / (END - GO)),2.0)));
let shake:f64=(t < 0.3?(1.0 - t / 0.3) * 2.2:0.0),sx:f64=round(sin(t * 97.0) * shake),sy:f64=round(cos(t * 83.0) * shake);
if(s > 0.02){let boil:f64=Math.floor(t * 12.0),outer:f64=50.0 * s,rot:f64=-0.1 + ((t > GO?(t - GO) * 3.0:0.0)),M:f64=N * 2.0;
let rad:Array<f64>=radials(boil);
p.shade(sx - outer - 4.0,sy - outer - 4.0,sx + outer + 4.0,sy + outer + 4.0,($drawLambda0_sx=sx,$drawLambda0_sy=sy,$drawLambda0_rot=rot,$drawLambda0_M=M,$drawLambda0_rad=rad,$drawLambda0_outer=outer,$drawLambda0));
p.glow(sx,sy,outer * 1.3,C[i32(5.0)],0.3 * Math.min(1.0,s));}
{const $items1:Array<ActionLine>=lines;for(let $index2:i32=0;$index2<$items1.length;$index2++){let q:ActionLine=$items1[$index2];{let u:f64=(t - IN - q.t0) / 0.32;
if(u <= 0.0 || u >= 1.0)continue;
let r0:f64=(46.0 + 22.0 * outCubic(u)) * q.r,L:f64=q.L * 0.7 * (1.0 - u),ca:f64=cos(q.a),sa:f64=sin(q.a) * 0.82;
p.lineFn(ca * r0,sa * r0,ca * (r0 + L),sa * (r0 + L),0,$drawLambda3);}}}
let ru:f64=(t - IN) / 0.24;
if(ru > 0.0 && ru < 1.0)ring(0.0,0.0,30.0 + 34.0 * outCubic(ru),Math.max(1.0,2.5 * (1.0 - ru)),(ru < 0.4?WHITE:C[i32(5.0)]),1.1 - ru);
drawWord(sx,sy);
ps.draw();
if(t > IN && t < IN + 0.12)sparkle(sx + 34.0,sy - 22.0,6.0 * (1.0 - (t - IN) / 0.12),C[i32(6.0)],C[i32(5.0)],0.6);}
