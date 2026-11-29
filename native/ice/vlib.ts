// Array-coordinate adapter for the original polygon topology. No render snapshots.
import {p,Rng,sin,cos,TAU,WHITE} from './core';
import {Point,Poly,centroid as cent,inPoly as inside,splitPoly as split} from './lib';
export type Vec=Array<f64>;
export type Polygon=Array<Vec>;
export type Cracks=Array<Polygon>;
export function points(pts:Polygon):Poly{const out:Poly=[];for(let i=0;i<pts.length;i++)out.push(new Point(pts[i][0],pts[i][1],pts[i].length>2?pts[i][2]:0));return out;}
export function vectors(pts:Poly):Polygon{const out:Polygon=[];for(let i=0;i<pts.length;i++)out.push([pts[i].x,pts[i].y]);return out;}
export function centroid(pts:Polygon):Point{return cent(points(pts));}
export function inPoly(pts:Polygon,x:f64,y:f64):bool{let on=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[i],b=pts[j];if((a[1]>y)!=(b[1]>y)&&x<((b[0]-a[0])*(y-a[1]))/(b[1]-a[1])+a[0])on=!on;}return on;}
export function splitPoly(pts:Polygon,x:f64,y:f64,a:f64):Array<Polygon>{const raw=split(points(pts),x,y,a),out:Array<Polygon>=[];for(let i=0;i<raw.length;i++)out.push(vectors(raw[i]));return out;}
export function translate(pts:Polygon,x:f64,y:f64):Polygon{const out:Polygon=[];for(let i=0;i<pts.length;i++)out.push([pts[i][0]+x,pts[i][1]+y]);return out;}
let fR:Rng=new Rng(),fInside:((x:f64,y:f64)=>bool)|null=null,fOut:Cracks=[],fLo:f64=1.6,fHi:f64=2.6,fFork:f64=.16;
function walk(x:f64,y:f64,d:f64,a:f64,len:f64,depth:i32):void{const R=fR,pts:Polygon=[[x,y,d]];for(let s:f64=0;s<len;s++){a+=R.range(-.55,.55);const st=R.range(fLo,fHi),nx=x+cos(a)*st,ny=y+sin(a)*st;if(!fInside!(nx,ny))break;x=nx;y=ny;d+=st;pts.push([x,y,d]);if(depth<2&&pts.length>2&&R.chance(fFork))walk(x,y,d,a+R.sign()*R.range(.6,1.2),Math.ceil(len*.5),depth+1);}if(pts.length>1)fOut.push(pts);}
export function fractures(R:Rng,inside:(x:f64,y:f64)=>bool,x:f64,y:f64,n:i32,len:f64=18,a0:f64=NaN,spread:f64=TAU,fork:f64=.16,lo:f64=1.6,hi:f64=2.6):Cracks{fR=R;fInside=inside;fOut=[];fLo=lo;fHi=hi;fFork=fork;if(isNaN(a0))a0=R.range(0,TAU);for(let i=0;i<n;i++)walk(x,y,0,a0+(f64(i)/n)*spread+R.range(-.3,.3)*Math.min(1,spread/TAU),len,0);return fOut;}
function segment(pts:Polygon,i:i32,reach:f64,ox:f64,oy:f64):Vec|null{const a=pts[i-1],b=pts[i];if(a[2]>=reach)return null;const u=Math.min(1,(reach-a[2])/Math.max(.01,b[2]-a[2]));return [a[0]+ox,a[1]+oy,a[0]+ox+(b[0]-a[0])*u,a[1]+oy+(b[1]-a[1])*u,reach-b[2]<3?1:0];}
export function drawFractures(cracks:Cracks,reach:f64,C:Array<u32>,ox:f64=0,oy:f64=0,hot:bool=true,a:f64=1):void{const n=C.length;for(let k=0;k<cracks.length;k++){const pts=cracks[k];for(let i=1;i<pts.length;i++){const s=segment(pts,i,reach,ox,oy);if(!s)break;p.line(s[0],s[1]+1,s[2],s[3]+1,C[i32(Math.min(2,n-1))],a);}}for(let k=0;k<cracks.length;k++){const pts=cracks[k];for(let i=1;i<pts.length;i++){const s=segment(pts,i,reach,ox,oy);if(!s)break;const tip=hot&&s[4]!=0;p.line(s[0],s[1],s[2],s[3],tip?WHITE:C[n-2],a);if(tip)p.glow(s[2],s[3],5,C[n-3],.5*a);else if(i%2)p.glow(s[2],s[3],3,C[n-3],.18*a);}}}
