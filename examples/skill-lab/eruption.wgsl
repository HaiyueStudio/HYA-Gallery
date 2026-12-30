// The charge floats above the impact point. Ground fractures arrive before
// the descending core, then two impulses lift differently sized fragments.
fn seams(p:vec2f)->f32{
  let q=p*6.+noise(p*15.)*.37;
  var best=vec2f(8.);
  for(var j=-1;j<=1;j++){
    for(var i=-1;i<=1;i++){
      let k=floor(q)+vec2f(f32(i),f32(j));
      let off=k+vec2f(hash(k),hash(k+52.9))-q;
      let d=dot(off,off);
      best=vec2f(min(best.x,d),min(best.y,max(d,best.x)));
    }
  }
  return sqrt(best.y)-sqrt(best.x);
}
@fragment fn hy_fragment(@builtin(position) xy:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let dt=t-2.62;
  let impact=smoothstep(-.025,.031,dt)*exp(-max(0.,dt)*3.7);
  let offset=vec2f(sin(t*121.),cos(t*175.))*impact*6.;
  let v=camera(xy.xy+offset,5.5,.405);
  let floorY=-.44;
  let p=floorPoint(v,floorY);
  let r=length(p.xz);
  let a=atan2(p.z,p.x);
  let rise=smoothstep(.0,.51,t);
  let pre=rise*inv(2.49,2.71,t);
  let blast=max(dt,0.);
  let drop=sq(smoothstep(2.27,2.66,t));
  let sun=vec3f(0.,floorY+.99+.036*sin(t*6.)-.89*drop,0.);
  let hot=vec3f(1.,.355,.083);
  let ember=vec3f(1.,.174,.022);
  let glowLevel=pre*(.92+.076*sin(t*37.))+4.7*impact+inv(.19,1.,blast)*.15*rise;
  var col=paving(p,v,sun,hot*glowLevel*3.1);
  let glyph=smoothstep(.65,1.47,t)*inv(2.65,3.41,t);
  let burn=inv(1.05,2.87,blast)*smoothstep(1.72,2.65,t);
  if(r<2.1){
    let dist=seams(p.xz);
    let flicker=noise(p.xz*8.+t*.62);
    let cracks=(glow(dist,.026)+glow(dist,.122)*.22)*(.32+sq(flicker)*2.1);
    let mask=inv(.17,1.04,r+.21*(.6-flicker));
    let lava=cracks*burn*mask;
    col*=1.-mask*burn*.77;
    col+=hot*lava*(3.1+impact*4.6)+hot*glow(r,.22)*burn*.23;
    let edge=r+.012*noise(p.xz*20.+t);
    let ring=circle(edge,.76,.005)+circle(edge,.694,.0026)+circle(edge,.487,.004);
    let phase=(a+t*.125)/TAU;
    let spokes=glow(fract(phase*12.)-.5,.024)*circle(r,.598,.087);
    let ticks=glow(fract(phase*84.)-.5,.058)*circle(r,.67,.018);
    let runes=glow(abs(fract(phase*24.)-.5)+abs(r-.603)*5.4-.31,.03);
    let marks=(.18+.82*smoothstep(-.74,.52,sin(12.*a+t*1.5)))*(ticks+spokes+runes);
    let flame=fb(rot(t)*p.xz*6.);
    col+=hot*glyph*(ring+marks*1.42+circle(r,.76,.074)*sq(flame)*3.)*(.24+flicker);
    let wave=glow(r+flame*.26-blast*3.74,.056)*inv(.15,.58,blast)*smoothstep(.0,.078,dt);
    col+=hot*wave*(.47+sq(flame)*6.);
  }
  // Isolate the front-most solid object before integrating the hot gas.
  var nearest=length(v.eye-p);
  var debris=vec3f(0.);var blocked=false;
  if(t>1.91){
    for(var j=0;j<108;j++){
      let i=f32(j);
      let s=hash(vec2f(i,3.21));let k=hash(vec2f(i,5.86));
      let angle=i*2.4+k*1.6;
      let axis=vec3f(cos(angle),0.,sin(angle));
      let early=j<30;
      let age=t-select(2.62,1.92,early)-.15*s;
      if(age<0.){continue;}
      let lift=select(1.1+4.34*k,2.2+1.2*k,early);
      let end=lift/4.1;
      let fall=min(age,end);
      let rebound=max(age-end,0.);
      let y=fall*(lift-4.1*fall)+max(0.,rebound*(.2*lift-4.1*rebound));
      let width=(.018+.083*pow(s,2.5))*inv(4.79,5.39,t);
      let travel=select(.18+(.95+s*1.28)*min(age,end+.17),.27+.44*s+.17*age,early);
      let pos=vec3f(0.,floorY+y+width*.44,0.)+axis*travel;
      if(width<.001){continue;}
      if(v.ray.y<0.){
        col*=1.-.52*glow(length(p.xz-pos.xz),width*1.36)*exp(-y*8.);
      }
      if(length(cross(pos-v.eye,v.ray))>width*1.86){continue;}
      let speed=min(age,end+.17)*(4.+s*8.);
      let rock=rubble(v,pos,width*vec3f(.44+s,.27+.31*k,.71),speed+11.*k,sun);
      if(rock.x<nearest){
        nearest=rock.x;blocked=true;
        let flux=(.57*pre+1.62*impact+.38*burn)*glow(length(pos-sun),1.);
        debris=vec3f(.023,.011,.012)+hot*flux*(1.42*sq(rock.y)+.071*rock.w+.34*pow(sat(rock.z),4.));
      }
    }
  }
  if(blocked){col=debris;}
  let center=select(sun,vec3f(0.,floorY+.16+.43*blast,0.),dt>.0);
  let vv=View(v.eye-center,v.ray,v.uv);
  let bound=span(vv,1.76);
  let marchStart=max(bound.x,select(3.32,bound.x,dt>=0.));
  let marchEnd=min(bound.y,select(5.03,bound.y,dt>=0.));
  let dy=max(0.,min(nearest,marchEnd)-marchStart)/62.;
  let jitter=mix(.5,hash(floor(xy.xy)),mix(.29,.88,smoothstep(-.23,.05,dt)));
  let radius=.238*(.5+.5*rise)+.024*sin(t*11.);
  var tr=1.;var light=vec3f(0.);
  let swell=1.-exp(-blast*10.);
  if(dy>0. && t<5.){
    for(var j=0;j<62;j++){
      let pos=v.eye+v.ray*(marchStart+(f32(j)+jitter)*dy);
      let h=pos.y-floorY;let d=length(pos.xz);
      if(h<0.){continue;}
      let q=pos-sun;
      let len=length(q);
      let charge=len/radius;
      let expansion=.09+.52*swell;
      let radial=d/expansion;
      let column=length(vec2f(radial,(h-.12-blast*.45)/(.13+1.02*swell)));
      let mound=length(vec2f(radial*.73,h/(.07+.24*swell)));
      let wave=min(mound,column+.16);
      if((charge>1.72 || pre<.01) && (dt<0. || wave>1.59)){continue;}
      let drift=vec3f(0.,-1.66*t,0.);
      let coord=select(q*6.,(pos-center)*2.9/expansion,dt>=0.)+drift;
      let warp=vapor(coord*.81);
      let n=plume(coord+warp*.72);
      let gas=select(charge,wave,dt>=0.)+.72*(n-.44)+.42*(warp-.5);
      let heat=select(1.018,1.41-1.14*blast,dt>=0.);
      let temp=sat(heat-.5*gas+.7*(.46-n));
      let fade=select(rise,inv(.22,1.57,blast),dt>=0.);
      let opacity=1.-exp(-dy*fade*smoothstep(0.,.51,1.31-gas)*select(13.,3.42,dt>=0.));
      let emit=ember*sq(temp)*1.7+hot*pow(temp,5.)*5.8+vec3f(1.,.86,.61)*pow(temp,10.)*8.;
      let smoke=vec3f(.092,.069,.061)*(.25+n+.31*h);
      light+=tr*opacity*(emit+smoke);
      tr*=1.-opacity;
      if(tr<.007){break;}
    }
  }
  col=col*tr+light;
  // Thin, illuminated ejecta obscure the fire as they cross the foreground.
  if(dt>0. && dt<1.21){
    var limit=nearest;
    for(var i=0;i<69;i++){
      let k=f32(i);
      let s=hash(vec2f(k,27.5));let z=hash(vec2f(16.3,k));
      let u=dt-.087*z;
      if(u<0.){continue;}
      let dir=vec3f(cos(k*2.4),0.,sin(k*2.4));
      let y=u*(.74+z*4.8-5.*u);
      if(y<0.){continue;}
      let pos=dir*(.22+.34*z+u*(.54+2.64*s))+vec3f(0.,floorY+y,0.);
      let w=(.008+.039*sq(s))*inv(.78,1.21,dt);
      if(dot(pos-v.eye,v.ray)>dot(sun-v.eye,v.ray) || length(cross(pos-v.eye,v.ray))>w*1.8){continue;}
      let shard=rubble(v,pos,w*vec3f(1.24,.38,.66),k+u*14.,sun);
      if(shard.x<limit){
        limit=shard.x;
        col=vec3f(.034,.016,.014)+hot*(sq(shard.y)*2.7+.12*sq(shard.z))*(impact+.12);
      }
    }
  }
  let uv=v.uv-projected(v,sun);
  col+=starburst(uv,hot,1.06)*pre*(1.04+.23*sin(t*7.));
  col+=hot*(glow(length(uv),.144)*pre*.65+glow(length(v.uv),.41)*impact*.43);
  // Ballistic embers with independently cooling tails.
  for(var i=0;i<95;i++){
    let k=f32(i);let s=hash(vec2f(k,2.57));let b=hash(vec2f(81.7,k));
    let age=t-2.43-.62*s;
    if(age<=0. || age>1.86){continue;}
    let dir=vec3f(cos(k*2.4),0.,sin(k*2.4));
    let velocity=dir*(.21+2.3*b)+vec3f(0.,.83+3.56*s,0.);
    let pos=vec3f(0.,floorY+.13-2.24*sq(age),0.)+velocity*age;
    if(pos.y<floorY || dot(pos-v.eye,v.ray)>nearest){continue;}
    let dl=streak(v,pos,(velocity-vec3f(0.,4.48*age,0.))*(.008+.019*b));
    col+=hot*(2.3*glow(dl,.0022+.006*s)+.21*glow(dl,.019))*inv(.46,1.78,age);
  }
  return sceneColor(col,v.uv);
}
