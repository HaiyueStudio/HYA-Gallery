// Midpoint-displaced bolts and forks from pinned pixelfx core/shapes. MIT.
import {Rng,hypot,atan2,sin,cos} from './core';
export type Path=Array<Array<f64>>;
export class BoltOptions{jag:f64=.22;depth:f64=5;}
export class ForkOptions{count:f64=3;len:f64=20;jag:f64=.3;spread:f64=.9;}
export function bolt(r:Rng,x0:f64,y0:f64,x1:f64,y1:f64,o:BoltOptions=new BoltOptions()):Path{let pts:Path=[[x0,y0],[x1,y1]];for(let d=0;d<o.depth;d++){const next:Path=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],L=hypot(dx,dy),off=(r.next()*2-1)*o.jag*L;next.push([(a[0]+b[0])/2+(-dy/(L||1))*off,(a[1]+b[1])/2+(dx/(L||1))*off]);next.push(pts[i]);}pts=next;}return pts;}
export function forks(r:Rng,path:Path,o:ForkOptions=new ForkOptions()):Array<Path>{const out=new Array<Path>();for(let k=0;k<o.count;k++){const i=1+i32(Math.floor(r.next()*(path.length-2))),q=path[i],b=path[i-1],a=atan2(q[1]-b[1],q[0]-b[0])+(r.next()<.5?-1:1)*o.spread*(.4+.6*r.next()),l=o.len*(.4+.6*r.next()),op=new BoltOptions();op.jag=o.jag;op.depth=3;out.push(bolt(r,q[0],q[1],q[0]+cos(a)*l,q[1]+sin(a)*l,op));}return out;}
