// Native port of nature/tornado; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2049{v_length:f64=NaN;}
class Record2969{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1116{v_height:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_dust:Array<f64>=changetype<Array<f64>>(0);v_leaves:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record1140{v_FH:f64=NaN;v_ax:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_rad:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_ph:f64=NaN;}
class support_Class619{v_list:Array<Record2183|null>=changetype<Array<Record2183|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2148=$object6953()){(this.v_list = []);
(this.v_ground = ($nullish6954=support_opts_625.v_ground,($nullish6954==null?(support_fn628):$nullish6954)));}
add(support_b_635:Record2183|null=changetype<Record2183>(0)):void{let support_life_637:f64=($nullish6936=support_b_635!.v_life,(isNaN($nullish6936)?1.0:$nullish6936));
this.v_list.push($object6937(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2183|null=$get6939(this.v_list,support_i_649);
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
if(($logical6941=($logical6940=(support_b_651!.v_g <= f64(0.0)),$logical6940?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6941?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6942=(support_b_651!.v_bounce > f64(0.0)),$logical6942?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6943=this.v_list;for(let $i6944:i32=0;$i6944<$items6943.length;$i6944++){let support_b_663:Record2183|null=$items6943[$i6944];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6946(((($nullish6947=support_b_663!.v_ramp,($nullish6947==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6947))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6948(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6949(support_R_673,(f64(support_n_675) - f64(1.0))):$get6950(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6951(support_R_673,(f64(support_n_675) - f64(3.0))):$get6952(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2126{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2138{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2183{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2148{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6788:bool=false;
let $logical6797:f64=NaN;
let $logical6798:f64=NaN;
let $logical6817:bool=false;
let $nullish6825:f64=NaN;
let $nullish6826:f64=NaN;
let $logical6827:bool=false;
let $logical6828:bool=false;
let $logical6829:bool=false;
let $logical6830:bool=false;
let $logical6832:bool=false;
let $logical6834:bool=false;
let $logical6835:bool=false;
let $logical6841:bool=false;
let $logical6852:bool=false;
let $logical6853:bool=false;
let $logical6854:bool=false;
let $logical6858:bool=false;
let $logical6859:bool=false;
let $logical6860:bool=false;
let $logical6872:f64=NaN;
let $logical6873:bool=false;
let $logical6874:bool=false;
let $logical6875:bool=false;
let $logical6877:bool=false;
let $logical6878:f64=NaN;
let $logical6879:f64=NaN;
let $logical6880:f64=NaN;
let $logical6882:bool=false;
let $logical6883:bool=false;
let $logical6884:bool=false;
let $logical6889:bool=false;
let $logical6899:bool=false;
let $logical6902:bool=false;
let $logical6903:bool=false;
let $logical6909:bool=false;
let $nullish6936:f64=NaN;
let $logical6940:bool=false;
let $logical6941:bool=false;
let $logical6942:bool=false;
let $nullish6945:Array<f64>=changetype<Array<f64>>(0);
let $nullish6947:Array<f64>=changetype<Array<f64>>(0);
let $nullish6954:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cx0_1442:f64=NaN;
let scene_back_1440:bool=false;
let scene_D_1436:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1435:Writer=changetype<Writer>(0);
let scene_rad_1370:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_ax_1368:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_FH_1366:f64=NaN;
let scene_S_1363:Array<f64>=changetype<Array<f64>>(0);
let scene_back_1362:bool=false;
let scene_L_1358:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1356:Writer=changetype<Writer>(0);
let scene_flash_1285:f64=NaN;
let scene_C_1280:Array<f64>=changetype<Array<f64>>(0);
let scene_ph_1124:f64=NaN;
let shared_w_1058:f64=NaN;
let shared_sa_1054:f64=NaN;
let shared_ca_1052:f64=NaN;
let shared_len_1045:f64=NaN;
let shared_N_983:f64=NaN;
let shared_V_932:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_sa_930:f64=NaN;
let shared_ca_928:f64=NaN;
let shared_s_917:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6788=(numbers_t_415 <= f64(numbers_t0_416)),$logical6788?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6789((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Rng=changetype<Rng>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6790()):Array<Array<f64>|null>{const $bind6791:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6791.v_jag)?0.22:$bind6791.v_jag);let shape_depth_485:f64=(isNaN($bind6791.v_depth)?5.0:$bind6791.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6792(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6794:Array<f64>|null=$get6793(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6794![0];let shape_ay_498:f64=$bind6794![1];const $bind6796:Array<f64>|null=$get6795(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6796![0];let shape_by_503:f64=$bind6796![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6800(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6797=shape_L_509,truth($logical6797)?$logical6797:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6798=shape_L_509,truth($logical6798)?$logical6798:1.0)))))) * f64(shape_off_511))))],$get6799(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Rng=changetype<Rng>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6801()):Array<Array<Array<f64>|null>>{const $bind6802:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6802.v_count)?3.0:$bind6802.v_count);let shape_len_523:f64=(isNaN($bind6802.v_len)?20.0:$bind6802.v_len);let shape_jag_525:f64=(isNaN($bind6802.v_jag)?0.3:$bind6802.v_jag);let shape_spread_527:f64=(isNaN($bind6802.v_spread)?0.9:$bind6802.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6804:Array<f64>|null=$get6803(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6804![0];let shape_y_538:f64=$bind6804![1];const $bind6806:Array<f64>|null=$get6805(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6806![0];let shape_py_543:f64=$bind6806![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.next() < f64(0.5))?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6807(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6812(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6814((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6815(support_R_707,(f64(support_n_709) - f64(2.0))):$get6816(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6817=(support_r_739 <= f64(0.0)),$logical6817?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6818((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6819(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6820(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6821(support_R_750,(f64(support_n_752) - f64(3.0))):$get6822(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2969=$object6823()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6824((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6825=support_opts_786.v_a,(isNaN($nullish6825)?1.0:$nullish6825));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6826=support_opts_786.v_glint,(isNaN($nullish6826)?-(1.0):$nullish6826));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6830=($logical6828=($logical6827=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6827?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6828?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6830?true:(($logical6829=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6829?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6831(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6832=(support_glint_805 >= f64(0.0)),$logical6832?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6833(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6835=($logical6834=(support_u_816 >= f64(0.0)),$logical6834?(support_u_816 <= f64(1.0)):false),$logical6835?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_846:Rng=changetype<Rng>(0),shared_n_847:f64=shared_R_846.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_849:Array<Array<f64>>=[];let shared_a0_851:f64=shared_R_846.range(0.0,TAU);let shared_squash_853:f64=shared_R_846.range(0.7,1.0);
{let shared_i_855:f64=0.0;for(;(shared_i_855 < f64(shared_n_847));shared_i_855++){let shared_a_857:f64=(f64(shared_a0_851) + f64((f64(((f64(((f64(shared_i_855) + f64(shared_R_846.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_847))));let shared_r_859:f64=shared_R_846.range(0.72,1.12);
shared_pts_849.push([(f64(cos(shared_a_857)) * f64(shared_r_859)),(f64((f64(sin(shared_a_857)) * f64(shared_r_859))) * f64(shared_squash_853))]);}}
return shared_pts_849;
return changetype<Array<Array<f64>>>(0);}
function shared_fn871(shared_V_872:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_873:f64=NaN,shared_y_874:f64=NaN):bool{let shared_inside_876:bool=false;
{let shared_i_878:f64=0.0;let shared_j_880:f64=(f64(shared_V_872.length) - f64(1.0));for(;(shared_i_878 < f64(shared_V_872.length));(shared_j_880 = shared_i_878++)){const $bind6838:Array<f64>|null=$get6837(shared_V_872,shared_i_878);let shared_xi_883:f64=$bind6838![0];let shared_yi_885:f64=$bind6838![1];const $bind6840:Array<f64>|null=$get6839(shared_V_872,shared_j_880);let shared_xj_888:f64=$bind6840![0];let shared_yj_890:f64=$bind6840![1];
if(($logical6841=((shared_yi_885 > f64(shared_y_874)) != (shared_yj_890 > f64(shared_y_874))),$logical6841?(shared_x_873 < f64((f64((f64(((f64(((f64(shared_xj_888) - f64(shared_xi_883)))) * f64(((f64(shared_y_874) - f64(shared_yi_885))))))) / f64(((f64(shared_yj_890) - f64(shared_yi_885)))))) + f64(shared_xi_883)))):false))(shared_inside_876 = !(shared_inside_876));}}
return shared_inside_876;
return false;}
function shared_drawRock_838(shared_p_914:Writer=changetype<Writer>(0),shared_x_915:f64=NaN,shared_y_916:f64=NaN,$arg3:f64=NaN,shared_a_918:f64=NaN,shared_pts_919:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_920:Array<f64>=changetype<Array<f64>>(0),shared_alpha_921:f64=1.0,shared_white_922:bool=false):void{shared_s_917=$arg3;let shared_n_924:f64=shared_S_920.length;let shared_top_926:f64=(f64(shared_n_924) - f64(2.0));shared_ca_928=cos(shared_a_918);shared_sa_930=sin(shared_a_918);
if((shared_s_917 < f64(1.4))){shared_p_914.dot(shared_x_915,shared_y_916,$get6842(shared_S_920,(f64(shared_top_926) - f64(1.0))),shared_alpha_921);
shared_p_914.dot((f64(shared_x_915) + f64(1.0)),shared_y_916,$get6843(shared_S_920,(f64(shared_top_926) - f64(3.0))),shared_alpha_921);
return;}
shared_V_932=$array6844((shared_pts_919)!,shared_fn936);
let shared_ang_942:Array<f64>=$array6845((shared_V_932)!,shared_fn946);
let shared_lit_952:Array<f64>=$array6846((shared_V_932)!,shared_fn957);
let shared_X0_979:f64=(f64((f64(Math.floor(shared_x_915)) - f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) - f64(1.0));let shared_Y0_981:f64=(f64((f64(Math.floor(shared_y_916)) - f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) - f64(1.0));shared_N_983=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) + f64(3.0)));
{let shared_j_985:f64=0.0;for(;(shared_j_985 < f64(shared_N_983));shared_j_985++){let shared_i_987:f64=0.0;for(;(shared_i_987 < f64(shared_N_983));shared_i_987++){let shared_dx_989:f64=(f64((f64((f64(shared_X0_979) + f64(shared_i_987))) + f64(0.5))) - f64(shared_x_915));let shared_dy_991:f64=(f64((f64((f64(shared_Y0_981) + f64(shared_j_985))) + f64(0.5))) - f64(shared_y_916));let shared_k_993:f64=(f64((f64(shared_j_985) * f64(64.0))) + f64(shared_i_987));
$store6847(shared_MASK_892,shared_k_993,(shared_inPoly_865(shared_V_932,shared_dx_989,shared_dy_991)?1.0:0.0));
if(!(truth($get6848(shared_MASK_892,shared_k_993))))continue;
let shared_g_995:f64=atan2(shared_dy_991,shared_dx_989);
let shared_f_997:f64=0.0;
{let shared_q_999:f64=0.0;for(;(shared_q_999 < f64(shared_ang_942.length));shared_q_999++){let shared_a0_1001:f64=$get6849(shared_ang_942,shared_q_999);let shared_a1_1003:f64=$get6850(shared_ang_942,(f64(((f64(shared_q_999) + f64(1.0)))) % f64(shared_ang_942.length)));
let shared_d_1005:f64=(f64(((f64(shared_g_995) - f64(shared_a0_1001)))) % f64(TAU));let shared_span_1007:f64=(f64(((f64(shared_a1_1003) - f64(shared_a0_1001)))) % f64(TAU));
if((shared_d_1005 < f64(0.0)))(shared_d_1005 += TAU);
if((shared_span_1007 < f64(0.0)))(shared_span_1007 += TAU);
if((shared_d_1005 <= f64(shared_span_1007))){(shared_f_997 = shared_q_999);
break;}}}
$store6851(shared_FACE_894,shared_k_993,shared_f_997);}}}
let shared_at_1009:((a0:f64,a1:f64)=>bool)=shared_fn1014;
{let shared_j_1018:f64=-(1.0);for(;(shared_j_1018 <= f64(shared_N_983));shared_j_1018++){let shared_i_1020:f64=-(1.0);for(;(shared_i_1020 <= f64(shared_N_983));shared_i_1020++){let shared_X_1022:f64=(f64(shared_X0_979) + f64(shared_i_1020));let shared_Y_1024:f64=(f64(shared_Y0_981) + f64(shared_j_1018));
if(!(shared_at_1009(shared_i_1020,shared_j_1018))){if(($logical6854=($logical6853=($logical6852=shared_at_1009((f64(shared_i_1020) - f64(1.0)),shared_j_1018),$logical6852?true:shared_at_1009((f64(shared_i_1020) + f64(1.0)),shared_j_1018)),$logical6853?true:shared_at_1009(shared_i_1020,(f64(shared_j_1018) - f64(1.0)))),$logical6854?true:shared_at_1009(shared_i_1020,(f64(shared_j_1018) + f64(1.0)))))shared_p_914.dot(shared_X_1022,shared_Y_1024,$get6855(shared_S_920,0.0),shared_alpha_921);
continue;}
if(shared_white_922){shared_p_914.dot(shared_X_1022,shared_Y_1024,WHITE,shared_alpha_921);
continue;}
let shared_L_1026:f64=$get6856(shared_lit_952,$get6857(shared_FACE_894,(f64((f64(shared_j_1018) * f64(64.0))) + f64(shared_i_1020))));let shared_edge_1028:bool=($logical6860=($logical6859=($logical6858=!(shared_at_1009((f64(shared_i_1020) - f64(1.0)),shared_j_1018)),$logical6858?true:!(shared_at_1009((f64(shared_i_1020) + f64(1.0)),shared_j_1018))),$logical6859?true:!(shared_at_1009(shared_i_1020,(f64(shared_j_1018) - f64(1.0))))),$logical6860?true:!(shared_at_1009(shared_i_1020,(f64(shared_j_1018) + f64(1.0)))));
let shared_c_1030:f64=((shared_L_1026 > f64(0.55))?$get6861(shared_S_920,shared_top_926):((shared_L_1026 > f64(0.15))?$get6862(shared_S_920,(f64(shared_top_926) - f64(1.0))):((shared_L_1026 > f64(-(0.3)))?$get6863(shared_S_920,(f64(shared_top_926) - f64(2.0))):$get6864(shared_S_920,(f64(shared_top_926) - f64(3.0))))));
if(shared_edge_1028)(shared_c_1030 = ((shared_L_1026 > f64(0.3))?$get6865(shared_S_920,(f64(shared_top_926) + f64(1.0))):((shared_L_1026 < f64(-(0.2)))?$get6866(shared_S_920,Math.max(1.0,(f64(shared_top_926) - f64(4.0)))):shared_c_1030)));
shared_p_914.dot(shared_X_1022,shared_Y_1024,shared_c_1030,shared_alpha_921);}}}}
function shared_fn936($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind6867:Array<f64>=$arg0;let shared_u_938:f64=$bind6867[0];let shared_v_940:f64=$bind6867[1];return [(f64(((f64((f64(shared_u_938) * f64(shared_ca_928))) - f64((f64(shared_v_940) * f64(shared_sa_930)))))) * f64(shared_s_917)),(f64(((f64((f64(shared_u_938) * f64(shared_sa_930))) + f64((f64(shared_v_940) * f64(shared_ca_928)))))) * f64(shared_s_917))];
return changetype<Array<f64>>(0);}
function shared_fn946($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6868:Array<f64>|null=$arg0;let shared_vx_948:f64=$bind6868![0];let shared_vy_950:f64=$bind6868![1];return atan2(shared_vy_950,shared_vx_948);
return NaN;}
function shared_fn957($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_962:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6869:Array<f64>|null=$arg0;let shared_ax_959:f64=$bind6869![0];let shared_ay_961:f64=$bind6869![1];const $bind6871:Array<f64>|null=$get6870(shared_V_932,(f64(((f64(shared_i_962) + f64(1.0)))) % f64(shared_V_932.length)));let shared_bx_965:f64=$bind6871![0];let shared_by_967:f64=$bind6871![1];let shared_ex_969:f64=(f64(shared_bx_965) - f64(shared_ax_959));let shared_ey_971:f64=(f64(shared_by_967) - f64(shared_ay_961));let shared_l_973:f64=($logical6872=hypot(shared_ex_969,shared_ey_971),truth($logical6872)?$logical6872:1.0);
let shared_nx_975:f64=(f64(shared_ey_971) / f64(shared_l_973));let shared_ny_977:f64=(f64(-(shared_ex_969)) / f64(shared_l_973));
if(((f64((f64(shared_nx_975) * f64(((f64(shared_ax_959) + f64(shared_bx_965)))))) + f64((f64(shared_ny_977) * f64(((f64(shared_ay_961) + f64(shared_by_967))))))) < f64(0.0)))(((shared_nx_975 = -(shared_nx_975))) , ((shared_ny_977 = -(shared_ny_977))));
return (f64((f64(shared_nx_975) * f64(shared_LX_861))) + f64((f64(shared_ny_977) * f64(shared_LY_863))));
return NaN;}
function shared_fn1014(shared_i_1015:f64=NaN,shared_j_1016:f64=NaN):bool{return ($logical6877=($logical6875=($logical6874=($logical6873=(shared_i_1015 >= f64(0.0)),$logical6873?(shared_j_1016 >= f64(0.0)):false),$logical6874?(shared_i_1015 < f64(shared_N_983)):false),$logical6875?(shared_j_1016 < f64(shared_N_983)):false),$logical6877?($get6876(shared_MASK_892,(f64((f64(shared_j_1016) * f64(64.0))) + f64(shared_i_1015))) == 1.0):false);
return false;}
function shared_drawLeaf_840(shared_p_1042:Writer=changetype<Writer>(0),shared_x_1043:f64=NaN,shared_y_1044:f64=NaN,$arg3:f64=NaN,shared_wid_1046:f64=NaN,shared_ang_1047:f64=NaN,shared_fl_1048:f64=NaN,shared_pal_1049:Array<f64>=changetype<Array<f64>>(0),shared_alpha_1050:f64=1.0):void{shared_len_1045=$arg3;shared_ca_1052=cos(shared_ang_1047);shared_sa_1054=sin(shared_ang_1047);let shared_sq_1056:f64=cos(shared_fl_1048);shared_w_1058=Math.max(0.55,(f64(Math.abs(shared_sq_1056)) * f64(shared_wid_1046)));let shared_under_1060:bool=(shared_sq_1056 < f64(0.0));
let shared_R_1062:f64=Math.ceil((f64((f64(shared_len_1045) / f64(2.0))) + f64(2.0)));let shared_X_1064:f64=round(shared_x_1043);let shared_Y_1066:f64=round(shared_y_1044);
let shared_inside_1068:((a0:f64,a1:f64)=>f64)=shared_fn1073;
{let shared_j_1083:f64=-(shared_R_1062);for(;(shared_j_1083 <= f64(shared_R_1062));shared_j_1083++){let shared_i_1085:f64=-(shared_R_1062);for(;(shared_i_1085 <= f64(shared_R_1062));shared_i_1085++){let shared_s_1087:f64=shared_inside_1068(shared_i_1085,shared_j_1083);
if(!(truth(shared_s_1087))){if(truth(($logical6880=($logical6879=($logical6878=shared_inside_1068((f64(shared_i_1085) - f64(1.0)),shared_j_1083),truth($logical6878)?$logical6878:shared_inside_1068((f64(shared_i_1085) + f64(1.0)),shared_j_1083)),truth($logical6879)?$logical6879:shared_inside_1068(shared_i_1085,(f64(shared_j_1083) - f64(1.0)))),truth($logical6880)?$logical6880:shared_inside_1068(shared_i_1085,(f64(shared_j_1083) + f64(1.0))))))shared_p_1042.dot((f64(shared_X_1064) + f64(shared_i_1085)),(f64(shared_Y_1066) + f64(shared_j_1083)),$get6881(shared_pal_1049,0.0),shared_alpha_1050);
continue;}
let shared_u_1089:f64=(f64((f64((f64(((f64(shared_i_1085) + f64(0.5)))) * f64(shared_ca_1052))) + f64((f64(((f64(shared_j_1083) + f64(0.5)))) * f64(shared_sa_1054))))) + f64((f64(shared_len_1045) / f64(2.0))));let shared_v_1091:f64=(f64((f64(-(((f64(shared_i_1085) + f64(0.5))))) * f64(shared_sa_1054))) + f64((f64(((f64(shared_j_1083) + f64(0.5)))) * f64(shared_ca_1052))));
let shared_rib_1093:bool=($logical6884=($logical6883=($logical6882=(Math.abs(shared_v_1091) < f64(0.5)),$logical6882?(shared_u_1089 > f64((f64(shared_len_1045) * f64(0.12)))):false),$logical6883?(shared_u_1089 < f64((f64(shared_len_1045) * f64(0.88)))):false),$logical6884?(shared_w_1058 > f64(1.2)):false);
shared_p_1042.dot((f64(shared_X_1064) + f64(shared_i_1085)),(f64(shared_Y_1066) + f64(shared_j_1083)),(shared_rib_1093?$get6885(shared_pal_1049,1.0):((((shared_s_1087 == 1.0)) != shared_under_1060)?$get6886(shared_pal_1049,3.0):$get6887(shared_pal_1049,2.0))),shared_alpha_1050);}}}
shared_p_1042.dot((f64(shared_X_1064) - f64((f64(shared_ca_1052) * f64(((f64((f64(shared_len_1045) / f64(2.0))) + f64(1.0))))))),(f64(shared_Y_1066) - f64((f64(shared_sa_1054) * f64(((f64((f64(shared_len_1045) / f64(2.0))) + f64(1.0))))))),$get6888(shared_pal_1049,1.0),shared_alpha_1050);}
function shared_fn1073(shared_i_1074:f64=NaN,shared_j_1075:f64=NaN):f64{let shared_u_1077:f64=(f64((f64((f64(((f64(shared_i_1074) + f64(0.5)))) * f64(shared_ca_1052))) + f64((f64(((f64(shared_j_1075) + f64(0.5)))) * f64(shared_sa_1054))))) + f64((f64(shared_len_1045) / f64(2.0))));let shared_v_1079:f64=(f64((f64(-(((f64(shared_i_1074) + f64(0.5))))) * f64(shared_sa_1054))) + f64((f64(((f64(shared_j_1075) + f64(0.5)))) * f64(shared_ca_1052))));
if(($logical6889=(shared_u_1077 < f64(0.0)),$logical6889?true:(shared_u_1077 > f64(shared_len_1045))))return 0.0;
let shared_half_1081:f64=(f64(shared_w_1058) * f64(pow(sin((f64(((f64(Math.PI) * f64(shared_u_1077)))) / f64(shared_len_1045))),0.75)));
return ((Math.abs(shared_v_1079) <= f64(shared_half_1081))?(((shared_v_1079 < f64(0.0))?1.0:2.0)):0.0);
return NaN;}
function scene_geo_1095(scene_o_1121:Record1116=changetype<Record1116>(0),scene_t_1122:f64=NaN):Record1140{scene_ph_1124=(f64(((f64(TAU) * f64(scene_t_1122)))) / f64(2.0));let scene_FH_1126:f64=scene_o_1121.v_height;
return $object6890(scene_FH_1126,scene_ph_1124,scene_fn1130,scene_fn1135);
return changetype<Record1140>(0);}
function scene_fn1130(scene_u_1131:f64=NaN):f64{return (f64((f64((f64(8.5) * f64(sin((f64(scene_ph_1124) - f64((f64(2.6) * f64(scene_u_1131)))))))) * f64(((f64(0.2) + f64((f64(0.8) * f64(scene_u_1131)))))))) + f64((f64((f64(3.0) * f64(sin((f64((f64((f64(2.0) * f64(scene_ph_1124))) + f64(1.3))) - f64((f64(4.5) * f64(scene_u_1131)))))))) * f64(scene_u_1131))));
return NaN;}
function scene_fn1135(scene_u_1136:f64=NaN):f64{return (f64((f64(3.0) + f64((f64(20.0) * f64(pow(scene_u_1136,1.5)))))) + f64((f64(17.0) * f64(pow(smooth(0.78,1.0,scene_u_1136),2.0)))));
return NaN;}
function scene_body_1097(scene_p_1146:Writer=changetype<Writer>(0),scene_C_1147:Array<f64>=changetype<Array<f64>>(0),scene_Dst_1148:Array<f64>=changetype<Array<f64>>(0),scene_g_1149:Record1140=changetype<Record1140>(0),scene_t_1150:f64=NaN,scene_seed_1151:f64=NaN):void{const $bind6891:Record1140=scene_g_1149;let scene_FH_1154:f64=$bind6891.v_FH;let scene_ax_1156:((a0:f64)=>f64)=$bind6891.v_ax;let scene_rad_1158:((a0:f64)=>f64)=$bind6891.v_rad;
{let scene_y_1160:f64=(f64(-(Math.ceil(scene_FH_1154))) + f64(2.0));for(;(scene_y_1160 <= f64(0.0));scene_y_1160++){let scene_u_1162:f64=(f64(-(scene_y_1160)) / f64(scene_FH_1154));let scene_cx_1164:f64=scene_ax_1156(scene_u_1162);let scene_r_1166:f64=scene_rad_1158(scene_u_1162);let scene_K_1168:f64=(f64(2.0) + f64((((rand(scene_y_1160,scene_seed_1151) < f64(0.35))?1.0:0.0))));let scene_rot_1170:f64=(f64(((f64((f64(TAU) * f64(scene_K_1168))) * f64(scene_t_1150)))) / f64(2.0));
let scene_fade_1172:f64=(f64(Math.min(1.0,(f64((f64(scene_u_1162) * f64(8.0))) + f64(0.25)))) * f64(((f64(1.0) - f64(smooth(0.9,1.02,scene_u_1162))))));
{let scene_x_1174:f64=Math.floor((f64(scene_cx_1164) - f64(scene_r_1166)));for(;(scene_x_1174 <= f64(Math.ceil((f64(scene_cx_1164) + f64(scene_r_1166)))));scene_x_1174++){let scene_c_1176:f64=(f64(((f64((f64(scene_x_1174) + f64(0.5))) - f64(scene_cx_1164)))) / f64(scene_r_1166));
if((Math.abs(scene_c_1176) > f64(1.0)))continue;
let scene_n_1178:f64=tileNoise((f64(((f64(((f64(Math.acos(scene_c_1176)) + f64(scene_rot_1170)))) * f64(6.0)))) / f64(TAU)),(f64(scene_y_1160) * f64(0.34)),6.0,0.0,scene_seed_1151);let scene_v_1180:f64=(f64((f64((f64(-(scene_c_1176)) * f64(0.55))) + f64(0.15))) + f64((f64(scene_n_1178) * f64(0.55))));
let scene_col_1182:f64=((scene_v_1180 > f64(0.6))?$get6892(scene_C_1147,6.0):((scene_v_1180 > f64(0.28))?$get6893(scene_C_1147,5.0):((scene_v_1180 > f64(-(0.05)))?$get6894(scene_C_1147,4.0):((scene_v_1180 > f64(-(0.4)))?$get6895(scene_C_1147,3.0):$get6896(scene_C_1147,2.0)))));
if((scene_u_1162 < f64(0.3)))(scene_col_1182 = mix(scene_col_1182,$get6897(scene_Dst_1148,((scene_v_1180 > f64(0.3))?3.0:((scene_v_1180 > f64(-(0.2)))?2.0:1.0))),(f64(0.7) * f64(((f64(1.0) - f64((f64(scene_u_1162) / f64(0.3)))))))));
scene_p_1146.blend(scene_x_1174,scene_y_1160,scene_col_1182,(f64(((f64(0.14) + f64((f64(0.36) * f64(Math.sqrt((f64(1.0) - f64((f64(scene_c_1176) * f64(scene_c_1176))))))))))) * f64(scene_fade_1172)));}}}}}
function scene_bands_1099(scene_p_1191:Writer=changetype<Writer>(0),scene_C_1192:Array<f64>=changetype<Array<f64>>(0),scene_g_1193:Record1140=changetype<Record1140>(0),scene_t_1194:f64=NaN,scene_seed_1195:f64=NaN,scene_back_1196:bool=false):void{const $bind6898:Record1140=scene_g_1193;let scene_FH_1199:f64=$bind6898.v_FH;let scene_ax_1201:((a0:f64)=>f64)=$bind6898.v_ax;let scene_rad_1203:((a0:f64)=>f64)=$bind6898.v_rad;
{let scene_j_1205:f64=0.0;for(;(scene_j_1205 < f64(58.0));scene_j_1205++){let scene_R_1207:Rng=rng(scene_seed_1195,scene_j_1205);let scene_u_1209:f64=(f64(((f64(scene_j_1205) + f64(scene_R_1207.range(0.1,0.9))))) / f64(58.0));let scene_K_1211:f64=scene_R_1207.int(2.0,4.0);let scene_span_1213:f64=scene_R_1207.range(0.7,2.1);let scene_lvl_1215:f64=scene_R_1207.next();
let scene_cx_1217:f64=scene_ax_1201(scene_u_1209);let scene_r_1219:f64=(f64(scene_rad_1203(scene_u_1209)) * f64(scene_R_1207.range(1.0,1.1)));let scene_y0_1221:f64=(f64(-(scene_u_1209)) * f64(scene_FH_1199));let scene_head_1223:f64=(f64(scene_R_1207.range(0.0,TAU)) + f64((f64(((f64((f64(TAU) * f64(scene_K_1211))) * f64(scene_t_1194)))) / f64(2.0))));
if((scene_u_1209 > f64(0.97)))continue;
{let scene_s_1225:f64=0.0;for(;(scene_s_1225 <= f64(scene_span_1213));(scene_s_1225 += (f64(0.5) / f64(Math.max(2.0,scene_r_1219))))){let scene_th_1227:f64=(f64(scene_head_1223) - f64(scene_s_1225));let scene_sn_1229:f64=sin(scene_th_1227);
if(((scene_sn_1229 > f64(0.0)) == scene_back_1196))continue;
let scene_k_1231:f64=(f64(scene_s_1225) / f64(scene_span_1213));let scene_x_1233:f64=(f64(scene_cx_1217) + f64((f64(scene_r_1219) * f64(cos(scene_th_1227)))));let scene_y_1235:f64=(f64(scene_y0_1221) + f64((f64((f64(scene_r_1219) * f64(scene_SY_1115))) * f64(scene_sn_1229))));let scene_lit_1237:bool=(cos(scene_th_1227) < f64(0.2));
let scene_i_1239:f64=((scene_lvl_1215 < f64(0.18))?2.0:(($logical6899=(scene_k_1231 < f64(0.15)),$logical6899?(scene_lvl_1215 > f64(0.55)):false)?7.0:((scene_k_1231 < f64(0.45))?((scene_lit_1237?6.0:5.0)):(scene_lit_1237?5.0:4.0))));
if(scene_back_1196)(scene_i_1239 = Math.max(1.0,(f64(scene_i_1239) - f64(2.0))));
if((scene_k_1231 < f64(0.5)))scene_p_1191.dot(scene_x_1233,scene_y_1235,$get6900(scene_C_1192,scene_i_1239));else scene_p_1191.blend(scene_x_1233,scene_y_1235,$get6901(scene_C_1192,scene_i_1239),(f64(2.0) * f64(((f64(1.0) - f64(scene_k_1231))))));}}
if(($logical6903=($logical6902=!(scene_back_1196),$logical6902?(scene_lvl_1215 > f64(0.6)):false),$logical6903?(sin(scene_head_1223) > f64(0.0)):false)){let scene_hx_1241:f64=(f64(scene_cx_1217) + f64((f64(scene_r_1219) * f64(cos(scene_head_1223)))));let scene_hy_1243:f64=(f64(scene_y0_1221) + f64((f64((f64(scene_r_1219) * f64(scene_SY_1115))) * f64(sin(scene_head_1223)))));
scene_p_1191.dot(scene_hx_1241,scene_hy_1243,WHITE);
scene_p_1191.glow(scene_hx_1241,scene_hy_1243,5.0,$get6904(scene_C_1192,6.0),0.3);}}}}
function scene_blob_1101(scene_p_1254:Writer=changetype<Writer>(0),scene_cx_1255:f64=NaN,scene_cy_1256:f64=NaN,scene_rx_1257:f64=NaN,scene_ry_1258:f64=NaN,scene_c_1259:f64=NaN,scene_a_1260:f64=NaN):void{{let scene_y_1262:f64=Math.floor((f64(scene_cy_1256) - f64(scene_ry_1258)));for(;(scene_y_1262 <= f64(Math.ceil((f64(scene_cy_1256) + f64(scene_ry_1258)))));scene_y_1262++){let scene_x_1264:f64=Math.floor((f64(scene_cx_1255) - f64(scene_rx_1257)));for(;(scene_x_1264 <= f64(Math.ceil((f64(scene_cx_1255) + f64(scene_rx_1257)))));scene_x_1264++){let scene_dx_1266:f64=(f64(((f64((f64(scene_x_1264) + f64(0.5))) - f64(scene_cx_1255)))) / f64(scene_rx_1257));let scene_dy_1268:f64=(f64(((f64((f64(scene_y_1262) + f64(0.5))) - f64(scene_cy_1256)))) / f64(scene_ry_1258));
if(((f64((f64(scene_dx_1266) * f64(scene_dx_1266))) + f64((f64(scene_dy_1268) * f64(scene_dy_1268)))) <= f64(1.0)))scene_p_1254.blend(scene_x_1264,scene_y_1262,scene_c_1259,scene_a_1260);}}}}
function scene_crown_1103(scene_p_1279:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_g_1281:Record1140=changetype<Record1140>(0),scene_t_1282:f64=NaN,scene_seed_1283:f64=NaN,scene_back_1284:bool=false,$arg6:f64=NaN):void{scene_C_1280=$arg1;scene_flash_1285=$arg6;const $bind6905:Record1140=scene_g_1281;let scene_FH_1288:f64=$bind6905.v_FH;let scene_ax_1290:((a0:f64)=>f64)=$bind6905.v_ax;let scene_rad_1292:((a0:f64)=>f64)=$bind6905.v_rad;let scene_cx_1294:f64=scene_ax_1290(1.0);let scene_r_1296:f64=scene_rad_1292(1.0);let scene_L_1298:((a0:f64)=>f64)=scene_fn1302;let scene_y0_1305:f64=(f64(-(scene_FH_1288)) - f64(3.0));
if(scene_back_1284){scene_blob_1101(scene_p_1279,scene_cx_1294,(f64(scene_y0_1305) + f64(1.0)),(f64(scene_r_1296) * f64(0.85)),6.0,$get6906(scene_C_1280,1.0),0.6);
scene_blob_1101(scene_p_1279,(f64(scene_cx_1294) - f64(4.0)),(f64(scene_y0_1305) - f64(3.0)),(f64(scene_r_1296) * f64(0.6)),3.5,scene_L_1298($get6907(scene_C_1280,3.0)),0.45);}
{let scene_j_1307:f64=0.0;for(;(scene_j_1307 < f64(16.0));scene_j_1307++){let scene_R_1309:Rng=rng(scene_seed_1283,scene_j_1307);let scene_rr_1311:f64=(f64(scene_r_1296) * f64(scene_R_1309.range(0.4,1.15)));let scene_K_1313:f64=scene_R_1309.int(1.0,2.0);let scene_span_1315:f64=scene_R_1309.range(1.4,2.8);let scene_head_1317:f64=(f64(scene_R_1309.range(0.0,TAU)) + f64((f64(((f64((f64(TAU) * f64(scene_K_1313))) * f64(scene_t_1282)))) / f64(2.0))));
let scene_th0_1319:f64=scene_R_1309.range(3.2,6.0);let scene_lift_1321:f64=(f64(scene_R_1309.range(-(4.0),3.0)) - f64((f64(((f64(1.0) - f64((f64(scene_rr_1311) / f64(((f64(scene_r_1296) * f64(1.15))))))))) * f64(5.0))));
{let scene_s2_1323:f64=0.0;for(;(scene_s2_1323 <= f64(scene_span_1315));(scene_s2_1323 += (f64(0.6) / f64(scene_rr_1311)))){let scene_th_1325:f64=(f64(scene_head_1317) - f64(scene_s2_1323));let scene_sn_1327:f64=sin(scene_th_1325);
if(((scene_sn_1327 > f64(0.0)) == scene_back_1284))continue;
let scene_k_1329:f64=(f64(scene_s2_1323) / f64(scene_span_1315));let scene_th2_1331:f64=(f64(scene_th0_1319) * f64(sin((f64(Math.PI) * f64(pow((f64(1.0) - f64(scene_k_1329)),0.7))))));let scene_x_1333:f64=(f64(scene_cx_1294) + f64((f64(scene_rr_1311) * f64(cos(scene_th_1325)))));let scene_y_1335:f64=(f64((f64(scene_y0_1305) + f64(scene_lift_1321))) + f64((f64((f64(scene_rr_1311) * f64(scene_SY_1115))) * f64(scene_sn_1327))));
let scene_T_1337:f64=Math.max(1.0,round(scene_th2_1331));let scene_d_1339:f64=(scene_back_1284?1.0:0.0);let scene_lit_1341:bool=(cos(scene_th_1325) < f64(0.3));
{let scene_i_1343:f64=0.0;for(;(scene_i_1343 < f64(scene_T_1337));scene_i_1343++){let scene_c_1345:f64=((scene_i_1343 == 0.0)?scene_L_1298($get6908(scene_C_1280,(f64(((scene_lit_1341?6.0:5.0))) - f64(scene_d_1339)))):(($logical6909=(scene_i_1343 == (f64(scene_T_1337) - f64(1.0))),$logical6909?(scene_T_1337 > f64(2.0)):false)?$get6910(scene_C_1280,1.0):scene_L_1298($get6911(scene_C_1280,(f64((((scene_i_1343 == 1.0)?4.0:3.0))) - f64(scene_d_1339))))));
scene_p_1279.blend(scene_x_1333,(f64((f64(scene_y_1335) - f64((f64(scene_T_1337) / f64(2.0))))) + f64(scene_i_1343)),scene_c_1345,(f64(((f64(0.55) + f64((f64(0.35) * f64(((f64(1.0) - f64(scene_k_1329))))))))) * f64(((scene_back_1284?0.75:1.0)))));}}}}}}}
function scene_fn1302(scene_c_1303:f64=NaN):f64{return mix(scene_c_1303,$get6912(scene_C_1280,7.0),(f64(scene_flash_1285) * f64(0.6)));
return NaN;}
function scene_debris_1105($arg0:Writer=changetype<Writer>(0),scene_C_1357:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),scene_g_1359:Record1140=changetype<Record1140>(0),scene_t_1360:f64=NaN,scene_seed_1361:f64=NaN,$arg6:bool=false,$arg7:Array<f64>=changetype<Array<f64>>(0)):void{scene_p_1356=$arg0;scene_L_1358=$arg2;scene_back_1362=$arg6;scene_S_1363=$arg7;const $bind6913:Record1140=scene_g_1359;scene_FH_1366=$bind6913.v_FH;scene_ax_1368=$bind6913.v_ax;scene_rad_1370=$bind6913.v_rad;
$cycle6914(scene_t_1360,2.0,24.0,scene_seed_1361,scene_fn1374,scene_fn1382);}
function scene_fn1374(scene_q_1375:Rng=changetype<Rng>(0)):f64{return scene_q_1375.range(1.3,1.95);
return NaN;}
function scene_fn1382(scene_age_1383:f64=NaN,scene_life_1384:f64=NaN,scene_R_1385:Rng=changetype<Rng>(0),scene_i_1386:f64=NaN):void{let scene_k_1388:f64=(f64(scene_age_1383) / f64(scene_life_1384));let scene_sk_1390:f64=scene_R_1385.range(0.15,0.3);let scene_q_1392:f64=clamp((f64(((f64(scene_k_1388) - f64(scene_sk_1390)))) / f64(((f64(1.0) - f64(scene_sk_1390))))));let scene_u_1394:f64=lerp(0.03,0.98,pow(scene_q_1392,0.85));
let scene_th_1396:f64=(f64(scene_R_1385.range(0.0,TAU)) + f64((f64((f64(scene_R_1385.range(2.0,3.2)) * f64(TAU))) * f64(scene_k_1388))));let scene_sn_1398:f64=sin(scene_th_1396);
if(((scene_sn_1398 > f64(0.0)) == scene_back_1362))return;
let scene_fling_1400:f64=smooth(0.78,1.0,scene_q_1392);let scene_inward_1402:f64=(f64(1.0) - f64(smooth(0.0,scene_sk_1390,scene_k_1388)));let scene_far_1404:f64=scene_R_1385.range(26.0,44.0);
let scene_rr_1406:f64=lerp(Math.min(68.0,(f64((f64(scene_rad_1370(scene_u_1394)) * f64(((f64(1.12) + f64((f64(scene_fling_1400) * f64(1.1)))))))) + f64(scene_R_1385.range(2.0,7.0)))),scene_far_1404,scene_inward_1402);let scene_x_1408:f64=(f64(scene_ax_1368(scene_u_1394)) + f64((f64(scene_rr_1406) * f64(cos(scene_th_1396)))));let scene_y_1410:f64=Math.min(-(1.0),(f64((f64((f64(-(scene_u_1394)) * f64(scene_FH_1366))) + f64((f64((f64(scene_rr_1406) * f64(scene_SY_1115))) * f64(scene_sn_1398))))) - f64((f64(scene_fling_1400) * f64(8.0)))));
let scene_a_1412:f64=(f64(Math.min(1.0,(f64(scene_k_1388) * f64(8.0)))) * f64(((f64(1.0) - f64(smooth(0.85,1.0,scene_k_1388))))));let scene_kind_1414:f64=scene_R_1385.next();let scene_spin_1416:f64=(f64(scene_R_1385.range(-(14.0),14.0)) * f64(scene_age_1383));let scene_dk_1418:f64=(scene_back_1362?1.0:0.0);
if((scene_kind_1414 < f64(0.62))){let scene_o_1420:f64=((scene_R_1385.next() < f64(0.5))?0.0:4.0);let scene_pal_1422:Array<f64>=[$get6915(scene_L_1358,scene_o_1420),$get6916(scene_L_1358,(f64(scene_o_1420) + f64(1.0))),$get6917(scene_L_1358,(f64((f64(scene_o_1420) + f64(2.0))) - f64(scene_dk_1418))),$get6918(scene_L_1358,(f64((f64(scene_o_1420) + f64(3.0))) - f64(scene_dk_1418)))];
shared_drawLeaf_840(scene_p_1356,scene_x_1408,scene_y_1410,scene_R_1385.range(6.0,9.0),scene_R_1385.range(1.8,2.6),scene_spin_1416,(f64(scene_age_1383) * f64(scene_R_1385.range(5.0,10.0))),scene_pal_1422,scene_a_1412);}else if((scene_kind_1414 < f64(0.8))){let scene_ca_1424:f64=(f64(cos(scene_spin_1416)) * f64(2.5));let scene_sa_1426:f64=(f64(sin(scene_spin_1416)) * f64(2.5));
scene_p_1356.line((f64(scene_x_1408) - f64(scene_ca_1424)),(f64(scene_y_1410) - f64(scene_sa_1426)),(f64(scene_x_1408) + f64(scene_ca_1424)),(f64(scene_y_1410) + f64(scene_sa_1426)),(scene_back_1362?$get6919(scene_L_1358,0.0):$get6920(scene_L_1358,1.0)),scene_a_1412);
scene_p_1356.dot((f64(scene_x_1408) + f64(scene_ca_1424)),(f64(scene_y_1410) + f64(scene_sa_1426)),$get6921(scene_L_1358,2.0),scene_a_1412);}else shared_drawRock_838(scene_p_1356,scene_x_1408,scene_y_1410,scene_R_1385.range(1.6,2.6),scene_spin_1416,shared_stoneShape_836(scene_R_1385,5.0),scene_S_1363,scene_a_1412);}
function scene_skirt_1107($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_g_1437:Record1140=changetype<Record1140>(0),scene_t_1438:f64=NaN,scene_seed_1439:f64=NaN,$arg5:bool=false):void{scene_p_1435=$arg0;scene_D_1436=$arg1;scene_back_1440=$arg5;scene_cx0_1442=scene_g_1437.v_ax(0.0);
$cycle6922(scene_t_1438,2.0,40.0,scene_seed_1439,scene_fn1446,scene_fn1453);
if(scene_back_1440)return;
$cycle6923(scene_t_1438,2.0,16.0,(f64(scene_seed_1439) + f64(7.0)),scene_fn1476,scene_fn1483);
{let scene_j_1496:f64=0.0;for(;(scene_j_1496 < f64(7.0));scene_j_1496++){let scene_R_1498:Rng=rng((f64(scene_seed_1439) + f64(3.0)),scene_j_1496);let scene_rr_1500:f64=scene_R_1498.range(12.0,28.0);let scene_th0_1502:f64=(f64(scene_R_1498.range(0.0,TAU)) + f64((f64(((f64((f64(TAU) * f64(3.0))) * f64(scene_t_1438)))) / f64(2.0))));let scene_span_1504:f64=scene_R_1498.range(0.5,1.1);
{let scene_s_1506:f64=0.0;for(;(scene_s_1506 < f64(scene_span_1504));(scene_s_1506 += (f64(0.6) / f64(scene_rr_1500)))){let scene_th_1508:f64=(f64(scene_th0_1502) - f64(scene_s_1506));
scene_p_1435.dot((f64(scene_cx0_1442) + f64((f64(scene_rr_1500) * f64(cos(scene_th_1508))))),(f64(0.5) + f64((f64((f64(scene_rr_1500) * f64(0.18))) * f64(sin(scene_th_1508))))),$get6924(scene_D_1436,((scene_s_1506 < f64((f64(scene_span_1504) * f64(0.4))))?3.0:2.0)),(f64(1.0) - f64((f64(scene_s_1506) / f64(scene_span_1504)))));}}}}}
function scene_fn1446(scene_q_1447:Rng=changetype<Rng>(0)):f64{return scene_q_1447.range(0.7,1.3);
return NaN;}
function scene_fn1453(scene_age_1454:f64=NaN,scene_life_1455:f64=NaN,scene_R_1456:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1458:f64=(f64(scene_age_1454) / f64(scene_life_1455));let scene_th_1460:f64=(f64(scene_R_1456.range(0.0,TAU)) + f64((f64(scene_R_1456.range(5.0,9.0)) * f64(scene_age_1454))));let scene_sn_1462:f64=sin(scene_th_1460);
if(((scene_sn_1462 > f64(0.0)) == scene_back_1440))return;
let scene_rr_1464:f64=(f64(4.0) + f64((f64(scene_k_1458) * f64(scene_R_1456.range(14.0,28.0)))));let scene_x_1466:f64=(f64(scene_cx0_1442) + f64((f64(scene_rr_1464) * f64(cos(scene_th_1460)))));let scene_y_1468:f64=(f64((f64(-(1.5)) - f64((f64(scene_k_1458) * f64(scene_R_1456.range(4.0,16.0)))))) + f64((f64((f64(scene_rr_1464) * f64(0.3))) * f64(scene_sn_1462))));let scene_s_1470:f64=(f64(scene_R_1456.range(3.0,6.0)) * f64(((f64(0.6) + f64((f64(0.8) * f64(scene_k_1458)))))));
let scene_a_1472:f64=(f64((f64(Math.min(1.0,(f64(scene_k_1458) * f64(6.0)))) * f64(((f64(1.0) - f64(scene_k_1458)))))) * f64(0.6));
scene_p_1435.disc(scene_x_1466,(f64(scene_y_1468) + f64((f64(scene_s_1470) * f64(0.2)))),scene_s_1470,$get6925(scene_D_1436,(scene_back_1440?1.0:2.0)),scene_a_1472);
scene_p_1435.disc((f64(scene_x_1466) - f64((f64(scene_s_1470) * f64(0.2)))),(f64(scene_y_1468) - f64((f64(scene_s_1470) * f64(0.3)))),(f64(scene_s_1470) * f64(0.55)),$get6926(scene_D_1436,(scene_back_1440?2.0:3.0)),(f64(scene_a_1472) * f64(0.8)));}
function scene_fn1476(scene_q_1477:Rng=changetype<Rng>(0)):f64{return scene_q_1477.range(0.35,0.6);
return NaN;}
function scene_fn1483(scene_age_1484:f64=NaN,scene_life_1485:f64=NaN,scene_R_1486:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_th_1488:f64=scene_R_1486.range(0.0,TAU);let scene_v_1490:f64=scene_R_1486.range(25.0,55.0);let scene_x_1492:f64=(f64(scene_cx0_1442) + f64((f64(cos(scene_th_1488)) * f64(((f64(4.0) + f64((f64(scene_v_1490) * f64(scene_age_1484)))))))));let scene_y_1494:f64=(f64((f64((f64(sin(scene_th_1488)) * f64(2.0))) - f64((f64(scene_R_1486.range(40.0,80.0)) * f64(scene_age_1484))))) + f64((f64((f64(260.0) * f64(scene_age_1484))) * f64(scene_age_1484))));
if((scene_y_1494 < f64(0.5)))scene_p_1435.dot(scene_x_1492,Math.min(0.0,scene_y_1494),((scene_R_1486.next() < f64(0.5))?$get6927(scene_D_1436,3.0):$get6928(scene_D_1436,4.0)),(f64(1.0) - f64((f64(scene_age_1484) / f64(scene_life_1485)))));}
function scene_flashAt_1109(scene_t_1513:f64=NaN):f64{let scene_q_1515:f64=(f64(scene_t_1513) / f64(2.0));
return (f64(Math.max(0.0,(f64(1.0) - f64((f64(Math.abs((f64(scene_q_1515) - f64(0.62)))) / f64(0.025)))))) + f64((f64(0.6) * f64(Math.max(0.0,(f64(1.0) - f64((f64(Math.abs((f64(scene_q_1515) - f64(0.69)))) / f64(0.015)))))))));
return NaN;}
function scene_drawBack_1111(scene_p_1521:Writer=changetype<Writer>(0),scene_t_1522:f64=NaN,scene_o_1523:Record1116=changetype<Record1116>(0)):void{let scene_C_1525:Array<f64>=fit(scene_o_1523.v_palette,8.0);let scene_D_1527:Array<f64>=fit(scene_o_1523.v_dust,5.0);let scene_g_1529:Record1140=scene_geo_1095(scene_o_1523,scene_t_1522);let scene_f_1531:f64=scene_flashAt_1109(scene_t_1522);
scene_skirt_1107(scene_p_1521,scene_D_1527,scene_g_1529,scene_t_1522,(f64((f64(scene_o_1523.v_seed) * f64(5.0))) + f64(1.0)),true);
scene_crown_1103(scene_p_1521,scene_C_1525,scene_g_1529,scene_t_1522,(f64((f64(scene_o_1523.v_seed) * f64(7.0))) + f64(2.0)),true,scene_f_1531);
scene_bands_1099(scene_p_1521,scene_C_1525,scene_g_1529,scene_t_1522,(f64((f64(scene_o_1523.v_seed) * f64(3.0))) + f64(5.0)),true);
scene_debris_1105(scene_p_1521,scene_C_1525,fit(scene_o_1523.v_leaves,8.0),scene_g_1529,scene_t_1522,(f64((f64(scene_o_1523.v_seed) * f64(11.0))) + f64(3.0)),true,scene_C_1525);
scene_body_1097(scene_p_1521,scene_C_1525,scene_D_1527,scene_g_1529,scene_t_1522,scene_o_1523.v_seed);}
function scene_draw_1113(scene_p_1537:Writer=changetype<Writer>(0),scene_t_1538:f64=NaN,scene_o_1539:Record1116=changetype<Record1116>(0)):void{let scene_C_1541:Array<f64>=fit(scene_o_1539.v_palette,8.0);let scene_D_1543:Array<f64>=fit(scene_o_1539.v_dust,5.0);let scene_g_1545:Record1140=scene_geo_1095(scene_o_1539,scene_t_1538);let scene_f_1547:f64=scene_flashAt_1109(scene_t_1538);let scene_cx_1549:f64=scene_g_1545.v_ax(1.0);
scene_bands_1099(scene_p_1537,scene_C_1541,scene_g_1545,scene_t_1538,(f64((f64(scene_o_1539.v_seed) * f64(3.0))) + f64(5.0)),false);
scene_crown_1103(scene_p_1537,scene_C_1541,scene_g_1545,scene_t_1538,(f64((f64(scene_o_1539.v_seed) * f64(7.0))) + f64(2.0)),false,scene_f_1547);
scene_skirt_1107(scene_p_1537,scene_D_1543,scene_g_1545,scene_t_1538,(f64((f64(scene_o_1539.v_seed) * f64(5.0))) + f64(1.0)),false);
scene_debris_1105(scene_p_1537,scene_C_1541,fit(scene_o_1539.v_leaves,8.0),scene_g_1545,scene_t_1538,(f64((f64(scene_o_1539.v_seed) * f64(11.0))) + f64(3.0)),false,scene_C_1541);
scene_p_1537.glowLine(scene_g_1545.v_ax(0.1),(f64(-(scene_g_1545.v_FH)) * f64(0.1)),scene_cx_1549,(f64(-(scene_g_1545.v_FH)) * f64(0.9)),26.0,$get6929(scene_C_1541,5.0),0.08);
scene_p_1537.glow(scene_g_1545.v_ax(0.0),-(2.0),30.0,$get6930(scene_D_1543,3.0),0.12);
if((scene_f_1547 > f64(0.05))){let scene_R_1551:Rng=rng(scene_o_1539.v_seed,99.0,Math.floor((f64((f64(scene_t_1538) / f64(2.0))) * f64(7.0))));let scene_path_1553:Array<Array<f64>|null>=shape_bolt_459(scene_R_1551,(f64(scene_cx_1549) - f64(18.0)),(f64(-(scene_g_1545.v_FH)) - f64(6.0)),(f64(scene_cx_1549) + f64(16.0)),(f64(-(scene_g_1545.v_FH)) + f64(2.0)),$object6931(0.3,3.0));
scene_p_1537.polyline(changetype<Array<Array<f64>>>(scene_path_1553),((scene_f_1547 > f64(0.6))?WHITE:$get6932(scene_C_1541,7.0)),Math.min(1.0,(f64(scene_f_1547) * f64(1.5))));
scene_p_1537.glow(scene_cx_1549,(f64(-(scene_g_1545.v_FH)) - f64(2.0)),70.0,$get6933(scene_C_1541,7.0),(f64(0.45) * f64(scene_f_1547)));}}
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
let support_PF_615:Record2126=$object6934(1.0,2.0,4.0);
let support_B_617:Record2138=$object6935(0.0,1.0,2.0);
let shared_LX_861:f64=-(0.6);let shared_LY_863:f64=-(0.8);
let shared_inPoly_865:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn871;
let shared_MASK_892:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_894:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_896:f64=400.0;let shared_RL_898:Float32Array=new Float32Array(i32(shared_ROWS_896));let shared_RR_900:Float32Array=new Float32Array(i32(shared_ROWS_896));let shared_RU_902:Float32Array=new Float32Array(i32(shared_ROWS_896));
let scene_SY_1115:f64=0.28;
function $array6789(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6790():Record473{const r=new Record473();return r;}
function $get6792(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6793(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6795(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6799(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6800(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6801():Record514{const r=new Record514();return r;}
function $get6803(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6805(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6807(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6810(a0:f64):Record2049{const r=new Record2049();r.v_length=a0;return r;}
function $from6812(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6814(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6815(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6818(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6823():Record2969{const r=new Record2969();return r;}
function $array6824(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6837(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6839(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6844(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6845(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6846(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store6847(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get6848(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6850(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store6851(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get6855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6857(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6864(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6865(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6866(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6870(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6876(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6890(a0:f64,a1:f64,a2:((a0:f64)=>f64),a3:((a0:f64)=>f64)):Record1140{const r=new Record1140();r.v_FH=a0;r.v_ph=a1;r.v_ax=a2;r.v_rad=a3;return r;}
function $get6892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6894(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6895(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6910(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6911(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle6914(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get6915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6918(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle6922(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle6923(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get6924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6929(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6931(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $get6932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6934(a0:f64,a1:f64,a2:f64):Record2126{const r=new Record2126();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6935(a0:f64,a1:f64,a2:f64):Record2138{const r=new Record2138();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6937(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2183|null,a12:f64,a13:f64):Record2183|null{const r=new Record2183();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6939(a:Array<Record2183|null>,i:f64):Record2183|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2183>(0);}
function $array6946(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6949(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6950(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6951(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6953():Record2148{const r=new Record2148();return r;}

export function drawNative(time:f64):void{const o=new Record1116();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_dust=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_leaves=[f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35]))),f64(i32(u32(PARAM[36])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_1111(canvas,time%2,o);scene_draw_1113(canvas,time%2,o);}
