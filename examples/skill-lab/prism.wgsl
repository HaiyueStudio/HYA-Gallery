// Clip a ray against a hexagonal prism and its six crown facets.
// Each crystal has a local frame, a growth delay and independent lean.
struct Facets { t0:f32,t1:f32,front:vec3f,back:vec3f }
fn crystal(v:View,base:vec3f,axis:vec3f,turn:f32,w:f32,h:f32,slope:f32)->Facets {
  let x=normalize(cross(axis,vec3f(sin(turn),0.,cos(turn))));
  let z=cross(axis,x);
  let offset=v.eye-base;
  var lo=0.;var hi=10.;
  var front=vec3f(0.);var back=vec3f(0.);
  for(var k=0;k<13;k++){
    let a=f32(k)*TAU/6.;
    let side=x*cos(a)+z*sin(a);
    var n=side+axis*.015;
    var limit=w;
    if(k>=6){n=side+axis*slope;limit=h*slope;}
    if(k==12){n=-axis;limit=0.;}
    let den=dot(n,v.ray);
    let dist=limit-dot(n,offset);
    if(abs(den)<.000001){
      if(dist<0.){return Facets(10.,0.,front,back);}
      continue;
    }
    let u=dist/den;
    if(den<0. && u>lo){lo=u;front=n;}
    if(den>0. && u<hi){hi=u;back=n;}
    if(lo>hi){break;}
  }
  return Facets(lo,hi,front,back);
}
fn skylight(d:vec3f)->vec3f{
  let y=d.y+.35*d.z;
  let strip=glow(y-.47,.074)+.65*glow(d.x+.59,.064)+.29*glow(y+.45,.046);
  return vec3f(.086,.24,.49)*(.6+y)+vec3f(.67,.8,1.)*strip*1.48;
}
