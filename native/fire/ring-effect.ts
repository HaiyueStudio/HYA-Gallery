// Pinned pixelfx fire-ring simulation, MIT/Hugo Duprez.
import {p,P,palette,Rng,WHITE,TAU,clamp,smooth,noise,rand,mix,rgb,sin,cos,pow,hypot,ri} from './core';
import {Noise,flameTongue,LAYERS,BACK_LAYERS} from './lib';
import {Particles,Lights,band,FIRE,SPARK,STREAK,EMBER,SMOKES,BACK} from './sim';
import {Simulation} from './timeline';
class Site{constructor(public x:f64,public y:f64,public back:bool,public t0:f64,public life:f64,public h:f64,public w:f64,public n:f64){}}
function sortSites(a:Site,b:Site):i32{return a.y<b.y?-1:a.y>b.y?1:0;}
const EMBER_LAYERS:StaticArray<f64>=[1,1,7,.7,.8,6,.4,.55,5];
export class Ring extends Simulation{
 H:Array<u32>;R:Rng;ps:Particles=new Particles(new Rng(),[]);lights:Lights=new Lights();sites:Array<Site>=[];time:f64=0;burst:bool=false;REACH:f64;S:f64;GLOW:u32;
 constructor(){super();const H=palette(16,9,true),R=new Rng(u32(P[1]));this.H=H;this.R=R;this.S=P[1]*7;this.REACH=P[6];this.ps=new Particles(R,[H[1],H[2],H[4],H[5]]);this.GLOW=mix(mix(H[3],H[4],.5),WHITE,.25);for(let r:f64=10;r<=this.REACH;r+=9){const per=TAU*Math.sqrt((r*r+pow(r*.2,2))/2),n=Math.max(5,Math.floor(per/8.5+.5));for(let k:f64=0;k<n;k++){const a=((k+R.range(.15,.85))/n)*TAU,rr=r+R.range(-3,3),q=Math.min(1,rr/this.REACH);this.sites.push(new Site(cos(a)*rr,sin(a)*rr*.2,sin(a)<0,this.reachedAt(rr)+R.range(0,.04),(.3+1*q*q)*R.range(.85,1.2),R.range(9,15)*(.6+.55*q),R.range(1.8,2.7)*(.75+.3*q),ri(R,0,1e5)));}}this.sites.sort(sortSites);}
 front(t:f64):f64{const u=clamp((t-.32)/.75);return this.REACH*(1-pow(1-u,3));}
 reachedAt(d:f64):f64{return .32+.75*(1-Math.cbrt(1-Math.min(1,d/this.REACH)));}
 update(dt:f64):void{this.time+=dt;const t=this.time,R=this.R,H=this.H,ps=this.ps;
  if(t<.32-.05&&R.chance(.9*dt*60)){const a=R.range(0,TAU),d=R.range(26,54),T=R.range(.18,.26),v=(d*3)/(Math.exp(3*T)-1),x=cos(a)*d,y=Math.min(-2,-6+sin(a)*d*.45),l=hypot(x,y+4)||1;ps.spawn(STREAK,x,y,(-x/l)*v,((-4-y)/l)*v,T,R.chance(.5)?H[2]:H[3]);}
  if(t<.32&&R.chance(.5*dt*60*(t/.32)))ps.spawn(FIRE,R.range(-4,4),-1,R.range(-8,8),-R.range(20,40),R.range(.12,.24),0,R.range(1,2.2));
  if(!this.burst&&t>=.32){this.burst=true;this.lights.add(0,-18,64,rgb(255,176,96),.85,.5);this.lights.add(0,-6,30,WHITE,.8,.08);for(let i=0;i<40;i++){const a=R.range(0,TAU),sp=R.range(80,220);ps.spawn(SPARK,cos(a)*3,-2,cos(a)*sp,sin(a)*sp*.4-R.range(40,120),R.range(.2,.5));}}
  if(t>.32&&t<.32+.75+1.2)for(let i=0;i<3;i++){if(!R.chance(.75*dt*60))continue;const s=this.sites[i32(Math.floor(R.next()*this.sites.length))],age=t-s.t0;if(age<0||age>s.life*.7)continue;ps.spawn(FIRE,s.x+R.range(-1,1),s.y-s.h*.6,R.range(-5,5),-R.range(20,40),R.range(.2,.4),0,R.range(1.2,2.4),0,R.chance(.5)?SMOKES|(s.back?BACK:0):s.back?BACK:0);if(R.chance(.12))ps.spawn(EMBER,s.x,s.y-s.h*.5,R.range(-15,15),-R.range(30,70),R.range(.6,1.3),H[3],1,0,s.back?BACK:0);}
  ps.update(dt);this.lights.update(dt);
 }
 flames(back:bool):void{const t=this.time,H=this.H,NZ=new Noise(t,0);for(let i=0;i<this.sites.length;i++){const s=this.sites[i];if(s.back!=back)continue;const age=t-s.t0;if(age<0||age>s.life)continue;const u=age/s.life,v=clamp(age/.08),rise=v<=0?0:v>=1?1:1+3*pow(v-1,3)+2*pow(v-1,2),fade=1-pow(Math.max(0,(u-.1)/.9),1.3),h=s.h*rise*fade*(.85+.15*noise(t*3.3,s.n))*(1+.5*Math.max(0,noise(t*2.6,s.n+70)-.55));if(h<1)continue;flameTongue(s.x,s.y,h,s.w*(.6+.4*fade),NZ.at(2.2,s.n+40)*1.5-s.x*.02,NZ,s.n,H,u<.3?(back?BACK_LAYERS:LAYERS):u<.65?BACK_LAYERS:EMBER_LAYERS);}}
 scorch():void{const t=this.time,H=this.H,fr=this.front(t),end=1-smooth(3.9-1.2,3.9-.15,t);if(fr<1||end<=0)return;for(let y=Math.floor(-fr*.2);y<=Math.ceil(fr*.2);y++)for(let x=Math.floor(-fr);x<=Math.ceil(fr);x++){const d=hypot(x+.5,(y+.5)/.2);if(d>fr)continue;const since=t-this.reachedAt(d),h=rand(x,y,this.S),hot=1-since/(1.2+h*.9);if(hot>0&&h<.03+.06*hot){p.px(x,y,hot>.7?H[3]:hot>.45?H[4]:hot>.2?H[5]:H[6]);p.light(x,y,H[4],.3*hot);continue;}p.blend(x,y,h<.5?0xff120a0d:0xff1d1217,Math.min(1,since*3)*(.55-(d/this.REACH)*.25)*end);}}
 ring(back:bool):void{const t=this.time,H=this.H,k=(t-.32)/(.75+.1);if(k<0||k>=1)return;band(0,0,this.front(t)+1.5,.2,Math.max(1.5,6*(1-k)),k<.75?1:(1-k)/.25,[H[6],H[4],H[2],H[1]],back,k<.12);}
 drawBack():void{this.scorch();this.ring(true);this.flames(true);this.ps.draw(this.H,true);const t=this.time,fr=this.front(t),k=t<.32?0:1-smooth(.32+.75,.32+.75+1.4,t);if(k>0)for(let i=0;i<16;i++)p.glow(cos((f64(i)/16)*TAU)*fr,sin((f64(i)/16)*TAU)*fr*.2-3,16,this.GLOW,.2*k);}
 drawFront():void{const t=this.time,H=this.H;this.ring(false);this.flames(false);this.ps.draw(H,false);if(t<.32)p.glow(0,-3,8+22*(t/.32),this.GLOW,.6*(t/.32));if(t>=.32&&t<.32+.1){const k=1-(t-.32)/.1;p.ellipse(0,-1,14*(.6+.4*k),4,H[2]);p.ellipse(0,-1,9*(.6+.4*k),2.6,k>.5?WHITE:H[1]);}const k=smooth(.32-.05,.32,t)*(1-smooth(.32+.75*.5,.32+.75+1.2,t));if(k>0)p.glow(0,-6,92,this.GLOW,.3*k);this.lights.draw();}
}
