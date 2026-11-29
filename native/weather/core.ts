// Runtime algorithms adapted from pixelfx core and weather/_lib, MIT.
// Copyright (c) 2026 Patch, Hugo Duprez. See THIRD_PARTY_NOTICES.txt.
// AssemblyScript: compiled algorithm, never a stored frame sequence.
@external('math','sin') export declare function sin(x:f64):f64;
@external('math','cos') export declare function cos(x:f64):f64;
@external('math','atan2') export declare function atan2(y:f64,x:f64):f64;
@external('math','pow') export declare function pow(x:f64,y:f64):f64;
@external('math','exp') export declare function exp(x:f64):f64;
@external('math','hypot') export declare function hypot(x:f64,y:f64):f64;
export const TAU:f64=Math.PI*2,WHITE:u32=0xffffffff;
export const W:i32=320,H:i32=180;
export let OY:i32=170;
export const P=new Float64Array(128),C=new Uint32Array(W*H),L=new Uint32Array(W*H),OUT=new Uint8Array(W*H*4);
export function parameters():i32{return <i32>P.dataStart;}
export function output():i32{return <i32>OUT.dataStart;}
export function dimensions():i32{return W|(H<<16);}
export function clamp(v:f64,a:f64=0,b:f64=1):f64{return Math.max(a,Math.min(b,v));}
export function round(v:f64):f64{return Math.floor(v+.5);}
export function wrap(v:f64,n:f64):f64{return ((v%n)+n)%n;}
export function smooth(a:f64,b:f64,v:f64):f64{const u=clamp((v-a)/(b-a));return u*u*(3-2*u);}
export function rgb(r:f64,g:f64,b:f64):u32{return 0xff000000|(<u32>r&255)|((<u32>g&255)<<8)|((<u32>b&255)<<16);}
export function mix(a:u32,b:u32,t:f64):u32{t=clamp(t);return rgb(f64(a&255)+(f64(b&255)-f64(a&255))*t,f64((a>>8)&255)+(f64((b>>8)&255)-f64((a>>8)&255))*t,f64((a>>16)&255)+(f64((b>>16)&255)-f64((a>>16)&255))*t);}
export function scale(c:u32,k:f64):u32{return rgb(Math.min(255,(c&255)*k),Math.min(255,((c>>8)&255)*k),Math.min(255,((c>>16)&255)*k));}
function hashStep(h:u32,n:f64):u32{h=(h^u32(i32(n)))*0x85ebca6b;h^=h>>13;h*=0xc2b2ae35;h^=h>>16;return h;}
export function hash(a:f64,b:f64=NaN,c:f64=NaN,d:f64=NaN):u32{let h=hashStep(0x9e3779b9,a);if(!isNaN(b))h=hashStep(h,b);if(!isNaN(c))h=hashStep(h,c);if(!isNaN(d))h=hashStep(h,d);return h;}
export function rand(a:f64,b:f64=NaN,c:f64=NaN,d:f64=NaN):f64{return f64(hash(a,b,c,d))/4294967296;}
export class Rng{ s:u32; constructor(seed:u32=1){this.s=seed?seed:1;} next():f64{let t=this.s+=0x6d2b79f5;t=(t^(t>>15))*(t|1);t^=t+(t^(t>>7))*(t|61);return f64(t^(t>>14))/4294967296;} range(a:f64,b:f64):f64{return a+(b-a)*this.next();} chance(p:f64):bool{return this.next()<p;} sign():f64{return this.next()<.5?-1:1;} }
const BAYER:StaticArray<f64>=[.03125,.53125,.15625,.65625,.78125,.28125,.90625,.40625,.21875,.71875,.09375,.59375,.96875,.46875,.84375,.34375];
export function bayer(x:f64,y:f64):f64{return BAYER[((i32(Math.floor(y))&3)<<2)|(i32(Math.floor(x))&3)];}
export function reset():void{OY=i32(P[3]);C.fill(0);L.fill(0);}
export function put(x:i32,y:i32,c:u32,a:f64=1):void{if(!c||a<1&&a<=BAYER[((y&3)<<2)|(x&3)]||x< -160||x>=160||y< -OY||y>=H-OY)return;C[(y+OY)*W+x+160]=c;}
export function dot(x:f64,y:f64,c:u32,a:f64=1):void{if(a>0)put(i32(Math.floor(x)),i32(Math.floor(y)),c,a);}
export function px(x:f64,y:f64,c:u32):void{put(i32(Math.floor(x)),i32(Math.floor(y)),c);}
export function light(x:f64,y:f64,c:u32,k:f64=1):void{ k*=P[0];if(k<=.004)return;const X=i32(Math.floor(x))+160,Y=i32(Math.floor(y))+OY;if(X<0||X>=W||Y<0||Y>=H)return;const i=Y*W+X,d=L[i];L[i]=rgb(Math.min(255,f64(d&255)+(c&255)*k),Math.min(255,f64((d>>8)&255)+((c>>8)&255)*k),Math.min(255,f64((d>>16)&255)+((c>>16)&255)*k));}
export function blend(x:f64,y:f64,c:u32,a:f64):void{if(!c||a<=.004)return;const X=i32(Math.floor(x))+160,Y=i32(Math.floor(y))+OY;if(X<0||X>=W||Y<0||Y>=H)return;const i=Y*W+X,d=C[i],da=f64(d>>24)/255,oa=a+da*(1-a),k=a/oa,j=1-k;C[i]=(u32(oa*255)<<24)|(u32(f64(c&255)*k+f64(d&255)*j)&255)|((u32(f64((c>>8)&255)*k+f64((d>>8)&255)*j)&255)<<8)|((u32(f64((c>>16)&255)*k+f64((d>>16)&255)*j)&255)<<16);}
export function glow(x:f64,y:f64,r:f64,c:u32,k:f64):void{if(r<1||k<=.004)return;const x0=i32(Math.max(-160,Math.floor(x-r))),x1=i32(Math.min(159,Math.ceil(x+r))),y0=i32(Math.max(-OY,Math.floor(y-r))),y1=i32(Math.min(H-OY-1,Math.ceil(y+r)));for(let py=y0;py<=y1;py++){const dy=(py+.5-y)/r;for(let xx=x0;xx<=x1;xx++){const dx=(xx+.5-x)/r,d=dx*dx+dy*dy;if(d>=1)continue;const f=1-Math.sqrt(d);light(xx,py,c,f*f*k);}}}
export function line(x0:f64,y0:f64,x1:f64,y1:f64,c:u32,a:f64=1,tail:f64=-1):void{let sx=i32(Math.floor(x0)),sy=i32(Math.floor(y0));const ex=i32(Math.floor(x1)),ey=i32(Math.floor(y1)),dx=abs(ex-sx),dy=-abs(ey-sy),stepx=sx<ex?1:-1,stepy=sy<ey?1:-1,n=Math.max(dx,-dy)||1;let err=dx+dy,i=0;for(;;){const u=f64(i++)/n;put(sx,sy,c,tail<0?a:a*(tail+(1-tail)*u));if(sx==ex&&sy==ey)break;const e2=2*err;if(e2>=dy){err+=dy;sx+=stepx;}if(e2<=dx){err+=dx;sy+=stepy;}}}
export class Paint{c:u32=0;a:f64=1;b:bool=false;l:u32=0;k:f64=0;clear():void{this.c=0;this.a=1;this.b=false;this.l=0;this.k=0;}}
const paint=new Paint();
export function pass(y0:f64,y1:f64,fn:(x:f64,y:f64,o:Paint)=>void):void{for(let y=i32(Math.max(-OY,Math.floor(y0)));y<=i32(Math.min(H-OY-1,Math.ceil(y1)));y++)for(let x=-160;x<160;x++){paint.clear();fn(x+.5,y+.5,paint);if(paint.c){if(paint.b)blend(x,y,paint.c,paint.a);else dot(x,y,paint.c,paint.a);}if(paint.k>0)light(x,y,paint.l?paint.l:paint.c,paint.k);}}
export class Row{c:Uint32Array=new Uint32Array(W);a:Float32Array=new Float32Array(W);b:Uint8Array=new Uint8Array(W);l:Uint32Array=new Uint32Array(W);k:Float32Array=new Float32Array(W);clear():void{this.c.fill(0);this.a.fill(1);this.b.fill(0);this.k.fill(0);}}
const row=new Row();
export function rows(y0:f64,y1:f64,fn:(y:f64,r:Row)=>void):void{for(let y=i32(Math.max(-OY,Math.floor(y0)));y<=i32(Math.min(H-OY-1,Math.ceil(y1)));y++){row.clear();fn(y+.5,row);for(let i=0;i<W;i++){const c=row.c[i];if(c){if(row.b[i])blend(i-160,y,c,row.a[i]);else dot(i-160,y,c,row.a[i]);}if(row.k[i]>0)light(i-160,y,row.l[i]?row.l[i]:c,row.k[i]);}}}
function byte(v:f64):u8{v=clamp(v,0,255);const i=Math.floor(v),f=v-i;return u8(i+(f>.5||f==.5&&(i32(i)&1)?1:0));}
export function composite():void{for(let i=0;i<W*H;i++){const c=C[i],l=L[i]&0xffffff;let r=f64(c&255),g=f64((c>>8)&255),b=f64((c>>16)&255),a=f64(c>>24);if(l){const lr=f64(l&255),lg=f64((l>>8)&255),lb=f64((l>>16)&255);if(a<255){const pa=a/255,pr=r*pa+lr,pg=g*pa+lg,pb=b*pa+lb,na=Math.min(1,Math.max(pa,Math.max(lr,Math.max(lg,lb))/255));if(na>0){r=Math.min(255,pr/na);g=Math.min(255,pg/na);b=Math.min(255,pb/na);a=na*255;}}else{r=Math.min(255,r+lr);g=Math.min(255,g+lg);b=Math.min(255,b+lb);}}OUT[i*4]=byte(r);OUT[i*4+1]=byte(g);OUT[i*4+2]=byte(b);OUT[i*4+3]=byte(a);}}
export function palette(offset:i32,n:i32):Uint32Array{const out=new Uint32Array(n);for(let i=0;i<n;i++)out[i]=u32(P[offset+i]);return out;}
export class Field{w:i32;h:i32;d:Float32Array;constructor(w:i32,h:i32){this.w=w;this.h=h;this.d=new Float32Array(w*h);}}
const fields=new Map<string,Field>();
export function field(seed:f64,w:i32=256,h:i32=128,cells:StaticArray<i32>=[4,8,16,32]):Field{const key=seed.toString()+':'+w.toString()+':'+h.toString()+':'+cells.join(',');if(fields.has(key))return fields.get(key);const f=new Field(w,h),d=f.d;let amp:f64=.5,total:f64=0;for(let z=0;z<cells.length;z++){const n=f64(cells[z]),cs=w/n,rr=Math.max(1,round(h/cs));for(let y=0;y<h;y++)for(let x=0;x<w;x++){const gx=x/cs,gy=f64(y)/h*rr,ix=Math.floor(gx),iy=Math.floor(gy),u=gx-ix,v=gy-iy,su=u*u*(3-2*u),sv=v*v*(3-2*v),a=rand(wrap(ix,n),wrap(iy,rr),seed,n),b=rand(wrap(ix+1,n),wrap(iy,rr),seed,n),c=rand(wrap(ix,n),wrap(iy+1,rr),seed,n),e=rand(wrap(ix+1,n),wrap(iy+1,rr),seed,n),top=a+(b-a)*su,bot=c+(e-c)*su;d[y*w+x]=fp32(f64(d[y*w+x])+(top+(bot-top)*sv)*amp);}total+=amp;amp*=.5;}for(let i=0;i<d.length;i++)d[i]=fp32(d[i]/total);fields.set(key,f);return f;}
export function sample(f:Field,u:f64,v:f64):f64{const x=i32(Math.floor(u)),y=i32(Math.floor(v)),fx=u-x,fy=v-y,m=f.w-1,n=f.h-1,x0=x&m,x1=(x+1)&m,y0=(y&n)*f.w,y1=((y+1)&n)*f.w,a=f64(f.d[y0+x0]),b=f64(f.d[y0+x1]),c=f64(f.d[y1+x0]),e=f64(f.d[y1+x1]);return a+(b-a)*fx+(c-a+(a-b-c+e)*fx)*fy;}
export function trips(t:f64,D:f64,n:i32,seed:f64,m0:f64,m1:f64,fn:(u:f64,k:f64,m:f64,i:i32)=>void):void{for(let i=0;i<n;i++){const m=m0+Math.floor(rand(seed,i,72)*(m1-m0+1)),s=t/D*m+rand(seed,i,71),k=Math.floor(s);fn(s-k,k,m,i);}}

export function fp32(value:f64):f32{return <f32>value;}
export function noise2(x:f64,y:f64,seed:f64=0):f64{const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy,ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy),a=rand(ix,iy,seed),b=rand(ix+1,iy,seed),c=rand(ix,iy+1,seed),d=rand(ix+1,iy+1,seed),ab=a+(b-a)*ux,cd=c+(d-c)*ux;return (ab+(cd-ab)*uy)*2-1;}
export function loopNoise(phase:f64,radius:f64=1,seed:f64=0):f64{const a=phase*TAU;return noise2(cos(a)*radius+50,sin(a)*radius+50,seed);}
export function sparkle(x:f64,y:f64,arm:f64,c:u32,tip:u32,k:f64=.6):void{const n=i32(round(arm)),X=Math.floor(x),Y=Math.floor(y);if(n<1)return;for(let d=1;d<=n;d++){const cc=d>n*.6?tip:c;px(X+d,Y,cc);px(X-d,Y,cc);px(X,Y+d,cc);px(X,Y-d,cc);}if(n>=3){px(X+1,Y+1,c);px(X+1,Y-1,c);px(X-1,Y+1,c);px(X-1,Y-1,c);}if(n>=6){px(X+2,Y+2,tip);px(X+2,Y-2,tip);px(X-2,Y+2,tip);px(X-2,Y-2,tip);}px(X,Y,WHITE);glow(x,y,4+n*2,c,k);}
export const AX:StaticArray<i32>=[1,-1,0,0],AY:StaticArray<i32>=[0,0,1,-1],DX:StaticArray<i32>=[1,-1,1,-1],DY:StaticArray<i32>=[1,-1,-1,1];
export function crown(x:f64,z:f64,age:f64,size:f64,hot:u32,cool:u32,white:u32,h:f64):bool{const life=.22+.14*size,u=age/life,X=round(x),Z=round(z);if(u>=1)return false;if(age<.1){const up=age<.033?1:age<.067?2:2+(size>.5?1:0);px(X,Z-1,age<.05?white:hot);for(let d=1;d<=i32(Math.min(up,size>.5?3:1));d++){px(X-d,Z-1-(d>1?d-1:0),d==1?hot:cool);px(X+d,Z-1-(d>1?d-1:0),d==1?hot:cool);}}if(u>.15){const w=i32(round(1+(1.5+3.5*size)*Math.sqrt(u))),gap=u>.55?Math.max(0,w-2):-1;for(let d=-w;d<=w;d++)if(abs(d)>gap)px(X+d,Z,abs(d)>=w-1&&u<.6?hot:cool);}const nd=size>.5?2:1,H=Math.floor(h*1e6);for(let d=0;d<nd;d++){const vx=(rand(H,d,1)-.5)*2*(20+30*size),vy=-(50+rand(H,d,2)*60*(.4+size)),y=Z-1+vy*age+475*age*age;if(y<Z-.5&&age<.3)px(x+vx*age,y,age<.1?white:hot);}return true;}
export function hex24(n:u32):u32{return 0xff000000|((n&255)<<16)|(n&0xff00)|(n>>16);}
