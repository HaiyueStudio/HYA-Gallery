import {hex} from '../../vendor/pixelfx/src/core/color.js';
/** Fit a trimmed custom silhouette inside the original 24×38 body/block footprint. */
export function iceActor(image){
  const raw=new Uint32Array(image.width*image.height);let x0=image.width,y0=image.height,x1=0,y1=0;
  for(const r of image.runs){x0=Math.min(x0,r.x);y0=Math.min(y0,r.y);x1=Math.max(x1,r.x+r.w);y1=Math.max(y1,r.y+r.h);for(let y=r.y;y<r.y+r.h;y++)raw.fill(hex(r.color),y*image.width+r.x,y*image.width+r.x+r.w);}
  const scale=Math.min(24/(x1-x0),38/(y1-y0)),w=Math.max(1,Math.round((x1-x0)*scale)),h=Math.max(1,Math.round((y1-y0)*scale)),pixels=new Uint32Array(w*h),data=new Uint8Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const sx=x0+Math.min(x1-x0-1,Math.floor((x+.5)*(x1-x0)/w)),sy=y0+Math.min(y1-y0-1,Math.floor((y+.5)*(y1-y0)/h)),i=y*w+x;pixels[i]=raw[sy*image.width+sx];data[i]=pixels[i]?1:0;}
  return {mask:{w,h,data},pixels,w,h,x:-Math.floor(w/2),y:-h,k:2,head:[0,-h],chest:[0,-Math.round(h*.65)]};
}
export function drawIceActor(p,actor){for(let y=0;y<actor.h;y++)for(let x=0;x<actor.w;x++){const color=actor.pixels[y*actor.w+x];if(color)p.px(actor.x+x,actor.y+y,color);}}
