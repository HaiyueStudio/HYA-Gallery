import {type Brush,type Point,TAU,points,plus,alpha,gradient,polygon,star} from './scene.ts';

export const emblems:Record<string,Brush>={
  hammer(s,g){
    const q=s.pivot(g);
    s.key(q,'rotation',[[-.34,-2.3],[-.18,-1.86],[-.055,.24],[.012,0],[.22,-.33]]);
    s.key(q,'position',[[-.34,[-52,14]],[-.15,[-26,-21]],[-.055,[4,16]],[.09,[0,12]],[.29,[-13,-24]]]);
    s.fade(q,-.35,-.23,.09,.27);
    s.line(q,[0,-78],[0,28],10,s.dark);
    s.line(q,[-2,-78],[-2,28],3,s.accent);
    for(const i of [-72,-64,-56,-48])s.line(q,[-7,i],[6,i-4],3,s.light);
    const steel=gradient([0,-5],[0,39],[[0,s.light],[.26,s.c],[.48,s.dark],[.86,s.c],[1,s.accent]]);
    s.shape(q,[[-44,-5],[44,-5],[46,38],[-46,38]],steel);
    for(const sign of [-1,1]){
      const v=s.pivot(q,0,0,0,sign,1);
      s.shape(v,[[34,-10],[51,-10],[58,0],[58,35],[50,43],[34,43]],steel);
      s.line(v,[35,-9],[35,42],2,s.light);
    }
    s.shape(q,polygon(4,26).map(p=>plus(p,[0,17])),s.accent);
    s.shape(q,polygon(4,21).map(p=>plus(p,[0,17])),s.dark);
    s.flash(q,0,17,16);
  },
  planet(s,g){
    const q=s.pivot(g);
    s.fade(q,-.37,-.2,.18,.41);
    s.zoom(q,[-.37,.2],[-.17,1.07],[.09,1],[.28,.72],[.38,.06]);
    const orbit=s.pivot(q,0,0,-.24);
    function rings(parent:string,a:number){
      for(const r of [74,83,90,97])s.arc(parent,0,0,r,a,Math.PI,r===83?9:1.4,r===83?s.accent:alpha(s.light,.78),.243);
    }
    rings(orbit,Math.PI);
    s.halo(q,0,0,86,s.c,.7);
    s.shape(q,polygon(49,47),gradient([-21,-23],[55,-29],[[0,s.light],[.19,s.accent],[.49,s.c],[.85,s.dark],[1,s.dark]],true));
    s.arc(q,0,0,47,.07,TAU,1,s.accent);
    s.arc(q,0,0,45,2.95,1.8,4,s.light,1,true);
    rings(s.pivot(q,0,0,-.24),0);
    for(let i=0;i<3;i++){
      const m=s.pivot(s.pivot(q,0,0,-.24)),r=78+13*i;
      s.shape(m,polygon(10,5-i),i===0?s.light:s.accent);
      s.key(m,'position',Array.from({length:14},(_,k):[number,Point]=>{
        const a=k*.32+i*2.1; return [k*.056-.35,[r*Math.cos(a),r*.243*Math.sin(a)]];
      }));
      s.fade(m,-.31,-.21,.16,.3);
    }
  },
  warp(s,g){
    for(let i=0;i<9;i++){
      const t=-.32+i*.044,q=s.pivot(g);
      const ring=polygon(6,64,i*.17);
      s.strip(q,[...ring,ring[0]],i%3===0?3:1.25,i%3?s.c:s.accent,true);
      s.zoom(q,[t,.05],[t+.15,.39],[t+.29,1.12],[t+.45,2.5]);
      s.key(q,'rotation',[[t,-.8],[t+.48,.69]]);
      s.key(q,'position',[[t,[-37,12]],[t+.37,[8,0]]]);
      s.fade(q,t,t+.08,t+.23,t+.4);
    }
    s.spray(g,-21,8,0,TAU,18,116,'spark',-.22);
  },
  tentacles(s,g){
    for(let i=0;i<7;i++){
      const a=i/7*TAU,p=s.pivot(g,0,0,a),t=-.32+i*.02;
      const l=points(38,u=>[u*78+11*Math.sin(u*TAU),Math.sin(7*u)*19*u+u*19]);
      s.strip(p,l,u=>24*(1-u)**1.4+.4,gradient([0,0],[78,0],[[0,s.dark],[.6,s.c],[1,s.accent]]));
      s.strip(p,l.map(([x,y],i)=>[x,y-6*(1-i/37)]),u=>2*(1-u),s.accent);
      s.zoom(p,[t,.05],[t+.15,[1.12,.65]],[.035,[.96,1.09]],[.29,[.2,1.4]]);s.fade(p,t,t+.12,.12,.31);
      s.key(p,'rotation',[[t,a-1.7],[0,a],[.35,a+1.4]]);
    }
  },
  mask(s,g){
    const head=s.pivot(g);
    s.fade(head,-.31,-.21,.15,.34);
    s.key(head,'position',[[-.33,[0,41]],[-.074,[0,-5]],[.12,[0,0]],[.39,[0,-26]]]);
    for(const sign of [-1,1]){
      const q=s.pivot(head,0,0,0,sign,1);
      const glaze=gradient([0,-45],[25,50],[[0,s.accent],[.36,s.light],[.77,s.c],[1,s.dark]]);
      s.draw(q,'MLQLQLQZ',[0,-37,26,-35,51,-63,58,-69,43,-8,48,25,28,34,0,59,0,0,0,-37],glaze);
      s.shape(q,[[18,-18],[52,-59],[36,-6]],s.dark);
      s.draw(q,'MCCZ',[6,14,17,9,29,6,39,-4,33,17,17,24,6,14],s.dark);
      s.line(q,[11,15],[29,9],2,s.accent,true);
      for(let i=0;i<3;i++)s.line(q,[25-i*4,24+i*6],[52-i*2,18+i*7],2-i*.3,s.dark);
      s.shape(q,[[0,-25],[7,-16],[0,4]],s.c);
    }
    s.shape(head,[[0,43],[-8,34],[8,34]],s.dark);
    s.flash(head,0,-16,9);
  },
  kunai(s,g){
    for(let i=0;i<3;i++){
      const a=(i-1)*.39,q=s.pivot(g,0,0,a),t=-.31+i*.07;
      s.key(q,'position',[[t,[-94,0]],[t+.18,[31-19*Math.abs(i-1),(i-1)*27]],[t+.38,[161,(i-1)*73]]]);
      s.fade(q,t,t+.095,t+.23,t+.39);
      s.strip(q,[[-127,0],[-43,0]],u=>u*5,gradient([-127,0],[-43,0],[[0,alpha(s.c,0)],[1,s.accent]]));
      s.arc(q,-37,0,6,0,TAU,2,s.accent);s.line(q,[-31,0],[-10,0],5,s.c);
      s.shape(q,[[-19,0],[-6,-10],[42,0],[-6,10]],s.c);
      s.shape(q,[[-19,0],[-6,-10],[42,0]],s.light);
      s.line(q,[-19,0],[-6,10],1,s.accent);
    }
  },
  scroll(s,g){
    const q=s.pivot(g);
    s.fade(q,-.34,-.2,.2,.4);
    s.zoom(q,[-.32,[.02,.83]],[-.11,[1.09,1]],[0,1],[.19,1],[.37,[.03,.77]]);
    s.shape(q,[[-80,-41],[80,-41],[80,41],[-80,41]],gradient([-80,0],[80,0],[[0,s.c],[.17,s.accent],[.5,s.light],[.83,s.accent],[1,s.c]]));
    for(const x of [-81,81]){
      s.line(q,[x,-58],[x,58],10,s.dark);
      s.line(q,[x,-47],[x,47],14,s.c);
      s.line(q,[x-3,-45],[x-3,45],2,s.light);
    }
    for(const y of [-36,36])s.line(q,[-76,y],[76,y],1.2,s.dark);
    for(let i=0;i<4;i++)for(const d of [-1,1]){
      const x=d*(45+i*7);
      s.line(q,[x,-22],[x,-8+s.rand()*14],2,s.dark);
      s.line(q,[x,7],[x,11+s.rand()*16],2,s.dark);
    }
  },
  satellite(s,g){
    const q=s.pivot(g);
    s.fade(q,-.31,-.21,.16,.28);
    s.key(q,'rotation',[[-.3,-1.2],[-.1,.32],[0,.13],[.26,-.23]]);
    for(const sign of [-1,1]){
      const f=s.pivot(q,0,0,0,sign,1),p=s.pivot(f);
      s.zoom(p,[-.3,[.1,.3]],[-.04,[1.12,1]],[.04,1],[.3,[.08,1]]);
      s.line(p,[0,0],[104,0],5,s.accent);
      for(let i=0;i<4;i++)for(let j=-1;j<=1;j++){
        const x=i*20+35,y=j*16;
        s.shape(p,[[x,y-7],[x+18,y-7],[x+18,y+7],[x,y+7]],gradient([x,y-7],[x+18,y+7],[[0,s.accent],[.53,s.c],[1,s.dark]]));
      }
    }
    s.shape(q,polygon(8,32,.4),s.dark);s.arc(q,0,0,23,0,TAU,4,s.c);
    s.shape(q,star(19,6,.39),s.accent,true);
    s.flash(q,0,0,13);
  }
};
