// Pinned pixelfx icicle-fall. Live facets, polygon fragments and 120 Hz contacts. MIT/Hugo Duprez.
import {p,P,Paint,palette,Rng,WHITE,TAU,clamp,smooth,round,sin,cos,pow,rand,ri} from './core';
import {pick,poly,outBack,outCubic,seg,band,sparkle,trim} from './lib';
import {Polygon,points,centroid,translate,splitPoly} from './vlib';
import {Particles,Lights,VAPOUR,FLAKE,STAR,MOTE} from './sim';
import {Bits,Bit,SHARD,CHUNK,DRIP as DRIP_KIND} from './bits';
import {Panes,Pane} from './panes';
import {Simulation,advance} from '../fire/timeline';
const ROOT:f64=-80,LEN:f64=36,W:f64=12,DRIP:f64=.16,TREMBLE:f64=.3,SNAP:f64=.6,FREE:f64=.64,IMPACT:f64=FREE+Math.sqrt(88/f64(950)),DURATION:f64=2.6;
class Rime{constructor(public x:f64,public h:f64,public stub:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),bits:Bits=new Bits(),lights:Lights=new Lights(),panes:Panes=new Panes(),rime:Array<Rime>=[],t:f64=0,snapped:bool=false,landed:bool=false,dripped:bool=false;
function splinter(x:f64,y:f64,vx:f64,n:i32):void{for(let i=0;i<n;i++){const b=new Bit();b.x=x+R.range(-2,2);b.y=y-1;b.vx=vx*.5+R.range(-45,45);b.vy=-R.range(30,100);b.g=.8;b.drag=.6;b.bounce=.35;b.life=R.range(.4,.75);b.a=R.range(0,TAU);b.va=R.range(-18,18);b.s=R.range(1.2,2.4);b.c=C[ri(R,4,7)];bits.add(b);}}
function onLand(q:Pane,x:f64,y:f64,v:f64):void{if(v<100)return;ps.spawn(VAPOUR,x,y-1,R.range(-15,15),-R.range(2,8),R.range(.4,.6),C[6],R.range(1.4,2.2));splinter(x,y,q.vx,2);}
function onCrumble(q:Pane):void{splinter(q.x,0,q.vx,3);}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.haze=C[5];bits=new Bits();lights=new Lights();panes=new Panes();panes.onLand=onLand;panes.onCrumble=onCrumble;rime=[];for(let x:f64=-18;x<=18;x++){const h=rand(x,P[1],2),d=abs(x)/18;rime.push(new Rime(x,1+round((.6+h*1.8)*(1-d*.7)),h<.3&&abs(x)>7?2+round(rand(x,5)*5*(1-d*.5)):0));}t=0;snapped=false;landed=false;dripped=false;}
function top():f64{return ROOT+(t<FREE?0:.5*950*pow(t-FREE,2));}
function cutIcicle(tp:f64):Array<Polygon>{let parts:Array<Polygon>=[[[-W/2,tp],[W/2,tp],[.5,0]]];const vv:StaticArray<f64>=[.3,.58,.8];for(let i=0;i<3;i++){const next:Array<Polygon>=[];for(let j=0;j<parts.length;j++){const split=splitPoly(parts[j],0,tp+LEN*vv[i]+R.range(-2,2),R.range(-.4,.4));for(let k=0;k<split.length;k++)next.push(split[k]);}parts=next;}const out:Array<Polygon>=[];for(let i=0;i<parts.length;i++){const q=parts[i],c=centroid(q),split=c.area>22?splitPoly(q,c.x,c.y,Math.PI/2+R.range(-.5,.5)):[q];for(let j=0;j<split.length;j++)out.push(split[j]);}return out;}
let iceX:f64=0,iceY:f64=0,iceWhite:bool=false,iceGlint:f64=-1;
function iceShade(px:f64,py:f64,o:Paint):u32{const u=(py-iceY)/LEN,cx=iceX+.7*sin(u*6+1),s=px-cx;if(u<0||u>1)return 0;const h=(W/2)*pow(1-u,.75)*(1+.14*sin(u*13+.5))*(u<.08?1.15:1)+.3;if(abs(s)>h+1)return 0;if(abs(s)>h)return C[1];if(iceWhite)return WHITE;const q=s/h,ring=sin(u*13+.5)>.7;let c=u>.88?WHITE:q<-.72?C[6]:q<-.2?(ring?C[7]:C[5]):q<.18?(u<.72?C[7]:C[6]):q>.8?C[2]:abs(q-.45)<.1&&u>.15&&u<.6?C[5]:q<.6?C[4]:C[3];if(iceGlint>=0&&q<.25&&abs(u-iceGlint)<.06)c=WHITE;return c;}
let streakC:Array<u32>=[];
function streakColor(u:f64):u32{return u>.75?C[6]:u>.4?C[4]:C[3];}
function draw():void{if(t>TREMBLE&&t<IMPACT+.05){const k=t<FREE?seg(t,TREMBLE,FREE)*.35:.35+.65*seg(t,FREE,IMPACT),rx=3+7*k;for(let x=Math.floor(-rx);x<=rx;x++){const f=1-pow(x/rx,2);p.blend(x+.5,0,C[0],.7*k*f);if(abs(x)<rx*.7)p.blend(x+.5,1,C[0],.45*k*f);}}if(t>=IMPACT){const g=outCubic(seg(t,IMPACT,IMPACT+.25)),out=1-smooth(IMPACT+.8,IMPACT+1.5,t);for(let x:f64=-26;x<=26;x++){const d=abs(x+.5)/26,h=rand(x,23),a=out*clamp((g*1.15-d)/.15);if(a<=0)continue;p.dot(x,0,h<.35||d>g-.12?WHITE:C[6],a);if(h<.4)for(let j:f64=1;j<=round((1+rand(x,3)*2.5)*(1-d));j++)p.dot(x+(x<0?-1:x>0?1:0)*(j>1?1:0),-j,j>1?WHITE:C[5],a);for(let j:f64=1;j<=round((2+rand(x,7)*3)*(1-d*.6));j++)p.dot(x,j,j<2?C[5]:C[4],a*(1.1-j/6));}const k=seg(t,IMPACT,IMPACT+.35);if(k<1)band(0,.5,6+34*outCubic(k),.18,Math.max(1,4*(1-k)),1.1-k,[C[3],C[4],C[5],C[6]],true);}ps.draw(1);const ra=1-smooth(DURATION-.7,DURATION-.2,t);for(let i=0;i<rime.length;i++){const r=rime[i];for(let j:f64=0;j<r.h+1;j++)p.dot(r.x,ROOT-1-j,j==r.h?WHITE:j==r.h-1?C[6]:j==0?C[3]:C[5],ra);for(let j:f64=0;j<r.stub;j++)p.dot(r.x,ROOT+j,j==r.stub-1?WHITE:j==0?C[5]:C[4],ra);if(r.stub>4)p.dot(r.x+1,ROOT,C[3],ra);}if(snapped)for(let x=-W/2+1;x<=W/2-1;x++){const L=1+round(rand(x,77)*2.5);for(let j:f64=0;j<L;j++)p.dot(x,ROOT+j,j==L-1?(t<SNAP+.15?WHITE:C[6]):x<0?C[5]:C[3],ra);}p.glow(0,ROOT,18,C[4],.3*ra);if(t>=IMPACT){const k=seg(t,IMPACT,IMPACT+.35);if(k<1)band(0,.5,6+34*outCubic(k),.18,Math.max(1,4*(1-k)),1.1-k,[C[3],C[4],C[5],C[6]],false,k<.15);if(t<IMPACT+.22)sparkle(.5,-3,10*outBack(Math.min(1,(t-IMPACT)/.05))*(1-(t-IMPACT)/.22),C[6],C[4],.7);}if(t<IMPACT){const tp=top(),jx=t>TREMBLE&&t<SNAP?(i32(Math.floor(t*36))%2?1:0)*round(seg(t,TREMBLE,SNAP)*1.4+.4):0,falling=t>=FREE,sp=falling?950*(t-FREE):0;if(falling){const rows:StaticArray<f64>=[-3,.7,.5,1,4,.6];for(let i=0;i<6;i+=2){const dx=rows[i],L=Math.min(30,sp*.07)*rows[i+1];if(L>2)p.lineFn(dx,tp-L,dx,tp+3,0,streakColor);}}const gl=(t-.04)/.3;iceX=jx+.5;iceY=tp;iceWhite=t>=IMPACT-.025||(t>=SNAP&&t<SNAP+.03);iceGlint=gl>=0&&gl<=1?gl:-1;p.shade(iceX-W/2-4,tp-1,iceX+W/2+4,tp+LEN+1,iceShade);if(snapped&&t<SNAP+.12)p.line(-W/2-1,ROOT+1,W/2+1,ROOT+1,WHITE);p.glow(.5,tp+LEN*.5,20,C[4],.28);if(t<DRIP){const s=seg(t,0,DRIP);p.dot(.5,ROOT+LEN+1,C[6],s);if(s>.6)p.px(.5,ROOT+LEN+2,WHITE);}}panes.draw(C);bits.draw();ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function $Bit0(kind:i32,x:f64,y:f64,vy:f64,g:f64,life:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vy=vy;q.g=g;q.life=life;q.c=c;return q;}
function $Bit1(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Pane5(pts:Polygon,x:f64,y:f64,vx:f64,vy:f64,a:f64,va:f64,f:f64,vf:f64,lit:f64,g:f64,drag:f64,bounce:f64,solid:bool,ridge:f64,brittle:i32,crumble:f64,life:f64):Pane{const q=new Pane();q.pts=points(pts);q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.a=a;q.va=va;q.f=f;q.vf=vf;q.lit=lit;q.g=g;q.drag=drag;q.bounce=bounce;q.solid=solid;q.ridge=ridge;q.brittle=brittle;q.crumble=crumble;q.life=life;return q;}
function $Bit6(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32,ramp:Array<u32>):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;q.ramp=ramp;return q;}
function update(dt:f64):void {
    t += dt;
    // a drop of meltwater swells at the tip and falls
    if (!dripped && t >= DRIP) {
        dripped = true;
        bits.add($Bit0(DRIP_KIND, 0.5, ROOT + LEN + 1, 20, 0.9, 1.2, C[i32(6)]));
    }
    // it trembles: frost sifts down from the root
    if (t > TREMBLE && t < SNAP && R.chance(0.25))
        ps.spawn(FLAKE, R.range(-6, 6), ROOT + R.range(0, 3), R.range(-8, 8), R.range(5, 20), R.range(0.6, 1.1), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.1));
    // it snaps: a crack flashes across the root, chips and a puff burst off
    if (!snapped && t >= SNAP) {
        snapped = true;
        lights.add(0, ROOT + 4, 24, WHITE, 0.6, 0.1);
        lights.add(0, ROOT + 4, 32, C[i32(5)], 0.4, 0.3);
        for (let i: f64 = 0; i < 7; i++) {
            const a = R.range(0, TAU), sp = R.range(30, 110);
            bits.add($Bit1(SHARD, R.range(-4, 4), ROOT + 2, cos(a) * sp, sin(a) * sp - 20, 0.8, 0.8, 0.3, R.range(0.5, 0.9), R.range(0, TAU), R.range(-20, 20), R.range(1, 2), C[i32(ri(R, 5, 7))]));
        }
        for (let i: f64 = 0; i < 3; i++)
            ps.spawn(VAPOUR, R.range(-5, 5), ROOT + 2, R.range(-25, 25), R.range(-5, 5), R.range(0.4, 0.7), C[i32(6)], R.range(1.6, 2.6));
        for (let i: f64 = 0; i < 5; i++)
            ps.spawn(FLAKE, R.range(-6, 6), ROOT + 2, R.range(-30, 30), R.range(-20, 20), R.range(0.6, 1.2), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.3));
    }
    // falling: it sheds frost motes that hang in the air behind it
    if (t > FREE && t < IMPACT && R.chance(0.5)) {
        const tp = top();
        ps.spawn(MOTE, R.range(-3, 3), tp + R.range(0, LEN * 0.6), R.range(-10, 10), R.range(-40, -10), R.range(0.2, 0.35), R.chance(0.5) ? C[i32(6)] : C[i32(5)], 0.6);
    }
    // it stabs the floor and bursts
    if (!landed && t >= IMPACT) {
        landed = true;
        const tp = -LEN;
        lights.add(0, -16, 46, WHITE, 0.85, 0.12);
        lights.add(0, -16, 58, C[i32(4)], 0.5, 0.5);
        // the icicle in pieces: cut across its length, then down the middle
        const parts=cutIcicle(tp);
        {
            for (let $index4: i32 = 0; $index4 < parts.length; $index4++) {
                const part = parts[$index4];
                const m = centroid(part), side = m.x < 0.5 ? -1 : 1, low = clamp(f64(-m.y) / f64(LEN));
                panes.add($Pane5(translate(part,-m.x,-m.y), m.x, m.y, side * R.range(30, 110) + R.range(-15, 15), -R.range(70, 200) * (0.4 + low), 0, R.range(-12, 12), R.range(-0.7, 0.7), R.range(-8, 8), 0.75, 0.9, 0.6, 0.35, true, f64(Math.PI) / f64(2), 2, R.range(0.15, 0.45), R.range(1, 1.4)));
            }
        }
        for (let i: f64 = 0; i < 52; i++) {
            const a = f64(-Math.PI) / f64(2) + R.range(-1.25, 1.25), sp = R.range(60, 230);
            bits.add($Bit6(R.chance(0.15) ? CHUNK : SHARD, R.range(-3, 3), -R.range(1, 10), cos(a) * sp, sin(a) * sp, 0.85, 0.6, 0.32, R.range(0.6, 1.2), R.range(0, TAU), R.range(-22, 22), R.range(1.2, 3), C[i32(ri(R, 4, 7))], [C[i32(1)], C[i32(3)], C[i32(4)], C[i32(6)], C[i32(7)]]));
        }
        for (let i: f64 = 0; i < 10; i++) {
            const s = R.sign();
            ps.spawn(VAPOUR, s * R.range(0, 8), -R.range(1, 6), s * R.range(25, 90), -R.range(2, 14), R.range(0.6, 1.1), C[i32(6)], R.range(2.2, 3.8));
        }
        for (let i: f64 = 0; i < 12; i++)
            ps.spawn(FLAKE, R.range(-6, 6), -R.range(2, 16), R.range(-70, 70), -R.range(30, 110), R.range(1, 1.5), R.chance(0.6) ? WHITE : C[i32(6)], R.range(0.5, 1.5));
        for (let i: f64 = 0; i < 6; i++)
            ps.spawn(STAR, R.range(-24, 24), -R.range(4, 34), R.range(-10, 10), -R.range(4, 14), R.range(0.4, 0.8), R.chance(0.5) ? WHITE : C[i32(6)], R.range(1, 2.2));
    }
    if (landed && t < IMPACT + 0.9 && R.chance(0.08) && bits.list.length) {
        const b = pick(R, bits.list);
        ps.spawn(STAR, b.x, b.y - 1, 0, -3, R.range(0.2, 0.4), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.6, 1.4));
    }
    ps.update(dt);
    bits.update(dt);
    panes.update(dt);
    lights.update(dt);
    trim(ps.list,t,DURATION);trim(bits.list,t,DURATION);trim(panes.list,t,DURATION);
}

