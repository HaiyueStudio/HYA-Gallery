import {Scene,alpha,gradient,points,polygon,polar,plus,TAU,white,type Brush,type Point} from './scene.ts';
function bristles(s:Scene,g:string,mode:string){
  const claw=mode==='claw',brush=mode==='stroke';
  const n=claw?3:brush?1:5;
  for(let i=0;i<n;i++){
    const q=s.pivot(g,0,(i-(n-1)*.5)*(claw?26:13),claw?i*.084-.07:0);
    const t=i*.024-.26;
    s.fade(q,t,t+.088,.11,.32+i*.02);
    s.key(q,'position',[[t,[-86,0]],[t+.15,[0,(i-(n-1)*.5)*(claw?26:13)]],[.32,[31,(i-(n-1)*.5)*22]]]);
    s.zoom(q,[t,[.05,.3]],[t+.16,1],[.27,[1.11,.44]]);
    const w=brush?19:claw?7:3;
    const path=(u:number):Point=>[u*(brush?216:156)-(brush?108:78),Math.sin(u*Math.PI)*(claw?17:brush?28:6)];
    const spine=points(18,u=>path(u)),k=brush?s.dark:s.c;
    s.strip(q,spine,u=>.14+2*w*Math.sin(u*Math.PI)**.6,gradient(spine[0],spine[17],[[0,alpha(k,.31)],[.35,k],[.75,brush?s.c:s.accent],[1,s.light]]));
    for(let j=0;j<(brush?13:3);j++){
      const z=(s.rand()-.5)*2.22*w;
      const edge=points(14,u=>plus(path(u),[s.rand()*6,z*(1.24-.73*u)+s.rand()*1.4]));
      s.strip(q,edge,u=>.1+(1-u)*s.rand()*2.4,alpha(brush?(j%4?s.c:s.accent):s.light,.81),!brush);
    }
    if(!brush)s.strip(q,spine,u=>2.3*Math.sin(u*Math.PI),s.light,true);
  }
  s.spray(g,61,9,-.54,3.28,11,63,brush?'ink':'shard');
}
function fan(s:Scene,g:string,parasol:boolean){
  const hub=s.pivot(g,0,parasol?0:43);
  s.fade(hub,-.34,-.17,.15,.4);
  const n=parasol?16:11,angle=(parasol?TAU:2.68)/n,h=parasol?62:97;
  for(let j=0;j<n;j++){
    const a=j*angle-(parasol?0:1.34),q=s.pivot(hub);
    s.key(q,'rotation',[[-.315,-1.37],[-.16,a+.11],[0,a],[.16,a-.11],[.39,1.33]]);
    const blade:Point[]=[[0,0],[-2,-h],[h*Math.sin(angle*.6),-h*.99],[h*Math.sin(angle),-h*Math.cos(angle)]];
    s.shape(q,blade,gradient([0,0],[0,-h],[[0,s.dark],[.34,j%2?s.dark:s.c],[.38,s.accent],[.46,s.c],[1,j%2?s.accent:s.light]]));
    s.line(q,[0,0],[0,-h],1.4,s.dark);s.line(q,blade[1],blade[3],1.5,s.light);
    s.arc(q,0,0,h*.82,-Math.PI*.5,angle,1,s.accent);
  }
  s.flash(hub,0,0,12);
}
function bird(s:Scene,g:string,dragon:boolean){
  const q=s.pivot(g);
  s.fade(q,-.31,-.15,.125,.36);s.zoom(q,[-.31,.21],[-.03,1],[.15,1.1],[.34,.6]);
  s.key(q,'position',[[-.31,[-91,38]],[0,[0,0]],[.32,[73,-36]]]);
  const feathers=gradient([-61,31],[58,-34],[[0,alpha(s.c,.07)],[.49,s.c],[.92,s.accent],[1,s.light]]);
  if(dragon){
    const path=points(46,t=>[-122+t*174,Math.sin(9*t)*31+7]);
    s.strip(q,path,t=>1+t*23,feathers);
    s.strip(q,path,t=>1+t*3,s.accent,true);
    for(let i=1;i<42;i+=3){
      const [x,y]=path[i],h=5+i*.47;
      s.shape(q,[[x-5,y-3],[x-16,y-h],[x+5,y-6]],s.accent);
    }
    s.shape(q,[[37,21],[32,-14],[15,-41],[59,-21],[88,-2],[106,11],[79,20],[99,28],[66,33]],feathers);
    s.shape(q,[[62,-6],[69,1],[80,0]],s.dark);
    s.line(q,[37,-10],[53,-46],2.4,s.light);
    s.draw(q,'MCCZ',[87,10,132,-11,96,-47,65,-33,99,-45,124,-11,87,10],s.light);
  }else{
    s.shape(q,[[-94,-14],[-19,16],[38,5],[-13,44]],feathers);
    s.shape(q,[[-14,33],[42,-18],[76,-9],[47,-8],[23,30]],s.light);
    for(const side of [-1,1]){
      const wing=s.pivot(q,-2,19,side*.23);
      s.key(wing,'rotation',[[-.25,-.7*side],[0,.25*side],[.24,-.81*side]]);
      s.shape(wing,[[0,18],[-29,-32],[-86,-81],[17,-38],[35,-13]],feathers);
      s.shape(wing,[[-86,-81],[-24,-39],[17,-38]],s.accent);
      s.line(wing,[-86,-81],[0,18],1.2,s.light);
    }
  }
  s.spray(g,-42,16,Math.PI,1.75,11,66,'petal');
}
function arrowhead(s:Scene,g:string,type:string){
  const icon=s.pivot(g);
  s.fade(icon,-.31,-.16,.16,.37);s.zoom(icon,[-.32,.01],[-.15,1.08],[0,1],[.37,.89]);
  const metal=gradient([0,-56],[0,45],[[0,s.light],[.32,s.accent],[.52,s.c],[.81,s.dark],[1,s.accent]]);
  if(type==='bow'){
    for(const side of [-1,1]){
      const v=s.pivot(icon,0,0,0,1,side);
      s.draw(v,'MCCZ',[0,0,19,-28,15,-47,-38,-72,-6,-38,2,-39,-8,0],metal);
      s.shape(v,[[-39,-72],[-12,-51],[-36,-58]],s.light);
      const cord=s.pivot(v,-38,-72);
      s.line(cord,[0,0],[-43,72],.95,s.accent,true);
      s.zoom(cord,[-.22,[.2,1]],[-.101,1],[-.01,[-.14,1]],[.09,[.11,1]],[.17,[.03,1]]);
    }
    s.halo(icon,0,0,43,s.c,.57);
  }else if(type==='blade'){
    s.shape(icon,[[0,-79],[-9,-49],[-7,25],[0,39],[7,25],[9,-49]],metal);
    s.shape(icon,[[0,-79],[0,36],[7,23],[9,-49]],s.light);
    s.shape(icon,[[-36,16],[-7,26],[0,18],[7,26],[36,16],[27,33],[0,37],[-27,33]],metal);
    s.line(icon,[0,34],[0,61],6,s.accent);
    s.shape(icon,polygon(5,7).map(p=>plus(p,[0,62])),s.light);
    s.flash(icon,0,26,15);
    s.key(icon,'position',[[-.27,[0,-67]],[0,[0,0]],[.19,[0,7]]]);
  }else if(type==='bell'){
    s.draw(icon,'MCLLCZ',[-43,27,-21,4,-35,-44,0,-46,10,-46,16,-43,36,-24,19,0,45,27],metal);
    s.line(icon,[-46,27],[46,27],3,s.accent);s.shape(icon,polygon(12,9).map(p=>plus(p,[0,33])),s.light);
    s.arc(icon,0,-46,9,0,TAU,2,s.accent);
    s.key(icon,'rotation',[[-.28,-.8],[-.085,.49],[.03,-.19],[.17,.13],[.33,0]]);
  }else if(type==='key'){
    s.arc(icon,0,-27,24,0,TAU,6,s.accent);
    s.arc(icon,0,-27,15,0,TAU,1,s.light);
    s.line(icon,[0,-3],[0,61],7,s.accent);s.line(icon,[-2,-3],[-2,61],1.6,s.light);
    for(const y of [33,52])s.line(icon,[1,y],[16,y],8,s.c);
    s.flash(icon,-19,-42,13);
  }else{
    s.shape(icon,[[0,-68],[-41,-9],[-19,26],[0,54],[19,26],[41,-9]],metal);
    s.shape(icon,[[0,-68],[10,-6],[0,54],[-10,-6]],s.light);
    s.line(icon,[-28,18],[28,18],2,s.accent);s.flash(icon,0,18,13);
  }
}
export const art:Record<string,Brush>={
  claw:(s,g)=>bristles(s,g,'claw'),stroke:(s,g)=>bristles(s,g,'stroke'),rake:(s,g)=>bristles(s,g,'rake'),
  parasol:(s,g)=>fan(s,g,true),fold:(s,g)=>fan(s,g,false),crane:(s,g)=>bird(s,g,false),dragon:(s,g)=>bird(s,g,true),
  bow:(s,g)=>arrowhead(s,g,'bow'),blade:(s,g)=>arrowhead(s,g,'blade'),bell:(s,g)=>arrowhead(s,g,'bell'),key:(s,g)=>arrowhead(s,g,'key'),diamond:(s,g)=>arrowhead(s,g,'diamond')
};
