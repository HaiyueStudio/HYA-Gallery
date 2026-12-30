// A rolling, cooling fireball. Accumulate emission and transmittance along
// a ray in world space. Large eddies move with the rising gas.
fn vapor(p:vec3f)->f32{
  let i=floor(p);let x=fract(p);let s=x*x*(3.-2.*x);
  let k=i.xy+vec2f(37.,17.)*i.z;
  let a=mix(hash(k),hash(k+vec2f(1.,0.)),s.x);
  let b=mix(hash(k+vec2f(0.,1.)),hash(k+1.),s.x);
  let q=k+vec2f(37.,17.);
  let c=mix(hash(q),hash(q+vec2f(1.,0.)),s.x);
  let d=mix(hash(q+vec2f(0.,1.)),hash(q+1.),s.x);
  return mix(mix(a,b,s.y),mix(c,d,s.y),s.z);
}
fn plume(p:vec3f)->f32{
  var q=p;var d=0.;var w=.55;
  for(var i=0;i<4;i++){
    d+=w*abs(2.*vapor(q)-1.);
    q=q.zxy*2.13+vec3f(.16,2.7,.85);w*=.54;
  }
  return d;
}
