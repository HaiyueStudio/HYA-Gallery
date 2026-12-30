// A petal follows an inclined quadratic surface. Solve both intersections,
// including the concave back face. Golden edges pick up the heart light.
fn petal(v:View,axis:vec2f,r:f32,h:f32,bend:f32,base:f32,w:f32)->vec4f{
  let ox=dot(axis,v.eye.xz)/r;let dx=dot(axis,v.ray.xz)/r;
  let a=bend*dx*dx;
  let b=dx*(h+2.*bend*ox)-v.ray.y;
  let c=base+h*ox+bend*ox*ox-v.eye.y;
  let disc=b*b-4.*a*c;
  if(disc<0.){return vec4f(99.);}
  let root=sqrt(disc);
  for(var j=0;j<2;j++){
    let s=select((-b+select(-root,root,j==1))/(2.*a+.00000001),-c/(b+.000001),abs(a)<.000005);
    if(s<1.7 || s>6.5){continue;}
    let p=v.eye+v.ray*s;
    let u=dot(p.xz,axis)/r;
    if(u<=.017 || u>=1.){continue;}
    let tip=pow(max(0.,sin(3.14159*u)),.72);
    let width=w*tip*(.84+.24*u);
    let off=dot(p.xz,vec2f(-axis.y,axis.x));
    let z=abs(off)/width;
    if(z<1.){return vec4f(s,u,z,off);}
  }
  return vec4f(99.);
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let v=frame(xy.xy,.49);
  let fade=inv(2.84,4.14,t);
  let on=fade*smoothstep(.02,.74,t);
  let turn=t*ctl(4);
  let radius=ctl(2);let layers=ctl(1);
  let floorY=-.53;
  let heart=vec3f(0.,floorY+.41,0.);
  let pink=vec3f(1.,.081,.29);
  let mint=vec3f(.076,.84,.72);
  let gold=vec3f(1.,.638,.19);
  let p=floorPoint(v,floorY);
  let a=atan2(p.z,p.x)+turn*.11;
  let r=length(p.xz)/radius;
  let pulse=on*exp(-abs(t-1.43)*3.7);
  var col=floorLit(v,floorY,heart,pink*on*.68+gold*pulse);
  if(r<2.){
    let d1=circle(r,.99+.13*cos(8.*a),.005)+circle(r,.99+.13*sin(8.*a),.005);
    let d2=circle(r,1.18,.004)+circle(r,.82,.002);
    let dots=glow(fract(a*48./TAU)-.5,.12)*circle(r,1.105,.015);
    let wave=glow(r-1.56*fract(t*.61),.038)*sin(3.14159*fract(t*.61));
    let velvet=fb(rot(turn*.21)*p.xz*6.);
    col+=(mint*(d1*.47+d2*.61+wave*.25)+gold*(dots+.12*d1)+pink*glow(r,.65)*velvet)*on*inv(1.51,2.,r);
  }
  var nearest=10.;var solid=vec3f(0.);
  var outer=vec3f(0.);
  for(var j=0;j<4;j++){
    let k=f32(j);
    if(k>=layers){break;}
    let count=10.-k;
    let progress=smoothstep(.17+k*.14,1.24+k*.21,t)*inv(3.+k*.064,4.07,t);
    let rotation=turn*(.41+.09*k)+k*1.45;
    let emergence=.14+.86*progress;
    let ringR=radius*(1.-.172*k)*emergence;
    for(var i=0;i<10;i++){
      let lane=f32(i);if(lane>=count){break;}
      let theta=TAU*lane/count+rotation;
      let dir=wind(theta);
      let h=.33-.60*progress+k*.108;
      let bend=(.53+.117*k+.054*sin(theta*3.+2.*t))*(.28+.72*progress);
      let base=floorY+.078+.076*k;
      let hit=petal(v,dir,ringR,h,bend,base,radius*(.235-.029*k)*emergence);
      if(hit.x<nearest){
        nearest=hit.x;
        let u=hit.y;let z=hit.z;
        let grain=fb(vec2f(u*3.,hit.w*33.+k*7.));
        let vein=glow(fract(z*4.1-u*1.33+grain*.68)-.5,.081);
        let rim=glow(z-.987,.037)+.64*glow(u-.965,.029);
        let ribs=glow(z,.049)*.47+vein*.174;
        let hue=mix(vec3f(.381,.012,.093),vec3f(1.39,.34,.48),u);
        solid=hue*(.32+.61*grain+.71*z*z+.15*k)+gold*(rim*2.16+ribs+.44*sq(1.-u));
        solid+=vec3f(.89,.51,.44)*pow(u,9.)+pink*pulse;
      }
      let point=vec3f(dir*ringR,base+h+bend).xzy;
      let d=length(cross(point-v.eye,v.ray));
      outer+=progress*(gold*glow(d,.009)*1.74+pink*glow(d,.065)*.47);
    }
  }
  if(nearest<9.){col=mix(col,solid+col*.38,on);}
  col+=outer*on;
  let core=length(cross(v.ray,heart-v.eye));
  col+=starburst(v.uv-projected(v,heart),gold,.68)*on*(.27+pulse);
  col+=gold*glow(core,.23)*on*.39;
  let dust=mistVolume(v,heart,vec3f(1.34,.55,1.34),t*.37,7.);
  col+=dust*ctl(6)*on*vec3f(.36,.11,.29);
  // Curved translucent rays rise through the bloom.
  for(var j=0;j<17;j++){
    let b=rand3(f32(j)+19.);
    let a1=TAU*b.x-turn*.27;
    let root=heart+vec3f(wind(a1)*radius*(.24+.48*b.y),-.21).xzy;
    let ray=vec3f(.12*sin(a1),ctl(5)*(.33+b.z),.09*cos(a1));
    let age=fract(.47*t+b.y);
    let pos=root+ray*age;
    let d=streak(v,pos,ray*age);
    let glint=length(cross(pos-v.eye,v.ray));
    col+=on*sq(sin(age*3.14159))*(gold*glow(glint,.009)*1.19+pink*glow(d,.009)*.31+gold*glow(d,.057)*.091);
  }
  for(var i=0;i<94;i++){
    let k=f32(i);if(k>=ctl(7)*62.){break;}
    let b=rand3(k+12.7);
    let life=fract(t*.44+b.y);
    let dir=wind(b.z*TAU-turn-life*1.1);
    let center=vec3f(dir*(.57+.68*b.x)*radius,floorY+ctl(5)*life).xzy;
    let d=length(cross(center-v.eye,v.ray));
    if(d<.11){
      let q=rot(k+t*2.)*(v.uv-projected(v,center));
      let flap=abs(sin(k+t*4.));
      let size=.009+.009*b.x;
      let leaf=abs(q.y+.004*cos(q.x/size*3.))/size;
      let ellipse=length(vec2f(q.x/size,leaf/(.13+.34*flap)));
      let tint=mix(gold,pink,b.x);
      let gleam=glow(d,.005)*2.14+glow(d,.034)*.15;
      col+=(tint*(inv(.61,1.,ellipse)*(.37+flap)+gleam))*on*sin(life*3.14159);
    }
  }
  return sceneColor(col,v.uv);
}