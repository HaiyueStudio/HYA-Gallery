// Use angular distance from the contact normal for both sides of the shell.
// Fractures propagate over the sphere, including around the silhouette.
fn shell(n:vec3f,rd:vec3f,contact:vec3f,t:f32,dt:f32,face:f32)->vec4f{
  let angle=acos(clamp(dot(contact,n),-1.,1.));
  let right=normalize(cross(up,contact));
  let along=cross(contact,right);
  let uv=vec2f(dot(n,right),dot(n,along));
  let q=uv*(angle/max(.0001,length(uv)));
  let edge=1.-abs(dot(rd,n));
  let noiseUV=vec2f(n.x+n.z*.54,n.y-.42*n.z);
  let m=fb(noiseUV*4.62);
  let detail=fb(noiseUV*16.7+m*3.7);
  let jitter=noise(q*12.7)*.24+noise(q*41.)*.116;
  let cracks=fractures(q*2.75+jitter);
  let lines=fractures(q*8.12+detail*.68);
  let onset=dt-angle*.167;
  let split=dt-.62;
  let sheet=inv(.0,.18,split-.18*angle-.2*cracks.y);
  let melt=smoothstep(.0,.31,t-.33*(n.y+1.)-.15*m);
  let coverage=sheet*melt;
  let hit=smoothstep(.0,.089,onset);
  let wave=glow(onset-.034,.028)*smoothstep(.0,.03,dt)*inv(.27,.59,dt);
  let refl=reflect(rd,n);
  let fringing=sq(sat(edge));
  let rim=pow(sat(edge),5.);
  let ice=glow(cracks.x,.016+.031*hit);
  let frostLine=glow(lines.x,.024)*smoothstep(.4,.73,m);
  let etch=dendrite(q*1.24,.008)*inv(.73,.81,angle);
  let spokes=glow(fract(11.*polarPhase(q)+.37*jitter+.29*noise(q*3.4))-.5,.024)*inv(.41,1.42,angle);
  let belt=abs(n.y+.34);
  let ornament=sector(vec2f(n.x,n.z),24.);
  let barb=glow(belt+ornament.y*.56-.076,.005);
  let internal=glow(belt-.086,.004)+barb;
  let tone=mix(polar,violet,.24+.58*cracks.y);
  let blue=vec3f(.012,.128,.59);
  var c=blue*(.18+.59*m+sq(detail)*.38)+skydome(refl)*(.068+.45*fringing);
  c+=polar*(.86*fringing+.16*internal+etch*.53);
  c+=mint*(ice*.38+frostLine)*(.14+detail*fringing);
  c+=frost*(rim*1.68+glow(edge-.66,.072)*.22);
  let frozen=mix(tone,mint,detail)*(.15+.55*sq(cracks.y));
  c+=hit*(frozen+frost*(ice*.93+spokes+frostLine*.46))*inv(1.91,3.,angle);
  c+=wave*(frost*(.18+ice)+polar*.53)+frost*glow(angle,.16)*hit;
  c+=mint*glow(split-angle*.18-.2*cracks.y,.042)*(.23+.52*m)*hit;
  c+=frost*glow(t-.33*(n.y+1.)-.15*m-.12,.042)*.51;
  return vec4f(c*coverage*face,coverage);
}
@fragment fn hy_fragment(@builtin(position) pix:vec4f)->@location(0) vec4f{
  let v=frame(pix.xy,.24);
  let t=f.sizeTime.w;
  let dt=t-ctl(5);
  let a=rad(ctl(1));let b=rad(ctl(4));
  let normal=vec3f(sin(a)*cos(b),sin(b),cos(a)*cos(b));
  let r=ctl(2);
  let contact=normal*r;
  let split=dt-.62;
  let live=smoothstep(.0,.63,t)*inv(.35,1.17,split);
  let blast=transient(dt,.025,8.);
  let burst=transient(split,.035,5.);
  let level=-r*.87;
  var c=iceFloor(v,level,contact*.42,polar*(live+blast+burst));
  let p=floorPoint(v,level);
  let radius=length(p.xz)/r;
  if(radius<2.4){
    let cracks=fractures(p.xz*6.3+noise(p.xz*8.)*.41);
    let frostPatch=live*inv(.52,1.34,radius)*(.19+glow(cracks.x,.028));
    c+=polar*frostPatch+mint*live*(glow(radius-.51,.027)+.48*glow(radius-.78,.012));
    c+=mint*burst*glow(radius-.57-split*3.,.043);
  }
  let segment=span(v,r);
  let lateral=length(cross(v.eye,v.ray));
  if(segment.y>segment.x){
    let near=(v.eye+v.ray*segment.x)/r;
    let far=(v.eye+v.ray*segment.y)/r;
    let front=shell(near,v.ray,normal,t,dt,1.);
    let back=shell(far,-v.ray,normal,t,dt,.38);
    c=(c+back.xyz)*(1.-.68*front.w)+front.xyz;
  }
  let ring=smoothstep(.17,.74,t)*inv(.04,.62,split);
  c+=polar*ring*glow(lateral-r,.069)*.36;
  c+=frost*glow(lateral-r,.009)*ring*.73;
  let center=contact*(1.+.15*max(0.,dt));
  let light=v.uv-projected(v,center);
  let fog=mistVolume(v,up*(level+.11),vec3f(1.6,.41,1.35),t,7.3);
  c+=polar*fog*live*ctl(6);
  c+=iceDust(v,vec3f(0.),vec2f(.64,.48),t,.31,level)*(burst+live*.51);
  c+=starburst(light,mint,1.72)*(blast+.46*burst);
  c+=flurry(v,up*level,t,r*1.16,r*1.93,.48,mint)*live;
  c+=shower(v,contact,normal*.8,dt,1.33,1.92,55.*ctl(7),mint);
  c+=debris(v,contact,normal*.57+up*.61,split,1.17,polar);
  // Plates break away from their original positions on the sphere.
  if(split>0.){
    for(var j=0;j<48;j++){
      let i=f32(j);
      let b3=rand3(i+37.);
      let axis=normalize(b3-.5);
      let age=split-.18*acos(clamp(dot(axis,normal),-1.,1.))-.2*b3.x;
      if(age<0. || age>1.){continue;}
      let point=axis*(r+age*(.75+b3.y))+up*(age*.88-sq(age)*2.78);
      let s=inv(.12,.62+b3.y*.36,age)*smoothstep(0.,.08,age);
      if(s<.001 || point.y<level || length(cross(point-v.eye,v.ray))>.31*s){continue;}
      let dims=vec3f(.106,.174,.054)*(.46+b3.x*.81)*s;
      let piece=splinter(v,point,dims,9.*age+i,contact);
      if(piece.x<10.){
        let u=(v.eye+v.ray*piece.x-point)/dims;
        let textureUV=vec2f(u.x+.4*u.z,u.y-.2*u.z);
        let n=fb(textureUV*2.7+i);
        let chip=fractures(textureUV*1.6+i);
        let shade=polar*(.28+piece.y+.42*n)+mint*sq(n)+frost*(piece.w+sq(piece.z)+.48*glow(chip.x,.033));
        c=mix(c,shade,s*(.44+.34*n));
      }
      c+=glow(length(cross(point-v.eye,v.ray)),dims.x)*mint*.24*s*inv(.12,.3,length(cross(point-v.eye,v.ray))/s);
    }
  }
  let envelope=smoothstep(0.,.085,t)*inv(3.30,3.58,t);
  if(envelope<1.){c=mix(iceFloor(v,level,up,vec3f(0.)),c,envelope);}
  return sceneColor(c,v.uv);
}
