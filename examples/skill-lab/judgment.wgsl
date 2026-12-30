// Endpoints are locked, so each leader strikes the intended socket.
// The return stroke walks a new channel before the afterglow cools.
fn channel(start:vec3f,end:vec3f,s:f32,k:f32,amp:f32)->vec3f{
  let q=vec2f(s,k);
  let a=vec3f(noise(q*6.),noise(q*7.+9.),noise(q*5.+7.));
  let b=vec3f(noise(q*14.+.53),noise(q*21.+4.),noise(q*16.+8.));
  let d=vec3f(noise(q*43.+1.),noise(q*64.+2.),noise(q*46.+3.));
  let grain=rand3(floor(s*111.)+k);
  let shape=sin(s*3.14159265);
  return mix(start,end,s)+amp*shape*((a-.5)+(b-.5)*.54+(d-.5)*.25+(grain-.5)*.077);
}
fn filament(v:View,start:vec3f,end:vec3f,k:f32,amp:f32,width:f32,steps:i32,extent:f32)->vec2f{
  // The four noise octaves displace a point by at most 1.62*amp.
  // Reject the enclosing capsule before sampling a branching channel.
  let distanceToAxis=streak(v,end,end-start);
  let limit=amp*1.63;
  if(distanceToAxis>limit+width*28.){return vec2f(0.);}
  var prev=start;
  var nearest=10.;var thickness=0.;
  for(var i=1;i<=steps;i++){
    let s=f32(i)/f32(steps);
    let p=channel(start,end,min(s,extent),k,amp);
    let d=streak(v,p,p-prev);
    if(d<nearest){nearest=d;thickness=width*(1.12-.46*s);}
    prev=p;
    if(s>=extent){break;}
  }
  return vec2f(glow(nearest,thickness),glow(nearest,thickness*5.1))*inv(limit+width*17.,limit+width*28.,distanceToAxis);
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let dt=t-.77;let age=max(0.,dt);
  let flash=transient(dt+.012,.023,9.7)+.54*transient(dt-.263,.021,16.);
  let v=frame(xy.xy+flash*vec2f(3.*cos(t*149.),6.*sin(t*103.)),.31);
  let seed=select(1.62,6.31,dt>.225);
  let tint=vec3f(.37,.26,1.);
  let electric=vec3f(.54,.79,1.);
  let white=vec3f(.89,.94,1.);
  let start=vec3f(2.11*tan(rad(ctl(1))),1.88,.13);
  let site=vec3f(0.,-.66,0.);
  let charge=smoothstep(.07,.74,t)*inv(.704,.816,t);
  let groundPt=floorPoint(v,-.67);
  var col=floorLit(v,-.67,site+vec3f(0.,.45,0.),tint*(.93*charge+3.27*flash));
  let d=length(groundPt.xz);
  let a=atan2(groundPt.z,groundPt.x);
  let rad1=ctl(4);
  let n=fb(groundPt.xz*5.7);
  let sigma=glow(d-(1.-charge)*.7-.28,.018);
  let ticks=glow(fract(a*36./TAU)-.5,.068);
  col+=tint*charge*(sigma*(.48+n)+ticks*glow(d-.69,.071)+glow(d,.34)*.61);
  let ring=age*rad1*2.83;
  let dust=glow(d+.16*(n-.48)-ring,.072)*inv(.19,.66,age)*smoothstep(.0,.076,age);
  col+=electric*dust*sq(n)*3.92;
  let current=transient(dt+.125,.131,6.4)+.87*transient(dt-.227,.036,8.3);
  if(current>.008){
    let progress=sat((dt+.12)*8.7);
    let beam=filament(v,start,site,seed,.54,.012*ctl(5),102,progress);
    col+=(white*beam.x*7.21+electric*beam.y*1.65+tint*glow(length(cross(site-v.eye,v.ray)),.59)*.4)*current;
    for(var i=0;i<17;i++){
      if(f32(i)>=ctl(2)){break;}
      let k=f32(i);let b=rand3(k+.33);
      let along=.26+.59*b.z;
      if(progress<along){continue;}
      let root=channel(start,site,along,seed,.54);
      let tip=root+vec3f((b.x-.5)*1.76,-.18-.76*b.y,(b.z-.5)*1.35);
      let strike=vec3f(tip.x,max(site.y,tip.y),tip.z);
      let branch=k*1.47+.15;
      let small=filament(v,root,strike,branch,.174,.0039*ctl(5),39,sat((progress-along)*6.));
      let stem=channel(root,strike,.51,branch,.174);
      let bud=stem+vec3f(.53*(b.z-.5),-.34*b.x,b.y*.3);
      let fork=filament(v,stem,bud,branch+21.,.083,.0025*ctl(5),15,1.);
      col+=tint*(fork.x+.23*fork.y)*1.36*current;
      col+=current*(electric*small.x*2.9+tint*small.y*.53)*(.23+.75*b.y);
    }
  }
  if(dt>0.){
    // Ground-hugging leaders persist after the cloud channel goes dark.
    for(var i=0;i<12;i++){
      let k=f32(i);let b=rand3(k+.63);
      if(age>.96*b.z+.67){continue;}
      let end=site+vec3f(wind(k*2.4)*rad1*(.58+.69*b.y),.005).xzy;
      let near=filament(v,site,end,k+.41,.13,.0029*ctl(5),38,sat(age*(4.+3.*b.x)));
      col+=(electric*near.x*1.89+tint*near.y*.38)*inv(.21,.96*b.z+.67,age);
    }
    let haze=mistVolume(v,site+vec3f(0.,.18+age*.41,0.),vec3f(1.28,.72,.93)*(.43+age*.64),t*.91,.79);
    col+=ctl(6)*haze*(tint*flash*2.1+vec3f(.34,.33,.44)*inv(.4,1.53,age));
    col+=shower(v,site,vec3f(0.,1.7,0.),age,1.58,3.14,ctl(7)*98.,electric);
    col+=shower(v,site,vec3f(.0,1.36,.0),age-.27,1.16,3.28,ctl(7)*43.,white);
  }
  if(dt>0. && dt<1.16){
    for(var j=0;j<42;j++){
      let b=rand3(f32(j)+17.8);
      let u=age-.12*b.z;
      let y=u*(3.67*b.x-4.13*u);
      if(y<0. || u<0.){continue;}
      let piece=site+vec3f(wind(2.41*f32(j))*(.07+b.z*.24+u*(1.+1.56*b.z)),y).xzy;
      let size=.005+sq(b.y)*.028;
      if(length(cross(piece-v.eye,v.ray))<size*1.61){
        let stone=splinter(v,piece,size*vec3f(1.,.53,.7),u*8.+b.x*4.,site+vec3f(0.,.2,0.));
        if(stone.x<8.){col=vec3f(.018,.022,.043)+electric*sq(stone.y)*(.14+flash*1.74);}
      }
    }
  }
  col+=starburst(v.uv-projected(v,site),electric,1.36)*flash*1.34;
  col+=starburst(v.uv-projected(v,site),tint,.72)*charge;
  return sceneColor(col,v.uv);
}