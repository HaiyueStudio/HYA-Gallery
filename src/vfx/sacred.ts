import {Scene,TAU,alpha,gradient,star,polygon,points,polar,plus,white,type Brush,type Point} from './scene.ts';

function seal(s:Scene,g:string,n:number,runes:boolean,ellipse=false){
  const circle=s.pivot(g);
  s.fade(circle,-.334,-.154,.116,.39);
  s.zoom(circle,[-.33,.14],[-.18,1.07],[-.08,.95],[.115,1],[.35,1.18]);
  const dial=s.pivot(circle,0,0,0,1,ellipse?.37:1);
  s.halo(dial,0,0,79,s.c,.48);
  const ring=s.pivot(dial);
  s.key(ring,'rotation',[[-.32,-.8],[.35,.56]]);
  s.arc(ring,0,0,59,0,TAU,.68,s.light);
  s.arc(ring,0,0,55,0,TAU,2,alpha(s.c,.64));
  const tile=s.pivot(dial);
  s.key(tile,'rotation',[[-.28,1.12],[.37,-1.31]]);
  const sides=n===6?3:n;
  for(let j=0;j<2;j++){
    const p=polygon(sides,45,Math.PI*(j+.5)/sides);
    for(let i=0;i<sides;i++)s.line(tile,p[i],p[(i+1)%sides],j?.68:1.15,j?s.light:s.accent,true);
  }
  for(let i=0;i<n;i++){
    const part=s.pivot(ring,0,0,i*TAU/n);
    const span=TAU/n;
    s.arc(part,0,0,48,.066,span-.132,1.12,s.accent);
    s.shape(part,[[40,0],[56,-3],[65,0],[56,3]],i%2?s.light:s.accent,true);
    if(runes){
      for(let j=0;j<4;j++){
        const x=(j+.55)*span/4;
        const q=s.pivot(part,...polar(51,x),x);
        const len=1.7+s.rand()*1.5;
        s.line(q,[-len,-1],[len,-1],.71,s.light);
        s.line(q,[0,-1],[i%2?len:-len,1.55],.72,s.light);
      }
    }else s.arc(part,37,0,9,-1.4,2.8,1.4,s.c);
  }
  s.arc(dial,0,0,19,0,TAU,.86,s.light);s.halo(dial,0,0,25,s.c,.88);
}
function wings(s:Scene,g:string,bat=false){
  for(const side of [-1,1]){
    const pivot=s.pivot(g,side*4,0,0,side,1);
    const wing=s.pivot(pivot);
    s.key(wing,'rotation',[[-.28,1.25],[-.15,.78],[-.045,-.11],[.04,0],[.24,.47],[.43,-.42]]);
    s.fade(wing,-.32,-.12,.16,.43);s.zoom(wing,[-.31,.28],[-.15,.77],[-.045,1.02],[.13,1],[.42,1.12]);
    if(bat){
      const membrane=gradient([5,3],[91,-42],[[0,s.dark],[.57,s.c],[1,alpha(s.accent,.42)]]);
      s.draw(wing,'MCLQQQZ',[0,0,48,-81,75,-22,112,-55,87,21,72,-12,59,24,43,4,31,35,21,13,0,0],membrane);
      for(const [x,y] of [[87,21],[59,24],[31,35],[112,-55]])s.strip(wing,points(12,t=>[58+(x-58)*t,-33+(y+33)*t-8*Math.sin(t*Math.PI)]),t=>2.6*(1-t),s.accent,true);
      s.shape(wing,[[46,-30],[55,-47],[59,-32]],s.light);
    }else for(let j=0;j<10;j++){
      const feather=s.pivot(wing,j*.4,j*2.18,.072*j-.035);
      const x=118-j*7,y=-58+j*2.2;
      s.draw(feather,'MCCZ',[0,1,24,-30,x*.69,y*.47,x,y,x*.81,y*.21,43,17,0,1],
        gradient([1,0],[x,y],[[0,s.c],[.45,j%2?s.accent:s.c],[.86,s.light],[1,white]]));
      s.draw(feather,'MCCZ',[6,1,49,-23,x*.68,y*.45,x,y,x*.66,y*.36,32,-4,6,1],alpha(s.light,.6),true);
    }
    s.halo(wing,23,1,52,s.accent,.62);
    s.spray(wing,24,0,-.32,1.07,7,95,bat?'shard':'star');
  }
}
function gem(s:Scene,g:string,kind:string){
  const orb=s.pivot(g);s.fade(orb,-.32,-.16,.15,.39);
  s.zoom(orb,[-.32,.1],[-.205,.7],[-.095,.52],[0,1],[.095,.88],[.26,1.09],[.4,.05]);
  s.halo(orb,0,0,74,s.c,.73);
  const stone=gradient([-8,-14],[30,19],[[0,s.light],[.17,s.accent],[.53,s.c],[1,s.dark]],true);
  if(kind==='orb'||kind==='eye'){
    s.shape(orb,polygon(48,29),stone);
    s.arc(orb,0,0,29,0,TAU,1,s.light);s.arc(orb,0,0,25,3.43,2.84,2.26,s.light,1,true);
    s.halo(orb,-12,-14,11,white,.75);
    if(kind==='eye'){
      const lid=s.pivot(orb);s.zoom(lid,[-.23,[1,.03]],[-.08,1],[.15,1],[.25,[1,.02]]);
      s.draw(lid,'MQQZ',[-67,0,0,-55,67,0,0,55,-67,0],alpha(s.dark,.88));
      s.shape(lid,polygon(22,19),stone);s.shape(lid,[[0,-18],[5,1],[0,18],[-5,1]],s.dark);
      s.flash(lid,-5,-8,7);
    }
  }else if(kind==='moon'){
    s.draw(orb,'MCCCCZ',[15,-39,-47,-48,-56,32,-9,41,4,44,21,41,33,24,-11,42,-32,-14,3,-34,8,-37,12,-38,15,-39],stone);
    s.arc(orb,0,0,45,1.92,2.95,.82,s.accent);
    s.flash(orb,16,-4,14);
  }else{
    for(let i=0;i<6;i++){
      const b=-Math.PI*.5+TAU*i/6,p=(t:number):Point=>[30*Math.cos(t),43*Math.sin(t)];
      s.shape(orb,[[3,-2],p(b),p(b+TAU/6)],[s.light,s.c,s.accent,s.c,s.dark,s.accent][i]);
      s.line(orb,p(b),p(b+TAU/6),1.16,s.light,true);
    }
    s.flash(orb,4,-2,13);
  }
}
function guard(s:Scene,g:string,kind:string){
  const icon=s.pivot(g);s.fade(icon,-.29,-.14,.14,.37);
  s.zoom(icon,[-.3,[.1,1.18]],[-.18,[1.2,.91]],[-.07,1],[.175,.97],[.37,1.2]);
  const glass=gradient([-25,-38],[23,40],[[0,s.light],[.13,s.c],[.5,alpha(s.dark,.64)],[.9,s.accent],[1,s.light]]);
  s.halo(icon,0,0,78,s.c,.51);
  if(kind==='guard'||kind==='crest'){
    const contour:Point[]=[[0,-53],[45,-34],[41,9],[30,32],[0,57],[-30,32],[-41,9],[-45,-34]];
    s.shape(icon,contour,glass);
    const inner=contour.map(([x,y]):Point=>[x*.89,y*.89]);
    s.shape(icon,inner,alpha(s.dark,.78));
    s.strip(icon,[...inner,inner[0]],1.08,s.accent);
    s.shape(icon,[[0,-45],[38,-27],[34,8],[21,29],[0,49]],alpha(s.c,.32));
  }
  if(kind==='cross'||kind==='guard'){
    s.shape(icon,[[-7,-27],[7,-27],[7,-7],[26,-7],[26,7],[7,7],[7,27],[-7,27],[-7,7],[-26,7],[-26,-7],[-7,-7]],s.light,true);
    s.halo(icon,0,0,35,s.c,.8);
  }
  if(kind==='crown'||kind==='crest'){
    const q=s.pivot(icon,0,1,0,kind==='crest'?.54:1);
    s.shape(q,[[-53,-25],[-24,-6],[0,-40],[23,-6],[53,-25],[39,23],[-39,23]],glass);
    s.line(q,[-39,28],[39,28],3,s.accent);
    for(const [x,y]of [[-52,-26],[0,-42],[52,-26]])s.flash(q,x,y,8);
    s.shape(q,[[0,-19],[9,3],[0,16],[-9,3]],s.light);
  }
  if(kind==='dome'){
    s.draw(icon,'MCQZ',[-88,32,-82,-85,68,-88,88,32,-4,63,-88,32],
      gradient([0,21],[0,-62],[[0,alpha(s.c,.02)],[.74,alpha(s.c,.17)],[.91,s.accent],[1,s.c]],true));
    s.arc(icon,0,32,88,Math.PI,Math.PI,2.6,s.light,.98,true);
    for(let i=-2;i<3;i++)s.arc(icon,i*13,31,62,Math.PI,Math.PI,.8,alpha(s.accent,.76),.95,true);
  }
}
function orbit(s:Scene,g:string,mode:number){
  const q=s.pivot(g);
  s.fade(q,-.33,-.19,.17,.44);
  s.key(q,'rotation',[[-.36,-.6],[.19,.55],[.44,1]]);
  for(let i=0;i<mode;i++){
    const ring=s.pivot(q,0,0,TAU*i/(2*mode),1,.37);
    const t=i*TAU/mode;
    s.arc(ring,0,0,70,0,TAU,.85,s.c);
    const bead=s.pivot(ring);
    s.key(bead,'rotation',[[-.36,t-3],[.4,t+4.65]]);
    s.arc(bead,0,0,70,-1.83,1.88,4,s.accent,1,true);
    const spark=s.pivot(bead,70,0,0,1,2.7);
    s.flash(spark,0,0,9);
  }
}
export const sacred:Record<string,Brush>={
  seal:(s,g)=>seal(s,g,6,true),compass:(s,g)=>seal(s,g,4,false),gate:(s,g)=>seal(s,g,8,true,true),
  pentacle:(s,g)=>seal(s,g,5,false),wings:(s,g)=>wings(s,g),bat:(s,g)=>wings(s,g,true),
  crystal:(s,g)=>gem(s,g,'gem'),orb:(s,g)=>gem(s,g,'orb'),moon:(s,g)=>gem(s,g,'moon'),eye:(s,g)=>gem(s,g,'eye'),
  guard:(s,g)=>guard(s,g,'guard'),cross:(s,g)=>guard(s,g,'cross'),crest:(s,g)=>guard(s,g,'crest'),
  dome:(s,g)=>guard(s,g,'dome'),crown:(s,g)=>guard(s,g,'crown'),atom:(s,g)=>orbit(s,g,3),orbit:(s,g)=>orbit(s,g,2)
};
