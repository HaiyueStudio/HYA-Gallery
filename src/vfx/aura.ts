import {type Scene,TAU,alpha,star,polygon,type Point} from './scene.ts';

// A permanent underlay carries the motion through the end of a burst.
// Use cyclic keys in seconds, bypassing the hit/charge timing of the burst.
export function aura(s:Scene,theme:string){
  const flat=/ripple|coil|dunes|lotus|gate|ascend/.test(theme);
  const angular=/hex|guard|crest|lock|signal|atom|iris/.test(theme);
  const botanical=/flower|clover|vine|lotus|monarch|swarm/.test(theme);
  const shadow=/bat|ghost|tentacles|moon|skull|mask|thorn|eye/.test(theme);
  const radius=flat?85:angular?73:68;
  const base=s.pivot('effect',160,flat?125:90,0,.91*s.strength);
  const ring=s.pivot(base,0,0,0,1,flat?.3:1);
  const breathe=s.pivot(ring);
  s.halo(breathe,0,0,radius*1.31,s.c,.41);
  s.track(breathe,'scale',[[0,[.9,.9]],[s.duration*.42,[1.09,1.09]],[s.duration,[.9,.9]]]);
  if(angular){
    for(const r of [radius-8,radius]){
      const edge=polygon(6,r,Math.PI/6);
      s.strip(breathe,[...edge,edge[0]],1.15,alpha(s.accent,.75));
    }
  }else{
    const n=botanical?8:shadow?3:5;
    for(let i=0;i<n;i++){
      s.arc(breathe,0,0,radius,TAU*i/n,TAU*.97/n,flat?4:2.2,i%2?s.accent:s.c,1,true);
      if(botanical)s.arc(breathe,0,0,radius-6,TAU*(i+.5)/n,TAU/n,1.2,s.light,1,true);
    }
    s.arc(ring,0,0,radius+3,0,TAU,.72,alpha(s.c,.74));
  }
  const count=Math.round((angular?6:9)*s.density);
  for(let i=0;i<count;i++){
    const q=s.pivot(base),phase=i/count,sign=shadow?-1:1,r=radius+(i%2?4:-6);
    s.shape(q,star(4+s.rand()*3,botanical?5:4,angular?.51:.24),i%2?s.accent:s.light,true);
    s.halo(q,0,0,12,s.c,.48);
    const pos:[number,Point][]=[],opacity:[number,number][]=[];
    for(let j=0;j<=20;j++){
      const a=TAU*(phase+sign*(j%20)/20),time=s.duration*j/20;
      const d=r+(botanical?9*Math.sin(a*5):shadow?13*Math.cos(a*3):0);
      pos.push([time,[d*Math.cos(a),d*Math.sin(a)*(flat?.3:.92)]]);
      opacity.push([time,.65+.34*Math.sin(2*a+phase)]);
    }
    s.track(q,'position',pos);s.track(q,'opacity',opacity);
  }
}

// Only the transient subtree is rewound, after its parent has faded.
export function closeBurst(s:Scene,first:number){
  for(const tr of s.tracks.slice(first)){
    const width=tr.property==='position'||tr.property==='scale'?2:1;
    const start=Array.from(tr.values.slice(0,width));
    if(start.every((v,i)=>v===tr.values[tr.values.length-width+i]))continue;
    const cutoff=s.duration*.996;
    const times=Array.from(tr.times),values=Array.from(tr.values);
    while(times.length>1&&times.at(-1)!>=cutoff){times.pop();values.splice(-width)}
    times[times.length-1]=Math.min(times.at(-1)!,cutoff);
    if(times.at(-1)!<cutoff){times.push(cutoff);values.push(...values.slice(-width))}
    tr.times=[...times,s.duration];tr.values=[...values,...start];
  }
}
