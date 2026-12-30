// Tangent and radial coordinates on a ring of faceted double-edged swords.
fn sword(p:vec3f)->f32{
  let w=.05*smoothstep(-.61,-.39,p.y)*inv(.19,.284,p.y)+.001;
  let body=max(max(abs(p.x)-w,(abs(p.x)/w+abs(p.z)/.017-1.)*min(w,.017)*.87),max(-.61-p.y,p.y-.26));
  let grip=max(length(p.xz)-.017,abs(p.y-.36)-.127);
  let guard=max(max(abs(p.x)-.155,abs(p.y-.24-.41*abs(p.x))-.018),abs(p.z)-.027);
  let stone=(dot(abs(p-vec3f(0.,.493,0.)),vec3f(1.,.68,1.))-.042)*.65;
  return min(min(grip,stone),min(guard,body));
}
fn orbit(p:vec3f,a:f32)->vec3f{
  let arc=TAU/9.;
  let phi=polarPhase(p.xz)*TAU;
  let sector=round((phi-a)/arc);
  let coord=rot(-sector*arc-a)*p.xz;
  let y=p.y+.125+.113*sin(a*3.+sector*arc*2.);
  let q=vec3f(coord.y,y,coord.x-.868+.12*y);
  return q;
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let v=camera(xy.xy,4.4,.34);
  let t=f.sizeTime.w/4.4;
  let activeTime=smoothstep(.04,.22,t)*inv(.76,.975,t);
  let a=TAU*t;
  let hue=vec3f(.07,.61,1.);
  let gold=vec3f(1.,.55,.09);
  var col=ground(v,-.796,1.08,hue,t)*.91;
  let bounds=span(v,1.46);
  var travel=bounds.x;
  var scatter=vec3f(0.);
  var nearest=.7;
  for(var i=0;i<80;i++){
    if(travel>=bounds.y){break;}
    var p=v.eye+travel*v.ray;
    p.y-=(1.-activeTime)*.56;
    let center=vec3f(rot(a-.58)*p.xz,p.y).xzy/1.72+vec3f(0.,-.097,0.);
    let q=orbit(p,a);
    let d1=sword(center)*1.72;
    let d2=sword(q);
    let d=min(d1,d2);
    let main=d1<d2;
    let light=select(hue,gold,main);
    let stepLen=clamp(d*.81,.001,.133);
    let local=select(q.xyz,center,main);
    if(d<.32){
      scatter+=light*stepLen*glow(d,.029)*2.8*inv(.15,.32,d)*inv(.22,.53,local.y);
      nearest=min(nearest,d);
    }
    if(d<.0014){
      let facet=smoothstep(.008,.038,abs(local.x));
      let handle=local.y>.205;
      let inset=smoothstep(.006,.012,abs(local.x));
      let runes=glow(abs(fract(local.y*7.5)-.5)+abs(local.x)*18.-.28,.045)*inv(-.23,.17,local.y);
      let metal=select(mix(light*.5,vec3f(1.7,2.3,2.9),facet),gold*1.6,handle);
      let ridge=glow(local.x,.005);
      col=metal*(.58+.35*sign(local.x*local.z))+light*(.17+ridge);
      if(!handle){
        let channel=vec3f(.012,.042,.11)+light*(.116+3.*runes);
        col=mix(channel,col,max(inset,smoothstep(.38,.45,abs(local.y))));
        col+=light*glow(local.y+.44-.076*sin(a*2.)+.88*abs(local.x),.015)*3.;
      }
      let jewel=glow(length(local.xy-vec2f(0.,.235)),.026);
      col+=vec3f(.24,1.,1.)*jewel*1.65;
      if(local.y>.29 && local.y<.47){col*=.2+.27*step(.48,fract(local.y*41.));}
      break;
    }
    travel+=stepLen;
  }
  // Small contact flashes travel along the outer circle.
  if(v.ray.y<-.01){
    let p=v.eye-v.ray*((v.eye.y+.79)/v.ray.y);
    let q=orbit(p,a);
    let d=length(q.xz);
    col+=hue*glow(d,.045)*1.7*activeTime;
    col+=gold*glow(length(p.xz),.122)*activeTime;
  }
  col+=scatter*.98+hue*glow(nearest,.007)*.33;
  col+=sparkField(v,t,-.77,1.82,.97,vec3f(.54,.93,1.));
  col+=gold*glow(length(cross(v.eye,v.ray)),.24)*.27;
  return display(col*smoothstep(.0,.14,t)*inv(.81,.99,t),v.uv);
}
