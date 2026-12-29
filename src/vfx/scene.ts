import {Builder,rgba,random,mix,type XY,type RGBA} from '../compiler/builder.ts';
import type {AnimationVectorShapeComponent as Vector} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
export type Point=XY;
export type Ink=RGBA;
export const TAU=Math.PI*2;
export const polar=(r:number,a:number):Point=>[r*Math.cos(a),r*Math.sin(a)];
export const plus=([x,y]:Point,[a,b]:Point):Point=>[x+a,y+b];
export const alpha=(c:Ink,k:number):Ink=>[c[0],c[1],c[2],Math.min(1,Math.max(0,k))];
export const white:Ink=[1,.995,.975,1];
export const points=(count:number,fn:(t:number,i:number)=>Point)=>Array.from({length:count},(_,i)=>fn(i/(count-1),i));
export const polygon=(n:number,r:number,a=0,ratio=1)=>points(n,(_,i)=>{const [x,y]=polar(r,a+TAU*i/n);return [x,y*ratio]});
export type Stop=[number,Ink];
export type Paint=NonNullable<Vector['fill']>;
export const gradient=(start:Point,end:Point,stops:Stop[],radial=false):Paint=>({
  kind:radial?'radial-gradient':'linear-gradient',start,end,stops:stops.flatMap(([offset,color])=>[offset,...color])
});
export const star=(r:number,n=4,inner=.19,angle=0,ratio=1)=>points(n*2,(_,i)=>{
  const [x,y]=polar(r*(i%2?inner:1),angle+Math.PI*i/n);return [x,y*ratio];
});

// Keys are normalized to the hit, so a cinematic wind-up can use the same
// geometry as a short parry without changing the authored impact frame.
export class Scene extends Builder {
  c:Ink; accent:Ink; light:Ink; dark:Ink; rand:()=>number;
  impact:number; density:number; strength:number;
  constructor(e:Effect,p:Parameters){
    super(e.name,e.duration,e.loop);
    this.impact=e.posterTime/e.duration;
    this.c=rgba(String(p.color));this.accent=rgba(String(p.accent));
    this.light=mix(this.c,white,.79);this.dark=mix(this.c,[.005,.008,.035,1],.83);
    this.strength=Number(p.power);this.density=Number(p.particles);
    this.rand=random(Number(p.seed));
  }
  finish(){
    const doc=super.finish();
    doc.frameRate=60;doc.resources=[];
    return doc;
  }
  // Time is relative to the beat of this layer, not the first visible frame.
  beat=0;
  key(id:string,k:'position'|'rotation'|'opacity'|'scale',pairs:[number,number|Point][]){
    this.track(id,k,pairs.map(([t,v])=>[(this.impact+this.beat+t)*this.duration,v]));
  }
  fade(id:string,start:number,peak:number,hold:number,end:number,opacity=1){
    this.key(id,'opacity',[[start,0],[peak,opacity],[hold,opacity],[end,0]]);
  }
  zoom(id:string,...pairs:[number,number|Point][]){
    this.key(id,'scale',pairs.map(([t,v])=>[t,typeof v==='number'?[v,v]:v]));
  }
  pivot(parent:string,x=0,y=0,rotation=0,sx=1,sy=sx){
    const id=this.group(x,y,parent);
    this.nodes.at(-1)!.transform={position:[x,y],...(rotation?{rotation}:{}),...(sx!==1||sy!==1?{scale:[sx,sy] as Point}:{})};
    return id;
  }
  // Components sharing a transform stay on a single node.
  shape(parent:string,vertices:Point[],fill:Ink|Paint,add=false){
    this.draw(parent,'M'+'L'.repeat(vertices.length-1)+'Z',vertices.flat(),fill,add);
  }
  draw(parent:string,commands:string,values:number[],paint:Ink|Paint,add=false){
    const node=this.nodes.findLast(n=>n.id===parent)!;
    const fill:Paint=Array.isArray(paint)?{kind:'solid',color:paint}:paint;
    node.components=[...(node.components??[]),{type:'org.haiyue.vector-shape@1',commands,values,fill,...(add?{blendMode:'additive' as const}:{})}];
  }
  halo(g:string,x:number,y:number,r:number,col=this.c,opacity=.5,ratio=1){
    // Elliptical geometry needs an equally compressed brush.
    if(ratio!==1){g=this.pivot(g,x,y,0,1,ratio);x=0;y=0}
    const paint=gradient([x,y],[x+r,y],[[0,alpha(col,opacity)],[.24,alpha(col,opacity*.62)],[.59,alpha(col,opacity*.16)],[1,alpha(col,0)]],true);
    const q=.552285*r;
    this.draw(g,'MCCCCZ',[x+r,y,x+r,y+q,x+q,y+r,x,y+r,x-q,y+r,x-r,y+q,x-r,y,x-r,y-q,x-q,y-r,x,y-r,x+q,y-r,x+r,y-q,x+r,y],paint,true);
  }
  // Build a tapered strip along an arbitrary centreline. Normals at joins
  // use both neighbours so tight bends do not split into separate tiles.
  strip(g:string,path:Point[],width:number|((t:number)=>number),paint:Paint|Ink,add=false){
    const left:Point[]=[],right:Point[]=[];
    for(let i=0;i<path.length;i++){
      const [x,y]=path[i],[x0,y0]=path[Math.max(0,i-1)],[x1,y1]=path[Math.min(path.length-1,i+1)];
      const w=(typeof width==='number'?width:width(i/(path.length-1)))/Math.max(.001,Math.hypot(x1-x0,y1-y0))*.5;
      const u=(y1-y0)*w,v=(x0-x1)*w;
      left.push([x+u,y+v]);right.push([x-u,y-v]);
    }
    this.shape(g,[...left,...right.reverse()],paint,add);
  }
  line(g:string,a:Point,b:Point,w:number,c:Ink|Paint,add=false){this.strip(g,[a,b],w,c,add)}
  arc(g:string,x:number,y:number,r:number,from:number,sweep:number,width:number,paint:Ink|Paint,ratio=1,taper=false){
    const path=points(Math.max(6,Math.ceil(Math.abs(sweep)*Math.sqrt(r)*1.08)),t=>[x+r*Math.cos(from+t*sweep),y+ratio*r*Math.sin(from+t*sweep)]);
    this.strip(g,path,t=>taper?width*Math.sin(t*Math.PI)**.75:width,paint);
  }
  flash(g:string,x:number,y:number,r:number,c=this.light,ratio=1){
    this.shape(g,star(r,4,.115,.04,ratio).map(p=>plus(p,[x,y])),c,true);
    this.halo(g,x,y,r*.72,c,.6);
  }
  spray(parent:string,x:number,y:number,dir:number,angle:number,n:number,reach:number,kind='spark',delay=-.095){
    for(let i=0;i<Math.round(n*this.density);i++){
      const a=dir+(this.rand()-.5)*angle,d=(.35+.65*this.rand())*reach;
      const t=delay+this.rand()*.058,life=.22+.23*this.rand();
      const q=this.pivot(parent,x,y,a),color=i%3?this.c:this.accent;
      const l=1.2+this.rand()*2.6;
      if(kind==='petal'){
        this.draw(q,'MCCZ',[-l*2,0,-l,-l*1.6,l,-l*1.9,l*2,-.2,0,l*1.1,-l,l,-l*2,0],i%2?color:this.light);
      }else if(kind==='shard'){
        this.shape(q,[[-l*2,0],[l*.2,-l],[l*1.7,l*.12],[l*.4,l*.7]],color);
        this.shape(q,[[-l*2,0],[l*.2,-l],[l*1.7,l*.12]],this.light);
      }else if(kind==='star')this.shape(q,star(l*1.55,4,.23),i%2?this.light:color,true);
      else if(kind==='ink')this.shape(q,polygon(6,l,0,.75),i%3?this.dark:color);
      else this.shape(q,[[-l*4,0],[l,-.8],[l*2,0],[l,.8]],i%3?color:this.light,true);
      const dst=polar(d,a),pos=(f:number,h:number):Point=>[x+dst[0]*f,y+dst[1]*f+(kind==='star'?-10:kind==='spark'?10:32)*h];
      this.key(q,'position',[[t,[x,y]],[t+life*.25,pos(.57,.06)],[t+life*.6,pos(.88,.36)],[t+life,pos(1,1)]]);
      if(kind!=='spark')this.key(q,'rotation',[[t,a],[t+life,a+(this.rand()-.5)*10]]);
      this.zoom(q,[t,.28],[t+.057,1],[t+life,.04]);
      this.fade(q,t,t+.028,t+life*.48,t+life);
    }
  }
}
export type Brush=(s:Scene,g:string)=>void;
