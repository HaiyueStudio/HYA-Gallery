import {Scene,TAU,alpha,gradient,star,points,polar,plus,polygon,white,type Brush,type Point} from './scene.ts';

// Petals are closed Bézier silhouettes with a second, independently shaded
// face. The far side opens first and the near side folds across the centre.
function petal(s:Scene,q:string,w:number,h:number,flip:boolean){
  const paint=gradient([0,2],[w*.1,-h],[[0,s.dark],[.32,s.c],[.75,flip?s.accent:s.c],[1,s.light]]);
  s.draw(q,'MCCZ',[0,1,-w*.81,-h*.17,-w,-h*.59,0,-h,w*.84,-h*.47,w*.48,-h*.15,0,1],paint);
  s.draw(q,'MCCZ',[0,0,w*.24,-h*.42,-w*.21,-h*.7,0,-h,w*.71,-h*.58,w*.46,-h*.23,0,0],alpha(flip?s.light:s.accent,.51),true);
}
function bloom(s:Scene,g:string,count:number,lotus:boolean){
  const base=s.pivot(g,0,lotus?27:0);
  for(let i=0;i<count;i++){
    const theta=(lotus?(i/(count-1)-.5)*2.77:TAU*i/count);
    const q=s.pivot(base),dt=(i%3)*.025;
    const swing=lotus?theta*.67:.71;
    s.key(q,'rotation',[[-.28,theta-swing],[-.05+dt,theta],[.24,theta+swing*.29],[.4,theta+swing]]);
    s.zoom(q,[-.29+dt,[.02,.11]],[-.09+dt,[.79,1.04]],[.04,1],[.31,[.51,1.12]]);s.fade(q,-.3+dt,-.15+dt,.11,.35+dt);
    petal(s,q,lotus?24:18,lotus?69-9*Math.abs(theta):55+6*(i%2),i%2===0);
    if(i%2===0)petal(s,s.pivot(q,0,1,lotus?.1:.23),13,34,true);
    s.halo(q,0,-26,25,s.c,.34);
  }
  const heart=s.pivot(base);s.fade(heart,-.26,-.07,.13,.35);s.flash(heart,0,0,22);
  s.spray(base,0,0,-1.57,lotus?2.64:TAU,11,79,'petal');
}
function butterfly(s:Scene,g:string,swarm:boolean){
  const n=swarm?6:1;
  for(let i=0;i<n;i++){
    const t=-.31+i*.018,u=i/(n||1);
    const y=swarm?41*Math.sin(i*3.65):0;
    const x=swarm?(-92+u*197):0;
    const q=s.pivot(g,0,0,(s.rand()-.5)*1.17,swarm?.26+.19*s.rand():1);
    s.fade(q,t,t+.12,.16,.43);
    s.key(q,'position',[[t,[x-55,43]],[t+.14,[x-34,y+18]],[0,[x,y]],[.19,[x+12,y-22]],[.42,[x+44,-85]]]);
    s.halo(q,0,0,72,s.c,.57);
    for(const sign of [-1,1]){
      const k=s.pivot(q,0,0,0,sign,1),b=s.pivot(k);
      const keys=points(11,(f,j)=>[t+.073*j,j%2?.22:1]);
      s.key(b,'scale',keys.map(([a,v])=>[a,[v,1]]));
      const paint=gradient([4,0],[61,-33],[[0,s.dark],[.45,s.c],[.82,s.accent],[1,s.light]]);
      s.draw(b,'MCCZ',[0,2,3,-18,33,-47,63,-49,60,-13,34,13,0,2],paint);
      s.draw(b,'MCCZ',[0,1,56,-16,47,43,14,37,18,25,2,36,0,1],paint);
      for(let j=0;j<4;j++)s.draw(b,'MQQZ',[0,2,28,-4,55-j*5,-40+j*10,39,-10,0,2],alpha(s.light,.37),true);
      s.arc(b,27,22,7,0,TAU,2,s.accent);
      s.line(b,[0,-7],[7,-25],1,s.light);
    }
    s.line(q,[0,-12],[0,24],2.3,s.light);s.flash(q,0,0,12);
  }
}
function strand(s:Scene,g:string,thorn:boolean){
  for(let i=0;i<3;i++){
    const q=s.pivot(g,0,0,(i-1)*.28);
    const path=points(28,t=>[t*190-95,Math.sin(6*t+i*1.5)*21]);
    const at=-.31+i*.043;s.fade(q,at,at+.19,.08,.34+i*.032);
    s.zoom(q,[at,[.01,.17]],[-.09,[.79,1.13]],[0,1],[.35,[1.25,.64]]);s.key(q,'position',[[at,[-80,16]],[0,[0,0]],[.34,[27,-17]]]);
    s.strip(q,path,t=>1+6*Math.sin(Math.PI*t),gradient([-94,0],[90,0],[[0,alpha(s.c,0)],[.4,s.c],[.94,s.accent],[1,s.light]]));
    s.strip(q,path,1,s.light,true);
    for(let j=2;j<26;j+=4){
      const [x,y]=path[j],d=j%8===2?-1:1,sz=10+13*s.rand();
      if(thorn)s.shape(q,[[x-5,y],[x+9,y-d*sz],[x+5,y+1]],s.accent);
      else petal(s,s.pivot(q,x,y,d>0?.8:2.12),7,sz,j%3===0);
    }
  }
}
function fan(s:Scene,g:string,ice:boolean){
  const base=s.pivot(g,0,43);
  for(let j=-4;j<=4;j++){
    const spike=s.pivot(base,j*10,0,j*.156),h=68+(4-Math.abs(j))*9+s.rand()*13,w=6+7*s.rand();
    const t=-.23+Math.abs(j)*.026;
    s.fade(spike,t,t+.084,.13,.31+Math.abs(j)*.024);
    s.zoom(spike,[t,[.37,.01]],[t+.08,[.91,1.14]],[t+.127,1],[.24,[.8,1]],[.39,[.1,.13]]);
    const shape:Point[]=ice?[[-w,0],[-w,-h*.66],[2,-h],[w,-h*.61],[w,0]]:
      [[-w,0],[-w,-h*.49],[-w*.47,-h*.78],[w*.85,-h*.82],[w*1.27,-h*.39],[w,0]];
    s.shape(spike,shape,gradient([0,0],[0,-h],[[0,alpha(s.dark,.2)],[.41,s.c],[.87,s.accent],[1,s.light]]));
    s.shape(spike,[[-w,0],shape[1],shape[2],[1,-h*.44]],alpha(s.dark,.54));
    s.shape(spike,[shape[2],shape[3],[0,-h*.3]],alpha(s.light,.8),true);
    s.line(spike,[0,0],shape[2],.82,s.light);
    s.halo(spike,2,-h*.83,w*2,s.c,.43);
  }
  s.spray(base,0,-8,-Math.PI/2,2.4,12,101,'shard');
}
function fire(s:Scene,g:string,mode:string){
  const n=mode==='pyre'?11:mode==='wisp'?3:7;
  for(let i=0;i<n;i++){
    const u=i/(n-1)-.5;
    const q=s.pivot(g,u*(mode==='curtain'?178:73),39,u*.51);
    const tip=(s.rand()-.5)*39,h=(1-Math.abs(u)*.82)*(mode==='wisp'?82:113),w=9+s.rand()*15;
    const at=-.32+s.rand()*.162;
    s.fade(q,at,at+.127,.12,.315+s.rand()*.1);
    s.zoom(q,[at,[.11,.02]],[at+.107,[.84,.74]],[0,1],[.14,[.66,1.18]],[.38,[.14,.43]]);
    s.key(q,'position',[[at,[u*9,51]],[0,[u*(mode==='curtain'?180:73),39]],[.36,[u*106+tip,-25]]]);
    s.key(q,'rotation',[[at,u*.9-.18],[-.1,u*.61+.1],[.1,u*.82-.14],[.32,u+.27]]);
    const fill=gradient([0,0],[tip,-h],[[0,s.light],[.26,s.accent],[.62,s.c],[1,alpha(s.c,.13)]]);
    s.draw(q,'MCCCZ',[0,0,-w,1,-w*1.32,-h*.33,-w*.43,-h*.61,-w*.2,-h*.38,w*.5,-h*.7,tip,-h,2*w,-h*.52,1.41*w,-2,0,0],fill);
    s.draw(q,'MCCZ',[0,0,-w*.7,-h*.2,0,-h*.39,tip*.38,-h*.62,2,-h*.3,w*.75,-h*.2,0,0],alpha(s.light,.69),true);
    s.halo(q,0,-h*.21,w*2.15,s.c,.41);
  }
  s.spray(g,0,16,-Math.PI/2,2.23,14,98,'spark');
}
function breaker(s:Scene,g:string,foam:boolean){
  for(let i=0;i<4;i++){
    const q=s.pivot(g,0,i*10-11);
    const t=-.315+i*.049;
    s.fade(q,t,t+.125,.063+i*.035,.302+i*.042);
    s.key(q,'position',[[t,[-115,22]],[0,[-29+i*12,i*9-13]],[.371,[84,i*19-8]]]);
    s.zoom(q,[t,[.1,.02]],[0,[.92-i*.082,1-i*.14]],[.39,[1.14,.033]]);
    const wash=gradient([-87,26],[75,-32],[[0,alpha(s.c,0)],[.44,s.c],[.87,s.accent],[1,s.light]]);
    s.draw(q,'MCCCCZ',[-121,30,-27,36,-22,-53,48,-47,83,-42,89,-22,64,3,78,-24,33,-14,55,10,24,47,-43,47,-121,30],wash);
    s.draw(q,'MCCZ',[-110,30,-21,39,-8,-70,64,-42,-1,-54,-21,44,-110,30],s.light,true);
    if(foam)for(let j=0;j<9;j++){
      const x=13+j*8,y=-40+18*Math.sin(j*.46+3);
      s.shape(q,polygon(9,1+s.rand()*3).map(p=>plus(p,[x,y])),s.light,true);
    }
  }
  s.spray(g,26,-24,-.91,1.62,12,64,foam?'shard':'petal');
}
function blizzard(s:Scene,g:string){
  const q=s.pivot(g);s.fade(q,-.32,-.18,.17,.32);
  s.key(q,'rotation',[[-.32,-1.4],[0,0],[.31,.78]]);
  s.zoom(q,[-.32,.04],[-.14,1.11],[0,.96],[.27,1.32]);
  s.halo(q,0,0,73,s.c,.42);
  for(let j=0;j<6;j++){
    const k=s.pivot(q,0,0,j*TAU/6);
    s.shape(k,[[0,3],[53,0],[0,-3]],s.light);
    for(let i=0;i<3;i++)for(const sign of [-1,1])s.line(k,[17+i*11,0],[28+i*11,sign*(15-i*3)],2,s.accent,true);
    s.shape(k,[[53,0],[59,-3],[68,0],[59,3]],s.light);
  }
}
export const nature:Record<string,Brush>={
  flower:(s,g)=>bloom(s,g,10,false),lotus:(s,g)=>bloom(s,g,7,true),clover:(s,g)=>bloom(s,g,4,false),
  monarch:(s,g)=>butterfly(s,g,false),swarm:(s,g)=>butterfly(s,g,true),vine:(s,g)=>strand(s,g,false),thorn:(s,g)=>strand(s,g,true),
  glacier:(s,g)=>fan(s,g,true),basalt:(s,g)=>fan(s,g,false),pyre:(s,g)=>fire(s,g,'pyre'),wisp:(s,g)=>fire(s,g,'wisp'),curtain:(s,g)=>fire(s,g,'curtain'),
  wave:(s,g)=>breaker(s,g,true),silk:(s,g)=>breaker(s,g,false),snow:blizzard
};
