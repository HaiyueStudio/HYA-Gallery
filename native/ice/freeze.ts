// Pinned pixelfx freeze. Runtime silhouette flood, thirteen glass facets and fracture physics. MIT/Hugo Duprez.
import {p,P,palette,Rng,WHITE,TAU,clamp,smooth,round,sin,cos,pow,hypot,atan2,rand,ri,mix} from './core';
import {Point,pick,outBack,inQuad,outQuad,seg,sparkle,flare,trim} from './lib';
import {Polygon,Cracks,points,centroid,translate,inPoly,splitPoly,fractures,drawFractures} from './vlib';
import {Particles,Lights,STREAK,VAPOUR,FLAKE,STAR} from './sim';
import {Bits,Bit,bit,SHARD,DRIP} from './bits';
import {Panes,Pane} from './panes';
import {Simulation,advance} from '../fire/timeline';
import {ACTOR} from './freeze-input';
const SNAP:f64=.16,SEAL:f64=.6,CRACK:f64=2.2,CRACK2:f64=2.34,FLASH:f64=2.46,BURST:f64=2.52,THAW:f64=.36,REACH:f64=38,DURATION:f64=4;
const CLIMB:Array<f64>=[.14,.62],CORE:Array<f64>=[0,-21],X0:i32=-18,X1:i32=18,Y0:i32=-53,Y1:i32=0,BW:i32=36;
const VERTS:Polygon=[[-15,0],[-17,-10],[-17,-31],[-12,-45],[-6,-42],[0,-52],[6,-43],[12,-47],[17,-30],[16,-9],[14,0],[-6,-36],[6,-35],[-9,-21],[3,-25],[9,-13],[-5,-8],[2,0],[0,-40]],OUTLINE:Polygon=VERTS.slice(0,11);
const facetIndices:Array<Array<i32>>=[[0,1,16,17],[16,15,17],[15,8,9,10,17],[1,2,13,16],[13,14,15,16],[12,8,15,14],[2,11,13],[11,12,14,13],[4,18,6,12,11],[12,6,7,8],[2,3,4,11],[5,6,18],[4,5,18]],facetLit:StaticArray<f64>=[.62,.42,.2,.74,.5,.28,.7,.58,.52,.4,.88,.66,1],facetAt:StaticArray<f64>=[0,.03,.05,.08,.1,.13,.15,.18,.2,.23,.25,.28,.31];
class Facet{c:Point=new Point(0,0);tint:u32=0;alpha:f64=0;d:f64=0;len:f64=0;g:f64=0;constructor(public pts:Polygon,public lit:f64,public at:f64){}}
class Edge{fs:Array<Facet>=[];outer:bool=false;lit:f64=0;floor:bool=false;at:f64=0;constructor(public a:Array<f64>,public b:Array<f64>){}}
class Feather{constructor(public x:f64,public y:f64,public dx:f64,public dy:f64,public L:f64,public at:f64){}}
class Actor{x:i32=0;y:i32=0;pixels:Uint32Array=new Uint32Array(0);constructor(public w:i32,public h:i32){this.x=load<i32>(ACTOR+24);this.y=load<i32>(ACTOR+28);this.pixels=new Uint32Array(w*h);for(let i=0;i<w*h;i++)this.pixels[i]=load<u32>(ACTOR+32+usize(i*4));}}
let C:Array<u32>=[],R:Rng=new Rng(),A:Actor=new Actor(1,1),W:i32=1,H:i32=1,N:i32=1,ps:Particles=new Particles(R,[]),bits:Bits=new Bits(),lights:Lights=new Lights(),panes:Panes=new Panes(),reach:Float32Array=new Float32Array(0),ice:Uint32Array=new Uint32Array(0),order:Array<i32>=[],feathers:Array<Feather>=[],fid:Int8Array=new Int8Array(0),FACETS:Array<Facet>=[],EDGES:Array<Edge>=[],cracks:Cracks=[],cracks2:Cracks=[],t:f64=0,formed:i32=0,sealed:bool=false,struck:i32=0,burst:bool=false,white:bool=false;
function on(x:i32,y:i32):bool{return x>=0&&y>=0&&x<W&&y<H&&A.pixels[y*W+x]!=0;}
function iceOf(c:u32):u32{const l=(.299*(c&255)+.587*((c>>8)&255)+.114*((c>>16)&255))/255;return C[i32(clamp(round(((l<.12?2:2+l*5.2)*7)/7),1,7))];}
function onLand(q:Pane,x:f64,y:f64,v:f64):void{for(let i=0;i<3;i++)bits.add(bit(SHARD,x+R.range(-2,2),y-1,q.vx*.6+R.range(-50,50),-R.range(30,100),.8,.6,.35,R.range(.4,.8),R.range(0,TAU),R.range(-18,18),R.range(1.2,2.4),C[ri(R,5,7)]));ps.spawn(VAPOUR,x,y-1,R.range(-25,25),-R.range(2,10),R.range(.4,.7),C[6],R.range(1.4,2.4));if(R.chance(.4))ps.spawn(STAR,x,y-2,0,-6,R.range(.2,.4),WHITE,R.range(.8,1.6));}
function inBlock(x:f64,y:f64):bool{return inPoly(OUTLINE,x,y);}
function at(x:i32,y:i32):i32{return x<X0||x>=X1||y<Y0||y>=Y1?-1:fid[(y-Y0)*BW+(x-X0)];}
function init():void{C=palette(16,8);R=new Rng(u32(P[1]));A=new Actor(load<i32>(ACTOR+16),load<i32>(ACTOR+20));W=A.w;H=A.h;N=W*H;ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.haze=C[5];bits=new Bits();lights=new Lights();panes=new Panes();panes.onLand=onLand;const dist=new Float32Array(N),rim=new Uint8Array(N),done=new Uint8Array(N),open:Array<i32>=[];dist.fill(Infinity);ice=new Uint32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!on(x,y))continue;const i=y*W+x;rim[i]=!on(x-1,y)||!on(x+1,y)||!on(x,y-1)?1:0;const up=!on(x-1,y)||!on(x,y-1),c=iceOf(A.pixels[i]);ice[i]=mix(up?C[i32(Math.min(7,C.indexOf(c)+1))]:c,C[6],.2);if(y==H-1||!on(x,y+1))if(y>=H-4){dist[i]=f32(R.range(0,1.5));open.push(i);}}const dirs:StaticArray<i32>=[1,0,-1,0,0,-1,0,1];while(open.length){let bi=0;for(let j=1;j<open.length;j++)if(dist[open[j]]<dist[open[bi]])bi=j;const i=open[bi];open[bi]=open[open.length-1];open.pop();if(done[i])continue;done[i]=1;const x=i%W,y=i/W;for(let k=0;k<8;k+=2){const nx=x+dirs[k],ny=y+dirs[k+1];if(!on(nx,ny))continue;const j=ny*W+nx,w=(rim[j]?.55:1)*(dirs[k+1]<0?1:1.3)+R.range(0,1.5);if(f64(dist[i])+w<dist[j]){dist[j]=f32(f64(dist[i])+w);open.push(j);}}}let maxD:f64=0;for(let i=0;i<N;i++)if(dist[i]<Infinity)maxD=Math.max(maxD,dist[i]);reach=new Float32Array(N);order=[];for(let i=0;i<N;i++)if(dist[i]<Infinity){reach[i]=f32(CLIMB[0]+(CLIMB[1]-CLIMB[0])*pow(f64(dist[i])/maxD,.85));order.push(i);}for(let i=1;i<order.length;i++){const v=order[i];let j=i-1;while(j>=0&&reach[v]<reach[order[j]]){order[j+1]=order[j];j--;}order[j+1]=v;}feathers=[];for(let j=0;j<order.length;j++){const i=order[j],x=i%W,y=i/W;if(!rim[i]||rand(i,P[1],3)>.42||y>H-3)continue;const dx=!on(x-1,y)?-1:!on(x+1,y)?1:rand(i,9)<.5?-1:1,dy=!on(x,y-1)?-1:rand(i,4)<.5?-1:0;feathers.push(new Feather(A.x+x+dx,A.y+y+dy,dx,dy,1+Math.floor(rand(i,7)*2.6),reach[i]+.04));}
 FACETS=[];for(let i=0;i<13;i++){const ids=facetIndices[i],pts:Polygon=[];for(let j=0;j<ids.length;j++)pts.push(VERTS[ids[j]]);FACETS.push(new Facet(pts,facetLit[i],SEAL+facetAt[i]));}fid=new Int8Array(BW*(Y1-Y0));fid.fill(-1);for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){if(!inBlock(x+.5,y+.5))continue;let f=-1;for(let k=0;k<FACETS.length;k++)if(inPoly(FACETS[k].pts,x+.5,y+.5)){f=k;break;}if(f<0){f=0;for(let k=0;k<FACETS.length;k++){const a=centroid(FACETS[k].pts),b=centroid(FACETS[f].pts);if(hypot(a.x-x,a.y-y)<hypot(b.x-x,b.y-y))f=k;}}fid[(y-Y0)*BW+(x-X0)]=i8(f);}for(let i=0;i<FACETS.length;i++){const F=FACETS[i];F.c=centroid(F.pts);F.tint=C[i32(3+round(F.lit*3))];F.alpha=.2+.24*F.lit;F.d=clamp((F.c.x+.55*F.c.y+36)/46);for(let j=0;j<F.pts.length;j++){const a=F.pts[j],b=F.pts[(j+1)%F.pts.length];F.len+=hypot(b[0]-a[0],b[1]-a[1]);}}EDGES=[];for(let i=0;i<FACETS.length;i++){const F=FACETS[i];for(let k=0;k<F.pts.length;k++){const a=F.pts[k],b=F.pts[(k+1)%F.pts.length];let found:Edge|null=null;for(let j=0;j<EDGES.length;j++){const e=EDGES[j];if((e.a==a&&e.b==b)||(e.a==b&&e.b==a)){found=e;break;}}if(!found){found=new Edge(a,b);EDGES.push(found);}found.fs.push(F);}}for(let i=0;i<EDGES.length;i++){const e=EDGES[i],a=e.a,b=e.b,c=e.fs[0].c;let nx=b[1]-a[1],ny=a[0]-b[0];if(nx*((a[0]+b[0])/2-c.x)+ny*((a[1]+b[1])/2-c.y)<0){nx=-nx;ny=-ny;}e.outer=e.fs.length==1;e.lit=(-nx*.55-ny*.84)/hypot(nx,ny);e.floor=a[1]==0&&b[1]==0;e.at=Infinity;for(let j=0;j<e.fs.length;j++)e.at=Math.min(e.at,e.fs[j].at);}cracks=fractures(R,inBlock,0,-21,3,9,-2.2,3.6);cracks2=fractures(R,inBlock,1,-23,6,16,NaN,TAU,.22);t=0;formed=0;sealed=false;struck=0;burst=false;white=false;}
function jolt():f64{return t>=CRACK&&t<CRACK+.06?1:t>=CRACK2&&t<FLASH?(i32(Math.floor(t*40))%2?1:-1):0;}
function floorFrost(out:f64):void{for(let x:f64=-REACH;x<=REACH;x++){const d=abs(x+.5)/REACH,arrive=SNAP*(1-d),age=t-arrive;if(age<0)continue;const a=out*clamp((1.12-d)/.2),g=smooth(0,.4,age),h=rand(x,31),s=x<0?-1:1;if(a<=0)continue;p.dot(x,0,age<.05||h<.3?WHITE:C[6],a);if(h<.55){const L=round(g*(1+rand(x,7)*3.4)*(1-d*.55));for(let j:f64=1;j<=L;j++)p.dot(x,-j,j==L?WHITE:C[5],a);if(L>=2)p.dot(x+s,-L+1,C[6],a);if(L>=4)p.dot(x-s,-L+2,C[5],a);}const D=g*(2+rand(x,11)*4)*(1-d*.5);for(let j:f64=1;j<=D;j++)p.dot(x,j,rand(x*13+j,5)<.07?WHITE:j<2?C[5]:j<4?C[4]:C[3],a*(1.05-j/(D+1)));}}
function drawCharacter():void{const thaw=t>=BURST?inQuad(seg(t,BURST,BURST+THAW))*(H+2)-2:-1;for(let j=0;j<order.length;j++){const i=order[j],age=t-reach[i];if(age<0)break;const x=i%W,y=i/W;if(y<thaw)continue;p.px(A.x+x,A.y+y,y<thaw+1.2&&t>=BURST?C[7]:age<.016?WHITE:age<.045?C[6]:ice[i]);if(age<.03)p.light(A.x+x,A.y+y,C[6],.3);}if(t>=BURST)return;for(let i=0;i<feathers.length;i++){const f=feathers[i],g=clamp((t-f.at)/.08);if(g<=0)continue;const L=round(f.L*g);for(let j:f64=0;j<L;j++)p.px(f.x+f.dx*j,f.y+f.dy*j,j==L-1?WHITE:C[6]);}}
function drawBlock():void{if(t>=BURST||t<SEAL-.08)return;const jx=jolt(),wh=t>=FLASH;for(let i=0;i<FACETS.length;i++){const F=FACETS[i];F.g=Math.max(0,Math.max(sin(Math.PI*clamp((t-1.12-F.d*.32)/.13)),sin(Math.PI*clamp((t-1.82-F.d*.32)/.13))))*(.35+.65*F.lit);}for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){const f=at(x,y);if(f<0)continue;const F=FACETS[f],age=t-F.at;if(age<0)continue;if(wh){p.px(x+jx,y,WHITE);continue;}if(age<.03){p.blend(x+jx,y,C[7],.55);continue;}const fresh=1-clamp((age-.03)/.1),g=F.g;p.blend(x+jx,y,fresh>.5||g>.5?C[6]:F.tint,F.alpha+.25*fresh+.15*g);if(g>.05)p.light(x+jx,y,C[5],.42*g);}for(let i=0;i<EDGES.length;i++){const e=EDGES[i];if(e.floor||t<e.at)continue;const a=e.a,b=e.b;let fresh=false;for(let j=0;j<e.fs.length;j++)if(t-e.fs[j].at<.1||e.fs[j].g>.6)fresh=true;if(e.outer&&e.lit<0&&!wh)p.line(a[0]+jx+1,a[1],b[0]+jx+1,b[1],C[1]);if(e.outer)p.glowLine(a[0]+jx,a[1],b[0]+jx,b[1],5,C[4],.1);p.line(a[0]+jx,a[1],b[0]+jx,b[1],wh?C[6]:fresh?WHITE:e.outer?(e.lit>.3?WHITE:e.lit>-.2?C[6]:C[4]):(a[1]+b[1])/2< -30?C[6]:C[5]);}for(let i=0;i<FACETS.length;i++){const F=FACETS[i],age=t-F.at;if(age<-.07||age>=0)continue;let left=((age+.07)/.07)*F.len;for(let k=0;k<F.pts.length&&left>0;k++){const a=F.pts[k],b=F.pts[(k+1)%F.pts.length],L=hypot(b[0]-a[0],b[1]-a[1]),v=Math.min(1,left/L);left-=L;p.line(a[0]+jx,a[1],a[0]+jx+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v,WHITE);if(v<1)p.glow(a[0]+jx+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v,6,C[6],.6);}}if(t>=CRACK&&!wh)drawFractures(cracks,(t-CRACK)*150,C,jx);if(t>=CRACK2&&!wh)drawFractures(cracks2,(t-CRACK2)*190,C,jx);}
function chop(pts:Polygon,depth:i32):Array<Polygon>{const c=centroid(pts);if(c.area<20||depth>2)return [pts];const split=splitPoly(pts,c.x,c.y,R.range(0,Math.PI)),out:Array<Polygon>=[];for(let i=0;i<split.length;i++){const raw=chop(split[i],depth+1);for(let j=0;j<raw.length;j++)out.push(raw[j]);}return out;}
function draw():void{const out=1-smooth(2.95,3.7,t);if(out>0)floorFrost(out);ps.draw(1);drawCharacter();drawBlock();const hold=smooth(CLIMB[0],SEAL,t)*(1-smooth(BURST,BURST+.6,t)),crk=smooth(CRACK,FLASH,t);if(hold>0){p.glow(0,-2,34,C[4],.22*hold*(.85+.15*sin(t*3)));p.glow(CORE[0],CORE[1]-4,40,C[3],(.22+.1*crk)*hold);}if(t>CLIMB[0]&&t<CLIMB[1])p.glow(0,-38*outQuad(seg(t,CLIMB[0],CLIMB[1])),18,C[5],.28);const top=FACETS[FACETS.length-1].at,g=t-top;if(g>0&&g<.3)sparkle(0,-52,8*outBack(Math.min(1,g/.06))*(1-g/.3),C[6],C[4],.6);if(t>=FLASH&&t<BURST+.16){const a=clamp((t-FLASH)/.22);flare(CORE[0],CORE[1],34*pow(1-a,1.4),1-a,C);}panes.draw(C);bits.draw();ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function randomBit():Bit{if(bits.list.length)return pick(R,bits.list);R.next();const b=new Bit();b.y=-10;return b;}
function $Bit2(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit3(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Pane6(pts:Polygon,x:f64,y:f64,vx:f64,vy:f64,a:f64,va:f64,f:f64,vf:f64,lit:f64,g:f64,drag:f64,brittle:i32,life:f64):Pane{const q=new Pane();q.pts=points(pts);q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.a=a;q.va=va;q.f=f;q.vf=vf;q.lit=lit;q.g=g;q.drag=drag;q.brittle=brittle;q.life=life;return q;}
function $Bit7(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit9(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit10(kind:i32,x:f64,y:f64,vy:f64,g:f64,life:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vy=vy;q.g=g;q.life=life;q.c=c;return q;}
function update(dt:f64):void {
    t += dt;
    // frost lines race in along the floor from both sides, vapour riding them
    if (t < SNAP) {
        const $items1: Array<f64> = [-1, 1];
        for (let $index0: i32 = 0; $index0 < $items1.length; $index0++) {
            const s = $items1[$index0];
            const x = s * REACH * (1 - f64(t) / f64(SNAP));
            if (R.chance(0.12))
                ps.spawn(VAPOUR, x, -R.range(0, 2), -s * R.range(40, 90), -R.range(0, 5), R.range(0.3, 0.5), C[i32(6)], R.range(1.4, 2.4));
            if (R.chance(0.45))
                ps.spawn(STREAK, x + s * R.range(0, 6), -R.range(1, 4), -s * R.range(50, 90), 0, R.range(0.1, 0.16), R.chance(0.5) ? C[i32(6)] : C[i32(5)]);
        }
    }
    // stars and motes kicked off the climbing front
    if (t > CLIMB[i32(0)] && t < CLIMB[i32(1)] + 0.03) {
        let lo: f64 = 0;
        while (lo < order.length && reach[i32(order[i32(lo)])] < t - 0.06)
            lo++;
        let hi = lo;
        while (hi < order.length && reach[i32(order[i32(hi)])] <= t)
            hi++;
        if (hi > lo && R.chance(0.45)) {
            const i = order[i32(ri(R, lo, hi - 1))];
            ps.spawn(STAR, A.x + (i % W) + 0.5, A.y + (i32(f64(i) / f64(W))), R.range(-8, 8), -R.range(0, 18), R.range(0.2, 0.42), R.chance(0.5) ? C[i32(6)] : WHITE, R.range(0.6, 1.9));
        }
        if (hi > lo && R.chance(0.12)) {
            const i = order[i32(ri(R, lo, hi - 1))];
            ps.spawn(FLAKE, A.x + (i % W), A.y + (i32(f64(i) / f64(W))), R.range(-20, 20), -R.range(10, 30), R.range(0.5, 0.9), C[i32(6)], R.range(0.5, 1.2));
        }
    }
    // each pane snaps into place with a chip of shards, a puff and a glint
    while (formed < FACETS.length && t >= FACETS[i32(formed)].at) {
        const F = FACETS[i32(formed++)], c = centroid(F.pts);
        for (let i: f64 = 0; i < 3; i++) {
            const a = atan2(c.y - CORE[i32(1)], c.x - CORE[i32(0)]) + R.range(-0.7, 0.7), sp = R.range(50, 120);
            bits.add($Bit2(SHARD, c.x, c.y, cos(a) * sp, sin(a) * sp - 40, 0.8, 0.8, 0.3, R.range(0.35, 0.7), R.range(0, TAU), R.range(-18, 18), R.range(1, 2.2), C[i32(ri(R, 5, 7))]));
        }
        if (c.y > -14)
            ps.spawn(VAPOUR, c.x, -1, Math.sign(c.x || 1) * R.range(10, 30), -R.range(2, 8), R.range(0.5, 0.8), C[i32(6)], R.range(2.2, 3.4));
        ps.spawn(STAR, c.x + R.range(-2, 2), c.y + R.range(-2, 2), 0, -4, R.range(0.25, 0.45), WHITE, R.range(1.2, 2.2));
        lights.add(c.x, c.y, 16, C[i32(6)], 0.4, 0.12);
    }
    if (!sealed && formed == FACETS.length) {
        sealed = true;
        lights.add(0, -26, 70, C[i32(5)], 0.6, 0.4);
        for (let i: f64 = 0; i < 5; i++)
            ps.spawn(STAR, R.range(-15, 15), -R.range(6, 44), R.range(-6, 6), -R.range(0, 8), R.range(0.3, 0.6), R.chance(0.5) ? WHITE : C[i32(6)], R.range(1, 2.2));
    }
    // while it holds: glints wink on the corners, cold vapour rolls off the foot, a little snow
    if (sealed && t < CRACK2) {
        if (R.chance(0.035)) {
            const v=pick(R,VERTS),x=v[0],y=v[1];
            ps.spawn(STAR, x + R.range(-1, 1), y + R.range(-1, 1), 0, -2, R.range(0.3, 0.6), R.chance(0.6) ? C[i32(6)] : WHITE, R.range(0.8, 2.2));
        }
        if (R.chance(0.025)) {
            const s = R.sign();
            ps.spawn(VAPOUR, s * R.range(12, 18), -R.range(1, 3), s * R.range(8, 24), -R.range(1, 5), R.range(0.7, 1.1), C[i32(6)], R.range(1.8, 3));
        }
        if (R.chance(0.012))
            ps.spawn(FLAKE, R.range(-30, 30), -R.range(56, 76), R.range(-4, 4), R.range(4, 10), R.range(1.2, 1.8), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.4));
    }
    // it cracks: a jolt, chips spall off, light leaks from the cracks
    if (struck == 0 && t >= CRACK) {
        struck = 1;
        lights.add(CORE[i32(0)], CORE[i32(1)], 26, WHITE, 0.4, 0.1);
        for (let i: f64 = 0; i < 4; i++)
            bits.add($Bit3(SHARD, R.range(-14, 14), -R.range(10, 40), R.range(-40, 40), -R.range(10, 60), 0.9, 0.6, 0.3, R.range(0.5, 0.9), R.range(0, TAU), R.range(-20, 20), R.range(1, 2), C[i32(ri(R, 5, 7))]));
    }
    if (struck == 1 && t >= CRACK2) {
        struck = 2;
        lights.add(CORE[i32(0)], CORE[i32(1)], 40, C[i32(6)], 0.35, 0.16);
        for (let i: f64 = 0; i < 3; i++)
            ps.spawn(STAR, R.range(-12, 12), -R.range(8, 40), 0, -3, R.range(0.15, 0.3), WHITE, R.range(1, 2));
    }
    if (!white && t >= FLASH) {
        white = true;
        lights.add(CORE[i32(0)], CORE[i32(1)], 60, WHITE, 0.9, 0.1);
    }
    // it bursts: the panes fly off tumbling, shards and ice dust, glints, a flurry, a flash of light
    if (!burst && t >= BURST) {
        burst = true;
        lights.add(CORE[i32(0)], CORE[i32(1)], 64, WHITE, 0.85, 0.14);
        lights.add(CORE[i32(0)], CORE[i32(1)] - 4, 72, C[i32(4)], 0.55, 0.6);
        {
            for (let $index4: i32 = 0; $index4 < FACETS.length; $index4++) {
                const F = FACETS[$index4];
                {
                    const parts=chop(F.pts,0);for (let $index5: i32 = 0; $index5 < parts.length; $index5++) {
                        const part = parts[$index5];
                        const m = centroid(part), dx = m.x - CORE[i32(0)], dy = m.y - CORE[i32(1)], d = hypot(dx, dy) || 1, sp = R.range(40, 85) * (1.2 - Math.min(0.5, f64(m.area) / f64(120)));
                        panes.add($Pane6(translate(part,-m.x,-m.y), m.x, m.y, (f64(dx) / f64(d)) * sp + R.range(-15, 15), (f64(dy) / f64(d)) * sp * 0.6 - R.range(90, 190), 0, R.range(-9, 9), R.range(-0.8, 0.8), R.sign() * R.range(5, 13), F.lit, 0.85, 0.7, 1, R.range(1, 1.45)));
                    }
                }
            }
        }
        for (let i: f64 = 0; i < 50; i++) {
            let x: f64 = 0, y: f64 = 0;
            for (let k: f64 = 0; k < 12 && at(i32(x),i32(y)) < 0; k++)
                (x = ri(R, X0, X1 - 1)), (y = ri(R, Y0, Y1 - 1));
            const dx = x - CORE[i32(0)], dy = y - CORE[i32(1)], d = hypot(dx, dy) || 1, sp = R.range(50, 130);
            bits.add($Bit7(SHARD, x, y, (f64(dx) / f64(d)) * sp, (f64(dy) / f64(d)) * sp * 0.7 - R.range(60, 170), 0.85, 0.9, 0.3, R.range(0.8, 1.4), R.range(0, TAU), R.range(-22, 22), R.range(1.5, 3.2), C[i32(ri(R, 4, 7))]));
        }
        {
            for (let $index8: i32 = 0; $index8 < feathers.length; $index8++) {
                const f = feathers[$index8];
                if (R.chance(0.5))
                    bits.add($Bit9(SHARD, f.x, f.y, f.dx * R.range(20, 70), -R.range(20, 90), 0.8, 0.8, 0.3, R.range(0.4, 0.8), R.range(0, TAU), R.range(-20, 20), R.range(1, 1.8), WHITE));
            }
        }
        for (let i: f64 = 0; i < 12; i++) {
            const s = R.sign();
            ps.spawn(VAPOUR, s * R.range(2, 16), -R.range(1, 6), s * R.range(30, 90), -R.range(4, 16), R.range(0.6, 1.1), C[i32(6)], R.range(2.2, 4));
        }
        for (let i: f64 = 0; i < 8; i++)
            ps.spawn(VAPOUR, R.range(-14, 14), -R.range(8, 40), R.range(-30, 30), -R.range(10, 30), R.range(0.6, 1), C[i32(6)], R.range(3, 5));
        for (let i: f64 = 0; i < 18; i++) {
            const a = R.range(-Math.PI, 0), sp = R.range(40, 130);
            ps.spawn(FLAKE, R.range(-10, 10), CORE[i32(1)] + R.range(-12, 12), cos(a) * sp, sin(a) * sp, R.range(1, 1.5), R.chance(0.6) ? WHITE : C[i32(6)], R.range(0.5, 1.6));
        }
        for (let i: f64 = 0; i < 7; i++)
            ps.spawn(STAR, R.range(-26, 26), -R.range(6, 52), R.range(-12, 12), -R.range(4, 16), R.range(0.4, 0.8), R.chance(0.5) ? WHITE : C[i32(6)], R.range(1, 2.4));
    }
    // glints wink on the debris as it settles
    if (burst && t < BURST + 0.9 && R.chance(0.07)) {
        const b = randomBit();
        ps.spawn(STAR, b.x, b.y - 1, 0, -3, R.range(0.2, 0.4), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.6, 1.6));
    }
    // the last of the ice runs off the character
    if (burst && t < BURST + THAW && R.chance(0.12)) {
        const y = -H + inQuad(seg(t, BURST, BURST + THAW)) * H;
        bits.add($Bit10(DRIP, R.range(-9, 9), y, 10, 0.5, 0.8, C[i32(5)]));
    }
    ps.update(dt);
    bits.update(dt);
    panes.update(dt);
    lights.update(dt);
    trim(ps.list,t,DURATION);trim(bits.list,t,DURATION);trim(panes.list,t,DURATION);
}

