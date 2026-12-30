// Parameterized parabolic flight in the vertical plane of the launch.
// The plume follows the earlier positions of the arrow, including its apex.
fn flight(dir:vec3f,u:f32)->vec3f{
  return dir*((u-.5)*ctl(4))+vec3f(0.,-.15-.31*u+4.*u*(1.-u)*ctl(2),0.);
}
fn arrowhead(v:View,nose:vec3f,forward:vec3f,hue:vec3f)->vec3f{
  let side=normalize(cross(forward,vec3f(0.,1.,0.)));
  let up=cross(side,forward);
  var c=vec3f(0.);
  for(var j=0;j<2;j++){
    let n=select(side,up,j==1);
    let b=cross(n,forward);
    let t=dot(n,nose-v.eye)/(dot(n,v.ray)+.00001);
    let p=v.eye+t*v.ray-nose;
    let x=-dot(forward,p);let y=abs(dot(p,b));
    let wing=smoothstep(.041,.463,x);
    let width=x*.154+.127*sq(wing);
    let trailing=.157+.127*pow(sat(y/.081),.35)+.23*smoothstep(.031,.21,y);
    let barb=glow(y-width,.005)+glow(y,.009)+glow(y-width*.65,.0035);
    let fin=inv(.35,.555,x)*smoothstep(.027,.066,x);
    c+=hue*fin*barb*2.27;
    let flare=glow(y-width-.014,.044)*fin;
    c+=hue*flare*.41;
    if(x>=0. && x<.58 && y<width && x<trailing){
      let facet=glow(y-width,.008)+glow(y,.009);
      c+=hue*(.32+facet*2.4)+vec3f(.85,.54,.2)*glow(y-width*.24,.004);
    }
  }
  return c;
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let duration=ctl(5);
  let dt=t-.25-duration;
  let u=sat((t-.25)/duration);
  let angle=rad(ctl(1));let axis=vec3f(cos(angle),0.,sin(angle));
  let head=flight(axis,u);
  let origin=flight(axis,1.);
  let forward=normalize(flight(axis,u+.01)-flight(axis,u-.01));
  let flash=transient(dt,.027,7.3);
  let v=frame(xy.xy+flash*vec2f(cos(t*157.),sin(t*93.))*6.,.28);
  let hot=vec3f(1.,.324,.053);
  let edge=vec3f(1.,.087,.015);
  let white=vec3f(1.,.84,.46);
  let start=smoothstep(.0,.221,t);
  let on=start*inv(.0,.15,dt);
  let p=floorPoint(v,-.56);
  var col=floorLit(v,-.56,head,hot*(on*1.27+flash*3.8));
  let distanceToHead=length(cross(head-v.eye,v.ray));
  col+=starburst(v.uv-projected(v,head),hot,.68)*(on*.55+flash*1.56);
  col+=on*arrowhead(v,head,forward,hot);
  col+=white*glow(streak(v,head,.71*forward),.008)*on*1.82;
  // Contributions along the path are sampled by position, never by frame.
  var plume=vec3f(0.);
  let shear=vec2f(v.uv.x*12.-t*3.6,v.uv.y*21.+t*.56);
  let curl=fb(shear+fb(shear*.83)*1.63);
  let billow=fb(shear*1.8+vec2f(curl*2.,curl*4.));
  let fireNoise=fb(shear*vec2f(1.56,4.)+curl*4.2+billow*3.);
  let gaps=smoothstep(.32,.69,billow*.63+fireNoise*.37);
  for(var j=0;j<58;j++){
    let z=f32(j)/58.;
    let age=t-.25-duration*z;
    if(age<0. || age>.93){continue;}
    let r=rand3(f32(j));
    let at=flight(axis,z)+vec3f(0.,.17*age,0.);
    let d=length(cross(at-v.eye,v.ray));
    let fade=inv(.02,.57,age);
    if(d<.53){
      let w=.036+.28*age;
      let uv=(v.uv-projected(v,at))*vec2f(25.,56.)+vec2f(6.3*z-t*5.3,3.*z-age*5.1);
      let noiseV=noise(uv*.46+billow*.54)*.5+fireNoise*.5;
      let flame=glow(d+(noiseV-.52)*w*1.32,w)*pow(noiseV,2.);
      let curdle=pow(sat(noiseV*1.41),4.)*glow(d+abs(.52-curl)*.18,w*.83);
      plume+=fade*inv(.26,.49,d)*curdle*(edge*1.64+hot*sq(noiseV)*2.93);
      let wingDir=normalize(cross(axis,vec3f(0.,1.,0.)));
      let flap=sin(z*14.+age*5.)*.115;
      for(var j=0;j<2;j++){
        let side=select(-1.,1.,j==1);
        let tri=at+wingDir*(flap+side*age*.28)+vec3f(0.,side*age*.47+.06*noiseV,0.);
        let barb=streak(v,tri,(axis-vec3f(0.,side*.36,0.))*.083);
        plume+=hot*glow(barb,.006)*fade*1.4;
      }
      plume+=fade*inv(.39,.53,d)*(edge*flame*1.05+hot*glow(d,.089)*.091);
      plume+=white*glow(d,.026)*fade*fade*.43;
      let twist=33.*z-7.5*age;
      let turn=.105*sin(3.14159*sat(age*3.41));
      let spiral=at+turn*(vec3f(0.,cos(twist),0.)+vec3f(-axis.z,0.,axis.x)*sin(twist));
      let delta=flight(axis,z+.023)-flight(axis,z);
      plume+=hot*glow(streak(v,spiral,delta),.007)*fade*.92;
    }
    let spark=at+(r-.5)*age*.98+vec3f(0.,-.77*age*age,0.);
    let glint=streak(v,spark,(r-.5)*.034+axis*.034);
    plume+=white*glow(glint,.0034)*ctl(7)*inv(.17,.69,age);
  }
  col+=plume*(.22+gaps*1.46+glow(distanceToHead,.13)*.79);
  let spanT=max(dt,0.);
  let d=length(p.xz-origin.xz);
  let n=fb(p.xz*8.+spanT);
  col+=hot*(glow(d+.12*n-2.38*spanT,.021)*n*2.6*transient(dt,.061,4.)+glow(d,.31)*n*transient(dt,.06,2.));
  if(dt>-.013){
    let point=origin+vec3f(0.,spanT*.65,0.);
    let cloud=mistVolume(v,point,vec3f(.91,1.18,.84)*(.43+smoothstep(.0,.54,spanT)),t,7.93);
    col+=cloud*(hot*flash*8.31+white*flash*sq(cloud)*4.2+vec3f(.31,.21,.22)*ctl(6)*inv(.45,1.03,spanT));
    col+=hot*glow(distanceToHead,.39)*flash;
    let wave=glow(d-spanT*3.34+n*.14,.047)*transient(dt,.079,4.);
    col+=hot*wave*(n*2.2+.3);
    for(var k=0;k<11;k++){
      let b=rand3(f32(k)+43.);
      let vel=vec3f(wind(f32(k)*2.4)*1.14,.57+b.y*2.14).xzy;
      let nose=origin+spanT*vel-vec3f(0.,sq(spanT)*2.9,0.);
      let d1=streak(v,nose,vel*spanT*.83);
      col+=(white*glow(d1,.007)*2.1+edge*glow(d1,.044)*1.53)*inv(.05,.32,spanT);
    }
    col+=shower(v,origin,vec3f(0.,1.64,0.)+axis*.43,dt,1.41,3.27,101.*ctl(7),hot);
  }
  for(var j=0;j<5;j++){
    let z=.125+.18*f32(j);
    let age=t-.25-duration*z;
    if(age<0. || age>1.){continue;}
    let center=flight(axis,z)+vec3f(.0,.35*age,0.);
    let haze=mistVolume(v,center,vec3f(.56,.33,.46)*(.4+age),t*.9,z*7.);
    col+=vec3f(.34,.21,.19)*haze*ctl(6)*transient(age,.22,3.6);
  }
  return sceneColor(col*inv(2.29,2.54,t),v.uv);
}