// Native port of projectiles/muzzle-pistol; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1768{v_length:f64=NaN;}
class Record2688{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3114{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record850{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record1024{v_size:f64=NaN;v_spike:Array<f64>=changetype<Array<f64>>(0);v_diag:Array<f64>=changetype<Array<f64>>(0);v_cross:Array<f64>=changetype<Array<f64>>(0);v_back:Array<f64>=changetype<Array<f64>>(0);v_core:f64=NaN;}
class Record1067{v_len:f64=NaN;v_wid:f64=NaN;v_off:f64=NaN;v_a:f64=NaN;v_core:f64=NaN;}
class Record1182{v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_hit:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;}
class Record1273{v_palette:Array<f64>=changetype<Array<f64>>(0);v_brass:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record5002{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3619{v_vx:f64=NaN;v_vy:f64=NaN;v_drag:f64=NaN;v_rise:f64=NaN;v_grow:f64=NaN;v_curl:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_warm:f64=NaN;v_delay:f64=NaN;v_age:f64=NaN;v_seed:f64=NaN;v_life:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;}
class Record5343{v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_a0:f64=NaN;}
class Record5380{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1902|null>=changetype<Array<Record1902|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1867=$object6039()){(this.v_list = []);
(this.v_ground = ($nullish6040=support_opts_625.v_ground,($nullish6040==null?(support_fn628):$nullish6040)));}
add(support_b_635:Record1902|null=changetype<Record1902>(0)):void{let support_life_637:f64=($nullish6022=support_b_635!.v_life,(isNaN($nullish6022)?1.0:$nullish6022));
this.v_list.push($object6023(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1902|null=$get6025(this.v_list,support_i_649);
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
if(($logical6027=($logical6026=(support_b_651!.v_g <= f64(0.0)),$logical6026?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6027?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6028=(support_b_651!.v_bounce > f64(0.0)),$logical6028?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6029=this.v_list;for(let $i6030:i32=0;$i6030<$items6029.length;$i6030++){let support_b_663:Record1902|null=$items6029[$i6030];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6032(((($nullish6033=support_b_663!.v_ramp,($nullish6033==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6033))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6034(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6035(support_R_673,(f64(support_n_675) - f64(1.0))):$get6036(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6037(support_R_673,(f64(support_n_675) - f64(3.0))):$get6038(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class942{v_R:Rng=changetype<Rng>(0);v_list:Array<Record3619|null>=changetype<Array<Record3619|null>>(0);v_t:f64=NaN;constructor(shared_rng_948:Rng=changetype<Rng>(0)){(this.v_R = shared_rng_948);
(this.v_list = []);
(this.v_t = 0.0);}
add(shared_q_955:Record3619|null=changetype<Record3619>(0)):void{this.v_list.push($object6041(0.0,0.0,2.5,12.0,2.0,0.0,0.6,0.85,0.0,0.0,0.0,(f64(this.v_R.next()) * f64(100.0)),shared_q_955));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_965:f64=NaN):void{(this.v_t += shared_dt_965);
{let shared_i_967:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_967 >= f64(0.0));shared_i_967--){let shared_q_969:Record3619|null=$get6043(this.v_list,shared_i_967);
if((shared_q_969!.v_delay > f64(0.0))){(shared_q_969!.v_delay -= shared_dt_965);
continue;}
if((((shared_q_969!.v_age += shared_dt_965)) >= f64(shared_q_969!.v_life))){this.v_list.splice(i32(shared_i_967),i32(1.0));
continue;}
if(truth(shared_q_969!.v_curl)){let shared_c_971:f64=cos((f64(shared_q_969!.v_curl) * f64(shared_dt_965)));let shared_s_973:f64=sin((f64(shared_q_969!.v_curl) * f64(shared_dt_965)));let shared_vx_975:f64=shared_q_969!.v_vx;
(shared_q_969!.v_vx = (f64((f64(shared_vx_975) * f64(shared_c_971))) - f64((f64(shared_q_969!.v_vy) * f64(shared_s_973)))));
(shared_q_969!.v_vy = (f64((f64(shared_vx_975) * f64(shared_s_973))) + f64((f64(shared_q_969!.v_vy) * f64(shared_c_971)))));}
(shared_q_969!.v_vy -= (f64(shared_q_969!.v_rise) * f64(shared_dt_965)));
(shared_q_969!.v_vx += (f64((f64(sin((f64((f64(this.v_t) * f64(1.3))) + f64(shared_q_969!.v_seed)))) * f64(8.0))) * f64(shared_dt_965)));
(shared_q_969!.v_vx -= (f64((f64(shared_q_969!.v_vx) * f64(shared_q_969!.v_drag))) * f64(shared_dt_965)));
(shared_q_969!.v_vy -= (f64((f64(shared_q_969!.v_vy) * f64(shared_q_969!.v_drag))) * f64(shared_dt_965)));
(shared_q_969!.v_x += (f64(shared_q_969!.v_vx) * f64(shared_dt_965)));
(shared_q_969!.v_y += (f64(shared_q_969!.v_vy) * f64(shared_dt_965)));}}}
puffs():Array<Record3114>{let shared_out_982:Array<Record3114>=[];
{const $items6044=this.v_list;for(let $i6045:i32=0;$i6045<$items6044.length;$i6045++){let shared_q_984:Record3619|null=$items6044[$i6045];{if((shared_q_984!.v_delay > f64(0.0)))continue;
let shared_k_986:f64=(f64(shared_q_984!.v_age) / f64(shared_q_984!.v_life));
shared_out_982.push($object6046(shared_q_984!.v_x,shared_q_984!.v_y,(f64(shared_q_984!.v_r0) + f64((f64(((f64(shared_q_984!.v_r1) - f64(shared_q_984!.v_r0)))) * f64(((f64(1.0) - f64(exp((f64(-(shared_q_984!.v_grow)) * f64(shared_q_984!.v_age)))))))))),(f64((f64(shared_q_984!.v_a) * f64(Math.min(1.0,(f64(shared_q_984!.v_age) * f64(30.0)))))) * f64(pow((f64(1.0) - f64(shared_k_986)),1.3))),(f64(shared_q_984!.v_b) * f64(((f64(1.0) - f64((f64(shared_k_986) * f64(0.5))))))),(f64(shared_q_984!.v_warm) * f64(exp((f64(-(shared_q_984!.v_age)) * f64(5.0)))))));}}}
return shared_out_982;
return changetype<Array<Record3114>>(0);}}
class Record1845{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1857{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1902{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1867{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5869:bool=false;
let $logical5878:f64=NaN;
let $logical5879:f64=NaN;
let $logical5898:bool=false;
let $nullish5906:f64=NaN;
let $nullish5907:f64=NaN;
let $logical5908:bool=false;
let $logical5909:bool=false;
let $logical5910:bool=false;
let $logical5911:bool=false;
let $logical5913:bool=false;
let $logical5915:bool=false;
let $logical5916:bool=false;
let $logical5926:bool=false;
let $logical5927:bool=false;
let $logical5928:bool=false;
let $logical5930:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical5931:bool=false;
let $logical5942:bool=false;
let $logical5961:bool=false;
let $logical5964:bool=false;
let $logical5969:bool=false;
let $logical5970:bool=false;
let $logical5981:bool=false;
let $nullish6022:f64=NaN;
let $logical6026:bool=false;
let $logical6027:bool=false;
let $logical6028:bool=false;
let $nullish6031:Array<f64>=changetype<Array<f64>>(0);
let $nullish6033:Array<f64>=changetype<Array<f64>>(0);
let $nullish6040:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_1253:f64=NaN;
let scene_shell_1251:Record5343=changetype<Record5343>(0);
let scene_tilt_1231:f64=NaN;
let scene_shapeSeed_1229:f64=NaN;
let scene_smoke_1227:shared_Class942=changetype<shared_Class942>(0);
let scene_ps_1222:Particles=changetype<Particles>(0);
let scene_MY_1218:f64=NaN;
let scene_SM_1214:Array<f64>=changetype<Array<f64>>(0);
let scene_B_1212:Array<f64>=changetype<Array<f64>>(0);
let scene_F_1210:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1208:Record1273=changetype<Record1273>(0);
let shared_ext_1097:f64=NaN;
let shared_s_1095:f64=NaN;
let shared_c_1093:f64=NaN;
let shared_seed_1091:f64=NaN;
let shared_C_1090:Array<f64>=changetype<Array<f64>>(0);
let shared_L_1089:Array<Record1067>=changetype<Array<Record1067>>(0);
let shared_y_1087:f64=NaN;
let shared_x_1086:f64=NaN;
let shared_L_1049:Array<Record1067>=changetype<Array<Record1067>>(0);
let shared_S_1047:f64=NaN;
let shared_w_1045:f64=NaN;
let shared_k_1043:f64=NaN;
let shared_core_1041:f64=NaN;
let shared_r_1028:Rng=changetype<Rng>(0);
let shared_n_909:f64=NaN;
let shared_B_907:Float32Array=changetype<Float32Array>(0);
let shared_F_885:Float32Array=changetype<Float32Array>(0);
let shared_L_883:Float32Array=changetype<Float32Array>(0);
let shared_D_881:Float32Array=changetype<Float32Array>(0);
let shared_H_879:f64=NaN;
let shared_W_877:f64=NaN;
let shared_Y0_869:f64=NaN;
let shared_X0_867:f64=NaN;
let shared_lit_865:f64=NaN;
let shared_clip_863:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_861:f64=NaN;
let shared_dens_859:f64=NaN;
let shared_WR_857:Array<f64>=changetype<Array<f64>>(0);
let shared_R_856:Array<f64>=changetype<Array<f64>>(0);
let shared_p_854:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5869=(numbers_t_415 <= f64(numbers_t0_416)),$logical5869?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5870((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5871()):Array<Array<f64>|null>{const $bind5872:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5872.v_jag)?0.22:$bind5872.v_jag);let shape_depth_485:f64=(isNaN($bind5872.v_depth)?5.0:$bind5872.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5873(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5875:Array<f64>|null=$get5874(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5875![0];let shape_ay_498:f64=$bind5875![1];const $bind5877:Array<f64>|null=$get5876(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5877![0];let shape_by_503:f64=$bind5877![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5881(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5878=shape_L_509,truth($logical5878)?$logical5878:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5879=shape_L_509,truth($logical5879)?$logical5879:1.0)))))) * f64(shape_off_511))))],$get5880(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5882()):Array<Array<Array<f64>|null>>{const $bind5883:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5883.v_count)?3.0:$bind5883.v_count);let shape_len_523:f64=(isNaN($bind5883.v_len)?20.0:$bind5883.v_len);let shape_jag_525:f64=(isNaN($bind5883.v_jag)?0.3:$bind5883.v_jag);let shape_spread_527:f64=(isNaN($bind5883.v_spread)?0.9:$bind5883.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5885:Array<f64>|null=$get5884(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5885![0];let shape_y_538:f64=$bind5885![1];const $bind5887:Array<f64>|null=$get5886(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5887![0];let shape_py_543:f64=$bind5887![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5888(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5893(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5895((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5896(support_R_707,(f64(support_n_709) - f64(2.0))):$get5897(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5898=(support_r_739 <= f64(0.0)),$logical5898?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5899((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5900(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5901(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5902(support_R_750,(f64(support_n_752) - f64(3.0))):$get5903(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2688=$object5904()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5905((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5906=support_opts_786.v_a,(isNaN($nullish5906)?1.0:$nullish5906));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5907=support_opts_786.v_glint,(isNaN($nullish5907)?-(1.0):$nullish5907));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5911=($logical5909=($logical5908=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5908?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5909?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5911?true:(($logical5910=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5910?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5912(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5913=(support_glint_805 >= f64(0.0)),$logical5913?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5914(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5916=($logical5915=(support_u_816 >= f64(0.0)),$logical5915?(support_u_816 <= f64(1.0)):false),$logical5916?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_cloud_836($arg0:Writer=changetype<Writer>(0),shared_list_855:Array<Record3114>=changetype<Array<Record3114>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record850=$object5917()):void{shared_p_854=$arg0;shared_R_856=$arg2;shared_WR_857=$arg3;const $bind5918:Record850=$arg4;shared_dens_859=(isNaN($bind5918.v_dens)?1.5:$bind5918.v_dens);shared_max_861=(isNaN($bind5918.v_max)?0.86:$bind5918.v_max);shared_clip_863=$bind5918.v_clip;shared_lit_865=(isNaN($bind5918.v_lit)?1.0:$bind5918.v_lit);if(!(truth(shared_list_855.length)))return;
shared_X0_867=Infinity;shared_Y0_869=Infinity;let shared_X1_871:f64=-(Infinity);let shared_Y1_873:f64=-(Infinity);
{const $items5919=shared_list_855;for(let $i5920:i32=0;$i5920<$items5919.length;$i5920++){let shared_q_875:Record3114=$items5919[$i5920];{(shared_X0_867 = Math.min(shared_X0_867,Math.floor((f64(shared_q_875.v_x) - f64(shared_q_875.v_r)))));
(shared_X1_871 = Math.max(shared_X1_871,Math.ceil((f64(shared_q_875.v_x) + f64(shared_q_875.v_r)))));
(shared_Y0_869 = Math.min(shared_Y0_869,Math.floor((f64(shared_q_875.v_y) - f64(shared_q_875.v_r)))));
(shared_Y1_873 = Math.max(shared_Y1_873,Math.ceil((f64(shared_q_875.v_y) + f64(shared_q_875.v_r)))));}}}
shared_W_877=(f64((f64(shared_X1_871) - f64(shared_X0_867))) + f64(3.0));shared_H_879=(f64((f64(shared_Y1_873) - f64(shared_Y0_869))) + f64(3.0));shared_D_881=new Float32Array(i32((f64(shared_W_877) * f64(shared_H_879))));shared_L_883=new Float32Array(i32((f64(shared_W_877) * f64(shared_H_879))));shared_F_885=new Float32Array(i32((f64(shared_W_877) * f64(shared_H_879))));
(shared_X0_867-- , shared_Y0_869--);
{const $items5921=shared_list_855;for(let $i5922:i32=0;$i5922<$items5921.length;$i5922++){let shared_q_887:Record3114=$items5921[$i5922];{let shared_r_889:f64=shared_q_887.v_r;let shared_r2_891:f64=(f64(shared_r_889) * f64(shared_r_889));
{let shared_y_893:f64=Math.floor((f64(shared_q_887.v_y) - f64(shared_r_889)));for(;(shared_y_893 <= f64(Math.ceil((f64(shared_q_887.v_y) + f64(shared_r_889)))));shared_y_893++){let shared_dy_895:f64=(f64((f64(shared_y_893) + f64(0.5))) - f64(shared_q_887.v_y));
{let shared_x_897:f64=Math.floor((f64(shared_q_887.v_x) - f64(shared_r_889)));for(;(shared_x_897 <= f64(Math.ceil((f64(shared_q_887.v_x) + f64(shared_r_889)))));shared_x_897++){let shared_dx_899:f64=(f64((f64(shared_x_897) + f64(0.5))) - f64(shared_q_887.v_x));let shared_d2_901:f64=(f64(((f64((f64(shared_dx_899) * f64(shared_dx_899))) + f64((f64(shared_dy_895) * f64(shared_dy_895)))))) / f64(shared_r2_891));
if((shared_d2_901 >= f64(1.0)))continue;
let shared_k_903:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_901)))) * f64(shared_q_887.v_a));let shared_i_905:f64=(f64((f64(((f64(shared_y_893) - f64(shared_Y0_869)))) * f64(shared_W_877))) + f64(((f64(shared_x_897) - f64(shared_X0_867)))));
$store5923(shared_D_881,shared_i_905,shared_k_903);
$store5924(shared_L_883,shared_i_905,(f64(shared_k_903) * f64(shared_q_887.v_b)));
$store5925(shared_F_885,shared_i_905,(f64((f64(shared_k_903) * f64(shared_q_887.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_899) / f64(shared_r_889)))))))))))));}}}}}}}
shared_B_907=shared_blur_838(shared_blur_838(shared_D_881,shared_W_877,shared_H_879,1.0,2.0),shared_W_877,shared_H_879,shared_W_877,2.0);shared_n_909=shared_R_856.length;
shared_p_854.each((f64(shared_X0_867) + f64(1.0)),(f64(shared_Y0_869) + f64(1.0)),(f64(shared_X1_871) + f64(1.0)),(f64(shared_Y1_873) + f64(1.0)),shared_fn916);}
function shared_fn916(shared_lx_917:f64=NaN,shared_ly_918:f64=NaN,shared_sx_919:f64=NaN,shared_sy_920:f64=NaN):void{let shared_cx_922:f64=(f64(Math.floor(shared_lx_917)) - f64(shared_X0_867));let shared_cy_924:f64=(f64(Math.floor(shared_ly_918)) - f64(shared_Y0_869));
if(($logical5928=($logical5927=($logical5926=(shared_cx_922 < f64(1.0)),$logical5926?true:(shared_cy_924 < f64(1.0))),$logical5927?true:(shared_cx_922 >= f64((f64(shared_W_877) - f64(1.0))))),$logical5928?true:(shared_cy_924 >= f64((f64(shared_H_879) - f64(1.0))))))return;
let shared_i_926:f64=(f64((f64(shared_cy_924) * f64(shared_W_877))) + f64(shared_cx_922));let shared_d_928:f64=$get5929(shared_D_881,shared_i_926);
if(($logical5931=(shared_d_928 < f64(0.05)),$logical5931?true:(($logical5930=shared_clip_863,(changetype<usize>($logical5930)!=0)?!(truth(shared_clip_863(shared_lx_917,shared_ly_918))):false))))return;
let shared_a_930:f64=Math.min(shared_max_861,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_928)) * f64(shared_dens_859))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_930 < f64(0.15)))return;
let shared_gy_932:f64=(f64($get5932(shared_B_907,(f64(shared_i_926) + f64(shared_W_877)))) - f64($get5933(shared_B_907,(f64(shared_i_926) - f64(shared_W_877)))));let shared_gx_934:f64=(f64($get5934(shared_B_907,(f64(shared_i_926) + f64(1.0)))) - f64($get5935(shared_B_907,(f64(shared_i_926) - f64(1.0)))));let shared_up_936:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_932) * f64(0.9))) + f64((f64(shared_gx_934) * f64(0.35)))))) / f64(((f64((f64($get5936(shared_B_907,shared_i_926)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_865)))));
let shared_w_938:f64=(f64($get5937(shared_F_885,shared_i_926)) / f64(shared_d_928));let shared_j_940:f64=clamp(round((f64((f64((f64((f64(((f64($get5938(shared_L_883,shared_i_926)) / f64(shared_d_928)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_936)))))))) * f64(((f64(shared_n_909) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_938) * f64(1.5))))),0.0,(f64(shared_n_909) - f64(1.0)));
shared_p_854.blendPx(shared_sx_919,shared_sy_920,((shared_w_938 > f64(0.03))?mix($get5939(shared_R_856,shared_j_940),$get5940(shared_WR_857,shared_j_940),Math.min(0.9,(f64(Math.ceil((f64(shared_w_938) * f64(10.0)))) / f64(10.0)))):$get5941(shared_R_856,shared_j_940)),shared_a_930);}
function shared_blur_838(shared_src_995:Float32Array=changetype<Float32Array>(0),shared_w_996:f64=NaN,shared_h_997:f64=NaN,shared_step_998:f64=NaN,shared_r_999:f64=NaN):Float32Array{let shared_out_1001:Float32Array=new Float32Array(i32(shared_src_995.length));let shared_n_1003:f64=((shared_step_998 == 1.0)?shared_w_996:shared_h_997);let shared_lines_1005:f64=((shared_step_998 == 1.0)?shared_h_997:shared_w_996);let shared_k_1007:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_999))) + f64(1.0)))));
{let shared_l_1009:f64=0.0;for(;(shared_l_1009 < f64(shared_lines_1005));shared_l_1009++){let shared_base_1011:f64=((shared_step_998 == 1.0)?(f64(shared_l_1009) * f64(shared_w_996)):shared_l_1009);
let shared_acc_1013:f64=0.0;
{let shared_j_1015:f64=-(shared_r_999);for(;(shared_j_1015 <= f64(shared_r_999));shared_j_1015++)(shared_acc_1013 += (($logical5942=(shared_j_1015 >= f64(0.0)),$logical5942?(shared_j_1015 < f64(shared_n_1003)):false)?$get5943(shared_src_995,(f64(shared_base_1011) + f64((f64(shared_j_1015) * f64(shared_step_998))))):0.0));}
{let shared_j_1017:f64=0.0;for(;(shared_j_1017 < f64(shared_n_1003));shared_j_1017++){$store5944(shared_out_1001,(f64(shared_base_1011) + f64((f64(shared_j_1017) * f64(shared_step_998)))),(f64(shared_acc_1013) * f64(shared_k_1007)));
let shared_a_1019:f64=(f64(shared_j_1017) - f64(shared_r_999));let shared_b_1021:f64=(f64((f64(shared_j_1017) + f64(shared_r_999))) + f64(1.0));
if((shared_a_1019 >= f64(0.0)))(shared_acc_1013 -= $get5945(shared_src_995,(f64(shared_base_1011) + f64((f64(shared_a_1019) * f64(shared_step_998))))));
if((shared_b_1021 < f64(shared_n_1003)))(shared_acc_1013 += $get5946(shared_src_995,(f64(shared_base_1011) + f64((f64(shared_b_1021) * f64(shared_step_998))))));}}}}
return shared_out_1001;
return changetype<Float32Array>(0);}
function shared_flashShape_840($arg0:Rng=changetype<Rng>(0),shared_f_1029:f64=NaN,$arg2:Record1024=$object5947()):Array<Record1067>{shared_r_1028=$arg0;const $bind5948:Record1024=$arg2;let shared_size_1031:f64=(isNaN($bind5948.v_size)?1.0:$bind5948.v_size);let shared_spike_1033:Array<f64>=($bind5948.v_spike==null?[12.0,20.0]:$bind5948.v_spike);let shared_diag_1035:Array<f64>=($bind5948.v_diag==null?[5.0,10.0]:$bind5948.v_diag);let shared_cross_1037:Array<f64>=($bind5948.v_cross==null?[3.0,6.0]:$bind5948.v_cross);let shared_back_1039:Array<f64>=($bind5948.v_back==null?[2.0,4.5]:$bind5948.v_back);shared_core_1041=(isNaN($bind5948.v_core)?0.7:$bind5948.v_core);shared_k_1043=((shared_f_1029 == 1.0)?1.0:0.6);shared_w_1045=((shared_f_1029 == 1.0)?1.0:0.72);shared_S_1047=shared_size_1031;
shared_L_1049=[$object5949(0.5,shared_r_1028.range(-(0.08),0.08),(f64((f64(shared_r_1028.range(5.5,8.0)) * f64(shared_S_1047))) * f64(shared_k_1043)),(f64((f64(shared_r_1028.range(2.1,2.6)) * f64(shared_S_1047))) * f64(shared_w_1045)),(f64(0.5) * f64(shared_core_1041))),$object5950(2.0,shared_r_1028.range(-(0.07),0.07),(f64((f64(shared_r_1028.range($get5951(shared_spike_1033,0.0),$get5952(shared_spike_1033,1.0))) * f64(shared_S_1047))) * f64(shared_k_1043)),(f64((f64(shared_r_1028.range(1.0,1.3)) * f64(shared_S_1047))) * f64(shared_w_1045)),(f64(0.35) * f64(shared_core_1041)))];
let shared_ray_1051:((a0:f64,a1:f64,a2:f64,a3:bool)=>f64)=shared_fn1058;
{const $items5953=[-(1.0),1.0];for(let $i5954:i32=0;$i5954<$items5953.length;$i5954++){let shared_s_1064:f64=$items5953[$i5954];{shared_ray_1051((f64(shared_s_1064) * f64(shared_r_1028.range(0.3,0.8))),shared_r_1028.range($get5955(shared_diag_1035,0.0),$get5956(shared_diag_1035,1.0)),shared_r_1028.range(1.1,1.5),shared_r_1028.chance(0.85));
shared_ray_1051((f64(shared_s_1064) * f64(shared_r_1028.range(1.15,1.7))),shared_r_1028.range($get5957(shared_cross_1037,0.0),$get5958(shared_cross_1037,1.0)),shared_r_1028.range(1.0,1.3),shared_r_1028.chance(0.6));
shared_ray_1051((f64(shared_s_1064) * f64(shared_r_1028.range(2.0,2.7))),shared_r_1028.range($get5959(shared_back_1039,0.0),$get5960(shared_back_1039,1.0)),1.0,($logical5961=shared_r_1028.chance(0.7),$logical5961?(shared_f_1029 == 1.0):false));}}}
return shared_L_1049;
return changetype<Array<Record1067>>(0);}
function shared_fn1058(shared_a_1059:f64=NaN,shared_len_1060:f64=NaN,shared_wid_1061:f64=NaN,shared_on_1062:bool=false):f64{return ($logical5964=shared_on_1062,$logical5964?shared_L_1049.push($object5962(shared_r_1028.range(0.5,2.0),shared_a_1059,(f64((f64(shared_len_1060) * f64(shared_S_1047))) * f64(shared_k_1043)),(f64((f64(shared_wid_1061) * f64(shared_S_1047))) * f64(shared_w_1045)),(f64(0.25) * f64(shared_core_1041)))):0.0);
return NaN;}
function shared_fn1071(shared_l_1072:Record1067=changetype<Record1067>(0),shared_u_1073:f64=NaN):f64{let shared_k_1075:f64=(f64(shared_u_1073) / f64(shared_l_1072.v_len));
return (f64((f64(shared_l_1072.v_wid) * f64(pow(Math.max(0.0,(f64(1.0) - f64(shared_k_1075))),0.8)))) * f64(Math.min(1.0,(f64(0.45) + f64((f64(shared_k_1075) * f64(3.0)))))));
return NaN;}
function shared_flash_842(shared_p_1085:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_a_1088:f64=NaN,$arg4:Array<Record1067>=changetype<Array<Record1067>>(0),$arg5:Array<f64>=changetype<Array<f64>>(0),$arg6:f64=NaN):f64{shared_x_1086=$arg1;shared_y_1087=$arg2;shared_L_1089=$arg4;shared_C_1090=$arg5;shared_seed_1091=$arg6;shared_c_1093=cos(shared_a_1088);shared_s_1095=sin(shared_a_1088);
shared_ext_1097=2.0;
{const $items5965=shared_L_1089;for(let $i5966:i32=0;$i5966<$items5965.length;$i5966++){let shared_l_1099:Record1067=$items5965[$i5966];(shared_ext_1097 = Math.max(shared_ext_1097,(f64((f64(shared_l_1099.v_off) + f64(shared_l_1099.v_len))) + f64(2.0))));}}
shared_p_1085.shade((f64(shared_x_1086) - f64(shared_ext_1097)),(f64(shared_y_1087) - f64(shared_ext_1097)),(f64(shared_x_1086) + f64(shared_ext_1097)),(f64(shared_y_1087) + f64(shared_ext_1097)),shared_fn1104);
return shared_ext_1097;
return NaN;}
function shared_fn1104(shared_px_1105:f64=NaN,shared_py_1106:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1108:f64=(f64(shared_px_1105) - f64(shared_x_1086));let shared_dy_1110:f64=(f64(shared_py_1106) - f64(shared_y_1087));let shared_along_1112:f64=(f64((f64(shared_dx_1108) * f64(shared_c_1093))) + f64((f64(shared_dy_1110) * f64(shared_s_1095))));let shared_across_1114:f64=(f64((f64(-(shared_dx_1108)) * f64(shared_s_1095))) + f64((f64(shared_dy_1110) * f64(shared_c_1093))));
let shared_m_1116:f64=-(9.0);let shared_hot_1118:bool=false;let shared_warm_1120:bool=false;
{const $items5967=shared_L_1089;for(let $i5968:i32=0;$i5968<$items5967.length;$i5968++){let shared_l_1122:Record1067=$items5967[$i5968];{let shared_ca_1124:f64=cos(shared_l_1122.v_a);let shared_sa_1126:f64=sin(shared_l_1122.v_a);let shared_lu_1128:f64=(f64((f64(((f64(shared_along_1112) - f64(shared_l_1122.v_off)))) * f64(shared_ca_1124))) + f64((f64(shared_across_1114) * f64(shared_sa_1126))));let shared_lv_1130:f64=(f64((f64(-(((f64(shared_along_1112) - f64(shared_l_1122.v_off))))) * f64(shared_sa_1126))) + f64((f64(shared_across_1114) * f64(shared_ca_1124))));
if(($logical5969=(shared_lu_1128 < f64(-(1.5))),$logical5969?true:(shared_lu_1128 > f64((f64(shared_l_1122.v_len) + f64(1.0))))))continue;
let shared_r_1132:f64=shared_profile_1066(shared_l_1122,Math.max(0.0,shared_lu_1128));let shared_mm_1134:f64=(f64(shared_r_1132) - f64(Math.abs(shared_lv_1130)));
if((shared_mm_1134 > f64(shared_m_1116)))(shared_m_1116 = shared_mm_1134);
if(($logical5970=(shared_lu_1128 < f64((f64(shared_l_1122.v_len) * f64(shared_l_1122.v_core)))),$logical5970?(Math.abs(shared_lv_1130) <= f64((f64(shared_r_1132) * f64(0.5)))):false))(shared_hot_1118 = true);
if((shared_mm_1134 > f64((f64(shared_r_1132) * f64(0.4)))))(shared_warm_1120 = true);}}}
let shared_dm_1136:f64=(f64(1.6) - f64(hypot((f64(shared_along_1112) - f64(0.5)),shared_across_1114)));
if((shared_dm_1136 > f64(shared_m_1116)))(shared_m_1116 = shared_dm_1136);
if((shared_dm_1136 > f64(0.6)))(shared_hot_1118 = true);
(shared_m_1116 += (f64((f64(((f64(rand((f64((f64(Math.floor(shared_px_1105)) * f64(73.0))) + f64((f64(Math.floor(shared_py_1106)) * f64(151.0)))),shared_seed_1091)) - f64(0.5)))) * f64(0.5))) * f64(Math.min(1.0,(f64(shared_ext_1097) / f64(14.0))))));
if((shared_m_1116 < f64(-(0.85))))return NaN;
return ((shared_m_1116 < f64(0.0))?$get5971(shared_C_1090,3.0):(shared_hot_1118?$get5972(shared_C_1090,0.0):(shared_warm_1120?$get5973(shared_C_1090,1.0):$get5974(shared_C_1090,2.0))));
return NaN;}
function shared_casing_844(shared_x_1150:f64=NaN,shared_y_1151:f64=NaN,shared_vx_1152:f64=NaN,shared_vy_1153:f64=NaN,shared_va_1154:f64=NaN,shared_age_1155:f64=NaN,shared_g_1156:f64=NaN,shared_floor_1157:f64=NaN,shared_bounce_1158:f64=0.42,shared_a0_1159:f64=0.0):Record1182{let shared_t0_1161:f64=0.0;let shared_a_1163:f64=shared_a0_1159;let shared_hit_1165:f64=-(1.0);
{let shared_n_1167:f64=0.0;for(;(shared_n_1167 < f64(6.0));shared_n_1167++){let shared_d_1169:f64=(f64(shared_floor_1157) - f64(shared_y_1151));let shared_T_1171:f64=(f64(((f64(-(shared_vy_1153)) + f64(Math.sqrt(Math.max(0.0,(f64((f64(shared_vy_1153) * f64(shared_vy_1153))) + f64((f64((f64(2.0) * f64(shared_g_1156))) * f64(shared_d_1169)))))))))) / f64(shared_g_1156));
if(((f64(shared_age_1155) - f64(shared_t0_1161)) < f64(shared_T_1171))){let shared_u_1173:f64=(f64(shared_age_1155) - f64(shared_t0_1161));
return $object5975((f64(shared_x_1150) + f64((f64(shared_vx_1152) * f64(shared_u_1173)))),(f64((f64(shared_y_1151) + f64((f64(shared_vy_1153) * f64(shared_u_1173))))) + f64((f64((f64((f64(0.5) * f64(shared_g_1156))) * f64(shared_u_1173))) * f64(shared_u_1173)))),(f64(shared_a_1163) + f64((f64(shared_va_1154) * f64(shared_u_1173)))),false,shared_hit_1165);}
(shared_x_1150 += (f64(shared_vx_1152) * f64(shared_T_1171)));
(shared_a_1163 += (f64(shared_va_1154) * f64(shared_T_1171)));
(shared_t0_1161 += shared_T_1171);
(shared_hit_1165 = (f64(shared_age_1155) - f64(shared_t0_1161)));
let shared_vin_1175:f64=(f64(shared_vy_1153) + f64((f64(shared_g_1156) * f64(shared_T_1171))));
(shared_y_1151 = shared_floor_1157);
if(((f64(shared_vin_1175) * f64(shared_bounce_1158)) < f64(45.0))){let shared_u_1177:f64=(f64(shared_age_1155) - f64(shared_t0_1161));let shared_k_1179:f64=7.0;let shared_s_1181:f64=(f64(((f64(1.0) - f64(exp((f64(-(shared_k_1179)) * f64(shared_u_1177))))))) / f64(shared_k_1179));
return $object5976((f64(shared_x_1150) + f64((f64((f64(shared_vx_1152) * f64(0.6))) * f64(shared_s_1181)))),shared_floor_1157,(f64(round((f64(shared_a_1163) / f64(Math.PI)))) * f64(Math.PI)),true,shared_hit_1165);}
(shared_vy_1153 = (f64(-(shared_vin_1175)) * f64(shared_bounce_1158)));
(shared_vx_1152 *= 0.55);
(shared_va_1154 *= 0.6);}}
return $object5977(shared_x_1150,shared_floor_1157,(f64(round((f64(shared_a_1163) / f64(Math.PI)))) * f64(Math.PI)),true,shared_hit_1165);
return changetype<Record1182>(0);}
function shared_drawCasing_846(shared_p_1188:Writer=changetype<Writer>(0),shared_k_1189:Record1182=changetype<Record1182>(0),shared_B_1190:Array<f64>=changetype<Array<f64>>(0),shared_fade_1191:f64=1.0):void{let shared_ca_1193:f64=cos(shared_k_1189.v_a);let shared_sa_1195:f64=sin(shared_k_1189.v_a);let shared_x_1197:f64=shared_k_1189.v_x;let shared_y_1199:f64=(f64(shared_k_1189.v_y) - f64(0.5));
shared_p_1188.dot((f64(shared_x_1197) - f64(shared_ca_1193)),(f64(shared_y_1199) - f64(shared_sa_1195)),$get5978(shared_B_1190,1.0),shared_fade_1191);
shared_p_1188.dot(shared_x_1197,shared_y_1199,$get5979(shared_B_1190,2.0),shared_fade_1191);
shared_p_1188.dot((f64(shared_x_1197) + f64(shared_ca_1193)),(f64(shared_y_1199) + f64(shared_sa_1195)),$get5980(shared_B_1190,3.0),shared_fade_1191);
if(($logical5981=(shared_k_1189.v_hit >= f64(0.0)),$logical5981?(shared_k_1189.v_hit < f64(0.07)):false)){shared_p_1188.px((f64(shared_x_1197) + f64((f64(shared_ca_1193) * f64(0.5)))),(f64(shared_y_1199) - f64(1.0)),WHITE);
shared_p_1188.glow(shared_x_1197,shared_y_1199,5.0,$get5982(shared_B_1190,3.0),(f64(0.55) * f64(((f64(1.0) - f64((f64(shared_k_1189.v_hit) / f64(0.07))))))));}}
function scene_create_1201($arg0:Record1273=changetype<Record1273>(0)):Record5380{scene_o_1208=$arg0;scene_F_1210=fit(scene_o_1208.v_palette,9.0);scene_B_1212=fit(scene_o_1208.v_brass,4.0);scene_SM_1214=fit(scene_o_1208.v_smoke,7.0);let scene_H_1216:f64=scene_o_1208.v_height;scene_MY_1218=-(scene_H_1216);let scene_R_1220:Rng=new Rng(scene_o_1208.v_seed);
scene_ps_1222=new Particles(scene_R_1220,scene_fn1225,[$get5988(scene_F_1210,7.0),$get5989(scene_F_1210,6.0),$get5990(scene_F_1210,4.0),$get5991(scene_F_1210,3.0)],0);scene_smoke_1227=new shared_Class942(scene_R_1220);
scene_shapeSeed_1229=scene_R_1220.int(0.0,1000000.0);scene_tilt_1231=scene_R_1220.range(-(0.05),0.05);
{let scene_i_1233:f64=0.0;for(;(scene_i_1233 < f64(6.0));scene_i_1233++){let scene_a_1235:f64=scene_R_1220.range(-(0.3),0.3);let scene_sp_1237:f64=scene_R_1220.range(180.0,400.0);
scene_ps_1222.spawn(0.0,3.0,scene_MY_1218,(f64(cos(scene_a_1235)) * f64(scene_sp_1237)),(f64(sin(scene_a_1235)) * f64(scene_sp_1237)),scene_R_1220.range(0.06,0.16));}}
{let scene_i_1239:f64=0.0;for(;(scene_i_1239 < f64(5.0));scene_i_1239++){let scene_a_1241:f64=scene_R_1220.range(-(0.35),0.25);let scene_sp_1243:f64=scene_R_1220.range(60.0,160.0);
scene_ps_1222.spawn(7.0,3.0,scene_MY_1218,(f64(cos(scene_a_1241)) * f64(scene_sp_1243)),(f64(sin(scene_a_1241)) * f64(scene_sp_1243)),scene_R_1220.range(0.25,0.5),$get5992(scene_F_1210,5.0));}}
{let scene_i_1245:f64=0.0;for(;(scene_i_1245 < f64(3.0));scene_i_1245++)scene_smoke_1227.add($object5993(3.0,scene_MY_1218,scene_R_1220.range(70.0,120.0),scene_R_1220.range(-(12.0),6.0),1.6,scene_R_1220.range(4.5,6.0),scene_R_1220.range(0.8,1.05),0.55,3.5,10.0,0.9,(f64(scene_i_1245) * f64(0.012))));}
{let scene_i_1247:f64=0.0;for(;(scene_i_1247 < f64(14.0));scene_i_1247++){let scene_k_1249:f64=(f64(scene_i_1247) / f64(13.0));
scene_smoke_1227.add($object5994(2.0,scene_MY_1218,(f64((f64(115.0) - f64((f64(75.0) * f64(scene_k_1249))))) + f64(scene_R_1220.range(-(12.0),12.0))),(f64((f64(-(6.0)) - f64((f64(10.0) * f64(scene_k_1249))))) + f64(scene_R_1220.range(-(5.0),5.0))),1.4,(f64(((f64(3.6) + f64((f64(scene_k_1249) * f64(2.6)))))) * f64(scene_R_1220.range(0.75,1.25))),(f64(1.15) + f64((f64(scene_k_1249) * f64(0.3)))),0.62,scene_R_1220.range(0.85,1.0),2.2,6.0,(f64((f64(-(4.4)) + f64((f64(scene_k_1249) * f64(1.8))))) + f64(scene_R_1220.range(-(0.5),0.5))),1.6,0.7,(f64(0.02) + f64((f64(scene_i_1247) * f64(0.022))))));}}
scene_smoke_1227.add($object5995(-(7.0),(f64(scene_MY_1218) - f64(2.0)),-(6.0),-(18.0),1.2,4.0,1.05,0.4,8.0,0.03));
scene_shell_1251=$object5996(-(scene_R_1220.range(25.0,45.0)),-(scene_R_1220.range(95.0,130.0)),(f64(scene_R_1220.sign()) * f64(scene_R_1220.range(22.0,32.0))),scene_R_1220.range(0.0,6.28));
scene_t_1253=0.0;
return $object5997(scene_fn1257,scene_fn1261);
return changetype<Record5380>(0);}
function scene_fn1225($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1257(scene_dt_1258:f64=NaN):void{(scene_t_1253 += scene_dt_1258);
scene_ps_1222.update(scene_dt_1258);
scene_smoke_1227.update(scene_dt_1258);}
function scene_fn1261(scene_p_1262:Writer=changetype<Writer>(0)):void{let scene_pop_1264:f64=exp((f64(-(((f64(scene_t_1253) + f64(0.008))))) / f64(0.035)));
let scene_list_1266:Array<Record3114>=scene_smoke_1227.puffs();
{const $items5998=scene_list_1266;for(let $i5999:i32=0;$i5999<$items5998.length;$i5999++){let scene_q_1268:Record3114=$items5998[$i5999];(scene_q_1268.v_w *= (f64(0.4) + f64(scene_pop_1264)));}}
shared_cloud_836(scene_p_1262,scene_list_1266,scene_SM_1214,[$get6000(scene_SM_1214,0.0),mix($get6001(scene_F_1210,1.0),$get6002(scene_SM_1214,1.0),0.5),mix($get6003(scene_F_1210,2.0),$get6004(scene_SM_1214,2.0),0.4),$get6005(scene_F_1210,3.0),$get6006(scene_F_1210,4.0),$get6007(scene_F_1210,5.0),$get6008(scene_F_1210,7.0)],$object6009(1.5,0.8,1.4));
if((scene_t_1253 < f64(1.8)))shared_drawCasing_846(scene_p_1262,shared_casing_844(-(7.0),(f64(scene_MY_1218) - f64(1.0)),scene_shell_1251.v_vx,scene_shell_1251.v_vy,scene_shell_1251.v_va,scene_t_1253,850.0,-(0.5),0.42,scene_shell_1251.v_a0),scene_B_1212,Math.min(1.0,(f64(((f64((f64(1.8) - f64(0.05))) - f64(scene_t_1253)))) / f64(0.3))));
if((scene_t_1253 < f64((f64(2.0) * f64(scene_F1_1203))))){let scene_f_1270:f64=((scene_t_1253 < f64(scene_F1_1203))?1.0:2.0);let scene_L_1272:Array<Record1067>=shared_flashShape_840(rng(scene_shapeSeed_1229),scene_f_1270,$object6010(1.15,[15.0,22.0],[7.0,12.0],[4.5,8.0],[3.0,5.5]));
shared_flash_842(scene_p_1262,0.0,scene_MY_1218,scene_tilt_1231,scene_L_1272,((scene_f_1270 == 1.0)?[WHITE,$get6011(scene_F_1210,7.0),$get6012(scene_F_1210,6.0),$get6013(scene_F_1210,3.0)]:[$get6014(scene_F_1210,7.0),$get6015(scene_F_1210,6.0),$get6016(scene_F_1210,4.0),$get6017(scene_F_1210,2.0)]),(f64(scene_f_1270) + f64(scene_o_1208.v_seed)));}
scene_ps_1222.draw();
scene_p_1262.glow(4.0,scene_MY_1218,30.0,$get6018(scene_F_1210,4.0),(f64(0.85) * f64(scene_pop_1264)));
scene_p_1262.glow(2.0,scene_MY_1218,8.0,WHITE,(f64(0.5) * f64(scene_pop_1264)));
scene_p_1262.glow(4.0,0.0,16.0,$get6019(scene_F_1210,4.0),(f64(0.2) * f64(scene_pop_1264)));}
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
let support_PF_615:Record1845=$object6020(1.0,2.0,4.0);
let support_B_617:Record1857=$object6021(0.0,1.0,2.0);
let shared_profile_1066:((a0:Record1067,a1:f64)=>f64)=shared_fn1071;
let scene_F1_1203:f64=(f64(1.0) / f64(30.0));
function $array5870(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5871():Record473{const r=new Record473();return r;}
function $get5873(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5874(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5876(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5880(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5881(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5882():Record514{const r=new Record514();return r;}
function $get5884(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5886(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5888(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5891(a0:f64):Record1768{const r=new Record1768();r.v_length=a0;return r;}
function $from5893(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5895(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5899(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5904():Record2688{const r=new Record2688();return r;}
function $array5905(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5917():Record850{const r=new Record850();return r;}
function $store5923(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store5924(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store5925(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get5929(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5932(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5933(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5934(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5935(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5936(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5937(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5938(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5943(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store5944(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get5945(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5946(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5947():Record1024{const r=new Record1024();return r;}
function $object5949(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1067{const r=new Record1067();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get5951(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5950(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1067{const r=new Record1067();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get5955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5959(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5960(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5962(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1067{const r=new Record1067();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get5971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5972(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5975(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record1182{const r=new Record1182();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object5976(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record1182{const r=new Record1182();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object5977(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record1182{const r=new Record1182();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $get5978(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5983(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record5002{const r=new Record5002();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5990(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5993(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record3619|null{const r=new Record3619();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_drag=a8;r.v_rise=a9;r.v_warm=a10;r.v_delay=a11;return r;}
function $object5994(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:f64):Record3619|null{const r=new Record3619();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_drag=a9;r.v_rise=a10;r.v_curl=a11;r.v_grow=a12;r.v_warm=a13;r.v_delay=a14;return r;}
function $object5995(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record3619|null{const r=new Record3619();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_rise=a8;r.v_delay=a9;return r;}
function $object5996(a0:f64,a1:f64,a2:f64,a3:f64):Record5343{const r=new Record5343();r.v_vx=a0;r.v_vy=a1;r.v_va=a2;r.v_a0=a3;return r;}
function $object5997(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record5380{const r=new Record5380();r.v_update=a0;r.v_draw=a1;return r;}
function $get6000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6009(a0:f64,a1:f64,a2:f64):Record850{const r=new Record850();r.v_dens=a0;r.v_max=a1;r.v_lit=a2;return r;}
function $object6010(a0:f64,a1:Array<f64>,a2:Array<f64>,a3:Array<f64>,a4:Array<f64>):Record1024{const r=new Record1024();r.v_size=a0;r.v_spike=a1;r.v_diag=a2;r.v_cross=a3;r.v_back=a4;return r;}
function $get6011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6015(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6016(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6018(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6020(a0:f64,a1:f64,a2:f64):Record1845{const r=new Record1845();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6021(a0:f64,a1:f64,a2:f64):Record1857{const r=new Record1857();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6023(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1902|null,a12:f64,a13:f64):Record1902|null{const r=new Record1902();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6025(a:Array<Record1902|null>,i:f64):Record1902|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1902>(0);}
function $array6032(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6035(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6039():Record1867{const r=new Record1867();return r;}
function $object6041(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Record3619|null):Record3619|null{const r=new Record3619();r.v_vx=a0;r.v_vy=a1;r.v_drag=a2;r.v_rise=a3;r.v_grow=a4;r.v_curl=a5;r.v_a=a6;r.v_b=a7;r.v_warm=a8;r.v_delay=a9;r.v_age=a10;r.v_seed=a11;if(!isNaN(a12!.v_vx)){r.v_vx=a12!.v_vx;}if(!isNaN(a12!.v_vy)){r.v_vy=a12!.v_vy;}if(!isNaN(a12!.v_drag)){r.v_drag=a12!.v_drag;}if(!isNaN(a12!.v_rise)){r.v_rise=a12!.v_rise;}if(!isNaN(a12!.v_grow)){r.v_grow=a12!.v_grow;}if(!isNaN(a12!.v_curl)){r.v_curl=a12!.v_curl;}if(!isNaN(a12!.v_a)){r.v_a=a12!.v_a;}if(!isNaN(a12!.v_b)){r.v_b=a12!.v_b;}if(!isNaN(a12!.v_warm)){r.v_warm=a12!.v_warm;}if(!isNaN(a12!.v_delay)){r.v_delay=a12!.v_delay;}if(!isNaN(a12!.v_age)){r.v_age=a12!.v_age;}if(!isNaN(a12!.v_seed)){r.v_seed=a12!.v_seed;}if(!isNaN(a12!.v_life)){r.v_life=a12!.v_life;}if(!isNaN(a12!.v_x)){r.v_x=a12!.v_x;}if(!isNaN(a12!.v_y)){r.v_y=a12!.v_y;}if(!isNaN(a12!.v_r0)){r.v_r0=a12!.v_r0;}if(!isNaN(a12!.v_r1)){r.v_r1=a12!.v_r1;}return r;}
function $get6043(a:Array<Record3619|null>,i:f64):Record3619|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3619>(0);}
function $object6046(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3114{const r=new Record3114();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
let savedFx:Record5380=changetype<Record5380>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1273();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_brass=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_smoke=[f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1201(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
