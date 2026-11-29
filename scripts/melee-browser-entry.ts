import {HyaPreview} from '../src/preview.ts';
const canvas=document.querySelector<HTMLCanvasElement>('#canvas')!,stage=canvas.parentElement!,preview=new HyaPreview(canvas);
const ready=preview.init();
const frames=(n=3)=>new Promise<void>(resolve=>{const next=()=>--n<=0?resolve():requestAnimationFrame(next);requestAnimationFrame(next);});
Object.assign(window,{meleeQA:{
  async load(base64:string){await ready;const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));preview.load(bytes.buffer,false);const size=preview.player!.animation.canvas;stage.style.width=size.width+'px';stage.style.height=size.height+'px';await frames(6);for(let i=0;i<120&&preview.player!.runtimeStats.pendingResourceCount;i++)await frames(1);if(preview.player!.runtimeStats.failedResourceCount)throw Error('Texture load failed');},
  async compare(time:number,rgba:number[]|string,images=true){preview.seek(time);await frames();const w=canvas.width,h=canvas.height;
    const capture=document.createElement('canvas');capture.width=w;capture.height=h;const ctx=capture.getContext('2d')!;ctx.fillStyle='#11131c';ctx.fillRect(0,0,w,h);ctx.drawImage(canvas,0,0);const actual=ctx.getImageData(0,0,w,h).data,actualPng=images?capture.toDataURL():'';
    const data=typeof rgba==='string'?Uint8ClampedArray.from(atob(rgba),c=>c.charCodeAt(0)):new Uint8ClampedArray(rgba);
    const expected=document.createElement('canvas');expected.width=w;expected.height=h;expected.getContext('2d')!.putImageData(new ImageData(data,w,h),0,0);ctx.fillStyle='#11131c';ctx.fillRect(0,0,w,h);ctx.drawImage(expected,0,0);const reference=ctx.getImageData(0,0,w,h).data;
    let different=0,max=0,total=0;for(let i=0;i<actual.length;i++){const d=Math.abs(actual[i]-reference[i]);if(d){different++;total+=d;max=Math.max(max,d);}}
    return {width:w,height:h,different,max,mean:total/actual.length,actualPng,referencePng:images?capture.toDataURL():'',stats:preview.player!.runtimeStats,errors:preview.errors,time:preview.player!.currentTime};
  },async wrap(){const duration=preview.player!.animation.duration;preview.seek(duration-1/240);preview.player!.play();await frames(6);preview.player!.pause();await frames();return preview.player!.currentTime;},dispose(){preview.dispose();}
}});
