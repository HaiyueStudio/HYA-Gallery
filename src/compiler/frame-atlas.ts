import type {AnimationDocument,AnimationNode,AnimationTrack,AnimationImageResource} from '@haiyue/animation-spec';
import {encodePng,pngUri} from './png.ts';
import {validateEmbeddedResources} from '../self-contained.ts';
const pow2=(n:number)=>2**Math.ceil(Math.log2(n));
// STEP comparisons use exact <= and HYA serializes times as float32. A 1 µs lead
// prevents rounding upward from delaying a 30 Hz frame by a whole display tick.
const keyTime=(frame:number,fps:number)=>frame?frame/fps-1e-6:0;
/** Multiple standard sprite nodes switch pages at the same STEP key; no custom player is needed. */
export function frameAtlas(name:string,source:{width:number;height:number;fps:number;duration:number;loop:boolean;frames:Uint8ClampedArray[]},prefix='fire',compact=false):AnimationDocument {
  const {width,height,fps,duration,loop,frames}=source,columns=Math.min(Math.floor(2048/(width+2)),Math.ceil(Math.sqrt(frames.length*(height+2)/(width+2))));
  const capacity=columns*Math.floor(4096/(height+2)),resources:AnimationImageResource[]=[],nodes:AnimationNode[]=[],tracks:AnimationTrack[]=[];
  if(capacity<1)throw new Error('像素帧超出图集预算');
  for(let offset=0,page=0;offset<frames.length;offset+=capacity,page++){
    const count=Math.min(capacity,frames.length-offset),round=compact?(n:number)=>n:pow2,atlasWidth=round(columns*(width+2)),atlasHeight=round(Math.ceil(count/columns)*(height+2)),pixels=new Uint8Array(atlasWidth*atlasHeight*4),times:number[]=[],uv:number[]=[];
    for(let i=0;i<count;i++){const x=i%columns*(width+2)+1,y=Math.floor(i/columns)*(height+2)+1,frame=frames[offset+i];for(let row=0;row<height;row++)pixels.set(frame.subarray(row*width*4,(row+1)*width*4),((y+row)*atlasWidth+x)*4);times.push(keyTime(offset+i,fps));uv.push(x/atlasWidth,y/atlasHeight,width/atlasWidth,height/atlasHeight);}
    const resource=prefix+'-atlas-'+page,id=page?'page'+page:'effect';resources.push({id:resource,type:'image',uri:pngUri(encodePng(atlasWidth,atlasHeight,pixels,compact)),width:atlasWidth,height:atlasHeight,mimeType:'image/png'});
    nodes.push({id,components:[{type:'sprite2d',resource,size:[width,height],position:[width/2,height/2],uvRectTrack:{valueSize:4,times,values:uv,interpolation:'step'}}]});
    if(frames.length>capacity){const start=keyTime(offset,fps),end=keyTime(offset+count,fps),keys=new Map<number,number>([[0,page?0:1]]);if(page)keys.set(start,1);if(offset+count<frames.length)keys.set(end,0);const entries=[...keys].sort((a,b)=>a[0]-b[0]);tracks.push({node:id,property:'opacity',interpolation:'step',times:entries.map(k=>k[0]),values:entries.map(k=>k[1])});}
  }
  const doc:AnimationDocument={format:'haiyue-animation',version:'1.0',name,canvas:{width,height,coordinateSystem:'screen-y-down'},duration,frameRate:fps,endBehavior:loop?'loop':'hold',resources,nodes,tracks};validateEmbeddedResources(doc);return doc;
}
