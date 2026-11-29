import type {Effect,Parameters} from '../catalog.ts';
import {Builder,rgba,mix,random,ring,clamp,lerp,type XY,type RGBA} from './builder.ts';
import {drawActor} from './actor.ts';

const WHITE:RGBA=[.97,.99,1,1],TAU=Math.PI*2;
const fract=(v:number)=>v-Math.floor(v);
const polar=(a:number,r:number,sy=1):XY=>[Math.cos(a)*r,Math.sin(a)*r*sy];
function stroke(b:Builder,a:XY,z:XY,width:number,color:RGBA,parent='effect'):string {
  const dx=z[0]-a[0],dy=z[1]-a[1],length=Math.hypot(dx,dy)||1,x=-dy/length*width/2,y=dx/length*width/2;
  return b.path([[a[0]+x,a[1]+y],[z[0]+x,z[1]+y],[z[0]-x,z[1]-y],[a[0]-x,a[1]-y]],color,parent);
}
function star(b:Builder,x:number,y:number,r:number,color:RGBA,parent='effect'):string {
  const g=b.group(x,y,parent);b.path(Array.from({length:8},(_,i)=>polar(-Math.PI/2+i*Math.PI/4,i%2?r*.22:r)),color,g);return g;
}
function arc(b:Builder,r:number,start:number,span:number,width:number,color:RGBA,parent:string):void {
  for(let i=0;i<20;i++)stroke(b,polar(start+span*i/20,r),polar(start+span*(i+1)/20,r),width,color,parent);
}

/** Batch two uses only public, resource-free HYA shapes and sampled tracks. */
export function buildNextRecipe(effect:Effect,p:Parameters,b:Builder):boolean {
  const C=rgba(p.color as string),R=random(p.seed as number),D=b.duration,n=(key:string)=>p[key] as number;
  const phase=(t:number,offset=0,cycles=1)=>fract(t/D*cycles+offset);
  if(effect.id==='explosions/firework-burst'){
    const radius=n('radius'),flash=b.glow(160,89,radius*.95,C,.65);b.show(flash,.02,.65,.06);
    const wave=ring(b,160,89,radius*.6,[C[0],C[1],C[2],.4],1,1.2);b.track(wave,'scale',[[0,[.08,.08]],[.08,[.2,.2]],[.6,[1.6,1.6]]]);b.show(wave,.02,.5,.06);
    for(let i=0;i<n('sparks');i++){
      const a=i/n('sparks')*TAU+(R()-.5)*.07,speed=radius*(.75+R()*.7),life=.7+R()*.75,color=mix(C,WHITE,R()*.65),start=.04+R()*.035;
      const head=b.spark(160,89,Math.cos(a)*speed,Math.sin(a)*speed,life,start,color,2+R()*1.5,33),length=8+R()*10;
      const streak=b.path([[0,-.7],[-length,-.25],[-length,.25],[0,.7]],color,head);b.animate(streak,'rotation',t=>Math.atan2(Math.sin(a)*speed+33*clamp(t-start,0,life),Math.cos(a)*speed),24,true);
      const tail=b.rect(0,0,1.2,1.2,mix(C,WHITE,.2));b.animate(tail,'position',t=>{const u=clamp(t-start-.09,0,life);return [160+Math.cos(a)*speed*u,89+Math.sin(a)*speed*u+16.5*u*u];},30,true);b.show(tail,start+.09,start+life+.12,.07);
    }
    const core=star(b,160,89,15,WHITE);b.show(core,.01,.22,.025);
  } else if(effect.id==='water/fountain'){
    const H=n('height'),glow=b.glow(160,144,60,C,.2);b.nodes.at(-1)!.transform!.scale=[1,.2];b.animate(glow,'opacity',t=>.65+.3*Math.sin(t/D*TAU));
    for(let j=0;j<3;j++){const g=ring(b,160,147,23+j*13,[...C.slice(0,3),.42-j*.09] as RGBA,.16,1);b.animate(g,'scale',t=>{const u=phase(t,j/3,3);return [.6+u*.8,.6+u*.8];},30,true);b.animate(g,'opacity',t=>Math.sin(phase(t,j/3,3)*Math.PI),30,true);}
    for(let i=0;i<n('droplets');i++){
      const offset=R(),spread=(R()-.5)*80,height=H*(.55+R()*.45),size=1.5+R()*1.5,id=b.ellipse(0,0,size,size*1.8,mix(C,WHITE,R()*.7));
      b.animate(id,'position',t=>{const u=phase(t,offset,3);return [160+spread*u,143-4*height*u*(1-u)];},30,true);b.animate(id,'opacity',t=>Math.sin(phase(t,offset,3)*Math.PI)**.45,30,true);
    }
    const jet=b.path([[-3,0],[-2,-H*.58],[0,-H],[2,-H*.58],[3,0]],mix(C,WHITE,.35));b.nodes.at(-1)!.transform={position:[160,143]};b.animate(jet,'scale',t=>[1+.15*Math.sin(t/D*TAU*4),1+.06*Math.sin(t/D*TAU*3)],30,true);
  } else if(effect.id==='lightning/lightning-strike'){
    const H=n('height'),points:XY[]=Array.from({length:12},(_,i)=>[160+(i===11?0:(R()-.5)*27),142-H+i/11*H]);
    const glow=b.glow(160,130,52,C,.65);b.show(glow,.03,.62,.035);
    const g=b.group();for(let i=0;i<points.length-1;i++){stroke(b,points[i],points[i+1],6,C,g);stroke(b,points[i],points[i+1],2,WHITE,g);}
    for(let i=0;i<n('branches');i++){const j=2+i%8,a=points[j],sign=i%2?1:-1,z:XY=[a[0]+sign*(15+R()*25),a[1]+14+R()*20],mid:XY=[a[0]+sign*9,a[1]+9];stroke(b,a,mid,2,C,g);stroke(b,mid,z,1.3,mix(C,WHITE,.6),g);}
    b.track(g,'opacity',[[0,0],[.04,0],[.05,1],[.12,.2],[.16,1],[.29,.4],[.33,1],[.48,0],[D,0]],'step');
    const wave=ring(b,160,144,25,C,.2);b.track(wave,'scale',[[0,[.1,.1]],[.1,[.1,.1]],[.6,[2,2]]]);b.show(wave,.1,.65,.05);
    for(let i=0;i<26;i++)b.spark(160,141,(R()-.5)*140,-R()*75,.3+R()*.4,.1,mix(C,WHITE,R()),1.5,140);
  } else if(effect.id==='scifi/force-field'){
    const radius=n('radius'),size=radius/4.6,center=b.group(160,95),cells:[number,number][]=[];
    b.glow(160,95,radius*1.5,C,.17);const boundary=ring(b,160,95,radius*1.16,C,1.02,1);b.animate(boundary,'opacity',t=>.5+.25*Math.cos(t/D*TAU));
    for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++)if(Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))<=3)cells.push([q,r]);cells.sort((a,z)=>(a[0]**2+a[1]**2+a[0]*a[1])-(z[0]**2+z[1]**2+z[0]*z[1]));
    for(const [i,[q,r]]of cells.slice(0,n('panels')).entries()){
      const g=b.group(Math.sqrt(3)*size*(q+r/2),size*1.5*r,center),a=R()*TAU;
      for(let j=0;j<6;j++)stroke(b,polar(j/6*TAU+Math.PI/6,size*.9),polar((j+1)/6*TAU+Math.PI/6,size*.9),1,mix(C,WHITE,(i%3)*.18),g);
      b.animate(g,'opacity',t=>.18+.7*(.5+.5*Math.sin(t/D*TAU+a)),24,true);
    }
    for(let i=0;i<12;i++){const a=i/12*TAU,s=star(b,160+Math.cos(a)*radius*1.16,95+Math.sin(a)*radius*1.16,2.5,WHITE);b.animate(s,'opacity',t=>clamp(Math.sin(t/D*TAU*2-a)*3),24,true);}
  } else if(effect.id==='impacts/parry'){
    const radius=n('radius'),flash=b.glow(160,101,radius*1.7,C,.65);b.show(flash,.01,.45,.035);
    for(let j=0;j<2;j++){const wave=ring(b,160,101,radius,C,1,1.7-j*.5);b.track(wave,'scale',[[0,[.05,.05]],[.06,[.2,.2]],[.4+j*.1,[1.5+j*.3,1.5+j*.3]]]);b.show(wave,.02+j*.06,.55+j*.08,.045);}
    const g=b.group(160,101);for(let j=0;j<4;j++){const a=j*Math.PI/2+.3;b.path([polar(a,radius*1.3),polar(a+.19,5),polar(a+Math.PI,9),polar(a-.19,5)],j%2?C:WHITE,g);}b.show(g,.01,.3,.025);b.track(g,'rotation',[[0,-.2],[.3,.2]]);
    for(let i=0;i<n('sparks');i++){const a=R()*TAU,v=radius*(1.2+R()*2);b.spark(160,101,Math.cos(a)*v,Math.sin(a)*v,.25+R()*.4,.03,mix(C,WHITE,R()),1+R(),45);}
  } else if(effect.id==='projectiles/laser-bolt'){
    const distance=n('distance'),width=n('width'),from=160-distance/2,to=160+distance/2,ball=b.group(from,99);
    b.glow(0,0,width*6,C,.6,ball);b.path([[14,0],[-8,-width],[-31,-width*.4],[-43,0],[-31,width*.4],[-8,width]],C,ball);b.rect(-15,-width*.24,26,width*.48,WHITE,ball);
    b.track(ball,'position',[[0,[from,99]],[.12,[from,99]],[1,[to,99]],[D,[to,99]]]);b.show(ball,.06,1.04,.025);
    for(let i=0;i<n('sparks');i++){const start=.12+R()*.75,x=lerp(from,to,(start-.12)/.88);b.spark(x,99+(R()-.5)*width*2,-25-R()*45,(R()-.5)*18,.2+R()*.22,start,mix(C,WHITE,R()),1.4,0);}
    for(let i=0;i<16;i++){const a=R()*TAU;b.spark(to,99,Math.cos(a)*(25+R()*45),Math.sin(a)*(25+R()*45),.25+R()*.28,1,mix(C,WHITE,R()),1.5,15);}
    const hit=b.glow(to,99,28,C,.6);b.show(hit,.98,1.4,.06);
  } else if(effect.id==='spawn/respawn-beam'){
    const H=n('height'),floor=ring(b,160,147,42,C,.22);b.track(floor,'scale',[[0,[.1,.1]],[.4,[1,1]],[1.9,[1,1]],[2.7,[1.3,1.3]]]);b.show(floor,.02,2.6,.25);
    const aura=b.glow(160,134,60,C,.3);b.show(aura,.2,2.5,.4);
    if(p.actor){const actor=drawActor(b,160,145);b.track(actor,'opacity',[[0,0],[.5,0],[1.5,1],[D,1]]);b.track(actor,'position',[[0,[147,81]],[.5,[147,81]],[1.5,[147,101]],[D,[147,101]]]);}
    for(let i=0;i<n('rays');i++){
      const x=141+R()*38,w=1+R()*3,g=b.group(x,145);b.rect(-w/2,-H,w,H,[...C.slice(0,3),.25+R()*.4] as RGBA,g);b.track(g,'scale',[[0,[.1,.05]],[.15+i*.015,[.1,.1]],[.7,[1,1]],[1.5,[1,1]],[2.3,[.1,1]]]);b.show(g,.1+i*.015,2.4,.16);
    }
    for(let i=0;i<32;i++){const x=135+R()*50,start=.2+R()*.8,id=b.rect(x,145-H,2,3,mix(C,WHITE,R()));b.track(id,'position',[[0,[x,145-H]],[start,[x,145-H]],[start+1.1,[x,145]],[D,[x,145]]]);b.show(id,start,start+1.3,.08);}
  } else if(effect.id==='arcane/rune-circle'){
    const radius=n('radius'),aura=b.glow(160,100,radius*1.45,C,.25);b.animate(aura,'opacity',t=>.6+.3*Math.cos(t/D*TAU));
    for(let j=0;j<2;j++){const g=ring(b,160,100,radius*(1-j*.27),C,1,1.2);b.animate(g,'opacity',t=>.55+.25*Math.sin(t/D*TAU+j));}
    const orbit=b.group(160,100);for(let i=0;i<n('runes');i++){
      const a=i/n('runes')*TAU,g=b.group(...polar(a,radius*.87),orbit),tilt=R()*.3;b.nodes.at(-1)!.transform!.rotation=a+Math.PI/2;
      stroke(b,[-3,-4],[0,4],1.2,C,g);stroke(b,[0,4],[3,-4],1.2,WHITE,g);stroke(b,[-2,-1],[3+tilt,1],1,C,g);
    }b.animate(orbit,'rotation',t=>phase(t)*TAU,30,true);
    const core=b.group(160,100);for(let i=0;i<6;i++)stroke(b,polar(i/6*TAU,radius*.5),polar((i+2)/6*TAU,radius*.5),1.2,mix(C,WHITE,.3),core);b.animate(core,'rotation',t=>-phase(t)*TAU,30,true);
    for(let i=0;i<18;i++){const a=R()*TAU,r=radius*(.4+R()*.8),s=star(b,160+Math.cos(a)*r,100+Math.sin(a)*r,2,WHITE);b.animate(s,'opacity',t=>clamp(Math.sin(t/D*TAU*2+a)*2),24,true);}
  } else if(effect.id==='holy/heal'){
    if(p.actor)drawActor(b,160,145);
    const glow=b.glow(160,129,58,C,.35);b.show(glow,.02,2.4,.4);const floor=ring(b,160,145,37,C,.2);b.show(floor,.04,2.35,.3);b.track(floor,'scale',[[0,[.3,.3]],[.7,[1,1]],[2.4,[1.3,1.3]]]);
    for(let i=0;i<7;i++){const start=.1+i*.17,x=137+R()*46,g=b.group(x,140),s=3+R()*2;b.rect(-s,-1,s*2,2,WHITE,g);b.rect(-1,-s,2,s*2,C,g);b.track(g,'position',[[0,[x,140]],[start,[x,140]],[start+1.1,[x,140-n('rise')]]]);b.show(g,start,start+1.2,.14);}
    for(let i=0;i<n('motes');i++){const start=R()*.9,x=130+R()*60,y=145,id=b.rect(x,y,1.5,2,mix(C,WHITE,R()));b.track(id,'position',[[0,[x,y]],[start,[x,y]],[start+1.3,[x+(R()-.5)*15,y-n('rise')*(.6+R()*.5)]]]);b.show(id,start,start+1.4,.2);}
  } else if(effect.id==='shadow/black-hole'){
    const radius=n('radius');b.glow(160,100,radius*2,C,.3);
    const g=b.group(160,100);for(let j=0;j<3;j++)arc(b,radius*(1.1+j*.14),j*2.1,Math.PI*.9,1.2,mix(C,WHITE,j*.2),g);b.animate(g,'rotation',t=>-phase(t)*TAU,30,true);
    b.ellipse(160-radius*.78,100-radius*.78,radius*1.56,radius*1.56,rgba('#0a0812'));
    for(let i=0;i<n('fragments');i++){const offset=R(),a=R()*TAU,id=b.rect(0,0,1+R()*2,2,mix(C,WHITE,R()*.4));b.animate(id,'position',t=>{const u=phase(t,offset),r=radius*(2.1-u*1.4),angle=a+u*TAU;return [160+Math.cos(angle)*r,100+Math.sin(angle)*r*.72];},30,true);b.animate(id,'opacity',t=>Math.sin(phase(t,offset)*Math.PI),30,true);}
  } else if(effect.id==='status/poisoned'){
    const radius=n('radius');if(p.actor)drawActor(b,160,145);
    const haze=b.glow(160,137,radius*2,C,.3);b.nodes.at(-1)!.transform!.scale=[1,.4];b.animate(haze,'opacity',t=>.5+.3*Math.sin(t/D*TAU));
    for(let i=0;i<n('bubbles');i++){
      const offset=R(),x=160+(R()-.5)*radius*2,size=2+R()*4,id=b.ellipse(0,0,size,size,[...C.slice(0,3),.45] as RGBA),shine=b.rect(0,0,1,1,WHITE);
      const point=(t:number):XY=>{const u=phase(t,offset,2);return [x+Math.sin(u*5+i)*4,145-u*67];};b.animate(id,'position',point,30,true);b.animate(shine,'position',t=>{const [x,y]=point(t);return [x+size*.25,y+size*.2];},30,true);for(const node of [id,shine])b.animate(node,'opacity',t=>Math.sin(phase(t,offset,2)*Math.PI),30,true);
    }
    const mark=b.group(160,85);b.path([[0,-7],[-7,5],[7,5]],mix(C,WHITE,.2),mark);b.rect(-1,-3,2,4,rgba('#24351c'),mark);b.rect(-1,3,2,1,rgba('#24351c'),mark);b.animate(mark,'position',t=>[160,85+Math.sin(t/D*TAU)*3]);
  } else if(effect.id==='nature/leaf-storm'){
    const radius=n('radius');for(let i=0;i<n('leaves');i++){
      const offset=R(),a=R()*TAU,r=radius*(.35+R()*.65),size=3+R()*4,g=b.group();b.path([[-size,0],[0,-size*.5],[size,0],[0,size*.7]],mix(C,rgba('#d4d98a'),R()*.6),g);stroke(b,[-size*.8,0],[size*.8,0],.65,rgba('#3f734b'),g);
      b.animate(g,'position',t=>{const u=phase(t,offset);return [160+Math.cos(a+u*TAU)*r,103+Math.sin(a+u*TAU)*r*.48+Math.sin(u*TAU)*8];},30,true);b.animate(g,'rotation',t=>Math.sin(t/D*TAU+a)*1.7,30,true);b.animate(g,'scale',t=>[1,.35+.65*Math.abs(Math.cos(t/D*TAU*2+a))],30,true);
    }
    for(let i=0;i<16;i++){const a=R()*TAU,r=radius*R(),id=b.rect(160+Math.cos(a)*r,103+Math.sin(a)*r*.6,1,1,mix(C,WHITE,.6));b.animate(id,'opacity',t=>.2+.7*(.5+.5*Math.sin(t/D*TAU*2+a)),24,true);}
  } else if(effect.id==='pickups/coin-spin'){
    const radius=n('radius'),g=b.group(160,108),gold=mix(C,rgba('#b26a27'),.5);b.glow(160,111,radius*2.6,C,.23);b.ellipse(160-radius,145,radius*2,3,rgba('#22202b'));
    b.ellipse(-radius,-radius,radius*2,radius*2,gold,g);b.ellipse(-radius+2,-radius+1,radius*2-4,radius*2-2,C,g);b.ellipse(-radius+4,-radius+4,radius*2-8,radius*2-8,gold,g);b.ellipse(-radius+5,-radius+5,radius*2-10,radius*2-10,mix(C,WHITE,.1),g);
    for(let i=0;i<8;i++){const a=i/8*TAU;const [x,y]=polar(a,radius-2);b.rect(x-1,y-1,2,2,mix(C,WHITE,.5),g);}b.rect(-radius*.15,-radius*.45,radius*.3,radius*.9,rgba('#a16a2e'),g);b.rect(-radius*.3,-radius*.25,radius*.6,2,mix(C,WHITE,.5),g);
    b.animate(g,'position',t=>[160,108+Math.sin(t/D*TAU)*4],30,true);b.animate(g,'scale',t=>[.14+.86*Math.abs(Math.cos(t/D*TAU)),1],30,true);
    for(let i=0;i<n('glints');i++){const a=R()*TAU,r=radius*(1.4+R()*1.2),s=star(b,160+Math.cos(a)*r,108+Math.sin(a)*r,1.5+R(),WHITE);b.animate(s,'opacity',t=>clamp(Math.sin(t/D*TAU*2+a)*2),30,true);}
  } else if(effect.id==='critters/butterfly'){
    const span=n('span'),body=b.group(160,104);
    for(const sign of [-1,1]){
      const wing=b.group(0,0,body);b.path([[0,0],[sign*span*.2,-span*.8],[sign*span*.85,-span*.9],[sign*span,-span*.45],[sign*span*.8,0],[sign*span*.65,span*.6],[sign*span*.28,span*.65]],mix(C,rgba('#6b468f'),.55),wing);
      for(let j=0;j<5;j++){const x=span*(.25+j*.12),y=-span*(.35+Math.sin(j)*.1);b.ellipse(sign*x-2,y,4,7,mix(C,WHITE,.2+j*.12),wing);}
      b.path([[sign*3,2],[sign*span*.65,span*.16],[sign*span*.42,span*.52]],mix(C,WHITE,.3),wing);b.animate(wing,'scale',t=>[.18+.82*Math.abs(Math.cos(t/D*TAU*3)),1],30,true);stroke(b,[sign, -8],[sign*6,-15],1,C,body);
    }
    b.ellipse(-2,-8,4,18,rgba('#403345'),body);b.ellipse(-2.5,-11,5,5,WHITE,body);b.animate(body,'position',t=>[160+Math.sin(t/D*TAU)*18,104+Math.cos(t/D*TAU*2)*6],30,true);b.animate(body,'rotation',t=>Math.sin(t/D*TAU)*.14,30,true);
    for(let i=0;i<n('motes');i++){const offset=R(),a=R()*TAU,r=span*(.6+R()),id=b.rect(0,0,1.2,1.2,mix(C,WHITE,R()));b.animate(id,'position',t=>[160+Math.sin(t/D*TAU+a)*r,108+Math.cos(t/D*TAU+a)*r*.6],30,true);b.animate(id,'opacity',t=>Math.sin(phase(t,offset)*Math.PI),30,true);}
  } else return false;
  return true;
}
