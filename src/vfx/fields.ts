import {TAU,alpha,gradient,points,polar,polygon,star,type Brush,type Point} from './scene.ts';

// Field effects with spatially staggered timings. Each band, segment or
// orbit is independently addressable in the exported timeline.
export const fields:Record<string,Brush>={
  aurora(s,g){
    for(let i=0;i<27;i++){
      const x=(i-13)*8,t=-.345+i*.008,y=17*Math.sin(i*.32)+11*Math.cos(i*.51);
      const q=s.pivot(g,x,y,.22),h=29+s.rand()*45;
      s.shape(q,[[-5,-h],[5,-h],[5,17],[-5,18]],gradient([0,-h],[0,18],[
        [0,alpha(s.c,0)],[.59,alpha(s.c,.51)],[.89,alpha(s.accent,.72)],[1,alpha(s.light,.02)]
      ]),true);
      s.zoom(q,[t,[.65,.03]],[t+.14,[1,.77]],[t+.25,[.86,1.13]],[t+.51,[.47,.01]]);
      s.key(q,'position',[[t,[x-16,y+34]],[0,[x,y+9]],[.36,[x+24,21*Math.sin(i*.31+3)]]]);
      s.fade(q,t,t+.09,t+.28,t+.51);
    }
    const q=s.pivot(g);
    s.strip(q,points(51,u=>[(u-.5)*219,21+16*Math.sin(u*8.35)+11*Math.cos(u*13.3)]),
      u=>2.2*Math.sin(u*Math.PI),s.accent,true);
    s.fade(q,-.18,-.04,.02,.19);
  },
  sanctuary(s,g){
    const q=s.pivot(g,0,38);
    for(let i=-3;i<=3;i++){
      const x=i*25,h=98-13*Math.abs(i),t=-.27+.048*Math.abs(i);
      const v=s.pivot(q,x,0);
      s.shape(v,[[-11,0],[-11,-h+12],[0,-h],[11,-h+12],[11,0]],
        gradient([0,0],[0,-h],[[0,alpha(s.c,.03)],[.47,alpha(s.c,.38)],[1,s.accent]]));
      s.strip(v,[[-11,0],[-11,-h+12],[0,-h],[11,-h+12],[11,0]],1.1,s.light);
      s.shape(v,polygon(4,6,0,1.47).map(([x,y])=>[x,y-h+19]),s.light,true);
      s.fade(v,t,t+.09,.12,.35-.032*Math.abs(i));
      s.zoom(v,[t,[.16,.01]],[t+.074,[.91,1.08]],[t+.17,1],[.34,[.34,.92]]);
    }
    s.halo(q,0,0,115,s.c,.75,.18);s.fade(q,-.31,-.13,.19,.38);
  },
  aureole(s,g){
    for(let i=0;i<12;i++){
      const a=i*TAU/12,t=-.29+i%3*.048,q=s.pivot(g,0,0,a);
      const r=i%3===0?79:61;
      s.shape(q,[[0,-r],[-5,-43],[0,-34],[5,-43]],
        gradient([0,-r],[0,-34],[[0,alpha(s.c,0)],[.7,s.accent],[1,s.light]]),true);
      s.arc(q,0,0,46,4.49,.44,1.8,s.light,1,true);
      s.zoom(q,[t,.04],[t+.15,1.13],[0,1],[.31,1.45]);s.fade(q,t,t+.09,.09,.29);
      s.key(q,'rotation',[[t,a-1.57],[0,a],[.34,a+.78]]);
    }
    s.halo(g,0,0,67,s.c,.49);s.fade(g,-.34,-.13,.21,.39);
  },
  cometbuds(s,g){
    for(let i=0;i<8;i++){
      const a=TAU*i/8,t=-.29+i%4*.027;
      const q=s.pivot(g,0,0,a);
      const path=points(18,u=>polar(17+53*u,a*.015+u*1.15));
      s.strip(q,path,u=>u*6,gradient([10,0],[32,64],[[0,alpha(s.c,0)],[.65,s.c],[1,s.accent]]));
      const k=s.pivot(q,...path.at(-1)!);
      s.shape(k,star(i%2?9:13,5,.43),s.accent,true);s.halo(k,0,0,19,s.c,.6);
      s.key(q,'rotation',[[t,a-2.3],[-.06,a-.3],[.15,a+.25],[.4,a+2.1]]);
      s.zoom(q,[t,.04],[t+.123,i%2?.71:1],[.06,i%2?.86:1.1],[.38,.05]);
      s.fade(q,t,t+.1,.15,.38);
    }
  },
  repair(s,g){
    for(const side of [-1,1]){
      const q=s.pivot(g,0,0,0,side,1);
      for(let j=0;j<4;j++){
        const x=33+j*14,y=15+j*5,t=-.28+j*.028,v=s.pivot(q);
        const p:Point[]=[[x+12,-y],[x,0],[x+12,y]];
        s.strip(v,p,j%2?3:7,j%2?s.c:s.accent,true);
        s.key(v,'position',[[t,[70,0]],[-.07,[3,0]],[.057,[-2,0]],[.32,[-22,0]]]);
        s.fade(v,t,t+.13,.09,.29);
      }
      for(let i=-2;i<=2;i++){
        const h=s.pivot(q,0,15*i);
        s.shape(h,[[35,-1],[116,-1],[116,1],[35,1]],gradient([35,0],[116,0],[[0,s.light],[1,alpha(s.c,0)]]),true);
        const t=-.21+.035*i;
        s.zoom(h,[t,[1,1]],[.12,[.19,1]]);s.fade(h,t,t+.052,-.01,.17);
      }
    }
  }
};
