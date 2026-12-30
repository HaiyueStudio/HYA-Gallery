// Travel along a fault. Primary pinnacles spear forward, then two
// smaller opposing ranks punch through the newly fractured ground.
@fragment fn hy_fragment(@builtin(position) pix:vec4f)->@location(0) vec4f{
  let t=f.sizeTime.w;
  let a=rad(ctl(1));
  let forward=vec3f(cos(a),0.,sin(a));
  let v=longView(pix.xy,.34,forward,1.16);
  let right=cross(up,forward);
  let level=-.67;
  let start=up*level-forward*1.39;
  let path=2.38;
  let time=t-.34;
  let travel=ctl(5);
  let front=sat(time/travel);
  let source=start+forward*path*front;
  let rise=smoothstep(0.,.29,t);
  let fall=inv(1.62,2.03,time-travel);
  let wave=rise*fall;
  let strike=transient(time,.034,6.)+transient(time-travel,.04,5.);
  var c=iceFloor(v,level,source+up*.34,polar*wave*(1.14+strike));
  let g=floorPoint(v,level);
  let q=vec2f(dot(g-start,forward),dot(g-start,right));
  let s=q.x/path;
  let age=time-clamp(s,0.,1.)*travel;
  let width=length(vec2f(q.x-clamp(q.x,0.,path),q.y));
  if(width<1.34){
    let ice=fractures(g.xz*4.3+noise(g.xz*6.3)*.37);
    let n=fb(g.xz*6.);
    let mask=inv(1.03,1.34,width)*wave*inv(.06,.75,width-.23*n)*smoothstep(-.28,.0,age-width*.16)*inv(1.49,1.96,age);
    let crack=glow(ice.x,.021)*(.4+n*1.5);
    c+=mask*(mint*(crack+sq(n)*.69)+polar*glow(width,.24));
    c+=mask*frost*(.3+crack)*glow(age-width*.49,.057);
    c+=mint*wave*glow(width,.013)*glow(age+.119,.14)*1.6;
  }
  var rock=vec4f(0.,0.,0.,99.);
  var haze=vec3f(0.);
  var glints=vec3f(0.);
  for(var j=0;j<9;j++){
    let i=f32(j);
    if(i>=ctl(4)){break;}
    let u=i/(ctl(4)-1.);
    let dt=time-u*travel;
    let seed=rand3(i+26.3);
    let foot=start+forward*path*u+right*(seed.x-.5)*.21;
    if(dt<-.17 || dt>1.9){continue;}
    let hit=transient(dt,.028,6.);
    let tail=inv(1.17,1.78,dt);
    haze+=polar*glow(length(cross(foot+up*.21-v.eye,v.ray)),.285)*(.21*tail+.33*hit)*smoothstep(-.15,.09,dt);
    if(dt<0.){continue;}
    let power=.77+.38*u+.53*seed.y;
    for(var k=0;k<3;k++){
      let side=f32(k);
      let off=select(-1.,1.,k==1);
      let b=rand3(i*4.+side+4.);
      let life=dt-side*.031;
      let fade=inv(.84+.29*b.z,1.57+.18*b.x,life);
      let grow=(1.-exp(-max(0.,life)*18.))*(1.+.07*sin(22.*life)*exp(-max(0.,life)*7.));
      if(life<.002 || fade<=.001){continue;}
      let height=power*select(.43+b.x*.46,1.12,k==0)*ctl(2);
      let size=select(.115,.21,k==0)*(.81+.39*b.z);
      let axis=normalize(up+forward*(.04+.37*u+b.x*.45)+right*select(off*(.43+.52*b.y),(seed.y-.5)*.69,k==0));
      let base=foot+right*select(off*(.11+b.y*.13),0.,k==0)+forward*(b.y-.5)*.153;
      let h=height*grow*fade;
      let tip=base+axis*h;
      let crystal=gem(v,base-axis*.12*fade,axis,h+.12*fade,size*sqrt(grow*fade),i*5.27+side,.31+.35*b.z,hit+.035,mint*.66);
      if(crystal.w<rock.w && (v.eye+crystal.w*v.ray).y>level){rock=crystal;}
      let p=v.uv-projected(v,tip);
      let flash=hit+.47*sq(sin(4.*dt+i*12.7+side));
      glints+=mint*(glitter(p,flash*1.31)*2.2+glow(length(p),.041)*.28)*flash*grow*fade;
    }
    for(var m=0;m<9;m++){
      let b=rand3(f32(m)*3.41+i*11.37);
      let o=foot+right*(b.x-.5)*1.01+forward*(b.y-.5)*.43;
      let amount=smoothstep(0.,.13,dt)*inv(1.06,1.71,dt);
      let sz=(.03+sq(b.z)*.127)*amount;
      if(length(cross(o-v.eye,v.ray))<sz*1.74 && sz>.002){
        let piece=splinter(v,o,vec3f(.82,1.29,.8)*sz,b.y*13.,foot+up*.37);
        if(piece.x<rock.w && (v.eye+v.ray*piece.x).y>=level){
          rock=vec4f(polar*(.16+.69*piece.y)+frost*(piece.w+.44*piece.z),piece.x);
        }
      }
    }
    if(dt<.73){
      for(var m=0;m<13;m++){
        let b=rand3(f32(m)+i*16.37);
        let vel=up*(1.16+2.4*b.z)+right*(b.x-.5)*4.+forward*(b.y-.37)*3.;
        let pos=foot+vel*dt-up*(3.21*dt*dt);
        let d=streak(v,pos,vel*.021-up*.123*dt);
        glints+=frost*(.28+b.z)*glow(d,.002+b.x*.005)*inv(.13,.68,dt)*ctl(7);
      }
    }
  }
  if(rock.w<10.){c=rock.xyz;}
  c+=glints+haze*select(1.,.29,rock.w<10.);
  let mistCenter=start+forward*path*.52+up*.17;
  let mv=View(vec3f(dot(v.eye-mistCenter,forward),v.eye.y-mistCenter.y,dot(v.eye-mistCenter,right)),
    vec3f(dot(v.ray,forward),v.ray.y,dot(v.ray,right)),v.uv);
  let fog=mistVolume(mv,vec3f(0.),vec3f(2.32,.35+.19*front,1.18),t,8.);
  c+=mix(polar,frost,.62)*fog*ctl(6)*wave*smoothstep(.0,.58,time)*.87;
  let powder=mistVolume(v,source+up*.13,vec3f(.8,.62,.96),t*1.63,4.1);
  c+=mint*powder*ctl(6)*wave*smoothstep(.0,.21,time)*inv(.11,.72,time-travel)*.89;
  c+=iceDust(v,source+up*.52,vec2f(.51,.48),t,.29,level)*wave;
  c+=debris(v,source+up*.25,forward*.64+up*1.15,time-travel,.91,mint);
  c+=flurry(v,up*level,t,1.38,1.82,.3,mint)*wave;
  c+=starburst(v.uv-projected(v,source+up*.14),mint,1.83)*strike;
  let envelope=smoothstep(0.,.085,t)*inv(2.97,3.25,t);
  if(envelope<1.){c=mix(iceFloor(v,level,up,vec3f(0.)),c,envelope);}
  return sceneColor(c,v.uv);
}
