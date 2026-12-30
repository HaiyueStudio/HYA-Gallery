// Shared stone paving and local rough reflections for the two combat skills.
// Parameter 3 only enables the preview's environment. Effects remain portable.
fn floorPoint(v:View,level:f32)->vec3f{
  return v.eye+v.ray*((level-v.eye.y)/min(v.ray.y,-.00001));
}
fn paving(p:vec3f,v:View,bulb:vec3f,tint:vec3f)->vec3f{
  let q=rot(.31)*p.xz;
  let uv=vec2f(q.x*3.14,q.y*5.26);
  let tile=uv+vec2f(.5*floor(uv.y),0.);
  let id=floor(tile);
  let a=fract(tile)-.5;
  let edge=(.5-abs(a))*vec2f(1.,.6);
  let seam=smoothstep(.003,.022,min(edge.x,edge.y));
  let n=fb(q*28.+hash(id)*3.);
  let grain=noise(q*173.);
  let bump=vec2f(noise(q*64.),grain)-.5;
  let bevel=sign(a)*exp(-edge*81.)*.33;
  let normal=normalize(vec3f(bump*.158+bevel,1.).xzy);
  let light=bulb-p;
  let halfDir=normalize(normalize(light)-v.ray);
  let spec=pow(max(dot(normal,halfDir),.0),28.);
  let albedo=(.51+.28*n+.12*grain+.09*hash(id))*(.54+.46*seam);
  let atten=1./(.38+dot(light,light));
  let lit=tint*(.18*max(dot(normal,normalize(light)),0.)+.066+spec*.71)*atten;
  let base=mix(vec3f(.014,.013,.017),vec3f(.075,.069,.083)*albedo,inv(1.45,4.,length(q)));
  return mix(vec3f(0.),base,f.controls[3].x)+lit*albedo*inv(1.62,3.3,length(q));
}
fn sceneColor(c:vec3f,uv:vec2f)->vec4f{
  if(f.controls[3].x<.5){return display(c,uv);}
  let grade=1.-exp(-max(c,vec3f(0))*f.controls[0].x);
  return vec4f(grade*(1.-.56*dot(uv,uv)),1.);
}
fn projected(v:View,p:vec3f)->vec2f{
  let b=normalize(v.eye);
  let x=normalize(cross(vec3f(0.,1.,0.),b));
  let y=cross(b,x);
  return vec2f(dot(p,x),dot(p,y))*1.61/dot(v.eye-p,b);
}
fn streak(v:View,p:vec3f,delta:vec3f)->f32{
  let a=cross(p-v.eye,v.ray);
  let b=cross(delta,v.ray);
  return length(a-b*sat(dot(a,b)/max(.000001,dot(b,b))));
}
fn starburst(u:vec2f,color:vec3f,width:f32)->vec3f{
  let q=u/width;
  let a=glow(q.y,.0014)*glow(q.x,.145);
  let b=glow(q.y,.012)*glow(q.x,.055);
  return color*(a*2.1+b*.5+glow(length(q),.069)*.7)+vec3f(1.7)*glow(length(q),.012);
}
// Rotating chipped basalt: intersect an oriented box, slicing off a corner
// with an extra plane. Return entry distance, diffuse, rim, top face.
fn rubble(v:View,p:vec3f,s:vec3f,a:f32,light:vec3f)->vec4f{
  let m=rot(a);let n=rot(a*.61);
  var o=v.eye-p;var d=v.ray;var l=normalize(light-p);
  o=vec3f(m*o.xz,o.y).xzy;d=vec3f(m*d.xz,d.y).xzy;l=vec3f(m*l.xz,l.y).xzy;
  o=vec3f(n*o.xy,o.z);d=vec3f(n*d.xy,d.z);l=vec3f(n*l.xy,l.z);
  let invD=1./(d+vec3f(.000001));
  let a0=-o*invD;let ext=abs(invD)*s;
  let first=a0-ext;let last=a0+ext;
  let clip=normalize(vec3f(.72,.53,.51));
  let den=dot(clip,d);
  let plane=(.62*dot(clip,s)-dot(o,clip))/(den+.000001);
  let lo=max(max(first.x,first.y),first.z);
  let enter=max(lo,select(-10.,plane,den<0.));
  let leave=min(min(min(last.x,last.y),last.z),select(10.,plane,den>0.));
  if(enter>=leave){return vec4f(99.,0.,0.,0.);}
  let norm=select(-sign(d)*step(vec3f(lo),first),clip,enter>lo);
  return vec4f(enter,sat(dot(norm,l)),1.-abs(dot(norm,d)),abs(norm.y));
}
