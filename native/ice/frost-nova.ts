// Pinned pixelfx frost-nova, pure spell layers; actors are separate resources. MIT/Hugo Duprez.
import {p,P,palette,Rng,WHITE,TAU,clamp,smooth,round,sin,cos,pow,exp,hypot,ri} from './core';
import {pick,crystal,outBack,band,flare} from './lib';
import {Particles,Lights,STREAK,VAPOUR,FLAKE,STAR} from './sim';
import {Bits,Bit,SHARD,DRIP} from './bits';
import {Simulation,advance} from '../fire/timeline';
const CHARGE:f64=.42,SPREAD:f64=.62,HOLD:f64=1.95,MELT:f64=.7,CORE_Y:f64=-24;
class Part{constructor(public dx:f64,public h:f64,public w:f64,public lean:f64){}}
class Site{up:bool=false;constructor(public x:f64,public d:f64,public h:f64,public back:bool,public t0:f64,public parts:Array<Part>,public phase:f64){}}
let C:Array<u32>=[],DIM:Array<u32>=[],R:Rng=new Rng(),REACH:f64=0,ps:Particles=new Particles(R,[]),bits:Bits=new Bits(),lights:Lights=new Lights(),sites:Array<Site>=[],t:f64=0,released:bool=false;
function front(tt:f64):f64{return tt<CHARGE?0:REACH*(1-pow(1-clamp((tt-CHARGE)/SPREAD),3));}
function reachedAt(d:f64):f64{return CHARGE+SPREAD*(1-Math.cbrt(1-Math.min(1,d/REACH)));}
function sink(tt:f64):f64{return smooth(HOLD,HOLD+MELT,tt);}
function init():void{C=palette(16,8);DIM=[C[0],C[0],C[1],C[2],C[3],C[4],C[5],C[6]];R=new Rng(u32(P[1]));REACH=P[6];ps=new Particles(R,[C[7],C[6],C[5],C[4]]);ps.haze=C[5];bits=new Bits();lights=new Lights();sites=[];t=0;released=false;const rings:StaticArray<f64>=[.15,.24,24,32,10,13,2,2,.36,.52,13,19,7,9,3,1,.62,.9,5,10,4,6,4,0];for(let side:f64=-1;side<=1;side+=2)for(let ri=0;ri<3;ri++){const o=ri*8,n=i32(rings[o+6]),kids=i32(rings[o+7]);for(let i=0;i<n;i++){const q=rings[o]+((rings[o+1]-rings[o])*(f64(i)+R.range(.2,.8)))/n,h=R.range(rings[o+2],rings[o+3]),w=R.range(rings[o+4],rings[o+5]),parts:Array<Part>=[new Part(0,h,w,side*h*R.range(.1,.28))];for(let k=0;k<kids;k++){const s=k%2?-side:side,kh=h*R.range(.4,.62);parts.unshift(new Part(s*R.range(.3,.5)*w,kh,w*.62,s*kh*R.range(.35,.6)));}sites.push(new Site(side*q*REACH,q*REACH,h,(i+ri+(side>0?1:0))%2==1,reachedAt(q*REACH)+R.range(0,.03),parts,R.next()));}}}
function frost(x0:f64,x1:f64,a:f64,edge:f64):void{for(let x=Math.floor(x0);x<=Math.ceil(x1);x++){const d=abs(x+.5),q=d/REACH,k=clamp((a*1.15-q)/.15);if(k<=0)continue;const h=randLocal(x,17),fresh=edge>0&&d>edge-3,tuft=h<.45?round((1+randLocal(x,5)*3)*(1-q*.6)):0,D=(4+randLocal(x,11)*4)*(1-q*.5);p.dot(x,0,fresh||h<.25?WHITE:C[6],k);for(let j:f64=1;j<=tuft;j++)p.dot(x,-j,j==tuft?WHITE:C[5],k);if(tuft>1&&randLocal(x,9)<.5)p.dot(x+(randLocal(x,3)<.5?-1:1),-tuft+1,C[6],k);for(let j:f64=1;j<=D;j++){const v=j/D;p.dot(x,j,randLocal(x*31+j,7)<.06?WHITE:v<.25?C[6]:v<.55?C[5]:C[4],k*(1.1-v)*(fresh?1.3:1));}}}
import {rand as randLocal} from './core';
function drawCrystals(back:bool):void{const m=sink(t);for(let i=0;i<sites.length;i++){const s=sites[i];if(!s.up||s.back!=back||m>=1)continue;const g=outBack(clamp((t-s.t0)/.1),2.6),white=t<s.t0+.03,sw=(((t-s.t0)*.7+s.phase*3)%1.6)/.5;for(let j=0;j<s.parts.length;j++){const q=s.parts[j];crystal(s.x+q.dx,back?-1:0,q.h*g*(1-m),q.w*(1-m*.3),q.lean*g*(1-m),back?DIM:C,white,sw<=1?sw:-1);}}}
function ring(back:bool):void{if(t<CHARGE)return;const u=clamp((t-CHARGE)/(SPREAD+.15));if(u>=1)return;band(0,0,front(t)+2,.16,Math.max(2,10*pow(1-u,.7)),u<.75?1:(1-u)/.25,C,back,t-CHARGE<.1);if(!back)for(let s:f64=-1;s<=1;s+=2)p.glow(s*(front(t)+2),-2,22,C[5],.55*(1-u));}
function snowflake(L:f64,spin:f64,k:f64):void{if(L<.8)return;for(let i=0;i<6;i++){const a=spin+(f64(i)*TAU)/6,ca=cos(a),sa=sin(a);for(let d:f64=0;d<=L;d+=.5)p.dot(ca*d,CORE_Y+sa*d,d<L*.4?WHITE:C[6],k+.2);if(L>3)for(let s:f64=-1;s<=1;s+=2){const bx=ca*L*.6,by=CORE_Y+sa*L*.6,ba=a+s*.9;for(let d:f64=0;d<=L*.35;d+=.5)p.dot(bx+cos(ba)*d,by+sin(ba)*d,C[5],k);}}p.px(0,CORE_Y,WHITE);p.glow(0,CORE_Y,10+L*3,C[5],.35+.5*k);}
function draw():void{const out=1-smooth(HOLD+.2,HOLD+MELT+.6,t),fr=front(t);if(out>0&&t>CHARGE)frost(-Math.max(12,fr+1),Math.max(12,fr+1),out,fr);ring(true);drawCrystals(true);ps.draw(1);ring(false);drawCrystals(false);if(t<CHARGE){const k=t/CHARGE,beat=1+.25*exp(-pow(t-CHARGE*.55,2)/.002)+.3*exp(-pow(t-CHARGE*.85,2)/.002);snowflake((2+5.5*k*k)*beat,t*4,k);}else if(t<CHARGE+.22){const a=(t-CHARGE)/.22;flare(0,CORE_Y,36*pow(1-a,1.5),1-a,C);p.glow(0,CORE_Y,46,WHITE,.6*(1-a));}if(t>CHARGE){const k=(1-smooth(HOLD,HOLD+MELT+.3,t))*(.85+.15*sin(t*2.4));for(let i:f64=-3;i<=3;i++)p.glow((i/3.5)*fr,-4,26,C[4],.16*k);}bits.draw();ps.draw(0);lights.draw();}
class Runner extends Simulation{update(dt:f64):void{update(dt);}}
export function drawNative(time:f64):void{init();advance(new Runner(),time);draw();}

function $Bit0(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit4(kind:i32,x:f64,y:f64,vx:f64,vy:f64,g:f64,drag:f64,bounce:f64,life:f64,a:f64,va:f64,s:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vx=vx;q.vy=vy;q.g=g;q.drag=drag;q.bounce=bounce;q.life=life;q.a=a;q.va=va;q.s=s;q.c=c;return q;}
function $Bit5(kind:i32,x:f64,y:f64,vy:f64,g:f64,life:f64,c:u32):Bit{const q=new Bit();q.kind=kind;q.x=x;q.y=y;q.vy=vy;q.g=g;q.life=life;q.c=c;return q;}
function update(dt:f64):void {
    t += dt;
    if (t < CHARGE - 0.06) {
        // the cold gathers: streaks spiral in to the core, vapour slides in along the floor
        if (R.chance(0.9)) {
            const a = R.range(0, TAU), D = R.range(26, 58), T = R.range(0.2, 0.3), v = f64((D * 3)) / f64((exp(3 * T) - 1));
            const x = cos(a) * D, y = Math.min(CORE_Y + sin(a) * D * 0.8, -2), l = hypot(x, y - CORE_Y) || 1;
            ps.spawn(STREAK, x, y, (f64(-x) / f64(l)) * v, (f64((CORE_Y - y)) / f64(l)) * v, T, R.chance(0.5) ? C[i32(6)] : C[i32(5)]);
        }
        if (R.chance(0.14)) {
            const s = R.sign();
            ps.spawn(VAPOUR, s * R.range(28, 60), -R.range(0, 2), -s * R.range(35, 70), -R.range(0, 3), R.range(0.35, 0.5), C[i32(6)], R.range(2, 3));
        }
    }
    if (t >= CHARGE && !released) {
        released = true;
        lights.add(0, CORE_Y, 84, C[i32(4)], 0.8, 0.55);
        lights.add(0, CORE_Y, 45, WHITE, 0.7, 0.12);
        for (let i: f64 = 0; i < 22; i++) {
            const a = R.range(-Math.PI, 0.25), sp = R.range(110, 280);
            bits.add($Bit0(SHARD, R.range(-3, 3), CORE_Y, cos(a) * sp, sin(a) * sp, 0.7, 0.6, 0.3, R.range(0.9, 1.5), R.range(0, TAU), R.range(-20, 20), R.range(1.5, 3.5), pick(R, [C[i32(7)], C[i32(6)], C[i32(5)]])));
        }
        for (let i: f64 = 0; i < 14; i++) {
            const a = R.range(-Math.PI, 0), sp = R.range(40, 160);
            ps.spawn(FLAKE, 0, CORE_Y, cos(a) * sp, sin(a) * sp, R.range(1.2, 1.8), R.chance(0.6) ? WHITE : C[i32(6)], R.range(0.5, 1.6));
        }
    }
    const fr = front(t);
    if (t > CHARGE && t < CHARGE + SPREAD) {
        const $items2: Array<f64> = [-1, 1];
        for (let $index1: i32 = 0; $index1 < $items2.length; $index1++) {
            const s = $items2[$index1];
            ps.spawn(VAPOUR, s * fr + R.range(-2, 2), -R.range(0, 5), s * R.range(15, 75), -R.range(2, 15), R.range(0.6, 1), R.chance(0.7) ? C[i32(6)] : C[i32(5)], R.range(3, 5.5) * (1 - 0.4 * (f64(fr) / f64(REACH))));
            if (R.chance(0.45))
                ps.spawn(FLAKE, s * fr, -2, s * R.range(10, 45), -R.range(30, 85), R.range(1.1, 1.9), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.2));
        }
    }
    {
        for (let $index3: i32 = 0; $index3 < sites.length; $index3++) {
            const s = sites[$index3];
            if (!s.up && t >= s.t0) {
                s.up = true;
                // each crystal punches up with a spray of shards, a puff and a glint
                for (let i: f64 = 0; i < 2 + round(f64(s.h) / f64(8)); i++) {
                    const a = f64(-Math.PI) / f64(2) + R.range(-1.3, 1.3), sp = R.range(60, 200) * (0.5 + f64(s.h) / f64(40));
                    bits.add($Bit4(SHARD, s.x + R.range(-3, 3), 0, cos(a) * sp, sin(a) * sp, 0.8, 0.6, 0.3, R.range(0.9, 1.6), R.range(0, TAU), R.range(-18, 18), R.range(1.5, 3), pick(R, [C[i32(7)], C[i32(6)], C[i32(5)]])));
                }
                ps.spawn(VAPOUR, s.x, -1, R.range(-30, 30), -R.range(2, 8), R.range(0.5, 0.9), C[i32(6)], R.range(2.5, 4));
                if (s.h > 10)
                    ps.spawn(STAR, s.x + R.range(-3, 3), -R.range(4, s.h * 0.8), 0, -3, R.range(0.3, 0.6), C[i32(6)], R.range(1, 2.4));
            }
        }
    }
    // while it holds: glints run over the crystals, snow drifts down
    if (t > CHARGE + 0.2 && t < HOLD + 0.2) {
        if (R.chance(0.5)) {
            const s = pick(R, sites);
            if (s.up)
                ps.spawn(STAR, s.x + R.range(-3, 3), -R.range(2, s.h * 0.9), 0, -3, R.range(0.3, 0.6), R.chance(0.6) ? C[i32(6)] : WHITE, R.range(0.6, 2.2));
        }
        if (t < HOLD - 0.3 && R.chance(0.16))
            ps.spawn(FLAKE, R.range(-1, 1) * fr, -R.range(40, 90), R.range(-5, 5), R.range(3, 10), R.range(1.1, 1.5), R.chance(0.5) ? WHITE : C[i32(6)], R.range(0.5, 1.4));
    }
    // melting: drips run off the crystals, vapour lifts off the floor
    if (t > HOLD && t < HOLD + MELT) {
        if (R.chance(0.5)) {
            const s = pick(R, sites);
            bits.add($Bit5(DRIP, s.x + R.range(-3, 3), -R.range(3, s.h * 0.6 * (1 - sink(t))), 10, 0.6, 1, C[i32(5)]));
        }
        if (R.chance(0.25))
            ps.spawn(VAPOUR, R.range(-1, 1) * REACH * 0.8, -R.range(0, 3), R.range(-10, 10), -R.range(6, 16), R.range(0.6, 1), C[i32(5)], R.range(3, 5));
    }
    ps.update(dt);
    bits.update(dt);
    lights.update(dt);
}

