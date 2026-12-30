// Successive dueling cuts leave translucent ribbons on tilted planes.
// A much thinner inner bevel traces the leading edge.
fn ribbon(v:View,n:vec3f,center:vec3f,clock:f32,rad:f32,orientation:f32)->vec3f{
  if(clock<=0. || clock>.91){return vec3f(0.);}
  let x=normalize(cross(n,vec3f(0.,0.,1.)));let y=cross(n,x);
  let speed=1.-exp(-clock*9.);
  let head=orientation+5.61*speed;
  let denom=dot(n,v.ray);
  let h=dot(n,center-v.eye)/(denom+.00001);
  if(h<=0. || h>8.){return vec3f(0.);}
  let q=v.eye+v.ray*h-center;
  let a=atan2(dot(q,y),dot(q,x));
  let age=fract((head-a)/TAU)*TAU;
  let fade=inv(.25,.89,clock);
  let mask=inv(1.85,5.2,age+clock*1.8)*inv(5.6*speed,5.6*speed+.31,age);
  let width=(.025+.16*smoothstep(.04,2.9,age))*fade;
  let edge=length(q)-rad;
  let grain=noise(vec2f(age*1.74-clock*4.,edge*62.));
  let haze=glow(edge+width*.56,.009+width*.5)*(.27+1.31*grain);
  let aa=.0025/max(.17,abs(denom));
  let line=glow(edge,aa)*3.2+glow(edge+.022,aa*.59)*.64;
  let secondary=glow(edge+.12*grain,.005)*grain;
  let energy=(haze+line+secondary)*mask;
  let tint=vec3f(.33,.53,1.);
  let tip=center+rad*(x*cos(head)+y*sin(head));
  let flash=starburst(v.uv-projected(v,tip),tint,.55)*exp(-clock*7.)*3.;
  return (flash+mix(tint,vec3f(.81,.91,1.),sat(line)) *energy)*fade*smoothstep(.0,.023,clock);
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let hit=t-3.06;
  let blast=exp(-abs(hit)*13.);
  let v=camera(xy.xy+vec2f(sin(t*109.),cos(t*181.))*blast*3.6,4.85,.50);
  let floorY=-.22;
  let p=floorPoint(v,floorY);
  let r=length(p.xz);
  let a=atan2(p.z,p.x);
  let pale=vec3f(.56,.68,1.08);
  let blue=vec3f(.19,.29,.71);
  let on=smoothstep(.0,.46,t)*inv(3.69,4.79,t);
  let charge=exp(-abs(t-.46)*5.)+.27*on;
  let center=vec3f(0.,floorY+.16,0.);
  var col=paving(p,v,center+vec3f(0.,.32,0.),blue*(charge+.54*blast));
  let sweep=.16+1.47*smoothstep(.28,1.23,t);
  var cloud=0.;
  if(r<2.3){
    let warp=fb(p.xz*4.+t*.32);
    cloud=fb(rot(.24*t)*p.xz*4.7+warp*3.7);
    let veil=glow(cloud-.64,.077)*.21+pow(sat(cloud),3.);
    let fog=inv(sweep-.54,sweep+.16,r+.39*(warp-.4));
    let fissure=glow(cloud-.71,.014)*.35;
    col+=blue*(veil+fissure)*fog*on*(.85+blast*2.);
    let rim=glow(r-sweep,.008)*(.39+warp)*inv(1.,1.53,t);
    let tiers=(circle(r,.67,.006)+circle(r,.724,.0024)+circle(r,1.15,.006))*smoothstep(.18,.95,sin(a*4.+t*2.)+warp-.27);
    col+=pale*on*(rim+tiers*.57*smoothstep(.83,1.67,t));
    col+=pale*glow(r-hit*3.16,.024)*smoothstep(.03,.42,hit)*inv(.41,.66,hit);
  }
  var nearest=length(v.eye-p);
  var solid=vec3f(0.);var inside=false;
  var glints=vec3f(0.);
  let fade=inv(3.86,4.72,t);
  for(var j=0;j<6;j++){
    let k=f32(j);
    let angle=k*TAU/6.+.21;
    let radial=vec3f(cos(angle),0.,sin(angle));
    let tan=vec3f(-sin(angle),0.,cos(angle));
    let root=radial*1.095+vec3f(0.,floorY,0.);
    let age=t-.63-.111*k;
    let form=smoothstep(0.,.39,age)*fade;
    let flash=exp(-abs(age-.25)*11.)+blast;
    let d=length(root-p);
    let wave=glow(d-age*.94,.008)*inv(.27,.81,age);
    col+=pale*form*((.44+flash*2.)*glow(d,.165)*(.62+sq(cloud))+wave*.42);
    let arc=dot(p,tan);
    let line=dot(p-root,radial)+.56*sq(arc);
    col+=pale*form*glow(line,.005)*glow(arc,.31)*.67;
    if(form<.01){continue;}
    let foot=root+vec3f(0.,.06,0.);
    let beam=projected(v,foot);
    glints+=starburst(rot(k*.58)* (v.uv-beam),pale,.91)*flash*1.77;
    if(length(cross(v.eye-foot,v.ray))<.68){
      for(var i=0;i<11;i++){
        let ndx=f32(i);
        let seed=hash(vec2f(ndx,k+.7));
        let u=(ndx-5.)*.2;
        let shardNoise=hash(vec2f(k+.2,ndx));
        let fracture=hit-.28*shardNoise;
        if(fracture>0. && seed<.52){continue;}
        let base=root+tan*u*.328+radial*(.174*(shardNoise-.5)-.115*sq(u));
        let axis=normalize(radial*(.28+seed*.53)+tan*(u+.49*seed)+vec3f(0.,1.,0.));
        let h=(.13+.37*seed)*(.99-.49*abs(u))*form;
        let width=(.012+.033*seed)*form;
        let hull=crystal(v,base,axis,seed*TAU,width,h,.235);
        if(hull.t0>=hull.t1 || hull.t0>nearest){continue;}
        nearest=hull.t0;inside=true;
        let q=v.eye+v.ray*nearest;
        let norm=normalize(hull.front);
        let depth=hull.t1-nearest;
        let height=dot(q-base,axis)/max(.00001,h);
        let internal=skylight(reflect(refract(v.ray,norm,.75),normalize(hull.back)));
        let spec=skylight(reflect(v.ray,norm));
        let facets=pow(1.-sat(abs(dot(v.ray,norm))),3.);
        let vein=fb(q.xz*23.+q.y*14.);
        solid=vec3f(.017,.023,.046)+mix(pale,vec3f(.93),.45)*(spec*.71+internal*.31)*(.04+vein)*(.18+.97*shardNoise);
        solid+=pale*(glow(depth,.006)*.97+facets*.92+glow(1.-height,.081)*1.39+flash*.46);
        solid+=vec3f(.83,.88,1.)*(glow(vein-.61,.019)*.46+glow(height-.18,.026)*.29);
      }
    }
    // Crystalline spall: small glints follow ballistic paths after each hit.
    for(var i=0;i<29;i++){
      let n=f32(i);let seed=hash(vec2f(n,k));
      let u=select(age,hit,hit>0.)-.1*seed;
      let angle2=(seed+t*.045)*TAU;
      let mote=foot+vec3f(cos(angle2)*.28,fract(t*.27+seed*5.3)*.57,sin(angle2)*.32);
      let sparkle=pow(sat(sin(t*10.+n+k)),8.);
      glints+=pale*glow(length(cross(mote-v.eye,v.ray)),.0065)*sparkle*form;
      if(hit>.0 && u>0. && u<.72){
        let s=.003+.014*seed;
        let chip=foot+tan*(hash(vec2f(n,18.9))-.5)*.28+radial*(seed-.4)*2.57*u+tan*(hash(vec2f(n,k+8.))-.5)*1.83*u+
          vec3f(0.,u*(.53+2.56*hash(vec2f(n,9.3+k))-3.6*u),0.);
        if(chip.y>floorY && length(cross(chip-v.eye,v.ray))<s*1.24){
          let mesh=rubble(v,chip,s*vec3f(.3,.97,.46),k+13.*u,center);
          if(mesh.x<nearest){inside=true;nearest=mesh.x;solid=pale*(.13+mesh.y+mesh.z*1.71);}
        }
      }
      if(u<0. || u>1.){continue;}
      let vel=tan*(seed-.5)*1.61+radial*(hash(vec2f(k,21.+n))-.5)*1.59+vec3f(0.,.36+1.46*seed,0.);
      let pos=foot+vel*u-vec3f(0.,2.24*sq(u),0.);
      if(pos.y<floorY){continue;}
      let dl=streak(v,pos,(vel-vec3f(0.,4.48*u,0.))*.008);
      glints+=pale*glow(dl,.0025+.006*seed)*inv(.33,.92,u)*1.7;
    }
  }
  if(inside){col=solid+col*.29;}
  col+=glints+starburst(v.uv-projected(v,center),pale,1.21)*(charge+blast);
  col+=ribbon(v,normalize(vec3f(-.31,1.,.49)),center,t-1.31,1.036,-.64);
  col+=ribbon(v,normalize(vec3f(.51,1.,-.36)),center,t-1.67,.92,2.43);
  col+=ribbon(v,normalize(vec3f(.32,1.,.09)),center,t-1.98,1.23,.76);
  // Crossing lances leave their glints at the six radial contact points.
  for(var i=0;i<6;i++){
    let k=f32(i);
    let age=t-2.41-.063*k;
    if(age<0. || age>.69){continue;}
    let axis=k*TAU/6.+.21;
    let start=vec3f(cos(axis),0.,sin(axis))*1.09+vec3f(0.,floorY+.14,0.);
    let finish=vec3f(-sin(axis),.66+.36*sin(k*2.),cos(axis))*.86;
    let dir=normalize(finish-start);
    let dl=streak(v,start+dir*min(age*22.,3.3),dir*3.4);
    col+=pale*glow(dl,.0038)*inv(.08,.62,age)*2.45;
  }
  return sceneColor(col,v.uv);
}
