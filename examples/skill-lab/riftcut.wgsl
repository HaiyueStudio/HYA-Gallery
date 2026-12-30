// Local x follows the tear, y is the lip, and z measures sheet depth.
fn crackShape(x:f32,time:f32)->f32{
  let field=vec2f(x*5.4,time*.83);
  return (fb(field)-.5)*.127+.037*sin(x*7.-time*2.);
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let angle=rad(ctl(1));let pull=ctl(4);
  let dt=t-.53;
  let burst=transient(dt,.014,9.);
  let collapse=transient(t-2.34,.043,7.);
  let shake=burst+collapse;
  let v=frame(xy.xy+vec2f(sin(t*97.),cos(t*161.))*shake*6.,.22);
  let a=vec3f(cos(angle),sin(angle),0.);
  let b=vec3f(-sin(angle),cos(angle),0.);
  let n=cross(a,b);
  let open=smoothstep(.47,.82,t)*inv(1.96,2.46,t);
  let life=smoothstep(.018,.41,t)*inv(2.24,2.57,t);
  let wide=ctl(2)*(.013+open*(.121+.02*sin(t*5.)));
  let floorY=-.89;
  let point=floorPoint(v,floorY);
  let red=vec3f(1.,.018,.094);
  let violet=vec3f(.372,.037,1.);
  let rose=vec3f(1.,.47,.63);
  let p=point.xz;
  var col=floorLit(v,floorY,vec3f(0.,-.21,.0),red*.53*life+violet*(burst+collapse));
  let shock=glow(length(p)-max(0.,t-2.34)*3.6,.037)*collapse;
  col+=red*shock;
  let den=dot(n,v.ray);
  let rayT=-dot(n,v.eye)/(den+.000001);
  let hit=v.eye+rayT*v.ray;
  let x=dot(a,hit);let y=dot(b,hit);
  let phase=(.43+1.23*smoothstep(.21,.67,t))*inv(2.24,2.64,t);
  let reach=1.23*min(1.,phase);
  let facing=abs(den);
  let mask=inv(reach*.71,reach+.0001,abs(x))*life*smoothstep(.02,.24,facing);
  var throat=0.;
  if(rayT>0. && mask>.0001){
    let ridge=crackShape(x,t);
    let q=y-ridge;
    let l=abs(q)-wide*mask;
    let uv=vec2f(x*3.,q*8.);
    let whorl=fb(uv+vec2f(-sign(x)*t*.71,t*.49));
    let fracture=(whorl-.45)*.13*open;
    let edge=l+fracture;
    let shade=mix(violet,red,.5+.5*sign(q));
    let worm=glow(edge,.008)+glow(edge*.84,.035)*.28;
    let gap=inv(-.019,.019,edge);
    throat=mask*gap;
    let grain=fb(uv*vec2f(1.46,1.)+whorl*4.81+t*.31);
    let fog=glow(edge,.225)*pow(sat(grain*1.16),3.);
    let fiber=glow(fract((edge+.086*grain)*14.)-.51,.067)*glow(edge,.115);
    let needle=pow(sat(grain*1.72),5.)*glow(edge+.014,.027);
    let rim=shade*(worm*2.11+fog*1.83+fiber*.51+needle*1.37);
    let light=rose*glow(edge,.004)*1.91;
    col+=mask*(rim+light);
    col*=1.-.96*throat*inv(-.044,.0,edge);
    let tiles=vec2f(x*21.+t*.32,q*39.+sin(x*5.));
    let stars=glow(length(fract(tiles)-.5),.064)*step(.78,hash(floor(tiles)));
    col+=throat*(violet*(.094+stars*1.83)+rose*glow(q,.002)*.65);
  }
  // Molten filaments roll underneath the lip. Their centers converge
  // toward the slit as the pressure pulse builds up.
  let core=streak(v,a*reach,2.*a*reach);
  col+=life*violet*glow(core,.27)*.14;
  col+=life*(red+rose)*glow(core,.006)*(.42+burst*4.)*(1.-throat);
  let age=max(0.,dt);
  for(var i=0;i<82;i++){
    let k=f32(i);if(k>=ctl(5)){break;}
    let seed=rand3(k+29.);
    let u=fract(t*.54*pull+seed.y);
    let radial=wind(seed.z*TAU+pull*age*1.79);
    let r=(.17+1.27*pow(1.-u,1.4))*open+.051;
    let along=(seed.x-.5)*1.93;
    let pos=along*a+radial.x*r*b+radial.y*r*n;
    if(pos.y<floorY || (dot(pos-v.eye,v.ray)>rayT && throat>.5)){continue;}
    let d=length(cross(v.ray,pos-v.eye));
    let w=(.007+.061*sq(seed.z))*life*sin(u*3.14159);
    if(d>w*1.78 || w<.002){continue;}
    let shard=splinter(v,pos,w*vec3f(.61,1.62,.39),k+u*3.4,-.3*pos);
    if(shard.x<8.){
      let hue=mix(violet,red,seed.z);
      col=vec3f(.016,.009,.027)+hue*(.052+pow(shard.y,5.)*1.35+pow(shard.z,5.)*1.2);
      col+=rose*(pow(shard.y,11.)*.41+shard.w*.41);
    }
  }
  for(var i=0;i<108;i++){
    let k=f32(i);if(k>=ctl(7)*72.){break;}
    let seed=rand3(k+83.);
    let u=fract(t*.791*pull+seed.y);
    let radial=wind(seed.z*TAU+age*pull*1.22);
    let dir=radial.x*b+radial.y*n;
    let pos=(seed.x-.5)*1.73*a+dir*((1.-u)*1.32+.11);
    let d=streak(v,pos,-dir*.093*u);
    col+=open*mix(violet,red,seed.z)*glow(d,.002+.005*seed.x)*sin(u*3.14159)*1.46;
  }
  for(var j=0;j<4;j++){
    let q=(f32(j)-1.5)*.54;
    let center=q*a+.23*sin(t*2.+q*3.2)*b;
    let mist=mistVolume(v,center,vec3f(.51,.66,.52),t*.5,q*21.1);
    col+=mix(violet,red,(q+1.)*.5)*mist*ctl(6)*life*(1.-throat)*.59;
  }
  col+=starburst(rot(-angle)*v.uv,rose,1.66)*(burst+1.27*collapse);
  col+=shower(v,vec3f(0.),vec3f(.0,.24,.0),t-2.33,2.26,1.,ctl(7)*89.,rose);
  let result=sceneColor(mix(air(v)+paving(point,v,vec3f(0.),vec3f(0.)),col,inv(2.83,3.12,t)),v.uv);
  let alpha=max(result.a,throat);
  return vec4f(result.rgb*result.a/max(.00001,alpha),alpha);
}