// A compact local-space material shared by the five winter spells.
// Use the gap between the nearest cell boundaries as a fracture mask.
const polar=vec3f(.055,.51,1.48);
const mint=vec3f(.26,1.13,1.45);
const frost=vec3f(.79,1.34,1.63);
const violet=vec3f(.49,.27,1.52);
const up=vec3f(0.,1.,0.);
fn fractures(p:vec2f)->vec3f{
  let q=floor(p);let a=fract(p);
  var first=8.;var second=8.;var seed=0.;
  for(var j=0;j<9;j++){
    let b=vec2f(f32(j%3),f32(j/3))-1.;
    let r=vec2f(hash(q+b),hash(q+b+8.15));
    let u=b+.1+r*.8-a;
    let l=dot(u,u);
    if(l<first){second=first;first=l;seed=r.x;}
    else{second=min(second,l);}
  }
  return vec3f(sqrt(second)-sqrt(first),seed,first);
}
fn beamDist(q:vec2f,a:vec2f,b:vec2f)->f32{
  let s=b-a;
  return length(q-a-s*sat(dot(q-a,s)/max(dot(s,s),.000001)));
}
fn sector(q:vec2f,n:f32)->vec2f{
  let w=TAU/n;
  return wind(abs(fract(polarPhase(q)*n+.5)-.5)*w)*length(q);
}
// Fold one bough and its paired barbules into a sixfold dendrite.
fn dendrite(p:vec2f,w:f32)->f32{
  let q=sector(p,6.);
  let a=beamDist(q,vec2f(.05,0.),vec2f(.96,0.));
  let b=beamDist(q,vec2f(.46,0.),vec2f(.696,.258));
  let c=beamDist(q,vec2f(.62,0.),vec2f(.827,.18));
  let d=beamDist(q,vec2f(.765,0.),vec2f(.893,.102));
  let e=beamDist(q,vec2f(.52,.07),vec2f(.527,.207));
  let g=beamDist(q,vec2f(.28,0.),vec2f(.39,.211));
  let h=beamDist(q,vec2f(.39,.211),vec2f(.33,.19));
  let i=beamDist(q,vec2f(.186,0.),vec2f(.28,.157));
  return glow(min(a,min(b,c)),w)+glow(min(min(d,e),min(g,min(h,i))),w*.68);
}
fn glitter(p:vec2f,s:f32)->f32{
  let q=abs(p)/max(.0001,s);
  return glow(length(q),.018)*.42+glow(q.x,.0014)*glow(q.y,.035)+glow(q.y,.0016)*glow(q.x,.025);
}
fn skydome(r:vec3f)->vec3f{
  let y=dot(r,vec3f(-.34,.89,.26));
  return polar*(.04+.24*sat(y)) + violet*glow(y+.47,.08)*.38
    + frost*(glow(y-.52,.048)*.87+glow(r.x+.27,.075)*.39);
}
// Clip against a tapered shaft and asymmetric crown. Track the second
// entrance plane to get bright, thin bevels without a screen-space filter.
fn gem(v:View,o:vec3f,axis:vec3f,h:f32,w:f32,roll:f32,cap:f32,heat:f32,tone:vec3f)->vec4f{
  let delta=o-v.eye;
  if(length(cross(delta+axis*h*.5,v.ray))>h*.5+w*1.36 || w<.0003){return vec4f(0.,0.,0.,99.);}
  let x=normalize(cross(axis,select(up,vec3f(1.,0.,0.),abs(axis.y)>.94)));
  let z=cross(axis,x);
  var lo=0.;var hi=10.;var alt=0.;
  var N=up;var B=up;
  for(var j=0;j<13;j++){
    let a=f32(j%6)*TAU/6.+roll;
    var n=x*cos(a)+z*sin(a);
    var maxD=w;
    if(j<6){n+=axis*.19*w/h;}
    else{
      let slope=(1.+.19*sin(a*2.7))*w/(cap*h);
      maxD=h*slope;
      n+=axis*slope;
    }
    if(j==12){n=-axis;maxD=0.;}
    let den=dot(n,v.ray);
    let u=(maxD+dot(n,delta))/(den+select(-.0000001,.0000001,den>=0.));
    if(den<0.){
      if(u>lo){alt=lo;lo=u;N=n;}else{alt=max(alt,u);}
    }else if(u<hi){hi=u;B=n;}
    if(lo>=hi){return vec4f(0.,0.,0.,99.);}
  }
  let n=normalize(N);
  let p=v.ray*lo-delta;
  let back=p+refract(v.ray,n,.756)*min(hi-lo,2.3*w);
  let y=dot(p,axis)/h;
  let uv=vec2f(dot(p,x)+.62*dot(p,z),dot(p,axis));
  let core=vec2f(dot(back,x)-.31*dot(back,z),dot(back,axis));
  let chips=fractures((core+uv*.24)*vec2f(10.,6.)+roll+noise(uv*19.)*.26);
  let micro=fractures((core+uv*.53)*vec2f(26.,18.)+roll);
  let mottled=fb(uv*vec2f(26.,6.)+roll);
  let stripe=fb(vec2f(core.x*68.,core.y*5.)+mottled);
  let sheen=skydome(reflect(v.ray,n));
  let reflected=skydome(reflect(refract(v.ray,n,.75),normalize(B)));
  let rim=pow(sat(1.+dot(n,v.ray)),3.);
  let edge=glow(hi-lo,.017)+glow(lo-alt,.009);
  let vein=(glow(chips.x,.018)+.37*glow(micro.x,.026))*smoothstep(.34,.73,mottled);
  let body=exp(-max(0.,hi-lo)*5.);
  let streaks=glow(stripe-.68,.045)*smoothstep(.52,.87,mottled);
  var c=mix(vec3f(.012,.036,.21),tone,.06+sq(chips.y)*.15);
  c+=tone*(.07+sq(stripe)*.33+streaks*.52)*(.56+body);
  c+=reflected*(.25+.76*chips.y)*(.15+body);
  let facets=.17+.83*sq(sat(.39+.53*n.x+.35*n.y+.29*chips.y));
  c*=facets*vec3f(.52,.89,1.46);
  c+=vec3f(.01,.08,.38)*glow(y-.3,.41);
  c+=sheen*(.105+rim*.67)+frost*(vein*.6+edge*.83+rim*.42);
  c+=tone*(.065+heat)*(.09+glow(y,.109)+.62*glow(y-.89,.18));
  c+=frost*(glow(y-.98,.08)*.81+glow(y-.66+heat*.47,.021)*.35);
  return vec4f(c,lo);
}
fn flurry(v:View,origin:vec3f,time:f32,radius:f32,height:f32,swirl:f32,tint:vec3f)->vec3f{
  var c=vec3f(0.);
  for(var j=0;j<138;j++){
    let i=f32(j);
    if(i>=92.*ctl(7)){break;}
    let r=rand3(i+2.81);
    let life=fract(r.z+time*(.25+.31*r.y));
    let a=r.x*TAU+swirl*time*(.63+r.z*.52)+life*.54;
    let pt=origin+vec3f(wind(a)*radius*(.26+.98*r.y),height*life).xzy;
    let q=v.uv-projected(v,pt);
    if(dot(q,q)>.004){continue;}
    let twinkle=pow(abs(sin(4.*time+i*4.13)),8.);
    let s=.17+sq(r.x)*.53;
    let weight=inv(.019,.061,length(q))*smoothstep(0.,.21,life)*inv(.65,1.,life);
    let sparkle=glitter(rot(a*.62)*q,s*twinkle+.08);
    c+=weight*(tint*glow(length(q),.0012+s*.0032)*(.46+twinkle*1.5)+frost*sparkle*twinkle*1.13);
  }
  return c;
}
// Secondary fracture pieces follow ballistic paths and rotate independently.
fn debris(v:View,center:vec3f,velocity:vec3f,t:f32,size:f32,tone:vec3f)->vec3f{
  var c=vec3f(0.);
  if(t<0. || t>1.32){return c;}
  for(var j=0;j<51;j++){
    let i=f32(j);
    if(i>=34.*ctl(7)){break;}
    let r=rand3(i+91.);
    let age=t-.09*r.y;
    if(age<=0. || age>.55+.65*r.x){continue;}
    let vel=velocity+normalize(r-.5)*(.72+1.61*r.z);
    let pos=center+age*vel-up*sq(age)*1.6;
    let s=size*(.45+1.34*sq(r.y))*smoothstep(0.,.035,age)*inv(.28,.55+.65*r.x,age);
    if(length(cross(pos-v.eye,v.ray))>.192*s || pos.y<-.82){continue;}
    let piece=splinter(v,pos,s*vec3f(.034,.103,.032),i+age*(3.+9.*r.z),center+up*.53);
    if(piece.x<10.){c+=(tone*(.085+.51*piece.y)+frost*(.52*piece.z*piece.z+.71*piece.w))*min(1.,s*3.);}
  }
  return c;
}
fn iceFloor(v:View,level:f32,source:vec3f,tint:vec3f)->vec3f{
  if(ctl(3)<.5){return vec3f(0.);}
  if(v.ray.y>=-.0001){return air(v)+vec3f(.014,.013,.017);}
  let p=floorPoint(v,level);
  let d=length(p.xz-source.xz);
  return air(v)+paving(p,v,source,tint)+tint*glow(d,.56)*.08;
}

// A fine secondary layer of drifting snow across the front of the spell.
// Taper both the cell boundaries and the overall footprint.
fn iceDust(v:View,p:vec3f,scale:vec2f,t:f32,spin:f32,level:f32)->vec3f{
  let q=(v.uv-projected(v,p))/scale;
  let d=length(q);
  if(d>1. || ctl(7)<=0.){return vec3f(0.);}
  var light=vec3f(0.);
  for(var j=0;j<3;j++){
    let i=f32(j);
    let depth=dot(p-v.eye,normalize(-v.eye))+.38*(i-1.);
    let pos3=v.eye+v.ray*(depth/dot(v.ray,normalize(-v.eye)));
    let above=smoothstep(level-.05,level+.16,pos3.y);
    let uv=rot(t*spin*(.64+.23*i)+i*.73)*q*(8.+i*6.)+vec2f(.45*i,-1.74)*t;
    let id=floor(uv);
    let pos=fract(uv)-.5;
    let u=hash(id+6.4);
    let phase=hash(id+18.71);
    let center=vec2f(u-.5,phase-.5)*.75;
    let flicker=sq(sin(t*3.4+phase*31.));
    let dist=length(pos-center);
    let flake=glow(dist,.019+.022*flicker)*inv(.05,.12,dist);
    light+=mix(polar,frost,u)*(.18+.94*flicker)*flake*above*smoothstep(.12,.68,hash(id+2.76));
  }
  return light*ctl(7)*inv(.48,1.,d);
}

// Widen the framing only when a long attack runs along the short
// axis of the viewport or the camera is close to one end.
fn longView(xy:vec2f,elevation:f32,heading:vec3f,amount:f32)->View{
  let v=frame(xy,elevation);
  let back=normalize(v.eye);
  let y=normalize(up-back*back.y);
  let vertical=abs(dot(y,heading));
  let endOn=abs(dot(back,heading));
  let pullback=amount*(.32*smoothstep(.12,.75,vertical)+.183*smoothstep(.31,.91,endOn));
  return View(v.eye*(1.+pullback),v.ray,v.uv);
}
