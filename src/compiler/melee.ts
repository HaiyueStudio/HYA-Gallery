import type {AnimationDocument} from '@haiyue/animation-spec';
import type {Effect,Parameters} from '../catalog.ts';
import {renderMelee,UPSTREAM_COMMIT} from './melee-source.js';
import {encodePng,pngUri} from './png.ts';
const pow2=(n:number)=>2**Math.ceil(Math.log2(n));
export function buildMelee(effect:Effect,parameters:Parameters):{document:AnimationDocument;origin:number[];events:{time:number;type:string;label:string;duration?:number}[];source:Record<string,unknown>} {
  const rendered=renderMelee(effect.id,parameters),{width,height,frames,fps,duration,origin}=rendered;
  const columns=Math.min(Math.floor(2048/(width+2)),Math.ceil(Math.sqrt(frames.length*(height+2)/(width+2))));
  const atlasWidth=pow2(columns*(width+2)),atlasHeight=pow2(Math.ceil(frames.length/columns)*(height+2));
  if(atlasWidth>4096||atlasHeight>4096)throw new Error('近战图集超出 4096 像素预算');
  const pixels=new Uint8Array(atlasWidth*atlasHeight*4),times:number[]=[],uv:number[]=[];
  frames.forEach((frame,i)=>{const x=(i%columns)*(width+2)+1,y=Math.floor(i/columns)*(height+2)+1;for(let row=0;row<height;row++)pixels.set(frame.subarray(row*width*4,(row+1)*width*4),((y+row)*atlasWidth+x)*4);times.push(i/fps);uv.push(x/atlasWidth,y/atlasHeight,width/atlasWidth,height/atlasHeight);});
  const uri=pngUri(encodePng(atlasWidth,atlasHeight,pixels));
  const document:AnimationDocument={format:'haiyue-animation',version:'1.0',name:effect.name,canvas:{width,height,coordinateSystem:'screen-y-down'},duration,frameRate:fps,endBehavior:'hold',resources:[{id:'melee-atlas',type:'image',uri,width:atlasWidth,height:atlasHeight,mimeType:'image/png'}],nodes:[{id:'effect',components:[{type:'sprite2d',resource:'melee-atlas',size:[width,height],position:[width/2,height/2],uvRectTrack:{valueSize:4,times,values:uv,interpolation:'step'}}]}],tracks:[]};
  const events=rendered.acted?[{time:0,type:'charge',label:'蓄力'},{time:Math.ceil(rendered.windup*fps)/fps,type:'release',label:'出招'},...rendered.hits.map(h=>({time:h.time,type:'hit',label:'命中停顿',duration:h.stop??0}))]:[];
  return {document,origin,events,source:{repository:'https://github.com/patch-gg/pixelfx',commit:UPSTREAM_COMMIT,path:`src/fx/${effect.id}.js`,mode:rendered.acted?'performance':'effect',fps,frames:frames.length,pixelArt:true,transparentComposite:'upstream composite(frame, rgba, null)',timing:rendered.timing}};
}
