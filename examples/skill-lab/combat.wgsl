// Right-handed coordinates. Stable camera until an orbit is requested.
fn ctl(i:u32)->f32{return f.controls[i].x;}
fn rad(deg:f32)->f32{return deg*TAU/360.;}
fn frame(xy:vec2f,elevation:f32)->View{
  let uv=(xy-f.sizeTime.xy*.5)/f.sizeTime.y*vec2f(1.,-1.);
  let a=f.pointer.x*f.pointer.z;
  let b=mix(elevation,f.pointer.y,f.pointer.z);
  let back=vec3f(cos(b)*sin(a),sin(b),cos(b)*cos(a));
  let x=vec3f(cos(a),0.,-sin(a));
  let y=cross(back,x);
  return View(4.3*back,normalize(x*uv.x+y*uv.y-back*1.61),uv);
}
fn wind(t:f32)->vec2f{return vec2f(cos(t),sin(t));}
fn air(v:View)->vec3f{
  let mist=fb(v.uv*5.8+vec2f(.0,1.8));
  return ctl(3)*vec3f(.033,.034,.047)*(.29+.71*mist)*inv(.25,.89,length(v.uv));
}
fn floorLit(v:View,y:f32,source:vec3f,light:vec3f)->vec3f{
  let pos=floorPoint(v,y);
  return air(v)+paving(pos,v,source,light);
}
fn transient(age:f32,attack:f32,decay:f32)->f32{
  return smoothstep(0.,attack,age)*exp(-max(0.,age-attack)*decay);
}
fn rand3(i:f32)->vec3f{
  return vec3f(hash(vec2f(i,25.)),hash(vec2f(i+.13,52.2)),hash(vec2f(i,11.7)));
}
// Integrate a drifting ellipsoid only over its ray intersection.
fn mistVolume(v:View,p:vec3f,extent:vec3f,time:f32,seed:f32)->f32{
  let ro=(v.eye-p)/extent;
  let rd=normalize(v.ray/extent);
  let dis=dot(ro,rd);
  let closest=ro-rd*dis;
  let d=dot(closest,closest);
  if(d>=1.){return 0.;}
  let halfLen=sqrt(1.-d);
  var density=0.;
  let jitter=hash(floor(v.uv*f.sizeTime.y))*.4;
  for(var j=0;j<11;j++){
    let q=closest+rd*halfLen*((f32(j)+.25+jitter)/5.5-1.);
    let uv=vec2f(q.x+.46*q.z,q.y-.28*q.z)*2.2+vec2f(seed,-time*1.3);
    let flow=fb(uv+noise(uv*1.32+seed)*.81);
    density+=smoothstep(.32,.71,flow)*inv(.04,1.,dot(q,q));
  }
  return density*halfLen*.16;
}
fn shower(v:View,o:vec3f,bias:vec3f,t:f32,spread:f32,gravity:f32,count:f32,col:vec3f)->vec3f{
  var light=vec3f(0.);
  if(t<0. || t>1.5 || count<.5){return light;}
  for(var j=0;j<152;j++){
    let k=f32(j);if(k>=count){break;}
    let b=rand3(k+9.);
    let age=t-b.y*.103;
    if(age<0.){continue;}
    let life=.15+.69*b.z;
    if(age>life){continue;}
    let dir=normalize(b-.5);
    let velocity=(bias+dir*spread)*(.45+1.31*hash(vec2f(k,6.32)));
    let pt=o+velocity*age-vec3f(0.,gravity*sq(age),0.);
    let delta=(velocity-vec3f(0.,2.*gravity*age,0.))*(.003+.018*sq(b.y));
    let d=streak(v,pt,delta);
    let w=.0015+.0053*sq(b.x);
    let intensity=inv(.14,1.,age/life)*smoothstep(.0,.018,age);
    light+=col*(glow(d,w)*1.66+glow(d,.015)*.088)*intensity;
  }
  return light;
}

// Irregular, two-ended splinters. Clip a ray against the eight facets.
// The lit plane supplies both the reflected highlight and the edge tint.
fn splinter(v:View,p:vec3f,s:vec3f,a:f32,light:vec3f)->vec4f{
  let spin=rot(a);
  let tilt=rot(.77*a);
  var o=v.eye-p;var d=v.ray;var l=normalize(light-p);
  o=vec3f(spin*o.xz,o.y).xzy;d=vec3f(spin*d.xz,d.y).xzy;l=vec3f(spin*l.xz,l.y).xzy;
  o=vec3f(tilt*o.xy,o.z);d=vec3f(tilt*d.xy,d.z);l=vec3f(tilt*l.xy,l.z);
  var lo=0.;var hi=10.;var normal=vec3f(0.);
  for(var face=0;face<8;face++){
    let index=f32(face);
    let xz=wind(index*TAU/4.+.28);
    let h=select(-.87,1.,face>3);
    let n=vec3f(xz.x+.19,h,xz.y-.11)/max(s,vec3f(.00001));
    let dotD=dot(d,n);
    let t=(.82+.15*sin(index*4.74)-dot(o,n))/(dotD+.000001);
    if(dotD<0. && t>lo){lo=t;normal=normalize(n);}
    if(dotD>0.){hi=min(hi,t);}
  }
  if(hi<lo){return vec4f(99.,0.,0.,0.);}
  let rim=1.-abs(dot(d,normal));
  return vec4f(lo,sat(dot(l,normal)),sat(rim),glow(hi-lo,.003));
}
