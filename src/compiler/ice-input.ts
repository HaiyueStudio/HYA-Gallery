import type {ActorImage} from './actor.ts';
/** Trim static artwork to the authored 24×38 footprint; preserve holes and nearest-neighbour colors. */
export function fitIceActor(image:ActorImage){
  const raw=new Uint32Array(image.width*image.height);let x0=image.width,y0=image.height,x1=0,y1=0;
  for(const r of image.runs){x0=Math.min(x0,r.x);y0=Math.min(y0,r.y);x1=Math.max(x1,r.x+r.w);y1=Math.max(y1,r.y+r.h);const n=parseInt(r.color.slice(1),16),c=(0xff000000|((n&255)<<16)|(n&0xff00)|(n>>>16))>>>0;for(let y=r.y;y<r.y+r.h;y++)raw.fill(c,y*image.width+r.x,y*image.width+r.x+r.w);}
  const k=Math.min(24/(x1-x0),38/(y1-y0)),w=Math.max(1,Math.round((x1-x0)*k)),h=Math.max(1,Math.round((y1-y0)*k)),pixels=new Uint32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const sx=x0+Math.min(x1-x0-1,Math.floor((x+.5)*(x1-x0)/w)),sy=y0+Math.min(y1-y0-1,Math.floor((y+.5)*(y1-y0)/h));pixels[y*w+x]=raw[sy*image.width+sx];}
  return {w,h,x:-Math.floor(w/2),y:-h,pixels};
}
export function withIceActor(module:string,image:ActorImage):string{
  const bytes=Uint8Array.from(atob(module),c=>c.charCodeAt(0)),marker=new TextEncoder().encode('HYAICEACTORv1!!!'),length=16+16+24*38*4+8;let cursor=8,start=-1,end=-1,count=0,entries=0,address=-1;
  const leb=()=>{let n=0,s=0,b;do{b=bytes[cursor++];n|=(b&127)<<s;s+=7;}while(b&128);return n>>>0;},encode=(n:number)=>{const out:number[]=[];do{const b=n&127;n>>>=7;out.push(b|(n?128:0));}while(n);return out;};
  while(cursor<bytes.length){const sectionStart=cursor,id=bytes[cursor++],size=leb(),sectionEnd=cursor+size;if(id!==11){cursor=sectionEnd;continue;}start=sectionStart;end=sectionEnd;count=leb();entries=cursor;for(let k=0;k<count;k++){const flags=leb();if(flags!==0&&flags!==2)throw Error('轮廓模板必须使用主动数据段');if(flags===2&&leb()!==0)throw Error('无效的轮廓内存');if(bytes[cursor++]!==0x41)throw Error('轮廓模板必须使用固定地址');const offset=leb();if(bytes[cursor++]!==0x0b)throw Error('无效的轮廓地址');const n=leb(),data=bytes.subarray(cursor,cursor+n);for(let i=0;i<=data.length-marker.length;i++)if(marker.every((b,j)=>data[i+j]===b)){if(address!==-1)throw Error('轮廓输入区域不唯一');address=offset+i;}cursor+=n;}if(cursor!==end)throw Error('无效的轮廓数据段');break;}
  if(address<0||start<0)throw Error('冻结程序缺少静态轮廓输入区域');
  const a=fitIceActor(image),input=new Uint8Array(length),view=new DataView(input.buffer);input.set(marker);input.set([72,89,65,69,78,68,33,33],length-8);[a.w,a.h,a.x,a.y].forEach((n,i)=>view.setInt32(16+i*4,n,true));a.pixels.forEach((n,i)=>view.setUint32(32+i*4,n,true));
  // Optimizers split zero-filled static data into sparse segments. Append a complete input segment at the
  // same reserved memory address; the last initializer wins, with no code or ABI changes.
  const signed=encode(address);if(signed[signed.length-1]&64){signed[signed.length-1]|=128;signed.push(0);} // signed i32.const LEB
  let prefix=bytes.subarray(0,start);cursor=8;
  while(cursor<start){const sectionStart=cursor,id=bytes[cursor++],size=leb(),sectionEnd=cursor+size;if(id===12){const dataCount=encode(count+1);prefix=new Uint8Array([...bytes.subarray(0,sectionStart),12,...encode(dataCount.length),...dataCount,...bytes.subarray(sectionEnd,start)]);break;}cursor=sectionEnd;}
  const extra=new Uint8Array([0,0x41,...signed,0x0b,...encode(input.length),...input]),body=new Uint8Array([...encode(count+1),...bytes.subarray(entries,end),...extra]),patched=new Uint8Array([...prefix,11,...encode(body.length),...body,...bytes.subarray(end)]);
  let binary='';for(const b of patched)binary+=String.fromCharCode(b);return btoa(binary);
}
