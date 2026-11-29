// Pinned pixelfx ice-spikes, pure spell, live split polygons and shard physics. MIT/Hugo Duprez.
import {p,P,palette,Rng,WHITE,TAU,clamp,smooth,round,sin,cos,pow,exp,hypot,atan2,rand,ri} from './core';
import {pick,blade,outBack,seg,sparkle,trim} from './lib';
import {Polygon,points,translate,splitPoly} from './vlib';
import {Particles,Lights,STREAK,VAPOUR,FLAKE,STAR} from './sim';
import {Bits,Bit,bit,SHARD,CHUNK} from './bits';
import {Panes,Pane} from './panes';
import {Simulation,advance} from '../fire/timeline';
const START:f64=.04,RUN:f64=.44,SHIMMER:f64=.74,TREMBLE:f64=1.2,FLASH:f64=1.36,SHATTER:f64=1.42,MELT:f64=1.75,DURATION:f64=3;
class Blade{dx:f64=0;h:f64=0;w:f64=0;lean:f64=0;back:bool=false;delay:f64=0;jag:f64=-1;main:bool=false;}
class Cluster{x:f64=0;q:f64=0;H:f64=0;W:f64=0;blades:Array<Blade>=[];main:Blade=new Blade();t0:f64=0;up:bool=false;}
class Pose{constructor(public g:f64,public x:f64,public tx:f64,public ty:f64,public white:bool){}}
let C:Array<u32>=[],R:Rng=new Rng(),REACH:f64=0,ps:Particles=new Particles(R,[]),bits:Bits=new Bits(),lights:Lights=new Lights(),panes:Panes=new Panes(),clusters:Array<Cluster>=[],crest:Cluster=new Cluster(),t:f64=0,broke:bool=false,trembled:bool=false;
function splinter(x:f64,y:f64,vx:f64,n:i32):void{for(let i=0;i<n;i++)bits.add(bit(SHARD,x+R.range(-2,2),y-1,vx*.5+R.range(-45,45),-R.range(30,100),.8,.6,.35,R.range(.4,.75),R.range(0,TAU),R.range(-18,18),R.range(1.2,2.4),C[ri(R,4,7)]));}
function onCrumble(q:Pane):void{splinter(q.x,0,0,3);ps.spawn(VAPOUR,q.x,-1,R.range(-12,12),-R.range(2,8),R.range(.4,.7),C[6],R.range(1.4,2.2));}
function onLand(q:Pane,x:f64,y:f64,v:f64):void{if(v<110)return;ps.spawn(VAPOUR,x,y-1,R.range(-20,20),-R.range(2,8),R.range(.4,.7),C[6],R.range(1.4,2.4));splinter(x,y,q.vx,3);if(R.chance(.3))ps.spawn(STAR,x,y-2,0,-5,R.range(.2,.4),WHITE,R.range(.8,1.6));}
function front(tt:f64):f64{return REACH*(1-pow(1-seg(tt,START,START+RUN),1.7));}
function reachedAt(x:f64):f64{return START+RUN*(1-pow(1-clamp(x/REACH),1/1.7));}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));REACH=P[7];ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.haze=C[5];bits=new Bits();lights=new Lights();panes=new Panes();panes.onLand=onLand;panes.onCrumble=onCrumble;clusters=[];t=0;broke=false;trembled=false;for(let x:f64=10;x<REACH-2;x+=R.range(20,26)){const q=x/REACH,H=P[6]*(.28+.72*exp(-pow((q-.64)/.3,2)))*R.range(.88,1.06),W=clamp(H*.36,5,14),lean=H*R.range(.2,.34),b0=new Blade();b0.dx=W*R.range(.35,.6);b0.h=H*R.range(.5,.7);b0.w=W*.7;b0.lean=H*R.range(.4,.6);b0.back=true;b0.delay=R.range(.02,.05);b0.jag=R.chance(.5)?R.range(.35,.6):-1;const b1=new Blade();b1.h=H;b1.w=W;b1.lean=lean;b1.jag=R.chance(.7)?R.range(.32,.58):-1;b1.main=true;const list:Array<Blade>=[b0,b1];if(H>14){const b=new Blade();b.dx=-W*R.range(.35,.55);b.h=H*R.range(.24,.4);b.w=W*.55;b.lean=-H*R.range(0,.12);b.delay=R.range(.03,.07);list.push(b);}const c=new Cluster();c.x=x;c.q=q;c.H=H;c.W=W;c.blades=list;c.main=list[1];c.t0=reachedAt(x)+.012;clusters.push(c);}crest=clusters[0];for(let i=1;i<clusters.length;i++)if(clusters[i].H>crest.H)crest=clusters[i];}
function pose(c:Cluster,b:Blade):Pose{const g=outBack(clamp((t-c.t0-b.delay)/.09),2.2),x=c.x+b.dx;return new Pose(g,x,x+b.lean*g,-b.h*g,t-c.t0-b.delay<.03||(t>=FLASH&&t<SHATTER));}
function drawClusters():void{if(t>=SHATTER)return;for(let pass=0;pass<3;pass++)for(let i=0;i<clusters.length;i++){const c=clusters[i];if(t<c.t0)continue;const jx=t>=TREMBLE&&t<FLASH?((i32(Math.floor(t*40)+round(c.x)))%2?1:0):0;for(let j=0;j<c.blades.length;j++){const b=c.blades[j];if((pass==0)!=b.back||(pass==1)!=b.main)continue;const s=pose(c,b);if(s.g<=0)continue;const gl=(t-SHIMMER-c.q*.34)/.2;blade(s.x+jx,0,s.tx+jx,s.ty,b.w,C,1,s.white,gl>=0&&gl<=1?gl:-1,b.jag,b.back?1:0);}if(pass==2){const pop=clamp(1-(t-c.t0)/.15),wh=t>=FLASH;p.glow(c.x+c.main.lean*.4,-c.H*.45,c.H*.9+10,C[4],(.16+.42*pop+(wh?.4:0))*(.85+.15*sin(t*3+c.x)));if(pop>0)p.glow(c.x,-2,14,WHITE,.55*pop);}}}
function drawFrost():void{const fr=front(t);for(let x:f64=-3;x<=Math.min(fr,REACH+6);x++){const q=clamp(x/REACH),age=t-reachedAt(Math.max(0,x)),a=1-smooth(MELT+q*.35,MELT+q*.35+.6,t);if(a<=0||age<0)continue;const h=rand(x,17),grow=smooth(0,.3,age),head=fr-x<3&&fr<REACH;p.dot(x,0,head||age<.06||h<.3?WHITE:C[6],a);const L=h<.45?round(grow*(1+rand(x,5)*2.6)):0;for(let j:f64=1;j<=L;j++)p.dot(x,-j,j==L?WHITE:C[5],a);if(L>1&&rand(x,9)<.5)p.dot(x+1,-L+1,C[6],a);const D=grow*(2+rand(x,11)*4)*(1-q*.3);for(let j:f64=1;j<=D;j++)p.dot(x,j,rand(x*31+j,7)<.06?WHITE:j<2?C[5]:j<4?C[4]:C[3],a*(1.1-j/(D+1)));if(head)p.dot(x,-1,WHITE);}if(fr<REACH&&t>START){p.glow(fr,-2,16,C[6],.6);p.glow(fr,-1,7,WHITE,.6);}}
function breakBlade(c:Cluster,b:Blade):void{const s=pose(c,b),ax=s.tx-s.x,ay=s.ty,L=hypot(ax,ay)||1,nx=-ay/L,ny=ax/L,hw=b.w/2,tri:Polygon=[[s.x-nx*hw,-ny*hw],[s.tx,s.ty],[s.x+nx*hw,ny*hw]],ang=atan2(ay,ax)+Math.PI/2;let parts:Array<Polygon>=[tri];if(b.h>9)parts=splitPoly(tri,s.x+ax*.4,ay*.4,ang);if(b.h>22){const out:Array<Polygon>=[];for(let i=0;i<parts.length;i++){const q=parts[i];let cut=false;for(let j=0;j<q.length;j++)if(q[j][1]<ay*.5)cut=true;const split=cut?splitPoly(q,s.x+ax*.72,ay*.72,ang):[q];for(let j=0;j<split.length;j++)out.push(split[j]);}parts=out;}for(let i=0;i<parts.length;i++){const part=parts[i];let mx:f64=0,my:f64=0;for(let j=0;j<part.length;j++){mx+=part[j][0];my+=part[j][1];}mx/=part.length;my/=part.length;const up=clamp(-my/40),q=new Pane();q.pts=points(translate(part,-mx,-my));q.x=mx;q.y=my;q.vx=R.range(-25,60);q.vy=-R.range(40,130)*(.5+up);q.va=R.range(-8,8);q.f=R.range(-.7,.7);q.vf=R.range(-6,6);q.lit=b.back?.45:.75;q.g=.9;q.drag=.6;q.bounce=.3;q.solid=true;q.ridge=atan2(ay,ax);q.brittle=b.h>30?2:1;q.crumble=R.range(.12,.4);q.life=R.range(1,1.4);panes.add(q);}for(let i:f64=0;i<2+b.h/7;i++){const u=R.next();bits.add(bit(R.chance(.15)?CHUNK:SHARD,s.x+ax*u+R.range(-1.5,1.5),ay*u,R.range(-60,90),-R.range(60,230),.9,.6,.3,R.range(.7,1.3),R.range(0,TAU),R.range(-20,20),R.range(1.2,3.2),C[ri(R,4,7)],[C[1],C[3],C[4],C[6],C[7]]));}}
function draw():void{drawFrost();ps.draw(1);drawClusters();const k=(1-smooth(MELT,MELT+.9,t))*smooth(START,START+.3,t),fr=front(t);for(let i=0;i<6;i++)p.glow((fr*(f64(i)+.5))/6,-3,26,C[4],.15*k);if(t>=FLASH&&t<SHATTER+.1)for(let i=0;i<clusters.length;i++){const c=clusters[i];sparkle(c.x+c.main.lean,-c.H,6*(1-clamp((t-FLASH)/.16)),C[6],C[4],.4);}panes.draw(C);bits.draw();ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function $Bit1(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit3(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function update(dt:f64):void {
    t += dt;
    // the cast: a puff and a spray where the line starts
    if (t - dt <= START && t > START) {
        for (let i: f64 = 0; i < 4; i++)
            ps.spawn(VAPOUR, R.range(0, 6), -R.range(0, 3), R.range(10, 60), -R.range(2, 12), R.range(0.4, 0.7), C[i32(6)], R.range(2, 3.2));
        lights.add(4, -4, 26, C[i32(5)], 0.6, 0.25);
    }
    // the running front throws frost: streaks along the floor, motes, vapour
    const fr = front(t);
    if (t > START && fr < REACH - 1) {
        if (R.chance(0.5))
            ps.spawn(STREAK, fr - R.range(4, 12), -R.range(1, 3), R.range(40, 80), -R.range(0, 6), R.range(0.08, 0.14), R.chance(0.5) ? C[i32(6)] : WHITE);
        if (R.chance(0.3))
            ps.spawn(FLAKE, fr, -1, R.range(10, 50), -R.range(20, 70), R.range(0.5, 0.9), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.2));
        if (R.chance(0.12))
            ps.spawn(VAPOUR, fr, -R.range(0, 3), R.range(20, 60), -R.range(2, 10), R.range(0.4, 0.7), C[i32(6)], R.range(1.6, 2.8));
    }
    {
        for (let $index0: i32 = 0; $index0 < clusters.length; $index0++) {
            const c = clusters[$index0];
            if (c.up || t < c.t0)
                continue;
            c.up = true;
            // each cluster bursts up: shards sprayed forward, a puff, motes, a glint at the tip once it stands
            const big = c == crest, n = 3 + round(f64(c.H) / f64(8));
            for (let i: f64 = 0; i < n; i++) {
                const a = f64(-Math.PI) / f64(2) + R.range(-1.1, 1.0), sp = R.range(60, 190) * (0.45 + f64(c.H) / f64(44));
                bits.add($Bit1(SHARD, c.x + R.range(-3, 3), -1, cos(a) * sp + 25, sin(a) * sp, 0.8, 0.6, 0.3, R.range(0.6, 1.1), R.range(0, TAU), R.range(-18, 18), R.range(1.2, 3), C[i32(ri(R, 5, 7))]));
            }
            ps.spawn(VAPOUR, c.x, -1, R.range(-10, 40), -R.range(2, 10), R.range(0.5, 0.9), C[i32(6)], R.range(2.2, 3.4) * (0.6 + f64(c.H) / f64(60)));
            for (let i: f64 = 0; i < 2; i++)
                ps.spawn(FLAKE, c.x + R.range(-4, 4), -R.range(2, c.H * 0.5), R.range(-20, 40), -R.range(20, 60), R.range(0.6, 1.1), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.3));
            if (c.H > 16)
                ps.spawn(STAR, c.x + c.main.lean, -c.H * 0.96, 0, -4, R.range(0.3, 0.5), WHITE, R.range(1.4, 2.6), 0.08);
            lights.add(c.x, -c.H * 0.4, 16 + c.H * 0.6, C[i32(5)], 0.5, 0.18);
            if (big) {
                lights.add(c.x, -c.H * 0.5, 54, WHITE, 0.5, 0.14);
                for (let i: f64 = 0; i < 4; i++)
                    ps.spawn(VAPOUR, c.x + R.range(-6, 6), -R.range(0, 4), R.range(-40, 60), -R.range(4, 16), R.range(0.6, 1), C[i32(6)], R.range(3, 4.5));
            }
        }
    }
    // while they stand: glints wink on the blades
    if (t > START + RUN && t < TREMBLE && R.chance(0.09)) {
        const c = pick(R, clusters), b = pick(R, c.blades), s = pose(c, b), u = R.range(0.3, 0.95);
        ps.spawn(STAR, s.x + (s.tx - s.x) * u, s.ty * u, 0, -3, R.range(0.25, 0.5), R.chance(0.6) ? WHITE : C[i32(6)], R.range(0.6, 2));
    }
    // they shiver: chips fall
    if (!trembled && t >= TREMBLE) {
        trembled = true;
        {
            for (let $index2: i32 = 0; $index2 < clusters.length; $index2++) {
                const c = clusters[$index2];
                for (let i: f64 = 0; i < 2; i++)
                    bits.add($Bit3(SHARD, c.x + R.range(-4, 4), -R.range(4, c.H * 0.8), R.range(-20, 20), -R.range(0, 30), 0.8, 0.5, 0.3, R.range(0.3, 0.6), R.range(0, TAU), R.range(-18, 18), R.range(1, 1.8), C[i32(ri(R, 5, 7))]));
            }
        }
    }
    if (!broke && t >= SHATTER) {
        broke = true;
        {
            for (let $index4: i32 = 0; $index4 < clusters.length; $index4++) {
                const c = clusters[$index4];
                {
                    for (let $index5: i32 = 0; $index5 < c.blades.length; $index5++) {
                        const b = c.blades[$index5];
                        breakBlade(c, b);
                    }
                }
                for (let i: f64 = 0; i < 2; i++)
                    ps.spawn(VAPOUR, c.x + R.range(-6, 6), -R.range(1, 8), R.range(-30, 50), -R.range(4, 18), R.range(0.6, 1.1), C[i32(6)], R.range(2.4, 4) * (0.7 + f64(c.H) / f64(60)));
                if (R.chance(0.7))
                    ps.spawn(STAR, c.x + R.range(-6, 6), -R.range(4, c.H), R.range(-10, 10), -R.range(6, 20), R.range(0.4, 0.8), R.chance(0.5) ? WHITE : C[i32(6)], R.range(1, 2.2));
                for (let i: f64 = 0; i < 2; i++)
                    ps.spawn(FLAKE, c.x + R.range(-6, 6), -R.range(4, c.H), R.range(-30, 60), -R.range(30, 90), R.range(0.9, 1.5), R.chance(0.6) ? WHITE : C[i32(6)], R.range(0.5, 1.5));
                lights.add(c.x, -c.H * 0.5, 22 + c.H, WHITE, 0.45, 0.12);
            }
        }
        for (let i: f64 = 0; i < 5; i++)
            lights.add(f64((REACH * (i + 0.5))) / f64(5), -18, 40, C[i32(4)], 0.4, 0.5);
    }
    // the shatter's dust settles; glints on the debris
    if (broke && t < SHATTER + 0.8 && R.chance(0.1) && bits.list.length) {
        const b = pick(R, bits.list);
        ps.spawn(STAR, b.x, b.y - 1, 0, -3, R.range(0.2, 0.4), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.6, 1.5));
    }
    ps.update(dt);
    bits.update(dt);
    panes.update(dt);
    lights.update(dt);
    trim(ps.list,t,DURATION);trim(bits.list,t,DURATION);trim(panes.list,t,DURATION);
}

