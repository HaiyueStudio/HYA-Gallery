// Native port of projectiles/arrow; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from "./../../complete/runtime";
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1457{v_length:f64=NaN;}
class Record2377{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record962{v_palette:Array<f64>=changetype<Array<f64>>(0);v_wood:Array<f64>=changetype<Array<f64>>(0);v_steel:Array<f64>=changetype<Array<f64>>(0);v_wind:f64=NaN;v_seed:f64=NaN;}
class Record3260{v_a:f64=NaN;v_A:f64=NaN;v_c:f64=NaN;v_C:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;}
class Record3294{v_L:f64=NaN;v_s:f64=NaN;v_S:f64=NaN;v_d:f64=NaN;v_D:f64=NaN;v_b:f64=NaN;v_W:f64=NaN;}
class support_Class619{v_list:Array<Record1591|null>=changetype<Array<Record1591|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1556=$object3653()){(this.v_list = []);
(this.v_ground = ($nullish3654=support_opts_625.v_ground,($nullish3654==null?(support_fn628):$nullish3654)));}
add(support_b_635:Record1591|null=changetype<Record1591>(0)):void{let support_life_637:f64=($nullish3636=support_b_635!.v_life,(isNaN($nullish3636)?1.0:$nullish3636));
this.v_list.push($object3637(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1591|null=$get3639(this.v_list,support_i_649);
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
if(($logical3641=($logical3640=(support_b_651!.v_g <= f64(0.0)),$logical3640?true:(support_b_651!.v_y < f64(support_floor_653))),$logical3641?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical3642=(support_b_651!.v_bounce > f64(0.0)),$logical3642?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items3643=this.v_list;for(let $i3644:i32=0;$i3644<$items3643.length;$i3644++){let support_b_663:Record1591|null=$items3643[$i3644];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array3646(((($nullish3647=support_b_663!.v_ramp,($nullish3647==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3647))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get3648(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get3649(support_R_673,(f64(support_n_675) - f64(1.0))):$get3650(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get3651(support_R_673,(f64(support_n_675) - f64(3.0))):$get3652(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1534{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1546{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1591{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1556{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3550:bool=false;
let $logical3559:f64=NaN;
let $logical3560:f64=NaN;
let $logical3579:bool=false;
let $nullish3587:f64=NaN;
let $nullish3588:f64=NaN;
let $logical3589:bool=false;
let $logical3590:bool=false;
let $logical3591:bool=false;
let $logical3592:bool=false;
let $logical3594:bool=false;
let $logical3596:bool=false;
let $logical3597:bool=false;
let $logical3633:bool=false;
let $nullish3636:f64=NaN;
let $logical3640:bool=false;
let $logical3641:bool=false;
let $logical3642:bool=false;
let $nullish3645:Array<f64>=changetype<Array<f64>>(0);
let $nullish3647:Array<f64>=changetype<Array<f64>>(0);
let $nullish3654:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_c_919:f64=NaN;
let scene_k_907:f64=NaN;
let scene_LEN_891:f64=NaN;
let scene_left_889:f64=NaN;
let scene_wind_879:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical3550=(numbers_t_415 <= f64(numbers_t0_416)),$logical3550?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3551((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object3552()):Array<Array<f64>|null>{const $bind3553:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind3553.v_jag)?0.22:$bind3553.v_jag);let shape_depth_485:f64=(isNaN($bind3553.v_depth)?5.0:$bind3553.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get3554(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind3556:Array<f64>|null=$get3555(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind3556![0];let shape_ay_498:f64=$bind3556![1];const $bind3558:Array<f64>|null=$get3557(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind3558![0];let shape_by_503:f64=$bind3558![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push3562(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical3559=shape_L_509,truth($logical3559)?$logical3559:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical3560=shape_L_509,truth($logical3560)?$logical3560:1.0)))))) * f64(shape_off_511))))],$get3561(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object3563()):Array<Array<Array<f64>|null>>{const $bind3564:Record514=$arg2;let shape_count_521:f64=(isNaN($bind3564.v_count)?3.0:$bind3564.v_count);let shape_len_523:f64=(isNaN($bind3564.v_len)?20.0:$bind3564.v_len);let shape_jag_525:f64=(isNaN($bind3564.v_jag)?0.3:$bind3564.v_jag);let shape_spread_527:f64=(isNaN($bind3564.v_spread)?0.9:$bind3564.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind3566:Array<f64>|null=$get3565(shape_path_519,shape_i_533);let shape_x_536:f64=$bind3566![0];let shape_y_538:f64=$bind3566![1];const $bind3568:Array<f64>|null=$get3567(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind3568![0];let shape_py_543:f64=$bind3568![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object3569(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from3574(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array3576((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get3577(support_R_707,(f64(support_n_709) - f64(2.0))):$get3578(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical3579=(support_r_739 <= f64(0.0)),$logical3579?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array3580((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get3581(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get3582(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get3583(support_R_750,(f64(support_n_752) - f64(3.0))):$get3584(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2377=$object3585()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array3586((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish3587=support_opts_786.v_a,(isNaN($nullish3587)?1.0:$nullish3587));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish3588=support_opts_786.v_glint,(isNaN($nullish3588)?-(1.0):$nullish3588));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical3592=($logical3590=($logical3589=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical3589?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical3590?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical3592?true:(($logical3591=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical3591?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get3593(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical3594=(support_glint_805 >= f64(0.0)),$logical3594?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get3595(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical3597=($logical3596=(support_u_816 >= f64(0.0)),$logical3596?(support_u_816 <= f64(1.0)):false),$logical3597?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_beat_F_836(shared_t_846:f64=NaN,shared_period_847:f64=NaN,shared_n_848:f64=NaN,shared_seed_849:f64=NaN,shared_life_850:((a0:Rng)=>f64)=changetype<((a0:Rng)=>f64)>(0),shared_fn_851:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)>(0)):void{{let shared_i_853:f64=0.0;for(;(shared_i_853 < f64(shared_n_848));shared_i_853++){let shared_L_855:f64=shared_life_850(rng(shared_seed_849,shared_i_853,911.0));
{let shared_age_857:f64=wrap((f64((f64(shared_t_846) - f64((f64(((f64(shared_i_853) * f64(shared_period_847)))) / f64(shared_n_848))))) + f64(1e-7)),shared_period_847);for(;(shared_age_857 < f64(shared_L_855));(shared_age_857 += shared_period_847))shared_fn_851(shared_age_857,shared_L_855,rng(shared_seed_849,shared_i_853),shared_i_853);}}}}
function scene_draw_859($arg0:Writer=changetype<Writer>(0),scene_t_870:f64=NaN,scene_o_871:Record962=changetype<Record962>(0)):void{scene_p_869=$arg0;let scene_PL_873:Array<f64>=fit(scene_o_871.v_palette,4.0);let scene_W_875:Array<f64>=fit(scene_o_871.v_wood,4.0);let scene_ST_877:Array<f64>=fit(scene_o_871.v_steel,4.0);scene_wind_879=hex(scene_o_871.v_wind);let scene_S_881:f64=scene_o_871.v_seed;let scene_D_883:f64=0.6;
let scene_fr_885:f64=Math.floor((f64((f64(scene_t_870) * f64(30.0))) + f64(0.000001)));let scene_ph_887:f64=(f64(scene_t_870) / f64(scene_D_883));scene_left_889=(f64(-($get3598([92.0,16.0],0.0))) + f64(2.0));scene_LEN_891=36.0;
shared_beat_F_836(scene_t_870,scene_D_883,9.0,scene_S_881,scene_fn895,scene_fn902);
shared_beat_F_836(scene_t_870,scene_D_883,6.0,(f64(scene_S_881) + f64(3.0)),scene_fn933,scene_fn940);
scene_p_869.line((f64(-(scene_LEN_891)) + f64(11.0)),0.0,-(7.0),0.0,$get3599(scene_W_875,2.0));
{let scene_x_957:f64=(f64(-(scene_LEN_891)) + f64(14.0));for(;(scene_x_957 < f64(-(8.0)));(scene_x_957 += 6.0))scene_p_869.px(scene_x_957,0.0,$get3600(scene_W_875,3.0));}
let scene_pose_959:Array<string>|null=$get3601(scene_FLETCH_863,Math.floor((f64(rand(scene_fr_885,scene_S_881)) * f64(3.0))));
$sprite3609(scene_p_869,scene_pose_959,$object3610($get3611(scene_PL_873,2.0),$get3612(scene_PL_873,3.0),$get3613(scene_PL_873,0.0),$get3614(scene_PL_873,1.0),$get3615(scene_W_875,1.0),$get3616(scene_W_875,0.0)),-(scene_LEN_891),-(3.0));
$sprite3624(scene_p_869,scene_HEAD_861,$object3625($get3626(scene_ST_877,3.0),$get3627(scene_ST_877,2.0),$get3628(scene_ST_877,2.0),$get3629(scene_ST_877,0.0),$get3630(scene_ST_877,1.0),$get3631(scene_W_875,0.0),WHITE),-(7.0),-(2.0));
let scene_g_961:f64=(f64(((f64(scene_ph_887) * f64(2.0)))) % f64(1.0));
if((scene_g_961 < f64(0.25)))sparkle(scene_p_869,(f64(-(5.0)) + f64((f64(scene_g_961) * f64(16.0)))),-(1.0),(f64(1.0) + f64(round((f64(2.0) * f64(sin((f64(((f64(scene_g_961) / f64(0.25)))) * f64(Math.PI)))))))),WHITE,$get3632(scene_ST_877,3.0),0.25);}
function scene_fn895(scene_r_896:Rng=changetype<Rng>(0)):f64{return scene_r_896.range(0.14,0.26);
return NaN;}
function scene_fn902(scene_age_903:f64=NaN,scene_life_904:f64=NaN,scene_r_905:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_k_907=(f64(scene_age_903) / f64(scene_life_904));let scene_top_909:f64=(scene_r_905.chance(0.5)?-(1.0):1.0);let scene_from_911:f64=(scene_r_905.chance(0.6)?-(3.0):(f64(-(scene_LEN_891)) + f64(6.0)));
let scene_x0_913:f64=(f64(scene_from_911) - f64((f64(scene_age_903) * f64(scene_r_905.range(160.0,240.0)))));let scene_len_915:f64=(f64(scene_r_905.range(8.0,16.0)) * f64(((f64(0.5) + f64(scene_k_907)))));let scene_y_917:f64=(f64(0.5) + f64((f64(scene_top_909) * f64(((f64(scene_r_905.range(3.0,5.0)) + f64((f64(scene_k_907) * f64(scene_r_905.range(1.0,2.5))))))))));
if(((f64(scene_x0_913) - f64(scene_len_915)) < f64(scene_left_889)))return;
scene_c_919=((scene_k_907 < f64(0.4))?scene_wind_879:mix(scene_wind_879,hex(-12573398.0),(f64(((f64(scene_k_907) - f64(0.4)))) * f64(1.2))));
scene_p_869.lineBoth(scene_x0_913,scene_y_917,(f64(scene_x0_913) - f64(scene_len_915)),scene_y_917,scene_fn923,scene_fn928);}
function scene_fn923(scene_u_924:f64=NaN):f64{return ((($logical3633=(scene_u_924 < f64(0.25)),$logical3633?(scene_k_907 < f64(0.4)):false)?mix(scene_wind_879,WHITE,0.5):scene_c_919));
return NaN;}
function scene_fn928(scene_u_929:f64=NaN):f64{return (((scene_u_929 < f64(0.65))?1.0:(f64(((f64(1.0) - f64(scene_u_929)))) / f64(0.35))));
return NaN;}
function scene_fn933(scene_r_934:Rng=changetype<Rng>(0)):f64{return scene_r_934.range(0.15,0.25);
return NaN;}
function scene_fn940(scene_age_941:f64=NaN,scene_life_942:f64=NaN,scene_r_943:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_945:f64=(f64(scene_age_941) / f64(scene_life_942));let scene_cx_947:f64=(f64((f64(-(scene_LEN_891)) - f64(2.0))) - f64((f64(scene_age_941) * f64(scene_r_943.range(100.0,150.0)))));let scene_cy_949:f64=(f64(0.5) + f64((f64(scene_r_943.sign()) * f64(scene_r_943.range(2.0,4.0)))));let scene_a_951:f64=(f64((f64(scene_age_941) * f64(30.0))) + f64(scene_r_943.range(0.0,TAU)));let scene_rr_953:f64=(f64(1.2) + f64((f64(scene_k_945) * f64(1.5))));
if((scene_cx_947 < f64((f64(scene_left_889) + f64(4.0)))))return;
{let scene_i_955:f64=0.0;for(;(scene_i_955 < f64(4.0));scene_i_955++)scene_p_869.dot((f64(scene_cx_947) + f64((f64(cos((f64(scene_a_951) + f64((f64(scene_i_955) * f64(0.5)))))) * f64(scene_rr_953)))),(f64(scene_cy_949) + f64((f64(sin((f64(scene_a_951) + f64((f64(scene_i_955) * f64(0.5)))))) * f64(scene_rr_953)))),scene_wind_879,(f64(((f64(1.0) - f64(scene_k_945)))) * f64(((f64(1.0) - f64((f64(scene_i_955) * f64(0.2))))))));}}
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
let support_PF_615:Record1534=$object3634(1.0,2.0,4.0);
let support_B_617:Record1546=$object3635(0.0,1.0,2.0);
let scene_HEAD_861:Array<string>=["..LL....","..sLLL..","bbsSSSSW","..dDDD..","..DD...."];
let scene_FLETCH_863:Array<Array<string>|null>=[["AAa.........",".aAAa.......","..aaAAa.....","nkkkkkkkkkkk","..cCCc......",".cCCc.......","CCc........."],[".AAa........","..aAAa......","..aaAAAa....","nkkkkkkkkkkk","..cCCCc.....","..cCCc......",".CCc........"],["AAAa........","aAAa........",".aaAAa......","nkkkkkkkkkkk","..ccCc......","cCCc........","CCc........."]];
function $array3551(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3552():Record473{const r=new Record473();return r;}
function $get3554(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3555(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3557(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3561(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push3562(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3563():Record514{const r=new Record514();return r;}
function $get3565(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3567(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object3569(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3572(a0:f64):Record1457{const r=new Record1457();r.v_length=a0;return r;}
function $from3574(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3576(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3580(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3583(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3584(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3585():Record2377{const r=new Record2377();return r;}
function $array3586(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3599(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3601(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<string>>(0);}
function $get3603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3604(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3606(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3607(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3608(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3602(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3260{const r=new Record3260();r.v_a=a0;r.v_A=a1;r.v_c=a2;r.v_C=a3;r.v_k=a4;r.v_n=a5;return r;}
function $sprite3609(p:Writer,rows:Array<string>|null,pal:Record3260,x:f64,y:f64):void{p.sprite(rows!,[97.0,pal.v_a,65.0,pal.v_A,99.0,pal.v_c,67.0,pal.v_C,107.0,pal.v_k,110.0,pal.v_n],x,y,NaN,1.0,1.0,false,false);}
function $get3611(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3615(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3616(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3610(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3260{const r=new Record3260();r.v_a=a0;r.v_A=a1;r.v_c=a2;r.v_C=a3;r.v_k=a4;r.v_n=a5;return r;}
function $get3618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3619(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3621(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3622(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3623(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3617(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record3294{const r=new Record3294();r.v_L=a0;r.v_s=a1;r.v_S=a2;r.v_d=a3;r.v_D=a4;r.v_b=a5;r.v_W=a6;return r;}
function $sprite3624(p:Writer,rows:Array<string>,pal:Record3294,x:f64,y:f64):void{p.sprite(rows!,[76.0,pal.v_L,115.0,pal.v_s,83.0,pal.v_S,100.0,pal.v_d,68.0,pal.v_D,98.0,pal.v_b,87.0,pal.v_W],x,y,NaN,1.0,1.0,false,false);}
function $get3626(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3627(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3628(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3631(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3625(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record3294{const r=new Record3294();r.v_L=a0;r.v_s=a1;r.v_S=a2;r.v_d=a3;r.v_D=a4;r.v_b=a5;r.v_W=a6;return r;}
function $get3632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3634(a0:f64,a1:f64,a2:f64):Record1534{const r=new Record1534();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3635(a0:f64,a1:f64,a2:f64):Record1546{const r=new Record1546();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3637(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1591|null,a12:f64,a13:f64):Record1591|null{const r=new Record1591();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3639(a:Array<Record1591|null>,i:f64):Record1591|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1591>(0);}
function $array3646(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3653():Record1556{const r=new Record1556();return r;}

export function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{const o=new Record962();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19])))];o.v_wood=[f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_steel=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_wind=PARAM[28];o.v_seed=PARAM[1];if(layer==0)scene_draw_859(canvas,time%0.6,o);}
