// Native port of impacts/hit-flash; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1479{v_length:f64=NaN;}
class Record2399{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record987{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_lines:f64=NaN;v_side:f64=NaN;v_seed:f64=NaN;}
class Record2967{v_length:f64=NaN;}
class Record3000{v_a:f64=NaN;v_d:f64=NaN;v_len:f64=NaN;v_t0:f64=NaN;}
class Record3066{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record2802{v0:f64=NaN;v1:string="";}
class support_Class619{v_list:Array<Record1613|null>=changetype<Array<Record1613|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1578=$object3917()){(this.v_list = []);
(this.v_ground = ($nullish3918=support_opts_625.v_ground,($nullish3918==null?(support_fn628):$nullish3918)));}
add(support_b_635:Record1613|null=changetype<Record1613>(0)):void{let support_life_637:f64=($nullish3900=support_b_635!.v_life,(isNaN($nullish3900)?1.0:$nullish3900));
this.v_list.push($object3901(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1613|null=$get3903(this.v_list,support_i_649);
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
if(($logical3905=($logical3904=(support_b_651!.v_g <= f64(0.0)),$logical3904?true:(support_b_651!.v_y < f64(support_floor_653))),$logical3905?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical3906=(support_b_651!.v_bounce > f64(0.0)),$logical3906?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items3907=this.v_list;for(let $i3908:i32=0;$i3908<$items3907.length;$i3908++){let support_b_663:Record1613|null=$items3907[$i3908];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array3910(((($nullish3911=support_b_663!.v_ramp,($nullish3911==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3911))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get3912(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get3913(support_R_673,(f64(support_n_675) - f64(1.0))):$get3914(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get3915(support_R_673,(f64(support_n_675) - f64(3.0))):$get3916(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1556{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1568{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1613{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1578{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3806:bool=false;
let $logical3815:f64=NaN;
let $logical3816:f64=NaN;
let $logical3835:bool=false;
let $nullish3843:f64=NaN;
let $nullish3844:f64=NaN;
let $logical3845:bool=false;
let $logical3846:bool=false;
let $logical3847:bool=false;
let $logical3848:bool=false;
let $logical3850:bool=false;
let $logical3852:bool=false;
let $logical3853:bool=false;
let $logical3871:bool=false;
let $logical3882:bool=false;
let $logical3885:bool=false;
let $logical3890:bool=false;
let $nullish3900:f64=NaN;
let $logical3904:bool=false;
let $logical3905:bool=false;
let $logical3906:bool=false;
let $nullish3909:Array<f64>=changetype<Array<f64>>(0);
let $nullish3911:Array<f64>=changetype<Array<f64>>(0);
let $nullish3918:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_k_942:f64=NaN;
let scene_k_933:f64=NaN;
let scene_color_905:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_body_899:((a0:Writer,a1:((a0:f64)=>f64))=>void)=changetype<((a0:Writer,a1:((a0:f64)=>f64))=>void)>(0);
let scene_beat_889:(()=>string)=changetype<(()=>string)>(0);
let scene_t_887:f64=NaN;
let scene_lines_876:Array<Record3000>=changetype<Array<Record3000>>(0);
let scene_tints_870:Uint32Array=changetype<Uint32Array>(0);
let scene_reds_868:Uint32Array=changetype<Uint32Array>(0);
let scene_lights_866:Lights=changetype<Lights>(0);
let scene_hy_864:f64=NaN;
let scene_hx_862:f64=NaN;
let scene_cy_860:f64=NaN;
let scene_cx_858:f64=NaN;
let scene_PX_853:Uint32Array=changetype<Uint32Array>(0);
let scene_M_851:MaskBits=changetype<MaskBits>(0);
let scene_A_849:MaskActor=changetype<MaskActor>(0);
let scene_R_847:Rng=changetype<Rng>(0);
let scene_C_845:Array<f64>=changetype<Array<f64>>(0);
let scene_o_843:Record987=changetype<Record987>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical3806=(numbers_t_415 <= f64(numbers_t0_416)),$logical3806?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3807((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object3808()):Array<Array<f64>|null>{const $bind3809:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind3809.v_jag)?0.22:$bind3809.v_jag);let shape_depth_485:f64=(isNaN($bind3809.v_depth)?5.0:$bind3809.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get3810(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind3812:Array<f64>|null=$get3811(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind3812![0];let shape_ay_498:f64=$bind3812![1];const $bind3814:Array<f64>|null=$get3813(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind3814![0];let shape_by_503:f64=$bind3814![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push3818(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical3815=shape_L_509,truth($logical3815)?$logical3815:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical3816=shape_L_509,truth($logical3816)?$logical3816:1.0)))))) * f64(shape_off_511))))],$get3817(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object3819()):Array<Array<Array<f64>|null>>{const $bind3820:Record514=$arg2;let shape_count_521:f64=(isNaN($bind3820.v_count)?3.0:$bind3820.v_count);let shape_len_523:f64=(isNaN($bind3820.v_len)?20.0:$bind3820.v_len);let shape_jag_525:f64=(isNaN($bind3820.v_jag)?0.3:$bind3820.v_jag);let shape_spread_527:f64=(isNaN($bind3820.v_spread)?0.9:$bind3820.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind3822:Array<f64>|null=$get3821(shape_path_519,shape_i_533);let shape_x_536:f64=$bind3822![0];let shape_y_538:f64=$bind3822![1];const $bind3824:Array<f64>|null=$get3823(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind3824![0];let shape_py_543:f64=$bind3824![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object3825(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from3830(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array3832((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get3833(support_R_707,(f64(support_n_709) - f64(2.0))):$get3834(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical3835=(support_r_739 <= f64(0.0)),$logical3835?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array3836((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get3837(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get3838(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get3839(support_R_750,(f64(support_n_752) - f64(3.0))):$get3840(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2399=$object3841()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array3842((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish3843=support_opts_786.v_a,(isNaN($nullish3843)?1.0:$nullish3843));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish3844=support_opts_786.v_glint,(isNaN($nullish3844)?-(1.0):$nullish3844));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical3848=($logical3846=($logical3845=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical3845?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical3846?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical3848?true:(($logical3847=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical3847?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get3849(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical3850=(support_glint_805 >= f64(0.0)),$logical3850?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get3851(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical3853=($logical3852=(support_u_816 >= f64(0.0)),$logical3852?(support_u_816 <= f64(1.0)):false),$logical3853?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_create_836($arg0:Record987=changetype<Record987>(0)):Record3066{scene_o_843=$arg0;scene_C_845=fit(scene_o_843.v_palette,7.0);scene_R_847=new Rng(scene_o_843.v_seed);scene_A_849=scene_o_843.v_actor;scene_M_851=scene_A_849.mask;scene_PX_853=scene_A_849.pixels;let scene_S_855:f64=scene_o_843.v_side;
const $bind3854:Array<f64>=scene_A_849.chest;scene_cx_858=$bind3854[0];scene_cy_860=$bind3854[1];scene_hx_862=(f64(scene_cx_858) + f64((f64(scene_S_855) * f64(12.0))));scene_hy_864=(f64(scene_cy_860) - f64(5.0));
scene_lights_866=new Lights();
scene_lights_866.add(scene_hx_862,scene_hy_864,34.0,WHITE,0.6,0.1);
scene_lights_866.add(scene_cx_858,scene_cy_860,30.0,$get3855(scene_C_845,4.0),0.5,0.35);
scene_reds_868=new Uint32Array(i32(scene_PX_853.length));scene_tints_870=new Uint32Array(i32(scene_PX_853.length));
{let scene_i_872:f64=0.0;for(;(scene_i_872 < f64(scene_PX_853.length));scene_i_872++){if(!(truth($get3856(scene_PX_853,scene_i_872))))continue;
let scene_l_874:f64=luma(f64(i32(i64($get3857(scene_PX_853,scene_i_872)))|i32(i64(4278190080.0))));
$store3859(scene_reds_868,scene_i_872,$get3858(scene_C_845,clamp(round((f64(2.0) + f64((f64(scene_l_874) * f64(5.0))))),2.0,6.0)));
$store3862(scene_tints_870,scene_i_872,mix(f64(i32(i64($get3860(scene_PX_853,scene_i_872)))|i32(i64(4278190080.0))),$get3861(scene_C_845,4.0),0.55));}}
scene_lines_876=$from3865(scene_o_843.v_lines,scene_fn881);
scene_t_887=0.0;
scene_beat_889=scene_fn892;
scene_body_899=scene_fn903;
return $object3866(scene_fn916,scene_fn920);
return changetype<Record3066>(0);}
function scene_fn881(scene___882:f64=NaN,scene_i_883:f64=NaN):Record3000{let scene_a_885:f64=(f64((f64(-(Math.PI)) - f64(0.3))) + f64((f64(((f64(((f64(scene_i_883) + f64(scene_R_847.range(0.25,0.75))))) / f64(scene_o_843.v_lines)))) * f64(((f64(Math.PI) + f64(0.6)))))));
return $object3867(scene_a_885,scene_R_847.range(15.0,19.0),scene_R_847.range(6.0,9.0),scene_R_847.range(0.0,0.04));
return changetype<Record3000>(0);}
function scene_fn892():string{{const $items3868=scene_BEATS_838;for(let $i3869:i32=0;$i3869<$items3868.length;$i3869++){const $bind3870:Record2802=$items3868[$i3869];let scene_end_895:f64=$bind3870.v0;let scene_b_897:string=$bind3870.v1;if((scene_t_887 < f64(scene_end_895)))return scene_b_897;}}
return "";
return "";}
function scene_fn903(scene_p_904:Writer=changetype<Writer>(0),$arg1:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{scene_color_905=$arg1;return scene_p_904.maskColor(scene_M_851,scene_A_849.x,scene_A_849.y,scene_fn910);}
function scene_fn910(scene_mx_911:f64=NaN,scene_my_912:f64=NaN):f64{return scene_color_905((f64((f64(scene_my_912) * f64(scene_M_851.w))) + f64(scene_mx_911)));
return NaN;}
function scene_fn916(scene_dt_917:f64=NaN):void{(scene_t_887 += scene_dt_917);
scene_lights_866.update(scene_dt_917);}
function scene_fn920(scene_p_921:Writer=changetype<Writer>(0)):void{let scene_b_923:string=scene_beat_889();
if(($logical3871=(scene_b_923 == "white"),$logical3871?true:(scene_b_923 == "white2"))){scene_body_899(scene_p_921,scene_fn926);
scene_p_921.outline(scene_M_851,scene_A_849.x,scene_A_849.y,((scene_b_923 == "white")?$get3872(scene_C_845,6.0):$get3873(scene_C_845,5.0)));}else if((scene_b_923 == "red")){scene_body_899(scene_p_921,scene_fn930);
scene_p_921.outline(scene_M_851,scene_A_849.x,scene_A_849.y,$get3874(scene_C_845,5.0));}else if((scene_b_923 == "rim"))scene_p_921.outline(scene_M_851,scene_A_849.x,scene_A_849.y,WHITE);else if((scene_b_923 == "cool")){scene_k_933=(f64(1.0) - f64((f64(((f64(scene_t_887) - f64(0.158)))) / f64(((f64(0.36) - f64(0.158)))))));
scene_body_899(scene_p_921,scene_fn937);
if((scene_k_933 > f64(0.5)))scene_p_921.outline(scene_M_851,scene_A_849.x,scene_A_849.y,$get3875(scene_C_845,4.0),(f64(((f64(scene_k_933) - f64(0.5)))) * f64(2.0)));}
if((scene_t_887 < f64(0.07))){let scene_big_940:f64=((scene_t_887 < f64(0.035))?1.0:1.3);scene_k_942=((scene_t_887 < f64(0.035))?0.0:1.0);
{let scene_i_944:f64=0.0;for(;(scene_i_944 < f64(8.0));scene_i_944++){let scene_a_946:f64=(f64((f64(((f64(scene_i_944) / f64(8.0)))) * f64(TAU))) + f64(0.2));let scene_L_948:f64=(f64(((truth((f64(scene_i_944) % f64(2.0)))?4.0:9.0))) * f64(scene_big_940));
scene_p_921.lineFn((f64(scene_hx_862) + f64((f64((f64((f64(cos(scene_a_946)) * f64(scene_L_948))) * f64(0.45))) * f64(scene_k_942)))),(f64(scene_hy_864) + f64((f64((f64((f64(sin(scene_a_946)) * f64(scene_L_948))) * f64(0.45))) * f64(scene_k_942)))),(f64(scene_hx_862) + f64((f64(cos(scene_a_946)) * f64(scene_L_948)))),(f64(scene_hy_864) + f64((f64(sin(scene_a_946)) * f64(scene_L_948)))),scene_fn952);}}
if(!(truth(scene_k_942))){const $items3876=[[0.0,0.0],[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i3877:i32=0;$i3877<$items3876.length;$i3877++){const $bind3878:Array<f64>=$items3876[$i3877];let scene_dx_956:f64=$bind3878[0];let scene_dy_958:f64=$bind3878[1];scene_p_921.px((f64(scene_hx_862) + f64(scene_dx_956)),(f64(scene_hy_864) + f64(scene_dy_958)),WHITE);}}
scene_p_921.glow(scene_hx_862,scene_hy_864,14.0,$get3879(scene_C_845,6.0),(f64(0.5) * f64(((f64(1.0) - f64((f64(scene_t_887) / f64(0.07))))))));}
{const $items3880=scene_lines_876;for(let $i3881:i32=0;$i3881<$items3880.length;$i3881++){let scene_l_960:Record3000=$items3880[$i3881];{let scene_u_962:f64=(f64(((f64(scene_t_887) - f64(scene_l_960.v_t0)))) / f64(0.16));
if(($logical3882=(scene_u_962 < f64(0.0)),$logical3882?true:(scene_u_962 >= f64(1.0))))continue;
let scene_d0_964:f64=(f64(scene_l_960.v_d) - f64((f64(6.0) * f64(ease_outCubic(scene_u_962)))));let scene_L_966:f64=(f64(scene_l_960.v_len) * f64(((f64(1.0) - f64(scene_u_962)))));let scene_ca_968:f64=cos(scene_l_960.v_a);let scene_sa_970:f64=(f64(sin(scene_l_960.v_a)) * f64(1.15));
if((scene_L_966 < f64(1.0)))continue;
let scene_w_972:f64=(f64(((f64(2.8) - f64((f64(1.6) * f64(scene_u_962)))))) / f64(2.0));let scene_nx_974:f64=(f64(-(scene_sa_970)) * f64(scene_w_972));let scene_ny_976:f64=(f64(scene_ca_968) * f64(scene_w_972));let scene_ex_978:f64=(f64(scene_cx_858) + f64((f64(scene_ca_968) * f64(((f64(scene_d0_964) + f64(scene_L_966)))))));let scene_ey_980:f64=(f64(scene_cy_860) + f64((f64(scene_sa_970) * f64(((f64(scene_d0_964) + f64(scene_L_966)))))));let scene_px0_982:f64=(f64(scene_cx_858) + f64((f64(scene_ca_968) * f64(scene_d0_964))));let scene_py0_984:f64=(f64(scene_cy_860) + f64((f64(scene_sa_970) * f64(scene_d0_964))));
scene_p_921.poly(changetype<Array<Array<f64>>>([[(f64(scene_px0_982) - f64(scene_ca_968)),(f64(scene_py0_984) - f64(scene_sa_970))],[(f64((f64(scene_ex_978) + f64((f64(scene_nx_974) * f64(1.5))))) + f64(scene_ca_968)),(f64((f64(scene_ey_980) + f64((f64(scene_ny_976) * f64(1.5))))) + f64(scene_sa_970))],[(f64((f64(scene_ex_978) - f64((f64(scene_nx_974) * f64(1.5))))) + f64(scene_ca_968)),(f64((f64(scene_ey_980) - f64((f64(scene_ny_976) * f64(1.5))))) + f64(scene_sa_970))]]),$get3883(scene_C_845,3.0));
scene_p_921.poly(changetype<Array<Array<f64>>>([[scene_px0_982,scene_py0_984],[(f64(scene_ex_978) + f64(scene_nx_974)),(f64(scene_ey_980) + f64(scene_ny_976))],[(f64(scene_ex_978) - f64(scene_nx_974)),(f64(scene_ey_980) - f64(scene_ny_976))]]),((scene_u_962 < f64(0.5))?WHITE:$get3884(scene_C_845,6.0)));}}}
let scene_k_986:f64=exp((f64(-(scene_t_887)) / f64(0.08)));
if((scene_k_986 > f64(0.02)))scene_p_921.glow(scene_cx_858,scene_cy_860,26.0,(($logical3885=(scene_b_923 == "white"),$logical3885?true:(scene_b_923 == "white2"))?WHITE:$get3886(scene_C_845,5.0)),(f64(0.35) * f64(scene_k_986)));
scene_lights_866.draw();}
function scene_fn926($arg0:f64=NaN):f64{return WHITE;
return NaN;}
function scene_fn930(scene_i_931:f64=NaN):f64{return $get3887(scene_reds_868,scene_i_931);
return NaN;}
function scene_fn937(scene_i_938:f64=NaN):f64{return mix(f64(i32(i64($get3888(scene_PX_853,scene_i_938)))|i32(i64(4278190080.0))),$get3889(scene_tints_870,scene_i_938),scene_k_933);
return NaN;}
function scene_fn952(scene_u_953:f64=NaN):f64{return ((($logical3890=(scene_u_953 < f64(0.45)),$logical3890?!(truth(scene_k_942)):false)?WHITE:((scene_u_953 < f64(0.75))?$get3891(scene_C_845,6.0):$get3892(scene_C_845,4.0))));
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
let support_PF_615:Record1556=$object3893(1.0,2.0,4.0);
let support_B_617:Record1568=$object3894(0.0,1.0,2.0);
let scene_BEATS_838:Array<Record2802>=[$tuple3895(0.025,"white"),$tuple3896(0.058,"white2"),$tuple3897(0.125,"red"),$tuple3898(0.158,"rim"),$tuple3899(0.36,"cool")];
function $array3807(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3808():Record473{const r=new Record473();return r;}
function $get3810(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3811(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3813(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3817(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push3818(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3819():Record514{const r=new Record514();return r;}
function $get3821(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3823(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object3825(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3828(a0:f64):Record1479{const r=new Record1479();r.v_length=a0;return r;}
function $from3830(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3832(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3836(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3841():Record2399{const r=new Record2399();return r;}
function $array3842(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3851(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3856(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3857(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store3859(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get3860(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store3862(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $object3863(a0:f64):Record2967{const r=new Record2967();r.v_length=a0;return r;}
function $from3865(n:f64,cb:((a0:f64,a1:f64)=>Record3000)):Array<Record3000>{const out=new Array<Record3000>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object3866(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3066{const r=new Record3066();r.v_update=a0;r.v_draw=a1;return r;}
function $object3867(a0:f64,a1:f64,a2:f64,a3:f64):Record3000{const r=new Record3000();r.v_a=a0;r.v_d=a1;r.v_len=a2;r.v_t0=a3;return r;}
function $get3872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3874(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3875(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3883(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3887(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3888(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3889(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3893(a0:f64,a1:f64,a2:f64):Record1556{const r=new Record1556();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3894(a0:f64,a1:f64,a2:f64):Record1568{const r=new Record1568();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $tuple3895(a0:f64,a1:string):Record2802{const r=new Record2802();r.v0=a0;r.v1=a1;return r;}
function $tuple3896(a0:f64,a1:string):Record2802{const r=new Record2802();r.v0=a0;r.v1=a1;return r;}
function $tuple3897(a0:f64,a1:string):Record2802{const r=new Record2802();r.v0=a0;r.v1=a1;return r;}
function $tuple3898(a0:f64,a1:string):Record2802{const r=new Record2802();r.v0=a0;r.v1=a1;return r;}
function $tuple3899(a0:f64,a1:string):Record2802{const r=new Record2802();r.v0=a0;r.v1=a1;return r;}
function $object3901(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1613|null,a12:f64,a13:f64):Record1613|null{const r=new Record1613();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3903(a:Array<Record1613|null>,i:f64):Record1613|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1613>(0);}
function $array3910(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3917():Record1578{const r=new Record1578();return r;}
let savedFx:Record3066=changetype<Record3066>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record987();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_lines=PARAM[6];o.v_side=PARAM[7];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_836(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
