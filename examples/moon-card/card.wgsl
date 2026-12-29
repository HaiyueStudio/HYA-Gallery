// HYA frame-uniforms-v1. Millimetre-like card space is 760 x 1080, +Z away from the eye.
struct Frame {
  sizeTime: vec4f, clock: vec4f, pointer: vec4f, date: vec4f,
  inputs: array<vec4f,4>, inputTime: vec4f, controls: array<vec4f,8>
}
@group(0) @binding(0) var<uniform> f: Frame;
@group(2) @binding(0) var linearSampler: sampler;
@group(2) @binding(1) var skyMap: texture_2d<f32>;
@group(2) @binding(2) var figureMap: texture_2d<f32>;
@group(2) @binding(3) var inkMap: texture_2d<f32>;

@vertex fn hy_vertex(@builtin(vertex_index) i:u32) -> @builtin(position) vec4f {
  let p = array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3));
  return vec4f(p[i],0,1);
}
const tau = 6.2831853;
const halfCard = vec2f(380,540);
fn rot(a:f32) -> mat2x2f {
  return mat2x2f(vec2f(cos(a),sin(a)),vec2f(-sin(a),cos(a)));
}
fn rounded(p:vec2f,b:vec2f,r:f32) -> f32 {
  let q=abs(p)-b+r;
  return length(max(q,vec2f(0)))+min(0.,max(q.x,q.y))-r;
}
fn bell(x:f32) -> f32 {return exp2(-x*x);}
fn glow(v:vec2f) -> f32 {return exp2(-dot(v,v));}
fn inside(d:f32) -> f32 {return 1.-smoothstep(-.85,.85,d);}
fn random2(p:vec2f) -> vec2f {
  var v=fract(vec3f(p.xyx)*vec3f(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.xx+v.yz)*v.zy);
}
fn readImage(tex:texture_2d<f32>,uv:vec2f) -> vec4f {
  return textureSampleLevel(tex,linearSampler,clamp(uv,vec2f(.001),vec2f(.999)),0.);
}
// MSAA on the final quad cannot resolve the artwork inside this texture.
// Integrate four subpixel samples in the projected card plane, weighting
// colour by coverage so transparent texels don't darken thin hair or glyphs.
fn readArtwork(tex:texture_2d<f32>,uv:vec2f,extent:vec2f,pixel:mat2x2f) -> vec4f {
  let u=(pixel*vec2f(.375,.125))/extent;
  let v=(pixel*vec2f(-.125,.375))/extent;
  let a=readImage(tex,uv+u);
  let b=readImage(tex,uv-u);
  let c=readImage(tex,uv+v);
  let d=readImage(tex,uv-v);
  let weight=a.a+b.a+c.a+d.a;
  let rgb=a.rgb*a.a+b.rgb*b.a+c.rgb*c.a+d.rgb*d.a;
  return vec4f(rgb/max(weight,.00001),weight*.25);
}
fn star(p:vec2f,r:f32) -> f32 {
  let a=abs(p)/r;
  let crossBeam=max(bell(a.x*15.)*bell(a.y*1.6),bell(a.y*15.)*bell(a.x*1.6));
  return crossBeam+glow(a*6.)*1.7+glow(a*1.45)*.33;
}
// Analytic emitters, seeded by cell. The wrap happens only at zero opacity.
fn motes(p:vec2f,t:f32,seed:f32,spacing:f32) -> vec3f {
  let v=p/spacing;
  let k=floor(v);
  let h=random2(k+seed);
  let phase=fract(t+h.x);
  let life=sin(phase*3.14159265);
  let center=vec2f(.23+.50*h.y+.12*sin(t*tau+h.y*42.),.83-.66*phase);
  let offset=(fract(v)-center)*spacing;
  let col=mix(vec3f(.46,.85,1),vec3f(1,.83,.65),h.x*h.x);
  let r=1.+h.y*2.;
  var light=glow(offset/r)+.27*glow(offset/(r*3.5));
  if(h.y>.82){light+=star(offset,spacing*.14)*pow(life,8.);}
  if(h.y<.15){light=.22*inside(length(offset)-spacing*(.06+h.y*.33));}
  return col*light*life*life;
}
// Wings are viewed at a bank angle about their shared hinge. Each side
// foreshortens independently. The iridescent ribs open only on the downstroke.
fn butterfly(p:vec2f, beat:f32, bank:f32, tint:vec3f) -> vec3f {
  let side=select(-1.,1.,p.x>0.);
  let flap=.5+.5*sin(beat+.42*sin(beat));
  let angle=.18+1.12*flap+side*bank;
  let w=vec2f(abs(p.x)/max(.155,cos(angle)),p.y+abs(p.x)*(.31*flap-.035));
  let fore=rot(.71)*(w-vec2f(14.8,-12.3));
  let lower=rot(-.57)*(w-vec2f(10.,5.1));
  let uv=vec2f(fore.x/21.,fore.y/(8.2+.18*clamp(fore.x,-17.,17.)));
  let dist=min(length(uv),length(lower/vec2f(13.,6.9)));
  let arc=atan2(w.y,w.x+.01);
  let shape=dist+.037*sin(arc*16.)*dist;
  let fill=1.-smoothstep(.8,1.,shape);
  let veins=pow(abs(sin(arc*7.+w.x*.033)),12.);
  let light=fill*(.24+.18*veins+.3*glow(w/17.))+.68*bell((shape-.88)*10.);
  let body=glow(p/vec2f(1.45,10.));
  let bloom=.27*glow(p/vec2f(23.,18.))+.12*glow(p/45.);
  return tint*(light+bloom)+vec3f(.94,1.,1.)*(.87*body+.17*fill+.38*glow(p/6.));
}

// The flight window never straddles the six-second seam. Bend the path in
// both axes and rotate each pair of wings with the instantaneous climb.
fn flight(p:vec2f, seconds:f32, start:f32, duration:f32, rise:vec2f, size:f32, seed:f32) -> vec3f {
  let t=(seconds-start)/duration;
  if(t<=0. || t>=1.) { return vec3f(0); }
  let phase=t*tau+seed;
  let path=vec2f(-72.+906.*t+18.*sin(phase*1.5),
                  mix(rise.x,rise.y,t)+28.*sin(phase)+14.*sin(phase*2.4));
  let d=p-path;
  if(any(abs(d)>vec2f(112.*size,69.*size))) { return vec3f(0); }
  let climb=(rise.y-rise.x+176.*cos(phase)+211.*cos(phase*2.4))/906.;
  let local=rot(-climb)*d/size;
  let beat=seconds*(19.+1.7*seed)+seed*7.;
  let hue=mix(vec3f(.22,.84,1.),vec3f(.56,1.,.86),.5+.5*sin(phase*2.));
  let wings=butterfly(rot(-.67-.16*sin(phase))*local,beat,.27*sin(phase),hue);
  // Pale wake with two separate fading sparks.
  let tail=vec2f(local.x,local.y-.003*local.x*local.x);
  let wake=.31*glow((tail+vec2f(23.,0.))/vec2f(36.,3.5))+
    .47*glow((tail+vec2f(33.,4.*sin(beat)))/3.)+.32*glow((tail+vec2f(58.,-4.))/2.);
  return (wings+hue*wake)*smoothstep(0.,.12,t)*(1.-smoothstep(.88,1.,t));
}

fn hinge(st:vec2f, joint:vec2f, turn:f32, weight:f32) -> vec2f {
  return joint+rot(-turn*weight)*(st-joint);
}
fn around(v:vec2f,c:vec2f,axes:vec2f) -> f32 {
  return 1.-smoothstep(.55,1.,length((v-c)/axes));
}
// Use the negative space between the fingers and the lock as a moving
// occlusion boundary. This keeps wind off the fingers as the palm rises.
fn curlRegion(uv:vec2f) -> f32 {
  let edge=.298-.112*smoothstep(.24,.296,uv.y);
  return (1.-smoothstep(edge-.008,edge,uv.x))*(1.-smoothstep(.342,.435,uv.y));
}
const figureSize=vec2f(678.,648.);
fn readFigure(st:vec2f,pixel:mat2x2f) -> vec4f {
  let c=readArtwork(figureMap,st,figureSize,pixel);
  let alpha=c.a*smoothstep(0.,.027,.5-abs(st.x-.5))*smoothstep(0.,.006,.5-abs(st.y-.5));
  return vec4f(c.rgb,alpha);
}
// The upper curl has its own pivot; strand tips lag the base of the lock.
fn hairCurl(rest:vec2f,a:f32,look:vec2f,pixel:mat2x2f) -> vec4f {
  let root=vec2f(.161,.416);
  let bend=1.-smoothstep(.213,.367,rest.y);
  let swing=.198*sin(2.*a-1.28)+.097*sin(a-.41)+.115*look.x;
  var st=hinge(rest,root,swing,bend);
  st.y+=bend*(.022*sin(2.*a-7.*st.x)+.012*sin(3.*a+6.*st.x));
  st.x+=.016*bend*sin(2.*a+8.*st.y);
  st.x+=max(.15-st.x,0.)*.48;
  let mask=curlRegion(st);
  if(mask<=0.) {return vec4f(0);}
  let hair=readFigure(st,pixel);
  return vec4f(hair.rgb,hair.a*mask);
}
// Bend a sleeve along its length. At a grazing angle the folds shorten in
// projection and their highlights drift in the opposite direction.
fn cloth(st:vec2f, pin:vec2f, hem:vec2f, wind:f32, look:vec2f, width:f32) -> vec2f {
  let axis=normalize(hem-pin);
  let across=vec2f(-axis.y,axis.x);
  let v=st-pin;
  let u=dot(v,axis)/distance(hem,pin);
  let x=dot(v,across)/width;
  let free=smoothstep(-.04,1.,u)*(1.-smoothstep(1.08,1.71,u))*(1.-smoothstep(.41,1.44,abs(x)));
  let wave=wind-2.45*u+.43*x;
  let z=.027*sin(wave)+.012*sin(wave*2.+x);
  return st+free*(across*(.034*cos(wave)+.012*sin(2.*wave)+x*.009*sin(wind))
             +axis*(.018*sin(wave+.8)+.006*sin(3.*wave))+look*z);
}

// Return a spectral line with separated red, green and blue diffraction orders.
fn spectrum(x:f32) -> vec3f {
  let delta=(x-vec3f(-.56,0.,.56))*1.86;
  return exp2(-delta*delta);
}
fn pulse(a:f32, center:f32, rate:f32) -> f32 {
  return exp2((cos(a-center)-1.)*rate);
}
// Out-of-focus reflections live on the glass, in front of the picture.
fn lens(p:vec2f,r:f32,tint:vec3f) -> vec3f {
  let d=length(p)/r;
  return tint*(.105*(1.-smoothstep(.82,1.,d))+.055*bell(8.*(d-.87))+.04*bell(d*.81));
}
fn lightSilk(p:vec2f,a:f32) -> vec3f {
  let x=p.x/760.;
  let wave=p.y-421.-142.*sin(x*4.34-.71)-31.*sin(a+x*5.);
  let twist=sin(x*6.+1.5+.65*sin(a));
  let span=48.*twist;
  let fabric=.081*bell(wave/(9.+abs(span)))+.052*bell((wave-.74*span)/11.);
  let edge=.188*bell((wave+span)/1.65)+.074*bell((wave-span)/3.5);
  let silk=vec3f(.59,.94,.72)*(fabric+edge)*(.58+.42*sin(x*9.-2.*a));
  let caustic=p.y-380.-163.*sin(3.8*x+.46*sin(a))-.052*p.x;
  let beam=bell((p.x-64.)/205.)*(.162*bell(caustic/56.)+.21*bell((caustic+17.)/6.));
  return silk+beam*vec3f(.48,1.,.69);
}
// Five polished pearls set into a recessed nickel medallion.
fn emblem(p:vec2f,spec:f32) -> vec3f {
  let radius=length(p);
  var col=vec3f(.21,.21,.225)+.025*sin(radius*1.1)+.08*bell((radius-62.)/3.);
  let sector=fract(atan2(p.x,-p.y)*5./tau+.5)-.5;
  let v=vec2f(sin(sector*tau/5.),cos(sector*tau/5.))*radius;
  let pearl=v-vec2f(0,40);
  let d=length(pearl);
  let spoke=inside(abs(v.x)-3.4)*inside(radius-43.);
  let center=inside(radius-12.+abs(sector)*10.);
  let metal=.56+spec*.35+.16*bell((p.x+p.y*.4+16.)/18.);
  col=mix(col,vec3f(metal),max(spoke,center));
  col=mix(col,vec3f(.13),inside(radius-6.8+abs(sector)*8.));
  let surface=metal+.08-.18*smoothstep(9.,17.,d)-pearl.y*.005+.25*glow((pearl+vec2f(4,7))/7.);
  col=mix(col,vec3f(surface),inside(d-16.9));
  col=mix(col,vec3f(.65+.27*cos((radius-68.)*1.45)+.19*spec),smoothstep(64.,65.,radius));
  return col*vec3f(1.,.993,.96);
}

// Fixed attachment points in the original portrait.
const elbow=vec2f(.418,.482);
const wrist=vec2f(.339,.366);
const hand=vec2f(.285,.308);

struct FigurePose {
  uv:vec2f,
  flowingHair:f32,
}
fn armAngles(a:f32) -> vec2f {
  let lift=.156*sin(2.*a-1.95)+.037*sin(a-1.);
  let wristTurn=.155*sin(2.*a-2.31);
  return vec2f(lift,wristTurn);
}

fn figurePose(rest:vec2f, a:f32, look:vec2f, arm:vec2f) -> FigurePose {
  let joint=around(rest,vec2f(.301,.328),vec2f(.218,.189));
  var st=hinge(rest,elbow,arm.x,joint);
  st=hinge(st,wrist,arm.y,around(st,hand,vec2f(.159,.108)));
  let highHair=1.-smoothstep(.53,.75,rest.y);
  let leftLocks=(1.-smoothstep(.044,.405,rest.x))*smoothstep(.401,.545,rest.y)*highHair;
  let rightLocks=smoothstep(.698,.971,rest.x)*highHair;
  let rootWave=2.*a+st.y*8.;
  let drift=1.85*st.x+st.y*3.3;
  st.y+=leftLocks*(.046*sin(rootWave+st.x*8.)+.021*sin(a-drift));
  st.x+=leftLocks*(.025*cos(a*2.+st.y*7.)+.028*look.x);
  st.y+=rightLocks*(.052*sin(a*2.-st.x*9.+rest.y*8.)+.018*sin(a*3.+drift));
  st.x+=rightLocks*(.029*cos(rootWave+st.x)+.041*look.x);
  st.y+=glow((rest-vec2f(.526,.39))/vec2f(.17,.21))*.008*sin(2.*a);
  let trailing=smoothstep(.497,.771,st.y)*smoothstep(.641,.778,st.x);
  st=hinge(st,vec2f(.713,.491),.084*sin(2.*a-.4)-.129*look.x,trailing);
  let leftArm=vec2f(.343,.392);
  let rightArm=vec2f(.707,.629);
  st=cloth(st,leftArm,vec2f(.192,.564),2.*a+.64,look,.096);
  st=cloth(st,rightArm,vec2f(.812,.897),2.*a+2.1,look,.124);
  st.x+=smoothstep(.655,.962,rest.y)*.011*sin(2.*a-rest.y*7.);
  st.x+=(max(.15-st.x,0.)-max(0.,st.x-.82))*.48*highHair;
  // The face, bun, hairpins and earrings share the portrait's projection.
  // Fade the arm, cloth and breathing offsets out before they reach them.
  let head=smoothstep(.374,.449,rest.x)*(1.-smoothstep(.697,.789,rest.x))
          *(1.-smoothstep(.309,.409,rest.y));
  st=mix(st,rest,head);
  // The loose strand starts above the bun (y = 0.086). Keep its root fixed.
  let tip=head*(1.-smoothstep(.012,.082,rest.y));
  st.x+=tip*.007*sin(2.*a-1.);
  return FigurePose(st,leftLocks+rightLocks);
}

@fragment fn hy_fragment(@builtin(position) xy:vec4f) -> @location(0) vec4f {
  let seconds=f.sizeTime.w;
  let a=tau*seconds/6.;
  let power=f.controls[0].x;
  let phase=cos(a-.76);
  let idle=-.117+.382*(1.38*phase-.38*phase*phase*phase);
  let yaw=mix(idle,f.pointer.x,f.pointer.z);
  let pitch=mix(.038*sin(a+.7),f.pointer.y,f.pointer.z);
  let view=rot(-.006*sin(a-.1))*(xy.xy-.5*f.sizeTime.xy-vec2f(-8.*sin(yaw),3.*sin(a)));
  // Ray / plane intersection. Compress only the extreme two-axis drag so
  // that all four bevels stay inside the transparent render target.
  let cs=cos(yaw);let sn=sin(yaw);let cp=cos(pitch);let sp=sin(pitch);
  let right=vec3f(cs,0.,sn);
  let down=vec3f(-sn*sp,cp,cs*sp);
  let normal=cross(right,down);
  let focal=4670.;
  let ray=vec3f(view*(1.+.094*smoothstep(.12,.27,abs(yaw*pitch))),focal);
  let hit=ray*(focal*normal.z/dot(ray,normal))-vec3f(0,0,focal);
  let face=vec2f(dot(hit,right),dot(hit,down));
  let slope=vec2f(dot(ray,right),dot(ray,down))/dot(ray,normal);
  let dist=rounded(face,halfCard,31.);
  let sideDist=rounded(face+15.*slope,halfCard,31.);
  let pixel=mat2x2f(dpdx(face),dpdy(face));
  let edge=min(dist,sideDist);
  let feather=max(.85,.65*fwidth(edge));
  let opacity=1.-smoothstep(-feather,feather,edge);
  if(opacity<=0.) {return vec4f(0);}
  let p=face+halfCard;
  let uv=p/(halfCard*2.);
  let look=clamp(slope+vec2f(.085,.035),vec2f(-.615,-.40),vec2f(.58,.40));

  // Fixed lights reflected by the moving laminate. The diffraction fan
  // crosses the aperture twice per cycle, including when scrubbing by hand.
  let reflection=reflect(normalize(ray),normal);
  let azimuth=atan2(reflection.x,-reflection.z)*.5;
  let tilt=reflection.y;
  let gloss=sin(azimuth*5.2-tilt*1.8+.83+uv.x*.7+uv.y*.52);
  let lit=smoothstep(-.87,.93,gloss);
  let metalLight=smoothstep(-.79,.98,cos((azimuth+.102)*8.3-tilt*2.3+uv.y*.43-.2));
  let foilAxis=uv.x+.45*(uv.y-.54)+3.94*(azimuth+.12)+.94*tilt;
  let rimAxis=uv.x+3.89*(yaw+.119)+.84*pitch+.15*(uv.y-.5);
  let flash=bell(foilAxis*5.2)+.39*bell((foilAxis-.31)*11.);
  let prismatic=spectrum(foilAxis*6.6)+.55*spectrum((foilAxis-.88)*10.);
  let edgeLight=vec3f(1.,.83,.26)*bell(rimAxis*5.)+
                vec3f(.21,.79,.98)*bell((rimAxis+.22)*6.);
  let brushed=(random2(floor(p)).x-.5)*.051;
  let foil=vec3f(.865,.91,.985)-vec3f(.53,.54,.56)*metalLight+
           power*(.093*prismatic+.11*flash)+.061*cos(foilAxis*15.)+brushed;
  var col=foil;
  if(dist < -11.5){
    let baseTime=a/tau;
    // Separate depths about the printed plane. The distant sky and
    // submerged moon move opposite to the nearer character and glass.
    var bg=(p+vec2f(63,41)-look*vec2f(144,80))/vec2f(900,775);
    let water=smoothstep(.848,.899,bg.y);
    bg.x+=water*(.005*sin(380.*bg.y+a*3.)+.004*sin(205.*bg.y-2.*a));
    let sky=readImage(skyMap,bg).rgb;
    let graphite=dot(sky,vec3f(.24,.60,.16))*vec3f(.92,.92,.83)+vec3f(.047,.041,.043);
    let pearly=smoothstep(.52,.91,bg.x);
    var scene=mix(graphite,sky*vec3f(.92,1.,1.1),max(lit,pearly*.93));
    let moonFlare=glow((bg-vec2f(.72,.32))/vec2f(.10,.24));
    scene+=power*(vec3f(.08,.22,.13)*bell((bg.y-.56-.18*sin(bg.x*4.+a))/.116)
                   +vec3f(.16,.20,.28)*moonFlare*lit);
    scene+=power*motes(p-look*73.,baseTime,8.,81.)*.86;
    // The distant pair passes behind the hand and torso.
    if(p.y<674. && seconds>1.5 && seconds<5.9) {
      scene+=power*(.81*flight(p-look*54.,seconds,1.62,2.93,vec2f(529,74),.62,.62)
                   +.73*flight(p-look*37.,seconds,2.94,2.88,vec2f(283,32),.48,1.82));
    }

    let arm=armAngles(a);
    let origin=vec2f(57.,49.)-vec2f(137.,74.)*look+vec2f(3.*sin(a),4.*sin(2.*a));
    let rest=(p-origin)/figureSize;
    let palm=origin+figureSize*(elbow+rot(arm.x)*(wrist+rot(arm.y)*(hand-wrist)-elbow));
    let pose=figurePose(rest,a,look,arm);
    let st=pose.uv;
    let fg=readFigure(st,pixel);
    let curl=hairCurl(rest,a,look,pixel);
    let bodyAlpha=fg.a*(1.-curlRegion(st));
    let fgAlpha=min(1.,bodyAlpha+curl.a);
    let hairMix=clamp(curl.a/max(.0001,bodyAlpha+curl.a),0.,1.);
    let pigment=mix(fg.rgb,curl.rgb,hairMix);
    // Short left silk sleeve and the longer right one catch different light.
    let sleeve=around(st,vec2f(.235,.534),vec2f(.112,.102))+
               around(st,vec2f(.767,.827),vec2f(.127,.126));
    let fold=bell(sin(16.*st.x+8.*st.y+2.*a+look.x*2.)*3.5);
    let silkLight=vec3f(.11,.18,.22)*sleeve*fold;
    let hairLight=vec3f(.12,.18,.32)*bell((rest.x-.53-.39*sin(2.*a+rest.y*1.5))/.083)
        *max(pose.flowingHair,curl.a);
    let warm=pulse(a,1.77,7.)+.44*pulse(a,5.08,6.);
    let fairy=palm+vec2f(21.*cos(2.*a)+9.*sin(3.*a)+6.,-71.+29.*sin(2.*a-1.6)+8.*cos(a));
    let halo=glow((p-fairy)/88.);
    let magicColor=vec3f(.46,1.,.54);
    let normalLight=glow((st-vec2f(.53,.22))/.2);
    let hero=pigment*mix(vec3f(.74,.79,.865),vec3f(1.,1.,1.06),.72*lit+.28*normalLight)
          +power*(magicColor*halo*(.064+warm*.14)+silkLight+hairLight);
    scene=mix(scene,hero,fgAlpha);
    let spirit=p-fairy;
    scene+=power*(butterfly(rot(.45+.21*sin(3.*a))*spirit,13.*a+.6*sin(3.*a),.15,vec3f(.88,1.,.43))*(.6+.39*warm)
                 +magicColor*(halo*.14+warm*star(spirit,75.)*.27));
    let nearP=p+look*188.;
    scene+=power*lightSilk(nearP,a);
    let flares=lens(nearP-vec2f(202.+55.*sin(2.*a),164.+66.*cos(a)),22.,vec3f(.34,1.,.89))
              +lens(nearP-vec2f(467.+146.*sin(a),565.+56.*sin(2.*a)),17.,vec3f(.86,.54,1.))
              +lens(nearP-vec2f(595.+86.*cos(a),386.+121.*sin(a)),11.,vec3f(.52,.75,1.));
    scene+=power*flares;
    scene+=vec3f(.09,.19,.29)*power*glow((nearP-vec2f(595.+72.*sin(a),556.))/150.);
    if(p.y<674. && seconds>1.17 && seconds<5.66) {
      // Five foreground paths at different depths. The high one arcs
      // above the crown to keep the eyes visible.
      let swarm=flight(p+look*156.,seconds,1.22,2.02,vec2f(521,201),1.08,.1)
         +.93*flight(p+look*217.,seconds,1.49,2.19,vec2f(636,523),.9,3.2)
         +.93*flight(p+look*89.,seconds,1.98,1.95,vec2f(209,13),.88,2.1)
         +.93*flight(p+look*121.,seconds,2.66,2.64,vec2f(594,342),.79,4.3)
         +.76*flight(p+look*182.,seconds,3.26,2.37,vec2f(494,624),.66,1.2);
      scene+=power*swarm*(1.-smoothstep(637.,672.,p.y));
    }
    scene*=1.-.155*smoothstep(474.,674.,p.y);
    col=scene;
    if(p.y>673.){
      let grid=fract(rot(.38)*p/6.)-.5;
      let screen=inside((length(grid)-.19)*10.);
      let panel=vec3f(.094,.078,.136)+.074*scene;
      let dots=screen*(.012+.07*(1.-metalLight)*bell((uv.x-.51+azimuth)*2.3));
      let printedPanel=panel+.027*cos(uv.x*7.+azimuth*9.)+dots;
      let strip=inside(697.-p.y)*inside(p.y-983.);
      col=mix(scene,mix(foil,printedPanel,strip),inside(674.-p.y));
      let lineDist=min(abs(p.y-697.),abs(p.y-983.));
      col+=.36*bell(lineDist/1.2);
    }
    let ink=readArtwork(inkMap,uv,halfCard*2.,pixel);
    let bottomInk=mix(ink.rgb,vec3f(.64,.65,.7),.76*metalLight);
    let printed=select(ink.rgb*(.885+.115*lit),bottomInk,p.y>674. && (p.y<697.||p.y>983.));
    col=mix(col,printed,ink.a);
    // Raised seal occludes the top left curl. Its brushed surface turns
    // from bright nickel to a grey negative at grazing incidence.
    let medal=p+look*17.-vec2f(94.,94.);
    if(length(medal)<86.){
      col*=1.-.46*inside(length(medal-vec2f(3,5))-71.);
      let metal=emblem(medal,1.-metalLight);
      let reverse=vec3f(.77)-.55*metal;
      let coin=mix(metal,reverse,metalLight);
      let line=bell((medal.x+.43*medal.y+490.*(azimuth+.056))/9.);
      col=mix(col,coin+.24*line,inside(length(medal)-70.));
    }
    // The foil is printed under the ink. Protect both skin tones and text.
    let flecks=pow(random2(floor(p*.49)).y,9.);
    let field=1.-smoothstep(668.,677.,p.y);
    let skin=smoothstep(.05,.20,pigment.r-pigment.b+.09)*fgAlpha;
    let diagonal=.5+.5*sin((p.x-p.y)*.71);
    let lacquer=(1.-ink.a*.85)*(1.-field*skin*.64);
    let stripe=spectrum((foilAxis-.88)*24.)*bell((uv.y-.537)/.202);
    col+=power*lacquer*(prismatic*(.048+.155*flecks+.022*diagonal)+vec3f(.052)*flash
         +stripe*.27+.04*spectrum((foilAxis+.23)*11.));
    let dust=motes(nearP,baseTime*2.,11.,139.);
    let gleam=star(medal-vec2f(18.,-4.),29.)*pulse(a,1.06,19.)
      +star(p-vec2f(574,207),30.)*pulse(a,5.14,25.)
      +star(p-vec2f(342,618),26.)*pulse(a,1.37,21.)
      +star(p-vec2f(244,518),38.)*pulse(a,2.83,67.)
      +star(p-vec2f(635,747),23.)*pulse(a,4.18,58.)
      +star(p-vec2f(509,957),20.)*pulse(a,.52,32.);
    col+=power*(dust*select(.77,.51,p.y>675.)+gleam*vec3f(1.,.94,.85));
    col=mix(col,vec3f(.14,.18,.27),.88*(1.-inside(dist+15.)));
    col=mix(col,vec3f(.98),.92*bell((dist+16.)/1.2));
  }
  let rim=vec3f(.925,.937,.966)-.41*metalLight+.13*brushed+power*(.67*edgeLight+.106*prismatic)
          +.19*bell((dist+3.)/2.)-.43*bell((dist+11.)/1.5);
  col=mix(rim,col,inside(dist+12.));
  col=mix(vec3f(.19,.20,.26)+foil*.28+.19*bell((sideDist+2.)/1.45),col,inside(dist));
  return vec4f(clamp(col,vec3f(0),vec3f(1)),opacity);
}
