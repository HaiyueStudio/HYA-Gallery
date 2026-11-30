// Native port of projectiles/muzzle-smg; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1842{v_length:f64=NaN;}
class Record2762{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3188{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record852{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record1012{v_size:f64=NaN;v_spike:Array<f64>=changetype<Array<f64>>(0);v_diag:Array<f64>=changetype<Array<f64>>(0);v_cross:Array<f64>=changetype<Array<f64>>(0);v_back:Array<f64>=changetype<Array<f64>>(0);v_core:f64=NaN;}
class Record1055{v_len:f64=NaN;v_wid:f64=NaN;v_off:f64=NaN;v_a:f64=NaN;v_core:f64=NaN;}
class Record1170{v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_hit:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;}
class Record1347{v_palette:Array<f64>=changetype<Array<f64>>(0);v_brass:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1976|null>=changetype<Array<Record1976|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1941=$object6063()){(this.v_list = []);
(this.v_ground = ($nullish6064=support_opts_625.v_ground,($nullish6064==null?(support_fn628):$nullish6064)));}
add(support_b_635:Record1976|null=changetype<Record1976>(0)):void{let support_life_637:f64=($nullish6046=support_b_635!.v_life,(isNaN($nullish6046)?1.0:$nullish6046));
this.v_list.push($object6047(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1976|null=$get6049(this.v_list,support_i_649);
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
if(($logical6051=($logical6050=(support_b_651!.v_g <= f64(0.0)),$logical6050?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6051?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6052=(support_b_651!.v_bounce > f64(0.0)),$logical6052?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6053=this.v_list;for(let $i6054:i32=0;$i6054<$items6053.length;$i6054++){let support_b_663:Record1976|null=$items6053[$i6054];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6056(((($nullish6057=support_b_663!.v_ramp,($nullish6057==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6057))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6058(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6059(support_R_673,(f64(support_n_675) - f64(1.0))):$get6060(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6061(support_R_673,(f64(support_n_675) - f64(3.0))):$get6062(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1919{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1931{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1976{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1941{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5893:bool=false;
let $logical5902:f64=NaN;
let $logical5903:f64=NaN;
let $logical5922:bool=false;
let $nullish5930:f64=NaN;
let $nullish5931:f64=NaN;
let $logical5932:bool=false;
let $logical5933:bool=false;
let $logical5934:bool=false;
let $logical5935:bool=false;
let $logical5937:bool=false;
let $logical5939:bool=false;
let $logical5940:bool=false;
let $logical5950:bool=false;
let $logical5951:bool=false;
let $logical5952:bool=false;
let $logical5954:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical5955:bool=false;
let $logical5966:bool=false;
let $logical5971:f64=NaN;
let $logical5990:bool=false;
let $logical5993:bool=false;
let $logical5998:bool=false;
let $logical5999:bool=false;
let $logical6010:bool=false;
let $logical6027:bool=false;
let $nullish6046:f64=NaN;
let $logical6050:bool=false;
let $logical6051:bool=false;
let $logical6052:bool=false;
let $nullish6055:Array<f64>=changetype<Array<f64>>(0);
let $nullish6057:Array<f64>=changetype<Array<f64>>(0);
let $nullish6064:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_puffs_1249:Array<Record3188>=changetype<Array<Record3188>>(0);
let scene_pop_1240:f64=NaN;
let scene_top_1238:f64=NaN;
let scene_SP_1236:Array<f64>=changetype<Array<f64>>(0);
let scene_MY_1234:f64=NaN;
let scene_MX_1232:f64=NaN;
let scene_D_1228:f64=NaN;
let scene_S_1226:f64=NaN;
let scene_B_1222:Array<f64>=changetype<Array<f64>>(0);
let scene_F_1220:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1216:Writer=changetype<Writer>(0);
let shared_ext_1085:f64=NaN;
let shared_s_1083:f64=NaN;
let shared_c_1081:f64=NaN;
let shared_seed_1079:f64=NaN;
let shared_C_1078:Array<f64>=changetype<Array<f64>>(0);
let shared_L_1077:Array<Record1055>=changetype<Array<Record1055>>(0);
let shared_y_1075:f64=NaN;
let shared_x_1074:f64=NaN;
let shared_L_1037:Array<Record1055>=changetype<Array<Record1055>>(0);
let shared_S_1035:f64=NaN;
let shared_w_1033:f64=NaN;
let shared_k_1031:f64=NaN;
let shared_core_1029:f64=NaN;
let shared_r_1016:Rng=changetype<Rng>(0);
let shared_n_911:f64=NaN;
let shared_B_909:Float32Array=changetype<Float32Array>(0);
let shared_F_887:Float32Array=changetype<Float32Array>(0);
let shared_L_885:Float32Array=changetype<Float32Array>(0);
let shared_D_883:Float32Array=changetype<Float32Array>(0);
let shared_H_881:f64=NaN;
let shared_W_879:f64=NaN;
let shared_Y0_871:f64=NaN;
let shared_X0_869:f64=NaN;
let shared_lit_867:f64=NaN;
let shared_clip_865:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_863:f64=NaN;
let shared_dens_861:f64=NaN;
let shared_WR_859:Array<f64>=changetype<Array<f64>>(0);
let shared_R_858:Array<f64>=changetype<Array<f64>>(0);
let shared_p_856:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5893=(numbers_t_415 <= f64(numbers_t0_416)),$logical5893?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5894((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5895()):Array<Array<f64>|null>{const $bind5896:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5896.v_jag)?0.22:$bind5896.v_jag);let shape_depth_485:f64=(isNaN($bind5896.v_depth)?5.0:$bind5896.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5897(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5899:Array<f64>|null=$get5898(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5899![0];let shape_ay_498:f64=$bind5899![1];const $bind5901:Array<f64>|null=$get5900(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5901![0];let shape_by_503:f64=$bind5901![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5905(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5902=shape_L_509,truth($logical5902)?$logical5902:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5903=shape_L_509,truth($logical5903)?$logical5903:1.0)))))) * f64(shape_off_511))))],$get5904(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5906()):Array<Array<Array<f64>|null>>{const $bind5907:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5907.v_count)?3.0:$bind5907.v_count);let shape_len_523:f64=(isNaN($bind5907.v_len)?20.0:$bind5907.v_len);let shape_jag_525:f64=(isNaN($bind5907.v_jag)?0.3:$bind5907.v_jag);let shape_spread_527:f64=(isNaN($bind5907.v_spread)?0.9:$bind5907.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5909:Array<f64>|null=$get5908(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5909![0];let shape_y_538:f64=$bind5909![1];const $bind5911:Array<f64>|null=$get5910(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5911![0];let shape_py_543:f64=$bind5911![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5912(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5917(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5919((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5920(support_R_707,(f64(support_n_709) - f64(2.0))):$get5921(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5922=(support_r_739 <= f64(0.0)),$logical5922?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5923((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5924(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5925(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5926(support_R_750,(f64(support_n_752) - f64(3.0))):$get5927(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2762=$object5928()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5929((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5930=support_opts_786.v_a,(isNaN($nullish5930)?1.0:$nullish5930));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5931=support_opts_786.v_glint,(isNaN($nullish5931)?-(1.0):$nullish5931));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5935=($logical5933=($logical5932=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5932?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5933?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5935?true:(($logical5934=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5934?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5936(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5937=(support_glint_805 >= f64(0.0)),$logical5937?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5938(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5940=($logical5939=(support_u_816 >= f64(0.0)),$logical5939?(support_u_816 <= f64(1.0)):false),$logical5940?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_cloud_836($arg0:Writer=changetype<Writer>(0),shared_list_857:Array<Record3188>=changetype<Array<Record3188>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record852=$object5941()):void{shared_p_856=$arg0;shared_R_858=$arg2;shared_WR_859=$arg3;const $bind5942:Record852=$arg4;shared_dens_861=(isNaN($bind5942.v_dens)?1.5:$bind5942.v_dens);shared_max_863=(isNaN($bind5942.v_max)?0.86:$bind5942.v_max);shared_clip_865=$bind5942.v_clip;shared_lit_867=(isNaN($bind5942.v_lit)?1.0:$bind5942.v_lit);if(!(truth(shared_list_857.length)))return;
shared_X0_869=Infinity;shared_Y0_871=Infinity;let shared_X1_873:f64=-(Infinity);let shared_Y1_875:f64=-(Infinity);
{const $items5943=shared_list_857;for(let $i5944:i32=0;$i5944<$items5943.length;$i5944++){let shared_q_877:Record3188=$items5943[$i5944];{(shared_X0_869 = Math.min(shared_X0_869,Math.floor((f64(shared_q_877.v_x) - f64(shared_q_877.v_r)))));
(shared_X1_873 = Math.max(shared_X1_873,Math.ceil((f64(shared_q_877.v_x) + f64(shared_q_877.v_r)))));
(shared_Y0_871 = Math.min(shared_Y0_871,Math.floor((f64(shared_q_877.v_y) - f64(shared_q_877.v_r)))));
(shared_Y1_875 = Math.max(shared_Y1_875,Math.ceil((f64(shared_q_877.v_y) + f64(shared_q_877.v_r)))));}}}
shared_W_879=(f64((f64(shared_X1_873) - f64(shared_X0_869))) + f64(3.0));shared_H_881=(f64((f64(shared_Y1_875) - f64(shared_Y0_871))) + f64(3.0));shared_D_883=new Float32Array(i32((f64(shared_W_879) * f64(shared_H_881))));shared_L_885=new Float32Array(i32((f64(shared_W_879) * f64(shared_H_881))));shared_F_887=new Float32Array(i32((f64(shared_W_879) * f64(shared_H_881))));
(shared_X0_869-- , shared_Y0_871--);
{const $items5945=shared_list_857;for(let $i5946:i32=0;$i5946<$items5945.length;$i5946++){let shared_q_889:Record3188=$items5945[$i5946];{let shared_r_891:f64=shared_q_889.v_r;let shared_r2_893:f64=(f64(shared_r_891) * f64(shared_r_891));
{let shared_y_895:f64=Math.floor((f64(shared_q_889.v_y) - f64(shared_r_891)));for(;(shared_y_895 <= f64(Math.ceil((f64(shared_q_889.v_y) + f64(shared_r_891)))));shared_y_895++){let shared_dy_897:f64=(f64((f64(shared_y_895) + f64(0.5))) - f64(shared_q_889.v_y));
{let shared_x_899:f64=Math.floor((f64(shared_q_889.v_x) - f64(shared_r_891)));for(;(shared_x_899 <= f64(Math.ceil((f64(shared_q_889.v_x) + f64(shared_r_891)))));shared_x_899++){let shared_dx_901:f64=(f64((f64(shared_x_899) + f64(0.5))) - f64(shared_q_889.v_x));let shared_d2_903:f64=(f64(((f64((f64(shared_dx_901) * f64(shared_dx_901))) + f64((f64(shared_dy_897) * f64(shared_dy_897)))))) / f64(shared_r2_893));
if((shared_d2_903 >= f64(1.0)))continue;
let shared_k_905:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_903)))) * f64(shared_q_889.v_a));let shared_i_907:f64=(f64((f64(((f64(shared_y_895) - f64(shared_Y0_871)))) * f64(shared_W_879))) + f64(((f64(shared_x_899) - f64(shared_X0_869)))));
$store5947(shared_D_883,shared_i_907,shared_k_905);
$store5948(shared_L_885,shared_i_907,(f64(shared_k_905) * f64(shared_q_889.v_b)));
$store5949(shared_F_887,shared_i_907,(f64((f64(shared_k_905) * f64(shared_q_889.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_901) / f64(shared_r_891)))))))))))));}}}}}}}
shared_B_909=shared_blur_838(shared_blur_838(shared_D_883,shared_W_879,shared_H_881,1.0,2.0),shared_W_879,shared_H_881,shared_W_879,2.0);shared_n_911=shared_R_858.length;
shared_p_856.each((f64(shared_X0_869) + f64(1.0)),(f64(shared_Y0_871) + f64(1.0)),(f64(shared_X1_873) + f64(1.0)),(f64(shared_Y1_875) + f64(1.0)),shared_fn918);}
function shared_fn918(shared_lx_919:f64=NaN,shared_ly_920:f64=NaN,shared_sx_921:f64=NaN,shared_sy_922:f64=NaN):void{let shared_cx_924:f64=(f64(Math.floor(shared_lx_919)) - f64(shared_X0_869));let shared_cy_926:f64=(f64(Math.floor(shared_ly_920)) - f64(shared_Y0_871));
if(($logical5952=($logical5951=($logical5950=(shared_cx_924 < f64(1.0)),$logical5950?true:(shared_cy_926 < f64(1.0))),$logical5951?true:(shared_cx_924 >= f64((f64(shared_W_879) - f64(1.0))))),$logical5952?true:(shared_cy_926 >= f64((f64(shared_H_881) - f64(1.0))))))return;
let shared_i_928:f64=(f64((f64(shared_cy_926) * f64(shared_W_879))) + f64(shared_cx_924));let shared_d_930:f64=$get5953(shared_D_883,shared_i_928);
if(($logical5955=(shared_d_930 < f64(0.05)),$logical5955?true:(($logical5954=shared_clip_865,(changetype<usize>($logical5954)!=0)?!(truth(shared_clip_865(shared_lx_919,shared_ly_920))):false))))return;
let shared_a_932:f64=Math.min(shared_max_863,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_930)) * f64(shared_dens_861))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_932 < f64(0.15)))return;
let shared_gy_934:f64=(f64($get5956(shared_B_909,(f64(shared_i_928) + f64(shared_W_879)))) - f64($get5957(shared_B_909,(f64(shared_i_928) - f64(shared_W_879)))));let shared_gx_936:f64=(f64($get5958(shared_B_909,(f64(shared_i_928) + f64(1.0)))) - f64($get5959(shared_B_909,(f64(shared_i_928) - f64(1.0)))));let shared_up_938:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_934) * f64(0.9))) + f64((f64(shared_gx_936) * f64(0.35)))))) / f64(((f64((f64($get5960(shared_B_909,shared_i_928)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_867)))));
let shared_w_940:f64=(f64($get5961(shared_F_887,shared_i_928)) / f64(shared_d_930));let shared_j_942:f64=clamp(round((f64((f64((f64((f64(((f64($get5962(shared_L_885,shared_i_928)) / f64(shared_d_930)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_938)))))))) * f64(((f64(shared_n_911) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_940) * f64(1.5))))),0.0,(f64(shared_n_911) - f64(1.0)));
shared_p_856.blendPx(shared_sx_921,shared_sy_922,((shared_w_940 > f64(0.03))?mix($get5963(shared_R_858,shared_j_942),$get5964(shared_WR_859,shared_j_942),Math.min(0.9,(f64(Math.ceil((f64(shared_w_940) * f64(10.0)))) / f64(10.0)))):$get5965(shared_R_858,shared_j_942)),shared_a_932);}
function shared_blur_838(shared_src_951:Float32Array=changetype<Float32Array>(0),shared_w_952:f64=NaN,shared_h_953:f64=NaN,shared_step_954:f64=NaN,shared_r_955:f64=NaN):Float32Array{let shared_out_957:Float32Array=new Float32Array(i32(shared_src_951.length));let shared_n_959:f64=((shared_step_954 == 1.0)?shared_w_952:shared_h_953);let shared_lines_961:f64=((shared_step_954 == 1.0)?shared_h_953:shared_w_952);let shared_k_963:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_955))) + f64(1.0)))));
{let shared_l_965:f64=0.0;for(;(shared_l_965 < f64(shared_lines_961));shared_l_965++){let shared_base_967:f64=((shared_step_954 == 1.0)?(f64(shared_l_965) * f64(shared_w_952)):shared_l_965);
let shared_acc_969:f64=0.0;
{let shared_j_971:f64=-(shared_r_955);for(;(shared_j_971 <= f64(shared_r_955));shared_j_971++)(shared_acc_969 += (($logical5966=(shared_j_971 >= f64(0.0)),$logical5966?(shared_j_971 < f64(shared_n_959)):false)?$get5967(shared_src_951,(f64(shared_base_967) + f64((f64(shared_j_971) * f64(shared_step_954))))):0.0));}
{let shared_j_973:f64=0.0;for(;(shared_j_973 < f64(shared_n_959));shared_j_973++){$store5968(shared_out_957,(f64(shared_base_967) + f64((f64(shared_j_973) * f64(shared_step_954)))),(f64(shared_acc_969) * f64(shared_k_963)));
let shared_a_975:f64=(f64(shared_j_973) - f64(shared_r_955));let shared_b_977:f64=(f64((f64(shared_j_973) + f64(shared_r_955))) + f64(1.0));
if((shared_a_975 >= f64(0.0)))(shared_acc_969 -= $get5969(shared_src_951,(f64(shared_base_967) + f64((f64(shared_a_975) * f64(shared_step_954))))));
if((shared_b_977 < f64(shared_n_959)))(shared_acc_969 += $get5970(shared_src_951,(f64(shared_base_967) + f64((f64(shared_b_977) * f64(shared_step_954))))));}}}}
return shared_out_957;
return changetype<Float32Array>(0);}
function shared_spark_840(shared_p_990:Writer=changetype<Writer>(0),shared_x_991:f64=NaN,shared_y_992:f64=NaN,shared_vx_993:f64=NaN,shared_vy_994:f64=NaN,shared_k_995:f64=NaN,shared_S_996:Array<f64>=changetype<Array<f64>>(0),shared_glow_997:f64=0.45,shared_stretch_998:f64=0.022,shared_max_999:f64=9.0):void{let shared_sp_1001:f64=($logical5971=hypot(shared_vx_993,shared_vy_994),truth($logical5971)?$logical5971:1.0);let shared_ux_1003:f64=(f64(shared_vx_993) / f64(shared_sp_1001));let shared_uy_1005:f64=(f64(shared_vy_994) / f64(shared_sp_1001));let shared_len_1007:f64=Math.min(shared_max_999,(f64(1.0) + f64((f64(shared_sp_1001) * f64(shared_stretch_998)))));
let shared_head_1009:f64=((shared_k_995 > f64(0.6))?$get5972(shared_S_996,0.0):((shared_k_995 > f64(0.3))?$get5973(shared_S_996,1.0):$get5974(shared_S_996,2.0)));
shared_p_990.line((f64(shared_x_991) - f64((f64(shared_ux_1003) * f64(shared_len_1007)))),(f64(shared_y_992) - f64((f64(shared_uy_1005) * f64(shared_len_1007)))),(f64(shared_x_991) - f64((f64((f64(shared_ux_1003) * f64(shared_len_1007))) * f64(0.4)))),(f64(shared_y_992) - f64((f64((f64(shared_uy_1005) * f64(shared_len_1007))) * f64(0.4)))),((shared_k_995 > f64(0.5))?shared_head_1009:$get5975(shared_S_996,3.0)));
shared_p_990.line((f64(shared_x_991) - f64((f64((f64(shared_ux_1003) * f64(shared_len_1007))) * f64(0.45)))),(f64(shared_y_992) - f64((f64((f64(shared_uy_1005) * f64(shared_len_1007))) * f64(0.45)))),shared_x_991,shared_y_992,shared_head_1009);
shared_p_990.glow(shared_x_991,shared_y_992,3.0,shared_head_1009,(f64(shared_glow_997) * f64(shared_k_995)));}
function shared_flashShape_842($arg0:Rng=changetype<Rng>(0),shared_f_1017:f64=NaN,$arg2:Record1012=$object5976()):Array<Record1055>{shared_r_1016=$arg0;const $bind5977:Record1012=$arg2;let shared_size_1019:f64=(isNaN($bind5977.v_size)?1.0:$bind5977.v_size);let shared_spike_1021:Array<f64>=($bind5977.v_spike==null?[12.0,20.0]:$bind5977.v_spike);let shared_diag_1023:Array<f64>=($bind5977.v_diag==null?[5.0,10.0]:$bind5977.v_diag);let shared_cross_1025:Array<f64>=($bind5977.v_cross==null?[3.0,6.0]:$bind5977.v_cross);let shared_back_1027:Array<f64>=($bind5977.v_back==null?[2.0,4.5]:$bind5977.v_back);shared_core_1029=(isNaN($bind5977.v_core)?0.7:$bind5977.v_core);shared_k_1031=((shared_f_1017 == 1.0)?1.0:0.6);shared_w_1033=((shared_f_1017 == 1.0)?1.0:0.72);shared_S_1035=shared_size_1019;
shared_L_1037=[$object5978(0.5,shared_r_1016.range(-(0.08),0.08),(f64((f64(shared_r_1016.range(5.5,8.0)) * f64(shared_S_1035))) * f64(shared_k_1031)),(f64((f64(shared_r_1016.range(2.1,2.6)) * f64(shared_S_1035))) * f64(shared_w_1033)),(f64(0.5) * f64(shared_core_1029))),$object5979(2.0,shared_r_1016.range(-(0.07),0.07),(f64((f64(shared_r_1016.range($get5980(shared_spike_1021,0.0),$get5981(shared_spike_1021,1.0))) * f64(shared_S_1035))) * f64(shared_k_1031)),(f64((f64(shared_r_1016.range(1.0,1.3)) * f64(shared_S_1035))) * f64(shared_w_1033)),(f64(0.35) * f64(shared_core_1029)))];
let shared_ray_1039:((a0:f64,a1:f64,a2:f64,a3:bool)=>f64)=shared_fn1046;
{const $items5982=[-(1.0),1.0];for(let $i5983:i32=0;$i5983<$items5982.length;$i5983++){let shared_s_1052:f64=$items5982[$i5983];{shared_ray_1039((f64(shared_s_1052) * f64(shared_r_1016.range(0.3,0.8))),shared_r_1016.range($get5984(shared_diag_1023,0.0),$get5985(shared_diag_1023,1.0)),shared_r_1016.range(1.1,1.5),shared_r_1016.chance(0.85));
shared_ray_1039((f64(shared_s_1052) * f64(shared_r_1016.range(1.15,1.7))),shared_r_1016.range($get5986(shared_cross_1025,0.0),$get5987(shared_cross_1025,1.0)),shared_r_1016.range(1.0,1.3),shared_r_1016.chance(0.6));
shared_ray_1039((f64(shared_s_1052) * f64(shared_r_1016.range(2.0,2.7))),shared_r_1016.range($get5988(shared_back_1027,0.0),$get5989(shared_back_1027,1.0)),1.0,($logical5990=shared_r_1016.chance(0.7),$logical5990?(shared_f_1017 == 1.0):false));}}}
return shared_L_1037;
return changetype<Array<Record1055>>(0);}
function shared_fn1046(shared_a_1047:f64=NaN,shared_len_1048:f64=NaN,shared_wid_1049:f64=NaN,shared_on_1050:bool=false):f64{return ($logical5993=shared_on_1050,$logical5993?shared_L_1037.push($object5991(shared_r_1016.range(0.5,2.0),shared_a_1047,(f64((f64(shared_len_1048) * f64(shared_S_1035))) * f64(shared_k_1031)),(f64((f64(shared_wid_1049) * f64(shared_S_1035))) * f64(shared_w_1033)),(f64(0.25) * f64(shared_core_1029)))):0.0);
return NaN;}
function shared_fn1059(shared_l_1060:Record1055=changetype<Record1055>(0),shared_u_1061:f64=NaN):f64{let shared_k_1063:f64=(f64(shared_u_1061) / f64(shared_l_1060.v_len));
return (f64((f64(shared_l_1060.v_wid) * f64(pow(Math.max(0.0,(f64(1.0) - f64(shared_k_1063))),0.8)))) * f64(Math.min(1.0,(f64(0.45) + f64((f64(shared_k_1063) * f64(3.0)))))));
return NaN;}
function shared_flash_844(shared_p_1073:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_a_1076:f64=NaN,$arg4:Array<Record1055>=changetype<Array<Record1055>>(0),$arg5:Array<f64>=changetype<Array<f64>>(0),$arg6:f64=NaN):f64{shared_x_1074=$arg1;shared_y_1075=$arg2;shared_L_1077=$arg4;shared_C_1078=$arg5;shared_seed_1079=$arg6;shared_c_1081=cos(shared_a_1076);shared_s_1083=sin(shared_a_1076);
shared_ext_1085=2.0;
{const $items5994=shared_L_1077;for(let $i5995:i32=0;$i5995<$items5994.length;$i5995++){let shared_l_1087:Record1055=$items5994[$i5995];(shared_ext_1085 = Math.max(shared_ext_1085,(f64((f64(shared_l_1087.v_off) + f64(shared_l_1087.v_len))) + f64(2.0))));}}
shared_p_1073.shade((f64(shared_x_1074) - f64(shared_ext_1085)),(f64(shared_y_1075) - f64(shared_ext_1085)),(f64(shared_x_1074) + f64(shared_ext_1085)),(f64(shared_y_1075) + f64(shared_ext_1085)),shared_fn1092);
return shared_ext_1085;
return NaN;}
function shared_fn1092(shared_px_1093:f64=NaN,shared_py_1094:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1096:f64=(f64(shared_px_1093) - f64(shared_x_1074));let shared_dy_1098:f64=(f64(shared_py_1094) - f64(shared_y_1075));let shared_along_1100:f64=(f64((f64(shared_dx_1096) * f64(shared_c_1081))) + f64((f64(shared_dy_1098) * f64(shared_s_1083))));let shared_across_1102:f64=(f64((f64(-(shared_dx_1096)) * f64(shared_s_1083))) + f64((f64(shared_dy_1098) * f64(shared_c_1081))));
let shared_m_1104:f64=-(9.0);let shared_hot_1106:bool=false;let shared_warm_1108:bool=false;
{const $items5996=shared_L_1077;for(let $i5997:i32=0;$i5997<$items5996.length;$i5997++){let shared_l_1110:Record1055=$items5996[$i5997];{let shared_ca_1112:f64=cos(shared_l_1110.v_a);let shared_sa_1114:f64=sin(shared_l_1110.v_a);let shared_lu_1116:f64=(f64((f64(((f64(shared_along_1100) - f64(shared_l_1110.v_off)))) * f64(shared_ca_1112))) + f64((f64(shared_across_1102) * f64(shared_sa_1114))));let shared_lv_1118:f64=(f64((f64(-(((f64(shared_along_1100) - f64(shared_l_1110.v_off))))) * f64(shared_sa_1114))) + f64((f64(shared_across_1102) * f64(shared_ca_1112))));
if(($logical5998=(shared_lu_1116 < f64(-(1.5))),$logical5998?true:(shared_lu_1116 > f64((f64(shared_l_1110.v_len) + f64(1.0))))))continue;
let shared_r_1120:f64=shared_profile_1054(shared_l_1110,Math.max(0.0,shared_lu_1116));let shared_mm_1122:f64=(f64(shared_r_1120) - f64(Math.abs(shared_lv_1118)));
if((shared_mm_1122 > f64(shared_m_1104)))(shared_m_1104 = shared_mm_1122);
if(($logical5999=(shared_lu_1116 < f64((f64(shared_l_1110.v_len) * f64(shared_l_1110.v_core)))),$logical5999?(Math.abs(shared_lv_1118) <= f64((f64(shared_r_1120) * f64(0.5)))):false))(shared_hot_1106 = true);
if((shared_mm_1122 > f64((f64(shared_r_1120) * f64(0.4)))))(shared_warm_1108 = true);}}}
let shared_dm_1124:f64=(f64(1.6) - f64(hypot((f64(shared_along_1100) - f64(0.5)),shared_across_1102)));
if((shared_dm_1124 > f64(shared_m_1104)))(shared_m_1104 = shared_dm_1124);
if((shared_dm_1124 > f64(0.6)))(shared_hot_1106 = true);
(shared_m_1104 += (f64((f64(((f64(rand((f64((f64(Math.floor(shared_px_1093)) * f64(73.0))) + f64((f64(Math.floor(shared_py_1094)) * f64(151.0)))),shared_seed_1079)) - f64(0.5)))) * f64(0.5))) * f64(Math.min(1.0,(f64(shared_ext_1085) / f64(14.0))))));
if((shared_m_1104 < f64(-(0.85))))return NaN;
return ((shared_m_1104 < f64(0.0))?$get6000(shared_C_1078,3.0):(shared_hot_1106?$get6001(shared_C_1078,0.0):(shared_warm_1108?$get6002(shared_C_1078,1.0):$get6003(shared_C_1078,2.0))));
return NaN;}
function shared_casing_846(shared_x_1138:f64=NaN,shared_y_1139:f64=NaN,shared_vx_1140:f64=NaN,shared_vy_1141:f64=NaN,shared_va_1142:f64=NaN,shared_age_1143:f64=NaN,shared_g_1144:f64=NaN,shared_floor_1145:f64=NaN,shared_bounce_1146:f64=0.42,shared_a0_1147:f64=0.0):Record1170{let shared_t0_1149:f64=0.0;let shared_a_1151:f64=shared_a0_1147;let shared_hit_1153:f64=-(1.0);
{let shared_n_1155:f64=0.0;for(;(shared_n_1155 < f64(6.0));shared_n_1155++){let shared_d_1157:f64=(f64(shared_floor_1145) - f64(shared_y_1139));let shared_T_1159:f64=(f64(((f64(-(shared_vy_1141)) + f64(Math.sqrt(Math.max(0.0,(f64((f64(shared_vy_1141) * f64(shared_vy_1141))) + f64((f64((f64(2.0) * f64(shared_g_1144))) * f64(shared_d_1157)))))))))) / f64(shared_g_1144));
if(((f64(shared_age_1143) - f64(shared_t0_1149)) < f64(shared_T_1159))){let shared_u_1161:f64=(f64(shared_age_1143) - f64(shared_t0_1149));
return $object6004((f64(shared_x_1138) + f64((f64(shared_vx_1140) * f64(shared_u_1161)))),(f64((f64(shared_y_1139) + f64((f64(shared_vy_1141) * f64(shared_u_1161))))) + f64((f64((f64((f64(0.5) * f64(shared_g_1144))) * f64(shared_u_1161))) * f64(shared_u_1161)))),(f64(shared_a_1151) + f64((f64(shared_va_1142) * f64(shared_u_1161)))),false,shared_hit_1153);}
(shared_x_1138 += (f64(shared_vx_1140) * f64(shared_T_1159)));
(shared_a_1151 += (f64(shared_va_1142) * f64(shared_T_1159)));
(shared_t0_1149 += shared_T_1159);
(shared_hit_1153 = (f64(shared_age_1143) - f64(shared_t0_1149)));
let shared_vin_1163:f64=(f64(shared_vy_1141) + f64((f64(shared_g_1144) * f64(shared_T_1159))));
(shared_y_1139 = shared_floor_1145);
if(((f64(shared_vin_1163) * f64(shared_bounce_1146)) < f64(45.0))){let shared_u_1165:f64=(f64(shared_age_1143) - f64(shared_t0_1149));let shared_k_1167:f64=7.0;let shared_s_1169:f64=(f64(((f64(1.0) - f64(exp((f64(-(shared_k_1167)) * f64(shared_u_1165))))))) / f64(shared_k_1167));
return $object6005((f64(shared_x_1138) + f64((f64((f64(shared_vx_1140) * f64(0.6))) * f64(shared_s_1169)))),shared_floor_1145,(f64(round((f64(shared_a_1151) / f64(Math.PI)))) * f64(Math.PI)),true,shared_hit_1153);}
(shared_vy_1141 = (f64(-(shared_vin_1163)) * f64(shared_bounce_1146)));
(shared_vx_1140 *= 0.55);
(shared_va_1142 *= 0.6);}}
return $object6006(shared_x_1138,shared_floor_1145,(f64(round((f64(shared_a_1151) / f64(Math.PI)))) * f64(Math.PI)),true,shared_hit_1153);
return changetype<Record1170>(0);}
function shared_drawCasing_848(shared_p_1176:Writer=changetype<Writer>(0),shared_k_1177:Record1170=changetype<Record1170>(0),shared_B_1178:Array<f64>=changetype<Array<f64>>(0),shared_fade_1179:f64=1.0):void{let shared_ca_1181:f64=cos(shared_k_1177.v_a);let shared_sa_1183:f64=sin(shared_k_1177.v_a);let shared_x_1185:f64=shared_k_1177.v_x;let shared_y_1187:f64=(f64(shared_k_1177.v_y) - f64(0.5));
shared_p_1176.dot((f64(shared_x_1185) - f64(shared_ca_1181)),(f64(shared_y_1187) - f64(shared_sa_1183)),$get6007(shared_B_1178,1.0),shared_fade_1179);
shared_p_1176.dot(shared_x_1185,shared_y_1187,$get6008(shared_B_1178,2.0),shared_fade_1179);
shared_p_1176.dot((f64(shared_x_1185) + f64(shared_ca_1181)),(f64(shared_y_1187) + f64(shared_sa_1183)),$get6009(shared_B_1178,3.0),shared_fade_1179);
if(($logical6010=(shared_k_1177.v_hit >= f64(0.0)),$logical6010?(shared_k_1177.v_hit < f64(0.07)):false)){shared_p_1176.px((f64(shared_x_1185) + f64((f64(shared_ca_1181) * f64(0.5)))),(f64(shared_y_1187) - f64(1.0)),WHITE);
shared_p_1176.glow(shared_x_1185,shared_y_1187,5.0,$get6011(shared_B_1178,3.0),(f64(0.55) * f64(((f64(1.0) - f64((f64(shared_k_1177.v_hit) / f64(0.07))))))));}}
function scene_shots_1189(scene_t_1203:f64=NaN,scene_D_1204:f64=NaN,scene_life_1205:f64=NaN,scene_fn_1206:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let scene_s_1208:f64=0.0;for(;(scene_s_1208 < f64(scene_SHOTS_1193));scene_s_1208++){let scene_age_1210:f64=wrap((f64((f64(scene_t_1203) - f64((f64(((f64(scene_s_1208) * f64(scene_D_1204)))) / f64(scene_SHOTS_1193))))) + f64(1e-7)),scene_D_1204);for(;(scene_age_1210 < f64(scene_life_1205));(scene_age_1210 += scene_D_1204))scene_fn_1206(scene_s_1208,scene_age_1210);}}}
function scene_draw_1191($arg0:Writer=changetype<Writer>(0),scene_t_1217:f64=NaN,scene_o_1218:Record1347=changetype<Record1347>(0)):void{scene_p_1216=$arg0;scene_F_1220=fit(scene_o_1218.v_palette,9.0);scene_B_1222=fit(scene_o_1218.v_brass,4.0);let scene_SM_1224:Array<f64>=fit(scene_o_1218.v_smoke,7.0);scene_S_1226=scene_o_1218.v_seed;scene_D_1228=1.0;let scene_H_1230:f64=scene_o_1218.v_height;
scene_MX_1232=0.0;scene_MY_1234=-(scene_H_1230);scene_SP_1236=[$get6012(scene_F_1220,7.0),$get6013(scene_F_1220,6.0),$get6014(scene_F_1220,4.0),$get6015(scene_F_1220,3.0)];scene_top_1238=(f64(-($get6016([56.0,66.0],1.0))) + f64(1.0));
scene_pop_1240=0.0;
scene_shots_1189(scene_t_1217,scene_D_1228,0.2,scene_fn1245);
scene_puffs_1249=[];
scene_shots_1189(scene_t_1217,scene_D_1228,2.2,scene_fn1254);
shared_cloud_836(scene_p_1216,scene_puffs_1249,scene_SM_1224,[$get6017(scene_SM_1224,0.0),mix($get6018(scene_F_1220,1.0),$get6019(scene_SM_1224,1.0),0.5),mix($get6020(scene_F_1220,2.0),$get6021(scene_SM_1224,2.0),0.4),$get6022(scene_F_1220,3.0),$get6023(scene_F_1220,4.0),$get6024(scene_F_1220,5.0),$get6025(scene_F_1220,7.0)],$object6026(1.4,0.7,1.3));
scene_shots_1189(scene_t_1217,scene_D_1228,scene_D_1228,scene_fn1287);
scene_shots_1189(scene_t_1217,scene_D_1228,(f64(2.0) * f64(scene_F1_1195)),scene_fn1298);
scene_shots_1189(scene_t_1217,scene_D_1228,0.3,scene_fn1315);
scene_shots_1189(scene_t_1217,scene_D_1228,0.15,scene_fn1342);}
function scene_fn1245(scene_s_1246:f64=NaN,scene_age_1247:f64=NaN):f64{return ((scene_pop_1240 = Math.max(scene_pop_1240,exp((f64(-(((f64(scene_age_1247) + f64(0.008))))) / f64(0.035))))));
return NaN;}
function scene_fn1254(scene_s_1255:f64=NaN,scene_age_1256:f64=NaN):f64{{let scene_j_1258:f64=0.0;for(;(scene_j_1258 < f64(3.0));scene_j_1258++){let scene_r_1260:Rng=rng(scene_S_1226,scene_s_1255,scene_j_1258,3.0);let scene_life_1262:f64=scene_r_1260.range(1.5,2.2);let scene_dl_1264:f64=(f64(scene_j_1258) * f64(0.03));
if(($logical6027=(scene_age_1256 < f64(scene_dl_1264)),$logical6027?true:((f64(scene_age_1256) - f64(scene_dl_1264)) >= f64(scene_life_1262))))continue;
let scene_a_1266:f64=(f64(scene_age_1256) - f64(scene_dl_1264));let scene_k_1268:f64=(f64(scene_a_1266) / f64(scene_life_1262));let scene_port_1270:bool=(scene_j_1258 == 2.0);
let scene_vx_1272:f64=(scene_port_1270?scene_r_1260.range(-(12.0),6.0):(f64(scene_r_1260.range(45.0,100.0)) * f64(((f64(1.0) - f64((f64(scene_j_1258) * f64(0.4))))))));let scene_vy_1274:f64=(scene_port_1270?-(scene_r_1260.range(14.0,26.0)):-(scene_r_1260.range(4.0,16.0)));
let scene_x_1276:f64=(f64((f64((f64(((scene_port_1270?-(7.0):(f64(scene_MX_1232) + f64(3.0))))) + f64((f64(((f64(scene_vx_1272) * f64(((f64(1.0) - f64(exp((f64(-(3.2)) * f64(scene_a_1266)))))))))) / f64(3.2))))) - f64((f64((f64(scene_r_1260.range(3.0,7.0)) * f64(scene_a_1266))) * f64(scene_a_1266))))) + f64((f64((f64(sin((f64((f64(scene_a_1266) * f64(2.1))) + f64(scene_r_1260.range(0.0,TAU))))) * f64(scene_a_1266))) * f64(2.5))));
let scene_y_1278:f64=(f64((f64(((scene_port_1270?(f64(scene_MY_1234) - f64(2.0)):scene_MY_1234))) + f64((f64(((f64(scene_vy_1274) * f64(((f64(1.0) - f64(exp((f64(-(2.4)) * f64(scene_a_1266)))))))))) / f64(2.4))))) - f64((f64((f64((f64(0.5) * f64(scene_r_1260.range(9.0,16.0)))) * f64(scene_a_1266))) * f64(scene_a_1266))));
let scene_rad_1280:f64=(f64(((scene_port_1270?1.0:1.2))) + f64((f64(scene_r_1260.range(2.0,4.5)) * f64(((f64(1.0) - f64(exp((f64(-(1.4)) * f64(scene_a_1266))))))))));
if(((f64(scene_y_1278) - f64(scene_rad_1280)) < f64((f64(scene_top_1238) + f64(1.0)))))continue;
let scene_edge_1282:f64=Math.min(1.0,(f64(((f64((f64(scene_y_1278) - f64(scene_rad_1280))) - f64(scene_top_1238)))) / f64(12.0)));
scene_puffs_1249.push($object6028(scene_x_1276,scene_y_1278,scene_rad_1280,(f64((f64((f64(Math.min(1.0,(f64(scene_a_1266) * f64(10.0)))) * f64(pow((f64(1.0) - f64(scene_k_1268)),1.6)))) * f64(((scene_port_1270?0.24:0.34))))) * f64(scene_edge_1282)),clamp((f64(0.92) - f64((f64(scene_k_1268) * f64(0.6))))),(f64(scene_pop_1240) * f64(exp((f64(-(hypot((f64(scene_x_1276) - f64(scene_MX_1232)),(f64(scene_y_1278) - f64(scene_MY_1234))))) / f64(9.0)))))));}}
return NaN;}
function scene_fn1287(scene_s_1288:f64=NaN,scene_age_1289:f64=NaN):f64{let scene_r_1291:Rng=rng(scene_S_1226,scene_s_1288,7.0);let scene_k_1293:Record1170=shared_casing_846(-(7.0),(f64(scene_MY_1234) - f64(1.0)),-(scene_r_1291.range(18.0,48.0)),-(scene_r_1291.range(85.0,135.0)),(f64(scene_r_1291.sign()) * f64(scene_r_1291.range(20.0,32.0))),scene_age_1289,850.0,-(0.5),0.42,scene_r_1291.range(0.0,TAU));
shared_drawCasing_848(scene_p_1216,scene_k_1293,scene_B_1222,clamp((f64(((f64(scene_D_1228) - f64(scene_age_1289)))) / f64(0.25))));
return NaN;}
function scene_fn1298(scene_s_1299:f64=NaN,scene_age_1300:f64=NaN):f64{let scene_r_1302:Rng=rng(scene_S_1226,scene_s_1299);let scene_f_1304:f64=((scene_age_1300 < f64(scene_F1_1195))?1.0:2.0);let scene_tilt_1306:f64=scene_r_1302.range(-(0.06),0.06);
let scene_L_1308:Array<Record1055>=shared_flashShape_842(scene_r_1302,scene_f_1304,$object6030(scene_r_1302.range(0.95,1.2),[12.0,21.0],[6.0,11.0],[4.0,7.5],[2.5,5.0]));
let scene_C_1310:Array<f64>=((scene_f_1304 == 1.0)?[WHITE,$get6031(scene_F_1220,7.0),$get6032(scene_F_1220,6.0),$get6033(scene_F_1220,3.0)]:[$get6034(scene_F_1220,7.0),$get6035(scene_F_1220,6.0),$get6036(scene_F_1220,4.0),$get6037(scene_F_1220,2.0)]);
shared_flash_844(scene_p_1216,scene_MX_1232,scene_MY_1234,scene_tilt_1306,scene_L_1308,scene_C_1310,(f64((f64(scene_s_1299) * f64(7.0))) + f64(scene_f_1304)));
return NaN;}
function scene_fn1315(scene_s_1316:f64=NaN,scene_age_1317:f64=NaN):f64{{let scene_j_1319:f64=0.0;for(;(scene_j_1319 < f64(5.0));scene_j_1319++){let scene_r_1321:Rng=rng(scene_S_1226,scene_s_1316,scene_j_1319,11.0);let scene_life_1323:f64=(f64(scene_r_1321.range(0.05,0.16)) * f64((((scene_j_1319 > f64(2.0))?1.8:1.0))));
if((scene_age_1317 >= f64(scene_life_1323)))continue;
let scene_a_1325:f64=scene_r_1321.range(-(0.3),0.3);let scene_sp_1327:f64=(f64(scene_r_1321.range(170.0,380.0)) * f64((((scene_j_1319 > f64(2.0))?0.5:1.0))));const $bind6038:Array<f64>=fly((f64(scene_MX_1232) + f64(2.0)),scene_MY_1234,(f64(cos(scene_a_1325)) * f64(scene_sp_1327)),(f64(sin(scene_a_1325)) * f64(scene_sp_1327)),scene_age_1317,420.0,2.2);let scene_x_1330:f64=$bind6038[0];let scene_y_1332:f64=$bind6038[1];
const $bind6039:Array<f64>=flyV((f64(cos(scene_a_1325)) * f64(scene_sp_1327)),(f64(sin(scene_a_1325)) * f64(scene_sp_1327)),scene_age_1317,420.0,2.2);let scene_vx_1335:f64=$bind6039[0];let scene_vy_1337:f64=$bind6039[1];
if((scene_j_1319 > f64(2.0)))scene_p_1216.px(scene_x_1330,scene_y_1332,(((f64(scene_age_1317) / f64(scene_life_1323)) < f64(0.5))?$get6040(scene_F_1220,6.0):$get6041(scene_F_1220,4.0)));else shared_spark_840(scene_p_1216,scene_x_1330,scene_y_1332,scene_vx_1335,scene_vy_1337,(f64(1.0) - f64((f64(scene_age_1317) / f64(scene_life_1323)))),scene_SP_1236,0.45,0.011);}}
return NaN;}
function scene_fn1342(scene_s_1343:f64=NaN,scene_age_1344:f64=NaN):f64{let scene_k_1346:f64=exp((f64(-(((f64(scene_age_1344) + f64(0.008))))) / f64(0.03)));
scene_p_1216.glow((f64(scene_MX_1232) + f64(4.0)),scene_MY_1234,26.0,$get6042(scene_F_1220,4.0),(f64(0.8) * f64(scene_k_1346)));
scene_p_1216.glow((f64(scene_MX_1232) + f64(2.0)),scene_MY_1234,7.0,WHITE,(f64(0.45) * f64(scene_k_1346)));
scene_p_1216.glow((f64(scene_MX_1232) + f64(2.0)),0.0,12.0,$get6043(scene_F_1220,4.0),(f64(0.16) * f64(scene_k_1346)));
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
let support_PF_615:Record1919=$object6044(1.0,2.0,4.0);
let support_B_617:Record1931=$object6045(0.0,1.0,2.0);
let shared_profile_1054:((a0:Record1055,a1:f64)=>f64)=shared_fn1059;
let scene_SHOTS_1193:f64=12.0;let scene_F1_1195:f64=(f64(1.0) / f64(30.0));
function $array5894(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5895():Record473{const r=new Record473();return r;}
function $get5897(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5898(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5900(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5904(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5905(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5906():Record514{const r=new Record514();return r;}
function $get5908(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5910(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5912(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5915(a0:f64):Record1842{const r=new Record1842();r.v_length=a0;return r;}
function $from5917(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5919(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5923(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5928():Record2762{const r=new Record2762();return r;}
function $array5929(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5938(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5941():Record852{const r=new Record852();return r;}
function $store5947(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store5948(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store5949(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get5953(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5956(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5957(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5958(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5959(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5960(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5961(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5962(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5967(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store5968(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get5969(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5970(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5972(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5976():Record1012{const r=new Record1012();return r;}
function $object5978(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1055{const r=new Record1055();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get5980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5979(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1055{const r=new Record1055();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get5984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5991(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1055{const r=new Record1055();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get6000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6004(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record1170{const r=new Record1170();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object6005(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record1170{const r=new Record1170();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object6006(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record1170{const r=new Record1170();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $get6007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6015(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6016(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6018(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6021(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6023(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6024(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6026(a0:f64,a1:f64,a2:f64):Record852{const r=new Record852();r.v_dens=a0;r.v_max=a1;r.v_lit=a2;return r;}
function $object6028(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3188{const r=new Record3188();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
function $object6030(a0:f64,a1:Array<f64>,a2:Array<f64>,a3:Array<f64>,a4:Array<f64>):Record1012{const r=new Record1012();r.v_size=a0;r.v_spike=a1;r.v_diag=a2;r.v_cross=a3;r.v_back=a4;return r;}
function $get6031(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6032(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6035(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6041(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6043(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6044(a0:f64,a1:f64,a2:f64):Record1919{const r=new Record1919();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6045(a0:f64,a1:f64,a2:f64):Record1931{const r=new Record1931();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6047(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1976|null,a12:f64,a13:f64):Record1976|null{const r=new Record1976();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6049(a:Array<Record1976|null>,i:f64):Record1976|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1976>(0);}
function $array6056(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6058(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6059(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6060(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6063():Record1941{const r=new Record1941();return r;}

export function drawNative(time:f64):void{const o=new Record1347();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_brass=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_smoke=[f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];scene_draw_1191(canvas,time%1,o);}
