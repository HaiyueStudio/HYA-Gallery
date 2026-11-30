// Native port of scifi/hologram; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1606{v_length:f64=NaN;}
class Record2526{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1114{v_palette:Array<f64>=changetype<Array<f64>>(0);v_metal:Array<f64>=changetype<Array<f64>>(0);v_split:f64=NaN;v_seed:f64=NaN;}
class Record4159{v0:Array<f64>|null=changetype<Array<f64>>(0);v1:Array<f64>|null=changetype<Array<f64>>(0);v2:f64=NaN;}
class support_Class619{v_list:Array<Record1740|null>=changetype<Array<Record1740|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1705=$object4967()){(this.v_list = []);
(this.v_ground = ($nullish4968=support_opts_625.v_ground,($nullish4968==null?(support_fn628):$nullish4968)));}
add(support_b_635:Record1740|null=changetype<Record1740>(0)):void{let support_life_637:f64=($nullish4950=support_b_635!.v_life,(isNaN($nullish4950)?1.0:$nullish4950));
this.v_list.push($object4951(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1740|null=$get4953(this.v_list,support_i_649);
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
if(($logical4955=($logical4954=(support_b_651!.v_g <= f64(0.0)),$logical4954?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4955?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4956=(support_b_651!.v_bounce > f64(0.0)),$logical4956?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4957=this.v_list;for(let $i4958:i32=0;$i4958<$items4957.length;$i4958++){let support_b_663:Record1740|null=$items4957[$i4958];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4960(((($nullish4961=support_b_663!.v_ramp,($nullish4961==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4961))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4962(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4963(support_R_673,(f64(support_n_675) - f64(1.0))):$get4964(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4965(support_R_673,(f64(support_n_675) - f64(3.0))):$get4966(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1683{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1695{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2953{v_length:f64=NaN;}
class Record1740{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1705{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4799:bool=false;
let $logical4808:f64=NaN;
let $logical4809:f64=NaN;
let $logical4828:bool=false;
let $nullish4836:f64=NaN;
let $nullish4837:f64=NaN;
let $logical4838:bool=false;
let $logical4839:bool=false;
let $logical4840:bool=false;
let $logical4841:bool=false;
let $logical4843:bool=false;
let $logical4845:bool=false;
let $logical4846:bool=false;
let $logical4848:bool=false;
let $logical4905:bool=false;
let $logical4909:bool=false;
let $logical4910:f64=NaN;
let $logical4911:bool=false;
let $logical4912:bool=false;
let $logical4913:bool=false;
let $logical4917:bool=false;
let $logical4931:f64=NaN;
let $logical4932:bool=false;
let $logical4933:bool=false;
let $nullish4950:f64=NaN;
let $logical4954:bool=false;
let $logical4955:bool=false;
let $logical4956:bool=false;
let $nullish4959:Array<f64>=changetype<Array<f64>>(0);
let $nullish4961:Array<f64>=changetype<Array<f64>>(0);
let $nullish4968:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_shade_1046:f64=NaN;
let scene_scanY_1028:f64=NaN;
let scene_P3_1008:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_tilt_1006:f64=NaN;
let scene_spin_1004:f64=NaN;
let scene_top_962:f64=NaN;
let scene_put_923:((a0:f64,a1:f64,a2:f64,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>void)>(0);
let scene_tearAt_909:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_tears_905:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_cy_903:f64=NaN;
let scene_cx_901:f64=NaN;
let scene_flick_899:f64=NaN;
let scene_SPLIT_877:f64=NaN;
let scene_H_875:Array<f64>=changetype<Array<f64>>(0);
let scene_C_873:Array<f64>=changetype<Array<f64>>(0);
let scene_t_870:f64=NaN;
let scene_p_869:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4799=(numbers_t_415 <= f64(numbers_t0_416)),$logical4799?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4800((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4801()):Array<Array<f64>|null>{const $bind4802:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4802.v_jag)?0.22:$bind4802.v_jag);let shape_depth_485:f64=(isNaN($bind4802.v_depth)?5.0:$bind4802.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4803(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4805:Array<f64>|null=$get4804(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4805![0];let shape_ay_498:f64=$bind4805![1];const $bind4807:Array<f64>|null=$get4806(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4807![0];let shape_by_503:f64=$bind4807![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4811(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4808=shape_L_509,truth($logical4808)?$logical4808:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4809=shape_L_509,truth($logical4809)?$logical4809:1.0)))))) * f64(shape_off_511))))],$get4810(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4812()):Array<Array<Array<f64>|null>>{const $bind4813:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4813.v_count)?3.0:$bind4813.v_count);let shape_len_523:f64=(isNaN($bind4813.v_len)?20.0:$bind4813.v_len);let shape_jag_525:f64=(isNaN($bind4813.v_jag)?0.3:$bind4813.v_jag);let shape_spread_527:f64=(isNaN($bind4813.v_spread)?0.9:$bind4813.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4815:Array<f64>|null=$get4814(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4815![0];let shape_y_538:f64=$bind4815![1];const $bind4817:Array<f64>|null=$get4816(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4817![0];let shape_py_543:f64=$bind4817![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4818(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4823(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4825((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4826(support_R_707,(f64(support_n_709) - f64(2.0))):$get4827(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4828=(support_r_739 <= f64(0.0)),$logical4828?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4829((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4830(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4831(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4832(support_R_750,(f64(support_n_752) - f64(3.0))):$get4833(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2526=$object4834()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4835((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4836=support_opts_786.v_a,(isNaN($nullish4836)?1.0:$nullish4836));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4837=support_opts_786.v_glint,(isNaN($nullish4837)?-(1.0):$nullish4837));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4841=($logical4839=($logical4838=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4838?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4839?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4841?true:(($logical4840=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4840?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4842(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4843=(support_glint_805 >= f64(0.0)),$logical4843?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4844(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4846=($logical4845=(support_u_816 >= f64(0.0)),$logical4845?(support_u_816 <= f64(1.0)):false),$logical4846?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_fn851(scene___852:f64=NaN,scene_i_853:f64=NaN):Array<f64>{return [(f64(cos((f64(((f64(scene_i_853) / f64(6.0)))) * f64(TAU)))) * f64(0.9)),0.12,(f64(sin((f64(((f64(scene_i_853) / f64(6.0)))) * f64(TAU)))) * f64(0.9))];
return changetype<Array<f64>>(0);}
function scene_draw_836($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_871:Record1114=changetype<Record1114>(0)):void{scene_p_869=$arg0;scene_t_870=$arg1;scene_C_873=fit(scene_o_871.v_palette,8.0);scene_H_875=fit(scene_o_871.v_metal,6.0);scene_SPLIT_877=hex(scene_o_871.v_split);let scene_S_879:f64=scene_o_871.v_seed;let scene_ph_881:f64=(f64(scene_t_870) / f64(scene_D_838));let scene_frame_883:f64=Math.floor((f64(scene_t_870) * f64(30.0)));
let scene_gl_885:f64=$reduce4847(scene_GLITCHES_863,scene_fn890,0.0);
scene_flick_899=(($logical4848=(scene_gl_885 > f64(0.0)),$logical4848?(rand(scene_S_879,scene_frame_883) < f64(0.5)):false)?1.0:0.0);
scene_cx_901=(truth(scene_gl_885)?(f64((((rand(scene_S_879,scene_frame_883,2.0) < f64(0.5))?-(2.0):2.0))) * f64(scene_gl_885)):0.0);scene_cy_903=(f64(scene_OY_840) + f64((f64(1.5) * f64(sin((f64((f64(TAU) * f64(scene_ph_881))) * f64(2.0)))))));
scene_tears_905=[];
if(truth(scene_gl_885)){let scene_i_907:f64=0.0;for(;(scene_i_907 < f64(2.0));scene_i_907++)scene_tears_905.push([Math.floor((f64((f64(scene_cy_903) - f64(scene_RAD_842))) + f64((f64((f64(rand(scene_S_879,scene_frame_883,scene_i_907)) * f64(scene_RAD_842))) * f64(2.0))))),(f64(2.0) + f64(Math.floor((f64(rand(scene_S_879,scene_frame_883,scene_i_907,1.0)) * f64(4.0))))),round((f64((f64(((f64(rand(scene_S_879,scene_frame_883,scene_i_907,2.0)) - f64(0.5)))) * f64(10.0))) * f64(scene_gl_885)))]);}
scene_tearAt_909=scene_fn913;
scene_put_923=scene_fn930;
scene_p_869.shade(-(16.0),-(8.0),16.0,2.0,scene_fn944);
scene_p_869.ellipseColor(0.0,(f64(scene_LENS_844) + f64(0.5)),5.5,1.6,scene_fn955);
{let scene_i_958:f64=0.0;for(;(scene_i_958 < f64(4.0));scene_i_958++){let scene_k_960:f64=(f64(0.5) + f64((f64(0.5) * f64(cos((f64(TAU) * f64(((f64((f64(2.0) * f64(scene_ph_881))) - f64((f64(scene_i_958) / f64(4.0))))))))))));
scene_p_869.px((f64(-(9.0)) + f64((f64(scene_i_958) * f64(6.0)))),-(2.0),((scene_k_960 > f64(0.7))?$get4850(scene_C_873,6.0):$get4851(scene_C_873,3.0)));}}
scene_top_962=(f64(scene_cy_903) + f64((f64(scene_RAD_842) * f64(1.3))));
{let scene_y_964:f64=Math.ceil(scene_top_962);for(;(scene_y_964 < f64(scene_LENS_844));scene_y_964++){let scene_v_966:f64=(f64(((f64(scene_y_964) - f64(scene_LENS_844)))) / f64(((f64(scene_top_962) - f64(scene_LENS_844)))));let scene_w_968:f64=lerp(4.0,(f64(scene_RAD_842) + f64(4.0)),scene_v_966);let scene_lineOn_970:bool=(((f64(((f64(((f64(((f64(scene_y_964) + f64((f64(scene_t_870) * f64(24.0)))))) % f64(5.0)))) + f64(5.0)))) % f64(5.0))) < f64(1.0));
{let scene_x_972:f64=Math.floor(-(scene_w_968));for(;(scene_x_972 <= f64(Math.ceil(scene_w_968)));scene_x_972++){let scene_q_974:f64=(f64(Math.abs((f64(scene_x_972) + f64(0.5)))) / f64(scene_w_968));
if((scene_q_974 > f64(1.0)))continue;
if((scene_q_974 > f64((f64(1.0) - f64((f64(1.0) / f64(scene_w_968)))))))scene_put_923(scene_x_972,scene_y_964,((scene_v_966 < f64(0.5))?$get4852(scene_C_873,5.0):$get4853(scene_C_873,4.0)),1.0);else scene_p_869.blend((f64(scene_x_972) + f64(0.5)),(f64(scene_y_964) + f64(0.5)),(scene_lineOn_970?$get4854(scene_C_873,5.0):$get4855(scene_C_873,4.0)),(f64((f64(((f64(0.05) + f64((f64(0.12) * f64(((f64(1.0) - f64(scene_v_966))))))))) * f64(((f64(1.0) - f64((f64((f64(0.6) * f64(scene_q_974))) * f64(scene_q_974)))))))) + f64(((scene_lineOn_970?0.06:0.0)))));}}}}
scene_p_869.glow(0.0,scene_LENS_844,12.0,$get4856(scene_C_873,5.0),0.6);
{let scene_i_976:f64=0.0;for(;(scene_i_976 < f64(56.0));scene_i_976++){let scene_a_978:f64=(f64((f64(((f64(scene_i_976) / f64(56.0)))) * f64(TAU))) - f64((f64(scene_ph_881) * f64(TAU))));let scene_x_980:f64=(f64(cos(scene_a_978)) * f64(((f64(scene_RAD_842) + f64(4.0)))));let scene_y_982:f64=(f64(scene_top_962) + f64((f64(sin(scene_a_978)) * f64(3.0))));
if(((f64(scene_i_976) % f64(7.0)) < f64(5.0)))scene_put_923(scene_x_980,scene_y_982,((sin(scene_a_978) > f64(0.0))?$get4857(scene_C_873,6.0):$get4858(scene_C_873,4.0)),((sin(scene_a_978) > f64(0.0))?1.0:0.7));}}
scene_p_869.glowLine((f64(-(scene_RAD_842)) - f64(4.0)),scene_top_962,(f64(scene_RAD_842) + f64(4.0)),scene_top_962,4.0,$get4859(scene_C_873,4.0),0.2);
$cycle4860(scene_t_870,scene_D_838,18.0,(f64(scene_S_879) + f64(1.0)),scene_fn986,scene_fn993);
scene_spin_1004=(f64(TAU) * f64(scene_ph_881));scene_tilt_1006=0.32;scene_P3_1008=$array4861((scene_VERTS_846)!,scene_fn1012);
scene_scanY_1028=lerp((f64(scene_cy_903) + f64((f64(scene_RAD_842) * f64(1.5)))),(f64(scene_cy_903) - f64((f64(scene_RAD_842) * f64(1.5)))),(f64(((f64(((f64(scene_ph_881) * f64(2.0)))) % f64(1.0)))) / f64(0.8)));
{const $items4862=scene_FACES_855;for(let $i4863:i32=0;$i4863<$items4862.length;$i4863++){let scene_f_1030:Array<f64>=$items4862[$i4863];{const $bind4865:Array<Array<f64>|null>=$array4864((scene_f_1030)!,scene_fn1041);let scene_a_1033:Array<f64>|null=$bind4865[0];let scene_b_1035:Array<f64>|null=$bind4865[1];let scene_c_1037:Array<f64>|null=$bind4865[2];let scene_nz_1044:f64=(f64((f64(((f64($get4866(scene_b_1035,0.0)) - f64($get4867(scene_a_1033,0.0))))) * f64(((f64($get4868(scene_c_1037,1.0)) - f64($get4869(scene_a_1033,1.0))))))) - f64((f64(((f64($get4870(scene_b_1035,1.0)) - f64($get4871(scene_a_1033,1.0))))) * f64(((f64($get4872(scene_c_1037,0.0)) - f64($get4873(scene_a_1033,0.0))))))));
if((scene_nz_1044 >= f64(0.0)))continue;
scene_shade_1046=clamp((f64(0.3) + f64((f64(0.7) * f64(((f64((f64(((f64((f64($get4874(scene_a_1033,2.0)) + f64($get4875(scene_b_1035,2.0)))) + f64($get4876(scene_c_1037,2.0))))) / f64(3.0))) + f64(0.5))))))));
scene_p_869.polyBoth(changetype<Array<Array<f64>>>([scene_a_1033,scene_b_1035,scene_c_1037]),scene_fn1051,scene_fn1058);}}}
let scene_edges_1064:Array<Record4159>=stableSort<Record4159>((($array4878((scene_EDGES_859)!,scene_fn1068))!),scene_fn1077);
{const $items4879=scene_edges_1064;for(let $i4880:i32=0;$i4880<$items4879.length;$i4880++){const $bind4881:Record4159=$items4879[$i4880];let scene_a_1082:Array<f64>|null=$bind4881.v0;let scene_b_1084:Array<f64>|null=$bind4881.v1;let scene_z_1086:f64=$bind4881.v2;{let scene_L_1088:f64=hypot((f64($get4882(scene_b_1084,0.0)) - f64($get4883(scene_a_1082,0.0))),(f64($get4884(scene_b_1084,1.0)) - f64($get4885(scene_a_1082,1.0))));
{let scene_d_1090:f64=0.0;for(;(scene_d_1090 <= f64(scene_L_1088));(scene_d_1090 += 0.5)){let scene_x_1092:f64=lerp($get4886(scene_a_1082,0.0),$get4887(scene_b_1084,0.0),(f64(scene_d_1090) / f64(scene_L_1088)));let scene_y_1094:f64=lerp($get4888(scene_a_1082,1.0),$get4889(scene_b_1084,1.0),(f64(scene_d_1090) / f64(scene_L_1088)));let scene_hot_1096:bool=(Math.abs((f64(scene_y_1094) - f64(scene_scanY_1028))) < f64(1.5));
if((scene_z_1086 < f64(-(0.15))))scene_put_923(scene_x_1092,scene_y_1094,(scene_hot_1096?$get4890(scene_C_873,5.0):$get4891(scene_C_873,3.0)),0.7);else scene_put_923(scene_x_1092,scene_y_1094,(scene_hot_1096?WHITE:((scene_z_1086 > f64(0.4))?$get4892(scene_C_873,6.0):$get4893(scene_C_873,5.0))),1.0);}}}}}
{const $items4894=scene_P3_1008;for(let $i4895:i32=0;$i4895<$items4894.length;$i4895++){const $bind4896:Array<f64>|null=$items4894[$i4895];let scene_x_1099:f64=$bind4896![0];let scene_y_1101:f64=$bind4896![1];let scene_z_1103:f64=$bind4896![2];{if((scene_z_1103 < f64(-(0.15))))continue;
scene_put_923(scene_x_1099,scene_y_1101,WHITE,1.0);
scene_p_869.glow(scene_x_1099,scene_y_1101,4.0,$get4897(scene_C_873,5.0),0.3);}}}
{let scene_i_1105:f64=0.0;for(;(scene_i_1105 < f64(64.0));scene_i_1105++){let scene_a_1107:f64=(f64((f64(((f64(scene_i_1105) / f64(64.0)))) * f64(TAU))) + f64((f64((f64(scene_ph_881) * f64(TAU))) * f64(2.0))));let scene_x_1109:f64=(f64(scene_cx_901) + f64((f64(cos(scene_a_1107)) * f64(((f64(scene_RAD_842) + f64(9.0)))))));let scene_y_1111:f64=(f64((f64(scene_cy_903) + f64(3.0))) + f64((f64(sin(scene_a_1107)) * f64(4.0))));
if(((f64(Math.floor((f64(scene_i_1105) / f64(3.0)))) % f64(3.0)) == 2.0))continue;
scene_put_923(scene_x_1109,scene_y_1111,((sin(scene_a_1107) > f64(0.0))?((((f64(scene_i_1105) % f64(9.0)) == 0.0)?WHITE:$get4898(scene_C_873,5.0))):$get4899(scene_C_873,3.0)),((sin(scene_a_1107) > f64(0.0))?1.0:0.6));}}
let scene_lk_1113:f64=(truth(scene_flick_899)?0.5:1.0);
scene_p_869.glow(scene_cx_901,scene_cy_903,(f64(scene_RAD_842) * f64(2.2)),$get4900(scene_C_873,4.0),(f64(0.36) * f64(scene_lk_1113)));
scene_p_869.glow(scene_cx_901,(f64(scene_cy_903) - f64((f64(scene_RAD_842) * f64(0.6)))),scene_RAD_842,$get4901(scene_C_873,5.0),(f64(0.15) * f64(scene_lk_1113)));
if((Math.abs((f64(scene_scanY_1028) - f64(scene_cy_903))) < f64((f64(scene_RAD_842) * f64(1.4)))))scene_p_869.glowLine((f64(scene_cx_901) - f64(scene_RAD_842)),scene_scanY_1028,(f64(scene_cx_901) + f64(scene_RAD_842)),scene_scanY_1028,5.0,$get4902(scene_C_873,5.0),(f64(0.3) * f64(scene_lk_1113)));
scene_p_869.glow(0.0,-(2.0),22.0,$get4903(scene_C_873,4.0),0.2);}
function scene_fn890(scene_m_891:f64=NaN,$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{const $bind4904:Array<f64>=$arg1;let scene_g0_893:f64=$bind4904[0];let scene_len_895:f64=$bind4904[1];let scene_k_897:f64=$bind4904[2];return ((($logical4905=(scene_t_870 >= f64(scene_g0_893)),$logical4905?(scene_t_870 < f64((f64(scene_g0_893) + f64(scene_len_895)))):false)?Math.max(scene_m_891,scene_k_897):scene_m_891));
return NaN;}
function scene_fn913(scene_y_914:f64=NaN):f64{{const $items4906=scene_tears_905;for(let $i4907:i32=0;$i4907<$items4906.length;$i4907++){const $bind4908:Array<f64>=$items4906[$i4907];let scene_y0_917:f64=$bind4908[0];let scene_h_919:f64=$bind4908[1];let scene_dx_921:f64=$bind4908[2];if(($logical4909=(scene_y_914 >= f64(scene_y0_917)),$logical4909?(scene_y_914 < f64((f64(scene_y0_917) + f64(scene_h_919)))):false))return scene_dx_921;}}
return 0.0;
return NaN;}
function scene_fn930(scene_x_931:f64=NaN,scene_y_932:f64=NaN,scene_c_933:f64=NaN,scene_a_934:f64=1.0):void{let scene_yy_936:f64=Math.floor(scene_y_932);
if(truth(($logical4910=scene_flick_899,truth($logical4910)?(f64(i32(i64(scene_yy_936))&i32(i64(1.0)))):$logical4910)))return;
let scene_dx_938:f64=scene_tearAt_909(scene_yy_936);
if(truth(scene_dx_938)){scene_p_869.dot((f64(scene_x_931) + f64(scene_dx_938)),scene_y_932,scene_SPLIT_877,(f64(scene_a_934) * f64(0.8)));
scene_p_869.dot((f64((f64(scene_x_931) + f64(scene_dx_938))) + f64(Math.sign(scene_dx_938))),scene_y_932,scene_c_933,scene_a_934);
return;}
scene_p_869.dot(scene_x_931,scene_y_932,scene_c_933,scene_a_934);}
function scene_fn944(scene_x_945:f64=NaN,scene_y_946:f64=NaN,scene_out_947:PaintValue=changetype<PaintValue>(0)):f64{let scene_top_949:bool=((f64(pow(((f64(scene_x_945) / f64(15.0))),2.0)) + f64(pow(((f64(((f64(scene_y_946) + f64(5.0)))) / f64(3.0))),2.0))) <= f64(1.0));let scene_side_951:bool=($logical4912=($logical4911=(Math.abs(scene_x_945) <= f64(15.0)),$logical4911?(scene_y_946 > f64(-(5.0))):false),$logical4912?(scene_y_946 <= f64(0.0)):false);
if(($logical4913=!(scene_top_949),$logical4913?!(scene_side_951):false))return NaN;
if(scene_top_949)(scene_out_947.c = (((f64(pow(((f64(scene_x_945) / f64(15.0))),2.0)) + f64(pow(((f64(((f64(scene_y_946) + f64(5.0)))) / f64(3.0))),2.0))) > f64(0.8))?$get4914(scene_H_875,0.0):((scene_y_946 < f64(-(6.0)))?$get4915(scene_H_875,5.0):$get4916(scene_H_875,3.0))));else (scene_out_947.c = (($logical4917=(Math.abs(scene_x_945) > f64(14.0)),$logical4917?true:(scene_y_946 == 0.0))?$get4918(scene_H_875,0.0):((scene_y_946 == -(4.0))?$get4919(scene_H_875,4.0):((scene_x_945 < f64(-(6.0)))?$get4920(scene_H_875,3.0):((scene_x_945 > f64(6.0))?$get4921(scene_H_875,1.0):$get4922(scene_H_875,2.0))))));
return NaN;}
function scene_fn955(scene_d_956:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_956 < f64(0.4))?WHITE:((scene_d_956 < f64(0.8))?$get4923(scene_C_873,6.0):$get4924(scene_C_873,4.0))));
return NaN;}
function scene_fn986(scene_r_987:Rng=changetype<Rng>(0)):f64{return scene_r_987.range(0.8,1.4);
return NaN;}
function scene_fn993(scene_age_994:f64=NaN,scene_life_995:f64=NaN,scene_r_996:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_998:f64=(f64(scene_age_994) / f64(scene_life_995));let scene_y_1000:f64=lerp((f64(scene_LENS_844) - f64(2.0)),scene_top_962,scene_k_998);let scene_w_1002:f64=lerp(4.0,(f64(scene_RAD_842) + f64(2.0)),scene_k_998);
scene_put_923((f64(scene_r_996.range(-(0.8),0.8)) * f64(scene_w_1002)),scene_y_1000,(scene_r_996.chance(0.3)?WHITE:$get4925(scene_C_873,5.0)),Math.min(1.0,(f64(((f64(1.0) - f64(scene_k_998)))) * f64(2.0))));}
function scene_fn1012($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind4926:Array<f64>=$arg0;let scene_x_1014:f64=$bind4926[0];let scene_y_1016:f64=$bind4926[1];let scene_z_1018:f64=$bind4926[2];let scene_x1_1020:f64=(f64((f64(scene_x_1014) * f64(cos(scene_spin_1004)))) + f64((f64(scene_z_1018) * f64(sin(scene_spin_1004)))));let scene_z1_1022:f64=(f64((f64(-(scene_x_1014)) * f64(sin(scene_spin_1004)))) + f64((f64(scene_z_1018) * f64(cos(scene_spin_1004)))));
let scene_y2_1024:f64=(f64((f64(scene_y_1016) * f64(cos(scene_tilt_1006)))) - f64((f64(scene_z1_1022) * f64(sin(scene_tilt_1006)))));let scene_z2_1026:f64=(f64((f64(scene_y_1016) * f64(sin(scene_tilt_1006)))) + f64((f64(scene_z1_1022) * f64(cos(scene_tilt_1006)))));
return [(f64(scene_cx_901) + f64((f64(scene_x1_1020) * f64(scene_RAD_842)))),(f64(scene_cy_903) - f64((f64(scene_y2_1024) * f64(scene_RAD_842)))),scene_z2_1026];
return changetype<Array<f64>>(0);}
function scene_fn1041(scene_i_1042:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>|null{return $get4927(scene_P3_1008,scene_i_1042);
return changetype<Array<f64>>(0);}
function scene_fn1051(scene_x_1052:f64=NaN,scene_y_1053:f64=NaN):f64{return (((Math.abs((f64(scene_y_1053) - f64(scene_scanY_1028))) < f64(2.0))?$get4928(scene_C_873,6.0):((scene_shade_1046 > f64(0.6))?$get4929(scene_C_873,4.0):$get4930(scene_C_873,3.0))));
return NaN;}
function scene_fn1058(scene_x_1059:f64=NaN,scene_y_1060:f64=NaN):f64{let scene_yy_1062:f64=Math.floor(scene_y_1060);
return (($logical4933=(($logical4932=((f64(scene_yy_1062) % f64(3.0)) == 0.0),$logical4932?!(truth((($logical4931=scene_flick_899,truth($logical4931)?f64(i32(i64(scene_yy_1062))&i32(i64(1.0))):$logical4931)))):false)),$logical4933?true:(Math.abs((f64(scene_y_1060) - f64(scene_scanY_1028))) < f64(1.5)))?1.0:0.0);
return NaN;}
function scene_fn1068($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record4159{const $bind4934:Array<f64>=$arg0;let scene_i_1070:f64=$bind4934[0];let scene_j_1072:f64=$bind4934[1];return $tuple4935($get4936(scene_P3_1008,scene_i_1070),$get4937(scene_P3_1008,scene_j_1072),(f64(((f64($get4938($get4939(scene_P3_1008,scene_i_1070),2.0)) + f64($get4940($get4941(scene_P3_1008,scene_j_1072),2.0))))) / f64(2.0)));
return changetype<Record4159>(0);}
function scene_fn1077(scene_a_1078:Record4159=changetype<Record4159>(0),scene_b_1079:Record4159=changetype<Record4159>(0)):f64{return (f64(scene_a_1078.v2) - f64(scene_b_1079.v2));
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
let support_PF_615:Record1683=$object4942(1.0,2.0,4.0);
let support_B_617:Record1695=$object4943(0.0,1.0,2.0);
let scene_D_838:f64=4.0;let scene_OY_840:f64=-(50.0);let scene_RAD_842:f64=16.0;let scene_LENS_844:f64=-(6.0);
let scene_VERTS_846:Array<Array<f64>>=$spread4944([0.0,1.45,0.0],[0.0,-(1.45),0.0],$from4947(6.0,scene_fn851));
let scene_FACES_855:Array<Array<f64>>=[];
{let scene_i_857:f64=0.0;for(;(scene_i_857 < f64(6.0));scene_i_857++)$push4948(scene_FACES_855,[0.0,(f64(2.0) + f64(scene_i_857)),(f64(2.0) + f64(((f64(((f64(scene_i_857) + f64(1.0)))) % f64(6.0)))))],[1.0,(f64(2.0) + f64(((f64(((f64(scene_i_857) + f64(1.0)))) % f64(6.0))))),(f64(2.0) + f64(scene_i_857))]);}
let scene_EDGES_859:Array<Array<f64>>=[];
{let scene_i_861:f64=0.0;for(;(scene_i_861 < f64(6.0));scene_i_861++)$push4949(scene_EDGES_859,[0.0,(f64(2.0) + f64(scene_i_861))],[1.0,(f64(2.0) + f64(scene_i_861))],[(f64(2.0) + f64(scene_i_861)),(f64(2.0) + f64(((f64(((f64(scene_i_861) + f64(1.0)))) % f64(6.0)))))]);}
let scene_GLITCHES_863:Array<Array<f64>>=[[0.92,0.12,1.0],[2.55,0.2,1.4],[3.42,0.06,0.7]];
function $array4800(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4801():Record473{const r=new Record473();return r;}
function $get4803(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4804(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4806(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4810(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4811(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4812():Record514{const r=new Record514();return r;}
function $get4814(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4816(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4818(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4821(a0:f64):Record1606{const r=new Record1606();r.v_length=a0;return r;}
function $from4823(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4825(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4829(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4834():Record2526{const r=new Record2526();return r;}
function $array4835(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $reduce4847(a:Array<Array<f64>>,cb:((a0:f64,a1:Array<f64>,a2:f64,a3:Array<Array<f64>>)=>f64),v:f64):f64{for(let i:i32=0;i<a!.length;i++)v=cb(v,a![i],f64(i),a);return v;}
function $get4850(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4851(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4852(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4857(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4860(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $array4861(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array4864(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get4866(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4867(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4868(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4869(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4870(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4871(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4872(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4873(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4874(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4875(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4876(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4877(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record4159)):Array<Record4159>{const out=new Array<Record4159>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array4878(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record4159)):Array<Record4159>{const out=new Array<Record4159>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get4882(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4883(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4884(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4885(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4886(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4887(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4888(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4889(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4898(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4899(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4918(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4922(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4923(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4927(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4929(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $tuple4935(a0:Array<f64>|null,a1:Array<f64>|null,a2:f64):Record4159{const r=new Record4159();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $get4936(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4937(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4938(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4939(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4940(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4941(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4942(a0:f64,a1:f64,a2:f64):Record1683{const r=new Record1683();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4943(a0:f64,a1:f64,a2:f64):Record1695{const r=new Record1695();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4945(a0:f64):Record2953{const r=new Record2953();r.v_length=a0;return r;}
function $from4947(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $spread4944(a0:Array<f64>,a1:Array<f64>,a2:Array<Array<f64>>):Array<Array<f64>>{const r=new Array<Array<f64>>();r.push(a0);r.push(a1);for(let i:i32=0;i<a2.length;i++)r.push(a2[i]);return r;}
function $push4948(a:Array<Array<f64>>,v0:Array<f64>,v1:Array<f64>):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $push4949(a:Array<Array<f64>>,v0:Array<f64>,v1:Array<f64>,v2:Array<f64>):f64{a.push(v0);a.push(v1);a.push(v2);return f64(a.length);}
function $object4951(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1740|null,a12:f64,a13:f64):Record1740|null{const r=new Record1740();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4953(a:Array<Record1740|null>,i:f64):Record1740|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1740>(0);}
function $array4960(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4962(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4967():Record1705{const r=new Record1705();return r;}

export function drawNative(time:f64):void{const o=new Record1114();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_metal=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_split=PARAM[30];o.v_seed=PARAM[1];scene_draw_836(canvas,time%4,o);}
