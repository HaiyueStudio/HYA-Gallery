// Native port of projectiles/bullet-tracer; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from "./../../complete/runtime";
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1664{v_length:f64=NaN;}
class Record2584{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3126{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record894{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record1170{v_palette:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_length:f64=NaN;v_speed:f64=NaN;v_seed:f64=NaN;}
class Record4488{v_w:f64=NaN;v_p:f64=NaN;v_y:f64=NaN;v_o:f64=NaN;}
class support_Class619{v_list:Array<Record1798|null>=changetype<Array<Record1798|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1763=$object4884()){(this.v_list = []);
(this.v_ground = ($nullish4885=support_opts_625.v_ground,($nullish4885==null?(support_fn628):$nullish4885)));}
add(support_b_635:Record1798|null=changetype<Record1798>(0)):void{let support_life_637:f64=($nullish4867=support_b_635!.v_life,(isNaN($nullish4867)?1.0:$nullish4867));
this.v_list.push($object4868(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1798|null=$get4870(this.v_list,support_i_649);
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
if(($logical4872=($logical4871=(support_b_651!.v_g <= f64(0.0)),$logical4871?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4872?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4873=(support_b_651!.v_bounce > f64(0.0)),$logical4873?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4874=this.v_list;for(let $i4875:i32=0;$i4875<$items4874.length;$i4875++){let support_b_663:Record1798|null=$items4874[$i4875];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4877(((($nullish4878=support_b_663!.v_ramp,($nullish4878==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4878))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4879(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4880(support_R_673,(f64(support_n_675) - f64(1.0))):$get4881(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4882(support_R_673,(f64(support_n_675) - f64(3.0))):$get4883(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1741{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1753{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1798{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1763{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4747:bool=false;
let $logical4756:f64=NaN;
let $logical4757:f64=NaN;
let $logical4776:bool=false;
let $nullish4784:f64=NaN;
let $nullish4785:f64=NaN;
let $logical4786:bool=false;
let $logical4787:bool=false;
let $logical4788:bool=false;
let $logical4789:bool=false;
let $logical4791:bool=false;
let $logical4793:bool=false;
let $logical4794:bool=false;
let $logical4804:bool=false;
let $logical4805:bool=false;
let $logical4806:bool=false;
let $logical4808:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical4809:bool=false;
let $logical4820:bool=false;
let $logical4825:f64=NaN;
let $logical4832:bool=false;
let $logical4857:bool=false;
let $nullish4867:f64=NaN;
let $logical4871:bool=false;
let $logical4872:bool=false;
let $logical4873:bool=false;
let $nullish4876:Array<f64>=changetype<Array<f64>>(0);
let $nullish4878:Array<f64>=changetype<Array<f64>>(0);
let $nullish4885:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_SP_1146:Array<f64>=changetype<Array<f64>>(0);
let scene_HOT_1119:f64=NaN;
let scene_yAt_1112:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_heat_1105:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_puffs_1083:Array<Record3126>=changetype<Array<Record3126>>(0);
let scene_left_1081:f64=NaN;
let scene_ph_1079:f64=NaN;
let scene_V_1075:f64=NaN;
let scene_L_1073:f64=NaN;
let scene_S_1069:f64=NaN;
let scene_F_1065:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1062:f64=NaN;
let scene_p_1061:Writer=changetype<Writer>(0);
let shared_n_953:f64=NaN;
let shared_B_951:Float32Array=changetype<Float32Array>(0);
let shared_F_929:Float32Array=changetype<Float32Array>(0);
let shared_L_927:Float32Array=changetype<Float32Array>(0);
let shared_D_925:Float32Array=changetype<Float32Array>(0);
let shared_H_923:f64=NaN;
let shared_W_921:f64=NaN;
let shared_Y0_913:f64=NaN;
let shared_X0_911:f64=NaN;
let shared_lit_909:f64=NaN;
let shared_clip_907:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_905:f64=NaN;
let shared_dens_903:f64=NaN;
let shared_WR_901:Array<f64>=changetype<Array<f64>>(0);
let shared_R_900:Array<f64>=changetype<Array<f64>>(0);
let shared_p_898:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4747=(numbers_t_415 <= f64(numbers_t0_416)),$logical4747?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4748((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4749()):Array<Array<f64>|null>{const $bind4750:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4750.v_jag)?0.22:$bind4750.v_jag);let shape_depth_485:f64=(isNaN($bind4750.v_depth)?5.0:$bind4750.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4751(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4753:Array<f64>|null=$get4752(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4753![0];let shape_ay_498:f64=$bind4753![1];const $bind4755:Array<f64>|null=$get4754(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4755![0];let shape_by_503:f64=$bind4755![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4759(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4756=shape_L_509,truth($logical4756)?$logical4756:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4757=shape_L_509,truth($logical4757)?$logical4757:1.0)))))) * f64(shape_off_511))))],$get4758(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4760()):Array<Array<Array<f64>|null>>{const $bind4761:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4761.v_count)?3.0:$bind4761.v_count);let shape_len_523:f64=(isNaN($bind4761.v_len)?20.0:$bind4761.v_len);let shape_jag_525:f64=(isNaN($bind4761.v_jag)?0.3:$bind4761.v_jag);let shape_spread_527:f64=(isNaN($bind4761.v_spread)?0.9:$bind4761.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4763:Array<f64>|null=$get4762(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4763![0];let shape_y_538:f64=$bind4763![1];const $bind4765:Array<f64>|null=$get4764(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4765![0];let shape_py_543:f64=$bind4765![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4766(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4771(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4773((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4774(support_R_707,(f64(support_n_709) - f64(2.0))):$get4775(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4776=(support_r_739 <= f64(0.0)),$logical4776?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4777((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4778(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4779(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4780(support_R_750,(f64(support_n_752) - f64(3.0))):$get4781(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2584=$object4782()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4783((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4784=support_opts_786.v_a,(isNaN($nullish4784)?1.0:$nullish4784));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4785=support_opts_786.v_glint,(isNaN($nullish4785)?-(1.0):$nullish4785));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4789=($logical4787=($logical4786=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4786?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4787?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4789?true:(($logical4788=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4788?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4790(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4791=(support_glint_805 >= f64(0.0)),$logical4791?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4792(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4794=($logical4793=(support_u_816 >= f64(0.0)),$logical4793?(support_u_816 <= f64(1.0)):false),$logical4794?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_beat_F_836(shared_t_854:f64=NaN,shared_period_855:f64=NaN,shared_n_856:f64=NaN,shared_seed_857:f64=NaN,shared_life_858:((a0:Rng)=>f64)=changetype<((a0:Rng)=>f64)>(0),shared_fn_859:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)>(0)):void{{let shared_i_861:f64=0.0;for(;(shared_i_861 < f64(shared_n_856));shared_i_861++){let shared_L_863:f64=shared_life_858(rng(shared_seed_857,shared_i_861,911.0));
{let shared_age_865:f64=wrap((f64((f64(shared_t_854) - f64((f64(((f64(shared_i_861) * f64(shared_period_855)))) / f64(shared_n_856))))) + f64(1e-7)),shared_period_855);for(;(shared_age_865 < f64(shared_L_863));(shared_age_865 += shared_period_855))shared_fn_859(shared_age_865,shared_L_863,rng(shared_seed_857,shared_i_861),shared_i_861);}}}}
function shared_wake_838(shared_x_877:f64=NaN,shared_y_878:f64=NaN,shared_vx_879:f64=NaN,shared_vy_880:f64=NaN,shared_age_881:f64=NaN,shared_V_882:f64=NaN,shared_k_883:f64=NaN,shared_g_884:f64=0.0):Array<f64>{let shared_e_886:f64=exp((f64(-(shared_k_883)) * f64(shared_age_881)));let shared_f_888:f64=(f64(((f64(1.0) - f64(shared_e_886)))) / f64(shared_k_883));let shared_vt_890:f64=(f64(shared_g_884) / f64(shared_k_883));
return [(f64((f64(shared_x_877) + f64((f64(shared_vx_879) * f64(shared_f_888))))) - f64((f64(shared_V_882) * f64(shared_age_881)))),(f64((f64(shared_y_878) + f64((f64(shared_vt_890) * f64(shared_age_881))))) + f64((f64(((f64(shared_vy_880) - f64(shared_vt_890)))) * f64(shared_f_888)))),(f64((f64(shared_vx_879) * f64(shared_e_886))) - f64(shared_V_882)),(f64(shared_vt_890) + f64((f64(((f64(shared_vy_880) - f64(shared_vt_890)))) * f64(shared_e_886))))];
return changetype<Array<f64>>(0);}
function shared_cloud_840($arg0:Writer=changetype<Writer>(0),shared_list_899:Array<Record3126>=changetype<Array<Record3126>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record894=$object4795()):void{shared_p_898=$arg0;shared_R_900=$arg2;shared_WR_901=$arg3;const $bind4796:Record894=$arg4;shared_dens_903=(isNaN($bind4796.v_dens)?1.5:$bind4796.v_dens);shared_max_905=(isNaN($bind4796.v_max)?0.86:$bind4796.v_max);shared_clip_907=$bind4796.v_clip;shared_lit_909=(isNaN($bind4796.v_lit)?1.0:$bind4796.v_lit);if(!(truth(shared_list_899.length)))return;
shared_X0_911=Infinity;shared_Y0_913=Infinity;let shared_X1_915:f64=-(Infinity);let shared_Y1_917:f64=-(Infinity);
{const $items4797=shared_list_899;for(let $i4798:i32=0;$i4798<$items4797.length;$i4798++){let shared_q_919:Record3126=$items4797[$i4798];{(shared_X0_911 = Math.min(shared_X0_911,Math.floor((f64(shared_q_919.v_x) - f64(shared_q_919.v_r)))));
(shared_X1_915 = Math.max(shared_X1_915,Math.ceil((f64(shared_q_919.v_x) + f64(shared_q_919.v_r)))));
(shared_Y0_913 = Math.min(shared_Y0_913,Math.floor((f64(shared_q_919.v_y) - f64(shared_q_919.v_r)))));
(shared_Y1_917 = Math.max(shared_Y1_917,Math.ceil((f64(shared_q_919.v_y) + f64(shared_q_919.v_r)))));}}}
shared_W_921=(f64((f64(shared_X1_915) - f64(shared_X0_911))) + f64(3.0));shared_H_923=(f64((f64(shared_Y1_917) - f64(shared_Y0_913))) + f64(3.0));shared_D_925=new Float32Array(i32((f64(shared_W_921) * f64(shared_H_923))));shared_L_927=new Float32Array(i32((f64(shared_W_921) * f64(shared_H_923))));shared_F_929=new Float32Array(i32((f64(shared_W_921) * f64(shared_H_923))));
(shared_X0_911-- , shared_Y0_913--);
{const $items4799=shared_list_899;for(let $i4800:i32=0;$i4800<$items4799.length;$i4800++){let shared_q_931:Record3126=$items4799[$i4800];{let shared_r_933:f64=shared_q_931.v_r;let shared_r2_935:f64=(f64(shared_r_933) * f64(shared_r_933));
{let shared_y_937:f64=Math.floor((f64(shared_q_931.v_y) - f64(shared_r_933)));for(;(shared_y_937 <= f64(Math.ceil((f64(shared_q_931.v_y) + f64(shared_r_933)))));shared_y_937++){let shared_dy_939:f64=(f64((f64(shared_y_937) + f64(0.5))) - f64(shared_q_931.v_y));
{let shared_x_941:f64=Math.floor((f64(shared_q_931.v_x) - f64(shared_r_933)));for(;(shared_x_941 <= f64(Math.ceil((f64(shared_q_931.v_x) + f64(shared_r_933)))));shared_x_941++){let shared_dx_943:f64=(f64((f64(shared_x_941) + f64(0.5))) - f64(shared_q_931.v_x));let shared_d2_945:f64=(f64(((f64((f64(shared_dx_943) * f64(shared_dx_943))) + f64((f64(shared_dy_939) * f64(shared_dy_939)))))) / f64(shared_r2_935));
if((shared_d2_945 >= f64(1.0)))continue;
let shared_k_947:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_945)))) * f64(shared_q_931.v_a));let shared_i_949:f64=(f64((f64(((f64(shared_y_937) - f64(shared_Y0_913)))) * f64(shared_W_921))) + f64(((f64(shared_x_941) - f64(shared_X0_911)))));
$store4801(shared_D_925,shared_i_949,shared_k_947);
$store4802(shared_L_927,shared_i_949,(f64(shared_k_947) * f64(shared_q_931.v_b)));
$store4803(shared_F_929,shared_i_949,(f64((f64(shared_k_947) * f64(shared_q_931.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_943) / f64(shared_r_933)))))))))))));}}}}}}}
shared_B_951=shared_blur_842(shared_blur_842(shared_D_925,shared_W_921,shared_H_923,1.0,2.0),shared_W_921,shared_H_923,shared_W_921,2.0);shared_n_953=shared_R_900.length;
shared_p_898.each((f64(shared_X0_911) + f64(1.0)),(f64(shared_Y0_913) + f64(1.0)),(f64(shared_X1_915) + f64(1.0)),(f64(shared_Y1_917) + f64(1.0)),shared_fn960);}
function shared_fn960(shared_lx_961:f64=NaN,shared_ly_962:f64=NaN,shared_sx_963:f64=NaN,shared_sy_964:f64=NaN):void{let shared_cx_966:f64=(f64(Math.floor(shared_lx_961)) - f64(shared_X0_911));let shared_cy_968:f64=(f64(Math.floor(shared_ly_962)) - f64(shared_Y0_913));
if(($logical4806=($logical4805=($logical4804=(shared_cx_966 < f64(1.0)),$logical4804?true:(shared_cy_968 < f64(1.0))),$logical4805?true:(shared_cx_966 >= f64((f64(shared_W_921) - f64(1.0))))),$logical4806?true:(shared_cy_968 >= f64((f64(shared_H_923) - f64(1.0))))))return;
let shared_i_970:f64=(f64((f64(shared_cy_968) * f64(shared_W_921))) + f64(shared_cx_966));let shared_d_972:f64=$get4807(shared_D_925,shared_i_970);
if(($logical4809=(shared_d_972 < f64(0.05)),$logical4809?true:(($logical4808=shared_clip_907,(changetype<usize>($logical4808)!=0)?!(truth(shared_clip_907(shared_lx_961,shared_ly_962))):false))))return;
let shared_a_974:f64=Math.min(shared_max_905,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_972)) * f64(shared_dens_903))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_974 < f64(0.15)))return;
let shared_gy_976:f64=(f64($get4810(shared_B_951,(f64(shared_i_970) + f64(shared_W_921)))) - f64($get4811(shared_B_951,(f64(shared_i_970) - f64(shared_W_921)))));let shared_gx_978:f64=(f64($get4812(shared_B_951,(f64(shared_i_970) + f64(1.0)))) - f64($get4813(shared_B_951,(f64(shared_i_970) - f64(1.0)))));let shared_up_980:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_976) * f64(0.9))) + f64((f64(shared_gx_978) * f64(0.35)))))) / f64(((f64((f64($get4814(shared_B_951,shared_i_970)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_909)))));
let shared_w_982:f64=(f64($get4815(shared_F_929,shared_i_970)) / f64(shared_d_972));let shared_j_984:f64=clamp(round((f64((f64((f64((f64(((f64($get4816(shared_L_927,shared_i_970)) / f64(shared_d_972)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_980)))))))) * f64(((f64(shared_n_953) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_982) * f64(1.5))))),0.0,(f64(shared_n_953) - f64(1.0)));
shared_p_898.blendPx(shared_sx_963,shared_sy_964,((shared_w_982 > f64(0.03))?mix($get4817(shared_R_900,shared_j_984),$get4818(shared_WR_901,shared_j_984),Math.min(0.9,(f64(Math.ceil((f64(shared_w_982) * f64(10.0)))) / f64(10.0)))):$get4819(shared_R_900,shared_j_984)),shared_a_974);}
function shared_blur_842(shared_src_993:Float32Array=changetype<Float32Array>(0),shared_w_994:f64=NaN,shared_h_995:f64=NaN,shared_step_996:f64=NaN,shared_r_997:f64=NaN):Float32Array{let shared_out_999:Float32Array=new Float32Array(i32(shared_src_993.length));let shared_n_1001:f64=((shared_step_996 == 1.0)?shared_w_994:shared_h_995);let shared_lines_1003:f64=((shared_step_996 == 1.0)?shared_h_995:shared_w_994);let shared_k_1005:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_997))) + f64(1.0)))));
{let shared_l_1007:f64=0.0;for(;(shared_l_1007 < f64(shared_lines_1003));shared_l_1007++){let shared_base_1009:f64=((shared_step_996 == 1.0)?(f64(shared_l_1007) * f64(shared_w_994)):shared_l_1007);
let shared_acc_1011:f64=0.0;
{let shared_j_1013:f64=-(shared_r_997);for(;(shared_j_1013 <= f64(shared_r_997));shared_j_1013++)(shared_acc_1011 += (($logical4820=(shared_j_1013 >= f64(0.0)),$logical4820?(shared_j_1013 < f64(shared_n_1001)):false)?$get4821(shared_src_993,(f64(shared_base_1009) + f64((f64(shared_j_1013) * f64(shared_step_996))))):0.0));}
{let shared_j_1015:f64=0.0;for(;(shared_j_1015 < f64(shared_n_1001));shared_j_1015++){$store4822(shared_out_999,(f64(shared_base_1009) + f64((f64(shared_j_1015) * f64(shared_step_996)))),(f64(shared_acc_1011) * f64(shared_k_1005)));
let shared_a_1017:f64=(f64(shared_j_1015) - f64(shared_r_997));let shared_b_1019:f64=(f64((f64(shared_j_1015) + f64(shared_r_997))) + f64(1.0));
if((shared_a_1017 >= f64(0.0)))(shared_acc_1011 -= $get4823(shared_src_993,(f64(shared_base_1009) + f64((f64(shared_a_1017) * f64(shared_step_996))))));
if((shared_b_1019 < f64(shared_n_1001)))(shared_acc_1011 += $get4824(shared_src_993,(f64(shared_base_1009) + f64((f64(shared_b_1019) * f64(shared_step_996))))));}}}}
return shared_out_999;
return changetype<Float32Array>(0);}
function shared_spark_844(shared_p_1032:Writer=changetype<Writer>(0),shared_x_1033:f64=NaN,shared_y_1034:f64=NaN,shared_vx_1035:f64=NaN,shared_vy_1036:f64=NaN,shared_k_1037:f64=NaN,shared_S_1038:Array<f64>=changetype<Array<f64>>(0),shared_glow_1039:f64=0.45,shared_stretch_1040:f64=0.022,shared_max_1041:f64=9.0):void{let shared_sp_1043:f64=($logical4825=hypot(shared_vx_1035,shared_vy_1036),truth($logical4825)?$logical4825:1.0);let shared_ux_1045:f64=(f64(shared_vx_1035) / f64(shared_sp_1043));let shared_uy_1047:f64=(f64(shared_vy_1036) / f64(shared_sp_1043));let shared_len_1049:f64=Math.min(shared_max_1041,(f64(1.0) + f64((f64(shared_sp_1043) * f64(shared_stretch_1040)))));
let shared_head_1051:f64=((shared_k_1037 > f64(0.6))?$get4826(shared_S_1038,0.0):((shared_k_1037 > f64(0.3))?$get4827(shared_S_1038,1.0):$get4828(shared_S_1038,2.0)));
shared_p_1032.line((f64(shared_x_1033) - f64((f64(shared_ux_1045) * f64(shared_len_1049)))),(f64(shared_y_1034) - f64((f64(shared_uy_1047) * f64(shared_len_1049)))),(f64(shared_x_1033) - f64((f64((f64(shared_ux_1045) * f64(shared_len_1049))) * f64(0.4)))),(f64(shared_y_1034) - f64((f64((f64(shared_uy_1047) * f64(shared_len_1049))) * f64(0.4)))),((shared_k_1037 > f64(0.5))?shared_head_1051:$get4829(shared_S_1038,3.0)));
shared_p_1032.line((f64(shared_x_1033) - f64((f64((f64(shared_ux_1045) * f64(shared_len_1049))) * f64(0.45)))),(f64(shared_y_1034) - f64((f64((f64(shared_uy_1047) * f64(shared_len_1049))) * f64(0.45)))),shared_x_1033,shared_y_1034,shared_head_1051);
shared_p_1032.glow(shared_x_1033,shared_y_1034,3.0,shared_head_1051,(f64(shared_glow_1039) * f64(shared_k_1037)));}
function scene_draw_1053($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_1063:Record1170=changetype<Record1170>(0)):void{scene_p_1061=$arg0;scene_t_1062=$arg1;scene_F_1065=fit(scene_o_1063.v_palette,9.0);let scene_SM_1067:Array<f64>=fit(scene_o_1063.v_smoke,5.0);scene_S_1069=scene_o_1063.v_seed;let scene_D_1071:f64=0.6;scene_L_1073=scene_o_1063.v_length;scene_V_1075=scene_o_1063.v_speed;
let scene_fr_1077:f64=Math.floor((f64((f64(scene_t_1062) * f64(30.0))) + f64(0.000001)));scene_ph_1079=(f64(((f64(TAU) * f64(scene_t_1062)))) / f64(scene_D_1071));scene_left_1081=(f64(-($get4830([184.0,18.0],0.0))) + f64(2.0));
scene_puffs_1083=[];
shared_beat_F_836(scene_t_1062,scene_D_1071,18.0,(f64(scene_S_1069) + f64(7.0)),scene_fn1087,scene_fn1094);
shared_cloud_840(scene_p_1061,scene_puffs_1083,scene_SM_1067,scene_SM_1067,$object4831(1.2,0.6));
scene_heat_1105=scene_fn1109;
scene_yAt_1112=scene_fn1116;scene_HOT_1119=(f64(scene_L_1073) * f64(0.32));
scene_p_1061.shade((f64(-(scene_HOT_1119)) - f64(1.0)),-(4.0),1.0,5.0,scene_fn1124);
{let scene_d_1138:f64=scene_HOT_1119;for(;(scene_d_1138 <= f64(scene_L_1073));(scene_d_1138 += 0.5)){let scene_u_1140:f64=(f64(scene_d_1138) / f64(scene_L_1073));let scene_h_1142:f64=scene_heat_1105(scene_d_1138);
if(($logical4832=(scene_u_1140 > f64(0.55)),$logical4832?(rand(Math.floor((f64(scene_d_1138) / f64(3.0))),scene_fr_1077,scene_S_1069) < f64((f64(((f64(scene_u_1140) - f64(0.55)))) * f64(1.6)))):false))continue;
let scene_c_1144:f64=((scene_h_1142 > f64(0.55))?$get4833(scene_F_1065,6.0):((scene_h_1142 > f64(0.42))?$get4834(scene_F_1065,5.0):((scene_h_1142 > f64(0.3))?$get4835(scene_F_1065,4.0):((scene_h_1142 > f64(0.18))?$get4836(scene_F_1065,3.0):((scene_h_1142 > f64(0.08))?$get4837(scene_F_1065,2.0):$get4838(scene_F_1065,1.0))))));
scene_p_1061.dot(-(scene_d_1138),scene_yAt_1112(scene_d_1138),scene_c_1144,((scene_u_1140 < f64(0.85))?1.0:(f64(((f64(1.0) - f64(scene_u_1140)))) / f64(0.15))));}}
scene_p_1061.glowLine(-(2.0),1.0,(f64(-(scene_L_1073)) * f64(0.45)),1.0,6.0,$get4839(scene_F_1065,4.0),0.35);
scene_p_1061.glowLine(-(2.0),1.0,(f64(-(scene_L_1073)) * f64(0.2)),1.0,3.0,$get4840(scene_F_1065,7.0),0.3);
scene_SP_1146=[$get4841(scene_F_1065,7.0),$get4842(scene_F_1065,6.0),$get4843(scene_F_1065,4.0),$get4844(scene_F_1065,3.0)];
shared_beat_F_836(scene_t_1062,scene_D_1071,16.0,(f64(scene_S_1069) + f64(2.0)),scene_fn1150,scene_fn1157);
$sprite4849(scene_p_1061,scene_SLUG_1055,$object4850(WHITE,$get4851(scene_F_1065,7.0),$get4852(scene_F_1065,6.0),$get4853(scene_F_1065,5.0)),-(1.0),-(1.0));
scene_p_1061.glow(2.0,1.0,24.0,$get4854(scene_F_1065,4.0),0.5);
scene_p_1061.glow(3.0,1.0,8.0,WHITE,0.55);}
function scene_fn1087(scene_r_1088:Rng=changetype<Rng>(0)):f64{return scene_r_1088.range(0.5,0.7);
return NaN;}
function scene_fn1094(scene_age_1095:f64=NaN,scene_life_1096:f64=NaN,scene_r_1097:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1099:f64=(f64(scene_age_1095) / f64(scene_life_1096));let scene_x_1101:f64=(f64((f64(-(scene_L_1073)) * f64(scene_r_1097.range(0.45,0.8)))) - f64((f64(scene_age_1095) * f64(90.0))));let scene_y_1103:f64=(f64((f64(0.5) + f64((f64((f64(sin((f64((f64(scene_age_1095) * f64(6.0))) + f64(scene_r_1097.range(0.0,TAU))))) * f64(scene_age_1095))) * f64(3.0))))) - f64((f64((f64(scene_age_1095) * f64(scene_age_1095))) * f64(8.0))));
if((scene_x_1101 < f64((f64(scene_left_1081) + f64(6.0)))))return;
scene_puffs_1083.push($object4855(scene_x_1101,scene_y_1103,(f64(1.2) + f64((f64(scene_age_1095) * f64(4.0)))),(f64((f64((f64(0.55) * f64(((f64(1.0) - f64(scene_k_1099)))))) * f64(Math.min(1.0,(f64(scene_age_1095) * f64(8.0)))))) * f64(smooth(scene_left_1081,(f64(scene_left_1081) + f64(30.0)),scene_x_1101))),(f64(0.95) - f64((f64(scene_k_1099) * f64(0.4)))),0.0));}
function scene_fn1109(scene_d_1110:f64=NaN):f64{return (f64((f64((f64(1.0) - f64(pow((f64(scene_d_1110) / f64(scene_L_1073)),0.8)))) + f64((f64(noise((f64((f64(scene_d_1110) * f64(0.12))) - f64((f64(scene_t_1062) * f64(40.0)))),scene_S_1069)) * f64(0.12))))) + f64((f64(0.08) * f64(sin((f64((f64(scene_d_1110) * f64(0.35))) - f64((f64(scene_ph_1079) * f64(9.0)))))))));
return NaN;}
function scene_fn1116(scene_d_1117:f64=NaN):f64{return (f64(0.5) + f64((f64((f64(sin((f64((f64(scene_d_1117) * f64(0.09))) + f64((f64(scene_ph_1079) * f64(2.0)))))) * f64(((f64(scene_d_1117) / f64(scene_L_1073)))))) * f64(0.8))));
return NaN;}
function scene_fn1124(scene_x_1125:f64=NaN,scene_y_1126:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1128:f64=-(scene_x_1125);let scene_u_1130:f64=(f64(scene_d_1128) / f64(scene_HOT_1119));
if(($logical4857=(scene_u_1130 < f64(0.0)),$logical4857?true:(scene_u_1130 > f64(1.0))))return NaN;
let scene_w_1132:f64=(f64(0.7) + f64((f64((f64(2.3) * f64(pow((f64(1.0) - f64(scene_u_1130)),1.4)))) * f64(((f64(0.9) + f64((f64(0.1) * f64(sin((f64((f64(scene_d_1128) * f64(0.8))) - f64((f64(scene_ph_1079) * f64(12.0))))))))))))));let scene_v_1134:f64=(f64(Math.abs((f64(scene_y_1126) - f64(scene_yAt_1112(scene_d_1128))))) / f64(scene_w_1132));
if((scene_v_1134 > f64(1.0)))return NaN;
let scene_h_1136:f64=scene_heat_1105(scene_d_1128);
return ((scene_v_1134 < f64(0.38))?(((scene_h_1136 > f64(0.8))?WHITE:$get4858(scene_F_1065,7.0))):((scene_v_1134 < f64(0.7))?(((scene_h_1136 > f64(0.75))?$get4859(scene_F_1065,7.0):((scene_h_1136 > f64(0.6))?$get4860(scene_F_1065,6.0):$get4861(scene_F_1065,5.0)))):((scene_u_1130 < f64(0.5))?$get4862(scene_F_1065,5.0):$get4863(scene_F_1065,4.0))));
return NaN;}
function scene_fn1150(scene_r_1151:Rng=changetype<Rng>(0)):f64{return scene_r_1151.range(0.1,0.28);
return NaN;}
function scene_fn1157(scene_age_1158:f64=NaN,scene_life_1159:f64=NaN,scene_r_1160:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{const $bind4864:Array<f64>=shared_wake_838(-(scene_r_1160.range(4.0,(f64(scene_L_1073) * f64(0.5)))),(f64(0.5) + f64(scene_r_1160.range(-(0.5),1.0))),-(scene_r_1160.range(10.0,80.0)),scene_r_1160.range(-(60.0),50.0),scene_age_1158,(f64(scene_V_1075) * f64(0.35)),3.0,260.0);let scene_x_1163:f64=$bind4864[0];let scene_y_1165:f64=$bind4864[1];let scene_vx_1167:f64=$bind4864[2];let scene_vy_1169:f64=$bind4864[3];
if((scene_x_1163 > f64((f64(scene_left_1081) + f64(8.0)))))shared_spark_844(scene_p_1061,scene_x_1163,scene_y_1165,scene_vx_1167,scene_vy_1169,(f64(1.0) - f64((f64(scene_age_1158) / f64(scene_life_1159)))),scene_SP_1146,0.45,0.012,6.0);}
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
let support_PF_615:Record1741=$object4865(1.0,2.0,4.0);
let support_B_617:Record1753=$object4866(0.0,1.0,2.0);
let scene_SLUG_1055:Array<string>=["..oyyp..",".ypwwwwp","ywwwwwww",".ypwwwwp","..oyyp.."];
function $array4748(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4749():Record473{const r=new Record473();return r;}
function $get4751(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4752(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4754(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4758(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4759(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4760():Record514{const r=new Record514();return r;}
function $get4762(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4764(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4766(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4769(a0:f64):Record1664{const r=new Record1664();r.v_length=a0;return r;}
function $from4771(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4773(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4777(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4780(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4782():Record2584{const r=new Record2584();return r;}
function $array4783(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4792(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4795():Record894{const r=new Record894();return r;}
function $store4801(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store4802(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store4803(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get4807(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4810(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4811(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4812(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4813(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4814(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4815(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4816(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4821(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store4822(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get4823(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4824(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4829(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4831(a0:f64,a1:f64):Record894{const r=new Record894();r.v_dens=a0;r.v_max=a1;return r;}
function $get4833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4836(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4845(a0:f64,a1:f64,a2:f64,a3:f64):Record4488{const r=new Record4488();r.v_w=a0;r.v_p=a1;r.v_y=a2;r.v_o=a3;return r;}
function $sprite4849(p:Writer,rows:Array<string>,pal:Record4488,x:f64,y:f64):void{p.sprite(rows!,[119.0,pal.v_w,112.0,pal.v_p,121.0,pal.v_y,111.0,pal.v_o],x,y,NaN,1.0,1.0,false,false);}
function $get4851(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4852(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4850(a0:f64,a1:f64,a2:f64,a3:f64):Record4488{const r=new Record4488();r.v_w=a0;r.v_p=a1;r.v_y=a2;r.v_o=a3;return r;}
function $get4854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4855(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3126{const r=new Record3126();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
function $get4858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4860(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4865(a0:f64,a1:f64,a2:f64):Record1741{const r=new Record1741();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4866(a0:f64,a1:f64,a2:f64):Record1753{const r=new Record1753();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4868(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1798|null,a12:f64,a13:f64):Record1798|null{const r=new Record1798();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4870(a:Array<Record1798|null>,i:f64):Record1798|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1798>(0);}
function $array4877(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4880(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4882(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4883(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4884():Record1763{const r=new Record1763();return r;}

export function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{const o=new Record1170();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_smoke=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_length=PARAM[6];o.v_speed=PARAM[7];o.v_seed=PARAM[1];if(layer==0)scene_draw_1053(canvas,time%0.6,o);}
