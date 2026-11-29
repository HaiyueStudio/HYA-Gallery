import {ANIMATION_VECTOR_SHAPE_EXTENSION_ID as VECTOR, type AnimationDocument, type AnimationNode, type AnimationTrack, type AnimationVectorShapeComponent} from '@haiyue/animation-spec';
export type RGBA = [number,number,number,number];
export type XY = [number,number];
export const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
export function rgba(hex:string,a=1):RGBA {return [parseInt(hex.slice(1,3),16)/255,parseInt(hex.slice(3,5),16)/255,parseInt(hex.slice(5,7),16)/255,a];}
export function mix(a:RGBA,b:RGBA,t:number):RGBA{return a.map((v,i)=>lerp(v,b[i],t)) as RGBA;}
export function random(seed:number):()=>number {let s=seed>>>0;return ()=>{s=(s+0x6d2b79f5)>>>0;let t=Math.imul(s^(s>>>15),1|s);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;};}
export class Builder {
  nodes:AnimationNode[]=[];tracks:AnimationTrack[]=[];private serial=0;
  duration:number;loop:boolean;name:string;
  constructor(name:string,duration:number,loop:boolean){this.name=name;this.duration=duration;this.loop=loop;this.nodes.push({id:'effect',transform:{position:[0,0]}});}
  rect(x:number,y:number,w:number,h:number,fill:RGBA,parent='effect'):string {
    const id=`n${this.serial++}`;this.nodes.push({id,parent,transform:{position:[x,y]},components:[{type:'shape2d',shape:'rect',size:[w,h],position:[w/2,h/2],fill}]});return id;
  }
  ellipse(x:number,y:number,w:number,h:number,fill:RGBA,parent='effect'):string{
    const id=this.rect(x,y,w,h,fill,parent);const component=this.nodes.at(-1)!.components![0];if(component.type==='shape2d')component.shape='ellipse';return id;
  }
  group(x=0,y=0,parent='effect'):string{const id=`g${this.serial++}`;this.nodes.push({id,parent,transform:{position:[x,y]}});return id;}
  path(points:XY[],fill:RGBA,parent='effect',additive=false):string{
    const id=`n${this.serial++}`;
    const component:AnimationVectorShapeComponent={type:VECTOR,commands:'M'+'L'.repeat(points.length-1)+'Z',values:points.flat(),fill:{kind:'solid',color:fill},...(additive?{blendMode:'additive' as const}:{})};
    this.nodes.push({id,parent,components:[component]});return id;
  }
  glow(x:number,y:number,r:number,color:RGBA,k=.3,parent='effect'):string {
    const points:XY[]=Array.from({length:24},(_,i)=>[Math.cos(i/24*Math.PI*2)*r,Math.sin(i/24*Math.PI*2)*r]);
    const id=this.path(points,color,parent,true),node=this.nodes.at(-1)!;node.transform={position:[x,y]};
    node.components=[{...(node.components![0] as AnimationVectorShapeComponent),fill:{kind:'radial-gradient',start:[0,0],end:[r,0],stops:[0,color[0],color[1],color[2],k,.28,color[0],color[1],color[2],k*.5,1,color[0],color[1],color[2],0]}}];return id;
  }
  track(id:string,property:AnimationTrack['property'],keys:[number,number|number[]][],interpolation:AnimationTrack['interpolation']='linear'):void{
    const map=new Map<number,number|number[]>();for(const [t,v]of keys)map.set(+clamp(t,0,this.duration).toFixed(6),v);
    const sorted=[...map].sort((a,b)=>a[0]-b[0]);if(!sorted.length)return;
    this.tracks.push({node:id,property,interpolation,times:sorted.map(x=>x[0]),values:sorted.flatMap(x=>typeof x[1]==='number'?[x[1]]:x[1])});
  }
  animate(id:string,property:AnimationTrack['property'],fn:(t:number)=>number|number[],fps=20,step=false):void{
    const n=Math.ceil(this.duration*fps),keys:[number,number|number[]][]=[];
    for(let i=0;i<=n;i++)keys.push([i/n*this.duration,fn(i/n*this.duration)]);this.track(id,property,keys,step?'step':'linear');
  }
  show(id:string,start:number,end:number,fade=.12):void {
    const eps=1e-4;this.track(id,'opacity',[[0,0],[Math.max(0,start-eps),0],[start,0],[Math.min(end,start+fade),1],[Math.max(start,end-fade),1],[end,0],[this.duration,0]]);
  }
  spark(x:number,y:number,vx:number,vy:number,life:number,start:number,color:RGBA,size=2,gravity=100):string {
    const id=this.rect(x,y,size,size,color);
    this.animate(id,'position',t=>{const a=clamp(t-start,0,life);return [Math.round(x+vx*a),Math.round(y+vy*a+.5*gravity*a*a)];},30,true);
    this.track(id,'scale',[[0,[1,1]],[start,[1,1]],[Math.min(this.duration,start+life),[.15,.15]]]);
    this.show(id,start,Math.min(this.duration,start+life),.03);return id;
  }
  freeze(at:number,seconds:number):void {
    const end=at+seconds;
    for(const track of this.tracks){
      const width=track.property==='position'||track.property==='scale'?2:1;
      const sample=(time:number):number[]=>{
        let i=0;while(i<track.times.length-1&&track.times[i+1]<=time)i++;
        const j=Math.min(i+1,track.times.length-1),u=track.interpolation==='step'?0:clamp((time-track.times[i])/(track.times[j]-track.times[i]||1));
        return Array.from({length:width},(_,k)=>lerp(track.values[i*width+k],track.values[j*width+k],u));
      };
      const frozen=sample(at),resume=sample(end),keys:[number,number[]][]=[];
      for(let i=0;i<track.times.length;i++)if(track.times[i]<at||track.times[i]>end+.0001)keys.push([track.times[i],Array.from(track.values).slice(i*width,(i+1)*width)]);
      keys.push([at,frozen],[end,frozen],[end+.0001,resume]);keys.sort((a,b)=>a[0]-b[0]);
      track.times=keys.map(k=>k[0]);track.values=keys.flatMap(k=>k[1]);
    }
  }
  finish():AnimationDocument {return {format:'haiyue-animation',version:'1.0',name:this.name,canvas:{width:320,height:180,coordinateSystem:'screen-y-down'},duration:this.duration,frameRate:30,endBehavior:this.loop?'loop':'hold',extensionsUsed:[VECTOR],nodes:this.nodes,tracks:this.tracks};}
}
export function ring(b:Builder,x:number,y:number,r:number,color:RGBA,sy=1,thickness=2):string {
  const g=b.group(x,y),n=48;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=(i+1)/n*Math.PI*2;b.path([[Math.cos(a)*r,Math.sin(a)*r*sy],[Math.cos(c)*r,Math.sin(c)*r*sy],[Math.cos(c)*(r-thickness),Math.sin(c)*(r-thickness)*sy],[Math.cos(a)*(r-thickness),Math.sin(a)*(r-thickness)*sy]],color,g);}
  return g;
}
