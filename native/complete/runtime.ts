import {glyph} from './fonts';
export {stableSort} from '../magic/sort';
import {colorBits} from './base';
export {colorBits} from './base';
import {rgb as originalRgb,mix as originalMix,scale as originalScale} from './base';
// Source-neutral painter extensions and replaceable static subject input.
import {Writer as BasicWriter,PaintValue,PARAM,clamp,atan2,round} from './base';
import {p,Paint} from '../advanced/core';
import {Actor as StaticActor} from '../lightning/actor';
import {disc as discShape,ellipse as ellipseShape} from '../advanced/drawing';
export {PARAM,configure,parameters,output,dimensions,composite,field,pixels,ScalarField,PixelWriter,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,lerp,fly,flyV,sparkle,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from './base';
export class MaskBits{w:f64;h:f64;data:Uint8Array;constructor(w:i32,h:i32,pixels:Uint32Array){this.w=w;this.h=h;this.data=new Uint8Array(w*h);for(let i:i32=0;i<w*h;i++)this.data[i]=pixels[i]?1:0;}}
export class MaskActor{w:f64;h:f64;x:f64;y:f64;k:f64;mask:MaskBits;pixels:Uint32Array;head:Array<f64>=[];chest:Array<f64>=[];eyes:Array<Array<f64>>|null=null;
 constructor(k:f64=2){const a=new StaticActor();this.w=a.w;this.h=a.h;this.x=a.x;this.y=a.y;this.k=k;this.pixels=a.pixels;this.mask=new MaskBits(a.w,a.h,a.pixels);this.head=[0,this.y];this.chest=[0,k==2?-26:this.y+11];this.eyes=k==2&&PARAM[5]==0?[[13,3],[15,3]]:null;}
}
let subject:MaskActor|null=null;
export function actorInput():MaskActor{if(!subject)subject=new MaskActor();return subject!;}
export function luma(c:f64):f64{const v=colorBits(c);return (.299*(v&255)+.587*((v>>8)&255)+.114*((v>>16)&255))/255;}
export function drawActor(writer:Writer,a:MaskActor,alpha:f64=1):void{for(let y:i32=0;y<i32(a.h);y++)for(let x:i32=0;x<i32(a.w);x++){const c=a.pixels[y*i32(a.w)+x];if(c)writer.dot(a.x+x,a.y+y,c,alpha);}}

let cf:((u:f64,v:f64)=>f64)|null=null,af:((u:f64,v:f64)=>f64)|null=null,c:f64=0,alpha:f64=1,x0:f64=0,y0:f64=0,dx:f64=0,dy:f64=0,radius:f64=0;
function beamPixel(x:f64,y:f64,o:Paint):u32{const L2=dx*dx+dy*dy||1e-9,u=clamp(((x-x0)*dx+(y-y0)*dy)/L2),px=x0+dx*u-x,py=y0+dy*u-y,d2=px*px+py*py;if(d2>radius*radius)return 0;const v=Math.sqrt(d2)/radius;o.a=af?af!(u,v):alpha;return colorBits(cf?cf!(u,v):c);}
let shapeX:f64=0,shapeY:f64=0,inner:f64=0,outer:f64=0;
function ringPixel(x:f64,y:f64,o:Paint):u32{const dx=x-shapeX,dy=y-shapeY,d2=dx*dx+dy*dy;if(d2>outer*outer||d2<inner*inner)return 0;const v=outer>inner?(Math.sqrt(d2)-inner)/(outer-inner||1):1,a=atan2(dy,dx);o.a=af?af!(v,a):alpha;return colorBits(cf?cf!(v,a):c);}
let polygon:Array<Array<f64>>=[];
function polyPixel(x:f64,y:f64,o:Paint):u32{let inside=false;for(let i:i32=0,j:i32=polygon.length-1;i<polygon.length;j=i++){const xi=polygon[i][0],yi=polygon[i][1],xj=polygon[j][0],yj=polygon[j][1];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside;}if(!inside)return 0;o.a=af?af!(x,y):alpha;return colorBits(cf?cf!(x,y):c);}
export class Writer extends BasicWriter{
 polyColor(pts:Array<Array<f64>>,color:(x:f64,y:f64)=>f64,a:f64=1):void{this.polyRun(pts,0,a,color,null);}polyAlpha(pts:Array<Array<f64>>,color:f64,a:(x:f64,y:f64)=>f64):void{this.polyRun(pts,color,1,null,a);}polyBoth(pts:Array<Array<f64>>,color:(x:f64,y:f64)=>f64,a:(x:f64,y:f64)=>f64):void{this.polyRun(pts,0,1,color,a);}
 private polyRun(pts:Array<Array<f64>>,col:f64,a:f64,color:((x:f64,y:f64)=>f64)|null,opacity:((x:f64,y:f64)=>f64)|null):void{let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(let i:i32=0;i<pts.length;i++){x0=Math.min(x0,pts[i][0]);y0=Math.min(y0,pts[i][1]);x1=Math.max(x1,pts[i][0]);y1=Math.max(y1,pts[i][1]);}polygon=pts;c=col;alpha=a;cf=color;af=opacity;p.shade(x0,y0,x1,y1,polyPixel);}
 outlineAlpha(m:MaskBits,x:f64,y:f64,col:f64,a:(x:f64,y:f64)=>f64):void{for(let yy:i32=-1;yy<=i32(m.h);yy++)for(let xx:i32=-1;xx<=i32(m.w);xx++)if(!maskAt(m,xx,yy)&&(maskAt(m,xx-1,yy)||maskAt(m,xx+1,yy)||maskAt(m,xx,yy-1)||maskAt(m,xx,yy+1)))this.dot(x+xx,y+yy,col,a(xx,yy));}
 text(s:string,x:f64,y:f64,color:f64,font:string="mini",k:f64=1,a:f64=1,align:string="left",outline:f64=NaN,shadow:f64=NaN):void{let w:f64=0;for(let i:i32=0;i<s.length;i++){const g=glyph(s.charAt(i),font);w+=(g?g.w:font=="mini"?2:3)+1;}w=max(0,w-1)*k;const left=round(align=="center"?x-w/2:align=="right"?x-w:x),top=round(y);for(let pass:i32=0;pass<3;pass++){if(pass==0&&isNaN(outline)||pass==1&&isNaN(shadow))continue;let xx:f64=0;for(let i:i32=0;i<s.length;i++){const g=glyph(s.charAt(i),font);if(g){for(let r:i32=0;r<g.rows.length;r++)for(let c:i32=0;c<g.w;c++)if(g.rows[r].charCodeAt(c)==49){const x0=left+(xx+c)*k,y0=top+r*k;if(pass==0)this.rect(x0-1,y0-1,k+2,k+2,outline,a);else if(pass==1)this.rect(x0+1,y0+1,k,k,shadow,a);else this.rect(x0,y0,k,k,color,a);}}xx+=(g?g.w:font=="mini"?2:3)+1;}}}

 tri(x0:f64,y0:f64,x1:f64,y1:f64,x2:f64,y2:f64,c:f64,a:f64=1):void{this.poly([[x0,y0],[x1,y1],[x2,y2]],c,a);}

 discBoth(x:f64,y:f64,r:f64,col:(u:f64,v:f64)=>f64,a:(u:f64,v:f64)=>f64):void{cf=col;af=a;discShape(x,y,r,0,1,shapeColor,shapeAlpha);}circleBoth(x:f64,y:f64,r:f64,col:(u:f64,v:f64)=>f64,a:(u:f64,v:f64)=>f64):void{cf=col;af=a;ellipseShape(x,y,r,r,0,1,shapeColor,shapeAlpha);}ellipseBoth(x:f64,y:f64,rx:f64,ry:f64,col:(u:f64,v:f64)=>f64,a:(u:f64,v:f64)=>f64):void{cf=col;af=a;ellipseShape(x,y,rx,ry,0,1,shapeColor,shapeAlpha);}
 beam(x:f64,y:f64,x1:f64,y1:f64,r:f64,col:f64,a:f64=1):void{this.beamRun(x,y,x1,y1,r,col,a,null,null);}beamColor(x:f64,y:f64,x1:f64,y1:f64,r:f64,col:(u:f64,v:f64)=>f64,a:f64=1):void{this.beamRun(x,y,x1,y1,r,0,a,col,null);}beamAlpha(x:f64,y:f64,x1:f64,y1:f64,r:f64,col:f64,a:(u:f64,v:f64)=>f64):void{this.beamRun(x,y,x1,y1,r,col,1,null,a);}beamBoth(x:f64,y:f64,x1:f64,y1:f64,r:f64,col:(u:f64,v:f64)=>f64,a:(u:f64,v:f64)=>f64):void{this.beamRun(x,y,x1,y1,r,0,1,col,a);}
 private beamRun(x:f64,y:f64,x1:f64,y1:f64,r:f64,col:f64,a:f64,color:((u:f64,v:f64)=>f64)|null,opacity:((u:f64,v:f64)=>f64)|null):void{x0=x;y0=y;dx=x1-x;dy=y1-y;r*=.5;radius=r;c=col;alpha=a;cf=color;af=opacity;p.shade(Math.min(x,x1)-r,Math.min(y,y1)-r,Math.max(x,x1)+r,Math.max(y,y1)+r,beamPixel);}
 ring(x:f64,y:f64,r:f64,w:f64,col:f64,a:f64=1):void{this.ringRun(x,y,r,w,col,a,null,null);}ringColor(x:f64,y:f64,r:f64,w:f64,col:(u:f64,v:f64)=>f64,a:f64=1):void{this.ringRun(x,y,r,w,0,a,col,null);}ringAlpha(x:f64,y:f64,r:f64,w:f64,col:f64,a:(u:f64,v:f64)=>f64):void{this.ringRun(x,y,r,w,col,1,null,a);}ringBoth(x:f64,y:f64,r:f64,w:f64,col:(u:f64,v:f64)=>f64,a:(u:f64,v:f64)=>f64):void{this.ringRun(x,y,r,w,0,1,col,a);}
 private ringRun(x:f64,y:f64,r:f64,w:f64,col:f64,a:f64,color:((u:f64,v:f64)=>f64)|null,opacity:((u:f64,v:f64)=>f64)|null):void{shapeX=x;shapeY=y;outer=r;inner=Math.max(0,r-w);c=col;alpha=a;cf=color;af=opacity;p.shade(x-r,y-r,x+r,y+r,ringPixel);}
 poly(pts:Array<Array<f64>>,col:f64,a:f64=1):void{let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;for(let i:i32=0;i<pts.length;i++){x0=Math.min(x0,pts[i][0]);y0=Math.min(y0,pts[i][1]);x1=Math.max(x1,pts[i][0]);y1=Math.max(y1,pts[i][1]);}polygon=pts;c=col;alpha=a;cf=null;af=null;p.shade(x0,y0,x1,y1,polyPixel);}
 polyline(pts:Array<Array<f64>>,col:f64,a:f64=1):void{for(let i:i32=1;i<pts.length;i++)this.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],col,a);}polylineColor(pts:Array<Array<f64>>,col:(u:f64)=>f64,a:f64=1):void{for(let i:i32=1;i<pts.length;i++)this.lineFn(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],col,a);}
 mask(m:MaskBits,x:f64,y:f64,col:f64,a:f64=1):void{for(let yy:i32=0;yy<i32(m.h);yy++)for(let xx:i32=0;xx<i32(m.w);xx++)if(m.data[yy*i32(m.w)+xx])this.dot(x+xx,y+yy,col,a);}maskColor(m:MaskBits,x:f64,y:f64,col:(x:f64,y:f64)=>f64,a:f64=1):void{for(let yy:i32=0;yy<i32(m.h);yy++)for(let xx:i32=0;xx<i32(m.w);xx++)if(m.data[yy*i32(m.w)+xx])this.dot(x+xx,y+yy,col(xx,yy),a);}
 outline(m:MaskBits,x:f64,y:f64,col:f64,a:f64=1):void{for(let yy:i32=-1;yy<=i32(m.h);yy++)for(let xx:i32=-1;xx<=i32(m.w);xx++)if(!maskAt(m,xx,yy)&&(maskAt(m,xx-1,yy)||maskAt(m,xx+1,yy)||maskAt(m,xx,yy-1)||maskAt(m,xx,yy+1)))this.dot(x+xx,y+yy,col,a);}outlineColor(m:MaskBits,x:f64,y:f64,col:(x:f64,y:f64)=>f64,a:f64=1):void{for(let yy:i32=-1;yy<=i32(m.h);yy++)for(let xx:i32=-1;xx<=i32(m.w);xx++)if(!maskAt(m,xx,yy)&&(maskAt(m,xx-1,yy)||maskAt(m,xx+1,yy)||maskAt(m,xx,yy-1)||maskAt(m,xx,yy+1)))this.dot(x+xx,y+yy,col(xx,yy),a);}
 sprite(rows:Array<string>,palette:Array<f64>,x:f64,y:f64,tint:f64=NaN,a:f64=1,k:f64=1,flip:bool=false,flipY:bool=false):void{const W=rows[0].length;for(let row:i32=0;row<rows.length;row++)for(let col:i32=0;col<rows[row].length;col++){const ch=rows[row].charCodeAt(col);if(ch==46||ch==32)continue;let c=tint;if(isNaN(c)){c=0;for(let i:i32=0;i<palette.length;i+=2)if(i32(palette[i])==ch){c=palette[i+1];break;}}if(!c)continue;const xx=flip?W-1-col:col,yy=flipY?rows.length-1-row:row;if(k==1)this.dot(x+xx,y+yy,c,a);else this.rect(x+xx*k,y+yy*k,k,k,c,a);}}
}
function maskAt(m:MaskBits,x:i32,y:i32):bool{return x>=0&&y>=0&&x<i32(m.w)&&y<i32(m.h)&&m.data[y*i32(m.w)+x]!=0;}
function shapeColor(u:f64,v:f64):u32{return colorBits(cf!(u,v));}
function shapeAlpha(u:f64,v:f64):f64{return af!(u,v);}
export const canvas=new Writer();
export function clipTo(writer:Writer):Writer{return writer;}

export class ScratchFrame{w:f64;h:f64;ox:f64=0;oy:f64=0;color:Uint32Array;light:Uint32Array;constructor(w:f64,h:f64){this.w=w;this.h=h;this.color=new Uint32Array(i32(w*h));this.light=new Uint32Array(i32(w*h));}}
export function createFrame(w:f64,h:f64):ScratchFrame{return new ScratchFrame(w,h);}

export function parseNumber(s:string):f64{return F64.parseFloat(s);}

@external("math","hypot") export declare function hypot3(x:f64,y:f64,z:f64):f64;

export const WHITE:f64=-1;export function rgb(r:f64,g:f64,b:f64):f64{return i32(originalRgb(r,g,b));}export function mix(a:f64,b:f64,t:f64):f64{return i32(originalMix(a,b,t));}export function scale(c:f64,k:f64):f64{return i32(originalScale(c,k));}

export function parameterText(slot:i32):string{const base=64+slot*32;let s="";for(let i:i32=0;i<min(24,i32(PARAM[base]));i++)s+=String.fromCharCode(i32(PARAM[base+1+i]));return s;}
