import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {weatherSpec} from '../src/compiler/weather-source.js';
import {createFrame,clearFrame,createFx,composite} from '../vendor/pixelfx/src/core/fx.js';
const names=process.argv.slice(2);if(!names.length)names.push('fog');
const report={startedAt:new Date().toISOString(),effects:[]};await mkdir('.artifacts/native-weather',{recursive:true});
for(const name of names){
 const spec=weatherSpec('weather/'+name),module=await WebAssembly.compile(await readFile(`native/weather/build/${name}.wasm`));
 const host={math:Math,env:{abort(...a){throw Error('WASM abort '+a.join(','));}}};
 const {exports:e}=await WebAssembly.instantiate(module,host),params=[spec.options.light,spec.options.seed,spec.options.density??1,spec.origin[1]];
 for(const [key,value]of Object.entries(spec.options))if(Array.isArray(value))for(const hex of value){const n=parseInt(hex.slice(1),16);params.push((0xff000000|(n&255)<<16|(n&0xff00)|n>>>16)>>>0);}
 new Float64Array(e.memory.buffer,e.parameters(),params.length).set(params);
 const fx=createFx(spec.mod,spec.options),f=createFrame(spec.width,spec.height,spec.box.x0,spec.box.y0),reference=new Uint8ClampedArray(spec.width*spec.height*4);let differences=0,max=0,samples=0,first=null,totalMs=0;
 const limit=process.env.QA_FRAME_LIMIT?Number(process.env.QA_FRAME_LIMIT):spec.frameCount;
 for(let i=0;i<limit;i++){
  if(i)fx.update(1/spec.fps);fx.draw(clearFrame(f));composite(f,reference,null);
  const start=performance.now();e.render(fx.t);totalMs+=performance.now()-start;
  const pixels=new Uint8Array(e.memory.buffer,e.output(),reference.length);let bad=0;for(let j=0;j<pixels.length;j++){const delta=Math.abs(pixels[j]-reference[j]);if(delta){bad++;differences++;max=Math.max(max,delta);}}
  if(bad&&!first){first={frame:i,time:fx.t,channels:bad};await writeFile(`.artifacts/native-weather/${name}-actual.rgba`,pixels);await writeFile(`.artifacts/native-weather/${name}-reference.rgba`,reference);}
  samples++;e.__collect();
 }
 const detail={name,frames:samples,differentChannels:differences,maxChannelError:max,firstDifference:first,meanRuntimeMs:totalMs/samples,wasmBytes:(await readFile(`native/weather/build/${name}.wasm`)).length,memoryBytes:e.memory.buffer.byteLength};report.effects.push(detail);console.log(JSON.stringify(detail));
}
report.status=report.effects.every(e=>!e.differentChannels)?'passed':'failed';report.finishedAt=new Date().toISOString();await writeFile('.artifacts/native-weather/cpu-report.json',JSON.stringify(report,null,2)+'\n');assert.equal(report.status,'passed','Native algorithm differs from the original');
