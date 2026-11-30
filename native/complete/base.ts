// Source-neutral numeric painter and simulation adapters. MIT/Hugo Duprez.
import {p as raster,Paint as RasterPaint,P as PARAM,configure,parameters,output,dimensions,composite} from '../advanced/core';
import {Rng as NativeRng,mix as nativeMix,scale as nativeScale,rgb as nativeRgb,hash,rand,noise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,TAU} from '../advanced/math';
import {Particles as NativeParticles,Particle as BasicParticle} from '../advanced/sim';
import {Lights as NativeLights} from '../advanced/lights';
import {disc as drawDisc,ellipse as drawEllipse} from '../advanced/drawing';
import {sparkle as drawSparkle} from '../advanced/lib';
export {PARAM,configure,parameters,output,dimensions,composite,hash,rand,noise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,TAU};
export function truth(x:f64):bool{return x!=0&&!isNaN(x);}
export function noop():void{}
export function jsString(x:f64):string{return x==0?'0':Math.floor(x)==x&&abs(x)<9007199254740992?i64(x).toString():x.toString();}
export function hex(x:f64):f64{return x;}
export function rgb(r:f64,g:f64,b:f64):f64{return i32(nativeRgb(r,g,b));}
export function mix(a:f64,b:f64,t:f64):f64{return i32(nativeMix(colorBits(a),colorBits(b),t));}
export function scale(c:f64,k:f64):f64{return i32(nativeScale(colorBits(c),k));}
export function lerp(a:f64,b:f64,t:f64):f64{return a+(b-a)*t;}
export function fit(a:Array<f64>,n:f64):Array<f64>{if(a.length==i32(n))return a.slice(0);const out=new Array<f64>(i32(n));for(let i:i32=0;i<i32(n);i++)out[i]=a[i32(round(f64(i)*(a.length-1)/Math.max(1,n-1)))];return out;}
export function at(a:Array<f64>,t:f64):f64{return a[i32(clamp(Math.floor(t*a.length),0,a.length-1))];}
export function blend(a:Array<f64>,t:f64):f64{const x=clamp(t)*(a.length-1),i=i32(Math.min(a.length-2,Math.floor(x)));return mix(a[i],a[i+1],x-i);}
export class Rng extends NativeRng{constructor(seed:f64=1){super(colorBits(seed));}int(a:f64,b:f64):f64{return Math.floor(this.range(a,b+1));}}
export function rng(a:f64,b:f64=NaN,c:f64=NaN,d:f64=NaN):Rng{return new Rng(hash(a,b,c,d));}
export function noise2(x:f64,y:f64,S:f64=0):f64{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);return lerp(lerp(rand(ix,iy,S),rand(ix+1,iy,S),ux),lerp(rand(ix,iy+1,S),rand(ix+1,iy+1,S),ux),uy)*2-1;}
export function fbm(x:f64,y:f64,S:f64=0,n:f64=3):f64{let s:f64=0,a:f64=.5,k:f64=0;for(let i:f64=0;i<n;i++){s+=noise2(x,y,S+i*101)*a;k+=a;x*=2.03;y*=2.03;a*=.5;}return s/k;}
export function tileNoise(x:f64,y:f64,px:f64=0,py:f64=0,S:f64=0):f64{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy),x0=px?wrap(ix,px):ix,x1=px?wrap(ix+1,px):ix+1,y0=py?wrap(iy,py):iy,y1=py?wrap(iy+1,py):iy+1;return lerp(lerp(rand(x0,y0,S),rand(x1,y0,S),ux),lerp(rand(x0,y1,S),rand(x1,y1,S),ux),uy)*2-1;}
export function tileFbm(x:f64,y:f64,px:f64=0,py:f64=0,S:f64=0,n:f64=3):f64{let s:f64=0,a:f64=.5,k:f64=1,nn:f64=0;for(let i:f64=0;i<n;i++){s+=tileNoise(x*k,y*k,px*k,py*k,S+i*101)*a;nn+=a;a*=.5;k*=2;}return s/nn;}
export function loopNoise(t:f64,r:f64=1,S:f64=0):f64{return noise2(cos(t*TAU)*r+50,sin(t*TAU)*r+50,S);}
export function fly(x:f64,y:f64,vx:f64,vy:f64,t:f64,g:f64=0,drag:f64=0):Array<f64>{if(drag<=0)return[x+vx*t,y+vy*t+.5*g*t*t];const f=(1-exp(-drag*t))/drag,vt=g/drag;return[x+vx*f,y+vt*t+(vy-vt)*f];}
export function flyV(vx:f64,vy:f64,t:f64,g:f64=0,drag:f64=0):Array<f64>{if(drag<=0)return[vx,vy+g*t];const e=exp(-drag*t);return[vx*e,g/drag+(vy-g/drag)*e];}
export function lifeLeft(l:f64,t:f64,end:f64):f64{return Math.min(l,end-t);}
export const SMOKE_RAMP:Array<f64>=[0xff726f7b,0xff60565d,0xff483d43,0xff30262b,0xff1e171a];
export const OUTLINE:f64=0xff17121a;
export class PaintValue{c:f64=0;a:f64=1;l:f64=0;k:f64=0;reset():void{this.c=0;this.a=1;this.l=0;this.k=0;}}
const paint=new PaintValue();let shader:((x:f64,y:f64,o:PaintValue)=>f64)|null=null,colorFn:((d:f64,a:f64)=>f64)|null=null,alphaFn:((d:f64,a:f64)=>f64)|null=null,lineFn:((u:f64)=>f64)|null=null;
function shadePixel(x:f64,y:f64,o:RasterPaint):u32{paint.reset();const c=shader!(x,y,paint);o.c=colorBits(paint.c);o.a=paint.a;o.l=colorBits(paint.l);o.k=paint.k;return colorBits(c);}
function color(d:f64,a:f64):u32{return colorBits(colorFn!(d,a));}
function alpha(d:f64,a:f64):f64{return alphaFn!(d,a);}
function lineColor(u:f64):u32{return colorBits(lineFn!(u));}
function shadedLine(x0:f64,y0:f64,x1:f64,y1:f64,c:f64,a:f64,cf:((u:f64)=>f64)|null,af:((u:f64)=>f64)|null):void{let sx=raster.cellX(x0,y0),sy=raster.cellY(x0,y0);const ex=raster.cellX(x1,y1),ey=raster.cellY(x1,y1),dx=abs(ex-sx),dy=-abs(ey-sy),stepx=sx<ex?1:-1,stepy=sy<ey?1:-1,n=max(dx,-dy)||1;let err=dx+dy,i:i32=0;for(;;){const u=f64(i++)/n;raster.put(sx,sy,colorBits(cf?cf(u):c),af?af(u):a);if(sx==ex&&sy==ey)break;const e2=2*err;if(e2>=dy){err+=dy;sx+=stepx;}if(e2<=dx){err+=dx;sy+=stepy;}}}
let arcX:f64=0,arcY:f64=0,arcR:f64=0,arcW:f64=0,arcA:f64=0,arcSpan:f64=0,arcAlpha:f64=1;
function arcPixel(x:f64,y:f64,o:RasterPaint):u32{const dx=x-arcX,dy=y-arcY,d=Math.sqrt(dx*dx+dy*dy);if(d>arcR)return 0;let a=atan2(dy,dx)-arcA;a-=Math.floor(a/TAU)*TAU;if(a>arcSpan||arcW<=0||d<arcR-arcW)return 0;const u=a/arcSpan,v=(d-(arcR-arcW))/arcW;o.a=arcAlpha;return colorBits(colorFn!(u,v));}
export class Writer{
  get tx():f64{return raster.tx;}set tx(v:f64){raster.tx=v;}get ty():f64{return raster.ty;}set ty(v:f64){raster.ty=v;}get fx():f64{return raster.fx;}set fx(v:f64){raster.fx=v;}get cs():f64{return raster.cs;}set cs(v:f64){raster.cs=v;}get sn():f64{return raster.sn;}set sn(v:f64){raster.sn=v;}get fade():f64{return raster.fade;}set fade(v:f64){raster.fade=v;}get lightK():f64{return raster.lightK;}set lightK(v:f64){raster.lightK=v;}
  reset():void{raster.reset();}place(x:f64,y:f64,flip:bool=false,a:f64=0):void{raster.place(x,y,flip,a);}
  px(x:f64,y:f64,c:f64):void{raster.px(x,y,colorBits(c));}dot(x:f64,y:f64,c:f64,a:f64=1):void{raster.dot(x,y,colorBits(c),a);}light(x:f64,y:f64,c:f64,k:f64=1):void{raster.light(x,y,colorBits(c),k);}blend(x:f64,y:f64,c:f64,a:f64):void{raster.blend(x,y,colorBits(c),a);}
  put(x:f64,y:f64,c:f64,a:f64=1):void{raster.put(i32(x),i32(y),colorBits(c),a);}add(x:f64,y:f64,c:f64,k:f64=1):void{raster.add(i32(x),i32(y),colorBits(c),k);}blendPx(x:f64,y:f64,c:f64,a:f64):void{raster.blendPx(i32(x),i32(y),colorBits(c),a);}
  rect(x:f64,y:f64,w:f64,h:f64,c:f64,a:f64=1):void{raster.rect(x,y,w,h,colorBits(c),a);}line(x:f64,y:f64,x1:f64,y1:f64,c:f64,a:f64=1):void{raster.line(x,y,x1,y1,colorBits(c),a);}lineFn(x:f64,y:f64,x1:f64,y1:f64,c:(u:f64)=>f64,a:f64=1):void{lineFn=c;raster.lineFn(x,y,x1,y1,0,lineColor,a);}
  lineAlpha(x:f64,y:f64,x1:f64,y1:f64,c:f64,a:(u:f64)=>f64):void{shadedLine(x,y,x1,y1,c,1,null,a);}lineBoth(x:f64,y:f64,x1:f64,y1:f64,c:(u:f64)=>f64,a:(u:f64)=>f64):void{shadedLine(x,y,x1,y1,0,1,c,a);}
  circle(x:f64,y:f64,r:f64,c:f64,a:f64=1):void{raster.circle(x,y,r,colorBits(c),a);}ellipse(x:f64,y:f64,rx:f64,ry:f64,c:f64,a:f64=1):void{raster.ellipse(x,y,rx,ry,colorBits(c),a);}disc(x:f64,y:f64,r:f64,c:f64,a:f64=1):void{raster.disc(x,y,r,colorBits(c),a);}
  discAlpha(x:f64,y:f64,r:f64,c:f64,a:(d:f64,ang:f64)=>f64):void{alphaFn=a;drawDisc(x,y,r,colorBits(c),1,null,alpha);}circleAlpha(x:f64,y:f64,r:f64,c:f64,a:(d:f64,ang:f64)=>f64):void{alphaFn=a;drawEllipse(x,y,r,r,colorBits(c),1,null,alpha);}ellipseAlpha(x:f64,y:f64,rx:f64,ry:f64,c:f64,a:(d:f64,ang:f64)=>f64):void{alphaFn=a;drawEllipse(x,y,rx,ry,colorBits(c),1,null,alpha);}
  discColor(x:f64,y:f64,r:f64,c:(d:f64,a:f64)=>f64,a:f64=1):void{colorFn=c;drawDisc(x,y,r,0,a,color);}circleColor(x:f64,y:f64,r:f64,c:(d:f64,a:f64)=>f64,a:f64=1):void{colorFn=c;drawEllipse(x,y,r,r,0,a,color);}ellipseColor(x:f64,y:f64,rx:f64,ry:f64,c:(d:f64,a:f64)=>f64,a:f64=1):void{colorFn=c;drawEllipse(x,y,rx,ry,0,a,color);}
  arcColor(x:f64,y:f64,r:f64,w:f64,a0:f64,a1:f64,c:(u:f64,v:f64)=>f64,a:f64=1):void{arcX=x;arcY=y;arcR=r;arcW=w;arcA=a0;arcSpan=a1-a0;arcAlpha=a;colorFn=c;raster.shade(x-r,y-r,x+r,y+r,arcPixel);}
  glow(x:f64,y:f64,r:f64,c:f64,k:f64=.5):void{raster.glow(x,y,r,colorBits(c),k);}glowLine(x:f64,y:f64,x1:f64,y1:f64,r:f64,c:f64,k:f64=.5):void{raster.glowLine(x,y,x1,y1,r,colorBits(c),k);}glowRing(x:f64,y:f64,R:f64,r:f64,c:f64,k:f64=.5):void{raster.glowRing(x,y,R,r,colorBits(c),k);}
  shade(x0:f64,y0:f64,x1:f64,y1:f64,fn:(x:f64,y:f64,o:PaintValue)=>f64):void{shader=fn;raster.shade(x0,y0,x1,y1,shadePixel);}each(x0:f64,y0:f64,x1:f64,y1:f64,fn:(x:f64,y:f64,sx:f64,sy:f64)=>void):void{eachFn=fn;raster.each(x0,y0,x1,y1,eachPixel);}
}
let eachFn:((x:f64,y:f64,sx:f64,sy:f64)=>void)|null=null;
function eachPixel(x:f64,y:f64,sx:i32,sy:i32):void{eachFn!(x,y,sx,sy);}
export const canvas=new Writer();
export function clipTo(p:Writer):Writer{return p;}
// Each field owns its sorted samples: two burning fronts coexist in one effect.
export class ScalarField{
 f:Float32Array=new Float32Array(57600);g:Float32Array=new Float32Array(57600);ny:Float32Array=new Float32Array(57600);order:Uint32Array=new Uint32Array(57600);lo:f64=Infinity;hi:f64=-Infinity;ox:f64=0;oy:f64=0;
 below(v:f64):f64{let a:i32=0,b:i32=this.order.length;while(a<b){const m=(a+b)>>1;if(this.f[this.order[m]]<v)a=m+1;else b=m;}return a;}
}
export function field(fn:(x:f64,y:f64)=>f64,gmin:f64=.45,gmax:f64=3):ScalarField{
 const q=new ScalarField();for(let y:i32=0;y<180;y++)for(let x:i32=0;x<320;x++){const v=fn(x+.5,y+.5),i=y*320+x;q.f[i]=f32(v);q.lo=Math.min(q.lo,v);q.hi=Math.max(q.hi,v);q.order[i]=i;}
 for(let y:i32=0;y<180;y++)for(let x:i32=0;x<320;x++){const xa=max(0,x-1),xb=min(319,x+1),ya=max(0,y-1),yb=min(179,y+1),gx=(f64(q.f[y*320+xb])-q.f[y*320+xa])/(xb-xa),gy=(f64(q.f[yb*320+x])-q.f[ya*320+x])/(yb-ya),L=hypot(gx,gy);q.g[y*320+x]=f32(1/clamp(L,gmin,gmax));q.ny[y*320+x]=f32(L>1e-6?gy/L:0);}
 const tmp=new Uint32Array(57600);for(let w:i32=1;w<57600;w*=2)for(let lo:i32=0;lo<57600;lo+=2*w){const mid=min(lo+w,57600),hi=min(lo+2*w,57600);let i=lo,j=mid,k=lo;while(i<mid||j<hi){if(j>=hi||(i<mid&&q.f[q.order[i]]<=q.f[q.order[j]]))tmp[k++]=q.order[i++];else tmp[k++]=q.order[j++];}for(let p=lo;p<hi;p++)q.order[p]=tmp[p];}return q;
}
export class PixelWriter{sx:i32=0;sy:i32=0;at(i:f64):void{this.sx=i32(i)%320;this.sy=i32(i)/320;}put(c:f64,a:f64=1):void{raster.put(this.sx,this.sy,colorBits(c),a);}add(c:f64,k:f64):void{raster.add(this.sx,this.sy,colorBits(c),k);}blend(c:f64,a:f64):void{raster.blendPx(this.sx,this.sy,colorBits(c),a);}}
export function pixels(p:Writer):PixelWriter{return new PixelWriter();}
function colors(c:Array<f64>):Array<u32>{const out=new Array<u32>(c.length);for(let i=0;i<c.length;i++)out[i]=colorBits(c[i]);return out;}
export class Particles{
  native:NativeParticles;constructor(r:Rng,ground:((x:f64)=>f64)|null=null,sparks:Array<f64>=[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],haze:f64=0){this.native=new NativeParticles(r,colors(sparks));this.native.ground=ground;this.native.haze=colorBits(haze);}
  get list():Array<Particle>{return changetype<Array<Particle>>(this.native.list);}set list(v:Array<Particle>){this.native.list=changetype<Array<BasicParticle>>(v);}get t():f64{return this.native.t;}set t(v:f64){this.native.t=v;}get sparks():Array<f64>{return changetype<Array<f64>>(0);}set sparks(v:Array<f64>){this.native.sparks=colors(v);}get count():f64{return this.native.list.length;}get ground():((x:f64)=>f64)|null{return this.native.ground;}set ground(v:((x:f64)=>f64)|null){this.native.ground=v;}get onLand():((x:f64,y:f64)=>void)|null{return this.native.onLand;}set onLand(v:((x:f64,y:f64)=>void)|null){this.native.onLand=v;}get haze():f64{return this.native.haze;}set haze(c:f64){this.native.haze=colorBits(c);}
  spawn(k:f64,x:f64,y:f64,vx:f64,vy:f64,life:f64,c:f64=WHITE,size:f64=1,delay:f64=0,flag:f64=0):void{this.native.spawn(i32(k),x,y,vx,vy,life,colorBits(c),size,delay,i32(flag));}update(dt:f64):void{this.native.update(dt);}draw(back:f64=-1):void{this.native.draw(isNaN(back)?-1:i32(back));}puffs(a:Array<f64>,back:bool):void{this.native.puffs(colors(a),back);}
}
export class Lights{native:NativeLights=new NativeLights();add(x:f64,y:f64,r:f64,c:f64,k:f64,life:f64):void{this.native.add(x,y,r,colorBits(c),k,life);}update(dt:f64):void{this.native.update(dt);}draw():void{this.native.draw();}}
export function sparkle(p:Writer,x:f64,y:f64,r:f64,c:f64,tip:f64,k:f64=.6):void{drawSparkle(x,y,r,colorBits(c),colorBits(tip),k);}
export function ease_inQuad(t:f64):f64{return t*t;}export function ease_outQuad(t:f64):f64{return 1-(1-t)*(1-t);}export function ease_inCubic(t:f64):f64{return t*t*t;}export function ease_outCubic(t:f64):f64{return 1-pow(1-t,3);}export function ease_inOutCubic(t:f64):f64{return t<.5?4*t*t*t:1-pow(-2*t+2,3)/2;}
export function ease_inExpo(t:f64):f64{return t<=0?0:pow(2,10*t-10);}export function ease_outExpo(t:f64):f64{return t>=1?1:1-pow(2,-10*t);}export function ease_inQuart(t:f64):f64{return t*t*t*t;}export function ease_outQuart(t:f64):f64{return 1-pow(1-t,4);}export function ease_inSine(t:f64):f64{return 1-cos(t*Math.PI/2);}export function ease_outSine(t:f64):f64{return sin(t*Math.PI/2);}export function ease_inOutSine(t:f64):f64{return -(cos(Math.PI*t)-1)/2;}
export function ease_inBack(t:f64,s:f64=1.70158):f64{return t<=0?0:t>=1?1:(s+1)*t*t*t-s*t*t;}export function ease_outBack(t:f64,s:f64=1.70158):f64{return t<=0?0:t>=1?1:1+(s+1)*pow(t-1,3)+s*pow(t-1,2);}

export function ease_inOutQuad(t:f64):f64{return t<.5?2*t*t:1-pow(-2*t+2,2)/2;}

export const WHITE:f64=-1;export function colorBits(x:f64):u32{return u32(i64(x));}

export class Particle extends BasicParticle{hops:f64=0;constructor(k:i32=0,x:f64=0,y:f64=0,vx:f64=0,vy:f64=0,life:f64=0,col:u32=0,size:f64=1,seed:f64=0,delay:f64=0,flag:i32=0){super(k,x,y,vx,vy,life,col,size,seed,delay,flag);}}
