import {inflateSync} from 'node:zlib';
import assert from 'node:assert/strict';
export function decodePng(uri:string){
  const bytes=Buffer.from(uri.split(',')[1],'base64'),width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20),parts:Buffer[]=[];
  for(let at=8;at<bytes.length;){const length=bytes.readUInt32BE(at);if(bytes.toString('ascii',at+4,at+8)==='IDAT')parts.push(bytes.subarray(at+8,at+8+length));at+=length+12;}
  const raw=inflateSync(Buffer.concat(parts)),stride=width*4,pixels=new Uint8Array(stride*height);
  for(let y=0;y<height;y++){const filter=raw[y*(stride+1)];assert.ok(filter<=4);for(let x=0;x<stride;x++){
    const at=y*stride+x,a=x>=4?pixels[at-4]:0,b=y?pixels[at-stride]:0,c=x>=4&&y?pixels[at-stride-4]:0,p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c),paeth=pa<=pb&&pa<=pc?a:pb<=pc?b:c;
    pixels[at]=(raw[y*(stride+1)+1+x]+(filter===0?0:filter===1?a:filter===2?b:filter===3?Math.floor((a+b)/2):paeth))&255;
  }}return {width,height,pixels};
}
