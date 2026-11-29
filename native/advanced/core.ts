// Source-neutral extended raster/painter implementation, ported from pixelfx core. MIT.
import {sin,cos,hypot,atan2,round,clamp,rgb} from './math';
export {sin,cos,exp,pow,hypot,atan2,TAU,WHITE,round,clamp,smooth,wrap,mix,scale,rgb,hex24,rand,hash,Rng,noise,pnoise,NL,rng,ri} from './math';
export const P=new Float64Array(128);
let W:i32=1,H:i32=1,X0:i32=0,Y0:i32=0;
let C=new Uint32Array(1),L=new Uint32Array(1),OUT=new Uint8Array(4);
export function configure(w:i32,h:i32,x:i32,y:i32):void{W=w;H=h;X0=x;Y0=y;C=new Uint32Array(w*h);L=new Uint32Array(w*h);OUT=new Uint8Array(w*h*4);}
export function parameters():i32{return <i32>P.dataStart;}
export function output():i32{return <i32>OUT.dataStart;}
export function dimensions():i32{return W|(H<<16);}
export function colorAt(x:i32,y:i32):u32{const X=x-X0,Y=y-Y0;return X<0||Y<0||X>=W||Y>=H?0:C[Y*W+X];}
export function rawColor(x:i32,y:i32,c:u32):void{const X=x-X0,Y=y-Y0;if(X>=0&&Y>=0&&X<W&&Y<H)C[Y*W+X]=c;}
let scratch=new Uint8Array(0);
export function shiftOutput(dx:i32,dy:i32):void{if(!dx&&!dy)return;if(scratch.length!=OUT.length)scratch=new Uint8Array(OUT.length);scratch.fill(0);for(let y=0;y<H;y++){const yy=y+dy;if(yy<0||yy>=H)continue;const a=i32(Math.max(0,-dx)),b=i32(Math.min(W,W-dx));for(let x=a;x<b;x++)for(let c=0;c<4;c++)scratch[(yy*W+x+dx)*4+c]=OUT[(y*W+x)*4+c];}OUT.set(scratch);}
const BAYER:StaticArray<f64>=[.03125,.53125,.15625,.65625,.78125,.28125,.90625,.40625,.21875,.71875,.09375,.59375,.96875,.46875,.84375,.34375];
export class Paint{c:u32=0;a:f64=1;l:u32=0;k:f64=0;reset():void{this.c=0;this.a=1;this.l=0;this.k=0;}}
const out=new Paint();
export class Painter{
 get L():Uint32Array{return L;}get C():Uint32Array{return C;}get w():i32{return W;}get h():i32{return H;}get ox():i32{return X0;}get oy():i32{return Y0;}

 tx:f64=0;ty:f64=0;fx:f64=1;cs:f64=1;sn:f64=0;fade:f64=1;lightK:f64=1;
 reset():void{C.fill(0);L.fill(0);this.tx=0;this.ty=0;this.fx=1;this.cs=1;this.sn=0;this.fade=1;this.lightK=P[0];}
 place(x:f64,y:f64,flip:bool=false,angle:f64=0):void{this.tx=x;this.ty=y;this.fx=flip?-1:1;this.cs=cos(angle);this.sn=sin(angle);}
 toX(x:f64,y:f64):f64{return this.tx+x*this.fx*this.cs-y*this.sn;}
 toY(x:f64,y:f64):f64{return this.ty+x*this.fx*this.sn+y*this.cs;}
 cellX(x:f64,y:f64):i32{return i32(Math.floor(this.toX(Math.floor(x)+.5,Math.floor(y)+.5)));}
 cellY(x:f64,y:f64):i32{return i32(Math.floor(this.toY(Math.floor(x)+.5,Math.floor(y)+.5)));}
 put(sx:i32,sy:i32,c:u32,a:f64=1):void{if(!c)return;a*=this.fade;if(a<1&&a<=BAYER[((sy&3)<<2)|(sx&3)])return;const x=sx-X0,y=sy-Y0;if(x<0||y<0||x>=W||y>=H)return;C[y*W+x]=c;}
 add(sx:i32,sy:i32,c:u32,k:f64=1):void{k*=this.fade*this.lightK;if(k<=.004)return;const x=sx-X0,y=sy-Y0;if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x,d=L[i];L[i]=rgb(Math.min(255,f64(d&255)+(c&255)*k),Math.min(255,f64((d>>8)&255)+((c>>8)&255)*k),Math.min(255,f64((d>>16)&255)+((c>>16)&255)*k));}
 blendPx(sx:i32,sy:i32,c:u32,a:f64):void{a*=this.fade;if(!c||a<=.004)return;const x=sx-X0,y=sy-Y0;if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x,d=C[i],da=f64(d>>24)/255,oa=a+da*(1-a),k=a/oa;C[i]=(u32(oa*255)<<24)|(u32(f64(c&255)*k+f64(d&255)*(1-k))&255)|((u32(f64((c>>8)&255)*k+f64((d>>8)&255)*(1-k))&255)<<8)|((u32(f64((c>>16)&255)*k+f64((d>>16)&255)*(1-k))&255)<<16);}
 px(x:f64,y:f64,c:u32):void{this.put(this.cellX(x,y),this.cellY(x,y),c);}
 dot(x:f64,y:f64,c:u32,a:f64=1):void{if(a>0)this.put(this.cellX(x,y),this.cellY(x,y),c,a);}
 light(x:f64,y:f64,c:u32,k:f64=1):void{this.add(this.cellX(x,y),this.cellY(x,y),c,k);}
 blend(x:f64,y:f64,c:u32,a:f64):void{this.blendPx(this.cellX(x,y),this.cellY(x,y),c,a);}
 each(x0:f64,y0:f64,x1:f64,y1:f64,fn:(x:f64,y:f64,sx:i32,sy:i32)=>void):void{let ax:f64=Infinity,bx:f64=-Infinity,ay:f64=Infinity,by:f64=-Infinity;for(let k=0;k<4;k++){const x=k&1?x1:x0,y=k&2?y1:y0,sx=this.toX(x,y),sy=this.toY(x,y);ax=Math.min(ax,sx);bx=Math.max(bx,sx);ay=Math.min(ay,sy);by=Math.max(by,sy);}for(let sy=i32(Math.max(Math.floor(ay),Y0));sy<=i32(Math.min(Math.ceil(by),Y0+H-1));sy++)for(let sx=i32(Math.max(Math.floor(ax),X0));sx<=i32(Math.min(Math.ceil(bx),X0+W-1));sx++){const dx=f64(sx)+.5-this.tx,dy=f64(sy)+.5-this.ty;fn((dx*this.cs+dy*this.sn)*this.fx,-dx*this.sn+dy*this.cs,sx,sy);}}
 shade(x0:f64,y0:f64,x1:f64,y1:f64,fn:(x:f64,y:f64,o:Paint)=>u32):void{let ax:f64=Infinity,bx:f64=-Infinity,ay:f64=Infinity,by:f64=-Infinity;for(let k=0;k<4;k++){const x=k&1?x1:x0,y=k&2?y1:y0,sx=this.toX(x,y),sy=this.toY(x,y);ax=Math.min(ax,sx);bx=Math.max(bx,sx);ay=Math.min(ay,sy);by=Math.max(by,sy);}for(let sy=i32(Math.max(Math.floor(ay),Y0));sy<=i32(Math.min(Math.ceil(by),Y0+H-1));sy++)for(let sx=i32(Math.max(Math.floor(ax),X0));sx<=i32(Math.min(Math.ceil(bx),X0+W-1));sx++){const dx=f64(sx)+.5-this.tx,dy=f64(sy)+.5-this.ty;out.reset();const cc=fn((dx*this.cs+dy*this.sn)*this.fx,-dx*this.sn+dy*this.cs,out),c=cc?cc:out.c;if(c)this.put(sx,sy,c,out.a);if(out.k>0)this.add(sx,sy,out.l?out.l:c,out.k);}}
 line(x0:f64,y0:f64,x1:f64,y1:f64,c:u32,a:f64=1):void{this.lineFn(x0,y0,x1,y1,c,null,a);}
 lineFn(x0:f64,y0:f64,x1:f64,y1:f64,c:u32,fn:((u:f64)=>u32)|null=null,a:f64=1):void{let sx=this.cellX(x0,y0),sy=this.cellY(x0,y0);const ex=this.cellX(x1,y1),ey=this.cellY(x1,y1),dx=abs(ex-sx),dy=-abs(ey-sy),stepx=sx<ex?1:-1,stepy=sy<ey?1:-1,n=Math.max(dx,-dy)||1;let err=dx+dy,i=0;for(;;){const u=f64(i++)/n;this.put(sx,sy,fn?fn(u):c,a);if(sx==ex&&sy==ey)break;const e2=2*err;if(e2>=dy){err+=dy;sx+=stepx;}if(e2<=dx){err+=dx;sy+=stepy;}}}
 rect(x:f64,y:f64,w:f64,h:f64,c:u32,a:f64=1):void{for(let yy=round(y);yy<round(y+h);yy++)for(let xx=round(x);xx<round(x+w);xx++)this.put(this.cellX(xx,yy),this.cellY(xx,yy),c,a);}
 ellipse(cx:f64,cy:f64,rx:f64,ry:f64,c:u32,a:f64=1):void{this.ellipseFn(cx,cy,rx,ry,c,null,a);}
 ellipseFn(cx:f64,cy:f64,rx:f64,ry:f64,c:u32,fn:((d:f64,a:f64)=>u32)|null=null,alpha:f64=1):void{if(rx<=0||ry<=0)return;const ax=this.toX(cx,cy),ay=this.toY(cx,cy);for(let sy=i32(Math.max(Math.floor(ay-ry),Y0));sy<=i32(Math.min(Math.ceil(ay+ry),Y0+H-1));sy++)for(let sx=i32(Math.max(Math.floor(ax-rx),X0));sx<=i32(Math.min(Math.ceil(ax+rx),X0+W-1));sx++){const dx=(f64(sx)+.5-ax)/rx,dy=(f64(sy)+.5-ay)/ry,d2=dx*dx+dy*dy;if(d2>1)continue;this.put(sx,sy,fn?fn(Math.sqrt(d2),atan2(dy,dx)):c,alpha);}}
 circle(x:f64,y:f64,r:f64,c:u32,a:f64=1):void{if(r<.6){this.dot(x,y,c,a);return;}this.ellipse(x,y,r,r,c,a);}
 disc(x:f64,y:f64,r:f64,c:u32,a:f64):void{if(r<.5){this.blend(x,y,c,a);return;}const cx=this.toX(x,y),cy=this.toY(x,y);for(let sy=i32(Math.max(Math.floor(cy-r),Y0));sy<=i32(Math.min(Math.ceil(cy+r),Y0+H-1));sy++)for(let sx=i32(Math.max(Math.floor(cx-r),X0));sx<=i32(Math.min(Math.ceil(cx+r),X0+W-1));sx++){const dx=f64(sx)+.5-cx,dy=f64(sy)+.5-cy;if(dx*dx+dy*dy>r*r)continue;this.blendPx(sx,sy,c,a);}}
 glow(x:f64,y:f64,r:f64,c:u32,k:f64=.5):void{if(r<1||k<=.004)return;const cx=this.toX(x,y),cy=this.toY(x,y);for(let sy=i32(Math.max(Math.floor(cy-r),Y0));sy<=i32(Math.min(Math.ceil(cy+r),Y0+H-1));sy++){const dy=(f64(sy)+.5-cy)/r;for(let sx=i32(Math.max(Math.floor(cx-r),X0));sx<=i32(Math.min(Math.ceil(cx+r),X0+W-1));sx++){const dx=(f64(sx)+.5-cx)/r,d=dx*dx+dy*dy;if(d>=1)continue;const f=1-Math.sqrt(d);this.add(sx,sy,c,f*f*k);}}}
 glowLine(x0:f64,y0:f64,x1:f64,y1:f64,r:f64,c:u32,k:f64=.5):void{if(r<1||k<=.004)return;const ax=this.toX(x0,y0),ay=this.toY(x0,y0),bx=this.toX(x1,y1),by=this.toY(x1,y1),dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1e-9;for(let sy=i32(Math.max(Math.floor(Math.min(ay,by)-r),Y0));sy<=i32(Math.min(Math.ceil(Math.max(ay,by)+r),Y0+H-1));sy++)for(let sx=i32(Math.max(Math.floor(Math.min(ax,bx)-r),X0));sx<=i32(Math.min(Math.ceil(Math.max(ax,bx)+r),X0+W-1));sx++){const xx=f64(sx)+.5,yy=f64(sy)+.5,u=clamp(((xx-ax)*dx+(yy-ay)*dy)/L2),ex=ax+dx*u-xx,ey=ay+dy*u-yy,d=Math.sqrt(ex*ex+ey*ey)/r;if(d>=1)continue;const f=1-d;this.add(sx,sy,c,f*f*k);}}
 glowRing(x:f64,y:f64,R:f64,r:f64,c:u32,k:f64=.5):void{if(r<1||k<=.004)return;const cx=this.toX(x,y),cy=this.toY(x,y),e=R+r;for(let sy=i32(Math.max(Math.floor(cy-e),Y0));sy<=i32(Math.min(Math.ceil(cy+e),Y0+H-1));sy++)for(let sx=i32(Math.max(Math.floor(cx-e),X0));sx<=i32(Math.min(Math.ceil(cx+e),X0+W-1));sx++){const d=abs(hypot(f64(sx)+.5-cx,f64(sy)+.5-cy)-R)/r;if(d>=1)continue;const f=1-d;this.add(sx,sy,c,f*f*k);}}
}
export const p=new Painter();
export function palette(offset:i32,n:i32,reverse:bool=false):Array<u32>{const colors=new Array<u32>(n);for(let i=0;i<n;i++)colors[reverse?n-1-i:i]=u32(P[offset+i]);return colors;}
function byte(v:f64):u8{v=clamp(v,0,255);const i=Math.floor(v),f=v-i;return u8(i+(f>.5||f==.5&&(i32(i)&1)?1:0));}
export function composite():void{for(let i=0;i<W*H;i++){const c=C[i],l=L[i]&0xffffff;let r=f64(c&255),g=f64((c>>8)&255),b=f64((c>>16)&255),a=f64(c>>24);if(l){const lr=f64(l&255),lg=f64((l>>8)&255),lb=f64((l>>16)&255);if(a<255){const pa=a/255,pr=r*pa+lr,pg=g*pa+lg,pb=b*pa+lb,na=Math.min(1,Math.max(pa,Math.max(lr,Math.max(lg,lb))/255));if(na>0){r=Math.min(255,pr/na);g=Math.min(255,pg/na);b=Math.min(255,pb/na);a=na*255;}}else{r=Math.min(255,r+lr);g=Math.min(255,g+lg);b=Math.min(255,b+lb);}}OUT[i*4]=byte(r);OUT[i*4+1]=byte(g);OUT[i*4+2]=byte(b);OUT[i*4+3]=byte(a);}}
