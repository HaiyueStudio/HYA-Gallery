// Spherical event horizon with gravitational ray deflection and a rotating
// annulus. Integrate crossings along the bent ray, front to back.
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  var v=camera(xy.xy,5.8,.22);
  // Ease back when looking down on the disk so both rims stay in frame.
  let back=normalize(v.eye);
  let viewAngle=abs(dot(back,vec3f(-.23,.973,0.)));
  v.ray=normalize(v.ray+.386*smoothstep(.36,.94,viewAngle)*back);
  let t=f.sizeTime.w/5.8;let a=TAU*t;
  let on=smoothstep(0.,.135,t)*inv(.86,1.,t);
  let R=.405*(.13+.87*on);
  let closest=length(cross(v.eye,v.ray));
  if(closest>2.24){return vec4f(0);}
  let field=select(vec2f(polarPhase(v.ray.xz)*TAU,asin(v.ray.y)),v.ray.xz,abs(back.y)>.74);
  let tilt=rot(-.237+.073*sin(a));
  let v0=v.eye+v.ray*2.03;
  var p=vec3f(tilt*v0.xy,v0.z);
  var ray=vec3f(tilt*v.ray.xy,v.ray.z);
  var col=vec3f(0.);
  var depth=1.;
  var swallowed=0.;
  var near=4.;
  for(var i=0;i<64;i++){
    let r=length(p);near=min(near,r);
    if(r<R*.83){swallowed=1.;break;}
    let dt=clamp(r*.105,.032,.156);
    // A transverse force turns the ray more sharply near the core.
    ray=normalize(ray-.39*R*dt*p/(r*r*r+.001));
    let next=p+ray*dt;
    let h=abs(p.y);
    if(p.y*next.y<=0. || h<.068){
      let seg=clamp(-p.y/(ray.y+.00001),.12*dt,.88*dt);
      let q=p+ray*seg;
      let rad=length(q.xz)/(.35+.65*on);
      let ang=atan2(q.z,q.x);
      let theta=ang-a*2.+3.*log(rad+.017);
      let st=vec2f(cos(theta),sin(theta));
      let grain=fb(st*3.7+rad*11.);
      let dust=fb(vec2f(sin(theta)*4.+rad*45.,cos(theta)*3.+rad*7.)+grain*2.);
      let fall=smoothstep(.455,.61,rad)*inv(1.16,1.99,rad+.235*grain);
      // Integrate the vertical falloff over each step to avoid banding.
      let w=.005+.011*grain;
      let spine=select(glow(q.y,w)*dt/w,
        abs(atan(next.y/w)-atan(p.y/w))/max(.0001,abs(ray.y)),abs(ray.y)>.001);
      let thin=pow(.1+dust,3.);
      let flux=fall*spine*(.027+thin*.82);
      let hot=vec3f(1.,.355,.068);
      let edge=vec3f(.59,.10,.037);
      let temperature=mix(hot,edge,smoothstep(.61,1.54,rad));
      let doppler=1.-.58*dot(normalize(vec2f(-q.z,q.x)),ray.xz);
      col+=depth*flux*doppler*(temperature+vec3f(1.,.76,.47)*sq(thin)*2.4);
      depth*=exp(-flux*.77);
    }
    p=next;
    if(dot(ray,p)>0. && r>2.75){break;}
  }
  let ring=closest-1.247*R;
  let rim=glow(ring,.006)+.52*glow(ring,.034)+.13*glow(ring,.14);
  let space=vec3f(.21,.046,.027)*glow(closest,.85)*inv(1.75,2.21,closest);
  col+=depth*((1.-swallowed)*space+vec3f(.97,.44,.115)*rim*1.42);
  col+=vec3f(.93,.28,.055)*glow(near-R,.035)*.3*(1.-swallowed);
  let sky=field*67.+.15*vec2f(cos(a),sin(a));
  let stars=pow(hash(floor(sky)),14.)*glow(length(fract(sky)-.5),.067);
  col+=vec3f(.79,.76,1.)*stars*depth*(1.-swallowed)*inv(1.76,2.19,closest);
  col+=vec3f(.76,.28,.065)*glow(closest-1.225*R,.0025)*depth*2.3;
  col+=vec3f(.5,.23,.075)*glow(v.uv.y+.22*v.uv.x,.004)*glow(v.uv.x,.42)*inv(.53,.69,abs(v.uv.x))*(1.-swallowed);
  var c=display(col*on,v.uv);
  let alpha=max(c.a,on*swallowed);
  c=vec4f(c.rgb*c.a/max(.00001,alpha),alpha);
  return c;
}
