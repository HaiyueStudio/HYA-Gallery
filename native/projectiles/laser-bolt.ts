// Native port of projectiles/laser-bolt; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1424{v_length:f64=NaN;}
class Record2344{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record935{v_palette:Array<f64>=changetype<Array<f64>>(0);v_length:f64=NaN;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1558|null>=changetype<Array<Record1558|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1523=$object3571()){(this.v_list = []);
(this.v_ground = ($nullish3572=support_opts_625.v_ground,($nullish3572==null?(support_fn628):$nullish3572)));}
add(support_b_635:Record1558|null=changetype<Record1558>(0)):void{let support_life_637:f64=($nullish3554=support_b_635!.v_life,(isNaN($nullish3554)?1.0:$nullish3554));
this.v_list.push($object3555(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1558|null=$get3557(this.v_list,support_i_649);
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
if(($logical3559=($logical3558=(support_b_651!.v_g <= f64(0.0)),$logical3558?true:(support_b_651!.v_y < f64(support_floor_653))),$logical3559?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical3560=(support_b_651!.v_bounce > f64(0.0)),$logical3560?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items3561=this.v_list;for(let $i3562:i32=0;$i3562<$items3561.length;$i3562++){let support_b_663:Record1558|null=$items3561[$i3562];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array3564(((($nullish3565=support_b_663!.v_ramp,($nullish3565==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3565))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get3566(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get3567(support_R_673,(f64(support_n_675) - f64(1.0))):$get3568(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get3569(support_R_673,(f64(support_n_675) - f64(3.0))):$get3570(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1501{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1513{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1558{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1523{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3487:bool=false;
let $logical3496:f64=NaN;
let $logical3497:f64=NaN;
let $logical3516:bool=false;
let $nullish3524:f64=NaN;
let $nullish3525:f64=NaN;
let $logical3526:bool=false;
let $logical3527:bool=false;
let $logical3528:bool=false;
let $logical3529:bool=false;
let $logical3531:bool=false;
let $logical3533:bool=false;
let $logical3534:bool=false;
let $logical3543:bool=false;
let $logical3548:bool=false;
let $logical3549:bool=false;
let $logical3550:bool=false;
let $nullish3554:f64=NaN;
let $logical3558:bool=false;
let $logical3559:bool=false;
let $logical3560:bool=false;
let $nullish3563:Array<f64>=changetype<Array<f64>>(0);
let $nullish3565:Array<f64>=changetype<Array<f64>>(0);
let $nullish3572:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_left_881:f64=NaN;
let scene_fr_879:f64=NaN;
let scene_ph_877:f64=NaN;
let scene_L_871:f64=NaN;
let scene_C_869:Array<f64>=changetype<Array<f64>>(0);
let scene_p_865:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical3487=(numbers_t_415 <= f64(numbers_t0_416)),$logical3487?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3488((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object3489()):Array<Array<f64>|null>{const $bind3490:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind3490.v_jag)?0.22:$bind3490.v_jag);let shape_depth_485:f64=(isNaN($bind3490.v_depth)?5.0:$bind3490.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get3491(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind3493:Array<f64>|null=$get3492(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind3493![0];let shape_ay_498:f64=$bind3493![1];const $bind3495:Array<f64>|null=$get3494(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind3495![0];let shape_by_503:f64=$bind3495![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push3499(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical3496=shape_L_509,truth($logical3496)?$logical3496:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical3497=shape_L_509,truth($logical3497)?$logical3497:1.0)))))) * f64(shape_off_511))))],$get3498(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object3500()):Array<Array<Array<f64>|null>>{const $bind3501:Record514=$arg2;let shape_count_521:f64=(isNaN($bind3501.v_count)?3.0:$bind3501.v_count);let shape_len_523:f64=(isNaN($bind3501.v_len)?20.0:$bind3501.v_len);let shape_jag_525:f64=(isNaN($bind3501.v_jag)?0.3:$bind3501.v_jag);let shape_spread_527:f64=(isNaN($bind3501.v_spread)?0.9:$bind3501.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind3503:Array<f64>|null=$get3502(shape_path_519,shape_i_533);let shape_x_536:f64=$bind3503![0];let shape_y_538:f64=$bind3503![1];const $bind3505:Array<f64>|null=$get3504(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind3505![0];let shape_py_543:f64=$bind3505![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object3506(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from3511(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array3513((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get3514(support_R_707,(f64(support_n_709) - f64(2.0))):$get3515(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical3516=(support_r_739 <= f64(0.0)),$logical3516?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array3517((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get3518(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get3519(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get3520(support_R_750,(f64(support_n_752) - f64(3.0))):$get3521(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2344=$object3522()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array3523((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish3524=support_opts_786.v_a,(isNaN($nullish3524)?1.0:$nullish3524));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish3525=support_opts_786.v_glint,(isNaN($nullish3525)?-(1.0):$nullish3525));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical3529=($logical3527=($logical3526=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical3526?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical3527?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical3529?true:(($logical3528=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical3528?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get3530(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical3531=(support_glint_805 >= f64(0.0)),$logical3531?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get3532(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical3534=($logical3533=(support_u_816 >= f64(0.0)),$logical3533?(support_u_816 <= f64(1.0)):false),$logical3534?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_beat_F_836(shared_t_846:f64=NaN,shared_period_847:f64=NaN,shared_n_848:f64=NaN,shared_seed_849:f64=NaN,shared_life_850:((a0:Rng)=>f64)=changetype<((a0:Rng)=>f64)>(0),shared_fn_851:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)>(0)):void{{let shared_i_853:f64=0.0;for(;(shared_i_853 < f64(shared_n_848));shared_i_853++){let shared_L_855:f64=shared_life_850(rng(shared_seed_849,shared_i_853,911.0));
{let shared_age_857:f64=wrap((f64((f64(shared_t_846) - f64((f64(((f64(shared_i_853) * f64(shared_period_847)))) / f64(shared_n_848))))) + f64(1e-7)),shared_period_847);for(;(shared_age_857 < f64(shared_L_855));(shared_age_857 += shared_period_847))shared_fn_851(shared_age_857,shared_L_855,rng(shared_seed_849,shared_i_853),shared_i_853);}}}}
function scene_draw_859($arg0:Writer=changetype<Writer>(0),scene_t_866:f64=NaN,scene_o_867:Record935=changetype<Record935>(0)):void{scene_p_865=$arg0;scene_C_869=fit(scene_o_867.v_palette,8.0);scene_L_871=scene_o_867.v_length;let scene_S_873:f64=scene_o_867.v_seed;let scene_D_875:f64=0.5;scene_ph_877=(f64(scene_t_866) / f64(scene_D_875));scene_fr_879=Math.floor((f64((f64(scene_t_866) * f64(30.0))) + f64(0.000001)));
scene_left_881=(f64(-($get3535([108.0,16.0],0.0))) + f64(2.0));
shared_beat_F_836(scene_t_866,scene_D_875,14.0,scene_S_873,scene_fn885,scene_fn892);
scene_p_865.shade((f64(-(scene_L_871)) - f64(1.0)),-(5.0),4.0,6.0,scene_fn908);
{const $items3536=[0.0,Math.PI];for(let $i3537:i32=0;$i3537<$items3536.length;$i3537++){let scene_s_926:f64=$items3536[$i3537];{{let scene_d_928:f64=2.0;for(;(scene_d_928 < f64((f64(scene_L_871) * f64(0.7))));(scene_d_928 += 1.0)){let scene_a_930:f64=(f64((f64((f64(scene_d_928) * f64(0.45))) - f64((f64((f64(scene_ph_877) * f64(TAU))) * f64(3.0))))) + f64(scene_s_926));let scene_y_932:f64=(f64(0.5) + f64((f64(sin(scene_a_930)) * f64(((f64((f64(2.2) * f64(((f64(1.0) - f64((f64(scene_d_928) / f64(scene_L_871)))))))) + f64(0.6)))))));
if((cos(scene_a_930) > f64(0.3)))scene_p_865.dot(-(scene_d_928),scene_y_932,((cos(scene_a_930) > f64(0.8))?WHITE:$get3538(scene_C_869,6.0)));}}}}}
let scene_g_934:f64=(f64(0.75) + f64((f64(0.25) * f64(sin((f64((f64(scene_ph_877) * f64(TAU))) * f64(2.0)))))));
sparkle(scene_p_865,1.0,0.5,(f64(3.0) + f64(round((f64(scene_g_934) * f64(2.0))))),$get3539(scene_C_869,6.0),$get3540(scene_C_869,4.0),0.5);
scene_p_865.glowLine(1.0,0.5,-(scene_L_871),0.5,9.0,$get3541(scene_C_869,3.0),0.4);
scene_p_865.glow(-(2.0),0.5,20.0,$get3542(scene_C_869,3.0),(f64(0.5) * f64(scene_g_934)));
scene_p_865.glow(1.0,0.5,6.0,WHITE,0.25);}
function scene_fn885(scene_r_886:Rng=changetype<Rng>(0)):f64{return scene_r_886.range(0.18,0.3);
return NaN;}
function scene_fn892(scene_age_893:f64=NaN,scene_life_894:f64=NaN,scene_r_895:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_897:f64=(f64(scene_age_893) / f64(scene_life_894));let scene_x0_899:f64=(f64((f64(-(scene_L_871)) * f64(0.8))) - f64((f64(scene_age_893) * f64(scene_r_895.range(150.0,230.0)))));let scene_len_901:f64=(f64(scene_r_895.range(3.0,7.0)) * f64(((f64(1.0) - f64((f64(scene_k_897) * f64(0.5)))))));let scene_y_903:f64=(f64((f64(0.5) + f64((f64(sin((f64((f64(scene_x0_899) * f64(0.25))) + f64((f64((f64(scene_ph_877) * f64(TAU))) * f64(2.0)))))) * f64(((f64(0.5) + f64((f64(scene_k_897) * f64(1.5)))))))))) + f64((f64(scene_r_895.range(-(0.6),0.6)) * f64(scene_k_897))));
if(($logical3543=((f64(scene_x0_899) - f64(scene_len_901)) < f64(scene_left_881)),$logical3543?true:(rand(scene_fr_879,scene_r_895.int(0.0,999.0)) < f64((f64(scene_k_897) * f64(0.5))))))return;
scene_p_865.line(scene_x0_899,scene_y_903,(f64(scene_x0_899) - f64(scene_len_901)),scene_y_903,((scene_k_897 < f64(0.3))?$get3544(scene_C_869,5.0):((scene_k_897 < f64(0.6))?$get3545(scene_C_869,4.0):$get3546(scene_C_869,3.0))));
if((scene_k_897 < f64(0.4)))scene_p_865.glow((f64(scene_x0_899) - f64((f64(scene_len_901) / f64(2.0)))),scene_y_903,4.0,$get3547(scene_C_869,4.0),(f64(0.3) * f64(((f64(1.0) - f64(scene_k_897))))));}
function scene_fn908(scene_x_909:f64=NaN,scene_y_910:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_912:f64=(f64(-(scene_x_909)) + f64(3.0));let scene_u_914:f64=(f64(scene_d_912) / f64(((f64(scene_L_871) + f64(3.0)))));
if(($logical3548=(scene_u_914 < f64(0.0)),$logical3548?true:(scene_u_914 > f64(1.0))))return NaN;
let scene_head_916:f64=((scene_d_912 < f64(3.0))?Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(((f64(((f64(3.0) - f64(scene_d_912)))) / f64(3.0))),2.0))))):1.0);
let scene_w_918:f64=(f64((f64(((f64((f64(3.4) * f64(pow((f64(1.0) - f64(scene_u_914)),0.9)))) + f64(0.5)))) * f64(scene_head_916))) * f64(((f64(1.0) + f64((f64(0.08) * f64(sin((f64((f64(scene_d_912) * f64(0.9))) - f64((f64((f64(scene_ph_877) * f64(TAU))) * f64(4.0))))))))))));let scene_v_920:f64=(f64(Math.abs((f64(scene_y_910) - f64(0.5)))) / f64(scene_w_918));
if((scene_v_920 > f64(1.2)))return NaN;
if(($logical3550=(scene_v_920 > f64(1.0)),$logical3550?(($logical3549=(scene_u_914 > f64(0.5)),$logical3549?true:(rand(Math.floor(scene_x_909),scene_fr_879) > f64(0.6)))):false))return NaN;
let scene_pulse_922:f64=(((f64(((f64((f64(((f64((f64(scene_d_912) * f64(0.05))) - f64((f64(scene_ph_877) * f64(3.0)))))) % f64(1.0))) + f64(1.0)))) % f64(1.0)) < f64(0.12))?1.0:0.0);
let scene_lvl_924:f64=((scene_v_920 < f64(0.22))?(((scene_u_914 < f64(0.6))?7.0:6.0)):((scene_v_920 < f64(0.45))?(f64(6.0) - f64((((scene_u_914 > f64(0.5))?1.0:0.0)))):((scene_v_920 < f64(0.72))?4.0:((scene_v_920 <= f64(1.0))?3.0:2.0))));
return $get3551(scene_C_869,Math.min(7.0,(f64(scene_lvl_924) + f64((((scene_v_920 < f64(0.72))?scene_pulse_922:0.0))))));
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
let support_PF_615:Record1501=$object3552(1.0,2.0,4.0);
let support_B_617:Record1513=$object3553(0.0,1.0,2.0);
function $array3488(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3489():Record473{const r=new Record473();return r;}
function $get3491(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3492(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3494(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3498(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push3499(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3500():Record514{const r=new Record514();return r;}
function $get3502(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3504(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object3506(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3509(a0:f64):Record1424{const r=new Record1424();r.v_length=a0;return r;}
function $from3511(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3513(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3517(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3518(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3519(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3520(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3521(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3522():Record2344{const r=new Record2344();return r;}
function $array3523(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3530(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3535(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3552(a0:f64,a1:f64,a2:f64):Record1501{const r=new Record1501();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3553(a0:f64,a1:f64,a2:f64):Record1513{const r=new Record1513();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3555(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1558|null,a12:f64,a13:f64):Record1558|null{const r=new Record1558();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3557(a:Array<Record1558|null>,i:f64):Record1558|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1558>(0);}
function $array3564(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3566(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3567(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3568(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3569(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3571():Record1523{const r=new Record1523();return r;}

export function drawNative(time:f64):void{const o=new Record935();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_length=PARAM[6];o.v_seed=PARAM[1];scene_draw_859(canvas,time%0.5,o);}
