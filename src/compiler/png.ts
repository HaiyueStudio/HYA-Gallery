import pako from '../../vendor/pako/deflate.cjs';
const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);return c>>>0;});
const paeth=(a:number,b:number,c:number)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
function chunk(type:string,data:Uint8Array):Uint8Array {const out=new Uint8Array(data.length+12),view=new DataView(out.buffer);view.setUint32(0,data.length);out.set(new TextEncoder().encode(type),4);out.set(data,8);let crc=0xffffffff;for(const v of out.subarray(4,-4))crc=table[(crc^v)&255]^(crc>>>8);view.setUint32(out.length-4,(crc^0xffffffff)>>>0);return out;}
/** One encoder on Node and browser, independent of Canvas/OS PNG compression. */
export function encodePng(width:number,height:number,rgba:Uint8Array|Uint8ClampedArray,filtered=false):Uint8Array {
  if(rgba.length!==width*height*4)throw new Error('Invalid PNG pixels');
  const header=new Uint8Array(13),view=new DataView(header.buffer);view.setUint32(0,width);view.setUint32(4,height);header[8]=8;header[9]=6;
  const stride=width*4,raw=new Uint8Array((stride+1)*height);
  for(let y=0;y<height;y++){
    const row=rgba.subarray(y*stride,(y+1)*stride),at=y*(stride+1);let type=0;
    if(!filtered){raw.set(row,at+1);continue;}
    // Score all channels in one pass; sparse sampling aliases weather's Bayer patterns.
    const scores=[0,0,0,0],filters=[0,1,2,4];for(let x=0;x<stride;x++){const v=row[x],a=x>=4?row[x-4]:0,b=y?rgba[(y-1)*stride+x]:0,c=x>=4&&y?rgba[(y-1)*stride+x-4]:0,sub=(v-a)&255,up=(v-b)&255,p=(v-paeth(a,b,c))&255;scores[0]+=Math.min(v,256-v);scores[1]+=Math.min(sub,256-sub);scores[2]+=Math.min(up,256-up);scores[3]+=Math.min(p,256-p);}
    let best=Infinity;for(let i=0;i<scores.length;i++)if(scores[i]<best){best=scores[i];type=filters[i];}
    raw[at]=type;for(let x=0;x<stride;x++){const a=x>=4?row[x-4]:0,b=y?rgba[(y-1)*stride+x]:0,c=x>=4&&y?rgba[(y-1)*stride+x-4]:0,predictor=type===1?a:type===2?b:type===4?paeth(a,b,c):0;raw[at+1+x]=(row[x]-predictor)&255;}
  }
  const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',pako.deflate(raw,{level:6})),chunk('IEND',new Uint8Array())];
  const result=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let at=0;for(const part of parts){result.set(part,at);at+=part.length;}return result;
}
export function pngUri(bytes:Uint8Array):string {let text='';for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));return 'data:image/png;base64,'+btoa(text);}
