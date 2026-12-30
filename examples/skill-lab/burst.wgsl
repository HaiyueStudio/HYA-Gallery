@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let v=camera(xy.xy,3.15,.18);
  let t=f.sizeTime.w/3.15;
  let hot=vec3f(1.,.28,.032);
  let ember=vec3f(1.,.09,.011);
  let origin=vec3f(0.,-.54,0.);
  let growth=1.-exp(-t*13.);
  let radius=.086+.78*growth;
  let center=origin+vec3f(.03*sin(t*6.),.27*growth+.84*t,0.);
  let vv=View(v.eye-center,v.ray,v.uv);
  let bounds=span(vv,1.6*radius);
  let ds=(bounds.y-bounds.x)/56.;
  var tr=1.;var c=vec3f(0.);
  let jitter=hash(floor(xy.xy));
  if(ds>0.){
    for(var i=0;i<56;i++){
      let p=vv.eye+vv.ray*(bounds.x+ds*(f32(i)+jitter));
      if(p.y+center.y<-.827){continue;}
      let q=p/radius;
      let r=length(q);
      if(r>1.42){continue;}
      let drift=vec3f(0.,-t*2.72,0.);
      let warp=vapor(q*1.86+drift);
      let tex=plume(2.08*q+drift+warp*.71);
      let density=1.13-r+.78*(tex-.46)+.38*(warp-.52);
      let smoke=smoothstep(.014,.35,density)*inv(.54,1.,t+.13*(tex-.3));
      let temp=sat(1.48-1.75*t-.51*r+1.14*(tex-.42)+.61*(warp-.5));
      let coal=vec3f(.055,.042,.059)*(.94+.64*q.y+.74*tex);
      let fire=ember*pow(temp,2.)*1.44+hot*pow(temp,5.)*7.1+vec3f(1.,.88,.59)*pow(temp,11.)*10.;
      let op=1.-exp(-smoke*ds*9.4);
      c+=tr*(coal+fire)*op;
      tr*=1.-op;
      if(tr<.008){break;}
    }
  }
  let core=length(cross(v.eye-origin,v.ray));
  c+=hot*glow(core,.12+.47*growth)*exp(-7.4*t)*1.4*inv(1.4,2.,core);
  if(v.ray.y<-.001){
    let p=v.eye-v.ray*((v.eye.y+.827)/v.ray.y);
    let d=length(p.xz);
    let env=inv(1.4,2.,d);
    let dust=fb(p.xz*6.-t);
    c+=hot*(glow(d,.87)*exp(-3.4*t)+glow(d+sq(dust)*.22-t*5.6,.062)*dust*1.41)*tr*env*inv(.365,.463,abs(v.uv.y));
  }
  // Ballistic streaks, stretched along instantaneous velocity.
  for(var i=0;i<52;i++){
    let j=f32(i);let rnd=hash(vec2f(j,3.42));let angle=j*2.4;
    let speed=1.6+3.9*rnd;
    let start=vec3f(cos(angle)*speed,2.+4.6*hash(vec2f(j,6.67)),sin(angle)*speed);
    let age=max(0.,t-.05*rnd);
    let vel=start*exp(-age*2.6)-vec3f(0.,age*8.4,0.);
    let p=origin+start*(1.-exp(-age*2.6))/2.6-vec3f(0.,4.2*sq(age),0.);
    let closest=cross(v.ray,p-v.eye);
    let along=cross(vel,v.ray);
    let d=length(closest+along*clamp(-dot(along,closest)/max(.00001,dot(along,along)),-.034,0.));
    let visibility=mix(tr,1.,smoothstep(.0,.77,dot(p-center,normalize(v.eye))));
    let fade=smoothstep(-.86,-.75,p.y)*inv(.17,.92,age);
    c+=(hot*glow(d,.017)*.98+vec3f(1.,.73,.31)*glow(d,.0047)*2.4)*visibility*fade;
  }
  return display(c*smoothstep(0.,.023,t)*inv(.79,1.,t),v.uv);
}
