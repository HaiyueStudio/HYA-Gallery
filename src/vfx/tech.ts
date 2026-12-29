import {Scene,TAU,alpha,gradient,star,polygon,points,polar,plus,white,type Brush,type Point} from './scene.ts';
function sight(s:Scene,g:string,type:string){
  const q=s.pivot(g);s.fade(q,-.37,-.24,.17,.29);
  s.zoom(q,[-.36,1.5],[-.19,.89],[-.1,1],[.07,1],[.24,.2]);
  const ui=s.pivot(q);
  s.key(ui,'rotation',[[-.34,-1.37],[-.105,0],[.078,0],[.25,.49]]);
  const n=type==='target'?4:type==='iris'?9:6;
  for(let i=0;i<n;i++){
    const k=s.pivot(ui,0,0,i*TAU/n);
    if(type==='target'){
      s.line(k,[29,0],[69,0],1.25,s.accent);s.line(k,[17,0],[24,0],3,s.light);
      s.arc(k,0,0,46,.09,1.39,2,s.c);
      s.strip(k,[[56,21],[56,56],[21,56]],1.6,s.light);
      for(let j=1;j<=6;j++)s.line(k,polar(j%3?50:54,j*.22),polar(48,j*.22),.6,s.accent);
    }else if(type==='iris'){
      const blade=s.pivot(k,44,0);
      s.key(blade,'rotation',[[-.28,.6],[-.07,-.01],[.1,-.1],[.24,.71]]);
      s.shape(blade,[[0,-19],[12,-9],[7,28],[-25,25],[-31,11]],gradient([0,0],[-28,22],[[0,s.dark],[.8,s.c],[1,s.light]]));
      s.line(blade,[-31,11],[-25,25],2,s.light,true);
    }else{
      s.line(k,polar(61,0),polar(61,TAU/6),1.6,s.accent);
      s.line(k,polar(47,.11),polar(47,TAU/6-.11),4,s.c);
      s.shape(k,[[28,0],[40,-5],[38,5]],s.light);
      s.halo(k,57,0,13,s.c,.73);
    }
  }
  s.arc(q,0,0,13,0,TAU,1.36,s.accent);s.halo(q,0,0,28,s.c,.6);
}
function rail(s:Scene,g:string,dual:boolean){
  const q=s.pivot(g);s.fade(q,-.27,-.131,.13,.29);
  const cap=s.pivot(q,-94,0);
  s.halo(cap,0,0,42,s.c,.85);
  for(const sign of [-1,1]){
    const m=s.pivot(cap,0,0,0,1,sign);
    s.shape(m,[[-41,8],[-22,21],[9,21],[31,7]],gradient([1,8],[1,21],[[0,s.light],[.3,s.c],[1,s.dark]]));
    for(let i=0;i<5;i++)s.line(m,[-23+i*6,13],[-19+i*6,20],1.7,s.accent);
  }
  for(let i=0;i<(dual?2:1);i++){
    const a=s.pivot(q,-96,dual?(i?7:-7):0);
    const t=i*.055;
    s.zoom(a,[t-.16,[.02,.13]],[t-.063,[1.01,.32]],[t-.02,[1,1.3]],[t+.05,1],[t+.22,[1,.02]]);
    const len=219;
    for(const k of [18,9,3]){
      const c=k===3?white:k===9?s.accent:s.c;
      s.shape(a,[[0,-k],[len,-k*.34],[len+12,0],[len,k*.34],[0,k]],gradient([0,0],[len,0],[[0,alpha(c,k===18?.2:1)],[.74,alpha(c,k===18?.14:.8)],[1,alpha(c,k===18?.03:.41)]]),true);
    }
    s.flash(a,9,0,29,s.light,1.32);
    for(let j=0;j<5;j++){
      const ring=s.pivot(a,55+j*34,0);
      s.arc(ring,0,0,14,-1.36,3.12,1,s.light,1.22,true);
      s.key(ring,'position',[[-.13,[j*20,0]],[.16,[96+j*26,0]]]);
    }
  }
}
function swarm(s:Scene,g:string,type:string){
  const n=type==='rain'?9:type==='torpedo'?3:type==='gun'?5:7;
  const fan=type==='fan',vertical=type==='rain',rocket=type==='torpedo';
  for(let j=0;j<n;j++){
    const u=j/(n-1)-.5,x=vertical?u*175:0,y=vertical?0:u*74;
    const v=vertical?Math.PI*.58:fan?u*1.41:rocket?u*.33:0;
    const q=s.pivot(g,x,fan?0:y,v),k=s.pivot(q);
    const t=-.066-j*.012+s.rand()*.05;
    const d=vertical?37+s.rand()*46:65+s.rand()*42;
    s.key(k,'position',[[t-.26,[-103,0]],[t,[-8+s.rand()*43,0]],[t+.23,[d+26,0]]]);
    s.fade(k,t-.24,t-.093,t+.117,t+.202);
    const edge=rocket?8:4;
    const path=points(15,f=>[-(1-f)*(vertical?78:124),rocket?9*Math.sin(8*f+u)*Math.sin(f*Math.PI):0]);
    s.strip(k,path,f=>1+edge*f,gradient(path[0],[0,0],[[0,alpha(s.c,0)],[.75,alpha(s.c,.6)],[1,s.light]]),true);
    s.strip(k,path,.75,alpha(s.accent,.82),true);
    s.halo(k,0,0,edge*3,s.c,.61);
    if(rocket){
      s.shape(k,[[-14,-4],[6,-4],[16,0],[6,4],[-14,4]],s.light);
      s.shape(k,[[-19,-9],[-4,0],[-19,9],[-12,0]],s.accent);
      s.line(k,[-6,0],[9,0],2,s.dark);
    }else if(type==='gun')s.shape(k,[[-18,-1.75],[0,-2],[5,0],[0,2],[-18,1.75]],s.light,true);
    else{
      s.shape(k,[[-19,0],[2,-4],[16,0],[2,4]],s.accent);
      s.shape(k,[[-19,0],[2,-4],[16,0]],s.light);
    }
  }
}
function field(s:Scene,g:string,honey:boolean){
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    if(Math.abs(i-2)+Math.abs(j-2)>3)continue;
    const x=(i-2)*31,y=(j-2)*28+(i%2?14:0)-5;
    const q=s.pivot(g,x,y),t=-.32+.037*(i+j);
    s.zoom(q,[t,.03],[t+.14,1],[.16,.92],[.38,.02]);
    s.fade(q,t,t+.11,.12,.27+.02*j);
    if(honey){
      const p=polygon(6,15);
      s.shape(q,p,gradient([-11,-14],[13,9],[[0,alpha(s.accent,.77)],[1,alpha(s.c,.08)]]));
      s.strip(q,[...p,p[0]],.82,s.accent,true);
    }else{
      const w=6+s.rand()*29;
      s.shape(q,[[-w,-1],[w,-1],[w,2],[-w,2]],i%2?s.c:s.accent,true);
      s.line(q,[-w*.8,6],[w*.8,6],.6,s.light);
      s.key(q,'position',[[t,[x-38,y]],[t+.078,[x+14,y]],[0,[x,y]],[.28,[x+50,y-9]]]);
    }
  }
}
function sonar(s:Scene,g:string,audio:boolean){
  const q=s.pivot(g);s.fade(q,-.32,-.18,.15,.32);
  if(audio)for(let i=0;i<31;i++){
    const v=s.pivot(q,(i-15)*7.2,0),h=7+Math.pow(.5+.5*Math.sin(i*.92),2)*41+s.rand()*8;
    s.line(v,[0,-h],[0,h],3,gradient([0,-h],[0,h],[[0,s.accent],[.44,s.light],[1,s.c]]),true);
    s.zoom(v,...points(10,(f,j)=>[-.31+f*.67,.21+.79*Math.abs(Math.cos(i*.21-j*.95))]).map(([t,y]):[number,Point]=>[t,[1,y]]));
  }else{
    const pivot=s.pivot(q,-108,0);
    for(let i=0;i<8;i++){
      const v=s.pivot(pivot);const r=48+i*21;
      s.arc(v,0,0,r,-.325,.65,7-i*.57,i%2?s.accent:s.c,1,true);
      s.arc(v,0,0,r+4,-.32,.64,.84,s.light,1,true);
      const t=-.329+i*.024;
      s.zoom(v,[t,.06],[0,1],[.28,1.23]);s.fade(v,t,-.03,.04,.16+i*.022);
    }
  }
}
function turret(s:Scene,g:string){
  const q=s.pivot(g);s.fade(q,-.31,-.17,.16,.37);s.zoom(q,[-.31,.07],[-.16,1.15],[0,1],[.31,.58]);
  for(const sign of [-1,1]){
    const a=s.pivot(q,0,0,0,sign,1);
    s.shape(a,[[0,4],[8,-19],[51,-34],[38,-9],[75,-9],[42,9],[19,13]],gradient([0,-22],[36,14],[[0,s.light],[.31,s.c],[.7,s.dark],[1,s.accent]]));
    s.line(a,[14,-13],[46,-27],1.49,s.light,true);
    s.shape(a,[[13,2],[31,8],[16,34]],s.accent);
    s.halo(a,26,-8,24,s.c,.67);
  }
  s.shape(q,polygon(8,16),s.dark);s.arc(q,0,0,13,0,TAU,1,s.light);s.flash(q,0,0,16,s.accent);
  s.key(q,'position',[[-.32,[0,50]],[-.11,[0,-6]],[0,[0,0]],[.32,[0,-25]]]);
}
export const tech:Record<string,Brush>={
  lock:(s,g)=>sight(s,g,'target'),iris:(s,g)=>sight(s,g,'iris'),hex:(s,g)=>sight(s,g,'hex'),
  rail:(s,g)=>rail(s,g,false),twin:(s,g)=>rail(s,g,true),
  rain:(s,g)=>swarm(s,g,'rain'),salvo:(s,g)=>swarm(s,g,'torpedo'),fan:(s,g)=>swarm(s,g,'fan'),tracer:(s,g)=>swarm(s,g,'gun'),
  honey:(s,g)=>field(s,g,true),glitch:(s,g)=>field(s,g,false),sonar:(s,g)=>sonar(s,g,false),signal:(s,g)=>sonar(s,g,true),drone:turret
};
