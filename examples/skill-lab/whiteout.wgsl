// A stack of analytically intersected conical sheets. Unwrap each hit
// independently. Helical wind streaks on the back remain visible through
// the eye of the cyclone, even when viewed from above.
fn gust(p:vec3f,phase:f32,index:f32,age:f32)->vec3f{
  let h=(p.y+.86)/1.94;
  if(h<0. || h>1.){return vec3f(0.);}
  let a=polarPhase(p.xz);
  let theta=a*TAU+phase+index*2.41;
  let curl=h*2.46+.065*sin(theta*2.+h*7.1)+.034*cos(theta-h*3.);
  let band=fract(curl-a+index*.31-phase/TAU);
  let flow=wind(theta+curl*1.56);
  let uv=vec2f(flow.x*1.1+.54*flow.y,curl*5.7-2.1*sin(theta)+index*14.);
  let n=fb(uv+age*vec2f(.61,-1.42));
  let shape=sin(theta-curl*1.51+index)+.54*n;
  let fader=smoothstep(.0,.17,h)*inv(.74+.15*n,1.,h)*smoothstep(.0,.47,age-.48*h);
  let body=glow(band-.5,.135)*(.39+.61*n);
  let ribbons=glow(band-.38,.006)+.48*glow(band-.406,.004);
  let seam=glow(band-.61+n*.072,.013)*.83;
  let chalk=glow(band-.45,.074)*noise(vec2f(h+flow.y,band*65.+index*2.3));
  let vapor=glow(band-.56,.27)*smoothstep(.4,.82,n);
  let hue=mix(vec3f(.02,.17,.85),vec3f(.16,1.17,1.04),h);
  let veil=.056+.94*smoothstep(-.68,.94,shape);
  return fader*veil*(hue*(body*.59+vapor*ctl(6)+chalk*.51)+mint*(ribbons+seam)*(.54+.68*n)
    +frost*glow(band-.42,.019)*smoothstep(.39,.85,n));
}
@fragment fn hy_fragment(@builtin(position) pix:vec4f)->@location(0) vec4f{
  let v=frame(pix.xy,.29);
  let t=f.sizeTime.w;
  let dt=t-ctl(5);
  let spin=ctl(2)*(t*4.22+smoothstep(-.41,.21,dt)*2.);
  let exitWave=smoothstep(0.,.78,dt);
  let radius=ctl(1)*(.69+.31*smoothstep(.0,.89,t))*(1.+.62*exitWave-.24*glow(dt,.21));
  let power=smoothstep(.0,.53,t)*inv(.11,.89,dt);
  let burst=transient(dt,.077,3.9);
  let level=-.86;
  let source=up*level;
  let turquoise=vec3f(.074,.89,1.03);
  var c=iceFloor(v,level,source+up*.38,polar*(.76*power+burst));
  let p=floorPoint(v,level);
  let r=length(p.xz);
  if(r<2.4){
    let a=polarPhase(p.xz)*TAU+spin+r*5.5;
    let uv=wind(a)*r;
    let n=fb(uv*3.4-t*.46);
    let mask=inv(.42,1.72,r/radius)*inv(1.61,2.4,r);
    c+=polar*mask*power*(n*.55+.71*glow(sin(a*2.+n*2.86)+.84*n,.18));
    c+=turquoise*mask*glow(r/radius-.77+n*.36,.067)*power;
    c+=frost*glow(r-.32-max(0.,dt)*2.54,.043)*burst*inv(1.82,2.38,r);
  }
  var clouds=vec3f(0.);
  for(var j=0;j<5;j++){
    let i=f32(j);
    let slope=(.26+.071*i)*radius;
    let base=(.36+.066*i)*radius;
    let xo=base+v.eye.y*slope;
    let xd=v.ray.y*slope;
    let a=dot(v.ray.xz,v.ray.xz)-xd*xd;
    let b=dot(v.ray.xz,v.eye.xz)-xo*xd;
    let d=b*b-a*(dot(v.eye.xz,v.eye.xz)-xo*xo);
    if(d<=0. || abs(a)<.000001){continue;}
    let phase=spin*(.89+.051*i);
    for(var k=0;k<2;k++){
      let dist=(-b+select(-1.,1.,k==1)*sqrt(d))/a;
      if(dist<=0.){continue;}
      let pos=v.eye+dist*v.ray;
      let fade=mix(.22,1.,smoothstep(-.26,.22,dot(pos.xz,v.eye.xz)));
      clouds+=gust(pos,phase,i,t)*smoothstep(.0,.051,d)*fade;
    }
  }
  let mist=mistVolume(v,source+up*.12,vec3f(1.69,.49,1.61)*radius,t,17.);
  let column=mistVolume(v,up*.12,vec3f(.66*radius,1.26,.66*radius),t*1.76,2.);
  c+=power*(clouds*.93+ctl(6)*(mix(turquoise,polar,.55)*mist*.69+mint*column*.27));
  var blades=vec4f(0.,0.,0.,99.);
  for(var j=0;j<12;j++){
    let i=f32(j);
    if(i>=ctl(4)){break;}
    let h=fract(.33*t+i/ctl(4));
    let phi=TAU*i*.382-spin+h*3.2;
    let dir=vec3f(wind(phi),0.).xzy;
    let tangent=cross(up,dir)*select(-1.,1.,ctl(2)>=0.);
    let center=up*(-.82+1.78*h)+dir*(radius*(.38+.84*h)+exitWave*.78);
    let live=smoothstep(.0,.21,h)*inv(.77,1.,h)*power;
    if(live<.012){continue;}
    let axis=normalize(tangent+up*.31+dir*(.25+exitWave));
    let hilt=center-axis*.18*live;
    let hit=gem(v,hilt,axis,.44*live,.048*live,i+t*4.,.91,.12,mint);
    if(hit.w<blades.w){blades=hit;}
    let tang=gem(v,hilt,-axis,.193*live,.048*live,-i-t*4.,.95,.14,polar);
    if(tang.w<blades.w){blades=tang;}
    let reverse=select(-1.,1.,ctl(2)>=0.);
    var last=hilt;
    let arcRadius=length(center.xz);
    let farSide=smoothstep(-.47,.47,dot(dir,v.eye));
    for(var k=1;k<=7;k++){
      let u=f32(k)/7.;
      let sweep=wind(phi+reverse*u*1.68);
      let point=vec3f(sweep*(arcRadius-.17*u),hilt.y-.176*u).xzy;
      let trail=streak(v,last,last-point);
      c+=live*(.26+.64*farSide)*(1.-u)*(mint*glow(trail,.024)*.56+frost*glow(trail,.005));
      last=point;
    }
    let d=streak(v,center,axis*.43);
    c+=mint*glow(d,.044)*.43*live;
    c+=frost*glitter(v.uv-projected(v,center+axis*.26*live),.72)*live;
  }
  if(blades.w<10.){c=mix(c,blades.xyz,sat(.68+.22*dot(v.eye+v.ray*blades.w,v.eye)));}
  c+=flurry(v,source,t,radius*1.34,2.18,-ctl(2)*2.86,mint)*power;
  c+=iceDust(v,up*.08,vec2f(.64,.48),t,-ctl(2)*1.13,level)*power;
  c+=shower(v,up*.24,up*.51,dt,2.21,1.12,100.*ctl(7),mint);
  c+=debris(v,up*.18,up*.59,dt,1.11,turquoise);
  c+=starburst(v.uv-projected(v,up*.08),mint,2.19)*burst;
  let envelope=smoothstep(0.,.085,t)*inv(3.84,4.12,t);
  if(envelope<1.){c=mix(iceFloor(v,level,up,vec3f(0.)),c,envelope);}
  return sceneColor(c,v.uv);
}
