// A blade sweeps a tapered, tilted, conical shell. Test both sides
// of each shell so the rear trail becomes visible as the view orbits.
fn slash(v:View,n:vec3f,t:f32,radius:f32,tint:vec3f)->vec3f{
  if(t<0. || t>.99){return vec3f(0.);}
  let e=v.eye;let d=v.ray;
  let b=normalize(cross(n,vec3f(1.,.17,0.)));let axis=cross(b,n);
  let front=-1.35+5.72*(1.-exp(-t*6.3));
  let tail=smoothstep(.19,.95,t);
  let env=smoothstep(0.,.11,t)*inv(.41,.99,t);
  let head=radius*(axis*cos(front)+b*sin(front));
  let tangent=normalize(cross(head,n));
  let dist=length(cross(head-e,d));

  var col=tint*glow(dist,.102)*2.1+vec3f(.8,1.,1.)*glow(dist,.033)*5.;
  // Solve r = radius - height / slope along the ray. The sharp bevel
  // stays continuous at grazing angles, with haze integrated separately.
  let slope=.48;
  let ed=dot(e,n);let dd=dot(d,n);
  let oo=e-n*ed;let dir=d-n*dd;
  let rr=radius-ed/slope;
  let k=dot(dir,dir)-sq(dd/slope);
  let l=dot(oo,dir)+rr*dd/slope;
  let m=dot(oo,oo)-rr*rr;
  let disc=l*l-k*m;
  if(disc>0. && abs(k)>.00001){
    for(var j=0;j<2;j++){
      let s=(-l+select(-1.,1.,j==1)*sqrt(disc))/k;
      let p=e+d*s;
      let inset=dot(p,n)/slope;
      if(s<0. || inset<-.075 || inset>.44){continue;}
      let angle=atan2(dot(p,b),dot(p,axis));
      let age=fract((front-angle)/TAU)*TAU;
      let mask=smoothstep(0.,.051,age)*inv(2.5,5.17,age+tail*3.)*inv(front+1.11,front+1.4,age);
      let warp=fb(vec2f(age*1.38-t*1.3,inset*17.-age*.8));
      let width=.037+.27*smoothstep(0.,1.4,age);
      let u=inset+width*.23*(warp-.41)*age;
      let spine=glow(u,.012)+glow(u-.041,.004)*.62;
      let streaks=pow(sat(warp*1.28),3.)*(.7+.3*sin(inset*349.+3.*age));
      let surface=glow(u-width*.35,width*.57)*streaks*smoothstep(-.03,.004,u)*inv(.22,.43,inset);
      col+=mask*(mix(vec3f(1.),tint,.31)*spine*inv(.031,.075,-inset)*2.94+tint*surface*4.9);
    }
  }
  // Spark streaks inherit the tangent velocity of the blade.
  for(var j=0;j<16;j++){
    let seed=hash(vec2f(f32(j),radius));
    let lateral=hash(vec2f(f32(j),4.8));
    let u=fract(seed+2.3*t);
    let off=head-tangent*(seed*.7+u*.43)+n*(lateral-.5)*u+head*(u*(.13+.24*lateral));
    let dl=length(cross(off-e,d));
    col+=tint*glow(dl,.004+seed*.006)*sin(3.14159*u)*2.;
  }
  let bounds=span(v,radius+.28);
  let ds=(bounds.y-bounds.x)/44.;
  let jitter=hash(floor(v.uv*540.));
  for(var i=0;i<44;i++){
    let p=e+d*(bounds.x+ds*(f32(i)+jitter));
    let y=dot(p,n);
    if(abs(y)>.367){continue;}
    let q=vec2f(dot(p,axis),dot(p,b));
    let r=length(q)-radius;
    if(r>.17 || r<-.43){continue;}
    let a=atan2(q.y,q.x);
    let age=fract((front-a)/TAU)*TAU;
    let mask=smoothstep(0.,.063,age)*inv(1.75,4.72,age+tail*3.)*inv(front+1.04,front+1.36,age);
    if(mask<.001){continue;}
    let h=y+.055*sin(a*3.+t*8.)*sin(age);
    let flow=vec2f(age*4.-t*4.,r*32.+h*17.);
    let noiseV=noise(flow)*.68+noise(flow*2.73)*.32;
    let width=smoothstep(0.,1.5,age)*(.16+noiseV*.2);
    let edge=r+width*.35+tail*.17*(noiseV-.5);
    let lift=h+.38*r;
    let beam=glow(length(vec2f(edge,lift)),.046);
    let trail=glow(lift,.029+.19*width)*glow(edge+.36*width,.027+width*.52);
    let wisps=glow(lift-.114*noiseV,.011)*glow(r+.031,.064);
    col+=ds*mask*inv(.085,.17,r)*smoothstep(-.43,-.29,r)*inv(.21,.367,abs(y))*(tint*(trail*8.*sq(noiseV)+wisps*4.)+beam*tint*6.3);
  }
  return col*env;
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let v=camera(xy.xy,2.5,.33);
  let a=vec3f(.024,.57,1.);
  let b=vec3f(.61,.066,1.);
  let g=vec3f(.998,.39,.049);
  var c=slash(v,normalize(vec3f(.25,1.,.15)),t-.04,1.06,a);
  c+=slash(v,normalize(vec3f(.65,-.48,.55)),t-.34,.94,b);
  c+=slash(v,normalize(vec3f(-.83,.36,.102)),t-.70,.98,g);
  let hit=max(t-.99,0.);
  c+=ground(v,-.86,.91,a,.2*t)*.42;
  c+=sparkField(v,t*.4,-.87,1.7,1.07,vec3f(.71,.55,.3))*.81;
  c+=g*glow(length(cross(v.eye,v.ray)),.096+.76*hit)*exp(-abs(t-.99)*7.);
  return display(c*smoothstep(.0,.136,t)*inv(1.58,2.45,t),v.uv);
}
