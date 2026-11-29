/** Node-only reference/thumbnail executor. Never linked into the browser player. */
export async function instantiateNativeRaster(component){
 const module=await WebAssembly.compile(Buffer.from(component.module,'base64'));
 const instance=await WebAssembly.instantiate(module,{math:Math,env:{abort(){throw Error('Native raster aborted');}}}),e=instance.exports;
 new Float64Array(e.memory.buffer,e.parameters(),component.parameters.length).set(component.parameters);
 return {render(time){e.render(time);const pixels=new Uint8Array(e.memory.buffer,e.output(),component.size[0]*component.size[1]*4).slice();e.__collect?.();return pixels;},memoryBytes:()=>e.memory.buffer.byteLength};
}
export function fixedTime(frame,fps=30){let t=0;for(let i=0;i<frame;i++)t+=1/fps;return t;}
