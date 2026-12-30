// HYA frame-uniforms-v1. Height-normalized coordinates. Straight alpha.
struct Frame {
  sizeTime: vec4f, clock: vec4f, pointer: vec4f, date: vec4f,
  inputs: array<vec4f,4>, inputTime: vec4f, controls: array<vec4f,8>
}
@group(0) @binding(0) var<uniform> f: Frame;
@vertex fn hy_vertex(@builtin(vertex_index) i:u32) -> @builtin(position) vec4f {
  let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));return vec4f(p[i],0,1);
}
fn sat(x:f32)->f32{return clamp(x,0.,1.);}
fn inv(a:f32,b:f32,x:f32)->f32{return 1.-smoothstep(a,b,x);}
fn rot(a:f32)->mat2x2f{return mat2x2f(cos(a),sin(a),-sin(a),cos(a));}
fn sq(x:f32)->f32{return x*x;}
fn hash(p:vec2f)->f32{
  var a=fract(p.xyx*vec3f(.1031,.103,.0973));
  a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
fn noise(p:vec2f)->f32{
  let cell=floor(p);let x=fract(p);let s=x*x*(3.-2.*x);
  return mix(mix(hash(cell),hash(cell+vec2f(1,0)),s.x),mix(hash(cell+vec2f(0,1)),hash(cell+1.),s.x),s.y);
}
fn fb(p:vec2f)->f32{
  var q=p;var v=0.;var a=.53;
  for(var i=0;i<5;i++){v+=noise(q)*a;q=mat2x2f(1.66,1.28,-1.28,1.66)*q+7.;a*=.49;}
  return v;
}
fn glow(d:f32,r:f32)->f32{return 1./(1.+sq(d/r));}
fn lens(p:vec2f,tint:vec3f)->vec3f{
  let d=length(p);
  let a=rot(-.17)*p;
  let s=glow(a.y,.0016)*glow(a.x,.097)+glow(a.x,.0011)*glow(a.y,.034);
  return tint*(glow(d,.077)*.42+glow(d,.022)*1.8+s*2.9)+vec3f(glow(d,.009)*4.);
}
fn display(col:vec3f,p:vec2f)->vec4f{
  let edge=inv(.71,.88,abs(p.x))*inv(.4,.497,abs(p.y))*inv(.82,1.19,length(p*vec2f(1.,1.74)));
  let c=1.-exp(-max(col,vec3f(0))*f.controls[0].x);
  let a=max(c.r,max(c.g,c.b));
  return vec4f(c/max(.002,a),a*edge);
}
