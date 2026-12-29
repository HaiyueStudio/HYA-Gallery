import {compose} from '../vfx/compose.ts';
import {scores} from '../vfx/catalog.ts';
import type {Effect,Parameters} from '../catalog.ts';
import {Builder,rgba,mix,random,ring,clamp,lerp,type XY,type RGBA} from './builder.ts';
import {drawActor,DEFAULT_ACTOR,type ActorImage} from './actor.ts';
import {buildNextRecipe} from './next-recipes.ts';
const WHITE:RGBA=[.95,.98,1,1];
const fract=(n:number)=>n-Math.floor(n);
const pulse=(t:number,a:number,b:number)=>clamp((t-a)/.08)*clamp((b-t)/.22);
export function buildRecipe(effect:Effect,p:Parameters,actor?:ActorImage):Pick<Builder,'finish'> {
  if(scores.has(effect.id))return compose(effect,p);
  if(effect.sourceMatched)throw new Error(effect.name+' 尚未完成原生迁移');
  const b=new Builder(effect.name,effect.duration,effect.loop),C=rgba(p.color as string),R=random(p.seed as number),D=b.duration;
  const n=(key:string)=>p[key] as number;
  if(effect.id==='ui/damage-number'){
    const text=(p.text as string).toUpperCase(),size=Math.min(n('size'),280/Math.max(1,text.length*6)),width=text.length*6*size-size;
    const glow=b.glow(160,100,57,C,.3);b.show(glow,.01,.7,.04);
    for(let i=0;i<n('sparks');i++){const a=R()*Math.PI*2,s=25+R()*100;b.spark(160,109,Math.cos(a)*s,Math.sin(a)*s-30,.25+R()*.4,.02,mix(C,WHITE,R()),2,120);}
    const group=b.group(160-width/2,104);
    for(let j=0;j<text.length;j++){
      const rows=GLYPHS[text[j]]??GLYPHS['?'];
      for(let y=0;y<7;y++)for(let x=0;x<5;x++)if(rows[y][x]==='1'){
        b.rect(j*size*6+x*size+1.5,y*size+2.5,size+.5,size+.5,rgba('#431b35'),group);
        b.rect(j*size*6+x*size,y*size,size,size,y<2?WHITE:mix(C,WHITE,(6-y)/11),group);
      }
    }
    b.track(group,'position',[[0,[160-width/2,116]],[.08,[160-width/2,80]],[.28,[160-width/2,65]],[.6,[160-width/2,76]],[.72,[160-width/2,73]],[1.4,[160-width/2,49]]]);
    b.track(group,'scale',[[0,[1.25,1.25]],[.1,[.95,.95]],[.28,[1,1]],[.6,[1.08,.9]],[.75,[1,1]]]);b.show(group,0,D,.05);
  } else if(effect.id==='transitions/burn-away'){
    const cell=12;
    for(let y=0;y<180;y+=cell)for(let x=0;x<320;x+=cell){
      const edge=Math.max(Math.abs((x+6-160)/160),Math.abs((y+6-90)/90)),noise=(R()-.5)*n('roughness')/70;
      const close=clamp((1-edge)*.95+noise,.01,1.12),open=1.65+clamp(1-edge+noise,0,1)*1.03;
      const hot=b.rect(x-1,y-1,Math.min(cell,320-x)+2,Math.min(cell,180-y)+2,mix(C,WHITE,.25));
      b.track(hot,'opacity',[[0,0],[close,0],[close+.035,1],[close+.18,0],[open-.08,0],[open,1],[open+.2,0],[D,0]]);
      const cover=b.rect(x,y,Math.min(cell,320-x),Math.min(cell,180-y),rgba('#100e17'));b.track(cover,'opacity',[[0,0],[close+.055,0],[close+.09,1],[open,1],[open+.08,0],[D,0]]);
    }
    for(let i=0;i<n('embers');i++){const x=R()*320,y=R()*180,start=R()*2.3;b.spark(x,y,R()*50-25,-30-R()*50,.3+R()*.4,start,mix(C,WHITE,R()*.7),1+R()*2,-12);}
  } else if(effect.id==='moves/fireball-throw'){
    const hitX=64+n('distance'),hit=1.48,hold=.16;
    const ground=b.ellipse(hitX-22,145,44,4,rgba('#231d29',.7));b.show(ground,0,D,.01);
    if(p.actor){
      const caster=drawActor(b,51,145);b.track(caster,'position',[[0,[38,101]],[.4,[35,102]],[.87,[40,103]],[1,[44,102]],[1.5,[39,101]],[D,[38,101]]]);
      const target=drawActor(b,hitX,145);b.track(target,'rotation',[[0,0],[hit,0],[hit+hold,0],[hit+hold+.09,.2],[2.3,-.06],[2.8,0]]);
      const hand=b.rect(62,119,18,5,rgba('#a9bacb'));b.track(hand,'rotation',[[0,-.3],[.7,-.5],[.94,.05],[1.3,.1],[2.5,-.3]]);
    }
    const charge=b.glow(76,112,29,C,.42);b.show(charge,.1,.98,.6);
    const chargeRing=ring(b,76,112,19,C);b.show(chargeRing,.1,.95,.3);b.track(chargeRing,'scale',[[0,[1.2,1.2]],[.8,[.3,.3]],[.96,[.1,.1]]]);
    for(let i=0;i<14;i++){const a=R()*Math.PI*2,x=76+Math.cos(a)*40,y=112+Math.sin(a)*40,id=b.rect(x,y,2,2,mix(C,WHITE,.5));b.track(id,'position',[[0,[x,y]],[.75,[76,112]],[1,[76,112]]]);b.show(id,.04+R()*.15,.9,.04);}
    const ball=b.group(76,112);b.glow(0,0,n('radius')*3,C,.5,ball);
    for(let i=0;i<4;i++)b.ellipse(-n('radius')*(1-i*.21),-n('radius')*(1-i*.21),n('radius')*(2-i*.42),n('radius')*(2-i*.42),mix(C,WHITE,i/3),ball);
    b.track(ball,'position',[[0,[76,112]],[.91,[76,112]],[hit,[hitX,118]],[hit+hold,[hitX,118]]]);b.show(ball,.83,hit+hold,.08);
    for(let i=0;i<18;i++){const t=.94+i*.026,x=lerp(76,hitX,(t-.91)/(hit-.91));b.spark(x,112+(R()-.5)*10,-25-R()*45,(R()-.5)*30,.18+R()*.25,t,mix(C,WHITE,.25),2,0);}
    const blast=b.glow(hitX,118,67,C,.8);b.track(blast,'opacity',[[0,0],[hit-.0001,0],[hit,1],[hit+hold,1],[2.6,0]]);
    const wave=ring(b,hitX,119,38,mix(C,WHITE,.4),.85,3);b.track(wave,'scale',[[0,[.01,.01]],[hit,[.01,.01]],[hit+hold,[.01,.01]],[2.1,[1.6,1.6]]]);b.show(wave,hit,2.25,.03);
    for(let i=0;i<n('sparks');i++){const a=R()*Math.PI*2,v=25+R()*95;b.spark(hitX,118,Math.cos(a)*v,Math.sin(a)*v-35,.35+R()*1.2,hit+hold,mix(C,WHITE,R()),1+R()*3,120);}
    for(let i=0;i<8;i++){const start=hit+hold+R()*.14,x=hitX+(R()-.5)*25,id=b.ellipse(x,115,13+R()*12,12,rgba('#736675',.16));b.show(id,start,3.5,.2);b.track(id,'position',[[0,[x,115]],[start,[x,115]],[3.5,[x+(R()-.5)*60,68-R()*30]]]);b.track(id,'scale',[[0,[.5,.5]],[start,[.5,.5]],[3.5,[2,2]]]);}
    b.track('effect','position',[[0,[0,0]],[hit,[0,0]],[hit+hold,[0,0]],[1.69,[2,-1]],[1.73,[-2,1]],[1.77,[1,-1]],[1.82,[-1,0]],[1.9,[0,0]]]);
    b.freeze(hit,hold);
  } else if(!buildNextRecipe(effect,p,b))throw new Error(`尚未实现动效配方：${effect.id}`);
  return b;
}
// Original 5 × 7 bitmap alphabet. No external font is required by exported HYA.
const FONT:Record<string,string>={
  '0':'01110/10001/10011/10101/11001/10001/01110','1':'00100/01100/00100/00100/00100/00100/01110','2':'01110/10001/00001/00010/00100/01000/11111','3':'11110/00001/00001/01110/00001/00001/11110','4':'00010/00110/01010/10010/11111/00010/00010','5':'11111/10000/10000/11110/00001/00001/11110','6':'01110/10000/10000/11110/10001/10001/01110','7':'11111/00001/00010/00100/01000/01000/01000','8':'01110/10001/10001/01110/10001/10001/01110','9':'01110/10001/10001/01111/00001/00001/01110',
  A:'01110/10001/10001/11111/10001/10001/10001',B:'11110/10001/10001/11110/10001/10001/11110',C:'01111/10000/10000/10000/10000/10000/01111',D:'11110/10001/10001/10001/10001/10001/11110',E:'11111/10000/10000/11110/10000/10000/11111',F:'11111/10000/10000/11110/10000/10000/10000',G:'01111/10000/10000/10111/10001/10001/01111',H:'10001/10001/10001/11111/10001/10001/10001',I:'01110/00100/00100/00100/00100/00100/01110',J:'00111/00010/00010/00010/10010/10010/01100',K:'10001/10010/10100/11000/10100/10010/10001',L:'10000/10000/10000/10000/10000/10000/11111',M:'10001/11011/10101/10101/10001/10001/10001',N:'10001/11001/10101/10011/10001/10001/10001',O:'01110/10001/10001/10001/10001/10001/01110',P:'11110/10001/10001/11110/10000/10000/10000',Q:'01110/10001/10001/10001/10101/10010/01101',R:'11110/10001/10001/11110/10100/10010/10001',S:'01111/10000/10000/01110/00001/00001/11110',T:'11111/00100/00100/00100/00100/00100/00100',U:'10001/10001/10001/10001/10001/10001/01110',V:'10001/10001/10001/10001/10001/01010/00100',W:'10001/10001/10001/10101/10101/10101/01010',X:'10001/10001/01010/00100/01010/10001/10001',Y:'10001/10001/01010/00100/00100/00100/00100',Z:'11111/00001/00010/00100/01000/10000/11111',
  '-':'00000/00000/00000/11111/00000/00000/00000','+':'00000/00100/00100/11111/00100/00100/00000','!':'00100/00100/00100/00100/00100/00000/00100','?':'01110/10001/00001/00010/00100/00000/00100','.':'00000/00000/00000/00000/00000/00110/00110',' ':'00000/00000/00000/00000/00000/00000/00000',
};
export const GLYPHS=Object.fromEntries(Object.entries(FONT).map(([k,v])=>[k,v.split('/')])) as Record<string,string[]>;
