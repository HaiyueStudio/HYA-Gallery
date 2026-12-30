// A two-level snow seal. Branches write outwards, the six satellite
// gems rise together and a pressure ring races beyond the inscription.
fn inscription(q:vec2f,t:f32,turn:f32,wave:f32)->vec3f{
  let r=length(q);
  let a=polarPhase(q)*TAU;
  let p=rot(turn)*q;
  let spoke=sector(p,6.);
  let shape=sector(rot(-turn)*q,12.);
  let outer=sector(rot(turn*.56)*q,36.);
  let hex=dot(spoke,vec2f(.866025,.5));
  let ring=glow(r-.854,.003)+glow(r-.816,.002)+glow(r-.318,.005);
  let diamonds=glow(abs(shape.x-.918)+abs(shape.y)*.64-.066,.004);
  let scales=glow(abs(outer.x-1.036)+abs(outer.y)*.77-.043,.0045);
  let runes=glow(fract(96.*(a-turn)/TAU)-.5,.097)*glow(r-.785,.016);
  let arms=dendrite(p*1.19,.0078);
  let trail=dendrite(p*1.19,.034);
  let frameLight=glow(hex-.68,.004)*smoothstep(.075,.19,spoke.y)+glow(hex-.218,.006);
  let corona=glow(r-.84,.166)*(.54+.26*cos(12.*(a-turn)+t));
  return (mint*(arms*1.31+ring*.58+runes*.56)+violet*(diamonds+scales*.83+trail*.55+corona*.46)
    +frost*frameLight*.58+vec3f(.82,.39,.92)*glow(r-1.,.003))*(.75+1.5*glow(r-wave,.078));
}
@fragment fn hy_fragment(@builtin(position) pix:vec4f)->@location(0) vec4f{
  let v=frame(pix.xy,.79);
  let t=f.sizeTime.w;
  let age=t-ctl(5);
  let level=-.137;
  let o=up*level;
  let charge=sat(t/ctl(5));
  let size=ctl(1)*(.76+.24*smoothstep(.0,.72,charge));
  let turn=ctl(2)*(.78*t+.47*smoothstep(.0,.76,age));
  let power=smoothstep(.0,.39,charge)*inv(.98,2.08,age);
  let wave=charge*1.47;
  let pulse=transient(age,.038,4.);
  let strength=transient(age,.15,1.84);
  let tint=mix(violet,mint,.43);
  var c=iceFloor(v,level,o+up*.39,tint*(.26+.84*pulse)*power);
  let p=floorPoint(v,level)-o;
  let q=p.xz/size;
  let r=length(q);
  if(r<2.54){
    let n=fb(p.xz*4.1+vec2f(0.,t*.13));
    let facets=fractures(p.xz*5.17+noise(p.xz*6.25)*.36);
    let ice=glow(facets.x,.023)*(.24+n)+sq(n);
    let fade=inv(1.21,1.99,r);
    c+=tint*ice*fade*inv(.0,1.4,r)*power*.53;
    c+=inscription(q,t,turn,wave)*inv(wave,wave+.083,r)*power;
    c+=violet*glow(r-wave,.025)*power*.56*inv(.99,1.47,wave);
    let front=1.53*(1.-exp(-max(0.,age)*3.51));
    let shock=glow(r-front,.013)+.88*glow(r-front+.072,.052);
    c+=fade*(frost*shock+mint*glow(r-front+.18,.21)*n*2.4)*strength*1.08;
    c+=polar*ice*strength*.43*inv(front-.12,front,r)*fade;
  }
  var shine=vec3f(0.);
  var closest=vec4f(0.,0.,0.,99.);
  for(var j=0;j<6;j++){
    let i=f32(j);
    let reach=smoothstep(.51,.91,charge)*inv(.71,1.52,age);
    let origin=o+vec3f(wind(TAU*i/6.-turn)*size*.84,0.).xzy;
    let high=ctl(4)*(.17+.037*sin(t*3.+i)+.56*strength)*reach;
    let center=origin+up*high;
    let h=reach*size*.139;
    if(h>.001){
      let a=gem(v,center,up,h,.44*h,i+t*1.46,.94,.12,violet);
      let b=gem(v,center,-up,h*.83,.44*h,-i-t*1.46,.94,.19,mint);
      if(a.w<closest.w){closest=a;}
      if(b.w<closest.w){closest=b;}
      let d=streak(v,center+up*high*.81,up*high*1.81);
      shine+=reach*tint*(glow(d,.008)*.79+glow(d,.051)*.46)*(.56+strength);
      shine+=glitter(v.uv-projected(v,center+up*h),.87)*frost*reach;
    }
  }
  if(closest.w<10.){c=closest.xyz;}
  let d=length(cross(o-v.eye,v.ray));
  let high=ctl(4)*(.12*power+strength*1.45);
  let range=streak(v,o+up*high,up*high);
  let veil=mistVolume(v,o+up*.21,vec3f(size*1.51,.52,size*1.53),t,21.);
  c+=shine+veil*ctl(6)*tint*power*(.124+.41*strength);
  c+=tint*glow(range,.11)*power*(.32+.61*strength)+frost*glow(range,.019)*strength;
  c+=frost*glow(d,.19)*pulse*.71+starburst(v.uv-projected(v,o),tint,2.43)*pulse;
  c+=flurry(v,o,t,size*1.12,ctl(4)*1.4,-ctl(2),tint)*power;
  c+=iceDust(v,o,vec2f(.69,.49),t,ctl(2),level)*power;
  c+=shower(v,o,up*1.4,age,1.53,1.1,91.*ctl(7),frost);
  let envelope=smoothstep(0.,.085,t)*inv(3.58,3.86,t);
  if(envelope<1.){c=mix(iceFloor(v,level,up,vec3f(0.)),c,envelope);}
  return sceneColor(c,v.uv);
}
