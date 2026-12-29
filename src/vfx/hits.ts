import {Scene,alpha,gradient,points,polar,plus,TAU,white,star,polygon,type Brush,type Point} from './scene.ts';
function burst(s:Scene,g:string,n:number,ratio:number,kind:string){
  const core=s.pivot(g,0,0,0,1,ratio),q=s.pivot(core);
  s.zoom(q,[-.18,.025],[-.075,.35],[-.024,1.1],[.014,.92],[.22,.25]);
  s.fade(q,-.175,-.05,.012,.23);
  const comic=kind==='bang',crack=kind==='fracture';
  if(!crack)s.halo(q,0,0,72,s.c,.8);
  for(let i=0;i<n;i++){
    const a=i*TAU/n+.2*s.rand(),r=27+33*s.rand();
    const at=(d:number,b:number)=>polar(d,a+b);
    const ray=s.pivot(core);
    const w=comic?.21:.07+s.rand()*.17;
    s.shape(ray,[[0,0],at(r*.33,-w),at(r*.54,-w*.23),at(r,0),at(r*.45,w*.61),at(r*.3,w)],
      gradient([0,0],at(r,0),[[0,crack?s.dark:s.light],[.56,i%2?s.c:s.accent],[1,alpha(s.c,comic?1:.18)]]));
    if(!crack)s.shape(ray,[[0,0],at(r*.24,-w*.48),at(r*.86,0),at(r*.41,w*.24)],s.light,true);
    const end=.12+.15*s.rand();s.fade(ray,-.115,-.04,.017,end);
    s.zoom(ray,[-.12,.12],[-.055,1],[0,.89],[end,1.35]);
    s.key(ray,'position',[[-.054,[0,0]],[end,at(24,0)]]);
  }
  if(comic){
    const jagged=points(n*2,(_,i)=>polar((i%2?10:23)*(1+s.rand()*.41),TAU*i/(n*2)));
    s.shape(q,jagged,s.dark);s.shape(q,jagged.map(([x,y])=>[x*.83,y*.83]),s.accent);
  }
  if(crack)s.shape(q,star(36,7,.27),s.dark);
  else{s.flash(q,0,0,52,white,.72);s.halo(q,0,0,24,s.light,.9)}
  s.spray(core,0,0,0,TAU,11,85,comic?'ink':crack?'shard':'spark');
}
function ripple(s:Scene,g:string,ratio:number,broken:boolean){
  const plane=s.pivot(g,0,0,0,1,ratio);
  for(let i=0;i<3;i++){
    const a=s.pivot(plane),t=-.195+i*.07;
    s.fade(a,t,t+.105,t+.19,t+.43,.95-i*.13);s.zoom(a,[t,.05],[t+.09,.63],[t+.21,1],[t+.43,1.35]);
    const r=ratio<.6?95:52;
    if(broken){
      for(let j=0;j<6;j++)s.arc(a,0,0,r+i,TAU*j/6+i*.32,.5+s.rand()*.46,3+i,j%2?s.light:s.c,1,true);
      s.key(a,'rotation',[[t,-1],[t+.43,1]]);
    }else{
      s.arc(a,0,0,r,0,TAU,4,alpha(s.c,.37));
      s.arc(a,0,0,r+1,0,TAU,.96,i===1?s.accent:s.light);
    }
  }
  const plume=s.pivot(plane);
  s.fade(plume,-.19,-.06,0,.27);s.halo(plume,0,0,88,s.c,.58);
}
function fissure(s:Scene,g:string,bolt:boolean){
  const n=bolt?1:9;
  for(let i=0;i<n;i++){
    const theta=bolt?0:TAU*i/n;
    const ray=s.pivot(g,bolt?-121:0,0,theta);
    const c=points(bolt?24:8,(t,j)=>[(bolt?242:57+i%3*7)*t,j===0?0:(s.rand()-.5)*(bolt?27:13)]);
    const j=-.16+s.rand()*.045;
    s.fade(ray,j,j+.055,.027,.23+s.rand()*.11);
    s.zoom(ray,[j,[.12,.08]],[j+.072,[1.02,.87]],[0,1],[.29,[1.1,1.5]]);
    for(const [width,col]of [[12,alpha(s.c,.16)],[5,alpha(s.c,.73)],[1.68,s.light]] as const)
      s.strip(ray,c,t=>width*(.12+Math.sin(t*Math.PI)**.45),col,true);
    for(let k=2;k<c.length-1;k+=3){
      const [x,y]=c[k],d=8+s.rand()*18,side=k%2?1:-1;
      const fork:Point[]=[[x,y],[x+4,y+d*.45*side],[x+10,y+d*.32*side],[x+d,y+d*side]];
      s.strip(ray,fork,t=>2.1*(1-t),s.accent,true);
      if(bolt)s.halo(ray,x,y,27,s.c,.57);
    }
  }
}
function vortex(s:Scene,g:string,n:number,flat=false){
  const disk=s.pivot(flat?s.pivot(g,0,0,0,1,.37):g);
  s.halo(disk,0,0,81,s.c,.47);
  const spin=s.pivot(disk);s.key(spin,'rotation',[[-.29,-1.73],[0,.1],[.42,3.8]]);
  for(let i=0;i<n;i++){
    const path=points(33,t=>polar(6+(flat?88:55)*t,i*TAU/n+4.2*t));
    const gradientInk=gradient([0,0],path.at(-1)!,[[0,white],[.18,s.accent],[.56,s.c],[1,alpha(s.c,0)]],true);
    s.strip(spin,path,t=>.1+Math.sin(Math.PI*t)*24/n,gradientInk,true);
    s.strip(spin,path.map(([x,y])=>[x*1.12,y*1.12]),.82,alpha(s.light,.75));
  }
  s.fade(disk,-.32,-.19,.077,.43);
  s.zoom(disk,[-.32,.12],[-.18,.76],[0,1],[.27,1.12],[.43,.1]);
}
function comet(s:Scene,g:string,type:string){
  const f=s.pivot(g);
  s.key(f,'position',[[-.31,[-132,0]],[-.2,[-92,0]],[0,[58,0]],[.105,[105,0]]]);
  s.fade(f,-.31,-.21,.016,.13);s.zoom(f,[-.31,.13],[-.22,.51],[0,1],[.13,.34]);
  for(let i=0;i<6;i++){
    const dy=(i-2.5)*7,L=105+s.rand()*73;
    const path=points(20,t=>[-L*(1-t),dy*(1-t)+Math.sin(10*t+i)*8*Math.sin(Math.PI*t)]);
    s.strip(f,path,t=>.08+Math.pow(t,1.4)*(i===2?20:6),gradient([-L,0],[0,0],[[0,alpha(s.c,0)],[.65,alpha(i%2?s.c:s.accent,.61)],[1,s.light]]),true);
  }
  s.halo(f,0,0,47,s.c,.9);
  if(type==='arrow'){
    s.line(f,[-79,0],[0,0],2.8,s.accent);s.shape(f,[[19,0],[-9,-10],[-3,0],[-9,10]],s.light,true);
    for(let i=0;i<4;i++)s.shape(f,[[-61-6*i,0],[-67-6*i,-6],[-63-6*i,0],[-67-6*i,6]],s.accent);
  }else if(type==='shuriken'){
    const k=s.pivot(f);s.key(k,'rotation',[[-.29,-7],[.12,5]]);
    for(let i=0;i<4;i++){
      const b=s.pivot(k,0,0,i*TAU/4);
      s.shape(b,[[0,0],[9,-9],[23,-7],[8,2],[3,10]],s.accent);
      s.shape(b,[[7,-3],[23,-7],[8,2],[3,10]],s.light);
    }
    s.shape(k,polygon(8,4),s.dark);
  }else s.shape(f,polygon(26,13),gradient([3,-3],[16,0],[[0,white],[.46,s.light],[.93,s.c],[1,s.accent]],true));
  s.spray(g,48,0,Math.PI,1.25,10,118,'spark');
}
export const hits:Record<string,Brush>={
  impact:(s,g)=>burst(s,g,10,1,'hit'),bang:(s,g)=>burst(s,g,13,.79,'bang'),
  flare:(s,g)=>burst(s,g,6,.43,'hit'),fracture:(s,g)=>burst(s,g,7,1,'fracture'),
  nova:(s,g)=>burst(s,g,15,1,'hit'),ripple:(s,g)=>ripple(s,g,.29,false),
  shock:(s,g)=>ripple(s,g,1,false),break:(s,g)=>ripple(s,g,1,true),
  fault:(s,g)=>fissure(s,g,false),bolt:(s,g)=>fissure(s,g,true),
  whirl:(s,g)=>vortex(s,g,4),coil:(s,g)=>vortex(s,g,2,true),
  arrow:(s,g)=>comet(s,g,'arrow'),comet:(s,g)=>comet(s,g,'comet'),shuriken:(s,g)=>comet(s,g,'shuriken'),
};
