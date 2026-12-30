// Front-to-back integration of a turbulent funnel with three wound currents.
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w/3.65;
  let v=camera(xy.xy,3.65,.14);
  let phase=TAU*t;
  let on=smoothstep(.02,.23,t)*inv(.68,1.,t);
  let hue=vec3f(.054,.38,.94);
  var col=vec3f(0.);
  var transmission=1.;
  let bounds=span(v,1.75);
  let ds=(bounds.y-bounds.x)/70.;
  let jitter=hash(floor(xy.xy));
  for(var j=0;j<70;j++){
    let p=v.eye+v.ray*(bounds.x+(f32(j)+jitter)*ds);
    let h=p.y*.54+.51;
    if(h<0. || h>1.){continue;}
    let motion=vec2f(sin(h*4.+phase),cos(h*5.+phase))*(.05+.14*h);
    let d=p.xz-motion;
    let taper=(.12+.77*h*h)*(.3+.7*on);
    let r=length(d);
    if(r>taper+.44){continue;}
    let a=atan2(d.y,d.x)-phase*3.-h*16.+r*2.;
    let u=vec2f(cos(a),sin(a));
    let n=fb(u*2.8+vec2f(h*7.,r*4.)-phase);
    let radial=r-taper-.21*(n-.45);
    let jet=sin(a*3.+n*2.3);
    let fade=smoothstep(.0,.17,h)*inv(.84,1.,h)*inv(.21,.44,r-taper);
    let haze=glow(radial,.082)*sq(n)*1.51;
    let thread=glow(radial+.074*jet,.019)*smoothstep(-.27,1.,jet);
    let spark=glow(radial-.095,.011)*pow(sat(n*1.37),6.);
    let tint=mix(hue,vec3f(.068,1.,.91),h);
    let smoke=mix(vec3f(.052,.039,.32),tint,.71*n);
    let c=haze*smoke+thread*tint*1.65+spark*vec3f(.7,.85,1.)*1.7;
    let core=glow(r,.029)*(.32+.68*sq(sin(15.*phase)));
    col+=(c+vec3f(.37,.3,.86)*core)*transmission*ds*11.*fade;
    transmission*=exp(-ds*(haze+thread)*5.6*fade);
  }
  col+=ground(v,-.91,.75,hue,t)*transmission;
  col+=sparkField(v,t,-.86,1.72,.94,hue)*.9;
  return display(col*on,v.uv);
}
