// Local XY is the swept weapon plane. Sample the full curl near edge-on
// views and a stack of crossed sheets for the thin silver line.
fn wake(q:vec2f,z:f32,radius:f32,mid:f32,sweep:f32,hand:f32,dt:f32,duration:f32)->vec3f{
  let angle=atan2(q.y,q.x);
  let relative=angle-mid;
  let u=.5+hand*atan2(sin(relative),cos(relative))/sweep;
  if(u<0. || u>1.){return vec3f(0.);}
  let age=dt-duration*u;
  if(age<-.014 || age>.82){return vec3f(0.);}
  let end=smoothstep(.0,.074,u)*inv(.83,1.,u);
  let life=smoothstep(-.013,.009,age)*inv(.036,.59+.14*u,age);
  let flow=vec2f(u*sweep*1.89-age*2.35,(length(q)-radius)*16.+z*4.1);
  let n=noise(flow*.68+3.2);
  let eddies=fb(flow*vec2f(1.24,.56)+n*2.6);
  let turb=fb(flow*vec2f(3.3,1.29)+eddies*1.8);
  let swell=smoothstep(.27,.92,u);
  let drift=age*(.06+.29*swell);
  let crest=length(q)-radius-drift+(.46-eddies)*(.028+.22*age+.039*swell)+z*.65;
  let w=(.021+.116*pow(sat(sin(u*3.141593)),.72)+.067*swell)*(.34+.74*eddies);
  let foam=glow(crest+.022,w*.55)*pow(sat(turb*1.49),3.);
  let flank=glow(crest+w*.86,w*.88);
  let grind=glow(crest+.022*sin(16.*u+age*9.),.0046);
  let peel=glow(crest+.083+.047*sin(u*9.+age*7.)-.08*eddies,.0064);
  let line=glow(crest,.006+sq(n)*.017)*2.6+grind*.81+peel*.39;
  let strands=glow(fract(crest*34.+n*3.27+u*6.)-.5,.093);
  let ribbons=flank*(.26+strands*1.16)*smoothstep(.24,.67,turb);
  let signal=(1.-smoothstep(.06,.33,age))*(.31+1.27*eddies);
  let thread=glow(crest-.015*sin(22.*u+age*18.)+.008*cos(57.*u),.0035);
  let light=vec3f(.77,.92,1.)*(line*signal+foam*1.67+thread*1.24*signal);
  let ink=vec3f(.23,.56,.91)*(ribbons+flank*.116+glow(crest,.128)*.084);
  let cut=inv(.12,.64,age)*.77*glow(crest,.043);
  let breakup=smoothstep(age*.69-.04,age*.69+.21,turb);
  return (ink+light+vec3f(.49,.79,.99)*cut)*end*life*breakup*inv(.27,.55,abs(crest));
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let mid=rad(ctl(1));let sweep=rad(ctl(2));let hand=mix(-1.,1.,ctl(4));
  let radius=ctl(5);let slope=rad(ctl(6));let duration=ctl(7);
  let elapsed=t-.144;let phase=sat(elapsed/duration);let hit=elapsed-.5*duration;
  let v=frame(xy.xy,.16);
  let x=vec3f(1.,0.,0.);let y=vec3f(0.,cos(slope),-sin(slope));let z=cross(x,y);
  let head=mid+hand*sweep*(phase-.5);
  let contact=radius*(cos(mid)*x+sin(mid)*y);
  let tangent=hand*(-sin(mid)*x+cos(mid)*y);
  let tip=radius*(cos(head)*x+sin(head)*y);
  let flare=transient(hit+.022,.026,13.);
  let flash=smoothstep(.01,.133,t)*inv(duration+.13,duration+.36,t);
  let blue=vec3f(.34,.66,1.);
  var col=floorLit(v,-.96,contact,blue*(flash*.53+flare*3.));
  let den=dot(z,v.ray);
  let cosView=abs(den);
  if(cosView>.032){
    let depth=-dot(v.eye,z)/den;
    let n=select(7,23,cosView<.29);
    for(var j=0;j<n;j++){
      let fz=(f32(j)+.5)/f32(n)-.5;
      let off=fz*.235;
      let p=v.eye+v.ray*(depth+off/den);
      let q=vec2f(dot(p,x),dot(p,y));
      if(abs(length(q)-radius)<.64 && p.y>-.98){
        let layerColor=wake(q,off,radius,mid,sweep,hand,elapsed,duration);
        let thickness=select(.42,1.73,j==n/2);
        col+=smoothstep(.032,.155,cosView)*layerColor*thickness*glow(off,.024)*(3.5/f32(n))/sqrt(max(.19,cosView));
      }
    }
  }
  // A grazing ray may never cross the middle of the sheet. Integrate
  // along the swept curve instead while the viewing plane turns edge on.
  if(cosView<.155){
    for(var j=0;j<72;j++){
      let u=(f32(j)+.5)/72.;
      let a=mid+hand*sweep*(u-.5);
      let p=radius*(x*cos(a)+y*sin(a));
      let age=elapsed-duration*u;
      let delta=hand*(y*cos(a)-x*sin(a))*radius*sweep/72.;
      let d=streak(v,p+delta*.5,delta);
      col+=blue*transient(age,.023,6.)*(glow(d,.019)+.16*glow(d,.074))*inv(.032,.155,cosView);
    }
  }
  // Spherical droplets advance on the blade then shed their tangent velocity.
  for(var i=0;i<136;i++){
    let b=rand3(f32(i)+31.);
    let u=b.x;
    let age=elapsed-u*duration;
    if(age<=0. || age>.67){continue;}
    let a=mid+hand*sweep*(u-.5);
    let normal=x*cos(a)+y*sin(a);
    let vel=(y*cos(a)-x*sin(a))*hand*(.43+b.y*.94)+normal*(b.z-.37)*1.14+z*(b.y-.5)*.93;
    let p=normal*(radius+.015*b.z)+vel*age-vec3f(0.,sq(age)*1.63,0.);
    let d=streak(v,p,(vel-vec3f(0.,age*3.26,0.))*.019);
    let size=.0019+.005*sq(b.z);
    col+=vec3f(.59,.86,1.)*glow(d,size)*smoothstep(-.97,-.9,p.y)*inv(.034,.21+.42*b.y,age)*.97;
  }
  let vapor=mistVolume(v,contact+tangent*hit*.58,vec3f(.29,.45,.35)*(.65+sat(hit*2.1)),t*1.37,6.1);
  col+=vec3f(.39,.63,.92)*vapor*transient(hit+.01,.093,3.75)*2.18;
  col+=shower(v,contact,tangent*1.78+normalize(contact)*.75,.048+hit,.92,2.2,152.,vec3f(.45,.71,.94));
  for(var k=0;k<115;k++){
    let b=rand3(f32(k)+413.);
    let lane=.08+.87*b.x;
    let angle=mid+hand*sweep*(lane-.5);
    let outward=x*cos(angle)+y*sin(angle);
    let along=hand*(y*cos(angle)-x*sin(angle));
    let age=elapsed-duration*lane-.042*b.z;
    if(age<0. || age>.5){continue;}
    let vel=along*(.41+1.61*b.x)+z*(b.y-.5)*.78+outward*(b.z-.48)*.76;
    let pos=outward*(radius+.037*(b.y-.5))+vel*age-vec3f(0.,sq(age)*1.12,0.);
    let d1=streak(v,pos,vel*.018);
    col+=vec3f(.52,.76,.96)*glow(d1,.002+b.y*.0033)*inv(.07,.38,age)*smoothstep(-.96,-.84,pos.y);
  }
  col+=starburst(v.uv-projected(v,contact),blue,.91)*flare*.66;
  col+=blue*glow(length(cross(tip-v.eye,v.ray)),.081)*flash*.54;
  // A fan of tiny droplets breaks away from the crest on contact.
  let sprayAge=hit+.041;
  if(sprayAge>0. && sprayAge<.58){
    let spout=contact+tangent*(.067+.85*sprayAge)+normalize(contact)*.09;
    let a1=projected(v,spout);
    let grain=hash(floor((v.uv-a1)*851.));
    let fog=mistVolume(v,spout,vec3f(.21,.33,.24)*(.48+sprayAge*1.56),t*2.7,7.27);
    col+=vec3f(.52,.73,.92)*fog*(.41+4.81*sq(grain))*transient(sprayAge,.108,5.48);
  }
  let hilt=radius*(x*cos(mid-.5*hand*sweep)+y*sin(mid-.5*hand*sweep));
  col+=starburst(v.uv-projected(v,hilt),blue,.44)*transient(t,.088,26.)*.87;
  return sceneColor(col,v.uv);
}