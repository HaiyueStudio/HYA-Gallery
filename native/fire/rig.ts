// Native IK and depth-shaded rigid character from pinned pixelfx rig.js, MIT/Patch.
import {rawColor,sin,cos,hypot,atan2,clamp,round} from './core';
import {POSE_KEYS,POSE_VALUES} from './rig-pose-inputs';
@external('math','hypot') declare function hypot3(x:f64,y:f64,z:f64):f64;
type V=Array<f64>;
const DEG:f64=Math.PI/180;
function add(a:V,b:V):V{return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
function sub(a:V,b:V):V{return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function mul(a:V,s:f64):V{return [a[0]*s,a[1]*s,a[2]*s];}
function dot(a:V,b:V):f64{return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function cross(a:V,b:V):V{return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function len(a:V):f64{return hypot3(a[0],a[1],a[2]);}
function unit(a:V):V{return mul(a,1/(len(a)||1e-6));}
function rotY(t:f64):V{const c=cos(t),s=sin(t);return [c,0,s,0,1,0,-s,0,c];}
function rotZ(t:f64):V{const c=cos(t),s=sin(t);return [c,-s,0,s,c,0,0,0,1];}
function mm(A:V,B:V):V{const o=new Array<f64>(9);for(let r=0;r<3;r++)for(let c=0;c<3;c++)o[r*3+c]=A[r*3]*B[c]+A[r*3+1]*B[3+c]+A[r*3+2]*B[6+c];return o;}
function mv(M:V,v:V):V{return [M[0]*v[0]+M[1]*v[1]+M[2]*v[2],M[3]*v[0]+M[4]*v[1]+M[5]*v[2],M[6]*v[0]+M[7]*v[1]+M[8]*v[2]];}
export class Pose{
 v:V=[5,-15,0,3,-4,-2,-4,-3,-15,0,NaN,0,0,0];mask:u32=0;
 copy():Pose{const q=new Pose();q.v=this.v.slice();q.mask=this.mask;return q;}
 key():string{const names:StaticArray<string>=['bx','by','crouch','fbx','fby','ffx','ffy','fx','fy','lean','turn','x','y','yaw'];let s=this.v[12]<-.5?'air,':'';for(let i=0;i<14;i++){if(!(this.mask&(1<<i))||i==11||i==12)continue;s+=names[i]+i32(round(this.v[i]*(i==10||i==13?20:1))).toString()+',';}return s;}
}
export const STAND_MASK:u32=(1<<0)|(1<<1)|(1<<2)|(1<<3)|(1<<4)|(1<<5)|(1<<6)|(1<<7)|(1<<8)|(1<<9)|(1<<13);
class IK{constructor(public joint:V,public end:V,public v:V){}}
function ik(a:V,target:V,L1:f64,L2:f64,pole:V):IK{let to=sub(target,a),d=len(to);const reach=L1+L2-.02;if(d>reach){to=mul(to,reach/d);d=reach;}const u=unit(to),along=(L1*L1-L2*L2+d*d)/(2*d),h=Math.sqrt(Math.max(0,L1*L1-along*along));let v=sub(pole,mul(u,dot(pole,u)));v=len(v)<1e-4?unit(cross(u,[0,0,1])):unit(v);return new IK(add(a,add(mul(u,along),mul(v,h))),add(a,to),v);}
class Frame{constructor(public t:V,public R:V){}}
function frame(a:V,b:V,pole:V):Frame{const x=unit(sub(b,a));let y=sub(pole,mul(x,dot(pole,x)));y=len(y)<1e-4?unit(cross(x,[0,0,1])):unit(y);const z=cross(x,y);return new Frame(a,[x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]]);}
function hipAt(pelvis:V,Rp:V,s:f64):V{return add(pelvis,mv(Rp,[0,-1.1,s*2.8]));}
function shoulder(chest:V,Rc:V,s:f64,T:V):V{const base=add(chest,mv(Rc,[0,2.5,s*5.9])),to=sub(T,base),d=len(to);return add(base,mul(unit(to),Math.min(1.8,Math.max(0,d-11)*.35)));}
function pole(s:f64,T:V,sh:V):V{const up=clamp((T[1]-sh[1]+2)/10);return [-.55+up*1.1,-1+up*.9,s*(.45+up*.5)];}
class Body{B:Array<Frame>=[];armN:IK=new IK([],[],[]);armF:IK=new IK([],[],[]);legN:IK=new IK([],[],[]);legF:IK=new IK([],[],[]);sN:V=[];sF:V=[];hipN:V=[];hipF:V=[];}
function solve(q:Pose):Body{const v=q.v,lean=v[9],fx=v[7],fy=v[8],bx=v[0],by=v[1],ffx=v[5],ffy=v[6],fbx=v[3],fby=v[4],fwd=(fx+3)/24,farFwd=(bx-5)/22;let turn=36*DEG+(fwd>=0?-44*DEG*Math.min(1,fwd):28*DEG*Math.min(1,-fwd*1.8));turn+=(farFwd>0?34*DEG*Math.min(1,farFwd):0);if(!isNaN(v[10]))turn=v[10];const hipTurn=36*DEG+(turn-36*DEG)*.45,tilt=atan2(lean,13),Rp=mm(rotZ(-tilt*.25),rotY(-hipTurn)),Rc=mm(rotZ(-tilt),rotY(-turn)),ankleN:V=[ffx,-ffy-1.8,2.4],ankleF:V=[fbx,-fby-1.8,-2.4];let pelvis:V=[lean*.2,19.7-v[2],0];const maxLeg=(8.6+8.3)*.995;for(let i=0;i<2;i++){const a=i?ankleF:ankleN,h=hipAt(pelvis,Rp,i?-1:1),dx=h[0]-a[0],dz=h[2]-a[2],flat=dx*dx+dz*dz;if(flat<maxLeg*maxLeg){const top=a[1]+Math.sqrt(maxLeg*maxLeg-flat);if(h[1]>top)pelvis=[pelvis[0],pelvis[1]-(h[1]-top),pelvis[2]];}}
 const waist=add(pelvis,[sin(tilt*.45)*2.8,cos(tilt*.45)*2.8,0]),chest=add(waist,[sin(tilt)*4.6,cos(tilt)*4.6,0]),neck=add(chest,mv(Rc,[0,4,0])),headTurn=36*DEG*.9+(turn-36*DEG)*.35,Rh=mm(rotZ(-tilt*.35),rotY(-headTurn)),head=add(neck,mv(Rh,[.15,3.1,0])),nearT:V=[fx,-fy,4.5],farT:V=[bx,-by,-4.5],sN=shoulder(chest,Rc,1,nearT),sF=shoulder(chest,Rc,-1,farT),armN=ik(sN,nearT,7.6,7.4,pole(1,nearT,sN)),armF=ik(sF,farT,7.6,7.4,pole(-1,farT,sF)),hipN=hipAt(pelvis,Rp,1),hipF=hipAt(pelvis,Rp,-1),legN=ik(hipN,ankleN,8.6,8.3,mv(Rp,[1,0,.35])),legF=ik(hipF,ankleF,8.6,8.3,mv(Rp,[1,0,-.35]));
 const B:Array<Frame>=[new Frame(pelvis,Rp),new Frame(waist,mm(rotZ(-tilt*.6),rotY(-(turn+hipTurn)/2))),new Frame(chest,Rc),new Frame(head,Rh),new Frame(neck,Rh),frame(sN,armN.joint,armN.v),frame(armN.joint,armN.end,armN.v),frame(sF,armF.joint,armF.v),frame(armF.joint,armF.end,armF.v),frame(hipN,legN.joint,legN.v),frame(legN.joint,legN.end,legN.v),frame(hipF,legF.joint,legF.v),frame(legF.joint,legF.end,legF.v)];for(let i=0;i<2;i++){const t=hipTurn*.6+(i?-1:1)*8*DEG;B.push(new Frame(i?legF.end:legN.end,mm(rotY(-atan2(sin(t),cos(t))),rotZ(0))));}const body=new Body();body.B=B;body.armN=armN;body.armF=armF;body.legN=legN;body.legF=legF;body.sN=sN;body.sF=sF;body.hipN=hipN;body.hipF=hipF;return body;
}
const BW:i32=300,BH:i32=240,OX:i32=150,OY:i32=180;
const Zb=new Float32Array(BW*BH),Tone=new Float32Array(BW*BH),Part=new Int8Array(BW*BH),Mat=new Int8Array(BW*BH),Col=new Uint32Array(BW*BH),tones=new Int8Array(BW*BH),marks=new Uint32Array(BW*BH),touched=new Array<i32>(),LIGHT=unit([-.55,.72,.5]);let clipBody:bool=false;
function plot(i:i32,z:f64,tone:f64,part:i8,mat:i8):void{if(Part[i]==0)touched.push(i);else if(z<=Zb[i])return;Zb[i]=<f32>z;Tone[i]=<f32>tone;Part[i]=part;Mat[i]=mat;}
function sphere(c:V,r:f64,part:i8,mat:i8):void{for(let wy=Math.floor(c[1]-r);wy<=Math.ceil(c[1]+r);wy++)for(let wx=Math.floor(c[0]-r);wx<=Math.ceil(c[0]+r);wx++){const dx=wx-c[0],dy=wy-c[1],d2=dx*dx+dy*dy;if(d2>r*r||(clipBody&&wy<1.5))continue;const dz=Math.sqrt(r*r-d2),n:V=[dx/r,dy/r,dz/r];plot(i32((OY-wy)*BW+(OX+wx)),c[2]+dz,dot(n,LIGHT),part,mat);}}
function sweep(a:V,b:V,ra:f64,rb:f64,part:i8,mat:i8,bulge:f64=0):void{const n=Math.max(2,Math.ceil(len(sub(b,a))/.4));for(let k:f64=0;k<=n;k++){const u=k/n;sphere(add(a,mul(sub(b,a),u)),ra+(rb-ra)*u+bulge*sin(u*Math.PI),part,mat);}}
function ellipsoid(c:V,R:V,r:V,part:i8,mat:i8):void{const big=Math.max(r[0],Math.max(r[1],r[2])),D:V=[1/(r[0]*r[0]),1/(r[1]*r[1]),1/(r[2]*r[2])],A=new Array<f64>(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)A[i*3+j]=R[i*3]*D[0]*R[j*3]+R[i*3+1]*D[1]*R[j*3+1]+R[i*3+2]*D[2]*R[j*3+2];for(let wy=Math.floor(c[1]-big);wy<=Math.ceil(c[1]+big);wy++)for(let wx=Math.floor(c[0]-big);wx<=Math.ceil(c[0]+big);wx++){if(clipBody&&wy<1.5)continue;const dx=wx-c[0],dy=wy-c[1],qa=A[8],qb=2*(A[2]*dx+A[5]*dy),qc=A[0]*dx*dx+2*A[1]*dx*dy+A[4]*dy*dy-1,disc=qb*qb-4*qa*qc;if(disc<0)continue;const dz=(-qb+Math.sqrt(disc))/(2*qa),n=unit([A[0]*dx+A[1]*dy+A[2]*dz,A[3]*dx+A[4]*dy+A[5]*dz,A[6]*dx+A[7]*dy+A[8]*dz]);plot(i32((OY-wy)*BW+(OX+wx)),c[2]+dz,dot(n,LIGHT),part,mat);}}
function drawArm(A:IK,sh:V,up:i8,el:i8,fo:i8,ha:i8):void{sphere(sh,2.5,up,0);sweep(sh,A.joint,2.1,1.6,up,0);sphere(A.joint,1.45,el,1);sweep(A.joint,A.end,1.6,1.2,fo,0,.15);sphere(A.end,1.9,ha,0);}
function drawLeg(L:IK,hip:V,ft:Frame,th:i8,kn:i8,sh:i8,fo:i8):void{sweep(hip,L.joint,3.2,2.2,th,0);sphere(L.joint,1.9,kn,1);sweep(L.joint,L.end,2.15,1.4,sh,0,.4);sweep(add(ft.t,mv(ft.R,[-1.5,-.6,0])),add(ft.t,mv(ft.R,[4.6,-1.1,0])),1.7,1.25,fo,0);}
function drawBody(S:Body):void{const B=S.B;ellipsoid(add(B[0].t,mv(B[0].R,[0,-.2,0])),B[0].R,[2.9,2.6,4.2],1,0);sweep(B[0].t,B[2].t,3,3.3,2,1);ellipsoid(add(B[2].t,mv(B[2].R,[.2,.9,0])),B[2].R,[3.4,4.2,5.5],3,0);sweep(B[4].t,add(B[4].t,mv(B[3].R,[0,1.6,0])),1.25,1.15,4,1);ellipsoid(B[3].t,B[3].R,[3,3.3,2.8],5,0);ellipsoid(add(B[3].t,mv(B[3].R,[.85,-.45,0])),B[3].R,[2.4,2.7,2.35],6,0);drawArm(S.armN,S.sN,7,8,9,10);drawArm(S.armF,S.sF,11,12,13,14);drawLeg(S.legN,S.hipN,B[13],15,16,17,18);drawLeg(S.legF,S.hipF,B[14],19,20,21,22);}
const INK:u32=0xff140c0e,SEAM:u32=0xff332b2a,MARK:u32=0xffd13cf5,SHELL:StaticArray<u32>=[0xffece6e4,0xffc3b9b6,0xff958986,0xff6a5e5c],CORE:StaticArray<u32>=[0xff7c706e,0xff584d4b,0xff3f3534,0xff3f3534];
function finish(S:Body,rx:i32,ry:i32):void{const offsets:StaticArray<i32>=[-1,1,-BW,BW];marks.fill(0);for(let k=0;k<touched.length;k++){const i=touched[k],part=Part[i],v=f64(Tone[i]),dim=part>=11&&part<=14||part>=19&&part<=22?1:0;tones[i]=i8(Math.min(3,(v>.8?0:v>.42?1:v>.08?2:3)+dim));}
 for(let k=0;k<touched.length;k++){const i=touched[k],t=tones[i],votes:StaticArray<i32>=[0,0,0,0];let same=false;for(let d=0;d<4;d++){const j=i+offsets[d];if(Part[j]!=Part[i])continue;const u=tones[j];votes[u]++;if(u==t)same=true;}if(!same){let best=0;for(let j=1;j<4;j++)if(votes[j]>votes[best])best=j;if(votes[best]>0)tones[i]=i8(best);}}
 for(let k=0;k<touched.length;k++){const i=touched[k];Col[i]=Mat[i]==1?CORE[tones[i]]:SHELL[tones[i]];}
 for(let k=0;k<touched.length;k++){const i=touched[k];for(let d=0;d<2;d++){const j=i+(d?BW:1);if(Part[j]==0||Part[j]==Part[i])continue;const far=Zb[i]<Zb[j]?i:j,dz=abs(f64(Zb[i])-f64(Zb[j])),ink=dz>2.2;if(ink)marks[far]=INK;else if(!marks[far])marks[far]=SEAM;}}
 for(let k=0;k<touched.length;k++){const i=touched[k];if(marks[i])Col[i]=marks[i];}
 const chestAt=add(S.B[2].t,mv(S.B[2].R,[3,1.6,-1.8]));if(mv(S.B[2].R,[1,0,0])[2]>.15){const i=i32((OY-round(chestAt[1]))*BW+(OX+round(chestAt[0])));if(Part[i]==3)Col[i]=MARK;}
 const ring=new Map<i32,i32>();for(let k=0;k<touched.length;k++){const i=touched[k];for(let d=0;d<4;d++){const j=i+offsets[d];if(Part[j]==0&&!ring.has(j))ring.set(j,i);}}
 for(let k=0;k<touched.length;k++){const i=touched[k];rawColor(rx+i%BW-OX,ry+i/BW-OY,Col[i]);}const keys=ring.keys();for(let k=0;k<keys.length;k++){const i=keys[k];rawColor(rx+i%BW-OX,ry+i/BW-OY,INK);}for(let k=0;k<touched.length;k++)Part[touched[k]]=0;touched.length=0;
}
export function drawPose(pose:Pose):void{let q=pose;const key=pose.key();for(let i=0;i<POSE_KEYS.length;i++)if(POSE_KEYS[i]==key){q=new Pose();q.mask=u32(POSE_VALUES[i*15]);for(let j=0;j<14;j++)q.v[j]=POSE_VALUES[i*15+1+j];break;}const S=solve(q);clipBody=q.v[12]>=-.5;drawBody(S);clipBody=false;finish(S,i32(round(pose.v[11])),i32(round(pose.v[12])));}
