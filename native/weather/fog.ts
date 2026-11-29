// Port of pinned pixelfx weather/fog.js. MIT, Copyright (c) 2026 Patch, Hugo Duprez.
import {fp32,P,W,WHITE,TAU,Field,Row,reset,composite,palette,field,sample,smooth,clamp,bayer,mix,sin,rows} from './core';
export {parameters,output,dimensions} from './core';
let time:f64=0,S:f64=0,C:Uint32Array=new Uint32Array(8),front:i32=0,bankIndex:i32=0;
const tops:StaticArray<f64>=[-84,-62,-42],bases:StaticArray<f64>=[-40,-24,-8],bots:StaticArray<f64>=[-20,-2,10],sxs:StaticArray<f64>=[1.6,1.0667,.8],sys:StaticArray<f64>=[2.2,2.5,2.8],alphas:StaticArray<f64>=[.24,.3,.36],warps:StaticArray<f64>=[16,22,28],crestFrom:StaticArray<i32>=[3,2,1];
const br=new Float32Array(W),prev1=new Float32Array(W),prev2=new Float32Array(W),warpRow=new Float32Array(W);
let F:Field=new Field(1,1),G:Field=new Field(1,1),crest:u32=0;
function bankRow(y:f64,R:Row):void{
 const n=bankIndex,top=tops[n],bot=bots[n],base=bases[n],prof=smooth(top,base,y)*(1-smooth(bot-(bot<10?14:4),bot+1,y));
 for(let i=0;i<W;i+=2)warpRow[i]=warpRow[i+1]=fp32(sample(G,i*.35+n*70,y*.5+128*time/12)-.5);
 for(let i=0;i<W;i++){
  const x=i-160+.5,w=f64(warpRow[i]),nn=clamp((sample(F,x*sxs[n]+256*time/12+w*warps[n],(y+br[i])*sys[n]+w*8)-.5)*2.6+.5)-.5,f=prof<=.01?0:(prof*.72+nn*.95)*(.6+.5*prof),above=f64(prev2[i]);prev2[i]=prev1[i];prev1[i]=fp32(f);if(f<=.3)continue;
  const th=bayer(i,y)*.06,band=f>.7+th?2:f>.5+th?1:0,solid=f>.7?2:f>.5?1:0,threshold=solid==2?.7:solid==1?.5:.3;
  if(solid>=crestFrom[n]&&above<threshold){R.c[i]=crest;R.a[i]=fp32(alphas[n]*.95);R.l[i]=C[6];R.k[i]=.07;}
  else{R.c[i]=C[band==0?2:band==1?3:n==2?5:4];R.a[i]=fp32(alphas[n]*(.55+.25*band));if(band==2){R.l[i]=C[5];R.k[i]=fp32(.03+.02*f64(n));}}R.b[i]=1;
 }
}
function bank(n:i32):void{bankIndex=n;F=field(S*7+n);G=field(S*7+11,256,128,[4,8,16]);prev1.fill(0);prev2.fill(0);crest=mix(C[n==2?6:5],WHITE,.12+.08*n);for(let i=0;i<W;i++)br[i]=fp32(2*sin(TAU*time/12+(i-160)*.006+n*1.7));rows(tops[n]-2,bots[n],bankRow);}
function streakRow(y:f64,R:Row):void{const env=smooth(-40,-30,y)*(1-smooth(-4,6,y));for(let i=0;i<W;i++){const x=i-160+.5,s=(sample(F,x*.4+256*time/12,y*6.5+30)-.64)*3*env;if(s<=.05)continue;R.c[i]=s>.35?C[5]:C[4];R.a[i]=fp32(Math.min(.4,s));R.b[i]=1;R.l[i]=C[5];R.k[i]=fp32(s*.05);}}
export function render(t:f64):void{time=t;S=P[1];C=palette(4,8);reset();bank(0);bank(1);bank(2);F=field(S*7+21);rows(-40,6,streakRow);composite();}

