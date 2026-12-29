import type {AnimationDocument,AnimationNode,AnimationTrack,AnimationVectorShapeComponent} from '@haiyue/animation-spec';
const esc=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]!));
function sample(track:AnimationTrack,t:number):number[]{
  const width=track.property==='position'||track.property==='scale'?2:1;let i=0;
  while(i<track.times.length-1&&track.times[i+1]<=t)i++;
  const j=Math.min(i+1,track.times.length-1),u=track.interpolation==='step'?0:Math.max(0,Math.min(1,(t-track.times[i])/(track.times[j]-track.times[i]||1)));
  return Array.from({length:width},(_,k)=>track.values[i*width+k]+(track.values[j*width+k]-track.values[i*width+k])*u);
}
export function thumbnailSvg(doc:AnimationDocument,t:number,background=true,poster?:string):string {
  if(poster?.startsWith('data:image/png;base64,')){const {width:w,height:h}=doc.canvas;return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*2}" height="${h*2}">${background?`<rect width="${w}" height="${h}" fill="#11131c"/>`:''}<image width="${w}" height="${h}" href="${poster}" style="image-rendering:pixelated"/></svg>`;}
  const byParent=new Map<string,AnimationNode[]>(),tracks=new Map<string,AnimationTrack[]>();
  for(const n of doc.nodes){const k=n.parent??'';byParent.set(k,[...(byParent.get(k)??[]),n]);}
  for(const k of doc.tracks??[])tracks.set(k.node,[...(tracks.get(k.node)??[]),k]);
  const defs:string[]=[];let serial=0;
  const color=(v:readonly number[])=>`rgb(${v.slice(0,3).map(n=>Math.round(n*255)).join(',')})`;
  function render(n:AnimationNode):string {
    const values:Record<string,number[]>={position:[...(n.transform?.position??[0,0])],scale:[...(n.transform?.scale??[1,1])],rotation:[n.transform?.rotation??0],opacity:[n.transform?.opacity??1]};
    for(const tr of tracks.get(n.id)??[])values[tr.property]=sample(tr,t);
    if((n.start!==undefined&&t<n.start)||(n.duration!==undefined&&t>=(n.start??0)+n.duration)||values.opacity[0]<=0)return '';
    let body='';
    for(const comp of n.components??[]){
      if(comp.type==='shape2d'){
        const c=comp as {shape:string;size:readonly number[];fill:readonly number[];position?:readonly number[]},[x,y]=c.position??[0,0];
        body+=c.shape==='ellipse'?`<ellipse cx="${x}" cy="${y}" rx="${c.size[0]/2}" ry="${c.size[1]/2}" fill="${color(c.fill)}" fill-opacity="${c.fill[3]}"/>`:`<rect x="${x-c.size[0]/2}" y="${y-c.size[1]/2}" width="${c.size[0]}" height="${c.size[1]}" fill="${color(c.fill)}" fill-opacity="${c.fill[3]}"/>`;
      } else if(comp.type==='sprite2d'){
        const c=comp as {resource:string;size:readonly number[];position?:readonly number[];uvRect?:readonly number[];uvRectTrack?:{times:readonly number[];values:readonly number[]}},r=doc.resources?.find(r=>r.id===c.resource);
        if(r?.type==='image'&&r.uri.startsWith('data:image/png;base64,')){
          let uv=c.uvRect??[0,0,1,1];if(c.uvRectTrack){let i=0;while(i<c.uvRectTrack.times.length-1&&c.uvRectTrack.times[i+1]<=t)i++;uv=Array.from(c.uvRectTrack.values).slice(i*4,i*4+4);}
          const [x,y]=c.position??[0,0],[w,h]=c.size;
          body+=`<svg x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" viewBox="${uv[0]*r.width!} ${uv[1]*r.height!} ${uv[2]*r.width!} ${uv[3]*r.height!}" overflow="hidden"><image width="${r.width}" height="${r.height}" href="${r.uri}" style="image-rendering:pixelated"/></svg>`;
        }
      } else if(comp.type==='org.haiyue.vector-shape@1'){
        const c=comp as AnimationVectorShapeComponent;let k=0;const d=[...c.commands].map(op=>op==='Z'?'Z':`${op}${Array.from({length:op==='C'?6:op==='Q'?4:2},()=>c.values[k++]).join(' ')}`).join(' ');let fill='none',alpha=1;
        if(c.fill?.kind==='solid'){fill=color(c.fill.color);alpha=c.fill.color[3];}
        else if(c.fill?.kind==='radial-gradient'||c.fill?.kind==='linear-gradient'){
          const id=`rad${serial++}`,f=c.fill;let stops='';for(let i=0;i<f.stops.length;i+=5)stops+=`<stop offset="${f.stops[i]}" stop-color="${color(Array.from(f.stops).slice(i+1,i+5))}" stop-opacity="${f.stops[i+4]}"/>`;
          if(f.kind==='linear-gradient')defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f.start[0]}" y1="${f.start[1]}" x2="${f.end[0]}" y2="${f.end[1]}">${stops}</linearGradient>`);
          else defs.push(`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f.start[0]}" cy="${f.start[1]}" r="${Math.hypot(f.end[0]-f.start[0],f.end[1]-f.start[1])}">${stops}</radialGradient>`);fill=`url(#${id})`;
        }
        body+=`<path d="${esc(d)}" fill="${fill}" opacity="${alpha}"${c.blendMode==='additive'?' style="mix-blend-mode:screen"':''}/>`;
      }
    }
    for(const child of byParent.get(n.id)??[])body+=render(child);
    return `<g transform="translate(${values.position.join(' ')}) rotate(${values.rotation[0]*180/Math.PI}) scale(${values.scale.join(' ')})" opacity="${values.opacity[0]}">${body}</g>`;
  }
  const body=(byParent.get('')??[]).map(render).join('');
  const {width:w,height:h}=doc.canvas;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w*2}" height="${h*2}"><defs>${defs.join('')}</defs>${background?`<rect width="${w}" height="${h}" fill="#11131c"/>`:''}${body}</svg>`;
}
