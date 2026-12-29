import {Scene,TAU,alpha,gradient,points,polar,plus,polygon,star,white,type Brush,type Point} from './scene.ts';

function vapor(s:Scene,g:string,smoke:boolean){
  const n=smoke?11:8;
  for(let i=0;i<n;i++){
    const x=(i/(n-1)-.5)*154,y=smoke?15:5+12*Math.sin(i);
    const r=14+26*s.rand(),q=s.pivot(g,x,y),t=-.3+Math.abs(x)/670+.04*s.rand();
    const col=smoke?s.dark:s.c;
    const p=points(28,(_,k)=>polar(r*(.94+.06*Math.sin(k*1.3)),k*TAU/28));
    s.shape(q,p,gradient([r*.1,r*.42],[r*.14,-r*.94],[[0,alpha(col,.1)],[.73,alpha(col,.86)],[1,alpha(smoke?s.c:s.light,.77)]],true));
    s.arc(q,0,0,r*.97,3.33+1.4*s.rand(),1.06,2,s.accent,1,true);
    s.fade(q,t,t+.14,.05,.34+s.rand()*.1);
    s.zoom(q,[t,.05],[t+.095,.74],[.066,1],[.36,1.37]);
    s.key(q,'position',[[t,[x*.35,y+29]],[.02,[x,y]],[.39,[x*1.34,-39-s.rand()*19]]]);
  }
}
function cyclone(s:Scene,g:string){
  for(let j=0;j<9;j++){
    const w=17+8.3*j;
    const t=-.32+j*.026,k=s.pivot(g,0,49-j*12);
    const path=points(38,u=>[Math.cos(u*5.7+j*.93)*w,Math.sin(u*5.7+j*.93)*w*.21-u*17]);
    s.strip(k,path,u=>.15+Math.sin(u*Math.PI)*(5+j*.55),gradient([-w,0],[w,0],[[0,alpha(s.c,.16)],[.39,s.c],[.75,s.accent],[1,s.light]]));
    s.strip(k,path.map(([x,y])=>[x,y+3.4]),.65,s.light,true);
    s.fade(k,t,t+.105,.12,.26+j*.02);s.zoom(k,[t,[.05,.23]],[t+.12,1],[.34,[1.41,.16]]);
    s.key(k,'position',[[t,[0,61]],[0,[14*Math.sin(j*.77),49-j*12]],[.37,[26*Math.sin(j*.8+3),-12-j*10]]]);
  }
}
function jets(s:Scene,g:string,up:boolean){
  for(let j=0;j<13;j++){
    const q=s.pivot(g),x=(s.rand()-.5)*161,t=-.285+s.rand()*.149,h=30+66*s.rand();
    const w=1+s.rand()*8;
    const c=gradient([0,-h],[0,0],[[0,alpha(s.c,0)],[.86,j%2?s.c:s.accent],[1,s.light]]);
    s.shape(q,[[-w*.7,0],[-w*.6,-h*.56],[0,-h],[w*.5,-h*.57],[w*.58,0]],c,true);
    s.shape(q,star(w*1.25),s.light);
    s.halo(q,0,0,w*2.7,s.c,.63);
    s.fade(q,t,t+.092,.02,.24+s.rand()*.15);
    s.zoom(q,[t,.1],[0,1],[.34,.16]);
    s.key(q,'position',[[t,[x,up?62:-74]],[0,[x,up?48:-37+h*.76]],[.38,[x,up?-68:81]]]);
    if(up)s.key(q,'rotation',[[t,Math.PI],[.44,Math.PI]]);
  }
}
function blackHole(s:Scene,g:string,quasar:boolean){
  const core=s.pivot(g);s.fade(core,-.33,-.16,.18,.37);
  s.zoom(core,[-.315,.01],[-.09,.86],[0,1],[.2,1.09],[.34,.04]);
  s.halo(core,0,0,88,s.accent,.62);
  if(quasar)for(const f of [-1,1]){
    const jet=s.pivot(core,0,0,0,1,f);
    s.shape(jet,[[0,10],[-9,87],[1,56],[8,92]],gradient([0,24],[0,88],[[0,white],[.51,s.c],[1,alpha(s.c,0)]]),true);
  }
  for(let i=0;i<2;i++){
    const disk=s.pivot(core,0,0,.12);
    for(let j=0;j<8;j++){
      const a=i?0:Math.PI;
      const path=points(42,t=>{
        const fade=Math.sin(Math.PI*t);
        return [(66+6*j)*Math.cos(a+t*Math.PI),Math.sin(a+t*Math.PI)*(i?12+j*.96:7+j*.37)-(i?0:40*fade**7)];
      });
      s.strip(disk,path,t=>.25+Math.sin(Math.PI*t)*(j===1?4.5:1.62),alpha(j<2?s.light:j<6?s.accent:s.c,1-j*.112),true);
    }
    if(!i){
      s.shape(core,polygon(52,36),[.008,.006,.023,1]);
      s.arc(core,0,0,36,0,TAU,2,s.accent);
      s.arc(core,0,0,35,3.44,2.56,2.4,s.light,1,true);
    }
  }
}
function galaxy(s:Scene,g:string){
  const q=s.pivot(g);
  s.fade(q,-.36,-.21,.16,.41);
  s.key(q,'rotation',[[-.38,-.38],[.44,.47]]);
  const n=11;
  let last:Point=[-106,2];
  for(let j=0;j<n;j++){
    const p:Point=[j*20-97,Math.sin(j*1.4)*29+(s.rand()-.5)*45],r=5+s.rand()*11;
    const k=s.pivot(q);
    s.flash(k,...p,r,j%2?s.light:s.accent,1.36);
    if(j>0)s.line(k,last,p,.8,alpha(s.c,.88),true);
    if(j%3===2)s.arc(k,...p,r+1,0,TAU,.51,s.c);
    const t=-.34+.022*j;
    s.fade(k,t,t+.056,.11,.21+j*.016);
    last=p;
  }
}
function glyph(s:Scene,g:string,mode:string){
  const q=s.pivot(g);
  s.fade(q,-.33,-.2,.16,.43);s.zoom(q,[-.31,.18],[-.15,1.12],[-.04,1],[.16,1],[.38,.63]);
  s.halo(q,0,0,70,s.c,.58);
  const glass=gradient([-35,-30],[28,39],[[0,s.light],[.3,s.accent],[.69,s.c],[1,s.dark]]);
  if(mode==='skull'){
    s.draw(q,'MCCLLLLLZ',[-28,11,-77,-58,59,-70,42,-1,39,18,21,12,16,22,14,37,-13,37,-17,21,-33,16,-28,11],glass);
    for(const side of [-1,1]){
      const a=s.pivot(q,0,0,0,side,1);
      s.draw(a,'MCCZ',[5,1,5,19,22,13,29,-7,23,-9,10,-4,5,1],s.dark);
      s.line(a,[10,6],[23,-2],2,s.light,true);
      for(let i=0;i<2;i++)s.line(a,[3+i*6,28],[3+i*6,37],2,s.dark);
    }
    s.shape(q,[[0,9],[6,21],[-6,21]],s.dark);
  }else if(mode==='heart'){
    s.draw(q,'MCCZ',[0,-22,-42,-78,-87,-6,0,51,86,-7,42,-74,0,-22],glass);
    s.flash(q,-23,-20,13);
  }else if(mode==='clock'){
    s.arc(q,0,0,54,0,TAU,2.8,s.c);
    for(let i=0;i<24;i++)s.line(q,polar(49,i*TAU/24),polar(i%2?46:40,i*TAU/24),i%2?.7:1.8,s.accent);
    for(let i=0;i<2;i++){
      const hand=s.pivot(q);
      s.shape(hand,[[-2,8],[0,i?-29:-43],[3,8]],i?s.accent:s.light);
      s.key(hand,'rotation',[[-.31,i?-.55:-2],[0,i?.55:4],[.34,i?1.04:9.12]]);
    }
    s.flash(q,0,0,7);
  }else if(mode==='hourglass'){
    for(const side of [-1,1]){
      const k=s.pivot(q,0,0,0,1,side);
      s.draw(k,'MQLQZ',[0,0,-36,-23,-28,-42,28,-42,36,-23,0,0],alpha(s.c,.39));
      s.line(k,[-31,-44],[31,-44],3,s.light);
      s.shape(k,[[0,-2],[-15,-22],[15,-22]],s.accent);
    }
    s.line(q,[0,-8],[0,27],1,s.light,true);
    s.key(q,'rotation',[[-.28,-3.1],[-.067,.09],[0,0],[.32,.05]]);
  }else if(mode==='ghost'){
    s.draw(q,'MCLQLQLQZ',[-37,33,-57,-82,53,-68,38,22,33,39,24,24,16,28,6,39,-2,28,-10,33,-20,21,-27,29,-37,33],glass);
    for(const x of [-13,13])s.shape(q,polygon(10,6,0,1.45).map(p=>plus(p,[x,-9])),s.dark);
    s.shape(q,polygon(9,4,0,1.55).map(p=>plus(p,[0,9])),s.dark);
    s.key(q,'position',[[-.27,[0,43]],[0,[0,0]],[.31,[0,-34]]]);
  }else{
    const h=s.pivot(q);
    s.shape(h,[[-7,-44],[7,-44],[7,12],[0,19],[-7,12]],glass);
    s.shape(h,polygon(12,7).map(p=>plus(p,[0,33])),s.light);
    s.strip(h,[[0,-74],[-69,59],[69,59],[0,-74]],2,s.accent);
  }
}
export const sky:Record<string,Brush>={
  fog:(s,g)=>vapor(s,g,false),ash:(s,g)=>vapor(s,g,true),cyclone,fall:(s,g)=>jets(s,g,false),ascend:(s,g)=>jets(s,g,true),
  abyss:(s,g)=>blackHole(s,g,false),quasar:(s,g)=>blackHole(s,g,true),stars:galaxy,skull:(s,g)=>glyph(s,g,'skull'),
  heart:(s,g)=>glyph(s,g,'heart'),clock:(s,g)=>glyph(s,g,'clock'),hourglass:(s,g)=>glyph(s,g,'hourglass'),
  ghost:(s,g)=>glyph(s,g,'ghost'),warning:(s,g)=>glyph(s,g,'warning')
};
