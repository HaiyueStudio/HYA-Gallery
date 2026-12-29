import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// Probe the actual portrait coordinates before lighting and projection.
// A screenshot difference would also pick up highlights and passing wings.
export async function checkPose(page) {
  const source=await readFile(new URL('card.wgsl',import.meta.url),'utf8');
  const peaks=await page.evaluate(async code=>{
    const adapter=await navigator.gpu.requestAdapter();
    const device=await adapter.requestDevice();
    try {
      const module=device.createShaderModule({code:code+`
        @group(0) @binding(1) var<storage,read_write> peaks:array<atomic<u32>,3>;
        @compute @workgroup_size(60)
        fn probe(@builtin(global_invocation_id) id:vec3u) {
          let a=tau*f32(id.x)/360.;
          let look=array<vec2f,3>(vec2f(0.),vec2f(-.615,-.40),vec2f(.58,.40))[id.z];
          // A 13 x 12 grid spans the bun, temples, face, chin and earrings.
          let slot=max(id.y,155u)-155u;
          var uv=vec2f(.456,.086)+.0195*vec2f(f32(id.y%13u),f32(id.y/13u));
          if(slot==1u){uv=vec2f(.57,.018);}
          if(slot==2u){uv=vec2f(.87,.33);}
          let delta=figurePose(uv,a,look,armAngles(a)).uv-uv;
          atomicMax(&peaks[slot],u32(round(length(delta*vec2f(678,648))*1000.)));
        }`});
      const pipeline=await device.createComputePipelineAsync({layout:'auto',compute:{module,entryPoint:'probe'}});
      const buffer=device.createBuffer({size:12,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});
      const read=device.createBuffer({size:12,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});
      const encoder=device.createCommandEncoder();
      const pass=encoder.beginComputePass();
      pass.setPipeline(pipeline);
      pass.setBindGroup(0,device.createBindGroup({layout:pipeline.getBindGroupLayout(0),
        entries:[{binding:1,resource:{buffer}}]}));
      pass.dispatchWorkgroups(6,158,3);
      pass.end();
      encoder.copyBufferToBuffer(buffer,0,read,0,12);
      device.queue.submit([encoder.finish()]);
      await read.mapAsync(GPUMapMode.READ);
      return Array.from(new Uint32Array(read.getMappedRange()),x=>x/1000);
    } finally {device.destroy();}
  },source);
  const [head,tip,longHair]=peaks;
  console.log('Peak displacement in card units',{head,tip,longHair});
  assert(head<.01,'Facial features or hairpins deformed');
  assert(tip>1&&tip<6,'Loose strand is frozen or moving too far');
  assert(longHair>10,'Long hair no longer moves');
}
