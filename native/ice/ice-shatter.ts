// Pinned pixelfx ice-shatter, live crack walks and independently simulated panes. MIT/Hugo Duprez.
import {p,P,palette,Rng,WHITE,TAU,clamp,smooth,round,sin,cos,pow,hypot,rand,ri} from './core';
import {pick,poly,outBack,seg,sparkle,flare,trim} from './lib';
import {Polygon,Cracks,points,centroid,translate,inPoly,splitPoly,fractures,drawFractures} from './vlib';
import {Particles,Lights,SPARK,VAPOUR,DUST,FLAKE,STAR} from './sim';
import {Bits,Bit,bit,SHARD,CHUNK} from './bits';
import {Panes,Pane} from './panes';
import {Simulation,advance} from '../fire/timeline';
const HIT:f64=.26,CRACK2:f64=.4,SHIVER:f64=.54,FLASH:f64=.62,BURST:f64=.68,DURATION:f64=2.8;
const FRONT:Polygon=[[-16,0],[-16,-28],[12,-28],[12,0]],TOP:Polygon=[[-16,-28],[-8,-34],[20,-34],[12,-28]],SIDE:Polygon=[[12,0],[12,-28],[20,-34],[20,-6]],SIL:Polygon=[[-16,0],[-16,-28],[-8,-34],[20,-34],[20,-6],[12,0]],PLANE:Polygon=[[-16,-21],[-5,-28],[3,-13],[-16,-9]],SHADE:Polygon=[[5,-28],[12,-28],[12,-10]],HIT_AT:Array<f64>=[-16,-15];
class Scuff{t:f64=0;constructor(public x:f64){}}
let C:Array<u32>=[],R:Rng=new Rng(),ps:Particles=new Particles(R,[]),bits:Bits=new Bits(),lights:Lights=new Lights(),panes:Panes=new Panes(),scuffs:Array<Scuff>=[],veins:Polygon=[],bubbles:Polygon=[],cracks:Cracks=[],cracks2:Cracks=[],t:f64=0,struck:bool=false,burst:bool=false,wave2:bool=false,white:bool=false;
function splinter(x:f64,y:f64,vx:f64,n:i32):void{for(let i=0;i<n;i++)bits.add(bit(SHARD,x+R.range(-2,2),y-1,vx*.6+R.range(-35,45),-R.range(30,100),.8,.6,.35,R.range(.4,.8),R.range(0,TAU),R.range(-18,18),R.range(1.2,2.4),C[ri(R,4,7)]));}
function onLand(q:Pane,x:f64,y:f64,v:f64):void{if(v<100)return;ps.spawn(VAPOUR,x,y-1,q.vx*.3+R.range(-15,15),-R.range(2,10),R.range(.4,.7),C[6],R.range(1.6,2.8));splinter(x,y,q.vx,2);if(R.chance(.3))ps.spawn(STAR,x,y-3,0,-5,R.range(.2,.4),WHITE,R.range(.8,1.6));}
function onSkid(q:Pane,x:f64,y:f64):void{if(R.chance(.5))scuffs.push(new Scuff(round(x+R.range(-1,1))));}
function onCrumble(q:Pane):void{splinter(q.x,0,q.vx,3);ps.spawn(VAPOUR,q.x,-1,R.range(-10,14),-R.range(2,6),R.range(.4,.7),C[6],R.range(1.2,2));}
function inside(x:f64,y:f64):bool{return inPoly(SIL,x,y);}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.haze=C[5];bits=new Bits();lights=new Lights();panes=new Panes();panes.onLand=onLand;panes.onSkid=onSkid;panes.onCrumble=onCrumble;scuffs=[];veins=[];bubbles=[];for(let k=0;k<3;k++){let x=R.range(-12,8),y=R.range(-24,-6),a=R.range(0,TAU);for(let i=0;i<9;i++){a+=R.range(-.6,.6);x+=cos(a)*1.5;y+=sin(a)*1.2;if(x< -14||x>10||y< -26||y> -2)break;veins.push([Math.floor(x),Math.floor(y)]);}}for(let k=0;k<5;k++)bubbles.push([ri(R,-12,8),ri(R,-23,-4),R.chance(.4)?1:0]);cracks=fractures(R,inside,-15,-15,4,8,-.9,1.9);cracks2=fractures(R,inside,-15,-15,6,18,-1.3,2.7,.16);t=0;struck=false;burst=false;wave2=false;white=false;}
function jolt():f64{return t>=HIT&&t<HIT+.05?2:t>=HIT+.05&&t<HIT+.12?1:t>=SHIVER&&t<FLASH?(i32(Math.floor(t*40))%2?1:0):0;}
let jx:f64=0,sweep:f64=0;
function frontColor(x:f64,y:f64):u32{const lx=x-jx,d=lx+y*.8;if(abs(d-sweep)<1.3&&y< -6)return WHITE;if(y< -9&&(abs(d+21)<1.1||abs(d+16.5)<.6))return C[6];if(((abs(lx+7.5)<.5&&y< -6)||(abs(y+5.5)<.5&&lx> -8))&&(Math.floor(lx)+Math.floor(y))%2==0)return C[5];if(inPoly(PLANE,lx,y))return y< -25.5?C[6]:C[5];if(inPoly(SHADE,lx,y))return C[3];return y< -25.5?C[5]:y< -8?C[4]:y< -2.5?C[3]:C[2];}
function topColor(x:f64,y:f64):u32{return y> -29.5?C[7]:y< -32.5?C[5]:rand(Math.floor(x),Math.floor(y),3)<.08?C[7]:C[6];}
function sideColor(x:f64,y:f64):u32{const lx=x-jx;return lx<13.5?C[3]:abs(lx-16.5)<.6&&y< -8?C[3]:y>(lx-12)*-.75-3?C[1]:C[2];}
function E(x0:f64,y0:f64,x1:f64,y1:f64,c:u32):void{p.line(x0+jx,y0,x1+jx,y1,c);}
function drawBlock():void{if(t>=BURST)return;jx=jolt();sweep=-40+70*seg(t,.04,.3);poly(points(translate([[-17,1],[-17,-28.5],[-8.3,-35.2],[21,-35.2],[21,-5.6],[12.5,1]],jx,0)),C[0]);if(t>=FLASH){poly(points(translate(SIL,jx,0)),WHITE);return;}poly(points(translate(FRONT,jx,0)),0,1,frontColor);poly(points(translate(TOP,jx,0)),0,1,topColor);poly(points(translate(SIDE,jx,0)),0,1,sideColor);for(let i=0;i<veins.length;i++)p.px(veins[i][0]+jx,veins[i][1],C[5]);for(let i=0;i<bubbles.length;i++){const q=bubbles[i];p.px(q[0]+jx,q[1],C[6]);if(q[2]){p.px(q[0]+jx+1,q[1],C[5]);p.px(q[0]+jx,q[1]+1,C[5]);}}E(-16,-28,12,-28,WHITE);E(-16,-28,-8,-34,C[6]);E(-8,-34,20,-34,C[5]);E(12,-28,20,-34,C[7]);E(-16,-1,-16,-28,C[5]);E(12,-1,12,-28,C[6]);E(20,-6,20,-34,C[3]);E(13,-1,20,-6,C[1]);if(t>=HIT)drawFractures(cracks,(t-HIT)*170,C,jx);if(t>=CRACK2)drawFractures(cracks2,(t-CRACK2)*200,C,jx);}
function drawFloor():void{const out=1-smooth(BURST+.6,BURST+1.5,t);if(out>0)for(let x:f64=-22;x<=26;x++){const d=abs(x-2)/24,h=rand(x,41),a=out*clamp((1.1-d)/.25);if(a<=0)continue;p.dot(x,0,h<.35?WHITE:C[6],a);if(h<.4&&(x< -16||x>20))p.dot(x,-1,C[5],a);for(let j:f64=1;j<=1+round(rand(x,7)*3*(1-d));j++)p.dot(x,j,j<2?C[5]:C[4],a*(1-j/5));}for(let i=0;i<scuffs.length;i++){const s=scuffs[i],a=1-s.t/.9;if(a>0){p.dot(s.x,0,s.t<.15?WHITE:C[6],a);p.dot(s.x,1,C[4],a*.6);}}}
function chop(pts:Polygon,max:f64,depth:i32):Array<Polygon>{const c=centroid(pts);if(c.area<max||depth>4)return [pts];const split=splitPoly(pts,c.x+R.range(-1,1),c.y+R.range(-1,1),R.range(0,Math.PI)),out:Array<Polygon>=[];for(let i=0;i<split.length;i++){const raw=chop(split[i],max,depth+1);for(let j=0;j<raw.length;j++)out.push(raw[j]);}return out;}
function explode():void{const faces:Array<Polygon>=[FRONT,TOP,SIDE],tones:StaticArray<f64>=[.6,1,.3],maxs:StaticArray<f64>=[46,40,46];for(let k=0;k<3;k++){const parts=chop(faces[k],maxs[k],0),tone=tones[k];for(let i=0;i<parts.length;i++){const part=parts[i],m=centroid(part),dx=m.x-HIT_AT[0],dy=m.y-HIT_AT[1],d=hypot(dx,dy)||1,sp=R.range(50,150)*(.7+.3*(1-d/40)),q=new Pane();q.pts=points(translate(part,-m.x,-m.y));q.x=m.x;q.y=m.y;q.vx=(dx/d)*sp*.9+R.range(40,110);q.vy=(dy/d)*sp*.4-R.range(60,200);q.va=R.range(-10,10);q.f=R.range(-.9,.9);q.vf=R.range(-7,7);q.tone=tone;q.lit=tone;q.g=.9;q.drag=.5;q.bounce=.38;q.solid=true;q.brittle=3;q.crumble=R.range(.25,.6);q.life=R.range(1.5,1.9);panes.add(q);}}for(let i=0;i<46;i++){const x=R.range(-15,19),y=-R.range(1,33),dx=x-HIT_AT[0],dy=y-HIT_AT[1],d=hypot(dx,dy)||1,sp=R.range(60,200);if(!inside(x,y))continue;bits.add(bit(R.chance(.15)?CHUNK:SHARD,x,y,(dx/d)*sp*.8+R.range(20,90),(dy/d)*sp*.4-R.range(60,240),.85,.6,.32,R.range(.8,1.4),R.range(0,TAU),R.range(-22,22),R.range(1.2,3.4),C[ri(R,4,7)],[C[1],C[3],C[4],C[6],C[7]]));}for(let i=0;i<9;i++)ps.spawn(VAPOUR,R.range(-6,18),-R.range(1,6),R.range(10,130),-R.range(2,12),R.range(.6,1.1),C[6],R.range(2.2,3.8));for(let i=0;i<5;i++)ps.spawn(DUST,R.range(-6,16),-R.range(1,4),R.range(30,110),-R.range(2,8),R.range(.5,.9),C[5],R.range(1.6,2.8));for(let i=0;i<4;i++)ps.spawn(VAPOUR,R.range(-8,18),-R.range(8,28),R.range(-10,50),-R.range(8,24),R.range(.6,1),C[6],R.range(2.6,4));for(let i=0;i<16;i++){const a=R.range(-Math.PI*.9,-.1),sp=R.range(40,140);ps.spawn(FLAKE,R.range(-8,16),-R.range(6,28),cos(a)*sp+20,sin(a)*sp,R.range(1,1.6),R.chance(.6)?WHITE:C[6],R.range(.5,1.6));}for(let i=0;i<7;i++)ps.spawn(STAR,R.range(-14,40),-R.range(4,40),R.range(-8,16),-R.range(4,16),R.range(.4,.8),R.chance(.5)?WHITE:C[6],R.range(1,2.4));lights.add(2,-17,64,WHITE,.85,.14);lights.add(16,-18,86,C[4],.5,.55);}
function draw():void{drawFloor();ps.draw(1);drawBlock();const h=t-HIT;if(h>=0&&h<.2){sparkle(HIT_AT[0]-1,HIT_AT[1],9*outBack(Math.min(1,h/.04))*(1-h/.2),C[6],C[4],.7);if(h<.08)flare(HIT_AT[0]-1,HIT_AT[1],14*(1-h/.08),1-h/.08,C);}const k=1-smooth(BURST,BURST+.4,t),crk=smooth(HIT,FLASH,t);if(k>0){p.glow(2,-17,34,C[4],(.16+.22*crk)*k);p.glow(2,-2,30,C[4],.14*k);}if(t>=FLASH&&t<BURST+.12)flare(2,-17,26*(1-clamp((t-FLASH)/.18)),1-clamp((t-FLASH)/.18),C);panes.draw(C);bits.draw();ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function $Bit0(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit1(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function update(dt:f64):void {
    t += dt;
    // the hit: a flash on the left face, chips and sparks thrown back, the block jolts
    if (!struck && t >= HIT) {
        struck = true;
        lights.add(HIT_AT[i32(0)], HIT_AT[i32(1)], 24, WHITE, 0.6, 0.08);
        lights.add(HIT_AT[i32(0)] + 6, HIT_AT[i32(1)], 40, C[i32(5)], 0.4, 0.3);
        for (let i: f64 = 0; i < 12; i++) {
            const a = Math.PI + R.range(-0.9, 0.9), sp = R.range(50, 120);
            ps.spawn(SPARK, HIT_AT[i32(0)] - 1, HIT_AT[i32(1)], cos(a) * sp, sin(a) * sp - 40, R.range(0.15, 0.4));
        }
        for (let i: f64 = 0; i < 6; i++) {
            const a = Math.PI + R.range(-1, 0.8), sp = R.range(40, 100);
            bits.add($Bit0(SHARD, HIT_AT[i32(0)] - 1, HIT_AT[i32(1)] + R.range(-2, 2), cos(a) * sp, sin(a) * sp - 60, 0.85, 0.6, 0.3, R.range(0.5, 0.9), R.range(0, TAU), R.range(-20, 20), R.range(1.2, 2.4), C[i32(ri(R, 5, 7))]));
        }
    }
    if (!wave2 && t >= CRACK2) {
        wave2 = true;
        lights.add(0, -16, 36, C[i32(6)], 0.35, 0.15);
        for (let i: f64 = 0; i < 3; i++)
            bits.add($Bit1(SHARD, R.range(-14, 18), -R.range(4, 30), R.range(-30, 30), -R.range(10, 50), 0.85, 0.6, 0.3, R.range(0.4, 0.7), R.range(0, TAU), R.range(-20, 20), R.range(1, 2), C[i32(ri(R, 5, 7))]));
    }
    if (!white && t >= FLASH) {
        white = true;
        lights.add(2, -17, 44, WHITE, 0.7, 0.08);
    }
    if (!burst && t >= BURST) {
        burst = true;
        explode();
    }
    // glints wink on the settling debris
    if (burst && t < BURST + 1 && R.chance(0.08) && bits.list.length) {
        const b = pick(R, bits.list);
        ps.spawn(STAR, b.x, b.y - 1, 0, -3, R.range(0.2, 0.4), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.6, 1.5));
    }
    for (let i = scuffs.length - 1; i >= 0; i--)
        if ((scuffs[i32(i)].t += dt) > 0.9)
            scuffs.splice(i, 1);
    ps.update(dt);
    bits.update(dt);
    panes.update(dt);
    lights.update(dt);
    trim(ps.list,t,DURATION);trim(bits.list,t,DURATION);trim(panes.list,t,DURATION);
}

