import {Builder, type RGBA} from './builder.ts';
export interface ActorRun {x:number;y:number;w:number;h:number;color:string;}
export interface ActorImage {width:number;height:number;runs:ActorRun[];}
export const DEFAULT_ACTOR: ActorImage={width:26,height:44,runs:[
  {x:8,y:0,w:10,h:2,color:'#b6c5d6'},{x:6,y:2,w:14,h:9,color:'#d3dce5'},
  {x:17,y:5,w:3,h:2,color:'#28394d'},{x:8,y:11,w:10,h:3,color:'#7f94ac'},
  {x:5,y:14,w:15,h:15,color:'#92a6bc'},{x:5,y:14,w:4,h:13,color:'#bdcbd8'},
  {x:1,y:15,w:4,h:16,color:'#8297ae'},{x:21,y:15,w:4,h:16,color:'#8297ae'},
  {x:6,y:29,w:6,h:13,color:'#687e99'},{x:15,y:29,w:5,h:13,color:'#8da2b9'},
  {x:4,y:42,w:8,h:2,color:'#c7d3df'},{x:15,y:42,w:8,h:2,color:'#c7d3df'},
]};
export function drawActor(b:Builder,x:number,y:number,color?:RGBA,image:ActorImage=DEFAULT_ACTOR):string{
  const g=b.group(x-image.width/2,y-image.height);
  for(const run of image.runs){const rgba=color??[parseInt(run.color.slice(1,3),16)/255,parseInt(run.color.slice(3,5),16)/255,parseInt(run.color.slice(5,7),16)/255,1] as RGBA;b.rect(run.x,run.y,run.w,run.h,rgba,g);}return g;
}
export function validateActor(value:unknown):ActorImage {
  const a=value as ActorImage;if(!a||!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<1||a.width>64||a.height<1||a.height>96||!Array.isArray(a.runs)||a.runs.length>1024)throw new TypeError('角色上限为 64 × 96 像素、1024 段色块；请减少尺寸或颜色复杂度');
  if(!a.runs.length)throw new TypeError('角色图片必须包含可见像素');
  for(const r of a.runs)if(![r.x,r.y,r.w,r.h].every(Number.isInteger)||r.x<0||r.y<0||r.w<1||r.h<1||r.x+r.w>a.width||r.y+r.h>a.height||!/^#[0-9a-f]{6}$/i.test(r.color))throw new TypeError('角色像素数据无效');return structuredClone(a);
}
