// Native port of projectiles/homing-missile; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1835{v_length:f64=NaN;}
class Record2755{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3181{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record844{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record4252{v_f:f64=NaN;v_h:f64=NaN;v_m:f64=NaN;v_s:f64=NaN;v_n:f64=NaN;v_r:f64=NaN;v_e:f64=NaN;v_d:f64=NaN;v_w:f64=NaN;}
class Record1340{v_palette:Array<f64>=changetype<Array<f64>>(0);v_metal:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record4563{v_light:f64=NaN;v_body:f64=NaN;v_shade:f64=NaN;v_dust:f64=NaN;}
class Record4596{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4626{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3686{v_vx:f64=NaN;v_vy:f64=NaN;v_drag:f64=NaN;v_rise:f64=NaN;v_grow:f64=NaN;v_curl:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_warm:f64=NaN;v_delay:f64=NaN;v_age:f64=NaN;v_seed:f64=NaN;v_life:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;}
class Record5365{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1969{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class619{v_list:Array<Record1969|null>=changetype<Array<Record1969|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record4626=$object7138()){(this.v_list = []);
(this.v_ground = ($nullish7139=support_opts_625.v_ground,($nullish7139==null?(support_fn628):$nullish7139)));}
add(support_b_635:Record1969|null=changetype<Record1969>(0)):void{let support_life_637:f64=($nullish7121=support_b_635!.v_life,(isNaN($nullish7121)?1.0:$nullish7121));
this.v_list.push($object7122(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1969|null=$get7124(this.v_list,support_i_649);
if((((support_b_651!.v_life -= support_dt_647)) <= f64(0.0))){this.v_list.splice(i32(support_i_649),i32(1.0));
continue;}
if(support_b_651!.v_rest)continue;
(support_b_651!.v_vy += (f64((f64(support_GRAVITY_613) * f64(support_b_651!.v_g))) * f64(support_dt_647)));
(support_b_651!.v_vx -= (f64((f64(support_b_651!.v_vx) * f64(support_b_651!.v_drag))) * f64(support_dt_647)));
(support_b_651!.v_vy -= (f64((f64(support_b_651!.v_vy) * f64(support_b_651!.v_drag))) * f64(support_dt_647)));
(support_b_651!.v_x += (f64(support_b_651!.v_vx) * f64(support_dt_647)));
(support_b_651!.v_y += (f64(support_b_651!.v_vy) * f64(support_dt_647)));
(support_b_651!.v_a += (f64(support_b_651!.v_va) * f64(support_dt_647)));
let support_floor_653:f64=this.v_ground(support_b_651!.v_x);let support_sp_655:f64=support_b_651!.v_vy;
if(($logical7126=($logical7125=(support_b_651!.v_g <= f64(0.0)),$logical7125?true:(support_b_651!.v_y < f64(support_floor_653))),$logical7126?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical7127=(support_b_651!.v_bounce > f64(0.0)),$logical7127?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items7128=this.v_list;for(let $i7129:i32=0;$i7129<$items7128.length;$i7129++){let support_b_663:Record1969|null=$items7128[$i7129];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array7131(((($nullish7132=support_b_663!.v_ramp,($nullish7132==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7132))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get7133(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get7134(support_R_673,(f64(support_n_675) - f64(1.0))):$get7135(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get7136(support_R_673,(f64(support_n_675) - f64(3.0))):$get7137(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class936{v_R:Rng=changetype<Rng>(0);v_list:Array<Record3686|null>=changetype<Array<Record3686|null>>(0);v_t:f64=NaN;constructor(shared_rng_942:Rng=changetype<Rng>(0)){(this.v_R = shared_rng_942);
(this.v_list = []);
(this.v_t = 0.0);}
add(shared_q_949:Record3686|null=changetype<Record3686>(0)):void{this.v_list.push($object7140(0.0,0.0,2.5,12.0,2.0,0.0,0.6,0.85,0.0,0.0,0.0,(f64(this.v_R.next()) * f64(100.0)),shared_q_949));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_959:f64=NaN):void{(this.v_t += shared_dt_959);
{let shared_i_961:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_961 >= f64(0.0));shared_i_961--){let shared_q_963:Record3686|null=$get7142(this.v_list,shared_i_961);
if((shared_q_963!.v_delay > f64(0.0))){(shared_q_963!.v_delay -= shared_dt_959);
continue;}
if((((shared_q_963!.v_age += shared_dt_959)) >= f64(shared_q_963!.v_life))){this.v_list.splice(i32(shared_i_961),i32(1.0));
continue;}
if(truth(shared_q_963!.v_curl)){let shared_c_965:f64=cos((f64(shared_q_963!.v_curl) * f64(shared_dt_959)));let shared_s_967:f64=sin((f64(shared_q_963!.v_curl) * f64(shared_dt_959)));let shared_vx_969:f64=shared_q_963!.v_vx;
(shared_q_963!.v_vx = (f64((f64(shared_vx_969) * f64(shared_c_965))) - f64((f64(shared_q_963!.v_vy) * f64(shared_s_967)))));
(shared_q_963!.v_vy = (f64((f64(shared_vx_969) * f64(shared_s_967))) + f64((f64(shared_q_963!.v_vy) * f64(shared_c_965)))));}
(shared_q_963!.v_vy -= (f64(shared_q_963!.v_rise) * f64(shared_dt_959)));
(shared_q_963!.v_vx += (f64((f64(sin((f64((f64(this.v_t) * f64(1.3))) + f64(shared_q_963!.v_seed)))) * f64(8.0))) * f64(shared_dt_959)));
(shared_q_963!.v_vx -= (f64((f64(shared_q_963!.v_vx) * f64(shared_q_963!.v_drag))) * f64(shared_dt_959)));
(shared_q_963!.v_vy -= (f64((f64(shared_q_963!.v_vy) * f64(shared_q_963!.v_drag))) * f64(shared_dt_959)));
(shared_q_963!.v_x += (f64(shared_q_963!.v_vx) * f64(shared_dt_959)));
(shared_q_963!.v_y += (f64(shared_q_963!.v_vy) * f64(shared_dt_959)));}}}
puffs():Array<Record3181>{let shared_out_976:Array<Record3181>=[];
{const $items7143=this.v_list;for(let $i7144:i32=0;$i7144<$items7143.length;$i7144++){let shared_q_978:Record3686|null=$items7143[$i7144];{if((shared_q_978!.v_delay > f64(0.0)))continue;
let shared_k_980:f64=(f64(shared_q_978!.v_age) / f64(shared_q_978!.v_life));
shared_out_976.push($object7145(shared_q_978!.v_x,shared_q_978!.v_y,(f64(shared_q_978!.v_r0) + f64((f64(((f64(shared_q_978!.v_r1) - f64(shared_q_978!.v_r0)))) * f64(((f64(1.0) - f64(exp((f64(-(shared_q_978!.v_grow)) * f64(shared_q_978!.v_age)))))))))),(f64((f64(shared_q_978!.v_a) * f64(Math.min(1.0,(f64(shared_q_978!.v_age) * f64(30.0)))))) * f64(pow((f64(1.0) - f64(shared_k_980)),1.3))),(f64(shared_q_978!.v_b) * f64(((f64(1.0) - f64((f64(shared_k_980) * f64(0.5))))))),(f64(shared_q_978!.v_warm) * f64(exp((f64(-(shared_q_978!.v_age)) * f64(5.0)))))));}}}
return shared_out_976;
return changetype<Array<Record3181>>(0);}}
class Record1912{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1924{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical6936:bool=false;
let $logical6945:f64=NaN;
let $logical6946:f64=NaN;
let $logical6965:bool=false;
let $nullish6973:f64=NaN;
let $nullish6974:f64=NaN;
let $logical6975:bool=false;
let $logical6976:bool=false;
let $logical6977:bool=false;
let $logical6978:bool=false;
let $logical6980:bool=false;
let $logical6982:bool=false;
let $logical6983:bool=false;
let $logical6993:bool=false;
let $logical6994:bool=false;
let $logical6995:bool=false;
let $logical6997:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical6998:bool=false;
let $logical7009:bool=false;
let $logical7015:bool=false;
let $logical7016:bool=false;
let $logical7017:bool=false;
let $logical7088:bool=false;
let $logical7112:bool=false;
let $logical7117:bool=false;
let $nullish7121:f64=NaN;
let $logical7125:bool=false;
let $logical7126:bool=false;
let $logical7127:bool=false;
let $nullish7130:Array<f64>=changetype<Array<f64>>(0);
let $nullish7132:Array<f64>=changetype<Array<f64>>(0);
let $nullish7139:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_rr_1332:f64=NaN;
let scene_ly_1286:f64=NaN;
let scene_lx_1284:f64=NaN;
let scene_fade_1282:f64=NaN;
let scene_r_1280:f64=NaN;
let scene_b_1278:Record1969|null=changetype<Record1969>(0);
let scene_k_1328:f64=NaN;
let scene_blast_1154:(()=>void)=changetype<(()=>void)>(0);
let scene_hit_1150:bool=false;
let scene_emit_1148:f64=NaN;
let scene_t_1146:f64=NaN;
let scene_pal_1144:Record4252=changetype<Record4252>(0);
let scene_lights_1142:Lights=changetype<Lights>(0);
let scene_rocks_1140:support_Class619=changetype<support_Class619>(0);
let scene_smoke_1138:shared_Class936=changetype<shared_Class936>(0);
let scene_ps_1136:Particles=changetype<Particles>(0);
let scene_stone_1134:Record4563=changetype<Record4563>(0);
let scene_R_1125:Rng=changetype<Rng>(0);
let scene_SM_1123:Array<f64>=changetype<Array<f64>>(0);
let scene_F_1119:Array<f64>=changetype<Array<f64>>(0);
let scene_v_1096:f64=NaN;
let scene_u_1094:f64=NaN;
let shared_sn_1043:f64=NaN;
let shared_cs_1041:f64=NaN;
let shared_W_1039:f64=NaN;
let shared_H_1037:f64=NaN;
let shared_a_1035:f64=NaN;
let shared_py_1034:f64=NaN;
let shared_px_1033:f64=NaN;
let shared_y_1031:f64=NaN;
let shared_x_1030:f64=NaN;
let shared_pal_1029:Record4252=changetype<Record4252>(0);
let shared_rows_1028:Array<string>=changetype<Array<string>>(0);
let shared_n_903:f64=NaN;
let shared_B_901:Float32Array=changetype<Float32Array>(0);
let shared_F_879:Float32Array=changetype<Float32Array>(0);
let shared_L_877:Float32Array=changetype<Float32Array>(0);
let shared_D_875:Float32Array=changetype<Float32Array>(0);
let shared_H_873:f64=NaN;
let shared_W_871:f64=NaN;
let shared_Y0_863:f64=NaN;
let shared_X0_861:f64=NaN;
let shared_lit_859:f64=NaN;
let shared_clip_857:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_855:f64=NaN;
let shared_dens_853:f64=NaN;
let shared_WR_851:Array<f64>=changetype<Array<f64>>(0);
let shared_R_850:Array<f64>=changetype<Array<f64>>(0);
let shared_p_848:Writer=changetype<Writer>(0);
let support_n_790:f64=NaN;
let support_R_788:Array<f64>=changetype<Array<f64>>(0);
let support_lean_784:f64=NaN;
let support_w_783:f64=NaN;
let support_h_782:f64=NaN;
let support_base_781:f64=NaN;
let support_x_780:f64=NaN;
let shape_rot_583:f64=NaN;
let shape_n_582:f64=NaN;
let shape_r_581:f64=NaN;
let shape_cy_580:f64=NaN;
let shape_cx_579:f64=NaN;
function numbers_fn370(numbers_a_371:f64=NaN,numbers_b_372:f64=NaN,numbers_x_373:f64=NaN):f64{return (((numbers_b_372 == numbers_a_371)?0.0:(f64(((f64(numbers_x_373) - f64(numbers_a_371)))) / f64(((f64(numbers_b_372) - f64(numbers_a_371)))))));
return NaN;}
function numbers_fn383(numbers_x_384:f64=NaN,numbers_a0_385:f64=NaN,numbers_a1_386:f64=NaN,numbers_b0_387:f64=NaN,numbers_b1_388:f64=NaN):f64{return lerp(numbers_b0_387,numbers_b1_388,numbers_invLerp_364(numbers_a0_385,numbers_a1_386,numbers_x_384));
return NaN;}
function numbers_fn394(numbers_x_395:f64=NaN):f64{return (f64(numbers_x_395) - f64(Math.floor(numbers_x_395)));
return NaN;}
function numbers_fn403(numbers_t_404:f64=NaN,numbers_t0_405:f64=NaN,numbers_t1_406:f64=NaN):f64{return clamp((f64(((f64(numbers_t_404) - f64(numbers_t0_405)))) / f64(((f64(numbers_t1_406) - f64(numbers_t0_405))))));
return NaN;}
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6936=(numbers_t_415 <= f64(numbers_t0_416)),$logical6936?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6937((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6938()):Array<Array<f64>|null>{const $bind6939:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6939.v_jag)?0.22:$bind6939.v_jag);let shape_depth_485:f64=(isNaN($bind6939.v_depth)?5.0:$bind6939.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6940(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6942:Array<f64>|null=$get6941(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6942![0];let shape_ay_498:f64=$bind6942![1];const $bind6944:Array<f64>|null=$get6943(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6944![0];let shape_by_503:f64=$bind6944![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6948(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6945=shape_L_509,truth($logical6945)?$logical6945:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6946=shape_L_509,truth($logical6946)?$logical6946:1.0)))))) * f64(shape_off_511))))],$get6947(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6949()):Array<Array<Array<f64>|null>>{const $bind6950:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6950.v_count)?3.0:$bind6950.v_count);let shape_len_523:f64=(isNaN($bind6950.v_len)?20.0:$bind6950.v_len);let shape_jag_525:f64=(isNaN($bind6950.v_jag)?0.3:$bind6950.v_jag);let shape_spread_527:f64=(isNaN($bind6950.v_spread)?0.9:$bind6950.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6952:Array<f64>|null=$get6951(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6952![0];let shape_y_538:f64=$bind6952![1];const $bind6954:Array<f64>|null=$get6953(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6954![0];let shape_py_543:f64=$bind6954![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6955(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6960(shape_n_582,shape_fn588);
return changetype<Array<Array<f64>>>(0);}
function shape_fn588(shape___589:f64=NaN,shape_i_590:f64=NaN):Array<f64>{return [(f64(shape_cx_579) + f64((f64(cos((f64(shape_rot_583) + f64((f64(((f64(shape_i_590) * f64(TAU)))) / f64(shape_n_582)))))) * f64(shape_r_581)))),(f64(shape_cy_580) + f64((f64(sin((f64(shape_rot_583) + f64((f64(((f64(shape_i_590) * f64(TAU)))) / f64(shape_n_582)))))) * f64(shape_r_581))))];
return changetype<Array<f64>>(0);}
function shape_trail_467(shape_pos_598:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shape_t_599:f64=NaN,shape_n_600:f64=NaN,shape_dt_601:f64=NaN):Array<f64>{let shape_out_603:Array<f64>=[];
{let shape_i_605:f64=0.0;for(;(shape_i_605 < f64(shape_n_600));shape_i_605++)shape_out_603.push(shape_pos_598(Math.max(0.0,(f64(shape_t_599) - f64((f64(shape_i_605) * f64(shape_dt_601)))))));}
return shape_out_603;
return changetype<Array<f64>>(0);}
function support_fn628($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_607(support_p_700:Writer=changetype<Writer>(0),support_x_701:f64=NaN,support_y_702:f64=NaN,support_L_703:f64=NaN,support_k_704:f64=NaN,support_ramp_705:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_703 < f64(1.0)))return;
let support_R_707:Array<f64>=$array6962((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6963(support_R_707,(f64(support_n_709) - f64(2.0))):$get6964(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6965=(support_r_739 <= f64(0.0)),$logical6965?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6966((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6967(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6968(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6969(support_R_750,(f64(support_n_752) - f64(3.0))):$get6970(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2755=$object6971()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6972((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6973=support_opts_786.v_a,(isNaN($nullish6973)?1.0:$nullish6973));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6974=support_opts_786.v_glint,(isNaN($nullish6974)?-(1.0):$nullish6974));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6978=($logical6976=($logical6975=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6975?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6976?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6978?true:(($logical6977=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6977?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6979(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6980=(support_glint_805 >= f64(0.0)),$logical6980?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6981(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6983=($logical6982=(support_u_816 >= f64(0.0)),$logical6982?(support_u_816 <= f64(1.0)):false),$logical6983?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_cloud_836($arg0:Writer=changetype<Writer>(0),shared_list_849:Array<Record3181>=changetype<Array<Record3181>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record844=$object6984()):void{shared_p_848=$arg0;shared_R_850=$arg2;shared_WR_851=$arg3;const $bind6985:Record844=$arg4;shared_dens_853=(isNaN($bind6985.v_dens)?1.5:$bind6985.v_dens);shared_max_855=(isNaN($bind6985.v_max)?0.86:$bind6985.v_max);shared_clip_857=$bind6985.v_clip;shared_lit_859=(isNaN($bind6985.v_lit)?1.0:$bind6985.v_lit);if(!(truth(shared_list_849.length)))return;
shared_X0_861=Infinity;shared_Y0_863=Infinity;let shared_X1_865:f64=-(Infinity);let shared_Y1_867:f64=-(Infinity);
{const $items6986=shared_list_849;for(let $i6987:i32=0;$i6987<$items6986.length;$i6987++){let shared_q_869:Record3181=$items6986[$i6987];{(shared_X0_861 = Math.min(shared_X0_861,Math.floor((f64(shared_q_869.v_x) - f64(shared_q_869.v_r)))));
(shared_X1_865 = Math.max(shared_X1_865,Math.ceil((f64(shared_q_869.v_x) + f64(shared_q_869.v_r)))));
(shared_Y0_863 = Math.min(shared_Y0_863,Math.floor((f64(shared_q_869.v_y) - f64(shared_q_869.v_r)))));
(shared_Y1_867 = Math.max(shared_Y1_867,Math.ceil((f64(shared_q_869.v_y) + f64(shared_q_869.v_r)))));}}}
shared_W_871=(f64((f64(shared_X1_865) - f64(shared_X0_861))) + f64(3.0));shared_H_873=(f64((f64(shared_Y1_867) - f64(shared_Y0_863))) + f64(3.0));shared_D_875=new Float32Array(i32((f64(shared_W_871) * f64(shared_H_873))));shared_L_877=new Float32Array(i32((f64(shared_W_871) * f64(shared_H_873))));shared_F_879=new Float32Array(i32((f64(shared_W_871) * f64(shared_H_873))));
(shared_X0_861-- , shared_Y0_863--);
{const $items6988=shared_list_849;for(let $i6989:i32=0;$i6989<$items6988.length;$i6989++){let shared_q_881:Record3181=$items6988[$i6989];{let shared_r_883:f64=shared_q_881.v_r;let shared_r2_885:f64=(f64(shared_r_883) * f64(shared_r_883));
{let shared_y_887:f64=Math.floor((f64(shared_q_881.v_y) - f64(shared_r_883)));for(;(shared_y_887 <= f64(Math.ceil((f64(shared_q_881.v_y) + f64(shared_r_883)))));shared_y_887++){let shared_dy_889:f64=(f64((f64(shared_y_887) + f64(0.5))) - f64(shared_q_881.v_y));
{let shared_x_891:f64=Math.floor((f64(shared_q_881.v_x) - f64(shared_r_883)));for(;(shared_x_891 <= f64(Math.ceil((f64(shared_q_881.v_x) + f64(shared_r_883)))));shared_x_891++){let shared_dx_893:f64=(f64((f64(shared_x_891) + f64(0.5))) - f64(shared_q_881.v_x));let shared_d2_895:f64=(f64(((f64((f64(shared_dx_893) * f64(shared_dx_893))) + f64((f64(shared_dy_889) * f64(shared_dy_889)))))) / f64(shared_r2_885));
if((shared_d2_895 >= f64(1.0)))continue;
let shared_k_897:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_895)))) * f64(shared_q_881.v_a));let shared_i_899:f64=(f64((f64(((f64(shared_y_887) - f64(shared_Y0_863)))) * f64(shared_W_871))) + f64(((f64(shared_x_891) - f64(shared_X0_861)))));
$store6990(shared_D_875,shared_i_899,shared_k_897);
$store6991(shared_L_877,shared_i_899,(f64(shared_k_897) * f64(shared_q_881.v_b)));
$store6992(shared_F_879,shared_i_899,(f64((f64(shared_k_897) * f64(shared_q_881.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_893) / f64(shared_r_883)))))))))))));}}}}}}}
shared_B_901=shared_blur_838(shared_blur_838(shared_D_875,shared_W_871,shared_H_873,1.0,2.0),shared_W_871,shared_H_873,shared_W_871,2.0);shared_n_903=shared_R_850.length;
shared_p_848.each((f64(shared_X0_861) + f64(1.0)),(f64(shared_Y0_863) + f64(1.0)),(f64(shared_X1_865) + f64(1.0)),(f64(shared_Y1_867) + f64(1.0)),shared_fn910);}
function shared_fn910(shared_lx_911:f64=NaN,shared_ly_912:f64=NaN,shared_sx_913:f64=NaN,shared_sy_914:f64=NaN):void{let shared_cx_916:f64=(f64(Math.floor(shared_lx_911)) - f64(shared_X0_861));let shared_cy_918:f64=(f64(Math.floor(shared_ly_912)) - f64(shared_Y0_863));
if(($logical6995=($logical6994=($logical6993=(shared_cx_916 < f64(1.0)),$logical6993?true:(shared_cy_918 < f64(1.0))),$logical6994?true:(shared_cx_916 >= f64((f64(shared_W_871) - f64(1.0))))),$logical6995?true:(shared_cy_918 >= f64((f64(shared_H_873) - f64(1.0))))))return;
let shared_i_920:f64=(f64((f64(shared_cy_918) * f64(shared_W_871))) + f64(shared_cx_916));let shared_d_922:f64=$get6996(shared_D_875,shared_i_920);
if(($logical6998=(shared_d_922 < f64(0.05)),$logical6998?true:(($logical6997=shared_clip_857,(changetype<usize>($logical6997)!=0)?!(truth(shared_clip_857(shared_lx_911,shared_ly_912))):false))))return;
let shared_a_924:f64=Math.min(shared_max_855,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_922)) * f64(shared_dens_853))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_924 < f64(0.15)))return;
let shared_gy_926:f64=(f64($get6999(shared_B_901,(f64(shared_i_920) + f64(shared_W_871)))) - f64($get7000(shared_B_901,(f64(shared_i_920) - f64(shared_W_871)))));let shared_gx_928:f64=(f64($get7001(shared_B_901,(f64(shared_i_920) + f64(1.0)))) - f64($get7002(shared_B_901,(f64(shared_i_920) - f64(1.0)))));let shared_up_930:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_926) * f64(0.9))) + f64((f64(shared_gx_928) * f64(0.35)))))) / f64(((f64((f64($get7003(shared_B_901,shared_i_920)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_859)))));
let shared_w_932:f64=(f64($get7004(shared_F_879,shared_i_920)) / f64(shared_d_922));let shared_j_934:f64=clamp(round((f64((f64((f64((f64(((f64($get7005(shared_L_877,shared_i_920)) / f64(shared_d_922)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_930)))))))) * f64(((f64(shared_n_903) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_932) * f64(1.5))))),0.0,(f64(shared_n_903) - f64(1.0)));
shared_p_848.blendPx(shared_sx_913,shared_sy_914,((shared_w_932 > f64(0.03))?mix($get7006(shared_R_850,shared_j_934),$get7007(shared_WR_851,shared_j_934),Math.min(0.9,(f64(Math.ceil((f64(shared_w_932) * f64(10.0)))) / f64(10.0)))):$get7008(shared_R_850,shared_j_934)),shared_a_924);}
function shared_blur_838(shared_src_989:Float32Array=changetype<Float32Array>(0),shared_w_990:f64=NaN,shared_h_991:f64=NaN,shared_step_992:f64=NaN,shared_r_993:f64=NaN):Float32Array{let shared_out_995:Float32Array=new Float32Array(i32(shared_src_989.length));let shared_n_997:f64=((shared_step_992 == 1.0)?shared_w_990:shared_h_991);let shared_lines_999:f64=((shared_step_992 == 1.0)?shared_h_991:shared_w_990);let shared_k_1001:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_993))) + f64(1.0)))));
{let shared_l_1003:f64=0.0;for(;(shared_l_1003 < f64(shared_lines_999));shared_l_1003++){let shared_base_1005:f64=((shared_step_992 == 1.0)?(f64(shared_l_1003) * f64(shared_w_990)):shared_l_1003);
let shared_acc_1007:f64=0.0;
{let shared_j_1009:f64=-(shared_r_993);for(;(shared_j_1009 <= f64(shared_r_993));shared_j_1009++)(shared_acc_1007 += (($logical7009=(shared_j_1009 >= f64(0.0)),$logical7009?(shared_j_1009 < f64(shared_n_997)):false)?$get7010(shared_src_989,(f64(shared_base_1005) + f64((f64(shared_j_1009) * f64(shared_step_992))))):0.0));}
{let shared_j_1011:f64=0.0;for(;(shared_j_1011 < f64(shared_n_997));shared_j_1011++){$store7011(shared_out_995,(f64(shared_base_1005) + f64((f64(shared_j_1011) * f64(shared_step_992)))),(f64(shared_acc_1007) * f64(shared_k_1001)));
let shared_a_1013:f64=(f64(shared_j_1011) - f64(shared_r_993));let shared_b_1015:f64=(f64((f64(shared_j_1011) + f64(shared_r_993))) + f64(1.0));
if((shared_a_1013 >= f64(0.0)))(shared_acc_1007 -= $get7012(shared_src_989,(f64(shared_base_1005) + f64((f64(shared_a_1013) * f64(shared_step_992))))));
if((shared_b_1015 < f64(shared_n_997)))(shared_acc_1007 += $get7013(shared_src_989,(f64(shared_base_1005) + f64((f64(shared_b_1015) * f64(shared_step_992))))));}}}}
return shared_out_995;
return changetype<Float32Array>(0);}
function shared_turnSprite_840(shared_p_1027:Writer=changetype<Writer>(0),$arg1:Array<string>=changetype<Array<string>>(0),$arg2:Record4252=changetype<Record4252>(0),$arg3:f64=NaN,$arg4:f64=NaN,shared_ang_1032:f64=NaN,$arg6:f64=NaN,$arg7:f64=NaN,$arg8:f64=1.0):void{shared_rows_1028=$arg1;shared_pal_1029=$arg2;shared_x_1030=$arg3;shared_y_1031=$arg4;shared_px_1033=$arg6;shared_py_1034=$arg7;shared_a_1035=$arg8;shared_H_1037=shared_rows_1028.length;shared_W_1039=$get7014(shared_rows_1028,0.0).length;shared_cs_1041=cos(shared_ang_1032);shared_sn_1043=sin(shared_ang_1032);let shared_R_1045:f64=(f64(hypot(Math.max(shared_px_1033,(f64(shared_W_1039) - f64(shared_px_1033))),Math.max(shared_py_1034,(f64(shared_H_1037) - f64(shared_py_1034))))) + f64(1.0));
shared_p_1027.shade((f64(shared_x_1030) - f64(shared_R_1045)),(f64(shared_y_1031) - f64(shared_R_1045)),(f64(shared_x_1030) + f64(shared_R_1045)),(f64(shared_y_1031) + f64(shared_R_1045)),shared_fn1051);}
function shared_fn1051(shared_lx_1052:f64=NaN,shared_ly_1053:f64=NaN,shared_out_1054:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1056:f64=(f64(shared_lx_1052) - f64(shared_x_1030));let shared_dy_1058:f64=(f64(shared_ly_1053) - f64(shared_y_1031));let shared_i_1060:f64=Math.floor((f64((f64((f64(shared_dx_1056) * f64(shared_cs_1041))) + f64((f64(shared_dy_1058) * f64(shared_sn_1043))))) + f64(shared_px_1033)));let shared_j_1062:f64=Math.floor((f64((f64((f64(-(shared_dx_1056)) * f64(shared_sn_1043))) + f64((f64(shared_dy_1058) * f64(shared_cs_1041))))) + f64(shared_py_1034)));
if(($logical7017=($logical7016=($logical7015=(shared_i_1060 < f64(0.0)),$logical7015?true:(shared_j_1062 < f64(0.0))),$logical7016?true:(shared_i_1060 >= f64(shared_W_1039))),$logical7017?true:(shared_j_1062 >= f64(shared_H_1037))))return NaN;
let shared_c_1064:f64=$key7018(shared_pal_1029,$get7019(shared_rows_1028,shared_j_1062)[i32(shared_i_1060)]);
if(!(truth(shared_c_1064)))return NaN;
(shared_out_1054.c = shared_c_1064);
(shared_out_1054.a = shared_a_1035);
return NaN;}
function scene_fn1076(scene_u_1077:f64=NaN):Array<f64>{let scene_v_1079:f64=(f64(1.0) - f64(scene_u_1077));let scene_a_1081:f64=(f64((f64(scene_v_1079) * f64(scene_v_1079))) * f64(scene_v_1079));let scene_b_1083:f64=(f64((f64((f64(3.0) * f64(scene_v_1079))) * f64(scene_v_1079))) * f64(scene_u_1077));let scene_c_1085:f64=(f64((f64((f64(3.0) * f64(scene_v_1079))) * f64(scene_u_1077))) * f64(scene_u_1077));let scene_d_1087:f64=(f64((f64(scene_u_1077) * f64(scene_u_1077))) * f64(scene_u_1077));
return [(f64((f64((f64((f64(scene_a_1081) * f64($get7020($get7021(scene_PATH_1070,0.0),0.0)))) + f64((f64(scene_b_1083) * f64($get7022($get7023(scene_PATH_1070,1.0),0.0)))))) + f64((f64(scene_c_1085) * f64($get7024($get7025(scene_PATH_1070,2.0),0.0)))))) + f64((f64(scene_d_1087) * f64($get7026($get7027(scene_PATH_1070,3.0),0.0))))),(f64((f64((f64((f64(scene_a_1081) * f64($get7028($get7029(scene_PATH_1070,0.0),1.0)))) + f64((f64(scene_b_1083) * f64($get7030($get7031(scene_PATH_1070,1.0),1.0)))))) + f64((f64(scene_c_1085) * f64($get7032($get7033(scene_PATH_1070,2.0),1.0)))))) + f64((f64(scene_d_1087) * f64($get7034($get7035(scene_PATH_1070,3.0),1.0)))))];
return changetype<Array<f64>>(0);}
function scene_fn1093($arg0:f64=NaN):f64{scene_u_1094=$arg0;scene_v_1096=(f64(1.0) - f64(scene_u_1094));let scene_d_1098:((a0:f64)=>f64)=scene_fn1102;
return atan2(scene_d_1098(1.0),scene_d_1098(0.0));
return NaN;}
function scene_fn1102(scene_i_1103:f64=NaN):f64{return (f64((f64((f64((f64((f64(3.0) * f64(scene_v_1096))) * f64(scene_v_1096))) * f64(((f64($get7036($get7037(scene_PATH_1070,1.0),scene_i_1103)) - f64($get7038($get7039(scene_PATH_1070,0.0),scene_i_1103))))))) + f64((f64((f64((f64(6.0) * f64(scene_v_1096))) * f64(scene_u_1094))) * f64(((f64($get7040($get7041(scene_PATH_1070,2.0),scene_i_1103)) - f64($get7042($get7043(scene_PATH_1070,1.0),scene_i_1103))))))))) + f64((f64((f64((f64(3.0) * f64(scene_u_1094))) * f64(scene_u_1094))) * f64(((f64($get7044($get7045(scene_PATH_1070,3.0),scene_i_1103)) - f64($get7046($get7047(scene_PATH_1070,2.0),scene_i_1103))))))));
return NaN;}
function scene_fn1109(scene_t_1110:f64=NaN):f64{return pow(clamp((f64(scene_t_1110) / f64(scene_FLY_1068))),1.45);
return NaN;}
function scene_create_1066(scene_o_1117:Record1340=changetype<Record1340>(0)):Record5365{scene_F_1119=fit(scene_o_1117.v_palette,9.0);let scene_M_1121:Array<f64>=fit(scene_o_1117.v_metal,5.0);scene_SM_1123=fit(scene_o_1117.v_smoke,7.0);scene_R_1125=new Rng(scene_o_1117.v_seed);let scene_floor_1127:((a0:f64)=>f64)=scene_fn1130;
let scene_st_1132:f64=hex(scene_o_1117.v_stone);scene_stone_1134=$object7048(mix(scale(scene_st_1132,1.35),WHITE,0.08),scene_st_1132,scale(scene_st_1132,0.64),mix(scale(scene_st_1132,1.2),hex(-6910826.0),0.3));
scene_ps_1136=new Particles(scene_R_1125,scene_floor_1127,[$get7054(scene_F_1119,7.0),$get7055(scene_F_1119,6.0),$get7056(scene_F_1119,4.0),$get7057(scene_F_1119,3.0)],0);scene_smoke_1138=new shared_Class936(scene_R_1125);scene_rocks_1140=new support_Class619($object7058(scene_floor_1127));scene_lights_1142=new Lights();
scene_pal_1144=$object7059($get7060(scene_M_1121,1.0),$get7061(scene_M_1121,4.0),$get7062(scene_M_1121,3.0),$get7063(scene_M_1121,1.0),$get7064(scene_M_1121,0.0),$get7065(scene_F_1119,2.0),$get7066(scene_F_1119,3.0),$get7067(scene_F_1119,1.0),WHITE);
scene_t_1146=0.0;scene_emit_1148=0.0;scene_hit_1150=false;
scene_lights_1142.add($get7068($get7069(scene_PATH_1070,0.0),0.0),$get7070($get7071(scene_PATH_1070,0.0),1.0),30.0,$get7072(scene_F_1119,4.0),0.7,0.25);
{let scene_i_1152:f64=0.0;for(;(scene_i_1152 < f64(6.0));scene_i_1152++)scene_smoke_1138.add($object7073((f64($get7074($get7075(scene_PATH_1070,0.0),0.0)) + f64(2.0)),(f64($get7076($get7077(scene_PATH_1070,0.0),1.0)) + f64(2.0)),scene_R_1125.range(-(30.0),20.0),scene_R_1125.range(-(10.0),15.0),2.0,scene_R_1125.range(5.0,7.5),scene_R_1125.range(1.2,1.8),0.6,1.0,8.0));}
scene_blast_1154=scene_fn1157;
return $object7078(scene_fn1205,scene_fn1241,scene_fn1266);
return changetype<Record5365>(0);}
function scene_fn1130($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1157():void{let scene_Y_1159:f64=-(6.0);
scene_lights_1142.add(0.0,(f64(scene_Y_1159) - f64(2.0)),52.0,hex(-10440449.0),0.8,0.8);
scene_lights_1142.add(0.0,(f64(scene_Y_1159) - f64(2.0)),30.0,WHITE,0.75,0.1);
{let scene_i_1161:f64=0.0;for(;(scene_i_1161 < f64(26.0));scene_i_1161++){let scene_a_1163:f64=scene_R_1125.range(0.0,TAU);let scene_d_1165:f64=scene_R_1125.range(0.0,6.0);let scene_sp_1167:f64=scene_R_1125.range(30.0,170.0);
scene_ps_1136.spawn(9.0,(f64(cos(scene_a_1163)) * f64(scene_d_1165)),(f64(scene_Y_1159) + f64((f64(sin(scene_a_1163)) * f64(scene_d_1165)))),(f64(cos(scene_a_1163)) * f64(scene_sp_1167)),(f64((f64((f64(sin(scene_a_1163)) * f64(scene_sp_1167))) * f64(0.75))) - f64(40.0)),scene_R_1125.range(0.45,0.95),0.0,scene_R_1125.range(3.2,6.5));}}
{let scene_i_1169:f64=0.0;for(;(scene_i_1169 < f64(5.0));scene_i_1169++)scene_ps_1136.spawn(9.0,scene_R_1125.range(-(3.0),3.0),scene_Y_1159,scene_R_1125.range(-(10.0),10.0),-(scene_R_1125.range(90.0,150.0)),scene_R_1125.range(0.7,1.1),0.0,scene_R_1125.range(4.0,5.5),scene_R_1125.range(0.0,0.08));}
{let scene_i_1171:f64=0.0;for(;(scene_i_1171 < f64(70.0));scene_i_1171++){let scene_a_1173:f64=scene_R_1125.range((f64(Math.PI) + f64(0.12)),(f64(TAU) - f64(0.12)));let scene_sp_1175:f64=scene_R_1125.range(110.0,280.0);
scene_ps_1136.spawn(0.0,0.0,scene_Y_1159,(f64(cos(scene_a_1173)) * f64(scene_sp_1175)),(f64((f64(sin(scene_a_1173)) * f64(scene_sp_1175))) - f64(40.0)),scene_R_1125.range(0.2,0.65));}}
{let scene_i_1177:f64=0.0;for(;(scene_i_1177 < f64(22.0));scene_i_1177++){let scene_a_1179:f64=scene_R_1125.range(Math.PI,TAU);let scene_sp_1181:f64=scene_R_1125.range(30.0,110.0);
scene_ps_1136.spawn(7.0,(f64(cos(scene_a_1179)) * f64(4.0)),(f64(scene_Y_1159) + f64((f64(sin(scene_a_1179)) * f64(4.0)))),(f64(cos(scene_a_1179)) * f64(scene_sp_1181)),(f64((f64(sin(scene_a_1179)) * f64(scene_sp_1181))) - f64(50.0)),scene_R_1125.range(0.9,1.6),$get7079(scene_F_1119,4.0));}}
{let scene_i_1183:f64=0.0;for(;(scene_i_1183 < f64(16.0));scene_i_1183++)scene_rocks_1140.add($object7080(support_B_617.v_CHUNK,scene_R_1125.range(-(5.0),5.0),-(2.0),scene_R_1125.range(-(110.0),110.0),-(scene_R_1125.range(140.0,290.0)),1.0,0.4,0.3,scene_R_1125.range(1.5,2.2),scene_R_1125.range(0.0,TAU),scene_R_1125.range(-(16.0),16.0),scene_R_1125.int(1.0,2.0)));}
{let scene_i_1185:f64=0.0;for(;(scene_i_1185 < f64(60.0));scene_i_1185++){let scene_u_1187:f64=scene_R_1125.range(-(1.0),1.0);let scene_a_1189:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_u_1187) * f64(0.55))));let scene_sp_1191:f64=(f64(scene_R_1125.range(80.0,220.0)) * f64(((f64(1.0) - f64((f64(0.4) * f64(Math.abs(scene_u_1187))))))));
scene_ps_1136.spawn(11.0,(f64(scene_u_1187) * f64(4.0)),-(1.0),(f64(cos(scene_a_1189)) * f64(scene_sp_1191)),(f64(sin(scene_a_1189)) * f64(scene_sp_1191)),scene_R_1125.range(1.0,1.8),[scene_stone_1134.v_light,scene_stone_1134.v_body,scene_stone_1134.v_body,scene_stone_1134.v_shade][i32(Math.floor(scene_R_1125.next()*[scene_stone_1134.v_light,scene_stone_1134.v_body,scene_stone_1134.v_body,scene_stone_1134.v_shade].length))],(scene_R_1125.chance(0.4)?2.0:1.0));}}
{let scene_i_1193:f64=0.0;for(;(scene_i_1193 < f64(18.0));scene_i_1193++){let scene_a_1195:f64=scene_R_1125.range((f64(Math.PI) * f64(1.15)),(f64(Math.PI) * f64(1.85)));let scene_sp_1197:f64=scene_R_1125.range(20.0,90.0);
scene_smoke_1138.add($object7081((f64(cos(scene_a_1195)) * f64(4.0)),(f64(scene_Y_1159) + f64((f64(sin(scene_a_1195)) * f64(4.0)))),(f64((f64(cos(scene_a_1195)) * f64(scene_sp_1197))) * f64(0.7)),(f64((f64(sin(scene_a_1195)) * f64(scene_sp_1197))) - f64((f64(45.0) * f64(((f64(scene_i_1193) / f64(18.0))))))),3.0,scene_R_1125.range(8.0,14.0),scene_R_1125.range(1.7,2.2),0.62,0.88,1.0,(f64(30.0) + f64((f64(scene_i_1193) * f64(2.0)))),1.8,scene_R_1125.range(0.05,0.35)));}}
{let scene_i_1199:f64=0.0;for(;(scene_i_1199 < f64(12.0));scene_i_1199++){let scene_s_1201:f64=scene_R_1125.sign();
scene_smoke_1138.add($object7082((f64(scene_s_1201) * f64(scene_R_1125.range(0.0,6.0))),-(3.0),(f64(scene_s_1201) * f64(scene_R_1125.range(60.0,150.0))),-(scene_R_1125.range(3.0,12.0)),2.5,scene_R_1125.range(6.0,9.0),scene_R_1125.range(1.1,1.7),0.5,0.75,0.3,6.0,3.0));}}}
function scene_fn1205(scene_dt_1206:f64=NaN):void{(scene_t_1146 += scene_dt_1206);
if((scene_t_1146 < f64(scene_FLY_1068))){let scene_u_1208:f64=scene_progress_1105(scene_t_1146);const $bind7083:Array<f64>=scene_at_1072(scene_u_1208);let scene_x_1211:f64=$bind7083[0];let scene_y_1213:f64=$bind7083[1];let scene_h_1215:f64=scene_heading_1089(scene_u_1208);let scene_cx_1217:f64=cos(scene_h_1215);let scene_cy_1219:f64=sin(scene_h_1215);const $bind7084:Array<f64>=scene_at_1072(scene_progress_1105(Math.max(0.0,(f64(scene_t_1146) - f64(scene_dt_1206)))));let scene_px_1222:f64=$bind7084[0];let scene_py_1224:f64=$bind7084[1];
{(scene_emit_1148 += (f64(hypot((f64(scene_x_1211) - f64(scene_px_1222)),(f64(scene_y_1213) - f64(scene_py_1224)))) / f64(1.5)))for(;(scene_emit_1148 > f64(1.0));scene_emit_1148--){let scene_f_1226:f64=(f64(((f64(scene_emit_1148) - f64(1.0)))) / f64(Math.max(0.000001,(f64(hypot((f64(scene_x_1211) - f64(scene_px_1222)),(f64(scene_y_1213) - f64(scene_py_1224)))) / f64(1.5)))));let scene_ex_1228:f64=(f64(scene_x_1211) + f64((f64(((f64(scene_px_1222) - f64(scene_x_1211)))) * f64(scene_f_1226))));let scene_ey_1230:f64=(f64(scene_y_1213) + f64((f64(((f64(scene_py_1224) - f64(scene_y_1213)))) * f64(scene_f_1226))));
scene_smoke_1138.add($object7085((f64((f64(scene_ex_1228) - f64((f64(scene_cx_1217) * f64(7.0))))) + f64(scene_R_1125.range(-(0.6),0.6))),(f64((f64(scene_ey_1230) - f64((f64(scene_cy_1219) * f64(7.0))))) + f64(scene_R_1125.range(-(0.6),0.6))),(f64((f64(-(scene_cx_1217)) * f64(scene_R_1125.range(10.0,30.0)))) + f64(scene_R_1125.range(-(6.0),6.0))),(f64((f64(-(scene_cy_1219)) * f64(scene_R_1125.range(10.0,30.0)))) + f64(scene_R_1125.range(-(6.0),6.0))),1.4,scene_R_1125.range(3.5,6.0),scene_R_1125.range(1.5,2.3),0.5,0.9,0.8,4.0,3.0,1.2));}}
if(scene_R_1125.chance(0.35)){let scene_a_1232:f64=(f64((f64(scene_h_1215) + f64(Math.PI))) + f64(scene_R_1125.range(-(0.5),0.5)));let scene_sp_1234:f64=scene_R_1125.range(40.0,140.0);
scene_ps_1136.spawn(0.0,(f64(scene_x_1211) - f64((f64(scene_cx_1217) * f64(7.0)))),(f64(scene_y_1213) - f64((f64(scene_cy_1219) * f64(7.0)))),(f64(cos(scene_a_1232)) * f64(scene_sp_1234)),(f64(sin(scene_a_1232)) * f64(scene_sp_1234)),scene_R_1125.range(0.15,0.35));}}else if(!(scene_hit_1150)){(scene_hit_1150 = true);
scene_blast_1154();}
{const $items7086=scene_rocks_1140.v_list;for(let $i7087:i32=0;$i7087<$items7086.length;$i7087++){let scene_b_1236:Record1969|null=$items7086[$i7087];if(($logical7088=scene_b_1236!.v_rest,$logical7088?!(scene_b_1236!.v_dusted):false)){(scene_b_1236!.v_dusted = true);
{let scene_i_1238:f64=0.0;for(;(scene_i_1238 < f64(2.0));scene_i_1238++)scene_ps_1136.spawn(5.0,(f64(scene_b_1236!.v_x) + f64(scene_R_1125.range(-(1.0),1.0))),-(0.5),(f64(scene_R_1125.sign()) * f64(scene_R_1125.range(8.0,30.0))),-(scene_R_1125.range(2.0,14.0)),scene_R_1125.range(0.3,0.6),scene_stone_1134.v_dust,scene_R_1125.range(1.2,2.2));}}}}
scene_ps_1136.update(scene_dt_1206);
scene_smoke_1138.update(scene_dt_1206);
scene_rocks_1140.update(scene_dt_1206);
scene_lights_1142.update(scene_dt_1206);}
function scene_fn1241(scene_p_1242:Writer=changetype<Writer>(0)):void{if(scene_hit_1150){let scene_k_1244:f64=(f64(scene_t_1146) - f64(scene_FLY_1068));let scene_fade_1246:f64=(f64(1.0) - f64(smooth((f64(3.8) - f64(1.0)),(f64(3.8) - f64(0.2)),scene_t_1146)));let scene_rx_1248:f64=(f64(16.0) * f64(Math.min(1.0,(f64(scene_k_1244) / f64(0.06)))));
{let scene_y_1250:f64=0.0;for(;(scene_y_1250 <= f64(2.0));scene_y_1250++){let scene_x_1252:f64=Math.floor(-(scene_rx_1248));for(;(scene_x_1252 <= f64(Math.ceil(scene_rx_1248)));scene_x_1252++){let scene_d_1254:f64=hypot((f64(((f64(scene_x_1252) + f64(0.5)))) / f64(scene_rx_1248)),(f64(((f64(scene_y_1250) + f64(0.5)))) / f64(4.0)));
if((scene_d_1254 > f64(1.0)))continue;
let scene_T_1256:f64=(f64((f64(pow(clamp((f64(1.0) - f64((f64(scene_k_1244) / f64(1.4))))),1.4)) * f64(((f64(1.25) - f64(scene_d_1254)))))) - f64((f64(rand((f64((f64(scene_x_1252) * f64(31.0))) + f64(scene_y_1250)),3.0)) * f64(0.35))));
scene_p_1242.dot(scene_x_1252,scene_y_1250,((scene_T_1256 > f64(0.06))?$get7089(scene_F_1119,Math.max(1.0,Math.min(8.0,round((f64(scene_T_1256) * f64(8.0)))))):((scene_d_1254 < f64(0.5))?hex(-15594995.0):hex(-14872041.0))),scene_fade_1246);}}}
let scene_q_1258:f64=(f64(scene_k_1244) / f64(0.45));
if((scene_q_1258 < f64(1.0)))support_band_609(scene_p_1242,0.0,0.5,(f64(60.0) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64(scene_q_1258)),3.0)))))),0.16,Math.max(1.0,(f64(4.0) * f64(((f64(1.0) - f64(scene_q_1258)))))),(f64(1.15) - f64(scene_q_1258)),[scene_stone_1134.v_body,scene_stone_1134.v_light,$get7090(scene_F_1119,4.0),$get7091(scene_F_1119,7.0)],scene_fn1262);}}
function scene_fn1262(scene_g_1263:f64=NaN):bool{return (sin(scene_g_1263) < f64(0.0));
return false;}
function scene_fn1266(scene_p_1267:Writer=changetype<Writer>(0)):void{let scene_list_1269:Array<Record3181>=scene_smoke_1138.puffs();
shared_cloud_836(scene_p_1267,scene_list_1269,scene_SM_1123,[$get7092(scene_SM_1123,0.0),mix($get7093(scene_F_1119,1.0),$get7094(scene_SM_1123,1.0),0.5),mix($get7095(scene_F_1119,2.0),$get7096(scene_SM_1123,2.0),0.4),$get7097(scene_F_1119,3.0),$get7098(scene_F_1119,4.0),$get7099(scene_F_1119,6.0),$get7100(scene_F_1119,7.0)],$object7101(1.4,0.82,1.4));
if(scene_hit_1150){let scene_q_1271:f64=(f64(((f64(scene_t_1146) - f64(scene_FLY_1068)))) / f64(0.45));
if((scene_q_1271 < f64(1.0)))support_band_609(scene_p_1267,0.0,0.5,(f64(60.0) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64(scene_q_1271)),3.0)))))),0.16,Math.max(1.0,(f64(4.0) * f64(((f64(1.0) - f64(scene_q_1271)))))),(f64(1.15) - f64(scene_q_1271)),[scene_stone_1134.v_body,scene_stone_1134.v_light,$get7102(scene_F_1119,4.0),$get7103(scene_F_1119,7.0)],scene_fn1275);}
{const $items7104=scene_rocks_1140.v_list;for(let $i7105:i32=0;$i7105<$items7104.length;$i7105++){scene_b_1278=$items7104[$i7105];{scene_r_1280=(f64(0.6) + f64((f64(scene_b_1278!.v_s) * f64(0.75))));scene_fade_1282=Math.min(1.0,(f64(scene_b_1278!.v_life) / f64(0.5)));scene_lx_1284=(f64((f64(cos(scene_b_1278!.v_a)) * f64(scene_r_1280))) * f64(0.4));scene_ly_1286=(f64((f64(sin(scene_b_1278!.v_a)) * f64(scene_r_1280))) * f64(0.4));
scene_p_1267.shade((f64((f64(scene_b_1278!.v_x) - f64(scene_r_1280))) - f64(1.0)),(f64((f64(scene_b_1278!.v_y) - f64(scene_r_1280))) - f64(1.0)),(f64((f64(scene_b_1278!.v_x) + f64(scene_r_1280))) + f64(1.0)),(f64((f64(scene_b_1278!.v_y) + f64(scene_r_1280))) + f64(1.0)),scene_fn1292);}}}
scene_ps_1136.draw();
if((scene_t_1146 < f64(scene_FLY_1068))){let scene_u_1305:f64=scene_progress_1105(scene_t_1146);const $bind7106:Array<f64>=scene_at_1072(scene_u_1305);let scene_x_1308:f64=$bind7106[0];let scene_y_1310:f64=$bind7106[1];let scene_h_1312:f64=scene_heading_1089(scene_u_1305);let scene_cx_1314:f64=cos(scene_h_1312);let scene_cy_1316:f64=sin(scene_h_1312);let scene_fr_1318:f64=Math.floor((f64(scene_t_1146) * f64(30.0)));
let scene_J_1320:f64=(f64(5.0) + f64((f64(3.0) * f64(rand(scene_fr_1318,7.0)))));
{let scene_d_1322:f64=0.0;for(;(scene_d_1322 <= f64(scene_J_1320));(scene_d_1322 += 0.5)){let scene_v_1324:f64=(f64(scene_d_1322) / f64(scene_J_1320));let scene_c_1326:f64=((scene_v_1324 < f64(0.3))?WHITE:((scene_v_1324 < f64(0.6))?$get7107(scene_F_1119,6.0):$get7108(scene_F_1119,4.0)));
scene_p_1267.dot((f64(scene_x_1308) - f64((f64(scene_cx_1314) * f64(((f64(6.5) + f64(scene_d_1322))))))),(f64(scene_y_1310) - f64((f64(scene_cy_1316) * f64(((f64(6.5) + f64(scene_d_1322))))))),scene_c_1326);
if((scene_v_1324 < f64(0.5)))scene_p_1267.dot((f64((f64(scene_x_1308) - f64((f64(scene_cx_1314) * f64(((f64(6.5) + f64(scene_d_1322)))))))) - f64((f64(scene_cy_1316) * f64(0.8)))),(f64((f64(scene_y_1310) - f64((f64(scene_cy_1316) * f64(((f64(6.5) + f64(scene_d_1322)))))))) + f64((f64(scene_cx_1314) * f64(0.8)))),$get7109(scene_F_1119,5.0));}}
shared_turnSprite_840(scene_p_1267,scene_MISSILE_1112,scene_pal_1144,scene_x_1308,scene_y_1310,scene_h_1312,6.0,2.5);
scene_p_1267.glow((f64(scene_x_1308) - f64((f64(scene_cx_1314) * f64(8.0)))),(f64(scene_y_1310) - f64((f64(scene_cy_1316) * f64(8.0)))),18.0,$get7110(scene_F_1119,4.0),0.5);
scene_p_1267.glow((f64(scene_x_1308) - f64((f64(scene_cx_1314) * f64(7.0)))),(f64(scene_y_1310) - f64((f64(scene_cy_1316) * f64(7.0)))),6.0,$get7111(scene_F_1119,7.0),0.5);}
scene_k_1328=(f64(scene_t_1146) - f64(scene_FLY_1068));
if(($logical7112=(scene_k_1328 >= f64(0.0)),$logical7112?(scene_k_1328 < f64(0.07)):false)){let scene_r_1330:f64=(f64(14.0) * f64(((f64(0.8) + f64((f64(0.2) * f64(((f64(1.0) - f64((f64(scene_k_1328) / f64(0.07))))))))))));
scene_p_1267.circle(0.0,-(6.0),(f64(scene_r_1330) + f64(1.2)),$get7113(scene_F_1119,3.0));
scene_p_1267.circle(0.0,-(6.0),scene_r_1330,((scene_k_1328 < f64(0.035))?$get7114(scene_F_1119,7.0):$get7115(scene_F_1119,6.0)));
scene_p_1267.circle(0.0,-(6.0),(f64(scene_r_1330) * f64(0.6)),((scene_k_1328 < f64(0.035))?WHITE:$get7116(scene_F_1119,7.0)));}
if(($logical7117=(scene_k_1328 >= f64(0.0)),$logical7117?(scene_k_1328 < f64(0.3)):false)){scene_rr_1332=(f64(8.0) + f64((f64(30.0) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64((f64(scene_k_1328) / f64(0.3)))),3.0))))))));
scene_p_1267.ringAlpha(0.0,-(6.0),scene_rr_1332,Math.max(1.0,(f64((f64(2.5) * f64(((f64(1.0) - f64((f64(scene_k_1328) / f64(0.3)))))))) + f64(0.4))),$get7118(scene_F_1119,5.0),scene_fn1337);}
scene_lights_1142.draw();}
function scene_fn1275(scene_g_1276:f64=NaN):bool{return (sin(scene_g_1276) >= f64(0.0));
return false;}
function scene_fn1292(scene_x_1293:f64=NaN,scene_y_1294:f64=NaN,scene_out_1295:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1297:f64=(f64(scene_x_1293) - f64(scene_b_1278!.v_x));let scene_dy_1299:f64=(f64(scene_y_1294) - f64(scene_b_1278!.v_y));let scene_d_1301:f64=hypot((f64(scene_dx_1297) * f64(1.15)),scene_dy_1299);
if((scene_d_1301 > f64((f64(scene_r_1280) + f64(0.9)))))return NaN;
let scene_lit_1303:f64=(f64((f64(scene_dx_1297) * f64(scene_lx_1284))) + f64((f64(scene_dy_1299) * f64(scene_ly_1286))));
(scene_out_1295.c = ((scene_d_1301 > f64(scene_r_1280))?hex(-14543846.0):((scene_lit_1303 < f64(-(0.4)))?scene_stone_1134.v_light:((scene_lit_1303 > f64(0.6))?scene_stone_1134.v_shade:scene_stone_1134.v_body))));
(scene_out_1295.a = scene_fade_1282);
return NaN;}
function scene_fn1337(scene_v_1338:f64=NaN,scene_ang_1339:f64=NaN):f64{return ((((f64(-(6.0)) + f64((f64(sin(scene_ang_1339)) * f64(scene_rr_1332)))) > f64(0.0))?0.0:Math.min(1.0,(f64(((f64(1.0) - f64((f64(scene_k_1328) / f64(0.3)))))) * f64(1.6)))));
return NaN;}
let numbers_invLerp_364:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn370;
let numbers_remap_375:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=numbers_fn383;
let numbers_fract_390:((a0:f64)=>f64)=numbers_fn394;
let numbers_seg_397:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn403;
let numbers_bump_408:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn414;
let numbers_pingpong_419:((a0:f64)=>f64)=numbers_fn423;
let numbers_dist_426:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn433;
let numbers_angleTo_439:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn446;
let color_ramp_452:((a0:Array<f64>)=>Array<f64>)=color_fn456;
let support_GRAVITY_613:f64=950.0;
let support_PF_615:Record1912=$object7119(1.0,2.0,4.0);
let support_B_617:Record1924=$object7120(0.0,1.0,2.0);
let scene_FLY_1068:f64=1.15;
let scene_PATH_1070:Array<Array<f64>|null>=[[-(130.0),-(22.0)],[-(114.0),-(110.0)],[-(30.0),-(120.0)],[0.0,0.0]];
let scene_at_1072:((a0:f64)=>Array<f64>)=scene_fn1076;
let scene_heading_1089:((a0:f64)=>f64)=scene_fn1093;
let scene_progress_1105:((a0:f64)=>f64)=scene_fn1109;
let scene_MISSILE_1112:Array<string>=["ff..........",".fhhhhhhhre.","nmmmmmmmmrrw",".fsssssssrd.","ff.........."];
function $array6937(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6938():Record473{const r=new Record473();return r;}
function $get6940(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6941(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6943(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6947(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6948(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6949():Record514{const r=new Record514();return r;}
function $get6951(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6953(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6955(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6958(a0:f64):Record1835{const r=new Record1835();r.v_length=a0;return r;}
function $from6960(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6962(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6966(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6971():Record2755{const r=new Record2755();return r;}
function $array6972(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6984():Record844{const r=new Record844();return r;}
function $store6990(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store6991(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store6992(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get6996(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6999(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7000(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7001(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7002(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7003(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7004(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7005(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7010(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7011(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get7012(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7013(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7014(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key7018(a:Record4252,k:string):f64{if(k=="f")return a.v_f;if(k=="h")return a.v_h;if(k=="m")return a.v_m;if(k=="s")return a.v_s;if(k=="n")return a.v_n;if(k=="r")return a.v_r;if(k=="e")return a.v_e;if(k=="d")return a.v_d;if(k=="w")return a.v_w;return NaN;}
function $get7019(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7020(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7021(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7022(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7023(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7024(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7025(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7026(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7027(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7028(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7029(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7030(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7031(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7032(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7033(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7034(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7035(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7036(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7037(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7038(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7039(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7040(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7041(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7042(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7043(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7044(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7045(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7046(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7047(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7048(a0:f64,a1:f64,a2:f64,a3:f64):Record4563{const r=new Record4563();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;return r;}
function $get7050(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7052(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7049(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4596{const r=new Record4596();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get7054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7058(a0:((a0:f64)=>f64)):Record4626{const r=new Record4626();r.v_ground=a0;return r;}
function $get7060(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7063(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7059(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record4252{const r=new Record4252();r.v_f=a0;r.v_h=a1;r.v_m=a2;r.v_s=a3;r.v_n=a4;r.v_r=a5;r.v_e=a6;r.v_d=a7;r.v_w=a8;return r;}
function $get7068(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7069(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7070(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7071(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7074(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7075(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7076(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7077(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7073(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record3686|null{const r=new Record3686();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_warm=a8;r.v_rise=a9;return r;}
function $object7078(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5365{const r=new Record5365();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get7079(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7080(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1969|null{const r=new Record1969();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $object7081(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record3686|null{const r=new Record3686();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_warm=a9;r.v_rise=a10;r.v_drag=a11;r.v_delay=a12;return r;}
function $object7082(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record3686|null{const r=new Record3686();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_warm=a9;r.v_rise=a10;r.v_drag=a11;return r;}
function $object7085(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record3686|null{const r=new Record3686();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_warm=a9;r.v_rise=a10;r.v_drag=a11;r.v_grow=a12;return r;}
function $get7089(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7092(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7093(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7094(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7096(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7100(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7101(a0:f64,a1:f64,a2:f64):Record844{const r=new Record844();r.v_dens=a0;r.v_max=a1;r.v_lit=a2;return r;}
function $get7102(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7103(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7107(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7108(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7109(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7110(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7111(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7115(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7116(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7118(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7119(a0:f64,a1:f64,a2:f64):Record1912{const r=new Record1912();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7120(a0:f64,a1:f64,a2:f64):Record1924{const r=new Record1924();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object7122(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1969|null,a12:f64,a13:f64):Record1969|null{const r=new Record1969();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get7124(a:Array<Record1969|null>,i:f64):Record1969|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1969>(0);}
function $array7131(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7133(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7134(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7135(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7136(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7137(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7138():Record4626{const r=new Record4626();return r;}
function $object7140(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Record3686|null):Record3686|null{const r=new Record3686();r.v_vx=a0;r.v_vy=a1;r.v_drag=a2;r.v_rise=a3;r.v_grow=a4;r.v_curl=a5;r.v_a=a6;r.v_b=a7;r.v_warm=a8;r.v_delay=a9;r.v_age=a10;r.v_seed=a11;if(!isNaN(a12!.v_vx)){r.v_vx=a12!.v_vx;}if(!isNaN(a12!.v_vy)){r.v_vy=a12!.v_vy;}if(!isNaN(a12!.v_drag)){r.v_drag=a12!.v_drag;}if(!isNaN(a12!.v_rise)){r.v_rise=a12!.v_rise;}if(!isNaN(a12!.v_grow)){r.v_grow=a12!.v_grow;}if(!isNaN(a12!.v_curl)){r.v_curl=a12!.v_curl;}if(!isNaN(a12!.v_a)){r.v_a=a12!.v_a;}if(!isNaN(a12!.v_b)){r.v_b=a12!.v_b;}if(!isNaN(a12!.v_warm)){r.v_warm=a12!.v_warm;}if(!isNaN(a12!.v_delay)){r.v_delay=a12!.v_delay;}if(!isNaN(a12!.v_age)){r.v_age=a12!.v_age;}if(!isNaN(a12!.v_seed)){r.v_seed=a12!.v_seed;}if(!isNaN(a12!.v_life)){r.v_life=a12!.v_life;}if(!isNaN(a12!.v_x)){r.v_x=a12!.v_x;}if(!isNaN(a12!.v_y)){r.v_y=a12!.v_y;}if(!isNaN(a12!.v_r0)){r.v_r0=a12!.v_r0;}if(!isNaN(a12!.v_r1)){r.v_r1=a12!.v_r1;}return r;}
function $get7142(a:Array<Record3686|null>,i:f64):Record3686|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3686>(0);}
function $object7145(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3181{const r=new Record3181();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
let savedFx:Record5365=changetype<Record5365>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1340();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_metal=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_smoke=[f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35]))),f64(i32(u32(PARAM[36])))];o.v_stone=PARAM[37];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1066(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
