
const TAU=6.28318530718;
struct View{eye:vec3f,ray:vec3f,uv:vec2f}
fn camera(xy:vec2f,period:f32,pitch:f32)->View{
  let uv=(xy-f.sizeTime.xy*.5)/f.sizeTime.y*vec2f(1.,-1.);
  let phase=TAU*f.sizeTime.w/period;
  let a=mix(.42+.47*sin(phase),f.pointer.x,f.pointer.z);
  let b=mix(pitch+.09*cos(phase),f.pointer.y,f.pointer.z);
  let back=vec3f(cos(b)*sin(a),sin(b),cos(b)*cos(a));
  let right=vec3f(cos(a),0.,-sin(a));
  let up=cross(back,right);
  return View(4.3*back,normalize(right*uv.x+up*uv.y-back*1.61),uv);
}
fn span(v:View,r:f32)->vec2f{
  let along=dot(v.ray,-v.eye);
  let h=sqrt(max(0.,r*r-dot(v.eye,v.eye)+along*along));
  return vec2f(along-h,along+h);
}
fn circle(d:f32,r:f32,w:f32)->f32{return glow(d-r,w);}
fn polarPhase(z:vec2f)->f32{return atan2(z.y,z.x)/TAU;}
fn ground(v:View,y:f32,radius:f32,hue:vec3f,turn:f32)->vec3f{
  if(v.ray.y>=-.0001){return vec3f(0);}
  let p=v.eye+v.ray*((y-v.eye.y)/v.ray.y);
  let r=length(p.xz)/radius;
  if(r>2.){return vec3f(0);}
  let a=polarPhase(p.xz)+turn;
  let tick=fract(a*54.);
  let glyph=smoothstep(.6,.82,sin(a*TAU*9.));
  let ring=circle(r,1.,.0045)+circle(r,.803,.0025)+circle(r,.98,.0018);
  let marks=(.24+.64*glyph)*smoothstep(.81,.826,r)*inv(.92,.963,r)*glow(tick-.5,.081);
  let energy=sq(noise(p.xz*5.+turn*4.));
  return hue*((.39+.58*energy)*(marks+ring)+.58*glow(r,.49)+.19*circle(r,.86,.26))*inv(1.2,1.83,r);
}
fn sparkField(v:View,t:f32,base:f32,height:f32,radius:f32,hue:vec3f)->vec3f{
  var light=vec3f(0.);
  for(var j=0;j<35;j++){
    let k=f32(j);
    let rand=hash(vec2f(k,72.2));
    let age=fract(t*2.+rand*13.7);
    let phi=TAU*(rand+t+age*.27);
    let r=radius*(.39+hash(vec2f(4.,k))*.71);
    let pos=vec3f(r*cos(phi),base+age*height,r*sin(phi));
    let delta=pos-v.eye;
    let d=length(cross(delta,v.ray));
    let h=sin(age*3.14159);
    light+=hue*h*h*(glow(d,.003+.005*rand)+.15*glow(d,.022));
  }
  return light;
}
