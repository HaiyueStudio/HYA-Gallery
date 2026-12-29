// Compare actual GPU posters after downsampling and removing hue.
// FFmpeg is used solely to read the QA output, never to author a resource.
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {originals} from '../src/vfx/catalog.ts';
const dir=resolve('.artifacts/vfx',process.argv[2]??'chrome');
const w=32,h=18,size=w*h;
const pixels=execFileSync(process.env.FFMPEG??'ffmpeg',[
  '-loglevel','error','-start_number','0','-i',resolve(dir,'%d.png'),'-frames:v',String(originals.length),
  '-vf','scale='+w+':'+h+':flags=area','-pix_fmt','gray','-f','rawvideo','-'
],{maxBuffer:8*1024*1024});
if(pixels.length!==originals.length*size)throw Error('Run scripts/vfx-gpu.mjs first');
const frames=originals.map((e,i)=>{
  const signal=Float32Array.from(pixels.subarray(size*i,size*(i+1)),v=>Math.max(0,v-20));
  const energy=Math.hypot(...signal);
  return {id:e.id,i,energy,unit:signal.map(v=>v/energy)};
});
const pairs=[];
for(const b of frames)for(let j=0;j<b.i;j++){
  const a=frames[j];let dot=0;
  for(let k=0;k<size;k++)dot+=a.unit[k]*b.unit[k];
  if(dot>.9)pairs.push({a:a.i,b:b.i,names:a.id+' '+b.id,similarity:+dot.toFixed(4)});
}
pairs.sort((a,b)=>b.similarity-a.similarity);
console.log('Similar luminance patterns',pairs.length);
for(const row of pairs.slice(0,30))console.log(row.a,row.b,row.similarity,row.names);
console.log('Lowest contrast',frames.sort((a,b)=>a.energy-b.energy).slice(0,12).map(e=>e.i+':'+Math.round(e.energy)).join(' '));
