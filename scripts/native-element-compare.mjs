import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {elementParameters,elementReference} from './native-element-reference.mjs';
const names=process.argv.slice(2);if(!names.length)names.push('shadow/eclipse');
const report={startedAt:new Date().toISOString(),effects:[]};await mkdir('.artifacts/native-element',{recursive:true});
for(const name of names){const id=name,parameters=JSON.parse(process.env.QA_PARAMETERS??'{}'),s=elementReference(id,parameters),wasm=await readFile(`native/${id.split('/')[0]}/build/${id.split('/')[1]}.wasm`),module=await WebAssembly.compile(wasm),{exports:e}=await WebAssembly.instantiate(module,{math:Math,env:{abort(){throw Error('Native program abort');}}}),params=elementParameters(id,parameters);new Float64Array(e.memory.buffer,e.parameters(),params.length).set(params);let different=0,max=0,first=null,ms=0,frames=0;
 const limit=process.env.QA_FRAME_LIMIT?Number(process.env.QA_FRAME_LIMIT):s.frameCount;
 for(let i=0;i<limit;i++){if(i)s.fx.update(1/s.fps);const reference=s.render(),start=performance.now();e.render((()=>{let t=0;for(let f=0;f<i;f++)t+=1/s.fps;return t;})());ms+=performance.now()-start;const actual=new Uint8Array(e.memory.buffer,e.output(),reference.length);let bad=0;for(let j=0;j<actual.length;j++){const d=Math.abs(actual[j]-reference[j]);if(d){bad++;different++;max=Math.max(max,d);if(!first)first={frame:i,time:s.fx.t??i/s.fps,index:j,x:(j/4|0)%s.size[0]+s.box.x0,y:Math.floor((j/4|0)/s.size[0])+s.box.y0,channel:j%4,actual:actual[j],reference:reference[j]};}}
  if(bad&&first.frame===i){await writeFile(`.artifacts/native-element/${name.replace('/','-')}-actual.rgba`,actual);await writeFile(`.artifacts/native-element/${name.replace('/','-')}-reference.rgba`,reference);}frames++;e.__collect?.();
 }
 const result={id,parameters,frames,differentChannels:different,maxChannelError:max,firstDifference:first,meanRuntimeMs:ms/frames,memoryBytes:e.memory.buffer.byteLength,wasmBytes:wasm.length};report.effects.push(result);console.log(JSON.stringify(result));
}
report.status=report.effects.every(e=>!e.differentChannels)?'passed':'failed';report.finishedAt=new Date().toISOString();await writeFile(process.env.QA_REPORT??'.artifacts/native-element/cpu-report.json',JSON.stringify(report,null,2)+'\n');assert.equal(report.status,'passed');
