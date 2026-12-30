// Both intersections with the sphere are shaded. A traveling shock crosses
// the cells by spherical distance from the point of contact.
fn impactNormal()->vec3f{
  let a=f.controls[1].x;
  let b=f.controls[2].x;
  return vec3f(sin(a)*cos(b),sin(b),cos(a)*cos(b));
}
fn layer(n:vec3f,ray:vec3f,u:f32,clock:f32)->vec4f{
  let a=polarPhase(n.xz);
  let uv=vec2f(a*24.+clock*2.,asin(clamp(n.y,-1.,1.))*3.82);
  let size=vec2f(1.,1.73205);
  let x=fract(uv/size+.5)*size-size*.5;
  let y=fract(uv/size)*size-size*.5;
  let q=select(x,y,dot(y,y)<dot(x,x));
  let center=uv-q;
  let hex=max(abs(q.x),dot(abs(q),vec2f(.5,.866)));
  let edge=inv(.41,.498,hex);
  let rnd=hash(vec2f(fract(round(center.x*2.)/48.)*24.,round(center.y*2./1.73205))+.16);
  let rim=1.-abs(dot(n,ray));
  let hit=impactNormal();
  let d=acos(clamp(dot(n,hit),-1.,1.));
  let wave=glow(d-4.3*u,.124);
  let wake=glow(d-4.3*u+.46,.33);
  let bright=pow(rim,2.6)+wave*1.92+.3*wake;
  let hue=mix(vec3f(.013,.14,.66),vec3f(.07,.98,.91),.52*bright+.12);
  let blink=glow(fract(rnd+.53*clock)-.5,.067);
  let glass=vec3f(.24,.68,1.)*(.046+.32*blink+.7*wave)*(.22+.78*rnd);
  let bands=circle(hex,.446,.012)*(.32+bright*1.18)+circle(hex,.328,.008)*blink;
  let tint=glass*edge+hue*(bands+.46*bright)+vec3f(.3,.57,.97)*pow(rim,6.);
  return vec4f(tint*inv(.95,1.,abs(n.y)),.12+.73*rim);
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w/3.5;
  let v=camera(xy.xy,3.5,.22);
  let s=smoothstep(.012,.18,t)*inv(.75,.99,t);
  let hit=impactNormal();
  let u=t-.226;
  let radius=.98*(.52+.48*s)+.054*sin(u*63.)*exp(-abs(u)*14.);
  let bounds=span(v,radius);
  let hue=vec3f(.036,.41,.93);
  var c=ground(v,-.85,.68,hue,t);
  let d=length(cross(v.ray,v.eye));
  let flash=length(cross(v.ray,v.eye-hit*radius));
  if(bounds.y>bounds.x){
    let front=layer((v.eye+bounds.x*v.ray)/radius,v.ray,u,t);
    let back=layer((v.eye+bounds.y*v.ray)/radius,v.ray,u,t);
    c=front.rgb+(c+.38*back.rgb)*(1.-front.a);
  }
  c+=hue*glow(d-radius,.038)*.65;
  let visible=smoothstep(-.3,.27,dot(hit,normalize(v.eye)));
  let impact=exp(-abs(u)*21.)*(.19+.81*visible);
  let axis=normalize(cross(hit,select(vec3f(0.,1.,0.),vec3f(1.,0.,0.),abs(hit.y)>.9)));
  let up=cross(hit,axis);
  if(u>0. && u<.22){
    for(var j=0;j<19;j++){
      let k=f32(j);
      let rand=hash(vec2f(k,8.7));
      let tangent=axis*sin(2.4*k)+up*cos(2.4*k);
      let vel=hit*(.4+1.4*rand)+tangent*(.97+1.86*rand);
      let pt=hit*radius+vel*u;
      let d=cross(v.ray,pt-v.eye);
      let dv=cross(v.ray,vel);
      let len=clamp(dot(d,dv)/max(dot(dv,dv),.0001),0.,min(u,.025));
      c+=vec3f(.44,.94,1.4)*glow(length(d-len*dv),.006)*visible*inv(.043,.22,u);
    }
  }
  c+=vec3f(.5,.88,1.)*glow(flash,.1)*impact*4.;
  c+=sparkField(v,t,-.86,1.75,.77,hue);
  return display(c*s,v.uv);
}
