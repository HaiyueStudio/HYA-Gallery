@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let v=camera(xy.xy,3.8,.31);
  let t=f.sizeTime.w/3.8;
  let on=smoothstep(.01,.22,t)*inv(.69,.985,t);
  let hue=vec3f(.012,.46,1.);
  var col=vec3f(0.);
  if(v.ray.y<-.0001){
    let p=v.eye-v.ray*((v.eye.y+.76)/v.ray.y);
    let r=length(p.xz);
    let ice=fb(p.xz*7.+noise(p.xz*4.)*.43);
    let rip=glow(r+.12*ice-t*4.,.036)*inv(.26,.52,t);
    col+=hue*(rip+glow(r,.74)*(.36+sq(ice)*1.21))*inv(1.47,2.,r);
  }
  let reach=length(cross(v.eye,v.ray));
  var nearest=10.;
  if(reach<1.73){
    for(var k=0;k<14;k++){
      let j=f32(k);
      let rnd=hash(vec2f(j,3.8));
      let row=select(1.,2.,k>5);
      let phi=j*TAU/select(5.,8.,k>5)+.34*rnd;
      let dir=vec3f(cos(phi),0.,sin(phi));
      let delay=.033*row+.084*rnd;
      let u=sat((t-delay)*6.);
      let spawn=(1.-pow(1.-u,4.))*inv(.67+.08*rnd,.99,t);
      if(spawn<.025){continue;}
      let lean=select(.154+.37*row+.29*rnd,.096,k==0);
      let up=normalize(vec3f(0.,1.,0.)+dir*lean);
      let base=vec3f(0.,-.75,0.)+dir*select(.205*row,0.,k==0);
      let h=spawn*select(1.59+.27*rnd-.39*row,1.79,k==0);
      let width=select(.205-.052*row+.05*rnd,.235,k==0)*sqrt(spawn);
      let hit=crystal(v,base,up,phi+.67,width,h,.63);
      if(hit.t1<=hit.t0 || hit.t0>nearest){continue;}
      nearest=hit.t0;
      let p=v.eye+nearest*v.ray;
      let n=normalize(hit.front);let back=normalize(hit.back);
      let rim=pow(sat(1.+dot(n,v.ray)),3.);
      let reflected=skylight(reflect(v.ray,n));
      let internal=reflect(refract(v.ray,n,.73),back);
      let depth=hit.t1-hit.t0;
      let height=dot(p-base,up)/h;
      let fractures=fb(vec2f(p.y*7.+p.x*3.,dot(p,dir)*9.));
      let veins=glow(fractures-.41,.024)+.43*glow(fractures-.61,.014);
      let light=mix(vec3f(.012,.032,.21),vec3f(.039,.89,1.33),height);
      let tint=mix(hue,vec3f(.53,.095,1.),rnd);
      col=light*(.067+.75*sq(fractures))+.38*reflected;
      col+=skylight(internal)*mix(light,tint,.32)*1.42;
      col+=vec3f(.45,.98,1.)*(.12*veins+.79*rim+1.46*glow(depth,.037));
      col+=hue*glow(height-.12,.24)*.64+vec3f(1.2)*glow(height-1.,.052);
      col+=vec3f(.41,.92,1.)*glow(p.y+1.1-3.4*fract(1.7*t),.033);
    }
  }
  if(nearest<10.){
    col+=vec3f(.16,.83,1.)*glow(length(v.eye+nearest*v.ray-vec3f(0.,-.62,0.)),.4);
  }
  col+=hue*glow(reach,.65)*.17;
  col+=sparkField(v,t,-.74,1.91,1.37,vec3f(.78,.93,1.))*1.5;
  return display(col*on,v.uv);
}
