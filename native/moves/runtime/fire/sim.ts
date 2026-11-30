// Deterministic native simulation port of pixelfx core/sim.js (MIT/Hugo Duprez).
import {p,Paint,Rng,WHITE,TAU,clamp,mix,scale,rgb,hex24,sin,cos,pow,round,hypot} from "./core";
import {firePuff,spark} from "./lib";
export const SPARK:i32=0,STREAK:i32=2,DUST:i32=5,EMBER:i32=7,SMOKE:i32=8,FIRE:i32=9,BRAND:i32=10,GRIT:i32=11,SMOKES:i32=1,BIG:i32=2,BACK:i32=4;
const HOT:StaticArray<u32>=[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],SMOKE_COLS:StaticArray<u32>=[0xff726f7b,0xff60565d,0xff483d43,0xff30262b,0xff1e171a];
export class Particle{max:f64;constructor(public k:i32,public x:f64,public y:f64,public vx:f64,public vy:f64,public life:f64,public col:u32,public size:f64,public seed:f64,public delay:f64,public flag:i32){this.max=life;}}
export class Particles{
 list:Array<Particle>=[];t:f64=0;blazes:Blazes|null=null;
 constructor(public R:Rng,public sparks:Array<u32>){ }
 spawn(k:i32,x:f64,y:f64,vx:f64,vy:f64,life:f64,col:u32=WHITE,size:f64=1,delay:f64=0,flag:i32=0):void{this.list.push(new Particle(k,x,y,vx,vy,life,col,size,this.R.next()*100,delay,flag));}
 update(dt:f64):void{this.t+=dt;const R=this.R,t=this.t;for(let i=this.list.length-1;i>=0;i--){const q=this.list[i];if(q.delay>0){q.delay-=dt;continue;}q.life-=dt;if(q.life<=0){if(q.k==FIRE&&(q.flag&SMOKES)){const big=(q.flag&BIG)!=0;this.spawn(SMOKE,q.x,q.y,q.vx*.6,q.vy*.6-6,big?R.range(1.3,2.3):R.range(.8,1.4),0,q.size*(big?.85:.7),0,big?BIG:0);}this.list.splice(i,1);continue;}
  if(q.k==FIRE){q.vy-=95*dt;q.vx+=sin(t*17+q.seed)*30*dt;q.vx-=q.vx*5*dt;q.vy-=q.vy*3.2*dt;}
  else if(q.k==GRIT){q.vy+=950*dt;q.vx-=q.vx*.8*dt;const ny=q.y+q.vy*dt;q.x+=q.vx*dt;if(q.vy>0&&q.y<=0&&ny>=0){q.y=-.25;if(q.vy>130&&R.chance(.4)){q.vy=-q.vy*.25;q.vx=q.vx*.5+R.range(-10,10);}else{q.vx=0;q.vy=0;q.life=Math.min(q.life,.5);}}else q.y=ny;continue;}
  else if(q.k==BRAND){q.vy+=950*.8*dt;q.vx-=q.vx*.9*dt;if(R.chance(.9*Math.min(1,dt*60)))this.spawn(FIRE,q.x,q.y,q.vx*.1+R.range(-7,7),q.vy*.1-10,R.range(.16,.32),0,R.range(.9,1.7)*(.5+(q.life/q.max)*.6),0,R.chance(.4)?SMOKES:0);const ny=q.y+q.vy*dt;q.x+=q.vx*dt;if(q.vy>0&&q.y<=0&&ny>=0){if(this.blazes)this.blazes!.add(q.x,-.25,R.range(.9,1.6),R.range(.5,.85));this.list.splice(i,1);}else q.y=ny;continue;}
  else if(q.k==SPARK){q.vy+=950*.45*dt;q.vx-=q.vx*2.2*dt;q.vy-=q.vy*2.2*dt;const ny=q.y+q.vy*dt;q.x+=q.vx*dt;if(q.vy>0&&q.y<=0&&ny>=0){q.vy=-q.vy*.45;q.vx*=.7;q.y=-.25;}else q.y=ny;continue;}
  else if(q.k==STREAK){q.vx+=q.vx*3*dt;q.vy+=q.vy*3*dt;}
  else if(q.k==EMBER){q.vy+=(-30+sin(t*3+q.seed)*20)*dt;q.vx+=cos(t*2.3+q.seed)*45*dt;q.vx-=q.vx*1.6*dt;q.vy-=q.vy*1.6*dt;}
  else if(q.k==SMOKE){q.vy-=((q.flag&BIG)?23:16)*dt;q.vx+=sin(t*1.3+q.seed)*8*dt;q.vx-=q.vx*1.6*dt;q.vy-=q.vy*1.2*dt;}
  else{const drag=q.k==DUST?4:1.6;q.vx-=q.vx*drag*dt;q.vy-=q.vy*drag*dt+5*dt;}
  q.x+=q.vx*dt;q.y+=q.vy*dt;
 }}
 drawRest(back:bool):void{for(let i=0;i<this.list.length;i++){const q=this.list[i];if(q.delay>0||q.k==FIRE)continue;const soft=q.k==DUST||q.k==SMOKE;if((soft||(q.flag&BACK)!=0)!=back)continue;const k=q.life/q.max,x=q.x,y=q.y,sp=hypot(q.vx,q.vy)||1,ux=q.vx/sp,uy=q.vy/sp;
  if(q.k==SPARK){spark(x,y,q.vx,q.vy,k,this.sparks);}
  else if(q.k==STREAK){const L=clamp(sp/30,1,7);for(let d=L;d>=0;d-=.5)p.dot(x-ux*d,y-uy*d,d<1?WHITE:d<L*.5?q.col:scale(q.col,.6),d<L*.5?1:1.2-d/L);p.glow(x,y,4,q.col,.4);}
  else if(q.k==DUST)p.disc(x,y,q.size*(.6+(1-k)*.9),q.col,pow(k,1.3)*.7);
  else if(q.k==SMOKE){const age=1-k,big=(q.flag&BIG)!=0,r=q.size*(.65+Math.min(1,age*2.5)*.45+age*(big?.5:.4)),a=Math.min(1,age*12)*Math.min(1,k*2.4)*(big?.7:.58),index=i32(Math.min(4,Math.max(0,Math.floor((q.col?age:age*1.05)*5)))),c=q.col?mix(q.col,SMOKE_COLS[index],age):SMOKE_COLS[index];p.disc(x,y,r,c,a*.45);p.disc(x+r*.05,y+r*.06,r*.74,c,a*.62);if(age<.5)p.disc(x-r*.22,y-r*.3,r*.5,mix(c,WHITE,.12),a*.4*(1-age*2));}
  else if(q.k==BRAND){p.circle(x,y,1.6,HOT[3]);p.px(x,y,sin(this.t*40+q.seed)>0?HOT[0]:HOT[1]);p.px(x+1,y,HOT[1]);p.glow(x,y,7,HOT[2],.45);}
  else if(q.k==GRIT){if(k>.25||k*4>.5){p.px(x,y,q.col);if(q.size>=2){p.px(x+1,y,q.col);p.px(x,y+1,scale(q.col,.8));p.px(x+1,y+1,scale(q.col,.7));}}}
  else if(q.k==EMBER){const c=k>.6?this.sparks[0]:k>.3?this.sparks[1]:this.sparks[2];if(k<.25&&sin(this.t*40+q.seed)<0)continue;p.px(x,y,c);if(q.size>1.5)p.px(x,y+1,this.sparks[this.sparks.length-1]);p.glow(x,y,3+q.size,c,.35*k);}
 }}
 puffs(H:Array<u32>,back:bool):void{for(let i=0;i<this.list.length;i++){const q=this.list[i];if(q.k==FIRE&&q.delay<=0&&((q.flag&BACK)!=0)==back)firePuff(q.x,q.y,q.life/q.max,q.size,q.seed%1,H);}}
 draw(H:Array<u32>,back:bool):void{if(back){this.drawRest(true);this.puffs(H,true);}else{this.puffs(H,false);this.drawRest(false);}}
}
class Blaze{max:f64;constructor(public x:f64,public y:f64,public life:f64,public power:f64,public acc:f64){this.max=life;}}
export class Blazes{list:Array<Blaze>=[];constructor(public ps:Particles){ }
 add(x:f64,y:f64,life:f64,power:f64):void{this.list.push(new Blaze(x,y,life,power,this.ps.R.next()));}
 update(dt:f64):void{const ps=this.ps,R=ps.R;for(let i=this.list.length-1;i>=0;i--){const b=this.list[i];b.life-=dt;if(b.life<=0){this.list.splice(i,1);continue;}const k=b.life/b.max,intensity=b.power*(k>.7?1:.35+(k/.7)*.65);b.acc+=dt*(6+16*intensity);for(;b.acc>1;b.acc--){const s=R.range(1.2,2.8)*intensity;ps.spawn(FIRE,b.x+R.range(-1.5,1.5),b.y-s*.6,R.range(-6,6),R.range(-30,-12),R.range(.28,.6),0,s,0,BACK|(R.chance(.3)?SMOKES:0));if(R.chance(.06))ps.spawn(EMBER,b.x,b.y-1.5,R.range(-15,15),R.range(-45,-15),R.range(.6,1.4),HOT[2],1,0,BACK);}}}
 draw():void{for(let i=0;i<this.list.length;i++){const b=this.list[i],k=b.life/b.max;p.px(b.x,b.y,k>.4?(sin(b.life*31+b.x)>0?HOT[1]:HOT[2]):HOT[3]);p.glow(b.x,b.y,6+5*k*b.power,HOT[2],.3*k*b.power);}}
}
export class Chunk{max:f64;rest:bool=false;dusted:bool=false;constructor(public x:f64,public y:f64,public vx:f64,public vy:f64,public g:f64,public drag:f64,public bounce:f64,public life:f64,public a:f64,public va:f64,public s:f64){this.max=life;}}
export class Bits{list:Array<Chunk>=[];add(q:Chunk):void{this.list.push(q);}update(dt:f64):void{for(let i=this.list.length-1;i>=0;i--){const b=this.list[i];b.life-=dt;if(b.life<=0){this.list.splice(i,1);continue;}if(b.rest)continue;b.vy+=950*b.g*dt;b.vx-=b.vx*b.drag*dt;b.vy-=b.vy*b.drag*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;const sp=b.vy;if(b.g<=0||b.y<0||sp<=0)continue;b.y=-.01;if(b.bounce>0&&sp>70){b.vy=-sp*b.bounce;b.vx*=.7;b.va*=.6;}else{b.rest=true;b.vx=0;b.vy=0;}}}}
class Light{max:f64;constructor(public x:f64,public y:f64,public r:f64,public color:u32,public k:f64,public life:f64){this.max=life;}}
export class Lights{list:Array<Light>=[];add(x:f64,y:f64,r:f64,c:u32,k:f64,life:f64):void{this.list.push(new Light(x,y,r,c,k,life));}update(dt:f64):void{for(let i=this.list.length-1;i>=0;i--){this.list[i].life-=dt;if(this.list[i].life<=0)this.list.splice(i,1);}}draw():void{for(let i=0;i<this.list.length;i++){const l=this.list[i],k=l.life/l.max;p.glow(l.x,l.y,l.r*(.55+.45*k),l.color,l.k*k*k);}}}
export function band(cx:f64,cy:f64,r:f64,sy:f64,th:f64,k:f64,R:Array<u32>,back:bool,hot:bool=false):void{if(r<=0||k<=0)return;const n=R.length,m=Math.ceil(r*TAU*1.2);for(let j:f64=0;j<m;j++){const ang=(j/m)*TAU,ca=cos(ang),sa=sin(ang);if((sa<0)!=back)continue;for(let o=th;o>=0;o-=.5){const u=o/th,c=u<.15?(hot?WHITE:R[n-1]):u<.4?R[n-2]:u<.7?R[n-3]:R[n-4];p.dot(cx+ca*(r-o),cy+sa*(r-o)*sy,c,k*(u<.4?1.2:1.15-u));}}}
export function flare(x:f64,y:f64,L:f64,k:f64,R:Array<u32>):void{if(L<1)return;const n=R.length;for(let i=0;i<8;i++){const an=f64(i)*Math.PI/4,len=i%4==0?L:i%2==0?L*.6:L*.3,ca=cos(an),sa=sin(an);for(let d:f64=0;d<=len;d+=.5){const u=d/len;p.dot(x+ca*d,y+sa*d,u<.35?WHITE:u<.7?R[n-2]:R[n-3],u<.6?1:k*1.5*(1-u)+.2);}}}
export class Stone{light:u32;shade:u32;dust:u32;constructor(public body:u32){this.light=mix(scale(body,1.35),WHITE,.08);this.shade=scale(body,.64);this.dust=mix(scale(body,1.2),rgb(150,140,150),.3);}}
let chunk:Chunk=new Chunk(0,0,0,0,0,0,0,1,0,0,1),stone:Stone=new Stone(0),rr:f64=0,lx:f64=0,ly:f64=0;
function rockColor(x:f64,y:f64,o:Paint):u32{const b=chunk,dx=x-b.x,dy=y-b.y,d=hypot(dx*1.15,dy);if(d>rr+.9)return 0;const lit=dx*lx+dy*ly;o.c=d>rr?0xff22141a:lit<-.4?stone.light:lit>.6?stone.shade:stone.body;o.a=Math.min(1,b.life/.5);return 0;}
export function rock(b:Chunk,st:Stone):void{chunk=b;stone=st;rr=.6+b.s*.75;lx=cos(b.a)*rr*.4;ly=sin(b.a)*rr*.4;p.shade(b.x-rr-1,b.y-rr-1,b.x+rr+1,b.y+rr+1,rockColor);}
