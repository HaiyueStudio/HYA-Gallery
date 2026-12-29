import {Scene,alpha,gradient,points,polar,plus,TAU,white,type Brush,type Point} from './scene.ts';

// The outside cutting edge leads the body. The inner torn edge and detached
// filaments lag it, with a fast attack and a much slower extinction.
function cut(s:Scene,g:string,rx:number,ry:number,start:number,turn:number,breadth:number,flavour='silk'){
  const path=(t:number,d=0):Point=>{
    const a=start+turn*t,k=1+d/rx;
    return [rx*k*Math.cos(a),ry*k*Math.sin(a)];
  };
  const focus=path(.86);
  const face=s.pivot(g);
  const dir=Math.sign(turn);
  s.key(face,'rotation',[[-.255,-dir*1.55],[-.13,-dir*.65],[-.04,-dir*.09],[.06,dir*.06],[.31,dir*.45]]);
  s.zoom(face,[-.25,[.47,.08]],[-.1,[.92,.83]],[0,1],[.19,[1.12,1.01]],[.31,[1.15,.89]]);
  s.fade(face,-.25,-.09,.015,.29);
  const edge=points(38,t=>path(t)),ripped=flavour==='ink'||flavour==='flame';
  const ribbon=(offset:number,fat:number,rough:number)=>[
    ...points(38,t=>path(t,offset*Math.sin(t*Math.PI))),
    ...points(38,t=>path(t,(offset-fat*(1.64-t)-rough*s.rand())*Math.sin(t*Math.PI)**.83)).reverse()
  ];
  const ink=flavour==='ink';
  const base=ink?alpha(s.c,1):s.c;
  s.shape(face,ribbon(0,breadth*1.6,ripped?12:0),gradient(edge[0],focus,[[0,alpha(base,0)],[.42,alpha(base,.37)],[1,alpha(s.accent,.1)]]));
  s.shape(face,ribbon(0,breadth,ripped?7:0),gradient(edge[0],focus,[[0,alpha(base,.08)],[.49,base],[.91,ink?s.light:s.accent],[1,s.light]]));
  s.shape(face,ribbon(.2,breadth*.32,ripped?3:0),gradient(edge[0],focus,[[0,alpha(s.c,.1)],[.6,s.accent],[.94,s.light],[1,white]]),!ink);
  s.strip(face,edge,t=>.05+1.35*Math.sin(Math.PI*t)**.55,s.light,true);
  for(let i=0;i<(ripped?8:4);i++){
    const from=.04+s.rand()*.32,to=.73+s.rand()*.31;
    const lead=(i%2?-1:1)*(3+i*1.8);
    const line=points(20,t=>path(from+(to-from)*t,lead*(1-t)+Math.sin(8*t+i)*1.3));
    s.strip(face,line,t=>.03+Math.sin(t*Math.PI)*(i%3===1?.42:1.12),alpha(i%2?base:s.accent,.35+.5*s.rand()),!ink);
  }
  for(let i=0;i<6;i++){
    const t=.13+i*.13,[x,y]=path(t);
    if(!ink)s.halo(face,x,y,16+i*1.5,i===5?s.accent:s.c,.26);
    if(i===5)s.flash(face,x,y,13,s.light,.78);
  }
  const flecks=s.pivot(g);
  s.key(flecks,'rotation',[[-.16,-dir*.38],[.28,dir*.14]]);
  for(let i=0;i<Math.round(15*s.density);i++){
    const t=.06+.92*s.rand(),j=-.2+t*.135,p=path(t,3+s.rand()*12),q=s.pivot(flecks,...p);
    const r=s.rand()*13+4;
    const mid=path(t,.5*r),end=path(t,r*1.65+s.rand()*6);
    s.key(q,'position',[[j,mid],[j+.18,p],[j+.4,end]]);
    s.fade(q,j,j+.046,j+.145,j+.39);
    const d=1.2+s.rand()*1.6;
    if(ink)s.shape(q,points(6,(_,i)=>polar(d*(.6+s.rand()),i*TAU/6)),i%3?s.dark:s.c);
    else if(i%4===0)s.shape(q,[[0,-d*2],[d*.25,-d*.25],[d,0],[d*.25,d*.25],[0,d*2],[-d*.25,d*.25],[-d,0],[-d*.25,-d*.25]],s.light,true);
    else s.strip(q,[[0,0],plus(path(t+.025),[-mid[0],-mid[1]])],.55+s.rand(),i%2?s.c:s.accent,true);
  }
}
function edge(s:Scene,g:string,kind:string){
  const blade=s.pivot(g);
  s.fade(blade,-.29,-.12,.035,.27);
  s.key(blade,'position',[[-.29,[-79,12]],[-.105,[-38,1]],[0,[0,0]],[.25,[51,-4]]]);
  s.zoom(blade,[-.27,[.14,.04]],[-.08,[.89,.95]],[0,[1,1]],[.24,[.61,.022]]);
  s.halo(blade,33,0,72,s.c,.64,.29);
  const spear=kind==='lance',katana=kind==='sabre';
  const top:Point[]=katana?[[-102,4],[-38,0],[49,-8],[107,-20],[87,-8],[47,-4],[-53,4]]:spear?[[-97,0],[33,-2],[21,-12],[58,-7],[108,0],[42,4]]:[[-117,0],[17,-6],[76,0],[10,6]];
  s.shape(blade,top,gradient([-104,0],[96,0],[[0,alpha(s.c,0)],[.48,s.c],[.75,s.light],[1,white]]));
  if(spear){
    s.shape(blade,[[21,12],[33,0],[108,0],[58,7]],s.c);
    s.shape(blade,[[27,0],[44,-4],[100,0],[44,4]],s.light,true);
    for(let i=0;i<5;i++)s.line(blade,[2+i*4,-3],[6+i*4,3],1.6,s.accent);
    for(let i=0;i<2;i++)s.draw(blade,'MCCZ',[20,0,-10,37-62*i,-24,-30+69*i,-72,-18+43*i,-17,-8+32*i,-8,40-69*i,20,0],alpha(s.accent,.8));
  }
  if(katana){
    s.line(blade,[-54,-5],[-51,14],4,s.accent);s.line(blade,[-88,6],[-53,3],5,s.dark);
    for(let j=0;j<6;j++)s.line(blade,[-85+5*j,3],[-82+5*j,8],1.2,s.accent);
  }
  for(let i=0;i<12;i++){
    const h=(s.rand()-.5)*42;
    s.shape(blade,[[-120+s.rand()*80,h*1.35],[s.rand()*40,h*.35],[84,h*.14],[0,h*.35+.55+s.rand()]],alpha(i%3?s.c:s.accent,.32+s.rand()*.52),true);
  }
  s.flash(blade,spear?89:52,katana?-9:0,20,s.light,.54);
}
function axe(s:Scene,g:string,hook=false){
  const a=s.pivot(g);
  s.fade(a,-.27,-.095,.02,.28);
  s.key(a,'rotation',[[-.27,-1.75],[-.07,-.18],[.04,.14],[.25,.65]]);
  s.line(a,[-54,11],[52,-19],4,s.dark);s.line(a,[-55,10],[51,-20],1.1,s.accent);
  const blade=gradient([20,-47],[86,3],[[0,s.dark],[.39,s.c],[.8,s.accent],[1,s.light]]);
  s.draw(a,'MCCZ',hook?[30,-15,57,-60,108,-29,102,52,89,7,56,-15,30,-15]:[23,-11,51,-28,32,-42,19,-54,100,-44,101,18,76,38,],blade);
  s.draw(a,'MCCZ',hook?[35,-22,77,-52,101,-9,102,52,92,-9,62,-42,35,-22]:[19,-54,99,-46,100,11,76,38,90,1,76,-47,19,-54],s.light,true);
  s.halo(a,53,-18,36,s.c,.4);s.flash(a,48,-18,9);
}
function chain(s:Scene,g:string){
  const a=s.pivot(g);s.fade(a,-.27,-.09,.12,.31);s.zoom(a,[-.29,[.15,.1]],[-.06,[.93,1.3]],[.045,1],[.25,[.24,.23]]);
  for(let i=0;i<18;i++){
    const x=-107+i*12,y=Math.sin(i*.45)*16;
    const q=s.pivot(a,x,y,.53*Math.cos(i*.45));
    s.arc(q,0,0,8,0,TAU,1.8,i%2?s.accent:s.c,i%2?.32:.62);
    s.arc(q,0,0,8,3,2.65,.7,s.light,i%2?.32:.62);
  }
  s.halo(a,98,15,36);s.shape(a,[[90,1],[124,10],[98,28],[102,14]],s.light);
}
export const blades:Record<string,Brush>={
  crescent:(s,g)=>cut(s,g,87,51,-2.86,3.8,15),
  draw:(s,g)=>cut(s,g,126,29,2.57,-3.48,10),
  wheel:(s,g)=>cut(s,g,65,66,-.76,5.82,17),
  sickle:(s,g)=>cut(s,g,68,67,1.44,-3.26,12),
  reverse:(s,g)=>cut(s,g,91,49,.19,-4.23,10),
  cleave:(s,g)=>cut(s,g,56,73,-2.19,3.16,27,'flame'),
  brush:(s,g)=>cut(s,g,104,51,2.7,3.53,17,'ink'),
  lash:(s,g)=>cut(s,g,101,27,-2.89,5.34,6),
  blaze:(s,g)=>cut(s,g,93,56,2.37,-3.92,21,'flame'),
  riposte:(s,g)=>cut(s,g,66,41,-1.06,4.14,8),
  thrust:(s,g)=>edge(s,g,'thrust'),lance:(s,g)=>edge(s,g,'lance'),sabre:(s,g)=>edge(s,g,'sabre'),
  axe:(s,g)=>axe(s,g),reaper:(s,g)=>axe(s,g,true),chain
};
