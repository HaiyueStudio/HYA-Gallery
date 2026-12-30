// The launch gate lies in a world-space plane normal to the volley.
// Each projectile, ribbon, flash and impact uses its own clock.
fn gate(q:vec2f,t:f32)->vec3f{
  let r=length(q);
  let a=polarPhase(q);
  let shape=sector(rot(t*.64)*q,6.);
  let rosette=glow(dot(shape,vec2f(.866,.5))-.735,.006);
  let cut=glow(abs(shape.y)-.057,.003)*inv(.87,.94,r)*smoothstep(.63,.72,r);
  let dots=glow(fract(48.*a-t*2.)-.5,.082)*glow(r-.91,.028);
  return mint*(dendrite(rot(-t*.35)*q*1.36,.009)*.62+rosette+cut+glow(r-.961,.005)+dots)
       +polar*(glow(r-.84,.053)*.57+glow(r-.865,.008)+.15*glow(r,.55));
}
@fragment fn hy_fragment(@builtin(position) pix:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let a=rad(ctl(1));
  let dir=vec3f(cos(a),0.,sin(a));
  let v=longView(pix.xy,.22,dir,.86);
  let side=cross(dir,up);
  let origin=-dir*1.26+up*.15;
  let end=dir*1.11-up*.34;
  let last=.56+ctl(5)+.137*(ctl(2)-1.);
  let startup=smoothstep(.0,.49,t);
  let g=inv(last-ctl(5),last+.02,t)*startup;
  let gateAt=dot(origin-v.eye,dir)/(dot(v.ray,dir)+.000001);
  let aim=end+up*.12;
  var flash=0.;
  var light=vec3f(0.);var hit=vec4f(0.,0.,0.,99.);
  let cold=vec3f(.05,1.18,1.09);
  if(g>.001 && gateAt>0. && gateAt<10.){
    let p=v.eye+v.ray*gateAt-origin;
    let q=vec2f(dot(p,side),p.y)/((.4+.6*startup)*(ctl(4)+.21));
    if(length(q)<1.42){light+=gate(q,t)*g*sat(abs(dot(v.ray,dir))*4.)*.81;}
  }
  for(var j=0;j<7;j++){
    let i=f32(j);
    if(i>=ctl(2)){break;}
    let dt=t-.56-.137*i;
    let age=dt-ctl(5);
    let b=rand3(i+7.);
    let phi=(i/(ctl(2)-1.)-.5)*3.86;
    let root=origin+(side*sin(phi)+up*(cos(phi)-.42))*ctl(4);
    let dest=end+(side*(b.x-.5)+up*(b.z-.5))*.38;
    let path=dest-root;let len=length(path);let axis=path/len;
    let grow=smoothstep(-.49,-.16,t-.56-.051*i);
    let travel=sat(dt/ctl(5));
    let w=travel*(.52+.48*travel);
    let tip=root+axis*mix(.68*grow,len,w);
    let tail=tip-axis*.56*grow;
    let fade=inv(.0,.12,age);
    let wake=smoothstep(0.,.12,dt)*inv(.03,.47,age);
    let blast=transient(age,.025,9.);
    flash+=blast;
    let accent=mix(cold,polar,b.z);
    if(grow>.001 && fade>.001){
      let spear=gem(v,tail,axis,.56*grow,.087*grow*fade,4.*t+i,.94,.07,accent);
      if(spear.w<hit.w){hit=spear;}
      let back=gem(v,tail,-axis,.34*grow,.087*grow*fade,-4.*t-i,.94,.03,accent);
      if(back.w<hit.w){hit=back;}
      let fork=normalize(cross(axis,side));
      for(var k=0;k<2;k++){
        let spur=normalize(-axis+select(.34,-.34,k==0)*fork);
        let fin=gem(v,tail,spur,.29*grow,.039*grow*fade,t+i,.97,.26,cold);
        if(fin.w<hit.w){hit=fin;}
      }
      let dist=streak(v,tip,axis*.78*grow);
      light+=accent*(glow(dist,.063)*.21+glow(dist,.011)*.41)*grow*fade;
      light+=lens(v.uv-projected(v,tip),mint)*(.17+.23*travel)*grow*fade;
    }
    if(wake>0.){
      let travelDist=length(tip-root);
      let dist=streak(v,tip,tip-root);
      if(dist<.48){
        let crossD=cross(axis,v.ray);
        let s=clamp(dot(cross(v.eye-root,v.ray),crossD)/max(.0001,dot(crossD,crossD)),0.,travelDist);
        let center=root+s*axis;
        let phase=15.*s-t*13.+i;
        let wing=normalize(cross(axis,up));
        let high=cross(wing,axis);
        let band=(wing*cos(phase)+high*sin(phase))*(.044+.057*sin(s*3.1));
        let fog=fb(vec2f(s*3.1-t*1.9,dist*12.+i));
        let power=inv(.17,.44,dist)*wake*smoothstep(.0,.65,s)*inv(0.,.43,age+(len-s)*.12);
        light+=power*(accent*(glow(dist,.057)*.65+glow(dist,.15)*fog*ctl(6))
               +frost*(glow(dist,.009)*1.5+glow(length(cross(center+band-v.eye,v.ray)),.009)));
      }
    }
    light+=starburst(v.uv-projected(v,dest),accent,1.4)*blast;
    if(age>0. && age<.85){
      for(var k=0;k<22;k++){
        let r=rand3(i*37.3+f32(k));
        let velocity=normalize(r-.5)*(1.+r.x*2.21)-axis*.51+up*.67;
        let pos=dest+velocity*age-up*sq(age)*2.42;
        let d=streak(v,pos,velocity*(.011+.041*r.y));
        light+=mix(accent,frost,r.z)*glow(d,.002+.006*r.y)*inv(.09,.32+.46*r.z,age)*ctl(7);
      }
    }
  }
  var c=iceFloor(v,-.73,aim,polar*flash*.92+cold*g*.14);
  let p=floorPoint(v,-.73);
  let d=length(p.xz-end.xz);
  let age=t-last;
  let field=smoothstep(.56+ctl(5),.79+ctl(5),t)*inv(.18,1.,age);
  if(d<1.45){
    let cracks=fractures(p.xz*5.4);
    c+=inv(.83,1.45,d)*field*glow(d,.57)*(cold*glow(cracks.x,.027)+polar*.38);
    c+=mint*glow(d-1.61*age,.026)*transient(age,.062,4.);
  }
  c+=mix(polar,mint,.45)*mistVolume(v,end,vec3f(.96,.84,.79),t,11.)*field*ctl(6)*.95;
  c+=flurry(v,origin-up*.81,t,.75,1.92,.65,cold)*g;
  if(hit.w<10.){c=hit.xyz;}
  c+=iceDust(v,origin,vec2f(.39,.47),t,.67,-.73)*g;
  c+=iceDust(v,end,vec2f(.45,.48),t,-.38,-.73)*field;
  c+=light+debris(v,end,up*.8-dir*.88,age,1.2,cold);
  let envelope=smoothstep(0.,.085,t)*inv(2.96,3.24,t);
  if(envelope<1.){c=mix(iceFloor(v,-.73,up,vec3f(0.)),c,envelope);}
  return sceneColor(c,v.uv);
}
