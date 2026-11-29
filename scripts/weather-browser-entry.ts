import {HyaPreview} from '../src/preview.ts';
import {encodePng,pngUri} from '../src/compiler/png.ts';
import {encodeHya} from '../src/hya-format.ts';
const canvas=document.querySelector<HTMLCanvasElement>('#canvas')!,stage=canvas.parentElement!,preview=new HyaPreview(canvas);
const referenceStage=document.createElement('div'),referenceCanvas=document.createElement('canvas');referenceStage.style.cssText='position:absolute;left:-1000px;top:0;width:320px;height:180px';referenceStage.append(referenceCanvas);document.body.append(referenceStage);const referencePreview=new HyaPreview(referenceCanvas),ready=Promise.all([preview.init(),referencePreview.init()]);
const frames=(n=3)=>new Promise<void>(resolve=>{const next=()=>--n<=0?resolve():requestAnimationFrame(next);requestAnimationFrame(next);});
Object.assign(window,{meleeQA:{
  async load(base64:string){await ready;preview.load(Uint8Array.from(atob(base64),c=>c.charCodeAt(0)).buffer,false);const size=preview.player!.animation.canvas;stage.style.width=size.width+'px';stage.style.height=size.height+'px';await frames(6);for(let i=0;i<180&&preview.player!.runtimeStats.pendingResourceCount;i++)await frames(1);if(preview.player!.runtimeStats.failedResourceCount)throw Error('Texture load failed');},
  async compare(time:number,rgba:string,images=true){
    preview.seek(time);const w=canvas.width,h=canvas.height,data=Uint8ClampedArray.from(atob(rgba),c=>c.charCodeAt(0));referenceStage.style.width=w+'px';referenceStage.style.height=h+'px';
    // Calibrate PNG upload/premultiplication through an independent, unanimated full-frame sprite.
    // The CPU test independently proves every atlas RGBA byte equals this original source frame.
    referencePreview.load(encodeHya({format:'haiyue-animation',version:'1.0',canvas:{width:w,height:h,coordinateSystem:'screen-y-down'},duration:1,resources:[{id:'original',type:'image',uri:pngUri(encodePng(w,h,data)),width:w,height:h,mimeType:'image/png'}],nodes:[{id:'original',components:[{type:'sprite2d',resource:'original',size:[w,h],position:[w/2,h/2]}]}],tracks:[],extensions:{'org.haiyue.gallery-authoring@1':{source:{pixelArt:true}}}}),false);
    await frames(3);for(let i=0;i<120&&referencePreview.player!.runtimeStats.pendingResourceCount;i++)await frames(1);if(referencePreview.player!.runtimeStats.failedResourceCount)throw Error('Original PNG load failed');await frames(1);
    const capture=document.createElement('canvas');capture.width=w;capture.height=h;const ctx=capture.getContext('2d')!;const capturePixels=(source:HTMLCanvasElement)=>{ctx.clearRect(0,0,w,h);ctx.drawImage(source,0,0);return ctx.getImageData(0,0,w,h).data;},actual=capturePixels(canvas),reference=capturePixels(referenceCanvas);
    let different=0,max=0,total=0;for(let i=0;i<actual.length;i++){const alpha=(i&~3)+3,a=i%4===3?actual[i]:Math.round(actual[i]*actual[alpha]/255),b=i%4===3?reference[i]:Math.round(reference[i]*reference[alpha]/255),d=Math.abs(a-b);if(d){different++;total+=d;max=Math.max(max,d);}}
    let actualPng='',referencePng='';if(images){ctx.fillStyle='#11131c';ctx.fillRect(0,0,w,h);ctx.drawImage(canvas,0,0);actualPng=capture.toDataURL();ctx.fillStyle='#11131c';ctx.fillRect(0,0,w,h);ctx.drawImage(referenceCanvas,0,0);referencePng=capture.toDataURL();}
    return {width:w,height:h,different,max,mean:total/actual.length,comparison:'premultiplied-rgba8 vs original single-frame GPU sprite',actualPng,referencePng,stats:preview.player!.runtimeStats,errors:[...preview.errors,...referencePreview.errors],time:preview.player!.currentTime};
  },
  async wrap(){const d=preview.player!.animation.duration;preview.seek(d-1/240);preview.player!.play();await frames(6);preview.player!.pause();await frames();return preview.player!.currentTime;},dispose(){preview.dispose();referencePreview.dispose();}
}});
