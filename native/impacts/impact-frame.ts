// Native port of impacts/impact-frame; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1459{v_length:f64=NaN;}
class Record2379{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2786{v_length:f64=NaN;}
class Record2802{v_a:f64=NaN;v_inner:f64=NaN;v_w:f64=NaN;}
class Record970{v_palette:Array<f64>=changetype<Array<f64>>(0);v_lines:f64=NaN;v_seed:f64=NaN;}
class Record3006{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1593|null>=changetype<Array<Record1593|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1558=$object3687()){(this.v_list = []);
(this.v_ground = ($nullish3688=support_opts_625.v_ground,($nullish3688==null?(support_fn628):$nullish3688)));}
add(support_b_635:Record1593|null=changetype<Record1593>(0)):void{let support_life_637:f64=($nullish3670=support_b_635!.v_life,(isNaN($nullish3670)?1.0:$nullish3670));
this.v_list.push($object3671(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1593|null=$get3673(this.v_list,support_i_649);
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
if(($logical3675=($logical3674=(support_b_651!.v_g <= f64(0.0)),$logical3674?true:(support_b_651!.v_y < f64(support_floor_653))),$logical3675?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical3676=(support_b_651!.v_bounce > f64(0.0)),$logical3676?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items3677=this.v_list;for(let $i3678:i32=0;$i3678<$items3677.length;$i3678++){let support_b_663:Record1593|null=$items3677[$i3678];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array3680(((($nullish3681=support_b_663!.v_ramp,($nullish3681==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3681))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get3682(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get3683(support_R_673,(f64(support_n_675) - f64(1.0))):$get3684(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get3685(support_R_673,(f64(support_n_675) - f64(3.0))):$get3686(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1536{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1548{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1593{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1558{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3600:bool=false;
let $logical3609:f64=NaN;
let $logical3610:f64=NaN;
let $logical3629:bool=false;
let $nullish3637:f64=NaN;
let $nullish3638:f64=NaN;
let $logical3639:bool=false;
let $logical3640:bool=false;
let $logical3641:bool=false;
let $logical3642:bool=false;
let $logical3644:bool=false;
let $logical3646:bool=false;
let $logical3647:bool=false;
let $logical3657:bool=false;
let $logical3661:bool=false;
let $logical3662:bool=false;
let $logical3663:bool=false;
let $logical3664:bool=false;
let $logical3666:bool=false;
let $nullish3670:f64=NaN;
let $logical3674:bool=false;
let $logical3675:bool=false;
let $logical3676:bool=false;
let $nullish3679:Array<f64>=changetype<Array<f64>>(0);
let $nullish3681:Array<f64>=changetype<Array<f64>>(0);
let $nullish3688:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_thin_930:f64=NaN;
let scene_reach_928:f64=NaN;
let scene_jy_926:f64=NaN;
let scene_jx_924:f64=NaN;
let scene_n_921:f64=NaN;
let scene_set_919:Array<Record2802|null>|null=changetype<Array<Record2802|null>>(0);
let scene_paper_917:f64=NaN;
let scene_ink_915:f64=NaN;
let scene_f_911:f64=NaN;
let scene_t_900:f64=NaN;
let scene_ph_898:Array<f64>=changetype<Array<f64>>(0);
let scene_jit_896:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_sets_894:Array<Array<Record2802|null>|null>=changetype<Array<Array<Record2802|null>|null>>(0);
let scene_y0_892:f64=NaN;
let scene_x0_890:f64=NaN;
let scene_H_883:f64=NaN;
let scene_W_881:f64=NaN;
let scene_PAPER_878:f64=NaN;
let scene_INK_876:f64=NaN;
let scene_n_847:f64=NaN;
let scene_R_846:Rng=changetype<Rng>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical3600=(numbers_t_415 <= f64(numbers_t0_416)),$logical3600?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3601((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object3602()):Array<Array<f64>|null>{const $bind3603:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind3603.v_jag)?0.22:$bind3603.v_jag);let shape_depth_485:f64=(isNaN($bind3603.v_depth)?5.0:$bind3603.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get3604(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind3606:Array<f64>|null=$get3605(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind3606![0];let shape_ay_498:f64=$bind3606![1];const $bind3608:Array<f64>|null=$get3607(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind3608![0];let shape_by_503:f64=$bind3608![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push3612(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical3609=shape_L_509,truth($logical3609)?$logical3609:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical3610=shape_L_509,truth($logical3610)?$logical3610:1.0)))))) * f64(shape_off_511))))],$get3611(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object3613()):Array<Array<Array<f64>|null>>{const $bind3614:Record514=$arg2;let shape_count_521:f64=(isNaN($bind3614.v_count)?3.0:$bind3614.v_count);let shape_len_523:f64=(isNaN($bind3614.v_len)?20.0:$bind3614.v_len);let shape_jag_525:f64=(isNaN($bind3614.v_jag)?0.3:$bind3614.v_jag);let shape_spread_527:f64=(isNaN($bind3614.v_spread)?0.9:$bind3614.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind3616:Array<f64>|null=$get3615(shape_path_519,shape_i_533);let shape_x_536:f64=$bind3616![0];let shape_y_538:f64=$bind3616![1];const $bind3618:Array<f64>|null=$get3617(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind3618![0];let shape_py_543:f64=$bind3618![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object3619(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from3624(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array3626((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get3627(support_R_707,(f64(support_n_709) - f64(2.0))):$get3628(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical3629=(support_r_739 <= f64(0.0)),$logical3629?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array3630((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get3631(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get3632(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get3633(support_R_750,(f64(support_n_752) - f64(3.0))):$get3634(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2379=$object3635()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array3636((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish3637=support_opts_786.v_a,(isNaN($nullish3637)?1.0:$nullish3637));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish3638=support_opts_786.v_glint,(isNaN($nullish3638)?-(1.0):$nullish3638));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical3642=($logical3640=($logical3639=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical3639?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical3640?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical3642?true:(($logical3641=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical3641?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get3643(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical3644=(support_glint_805 >= f64(0.0)),$logical3644?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get3645(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical3647=($logical3646=(support_u_816 >= f64(0.0)),$logical3646?(support_u_816 <= f64(1.0)):false),$logical3647?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_burst_836($arg0:Rng=changetype<Rng>(0),$arg1:f64=NaN):Array<Record2802|null>|null{scene_R_846=$arg0;scene_n_847=$arg1;return $from3650(scene_n_847,scene_fn852);
return changetype<Array<Record2802|null>>(0);}
function scene_fn852(scene___853:f64=NaN,scene_i_854:f64=NaN):Record2802|null{let scene_thick_856:bool=scene_R_846.chance(0.18);
return $object3651((f64(((f64(((f64(scene_i_854) + f64(scene_R_846.range(0.1,0.9))))) / f64(scene_n_847)))) * f64(TAU)),(scene_thick_856?scene_R_846.range(30.0,48.0):scene_R_846.range(18.0,70.0)),(scene_thick_856?scene_R_846.range(5.0,8.0):scene_R_846.range(1.2,3.6)));
return changetype<Record2802>(0);}
function scene_fn863(scene_a_864:f64=NaN,scene_ph_865:f64=NaN):f64{return (f64((f64((f64(10.0) + f64((f64(6.0) * f64(Math.abs(sin((f64((f64(scene_a_864) * f64(5.0))) + f64(scene_ph_865))))))))) + f64((f64(4.0) * f64(Math.abs(sin((f64((f64(scene_a_864) * f64(11.0))) + f64((f64(scene_ph_865) * f64(2.7))))))))))) + f64((f64(2.0) * f64(sin((f64((f64(scene_a_864) * f64(23.0))) + f64(scene_ph_865)))))));
return NaN;}
function scene_create_838(scene_o_870:Record970=changetype<Record970>(0)):Record3006{let scene_C_872:Array<f64>=fit(scene_o_870.v_palette,3.0);let scene_R_874:Rng=new Rng(scene_o_870.v_seed);scene_INK_876=$get3652(scene_C_872,0.0);scene_PAPER_878=$get3653(scene_C_872,2.0);
const $bind3654:Array<f64>=[320.0,180.0];scene_W_881=$bind3654[0];scene_H_883=$bind3654[1];const $bind3655:Array<f64>=[160.0,90.0];let scene_OX_886:f64=$bind3655[0];let scene_OY_888:f64=$bind3655[1];scene_x0_890=-(scene_OX_886);scene_y0_892=-(scene_OY_888);
scene_sets_894=[scene_burst_836(scene_R_874,scene_o_870.v_lines),scene_burst_836(scene_R_874,scene_o_870.v_lines)];scene_jit_896=[[round(scene_R_874.range(-(2.0),2.0)),round(scene_R_874.range(-(1.0),1.0))],[round(scene_R_874.range(-(2.0),2.0)),round(scene_R_874.range(-(1.0),1.0))]];
scene_ph_898=[scene_R_874.range(0.0,TAU),scene_R_874.range(0.0,TAU),scene_R_874.range(0.0,TAU),scene_R_874.range(0.0,TAU)];
scene_t_900=0.0;
return $object3656(scene_fn904,scene_fn908);
return changetype<Record3006>(0);}
function scene_fn904(scene_dt_905:f64=NaN):void{(scene_t_900 += scene_dt_905);}
function scene_fn908(scene_p_909:Writer=changetype<Writer>(0)):void{scene_f_911=Math.floor((f64((f64(scene_t_900) / f64(scene_FRAME_840))) + f64(0.000001)));
if((scene_f_911 >= f64(8.0)))return;
let scene_inv_913:bool=($logical3657=(scene_f_911 == 2.0),$logical3657?true:(scene_f_911 == 3.0));scene_ink_915=(scene_inv_913?scene_PAPER_878:scene_INK_876);scene_paper_917=(scene_inv_913?scene_INK_876:scene_PAPER_878);
scene_set_919=$get3658(scene_sets_894,(f64(scene_f_911) % f64(2.0)));scene_n_921=scene_set_919!.length;const $bind3660:Array<f64>|null=((scene_f_911 < f64(4.0))?$get3659(scene_jit_896,(f64(scene_f_911) % f64(2.0))):[0.0,0.0]);scene_jx_924=$bind3660![0];scene_jy_926=$bind3660![1];
scene_reach_928=((scene_f_911 < f64(4.0))?0.0:pow((f64(((f64(scene_f_911) - f64(3.0)))) / f64(4.5)),1.5));scene_thin_930=((scene_f_911 < f64(4.0))?1.0:(f64(1.0) - f64((f64(((f64(scene_f_911) - f64(3.0)))) / f64(5.5)))));
scene_p_909.shade(scene_x0_890,scene_y0_892,(f64(scene_x0_890) + f64(scene_W_881)),(f64(scene_y0_892) + f64(scene_H_883)),scene_fn935);}
function scene_fn935(scene_x_936:f64=NaN,scene_y_937:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_i_939:f64=Math.floor((f64(scene_x_936) - f64(scene_x0_890)));let scene_j_941:f64=Math.floor((f64(scene_y_937) - f64(scene_y0_892)));
if(($logical3663=($logical3662=($logical3661=(scene_i_939 < f64(0.0)),$logical3661?true:(scene_j_941 < f64(0.0))),$logical3662?true:(scene_i_939 >= f64(scene_W_881))),$logical3663?true:(scene_j_941 >= f64(scene_H_883))))return NaN;
let scene_X_943:f64=(f64((f64((f64(scene_x0_890) + f64(scene_i_939))) + f64(0.5))) - f64(scene_jx_924));let scene_Y_945:f64=(f64((f64((f64(scene_y0_892) + f64(scene_j_941))) + f64(0.5))) - f64(scene_jy_926));let scene_rho_947:f64=hypot(scene_X_943,(f64(scene_Y_945) * f64(1.35)));let scene_ang_949:f64=atan2((f64(scene_Y_945) * f64(1.35)),scene_X_943);
let scene_slot_951:f64=Math.floor((f64(((f64(((f64(((f64(scene_ang_949) % f64(TAU)))) + f64(TAU)))) % f64(TAU)))) / f64(((f64(TAU) / f64(scene_n_921))))));
let scene_line_953:bool=false;
{let scene_k_955:f64=-(1.0);for(;($logical3664=(scene_k_955 <= f64(1.0)),$logical3664?!(scene_line_953):false);scene_k_955++){let scene_l_957:Record2802|null=$get3665(scene_set_919,(f64(((f64((f64(scene_slot_951) + f64(scene_k_955))) + f64(scene_n_921)))) % f64(scene_n_921)));
let scene_d_959:f64=(f64(((f64(((f64(((f64(scene_ang_949) - f64(scene_l_957!.v_a)))) % f64(TAU)))) + f64(TAU)))) % f64(TAU));
if((scene_d_959 > f64(Math.PI)))(scene_d_959 = (f64(TAU) - f64(scene_d_959)));
let scene_inner_961:f64=(f64(scene_l_957!.v_inner) + f64((f64(scene_reach_928) * f64(150.0))));let scene_hw_963:f64=(f64((f64(scene_l_957!.v_w) * f64(clamp((f64(((f64(scene_rho_947) - f64(scene_inner_961)))) / f64(40.0)))))) * f64(scene_thin_930));
(scene_line_953 = ($logical3666=(scene_rho_947 > f64(scene_inner_961)),$logical3666?((f64(scene_d_959) * f64(scene_rho_947)) < f64(Math.max(0.5,scene_hw_963))):false));}}
let scene_v_965:f64=0.0;
if((scene_f_911 < f64(4.0))){let scene_r2_967:f64=hypot(scene_X_943,(f64(scene_Y_945) * f64(1.1)));let scene_core_969:f64=(f64(scene_spikes_858(atan2((f64(scene_Y_945) * f64(1.1)),scene_X_943),$get3667(scene_ph_898,scene_f_911))) * f64((((scene_f_911 == 0.0)?0.85:(f64(1.0) + f64((f64(scene_f_911) * f64(0.08))))))));
(scene_v_965 = ((scene_r2_967 < f64(scene_core_969))?(((scene_r2_967 < f64((f64(4.0) + f64(scene_f_911))))?2.0:1.0)):(scene_line_953?1.0:2.0)));}else (scene_v_965 = (scene_line_953?2.0:0.0));
return ((scene_v_965 == 1.0)?scene_ink_915:((scene_v_965 == 2.0)?(((scene_f_911 < f64(4.0))?scene_paper_917:scene_PAPER_878)):0.0));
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
let support_PF_615:Record1536=$object3668(1.0,2.0,4.0);
let support_B_617:Record1548=$object3669(0.0,1.0,2.0);
let scene_FRAME_840:f64=(f64(1.0) / f64(30.0));
let scene_spikes_858:((a0:f64,a1:f64)=>f64)=scene_fn863;
function $array3601(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3602():Record473{const r=new Record473();return r;}
function $get3604(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3605(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3607(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3611(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push3612(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3613():Record514{const r=new Record514();return r;}
function $get3615(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3617(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object3619(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3622(a0:f64):Record1459{const r=new Record1459();r.v_length=a0;return r;}
function $from3624(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3626(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3627(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3628(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3630(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3631(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3635():Record2379{const r=new Record2379();return r;}
function $array3636(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3643(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3645(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3648(a0:f64):Record2786{const r=new Record2786();r.v_length=a0;return r;}
function $from3650(n:f64,cb:((a0:f64,a1:f64)=>Record2802|null)):Array<Record2802|null>|null{const out=new Array<Record2802|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object3651(a0:f64,a1:f64,a2:f64):Record2802|null{const r=new Record2802();r.v_a=a0;r.v_inner=a1;r.v_w=a2;return r;}
function $get3652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3656(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3006{const r=new Record3006();r.v_update=a0;r.v_draw=a1;return r;}
function $get3658(a:Array<Array<Record2802|null>|null>,i:f64):Array<Record2802|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Record2802|null>>(0);}
function $get3659(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3665(a:Array<Record2802|null>|null,i:f64):Record2802|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2802>(0);}
function $get3667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3668(a0:f64,a1:f64,a2:f64):Record1536{const r=new Record1536();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3669(a0:f64,a1:f64,a2:f64):Record1548{const r=new Record1548();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3671(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1593|null,a12:f64,a13:f64):Record1593|null{const r=new Record1593();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3673(a:Array<Record1593|null>,i:f64):Record1593|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1593>(0);}
function $array3680(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3682(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3683(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3684(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3685(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3686(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3687():Record1558{const r=new Record1558();return r;}
let savedFx:Record3006=changetype<Record3006>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record970();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17])))];o.v_lines=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_838(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
