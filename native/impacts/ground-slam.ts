// Native port of impacts/ground-slam; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1880{v_length:f64=NaN;}
class Record2800{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1109{v_light:f64=NaN;v_body:f64=NaN;v_shade:f64=NaN;v_lip:f64=NaN;v_dust:f64=NaN;}
class Record3284{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record914{v_jit:f64=NaN;v_steer:f64=NaN;v_step:Array<f64>=changetype<Array<f64>>(0);v_maxY:f64=NaN;v_d0:f64=NaN;}
class Record943{v_len:Array<f64>=changetype<Array<f64>>(0);v_dive:f64=NaN;v_maxY:f64=NaN;v_forks:f64=NaN;v_x0:Array<f64>=changetype<Array<f64>>(0);}
class Record3846{v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_kids:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);v_len:f64=NaN;v_t0:f64=NaN;}
class Record4247{v_length:f64=NaN;}
class Record1108{v_s:f64=NaN;v_pts:Array<f64>=changetype<Array<f64>>(0);v_life:f64=NaN;v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_max:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_pvy:f64=NaN;}
class Record1389{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_reach:f64=NaN;v_seed:f64=NaN;}
class Record4636{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4664{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record4943{v_x:f64=NaN;v_y:f64=NaN;v_d:f64=NaN;v_life:f64=NaN;v_ph:f64=NaN;}
class Record5820{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1108|null>=changetype<Array<Record1108|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record4664=$object6940()){(this.v_list = []);
(this.v_ground = ($nullish6941=support_opts_625.v_ground,($nullish6941==null?(support_fn628):$nullish6941)));}
add(support_b_635:Record1108|null=changetype<Record1108>(0)):void{let support_life_637:f64=($nullish6923=support_b_635!.v_life,(isNaN($nullish6923)?1.0:$nullish6923));
this.v_list.push($object6924(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1108|null=$get6926(this.v_list,support_i_649);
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
if(($logical6928=($logical6927=(support_b_651!.v_g <= f64(0.0)),$logical6927?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6928?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6929=(support_b_651!.v_bounce > f64(0.0)),$logical6929?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6930=this.v_list;for(let $i6931:i32=0;$i6931<$items6930.length;$i6931++){let support_b_663:Record1108|null=$items6930[$i6931];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6933(((($nullish6934=support_b_663!.v_ramp,($nullish6934==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6934))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6935(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6936(support_R_673,(f64(support_n_675) - f64(1.0))):$get6937(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6938(support_R_673,(f64(support_n_675) - f64(3.0))):$get6939(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1957{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1969{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical6743:bool=false;
let $logical6752:f64=NaN;
let $logical6753:f64=NaN;
let $logical6772:bool=false;
let $nullish6780:f64=NaN;
let $nullish6781:f64=NaN;
let $logical6782:bool=false;
let $logical6783:bool=false;
let $logical6784:bool=false;
let $logical6785:bool=false;
let $logical6787:bool=false;
let $logical6789:bool=false;
let $logical6790:bool=false;
let $logical6795:bool=false;
let $logical6828:bool=false;
let $logical6829:bool=false;
let $logical6830:bool=false;
let $logical6831:bool=false;
let $logical6868:bool=false;
let $logical6869:bool=false;
let $logical6875:bool=false;
let $logical6882:bool=false;
let $logical6894:bool=false;
let $logical6897:bool=false;
let $logical6902:bool=false;
let $logical6905:bool=false;
let $nullish6923:f64=NaN;
let $logical6927:bool=false;
let $logical6928:bool=false;
let $logical6929:bool=false;
let $nullish6932:Array<f64>=changetype<Array<f64>>(0);
let $nullish6934:Array<f64>=changetype<Array<f64>>(0);
let $nullish6941:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_H_1359:f64=NaN;
let scene_back_1299:bool=false;
let scene_fronts_1308:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);
let scene_ring_1292:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_acc_1290:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1288:f64=NaN;
let scene_embers_1239:Array<Record4943>=changetype<Array<Record4943>>(0);
let scene_burst_1237:Array<Record3284>=changetype<Array<Record3284>>(0);
let scene_crest_1230:((a0:f64)=>Array<f64>)=changetype<((a0:f64)=>Array<f64>)>(0);
let scene_heat_1223:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_front_1216:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cracks_1214:Array<Record3846>=changetype<Array<Record3846>>(0);
let scene_dustLit_1212:f64=NaN;
let scene_HOT_1210:Array<f64>=changetype<Array<f64>>(0);
let scene_lights_1208:Lights=changetype<Lights>(0);
let scene_bits_1206:support_Class619=changetype<support_Class619>(0);
let scene_ps_1204:Particles=changetype<Particles>(0);
let scene_D_1202:f64=NaN;
let scene_R_1195:Rng=changetype<Rng>(0);
let scene_REACH_1193:f64=NaN;
let scene_st_1191:Record1109=changetype<Record1109>(0);
let scene_C_1189:Array<f64>=changetype<Array<f64>>(0);
let shared_sa_1125:f64=NaN;
let shared_ca_1123:f64=NaN;
let shared_fade_1121:f64=NaN;
let shared_n_1119:f64=NaN;
let shared_r_1117:f64=NaN;
let shared_st_1115:Record1109=changetype<Record1109>(0);
let shared_b_1114:Record1108|null=changetype<Record1108>(0);
let shared_R_1103:Rng=changetype<Rng>(0);
let shared_rx_1072:f64=NaN;
let shared_cy_1070:f64=NaN;
let shared_ry_1068:f64=NaN;
let shared_k_1066:f64=NaN;
let shared_cols_1065:Array<f64>=changetype<Array<f64>>(0);
let shared_w_1064:f64=NaN;
let shared_dir_1062:f64=NaN;
let shared_x_1061:f64=NaN;
let shared_ey_1038:f64=NaN;
let shared_ex_1036:f64=NaN;
let shared_f_1034:f64=NaN;
let shared_d1_1032:f64=NaN;
let shared_d0_1025:f64=NaN;
let shared_y0_1023:f64=NaN;
let shared_x0_1021:f64=NaN;
let shared_col_1003:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let shared_k_1001:f64=NaN;
let shared_dark_999:f64=NaN;
let shared_hot_998:Array<f64>=changetype<Array<f64>>(0);
let shared_heat_997:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6743=(numbers_t_415 <= f64(numbers_t0_416)),$logical6743?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6744((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6745()):Array<Array<f64>|null>{const $bind6746:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6746.v_jag)?0.22:$bind6746.v_jag);let shape_depth_485:f64=(isNaN($bind6746.v_depth)?5.0:$bind6746.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6747(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6749:Array<f64>|null=$get6748(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6749![0];let shape_ay_498:f64=$bind6749![1];const $bind6751:Array<f64>|null=$get6750(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6751![0];let shape_by_503:f64=$bind6751![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6755(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6752=shape_L_509,truth($logical6752)?$logical6752:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6753=shape_L_509,truth($logical6753)?$logical6753:1.0)))))) * f64(shape_off_511))))],$get6754(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6756()):Array<Array<Array<f64>|null>>{const $bind6757:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6757.v_count)?3.0:$bind6757.v_count);let shape_len_523:f64=(isNaN($bind6757.v_len)?20.0:$bind6757.v_len);let shape_jag_525:f64=(isNaN($bind6757.v_jag)?0.3:$bind6757.v_jag);let shape_spread_527:f64=(isNaN($bind6757.v_spread)?0.9:$bind6757.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6759:Array<f64>|null=$get6758(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6759![0];let shape_y_538:f64=$bind6759![1];const $bind6761:Array<f64>|null=$get6760(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6761![0];let shape_py_543:f64=$bind6761![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6762(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6767(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6769((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6770(support_R_707,(f64(support_n_709) - f64(2.0))):$get6771(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6772=(support_r_739 <= f64(0.0)),$logical6772?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6773((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6774(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6775(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6776(support_R_750,(f64(support_n_752) - f64(3.0))):$get6777(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2800=$object6778()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6779((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6780=support_opts_786.v_a,(isNaN($nullish6780)?1.0:$nullish6780));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6781=support_opts_786.v_glint,(isNaN($nullish6781)?-(1.0):$nullish6781));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6785=($logical6783=($logical6782=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6782?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6783?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6785?true:(($logical6784=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6784?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6786(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6787=(support_glint_805 >= f64(0.0)),$logical6787?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6788(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6790=($logical6789=(support_u_816 >= f64(0.0)),$logical6789?(support_u_816 <= f64(1.0)):false),$logical6790?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stone_836(shared_c_859:f64=NaN):Record1109{(shared_c_859 = hex(shared_c_859));
return $object6791(mix(scale(shared_c_859,1.35),WHITE,0.08),shared_c_859,scale(shared_c_859,0.64),mix(scale(shared_c_859,1.2),rgb(150.0,140.0,150.0),0.3),mix(scale(shared_c_859,1.55),WHITE,0.12));
return changetype<Record1109>(0);}
function shared_star_838(shared_p_871:Writer=changetype<Writer>(0),shared_x_872:f64=NaN,shared_y_873:f64=NaN,shared_list_874:Array<Record3284>=changetype<Array<Record3284>>(0),shared_sc_875:f64=NaN,shared_th_876:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_885:f64=1.0,shared_heart_886:f64=2.4):void{const $bind6792:Array<f64>=$arg6;let shared_rim_878:f64=$bind6792[0];let shared_body_880:f64=$bind6792[1];let shared_inner_882:f64=$bind6792[2];let shared_core_884:f64=$bind6792[3];{let shared_pass_888:f64=0.0;for(;(shared_pass_888 < f64(3.0));shared_pass_888++){const $items6793=shared_list_874;for(let $i6794:i32=0;$i6794<$items6793.length;$i6794++){let shared_s_890:Record3284=$items6793[$i6794];{let shared_c_892:f64=cos(shared_s_890.v_a);let shared_sn_894:f64=sin(shared_s_890.v_a);let shared_L_896:f64=(f64(shared_s_890.v_len) * f64(shared_sc_875));
{let shared_d_898:f64=0.0;for(;(shared_d_898 <= f64(shared_L_896));(shared_d_898 += 0.5)){if(($logical6795=(shared_pass_888 == 2.0),$logical6795?(shared_d_898 > f64((f64(shared_L_896) * f64(0.55)))):false))break;
let shared_hw0_900:f64=(f64((f64((f64(shared_s_890.v_w) * f64(shared_th_876))) * f64(((f64(1.0) - f64((f64(shared_d_898) / f64(shared_L_896)))))))) * f64(Math.min(1.0,(f64(0.5) + f64((f64(shared_d_898) / f64(3.0)))))));
let shared_hw_902:f64=((shared_pass_888 == 0.0)?(f64(shared_hw0_900) + f64(0.8)):((shared_pass_888 == 1.0)?shared_hw0_900:(f64(shared_hw0_900) * f64(0.45))));
let shared_col_904:f64=((shared_pass_888 == 0.0)?shared_rim_878:((shared_pass_888 == 1.0)?(((shared_d_898 < f64((f64(shared_L_896) * f64(0.35))))?shared_inner_882:shared_body_880)):shared_core_884));
{let shared_o_906:f64=-(shared_hw_902);for(;(shared_o_906 <= f64(shared_hw_902));(shared_o_906 += 0.5))shared_p_871.dot((f64((f64(shared_x_872) + f64((f64(shared_c_892) * f64(shared_d_898))))) - f64((f64(shared_sn_894) * f64(shared_o_906)))),(f64((f64(shared_y_873) + f64((f64(shared_sn_894) * f64(shared_d_898))))) + f64((f64(shared_c_892) * f64(shared_o_906)))),shared_col_904,shared_a_885);}}}}}}}
let shared_r_908:f64=(f64((f64(shared_heart_886) * f64(shared_sc_875))) * f64(Math.sqrt(shared_th_876)));
shared_p_871.circle(shared_x_872,shared_y_873,(f64(shared_r_908) + f64(0.8)),shared_inner_882,shared_a_885);
shared_p_871.circle(shared_x_872,shared_y_873,shared_r_908,shared_core_884,shared_a_885);}
function shared_walk_840(shared_R_918:Rng=changetype<Rng>(0),shared_x_919:f64=NaN,shared_y_920:f64=NaN,shared_a_921:f64=NaN,shared_L_922:f64=NaN,$arg5:Record914=$object6796()):Array<Array<f64>|null>{const $bind6797:Record914=$arg5;let shared_jit_924:f64=(isNaN($bind6797.v_jit)?0.55:$bind6797.v_jit);let shared_steer_926:f64=(isNaN($bind6797.v_steer)?0.45:$bind6797.v_steer);let shared_step_928:Array<f64>=($bind6797.v_step==null?[2.0,4.0]:$bind6797.v_step);let shared_maxY_930:f64=(isNaN($bind6797.v_maxY)?Infinity:$bind6797.v_maxY);let shared_d0_932:f64=(isNaN($bind6797.v_d0)?0.0:$bind6797.v_d0);let shared_pts_934:Array<Array<f64>|null>=[[shared_x_919,shared_y_920,shared_d0_932]];
let shared_d_936:f64=0.0;let shared_cur_938:f64=shared_a_921;
while((shared_d_936 < f64((f64(shared_L_922) - f64(0.01))))){let shared_s_940:f64=Math.min((f64(shared_L_922) - f64(shared_d_936)),shared_R_918.range($get6798(shared_step_928,0.0),$get6799(shared_step_928,1.0)));
(shared_cur_938 += (f64(shared_R_918.range(-(shared_jit_924),shared_jit_924)) + f64((f64(((f64(shared_a_921) - f64(shared_cur_938)))) * f64(shared_steer_926)))));
(shared_x_919 += (f64(cos(shared_cur_938)) * f64(shared_s_940)));
(shared_y_920 = clamp((f64(shared_y_920) + f64((f64(sin(shared_cur_938)) * f64(shared_s_940)))),0.5,shared_maxY_930));
(shared_d_936 += shared_s_940);
shared_pts_934.push([shared_x_919,shared_y_920,(f64(shared_d0_932) + f64(shared_d_936))]);}
return shared_pts_934;
return changetype<Array<Array<f64>|null>>(0);}
function shared_makeCracks_842(shared_R_947:Rng=changetype<Rng>(0),shared_n_948:f64=NaN,$arg2:Record943=$object6801()):Array<Record3846>{const $bind6802:Record943=$arg2;let shared_len_950:Array<f64>=($bind6802.v_len==null?[14.0,40.0]:$bind6802.v_len);let shared_dive_952:f64=(isNaN($bind6802.v_dive)?0.85:$bind6802.v_dive);let shared_maxY_954:f64=(isNaN($bind6802.v_maxY)?22.0:$bind6802.v_maxY);let shared_forks_956:f64=(isNaN($bind6802.v_forks)?0.5:$bind6802.v_forks);let shared_x0_958:Array<f64>=($bind6802.v_x0==null?[1.0,5.0]:$bind6802.v_x0);let shared_out_960:Array<Record3846>=[];
{let shared_i_962:f64=0.0;for(;(shared_i_962 < f64(shared_n_948));shared_i_962++){let shared_side_964:f64=(truth((f64(shared_i_962) % f64(2.0)))?1.0:-(1.0));let shared_dip_966:f64=(f64(0.06) + f64((f64(pow(shared_R_947.next(),1.7)) * f64(shared_dive_952))));let shared_L_968:f64=(f64(shared_R_947.range($get6803(shared_len_950,0.0),$get6804(shared_len_950,1.0))) * f64(((f64(1.0) - f64((f64(((f64(0.5) * f64(shared_dip_966)))) / f64(((f64(shared_dive_952) + f64(0.06))))))))));
let shared_a_970:f64=((shared_side_964 > f64(0.0))?shared_dip_966:(f64(Math.PI) - f64(shared_dip_966)));let shared_pts_972:Array<Array<f64>|null>=shared_walk_840(shared_R_947,(f64(shared_side_964) * f64(shared_R_947.range($get6805(shared_x0_958,0.0),$get6806(shared_x0_958,1.0)))),shared_R_947.range(0.5,1.5),shared_a_970,shared_L_968,$object6807(shared_maxY_954));
let shared_c_974:Record3846=$object6808(shared_pts_972,shared_L_968,shared_R_947.range(0.0,0.035),[]);
{let shared_j_976:f64=2.0;for(;(shared_j_976 < f64((f64(shared_pts_972.length) - f64(1.0))));shared_j_976++)if(shared_R_947.chance((f64(shared_forks_956) * f64(0.4)))){const $bind6810:Array<f64>|null=$get6809(shared_pts_972,shared_j_976);let shared_fx_979:f64=$bind6810![0];let shared_fy_981:f64=$bind6810![1];let shared_fd_983:f64=$bind6810![2];
shared_c_974.v_kids.push(shared_walk_840(shared_R_947,shared_fx_979,shared_fy_981,(f64(shared_a_970) + f64((f64(shared_R_947.sign()) * f64(shared_R_947.range(0.45,1.0))))),(f64(shared_R_947.range(3.0,9.0)) * f64(((f64(1.0) - f64((f64(((f64(0.5) * f64(shared_j_976)))) / f64(shared_pts_972.length))))))),$object6811(shared_maxY_954,shared_fd_983,0.7,[1.5,3.0])));}}
shared_out_960.push(shared_c_974);}}
return shared_out_960;
return changetype<Array<Record3846>>(0);}
function shared_drawCracks_844(shared_p_994:Writer=changetype<Writer>(0),shared_cracks_995:Array<Record3846>=changetype<Array<Record3846>>(0),shared_g_996:((a0:Record3846)=>f64)=changetype<((a0:Record3846)=>f64)>(0),$arg3:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg4:Array<f64>=changetype<Array<f64>>(0),$arg5:f64=NaN,shared_lip_1000:f64=NaN,$arg7:f64=1.0):void{shared_heat_997=$arg3;shared_hot_998=$arg4;shared_dark_999=$arg5;shared_k_1001=$arg7;if((shared_k_1001 <= f64(0.0)))return;
shared_col_1003=shared_fn1007;
{const $items6814=shared_cracks_995;for(let $i6815:i32=0;$i6815<$items6814.length;$i6815++){let shared_c_1012:Record3846=$items6814[$i6815];{let shared_G_1014:f64=shared_g_996(shared_c_1012);
if((shared_G_1014 <= f64(0.0)))continue;
{const $items6816=$spread6818(shared_c_1012.v_pts,shared_c_1012.v_kids);for(let $i6817:i32=0;$i6817<$items6816.length;$i6817++){let shared_path_1016:Array<Array<f64>|null>=$items6816[$i6817];{{let shared_i_1018:f64=1.0;for(;(shared_i_1018 < f64(shared_path_1016.length));shared_i_1018++){const $bind6820:Array<f64>|null=$get6819(shared_path_1016,(f64(shared_i_1018) - f64(1.0)));shared_x0_1021=$bind6820![0];shared_y0_1023=$bind6820![1];shared_d0_1025=$bind6820![2];const $bind6822:Array<f64>|null=$get6821(shared_path_1016,shared_i_1018);let shared_x1_1028:f64=$bind6822![0];let shared_y1_1030:f64=$bind6822![1];shared_d1_1032=$bind6822![2];
if((shared_d0_1025 >= f64(shared_G_1014)))break;
shared_f_1034=((shared_d1_1032 > f64(shared_G_1014))?(f64(((f64(shared_G_1014) - f64(shared_d0_1025)))) / f64(((f64(shared_d1_1032) - f64(shared_d0_1025))))):1.0);shared_ex_1036=(f64(shared_x0_1021) + f64((f64(((f64(shared_x1_1028) - f64(shared_x0_1021)))) * f64(shared_f_1034))));shared_ey_1038=(f64(shared_y0_1023) + f64((f64(((f64(shared_y1_1030) - f64(shared_y0_1023)))) * f64(shared_f_1034))));
shared_p_994.lineAlpha(shared_x0_1021,(f64(shared_y0_1023) + f64(1.0)),shared_ex_1036,(f64(shared_ey_1038) + f64(1.0)),shared_lip_1000,shared_fn1042);
shared_p_994.lineFn(shared_x0_1021,shared_y0_1023,shared_ex_1036,shared_ey_1038,shared_fn1047,shared_k_1001);
let shared_h_1050:f64=shared_heat_997(shared_d0_1025);
if((shared_h_1050 > f64(0.12)))shared_p_994.glow((f64(((f64(shared_x0_1021) + f64(shared_ex_1036)))) / f64(2.0)),(f64(((f64(shared_y0_1023) + f64(shared_ey_1038)))) / f64(2.0)),(f64(4.0) + f64((f64(shared_h_1050) * f64(4.0)))),$get6823(shared_hot_998,2.0),(f64((f64(0.22) * f64(shared_h_1050))) * f64(shared_k_1001)));}}}}}}}}}
function shared_fn1007(shared_d_1008:f64=NaN):f64{let shared_h_1010:f64=shared_heat_997(shared_d_1008);
return ((shared_h_1010 > f64(0.75))?$get6824(shared_hot_998,0.0):((shared_h_1010 > f64(0.5))?$get6825(shared_hot_998,1.0):((shared_h_1010 > f64(0.3))?$get6826(shared_hot_998,2.0):((shared_h_1010 > f64(0.12))?$get6827(shared_hot_998,3.0):shared_dark_999))));
return NaN;}
function shared_fn1042(shared_u_1043:f64=NaN):f64{return (((rand(round((f64(shared_x0_1021) + f64((f64(((f64(shared_ex_1036) - f64(shared_x0_1021)))) * f64(shared_u_1043))))),round((f64(shared_y0_1023) + f64((f64(((f64(shared_ey_1038) - f64(shared_y0_1023)))) * f64(shared_u_1043))))),5.0) < f64(0.3))?(f64(shared_k_1001) * f64(0.8)):0.0));
return NaN;}
function shared_fn1047(shared_u_1048:f64=NaN):f64{return shared_col_1003((f64(shared_d0_1025) + f64((f64((f64(((f64(shared_d1_1032) - f64(shared_d0_1025)))) * f64(shared_f_1034))) * f64(shared_u_1048)))));
return NaN;}
function shared_frontCrescent_846(shared_p_1060:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_h_1063:f64=NaN,$arg4:f64=NaN,$arg5:Array<f64>=changetype<Array<f64>>(0),$arg6:f64=1.0):void{shared_x_1061=$arg1;shared_dir_1062=$arg2;shared_w_1064=$arg4;shared_cols_1065=$arg5;shared_k_1066=$arg6;if(($logical6829=($logical6828=(shared_h_1063 < f64(1.0)),$logical6828?true:(shared_w_1064 < f64(0.3))),$logical6829?true:(shared_k_1066 <= f64(0.0))))return;
shared_ry_1068=(f64(shared_h_1063) * f64(0.8));shared_cy_1070=(f64(-(shared_h_1063)) * f64(0.2));shared_rx_1072=Math.max(2.0,(f64(shared_h_1063) * f64(0.55)));
let shared_x0_1074:f64=((shared_dir_1062 > f64(0.0))?(f64((f64((f64(shared_x_1061) - f64(shared_rx_1072))) - f64(shared_w_1064))) - f64(1.0)):(f64(shared_x_1061) - f64(1.0)));let shared_x1_1076:f64=((shared_dir_1062 > f64(0.0))?(f64(shared_x_1061) + f64(1.0)):(f64((f64((f64(shared_x_1061) + f64(shared_rx_1072))) + f64(shared_w_1064))) + f64(1.0)));
shared_p_1060.shade(shared_x0_1074,(f64(-(shared_h_1063)) - f64(1.0)),shared_x1_1076,0.0,shared_fn1082);}
function shared_fn1082(shared_px_1083:f64=NaN,shared_py_1084:f64=NaN,shared_out_1085:PaintValue=changetype<PaintValue>(0)):f64{if((shared_py_1084 > f64(0.0)))return NaN;
let shared_ey_1087:f64=(f64(((f64(shared_py_1084) - f64(shared_cy_1070)))) / f64(shared_ry_1068));
if(($logical6830=(shared_ey_1087 <= f64(-(1.0))),$logical6830?true:(shared_ey_1087 >= f64(1.0))))return NaN;
let shared_e2_1089:f64=(f64(1.0) - f64((f64(shared_ey_1087) * f64(shared_ey_1087))));let shared_edge_1091:f64=(f64((f64(shared_rx_1072) * f64(Math.sqrt(shared_e2_1089)))) - f64(shared_rx_1072));let shared_wt_1093:f64=(f64(shared_w_1064) * f64(pow(shared_e2_1089,0.45)));let shared_q_1095:f64=(f64(((f64(shared_edge_1091) - f64((f64(((f64(shared_px_1083) - f64(shared_x_1061)))) * f64(shared_dir_1062)))))) / f64(Math.max(0.5,shared_wt_1093)));
if(($logical6831=(shared_q_1095 < f64(0.0)),$logical6831?true:(shared_q_1095 > f64(1.0))))return NaN;
(shared_out_1085.c = ((shared_q_1095 < f64(0.28))?$get6832(shared_cols_1065,0.0):((shared_q_1095 < f64(0.62))?$get6833(shared_cols_1065,1.0):$get6834(shared_cols_1065,2.0))));
(shared_out_1085.a = (f64((f64(shared_k_1066) * f64((((shared_ey_1087 < f64(-(0.8)))?0.7:1.0))))) * f64((((shared_q_1095 > f64(0.7))?(f64(1.25) - f64((f64(shared_q_1095) * f64(0.8)))):1.0)))));
return NaN;}
function shared_fn1102($arg0:Rng=changetype<Rng>(0),shared_n_1104:f64=6.0):Array<f64>{shared_R_1103=$arg0;return $from6837(shared_n_1104,shared_fn1107);
return changetype<Array<f64>>(0);}
function shared_fn1107():f64{return shared_R_1103.range(0.7,1.12);
return NaN;}
function shared_rock_848(shared_p_1113:Writer=changetype<Writer>(0),$arg1:Record1108|null=changetype<Record1108>(0),$arg2:Record1109=changetype<Record1109>(0)):void{shared_b_1114=$arg1;shared_st_1115=$arg2;shared_r_1117=(f64(0.75) + f64((f64(shared_b_1114!.v_s) * f64(0.8))));shared_n_1119=shared_b_1114!.v_pts.length;shared_fade_1121=Math.min(1.0,(f64(shared_b_1114!.v_life) / f64(0.5)));shared_ca_1123=cos(shared_b_1114!.v_a);shared_sa_1125=sin(shared_b_1114!.v_a);
shared_p_1113.shade((f64((f64(shared_b_1114!.v_x) - f64(shared_r_1117))) - f64(2.0)),(f64((f64(shared_b_1114!.v_y) - f64(shared_r_1117))) - f64(2.0)),(f64((f64(shared_b_1114!.v_x) + f64(shared_r_1117))) + f64(2.0)),(f64((f64(shared_b_1114!.v_y) + f64(shared_r_1117))) + f64(2.0)),shared_fn1131);}
function shared_fn1131(shared_x_1132:f64=NaN,shared_y_1133:f64=NaN,shared_out_1134:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1136:f64=(f64(shared_x_1132) - f64(shared_b_1114!.v_x));let shared_dy_1138:f64=(f64(shared_y_1133) - f64(shared_b_1114!.v_y));let shared_u_1140:f64=(f64((f64(shared_dx_1136) * f64(shared_ca_1123))) + f64((f64(shared_dy_1138) * f64(shared_sa_1125))));let shared_v_1142:f64=(f64((f64(-(shared_dx_1136)) * f64(shared_sa_1125))) + f64((f64(shared_dy_1138) * f64(shared_ca_1123))));let shared_d_1144:f64=hypot(shared_u_1140,shared_v_1142);
let shared_ang_1146:f64=atan2(shared_v_1142,shared_u_1140);
if((shared_ang_1146 < f64(0.0)))(shared_ang_1146 += TAU);
let shared_f_1148:f64=(f64(((f64(shared_ang_1146) / f64(TAU)))) * f64(shared_n_1119));let shared_i_1150:f64=(f64(Math.floor(shared_f_1148)) % f64(shared_n_1119));let shared_w_1152:f64=(f64(shared_f_1148) - f64(Math.floor(shared_f_1148)));let shared_edge_1154:f64=(f64(shared_r_1117) * f64(((f64((f64($get6838(shared_b_1114!.v_pts,shared_i_1150)) * f64(((f64(1.0) - f64(shared_w_1152)))))) + f64((f64($get6839(shared_b_1114!.v_pts,(f64(((f64(shared_i_1150) + f64(1.0)))) % f64(shared_n_1119)))) * f64(shared_w_1152)))))));
if((shared_d_1144 > f64((f64(shared_edge_1154) + f64(0.85)))))return NaN;
(shared_out_1134.a = shared_fade_1121);
if((shared_d_1144 > f64(shared_edge_1154)))return shared_OUTLINE_852;
let shared_lit_1156:f64=cos((f64((f64((f64(((f64(((f64(shared_i_1150) + f64(0.5)))) / f64(shared_n_1119)))) * f64(TAU))) + f64(shared_b_1114!.v_a))) - f64(shared_LIGHT_854)));
if((shared_d_1144 < f64((f64(shared_edge_1154) * f64(0.42)))))return ((shared_lit_1156 > f64(0.55))?shared_st_1115.v_light:shared_st_1115.v_body);
return ((shared_lit_1156 > f64(0.35))?shared_st_1115.v_light:((shared_lit_1156 < f64(-(0.4)))?shared_st_1115.v_shade:shared_st_1115.v_body));
return NaN;}
function scene_crater_1158(scene_p_1170:Writer=changetype<Writer>(0),scene_st_1171:Record1109=changetype<Record1109>(0),scene_hot_1172:f64=NaN,scene_C_1173:Array<f64>=changetype<Array<f64>>(0),scene_k_1174:f64=NaN):void{{let scene_x_1176:f64=-(12.0);for(;(scene_x_1176 <= f64(11.0));scene_x_1176++){let scene_q_1178:f64=(f64(Math.abs((f64(scene_x_1176) + f64(0.5)))) / f64(12.0));let scene_dep_1180:f64=round((f64(2.6) * f64(((f64(1.0) - f64((f64(scene_q_1178) * f64(scene_q_1178))))))));
if((scene_q_1178 < f64(0.84))){{let scene_y_1182:f64=0.0;for(;(scene_y_1182 < f64(scene_dep_1180));scene_y_1182++)scene_p_1170.dot(scene_x_1176,scene_y_1182,shared_SOOT_850,scene_k_1174);}
scene_p_1170.dot(scene_x_1176,scene_dep_1180,((scene_hot_1172 > f64(0.5))?$get6840(scene_C_1173,5.0):((scene_hot_1172 > f64(0.2))?$get6841(scene_C_1173,4.0):scene_st_1171.v_lip)),scene_k_1174);}else {scene_p_1170.dot(scene_x_1176,-(1.0),((scene_q_1178 > f64(0.93))?scene_st_1171.v_light:scene_st_1171.v_lip),scene_k_1174);
if((scene_q_1178 < f64(0.9)))scene_p_1170.dot(scene_x_1176,-(2.0),scene_st_1171.v_light,(f64(scene_k_1174) * f64(0.8)));}}}}
function scene_create_1160(scene_o_1187:Record1389=changetype<Record1389>(0)):Record5820{scene_C_1189=fit(scene_o_1187.v_palette,7.0);scene_st_1191=shared_stone_836(scene_o_1187.v_stone);scene_REACH_1193=scene_o_1187.v_reach;scene_R_1195=new Rng(scene_o_1187.v_seed);let scene_floor_1197:((a0:f64)=>f64)=scene_fn1200;scene_D_1202=3.2;
scene_ps_1204=new Particles(scene_R_1195,scene_floor_1197,[$get6847(scene_C_1189,6.0),$get6848(scene_C_1189,5.0),$get6849(scene_C_1189,4.0),$get6850(scene_C_1189,3.0)],0);
scene_bits_1206=new support_Class619($object6851(scene_floor_1197));scene_lights_1208=new Lights();scene_HOT_1210=[WHITE,$get6852(scene_C_1189,5.0),$get6853(scene_C_1189,4.0),$get6854(scene_C_1189,3.0)];
scene_dustLit_1212=mix(scene_st_1191.v_dust,WHITE,0.2);scene_cracks_1214=shared_makeCracks_842(scene_R_1195,10.0,$object6855([22.0,58.0],0.55,22.0,0.7,[2.0,9.0]));
scene_front_1216=scene_fn1220;
scene_heat_1223=scene_fn1227;
scene_crest_1230=scene_fn1234;
scene_burst_1237=[$object6856(-(0.07),scene_R_1195.range(34.0,40.0),1.9),$object6857((f64(Math.PI) + f64(0.07)),scene_R_1195.range(34.0,40.0),1.9),$object6858((f64(-(0.42)) + f64(scene_R_1195.range(-(0.08),0.08))),scene_R_1195.range(15.0,20.0),1.5),$object6859((f64((f64(-(Math.PI)) + f64(0.42))) + f64(scene_R_1195.range(-(0.08),0.08))),scene_R_1195.range(15.0,20.0),1.5),$object6860((f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1195.range(-(0.15),0.15))),scene_R_1195.range(18.0,24.0),1.7),$object6861((f64(-(1.05)) + f64(scene_R_1195.range(-(0.1),0.1))),scene_R_1195.range(10.0,14.0),1.2),$object6862((f64((f64(-(Math.PI)) + f64(1.05))) + f64(scene_R_1195.range(-(0.1),0.1))),scene_R_1195.range(10.0,14.0),1.2)];
scene_embers_1239=[];
{const $items6863=scene_cracks_1214;for(let $i6864:i32=0;$i6864<$items6863.length;$i6864++){let scene_c_1241:Record3846=$items6863[$i6864];{const $items6865=scene_c_1241.v_pts;for(let $i6866:i32=0;$i6866<$items6865.length;$i6866++){const $bind6867:Array<f64>|null=$items6865[$i6866];let scene_x_1244:f64=$bind6867![0];let scene_y_1246:f64=$bind6867![1];let scene_d_1248:f64=$bind6867![2];if(($logical6869=($logical6868=(scene_d_1248 > f64(3.0)),$logical6868?(scene_d_1248 < f64(32.0)):false),$logical6869?scene_R_1195.chance(0.25):false))scene_embers_1239.push($object6870(scene_x_1244,scene_y_1246,scene_d_1248,scene_R_1195.range(0.8,2.2),scene_R_1195.range(0.0,TAU)));}}}}
scene_lights_1208.add(0.0,-(12.0),96.0,$get6872(scene_C_1189,4.0),0.6,0.6);
scene_lights_1208.add(0.0,-(4.0),50.0,WHITE,0.9,0.14);
{let scene_i_1250:f64=0.0;for(;(scene_i_1250 < f64(56.0));scene_i_1250++){let scene_low_1252:bool=(scene_i_1250 < f64(14.0));let scene_s_1254:f64=scene_R_1195.sign();let scene_a_1256:f64=(scene_low_1252?(((scene_s_1254 > f64(0.0))?-(scene_R_1195.range(0.04,0.6)):(f64(Math.PI) + f64(scene_R_1195.range(0.04,0.6))))):(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1195.range(-(1.15),1.15))));
let scene_sp_1258:f64=(scene_low_1252?scene_R_1195.range(150.0,380.0):scene_R_1195.range(200.0,500.0));
scene_ps_1204.spawn(0.0,scene_R_1195.range(-(4.0),4.0),-(1.0),(f64(cos(scene_a_1256)) * f64(scene_sp_1258)),(f64(sin(scene_a_1256)) * f64(scene_sp_1258)),(scene_low_1252?scene_R_1195.range(0.2,0.5):scene_R_1195.range(0.25,0.65)),WHITE,1.0,(scene_low_1252?0.0:scene_R_1195.range(0.0,0.05)));}}
{let scene_i_1260:f64=0.0;for(;(scene_i_1260 < f64(20.0));scene_i_1260++){let scene_s_1262:f64=((scene_i_1260 < f64(3.0))?4.0:scene_R_1195.int(1.0,3.0));let scene_a_1264:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1195.range(-(0.5),0.5)));let scene_sp_1266:f64=((scene_s_1262 > f64(3.0))?scene_R_1195.range(110.0,190.0):(f64(scene_R_1195.range(170.0,380.0)) * f64((((scene_s_1262 > f64(2.0))?0.8:1.0)))));
scene_bits_1206.add($object6873(support_B_617.v_CHUNK,scene_R_1195.range(-(7.0),7.0),-(2.0),(f64(cos(scene_a_1264)) * f64(scene_sp_1266)),(f64(sin(scene_a_1264)) * f64(scene_sp_1266)),1.0,0.4,0.38,scene_R_1195.range(1.9,2.7),scene_R_1195.range(0.0,TAU),scene_R_1195.range(-(14.0),14.0),scene_s_1262,shared_rockShape_1097(scene_R_1195,6.0),0.0));}}
{let scene_i_1268:f64=0.0;for(;(scene_i_1268 < f64(110.0));scene_i_1268++){let scene_u_1270:f64=scene_R_1195.range(-(1.0),1.0);let scene_a_1272:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_u_1270) * f64(0.65))));let scene_sp_1274:f64=(f64(scene_R_1195.range(110.0,380.0)) * f64(((f64(1.0) - f64((f64(0.35) * f64(Math.abs(scene_u_1270))))))));
scene_ps_1204.spawn(11.0,(f64(scene_u_1270) * f64(6.0)),-(1.0),(f64(cos(scene_a_1272)) * f64(scene_sp_1274)),(f64(sin(scene_a_1272)) * f64(scene_sp_1274)),scene_R_1195.range(1.0,2.2),[scene_st_1191.v_light,scene_st_1191.v_body,scene_st_1191.v_body,scene_st_1191.v_shade,scene_st_1191.v_shade,scene_st_1191.v_lip][i32(Math.floor(scene_R_1195.next()*[scene_st_1191.v_light,scene_st_1191.v_body,scene_st_1191.v_body,scene_st_1191.v_shade,scene_st_1191.v_shade,scene_st_1191.v_lip].length))],(scene_R_1195.chance(0.35)?2.0:1.0));}}
{let scene_i_1276:f64=0.0;for(;(scene_i_1276 < f64(28.0));scene_i_1276++){let scene_core_1278:bool=(scene_i_1276 < f64(14.0));let scene_s_1280:f64=scene_R_1195.sign();
scene_ps_1204.spawn(8.0,(scene_core_1278?scene_R_1195.range(-(5.0),5.0):(f64(scene_s_1280) * f64(scene_R_1195.range(4.0,12.0)))),-(scene_R_1195.range(2.0,10.0)),(scene_core_1278?scene_R_1195.range(-(12.0),12.0):(f64(scene_s_1280) * f64(scene_R_1195.range(14.0,38.0)))),(f64(-(scene_R_1195.range(50.0,130.0))) * f64(((scene_core_1278?1.0:scene_R_1195.range(0.3,0.6))))),scene_R_1195.range(1.9,2.7),(scene_R_1195.chance(0.35)?scene_dustLit_1212:scene_st_1191.v_dust),(scene_core_1278?scene_R_1195.range(4.5,9.0):scene_R_1195.range(4.0,7.5)),scene_R_1195.range(0.02,0.22),support_PF_615.v_BIG);}}
{let scene_i_1282:f64=0.0;for(;(scene_i_1282 < f64(10.0));scene_i_1282++){let scene_s_1284:f64=scene_R_1195.sign();
scene_ps_1204.spawn(8.0,(f64(scene_s_1284) * f64(scene_R_1195.range(2.0,14.0))),-(scene_R_1195.range(2.0,6.0)),(f64(scene_s_1284) * f64(scene_R_1195.range(20.0,70.0))),-(scene_R_1195.range(4.0,20.0)),scene_R_1195.range(1.4,2.3),scene_st_1191.v_dust,scene_R_1195.range(6.0,9.0),scene_R_1195.range(0.0,0.08),support_PF_615.v_BIG);}}
{let scene_i_1286:f64=0.0;for(;(scene_i_1286 < f64(26.0));scene_i_1286++)scene_ps_1204.spawn(3.0,scene_R_1195.range(-(22.0),22.0),-(scene_R_1195.range(14.0,80.0)),scene_R_1195.range(-(12.0),12.0),scene_R_1195.range(-(10.0),4.0),scene_R_1195.range(1.2,2.0),(scene_R_1195.chance(0.5)?scene_st_1191.v_lip:scene_dustLit_1212),scene_R_1195.range(0.5,1.2),scene_R_1195.range(0.25,1.0));}
scene_t_1288=0.0;
scene_acc_1290=[scene_R_1195.next(),scene_R_1195.next()];
scene_ring_1292=scene_fn1297;
scene_fronts_1308=scene_fn1311;
return $object6874(scene_fn1331,scene_fn1354,scene_fn1378);
return changetype<Record5820>(0);}
function scene_fn1200($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1220(scene_t_1221:f64=NaN):f64{return (f64(7.0) + f64((f64(((f64(scene_REACH_1193) - f64(7.0)))) * f64(ease_outCubic(clamp((f64(((f64(scene_t_1221) - f64(0.015)))) / f64(scene_WAVE_1162))))))));
return NaN;}
function scene_fn1227(scene_t_1228:f64=NaN):f64{return pow(clamp((f64(1.0) - f64((f64(scene_t_1228) / f64(0.8))))),1.4);
return NaN;}
function scene_fn1234(scene_u_1235:f64=NaN):Array<f64>{return [(f64(6.0) + f64((f64(28.0) * f64(pow((f64(1.0) - f64(scene_u_1235)),0.75))))),(f64(1.5) + f64((f64(5.0) * f64(pow((f64(1.0) - f64(scene_u_1235)),0.9)))))];
return changetype<Array<f64>>(0);}
function scene_fn1297(scene_p_1298:Writer=changetype<Writer>(0),$arg1:bool=false):void{scene_back_1299=$arg1;let scene_u_1301:f64=clamp((f64(((f64(scene_t_1288) - f64(0.015)))) / f64(((f64(scene_WAVE_1162) + f64(0.1))))));
if(($logical6875=(scene_t_1288 < f64(0.015)),$logical6875?true:(scene_u_1301 >= f64(0.9))))return;
support_band_609(scene_p_1298,0.0,0.5,(f64(scene_front_1216(scene_t_1288)) + f64(1.0)),0.16,Math.max(1.0,(f64(4.0) * f64(pow((f64(1.0) - f64(scene_u_1301)),0.8)))),((scene_u_1301 < f64(0.55))?1.1:(f64(((f64(0.9) - f64(scene_u_1301)))) / f64(0.35))),((scene_u_1301 < f64(0.35))?[$get6876(scene_C_1189,3.0),$get6877(scene_C_1189,4.0),$get6878(scene_C_1189,5.0),$get6879(scene_C_1189,6.0)]:[scene_st_1191.v_body,scene_st_1191.v_light,$get6880(scene_C_1189,4.0),$get6881(scene_C_1189,5.0)]),scene_fn1305,(scene_t_1288 < f64(0.09)));}
function scene_fn1305(scene_g_1306:f64=NaN):bool{return ((sin(scene_g_1306) < f64(0.0)) == scene_back_1299);
return false;}
function scene_fn1311(scene_p_1312:Writer=changetype<Writer>(0)):void{let scene_u_1314:f64=clamp((f64(((f64(scene_t_1288) - f64(0.03)))) / f64(((f64(scene_WAVE_1162) + f64(0.16))))));
if(($logical6882=(scene_t_1288 < f64(0.03)),$logical6882?true:(scene_u_1314 >= f64(1.0))))return;
let scene_fr_1316:f64=scene_front_1216(scene_t_1288);const $bind6883:Array<f64>=scene_crest_1230(scene_u_1314);let scene_h_1319:f64=$bind6883[0];let scene_w_1321:f64=$bind6883[1];let scene_k_1323:f64=((scene_u_1314 < f64(0.7))?1.0:(f64(((f64(1.0) - f64(scene_u_1314)))) / f64(0.3)));
let scene_cols_1325:Array<f64>=((scene_u_1314 < f64(0.14))?[WHITE,$get6884(scene_C_1189,6.0),$get6885(scene_C_1189,5.0)]:((scene_u_1314 < f64(0.34))?[$get6886(scene_C_1189,6.0),$get6887(scene_C_1189,5.0),$get6888(scene_C_1189,4.0)]:((scene_u_1314 < f64(0.55))?[$get6889(scene_C_1189,5.0),$get6890(scene_C_1189,4.0),scene_st_1191.v_lip]:[scene_st_1191.v_lip,scene_st_1191.v_light,scene_st_1191.v_dust])));
{const $items6891=[-(1.0),1.0];for(let $i6892:i32=0;$i6892<$items6891.length;$i6892++){let scene_s_1327:f64=$items6891[$i6892];{shared_frontCrescent_846(scene_p_1312,(f64(scene_s_1327) * f64(scene_fr_1316)),scene_s_1327,scene_h_1319,scene_w_1321,scene_cols_1325,scene_k_1323);
scene_p_1312.glow((f64(scene_s_1327) * f64(scene_fr_1316)),(f64(-(scene_h_1319)) * f64(0.3)),(f64(8.0) + f64((f64(scene_h_1319) * f64(0.7)))),$get6893(scene_C_1189,4.0),(f64((f64(0.5) * f64(((f64(1.0) - f64(scene_u_1314)))))) * f64(scene_k_1323)));}}}}
function scene_fn1331(scene_dt_1332:f64=NaN):void{(scene_t_1288 += scene_dt_1332);
let scene_u_1334:f64=clamp((f64(((f64(scene_t_1288) - f64(0.015)))) / f64(scene_WAVE_1162)));
if(($logical6894=(scene_u_1334 > f64(0.0)),$logical6894?(scene_u_1334 < f64(1.0)):false)){let scene_fr_1336:f64=scene_front_1216(scene_t_1288);const $bind6895:Array<f64>=scene_crest_1230(scene_u_1334);let scene_h_1339:f64=$bind6895[0];
{let scene_k_1341:f64=0.0;for(;(scene_k_1341 < f64(2.0));scene_k_1341++){let scene_s_1343:f64=(truth(scene_k_1341)?1.0:-(1.0));
{(scene_acc_1290[i32(scene_k_1341)] += (f64((f64(scene_dt_1332) * f64(120.0))) * f64(((f64(1.0) - f64((f64(scene_u_1334) * f64(0.7))))))))for(;($get6896(scene_acc_1290,scene_k_1341) > f64(1.0));scene_acc_1290[i32(scene_k_1341)]--){scene_ps_1204.spawn(8.0,(f64(scene_s_1343) * f64(((f64(scene_fr_1336) - f64(scene_R_1195.range(1.0,7.0)))))),-(scene_R_1195.range(0.5,3.0)),(f64((f64(scene_s_1343) * f64(scene_R_1195.range(15.0,70.0)))) * f64(((f64(1.0) - f64(scene_u_1334))))),-(scene_R_1195.range(2.0,12.0)),scene_R_1195.range(1.0,2.1),(scene_R_1195.chance(0.3)?scene_dustLit_1212:scene_st_1191.v_dust),(f64(scene_R_1195.range(2.5,6.5)) * f64(((f64(1.0) - f64((f64(0.4) * f64(scene_u_1334))))))),0.0,support_PF_615.v_BIG);
if(scene_R_1195.chance(0.5))scene_ps_1204.spawn(5.0,(f64(scene_s_1343) * f64(((f64(scene_fr_1336) - f64(scene_R_1195.range(0.0,3.0)))))),(f64(-(scene_R_1195.range(0.3,0.9))) * f64(scene_h_1339)),(f64(scene_s_1343) * f64(scene_R_1195.range(-(15.0),25.0))),-(scene_R_1195.range(8.0,35.0)),scene_R_1195.range(0.3,0.6),(scene_R_1195.chance(0.5)?scene_dustLit_1212:scene_st_1191.v_dust),scene_R_1195.range(1.2,2.4));
if(scene_R_1195.chance(0.4))scene_ps_1204.spawn(11.0,(f64(scene_s_1343) * f64(scene_fr_1336)),-(1.0),(f64(scene_s_1343) * f64(scene_R_1195.range(10.0,60.0))),(f64(-(scene_R_1195.range(40.0,140.0))) * f64(((f64(1.0) - f64(scene_u_1334))))),scene_R_1195.range(0.5,1.0),[scene_st_1191.v_light,scene_st_1191.v_body,scene_st_1191.v_lip][i32(Math.floor(scene_R_1195.next()*[scene_st_1191.v_light,scene_st_1191.v_body,scene_st_1191.v_lip].length))],1.0);
if(($logical6897=(scene_u_1334 < f64(0.45)),$logical6897?scene_R_1195.chance(0.2):false))scene_ps_1204.spawn(0.0,(f64(scene_s_1343) * f64(scene_fr_1336)),-(1.0),(f64(scene_s_1343) * f64(scene_R_1195.range(60.0,200.0))),-(scene_R_1195.range(30.0,160.0)),scene_R_1195.range(0.12,0.3));}}}}}
{const $items6898=scene_bits_1206.v_list;for(let $i6899:i32=0;$i6899<$items6898.length;$i6899++){let scene_b_1345:Record1108|null=$items6898[$i6899];(scene_b_1345!.v_pvy = scene_b_1345!.v_vy);}}
scene_bits_1206.update(scene_dt_1332);
{const $items6900=scene_bits_1206.v_list;for(let $i6901:i32=0;$i6901<$items6900.length;$i6901++){let scene_b_1347:Record1108|null=$items6900[$i6901];if(($logical6902=(scene_b_1347!.v_pvy > f64(70.0)),$logical6902?(scene_b_1347!.v_vy <= f64(0.0)):false)){let scene_n_1349:f64=((scene_b_1347!.v_pvy > f64(200.0))?3.0:2.0);
{let scene_i_1351:f64=0.0;for(;(scene_i_1351 < f64(scene_n_1349));scene_i_1351++)scene_ps_1204.spawn(5.0,(f64(scene_b_1347!.v_x) + f64(scene_R_1195.range(-(1.5),1.5))),-(0.5),(f64(scene_R_1195.sign()) * f64(scene_R_1195.range(8.0,35.0))),-(scene_R_1195.range(2.0,16.0)),scene_R_1195.range(0.3,0.65),scene_st_1191.v_dust,(f64(scene_R_1195.range(1.3,2.4)) * f64(((f64(0.7) + f64((f64(scene_b_1347!.v_s) * f64(0.25))))))));}
(scene_b_1347!.v_pvy = 0.0);}}}
scene_ps_1204.update(scene_dt_1332);
scene_lights_1208.update(scene_dt_1332);}
function scene_fn1354(scene_p_1355:Writer=changetype<Writer>(0)):void{let scene_fade_1357:f64=(f64(1.0) - f64(smooth((f64(scene_D_1202) - f64(0.9)),(f64(scene_D_1202) - f64(0.15)),scene_t_1288)));scene_H_1359=scene_heat_1223(scene_t_1288);
if((scene_t_1288 > f64(0.02)))scene_crater_1158(scene_p_1355,scene_st_1191,scene_H_1359,scene_C_1189,scene_fade_1357);
shared_drawCracks_844(scene_p_1355,scene_cracks_1214,scene_fn1363,scene_fn1368,scene_HOT_1210,shared_SOOT_850,scene_st_1191.v_light,scene_fade_1357);
{const $items6903=scene_embers_1239;for(let $i6904:i32=0;$i6904<$items6903.length;$i6904++){let scene_e_1371:Record4943=$items6903[$i6904];{let scene_k_1373:f64=(f64(1.0) - f64((f64(((f64(scene_t_1288) - f64(0.1)))) / f64(scene_e_1371.v_life))));
if(($logical6905=(scene_t_1288 < f64(0.1)),$logical6905?true:(scene_k_1373 <= f64(0.0))))continue;
let scene_f_1375:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_t_1288) * f64(23.0))) + f64(scene_e_1371.v_ph)))))));
scene_p_1355.px(scene_e_1371.v_x,scene_e_1371.v_y,(((f64(scene_k_1373) * f64(scene_f_1375)) > f64(0.55))?$get6906(scene_C_1189,5.0):(((f64(scene_k_1373) * f64(scene_f_1375)) > f64(0.25))?$get6907(scene_C_1189,4.0):$get6908(scene_C_1189,3.0))));
scene_p_1355.glow(scene_e_1371.v_x,scene_e_1371.v_y,4.0,$get6909(scene_C_1189,4.0),(f64((f64(0.35) * f64(scene_k_1373))) * f64(scene_f_1375)));}}}
scene_ring_1292(scene_p_1355,true);
scene_ps_1204.draw(1);}
function scene_fn1363(scene_c_1364:Record3846=changetype<Record3846>(0)):f64{return (f64(scene_c_1364.v_len) * f64(ease_outCubic(clamp((f64(((f64(scene_t_1288) - f64(scene_c_1364.v_t0)))) / f64(0.1))))));
return NaN;}
function scene_fn1368(scene_d_1369:f64=NaN):f64{return (f64(scene_H_1359) * f64(clamp((f64(1.2) - f64((f64(scene_d_1369) / f64(40.0)))))));
return NaN;}
function scene_fn1378(scene_p_1379:Writer=changetype<Writer>(0)):void{scene_ring_1292(scene_p_1379,false);
scene_fronts_1308(scene_p_1379);
{const $items6910=scene_bits_1206.v_list;for(let $i6911:i32=0;$i6911<$items6910.length;$i6911++){let scene_b_1381:Record1108|null=$items6910[$i6911];shared_rock_848(scene_p_1379,scene_b_1381,scene_st_1191);}}
scene_ps_1204.draw(0);
if((scene_t_1288 < f64(0.035))){scene_p_1379.ellipseColor(0.0,0.0,30.0,4.5,scene_fn1385);
shared_star_838(scene_p_1379,0.0,-(1.0),scene_burst_1237,1.0,1.0,[$get6912(scene_C_1189,4.0),$get6913(scene_C_1189,6.0),WHITE,WHITE]);}else if((scene_t_1288 < f64(0.07)))shared_star_838(scene_p_1379,0.0,-(1.0),scene_burst_1237,1.25,0.5,[$get6914(scene_C_1189,3.0),$get6915(scene_C_1189,5.0),$get6916(scene_C_1189,6.0),WHITE]);
if((scene_t_1288 < f64(0.14)))scene_p_1379.glowLine(-(80.0),0.0,80.0,0.0,10.0,$get6917(scene_C_1189,5.0),(f64(0.55) * f64(((f64(1.0) - f64((f64(scene_t_1288) / f64(0.14))))))));
let scene_H_1388:f64=scene_heat_1223(scene_t_1288);
if((scene_H_1388 > f64(0.0)))scene_p_1379.glow(0.0,1.0,46.0,$get6918(scene_C_1189,4.0),(f64(0.35) * f64(scene_H_1388)));
scene_lights_1208.draw();}
function scene_fn1385(scene_d_1386:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1386 > f64(0.8))?$get6919(scene_C_1189,4.0):((scene_d_1386 > f64(0.5))?$get6920(scene_C_1189,6.0):WHITE)));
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
let support_PF_615:Record1957=$object6921(1.0,2.0,4.0);
let support_B_617:Record1969=$object6922(0.0,1.0,2.0);
let shared_SOOT_850:f64=hex(-15594995.0);
let shared_OUTLINE_852:f64=hex(-14543846.0);
let shared_LIGHT_854:f64=atan2(-(1.0),-(1.0));
let shared_rockShape_1097:((a0:Rng,a1:f64)=>Array<f64>)=shared_fn1102;
let scene_WAVE_1162:f64=0.6;
function $array6744(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6745():Record473{const r=new Record473();return r;}
function $get6747(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6748(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6750(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6754(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6755(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6756():Record514{const r=new Record514();return r;}
function $get6758(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6760(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6762(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6765(a0:f64):Record1880{const r=new Record1880();r.v_length=a0;return r;}
function $from6767(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6769(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6770(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6773(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6778():Record2800{const r=new Record2800();return r;}
function $array6779(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6791(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1109{const r=new Record1109();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_lip=a4;return r;}
function $object6796():Record914{const r=new Record914();return r;}
function $get6798(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6801():Record943{const r=new Record943();return r;}
function $get6803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6807(a0:f64):Record914{const r=new Record914();r.v_maxY=a0;return r;}
function $object6808(a0:Array<Array<f64>|null>,a1:f64,a2:f64,a3:Array<Array<Array<f64>|null>>):Record3846{const r=new Record3846();r.v_pts=a0;r.v_len=a1;r.v_t0=a2;r.v_kids=a3;return r;}
function $get6809(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6811(a0:f64,a1:f64,a2:f64,a3:Array<f64>):Record914{const r=new Record914();r.v_maxY=a0;r.v_d0=a1;r.v_jit=a2;r.v_step=a3;return r;}
function $spread6818(a0:Array<Array<f64>|null>,a1:Array<Array<Array<f64>|null>>):Array<Array<Array<f64>|null>>{const r=new Array<Array<Array<f64>|null>>();r.push(a0);for(let i:i32=0;i<a1.length;i++)r.push(a1[i]);return r;}
function $get6819(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6821(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6835(a0:f64):Record4247{const r=new Record4247();r.v_length=a0;return r;}
function $from6837(n:f64,cb:(()=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $get6838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6842(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4636{const r=new Record4636();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get6847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6850(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6851(a0:((a0:f64)=>f64)):Record4664{const r=new Record4664();r.v_ground=a0;return r;}
function $get6852(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6855(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record943{const r=new Record943();r.v_len=a0;r.v_dive=a1;r.v_maxY=a2;r.v_forks=a3;r.v_x0=a4;return r;}
function $object6856(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6857(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6858(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6859(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6860(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6861(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6862(a0:f64,a1:f64,a2:f64):Record3284{const r=new Record3284();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object6870(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record4943{const r=new Record4943();r.v_x=a0;r.v_y=a1;r.v_d=a2;r.v_life=a3;r.v_ph=a4;return r;}
function $get6872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6873(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>,a13:f64):Record1108|null{const r=new Record1108();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_pts=a12;r.v_pvy=a13;return r;}
function $object6874(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5820{const r=new Record5820();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get6876(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6877(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6880(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6918(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6921(a0:f64,a1:f64,a2:f64):Record1957{const r=new Record1957();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6922(a0:f64,a1:f64,a2:f64):Record1969{const r=new Record1969();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6924(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1108|null,a12:f64,a13:f64):Record1108|null{const r=new Record1108();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(a11!.v_pts!=null){r.v_pts=a11!.v_pts;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(!isNaN(a11!.v_pvy)){r.v_pvy=a11!.v_pvy;}r.v_life=a12;r.v_max=a13;return r;}
function $get6926(a:Array<Record1108|null>,i:f64):Record1108|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1108>(0);}
function $array6933(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6937(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6938(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6940():Record4664{const r=new Record4664();return r;}
let savedFx:Record5820=changetype<Record5820>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1389();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_stone=PARAM[23];o.v_reach=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1160(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
