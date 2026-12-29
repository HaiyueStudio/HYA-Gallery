import {type Brush,type Point,TAU,points,polar,plus,alpha,gradient,polygon} from './scene.ts';

// Ripple crests split on the way up, droplets obey a separate ballistic arc.
export const elements:Record<string,Brush>={
  splash(s,g){
    for(const sign of [-1,1]){
      const side=s.pivot(g,0,27,0,sign,1);
      for(let i=0;i<4;i++){
        const q=s.pivot(side),h=38+s.rand()*33,x=26+i*23+s.rand()*8,t=-.16+i*.019;
        const path=points(21,u=>[x*u, -h*Math.sin(u*2.08)+u**4*18]);
        s.strip(q,path,u=>17*(1-u)**1.25+.8,gradient([0,0],[x,-h],[[0,alpha(s.c,.2)],[.62,s.c],[1,s.light]]));
        s.strip(q,path,u=>3*Math.sin(u*Math.PI),s.accent,true);
        s.zoom(q,[t,[.05,.05]],[t+.11,[.8,1]],[t+.24,[1.18,.8]],[t+.4,[1.4,.03]]);
        s.fade(q,t,t+.08,t+.2,t+.38);
        for(let j=0;j<2;j++){
          const b=s.pivot(side),w=2+3*s.rand(),u=t+.053*j;
          s.shape(b,polygon(10,w,0,1.32),j?s.light:s.accent,true);
          s.key(b,'position',Array.from({length:8},(_,k):[number,Point]=>[u+.049*k,[x*.19*k,-(h+j*9)*k*(7-k)/12]]));
          s.fade(b,u,u+.05,u+.24,u+.35);
        }
      }
    }
  },
  bubble(s,g){
    for(let i=0;i<12;i++){
      const r=i?4+s.rand()*10:34,x=i?(i%2?1:-1)*(23+s.rand()*72):0,y=i?s.rand()*81-32:0;
      const b=s.pivot(g,x,y),t=-.27+s.rand()*.14;
      s.shape(b,polygon(24,r),gradient([0,0],[r,0],[[0,alpha(s.c,.02)],[.75,alpha(s.c,.21)],[1,alpha(s.accent,.72)]],true));
      s.arc(b,0,0,r*.79,3.5,1.17,.12*r,s.light,1,true);
      s.arc(b,0,0,r*.96,.07,1.5,1,s.accent,1,true);
      s.key(b,'position',[[t,[x,65]],[0,[x,y]],[.13,[x-8,y-18]],[.38,[x+6,y-72]]]);
      s.zoom(b,[t,.1],[t+.13,1.13],[.06,.96],[.28,1.23]);
      s.fade(b,t,t+.08,.11,.34);
    }
  },
  torrent(s,g){
    for(let j=0;j<5;j++){
      const lane=s.pivot(g),t=-.24+j*.032;
      const a=points(36,u=>[221*u-112,18*Math.sin(TAU*u+j*.47)+j*6-12]);
      s.strip(lane,a,u=>Math.sin(u*Math.PI)*(j===2?25:7),gradient([-105,0],[102,0],[[0,alpha(s.c,0)],[.45,alpha(s.c,.65)],[.85,s.accent],[1,s.light]]),true);
      s.key(lane,'position',[[t,[-90,0]],[0,[0,0]],[.3,[89,0]]]);
      s.zoom(lane,[t,[.1,.06]],[-.03,[.9,1]],[.27,[.44,.12]]);
      s.fade(lane,t,-.035,.05,.26);
    }
  },
  tongue(s,g){
    for(let i=-3;i<=3;i++){
      const q=s.pivot(g,i*10,37,i*.16),h=104-Math.abs(i)*16,t=-.26+.04*Math.abs(i);
      const path=points(22,u=>[Math.sin(i+u*8)*u*16,-u*h]);
      s.strip(q,path,u=>(1-u)*31+3*Math.sin(u*Math.PI),gradient([0,2],[0,-h],[[0,s.light],[.31,s.accent],[.69,s.c],[1,alpha(s.c,.18)]]));
      s.strip(q,path.slice(0,13),u=>13*(1-u),s.accent,true);
      s.key(q,'rotation',[[t,i*.39],[t+.17,i*.11],[t+.25,i*.13-.18],[t+.36,i*.09+.24],[t+.53,-.1]]);
      s.zoom(q,[t,[.3,.05]],[t+.155,[1,1.12]],[t+.24,[.93,.93]],[t+.48,[.2,.03]]);
      s.fade(q,t,t+.07,t+.33,t+.48);
    }
    s.halo(g,0,25,74,s.accent,.46,.65);
    s.spray(g,0,15,-TAU/4,2.24,12,97,'spark',-.14);
    s.fade(g,-.28,-.13,.07,.38);
  },
  fork(s,g){
    const tree=s.pivot(g);
    function split(start:Point,a:number,len:number,depth:number){
      const path=points(9,t=>plus(start,plus(polar(len*t,a),polar(t===0||t===1?0:(s.rand()-.5)*len*.24,a+1.57))));
      s.strip(tree,path,t=>(depth+1)*(1-t*.75)*4,alpha(s.c,.26),true);
      s.strip(tree,path,t=>(depth+1)*(1-t*.85)*1.15,depth?s.light:s.accent,true);
      if(depth)for(const i of [3,6])split(path[i],a+(i===3?-1:1)*(.42+s.rand()*.62),len*.43,depth-1);
    }
    split([0,-81],TAU/4,125,2);
    s.halo(tree,0,38,55,s.c,.5);
    s.zoom(tree,[-.22,[.05,.74]],[-.085,[.53,1]],[-.04,[1,1]],[.04,[.83,1]],[.16,[1.32,1]]);
    s.key(tree,'opacity',[[-.22,0],[-.14,.65],[-.09,0],[-.067,1],[0,1],[.044,.1],[.073,.94],[.15,0]]);
  },
  gale(s,g){
    for(let i=0;i<4;i++){
      const q=s.pivot(g),t=-.25+i*.046;
      const curve=points(54,u=>{
        const a=u*7.6, r=56-42*u;
        return [r*Math.cos(a)-84*(1-u)**4+i*17-14,r*Math.sin(a)+9*i-22];
      });
      s.strip(q,curve,u=>1+8*Math.sin(u*Math.PI)**2,gradient([-80,0],[66,0],[[0,alpha(s.c,0)],[.54,s.c],[1,s.light]]),true);
      s.key(q,'position',[[t,[-66,18]],[0,[0,0]],[t+.51,[57,-9]]]);
      s.key(q,'rotation',[[t,-.4],[0,.02],[.35,.51]]);
      s.fade(q,t,t+.12,t+.21,t+.48);
    }
  },
  dunes(s,g){
    for(let i=0;i<3;i++){
      const q=s.pivot(g,0,i*9),t=-.22+.05*i;
      const hills=points(27,u=>[u*230-115,20*Math.cos(9*u+1.6*i)*(1-u)+16*Math.sin(6*u+2*i)]);
      s.shape(q,[...hills,[86,42],[-83,42]],gradient([0,-26],[0,42],[[0,s.accent],[.4,s.c],[1,alpha(s.dark,.06)]]));
      s.strip(q,hills,u=>3*Math.sin(u*Math.PI),s.light);
      s.zoom(q,[t,[.16,.01]],[t+.17,[1,1.18]],[t+.36,[1.2,.63]],[t+.52,[1.25,.01]]);
      s.fade(q,t,t+.07,t+.31,t+.52);
    }
    s.spray(g,-31,0,-.7,1.3,14,111,'shard',-.22);
  },
  shards(s,g){
    for(let i=0;i<9;i++){
      const x=(i-4)*23,y=s.rand()*45-26,t=-.24+.017*i,q=s.pivot(g,x,y);
      const w=s.rand()*6+5,h=w*2.6;
      s.shape(q,[[0,-h],[w,0],[0,h],[-w,0]],gradient([-w,0],[w,0],[[0,s.dark],[.53,s.c],[1,s.light]]));
      s.shape(q,[[0,-h],[w,0],[-w,0]],alpha(s.light,.65),true);
      s.key(q,'position',[[t,[x-27,-85]],[0,[x,y]],[.25,[x+36,69]]]);
      s.key(q,'rotation',[[t,-.66],[.23,i%2?2.3:-3.8]]);
      s.fade(q,t,t+.07,.1,.24);
    }
  }
};
