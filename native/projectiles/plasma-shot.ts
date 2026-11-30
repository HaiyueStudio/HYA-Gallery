// Native port of projectiles/plasma-shot; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1591{v_length:f64=NaN;}
class Record2511{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1100{v_palette:Array<f64>=changetype<Array<f64>>(0);v_size:f64=NaN;v_speed:f64=NaN;v_seed:f64=NaN;}
class Record3299{v_x:f64=NaN;v_y:f64=NaN;v_r:f64=NaN;v_h:f64=NaN;v_core:f64=NaN;v_k:f64=NaN;}
class support_Class619{v_list:Array<Record1725|null>=changetype<Array<Record1725|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1690=$object4616()){(this.v_list = []);
(this.v_ground = ($nullish4617=support_opts_625.v_ground,($nullish4617==null?(support_fn628):$nullish4617)));}
add(support_b_635:Record1725|null=changetype<Record1725>(0)):void{let support_life_637:f64=($nullish4599=support_b_635!.v_life,(isNaN($nullish4599)?1.0:$nullish4599));
this.v_list.push($object4600(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1725|null=$get4602(this.v_list,support_i_649);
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
if(($logical4604=($logical4603=(support_b_651!.v_g <= f64(0.0)),$logical4603?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4604?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4605=(support_b_651!.v_bounce > f64(0.0)),$logical4605?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4606=this.v_list;for(let $i4607:i32=0;$i4607<$items4606.length;$i4607++){let support_b_663:Record1725|null=$items4606[$i4607];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4609(((($nullish4610=support_b_663!.v_ramp,($nullish4610==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4610))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4611(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4612(support_R_673,(f64(support_n_675) - f64(1.0))):$get4613(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4614(support_R_673,(f64(support_n_675) - f64(3.0))):$get4615(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1668{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1680{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1725{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1690{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4495:bool=false;
let $logical4504:f64=NaN;
let $logical4505:f64=NaN;
let $logical4524:bool=false;
let $nullish4532:f64=NaN;
let $nullish4533:f64=NaN;
let $logical4534:bool=false;
let $logical4535:bool=false;
let $logical4536:bool=false;
let $logical4537:bool=false;
let $logical4539:bool=false;
let $logical4541:bool=false;
let $logical4542:bool=false;
let $logical4543:f64=NaN;
let $logical4585:bool=false;
let $logical4594:bool=false;
let $logical4596:bool=false;
let $nullish4599:f64=NaN;
let $logical4603:bool=false;
let $logical4604:bool=false;
let $logical4605:bool=false;
let $nullish4608:Array<f64>=changetype<Array<f64>>(0);
let $nullish4610:Array<f64>=changetype<Array<f64>>(0);
let $nullish4617:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_SP_1068:Array<f64>=changetype<Array<f64>>(0);
let scene_all_1003:Array<Record3299>=changetype<Array<Record3299>>(0);
let scene_drops_977:Array<Record3299>=changetype<Array<Record3299>>(0);
let scene_T0_946:f64=NaN;
let scene_left_944:f64=NaN;
let scene_w_940:f64=NaN;
let scene_V_934:f64=NaN;
let scene_R_932:f64=NaN;
let scene_C_930:Array<f64>=changetype<Array<f64>>(0);
let scene_p_926:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4495=(numbers_t_415 <= f64(numbers_t0_416)),$logical4495?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4496((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4497()):Array<Array<f64>|null>{const $bind4498:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4498.v_jag)?0.22:$bind4498.v_jag);let shape_depth_485:f64=(isNaN($bind4498.v_depth)?5.0:$bind4498.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4499(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4501:Array<f64>|null=$get4500(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4501![0];let shape_ay_498:f64=$bind4501![1];const $bind4503:Array<f64>|null=$get4502(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4503![0];let shape_by_503:f64=$bind4503![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4507(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4504=shape_L_509,truth($logical4504)?$logical4504:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4505=shape_L_509,truth($logical4505)?$logical4505:1.0)))))) * f64(shape_off_511))))],$get4506(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4508()):Array<Array<Array<f64>|null>>{const $bind4509:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4509.v_count)?3.0:$bind4509.v_count);let shape_len_523:f64=(isNaN($bind4509.v_len)?20.0:$bind4509.v_len);let shape_jag_525:f64=(isNaN($bind4509.v_jag)?0.3:$bind4509.v_jag);let shape_spread_527:f64=(isNaN($bind4509.v_spread)?0.9:$bind4509.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4511:Array<f64>|null=$get4510(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4511![0];let shape_y_538:f64=$bind4511![1];const $bind4513:Array<f64>|null=$get4512(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4513![0];let shape_py_543:f64=$bind4513![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4514(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4519(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4521((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4522(support_R_707,(f64(support_n_709) - f64(2.0))):$get4523(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4524=(support_r_739 <= f64(0.0)),$logical4524?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4525((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4526(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4527(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4528(support_R_750,(f64(support_n_752) - f64(3.0))):$get4529(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2511=$object4530()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4531((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4532=support_opts_786.v_a,(isNaN($nullish4532)?1.0:$nullish4532));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4533=support_opts_786.v_glint,(isNaN($nullish4533)?-(1.0):$nullish4533));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4537=($logical4535=($logical4534=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4534?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4535?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4537?true:(($logical4536=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4536?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4538(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4539=(support_glint_805 >= f64(0.0)),$logical4539?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4540(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4542=($logical4541=(support_u_816 >= f64(0.0)),$logical4541?(support_u_816 <= f64(1.0)):false),$logical4542?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_beat_F_836(shared_t_850:f64=NaN,shared_period_851:f64=NaN,shared_n_852:f64=NaN,shared_seed_853:f64=NaN,shared_life_854:((a0:Rng)=>f64)=changetype<((a0:Rng)=>f64)>(0),shared_fn_855:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)>(0)):void{{let shared_i_857:f64=0.0;for(;(shared_i_857 < f64(shared_n_852));shared_i_857++){let shared_L_859:f64=shared_life_854(rng(shared_seed_853,shared_i_857,911.0));
{let shared_age_861:f64=wrap((f64((f64(shared_t_850) - f64((f64(((f64(shared_i_857) * f64(shared_period_851)))) / f64(shared_n_852))))) + f64(1e-7)),shared_period_851);for(;(shared_age_861 < f64(shared_L_859));(shared_age_861 += shared_period_851))shared_fn_855(shared_age_861,shared_L_859,rng(shared_seed_853,shared_i_857),shared_i_857);}}}}
function shared_wake_838(shared_x_873:f64=NaN,shared_y_874:f64=NaN,shared_vx_875:f64=NaN,shared_vy_876:f64=NaN,shared_age_877:f64=NaN,shared_V_878:f64=NaN,shared_k_879:f64=NaN,shared_g_880:f64=0.0):Array<f64>{let shared_e_882:f64=exp((f64(-(shared_k_879)) * f64(shared_age_877)));let shared_f_884:f64=(f64(((f64(1.0) - f64(shared_e_882)))) / f64(shared_k_879));let shared_vt_886:f64=(f64(shared_g_880) / f64(shared_k_879));
return [(f64((f64(shared_x_873) + f64((f64(shared_vx_875) * f64(shared_f_884))))) - f64((f64(shared_V_878) * f64(shared_age_877)))),(f64((f64(shared_y_874) + f64((f64(shared_vt_886) * f64(shared_age_877))))) + f64((f64(((f64(shared_vy_876) - f64(shared_vt_886)))) * f64(shared_f_884)))),(f64((f64(shared_vx_875) * f64(shared_e_882))) - f64(shared_V_878)),(f64(shared_vt_886) + f64((f64(((f64(shared_vy_876) - f64(shared_vt_886)))) * f64(shared_e_882))))];
return changetype<Array<f64>>(0);}
function shared_spark_840(shared_p_899:Writer=changetype<Writer>(0),shared_x_900:f64=NaN,shared_y_901:f64=NaN,shared_vx_902:f64=NaN,shared_vy_903:f64=NaN,shared_k_904:f64=NaN,shared_S_905:Array<f64>=changetype<Array<f64>>(0),shared_glow_906:f64=0.45,shared_stretch_907:f64=0.022,shared_max_908:f64=9.0):void{let shared_sp_910:f64=($logical4543=hypot(shared_vx_902,shared_vy_903),truth($logical4543)?$logical4543:1.0);let shared_ux_912:f64=(f64(shared_vx_902) / f64(shared_sp_910));let shared_uy_914:f64=(f64(shared_vy_903) / f64(shared_sp_910));let shared_len_916:f64=Math.min(shared_max_908,(f64(1.0) + f64((f64(shared_sp_910) * f64(shared_stretch_907)))));
let shared_head_918:f64=((shared_k_904 > f64(0.6))?$get4544(shared_S_905,0.0):((shared_k_904 > f64(0.3))?$get4545(shared_S_905,1.0):$get4546(shared_S_905,2.0)));
shared_p_899.line((f64(shared_x_900) - f64((f64(shared_ux_912) * f64(shared_len_916)))),(f64(shared_y_901) - f64((f64(shared_uy_914) * f64(shared_len_916)))),(f64(shared_x_900) - f64((f64((f64(shared_ux_912) * f64(shared_len_916))) * f64(0.4)))),(f64(shared_y_901) - f64((f64((f64(shared_uy_914) * f64(shared_len_916))) * f64(0.4)))),((shared_k_904 > f64(0.5))?shared_head_918:$get4547(shared_S_905,3.0)));
shared_p_899.line((f64(shared_x_900) - f64((f64((f64(shared_ux_912) * f64(shared_len_916))) * f64(0.45)))),(f64(shared_y_901) - f64((f64((f64(shared_uy_914) * f64(shared_len_916))) * f64(0.45)))),shared_x_900,shared_y_901,shared_head_918);
shared_p_899.glow(shared_x_900,shared_y_901,3.0,shared_head_918,(f64(shared_glow_906) * f64(shared_k_904)));}
function scene_draw_920($arg0:Writer=changetype<Writer>(0),scene_t_927:f64=NaN,scene_o_928:Record1100=changetype<Record1100>(0)):void{scene_p_926=$arg0;scene_C_930=fit(scene_o_928.v_palette,8.0);scene_R_932=scene_o_928.v_size;scene_V_934=scene_o_928.v_speed;let scene_S_936:f64=scene_o_928.v_seed;let scene_D_938:f64=0.8;scene_w_940=(f64(((f64(TAU) * f64(scene_t_927)))) / f64(scene_D_938));
let scene_fr_942:f64=Math.floor((f64((f64(scene_t_927) * f64(30.0))) + f64(0.000001)));scene_left_944=(f64(-($get4548([108.0,30.0],0.0))) + f64(2.0));
scene_T0_946=(f64(-(scene_R_932)) * f64(3.2));let scene_tail_948:((a0:f64)=>f64)=scene_fn952;
{let scene_x_955:f64=scene_T0_946;for(;(scene_x_955 > f64((f64(scene_T0_946) - f64(44.0))));(scene_x_955 -= 1.0)){let scene_u_957:f64=(f64(((f64(scene_T0_946) - f64(scene_x_955)))) / f64(44.0));let scene_y_959:f64=scene_tail_948(scene_x_955);
scene_p_926.dot(scene_x_955,scene_y_959,((scene_u_957 < f64(0.2))?$get4549(scene_C_930,6.0):((scene_u_957 < f64(0.45))?$get4550(scene_C_930,5.0):$get4551(scene_C_930,4.0))),((scene_u_957 < f64(0.55))?1.0:(f64(((f64(1.0) - f64(scene_u_957)))) / f64(0.45))));
if((scene_u_957 < f64(0.3)))scene_p_926.px(scene_x_955,(f64(scene_y_959) + f64(1.0)),((scene_u_957 < f64(0.15))?$get4552(scene_C_930,5.0):$get4553(scene_C_930,4.0)));}}
let scene_balls_961:Array<Record3299>=[$object4554(0.0,0.0,scene_R_932,1.0,0.8)];
{let scene_i_963:f64=0.0;for(;(scene_i_963 < f64(3.0));scene_i_963++){let scene_a_965:f64=(f64((f64(scene_w_940) * f64($get4555([2.0,-(3.0),5.0],scene_i_963)))) + f64((f64(((f64(scene_i_963) * f64(TAU)))) / f64(3.0))));let scene_d_967:f64=(f64(scene_R_932) * f64(((f64(0.5) + f64((f64(0.1) * f64(sin((f64((f64(scene_w_940) * f64(3.0))) + f64((f64(scene_i_963) * f64(2.0))))))))))));
scene_balls_961.push($object4556((f64((f64(cos(scene_a_965)) * f64(scene_d_967))) - f64(0.4)),(f64((f64(sin(scene_a_965)) * f64(scene_d_967))) * f64(0.8)),(f64(scene_R_932) * f64(0.32)),1.0,1.0));}}
{let scene_i_969:f64=1.0;for(;(scene_i_969 <= f64(6.0));scene_i_969++){let scene_x_971:f64=(f64(-(scene_R_932)) * f64(((f64(0.5) + f64((f64(scene_i_969) * f64(0.42)))))));let scene_wag_973:f64=(f64(sin((f64((f64(scene_w_940) * f64(2.0))) - f64((f64(scene_i_969) * f64(0.9)))))) * f64(((f64(0.3) + f64((f64(scene_i_969) * f64(0.28)))))));let scene_r_975:f64=(f64(scene_R_932) * f64(((f64(0.62) - f64((f64(scene_i_969) * f64(0.08)))))));
scene_balls_961.push($object4558(scene_x_971,scene_wag_973,scene_r_975,(f64(0.96) - f64((f64(scene_i_969) * f64(0.05)))),(f64(Math.sqrt((f64(((f64(5.2) - f64((f64(scene_i_969) * f64(0.65)))))) * f64(0.3)))) / f64(scene_r_975))));}}
scene_drops_977=[];
$cycle4560(scene_t_927,scene_D_938,11.0,scene_S_936,scene_fn981,scene_fn988);
scene_all_1003=scene_balls_961.concat(scene_drops_977);
scene_p_926.shade((f64((f64(-(scene_R_932)) * f64(2.6))) - f64(60.0)),(f64((f64(-(scene_R_932)) * f64(2.0))) - f64(8.0)),(f64(scene_R_932) * f64(1.6)),(f64((f64(scene_R_932) * f64(2.0))) + f64(8.0)),scene_fn1008);
{let scene_j_1034:f64=0.0;for(;(scene_j_1034 < f64(3.0));scene_j_1034++){let scene_g_1036:Rng=rng(scene_fr_942,scene_j_1034,scene_S_936);let scene_a0_1038:f64=scene_g_1036.range(-(2.3),2.3);let scene_span_1040:f64=(f64(scene_g_1036.range(0.45,0.9)) * f64(scene_g_1036.sign()));let scene_n_1042:f64=6.0;let scene_hgt_1044:f64=scene_g_1036.range(1.5,3.5);
let scene_pts_1046:Array<Array<f64>|null>=[];
{let scene_i_1048:f64=0.0;for(;(scene_i_1048 <= f64(scene_n_1042));scene_i_1048++){let scene_a_1050:f64=(f64(scene_a0_1038) + f64((f64(((f64(scene_span_1040) * f64(scene_i_1048)))) / f64(scene_n_1042))));let scene_rr_1052:f64=(f64((f64((f64(scene_R_932) + f64(0.6))) + f64((f64(scene_hgt_1044) * f64(sin((f64(((f64(Math.PI) * f64(scene_i_1048)))) / f64(scene_n_1042)))))))) + f64(((truth((f64(scene_i_1048) % f64(scene_n_1042)))?scene_g_1036.range(-(0.5),0.5):0.0))));
scene_pts_1046.push([(f64((f64(cos(scene_a_1050)) * f64(scene_rr_1052))) - f64(0.4)),(f64((f64(sin(scene_a_1050)) * f64(scene_rr_1052))) * f64(0.92))]);}}
scene_p_926.polyline(changetype<Array<Array<f64>>>(scene_pts_1046),(truth(scene_j_1034)?$get4563(scene_C_930,5.0):$get4564(scene_C_930,6.0)));
scene_p_926.px($get4565($get4566(scene_pts_1046,3.0),0.0),$get4567($get4568(scene_pts_1046,3.0),1.0),WHITE);
scene_p_926.glow($get4569($get4570(scene_pts_1046,3.0),0.0),$get4571($get4572(scene_pts_1046,3.0),1.0),6.0,$get4573(scene_C_930,5.0),0.4);}}
{let scene_j_1054:f64=0.0;for(;(scene_j_1054 < f64(4.0));scene_j_1054++){let scene_g_1056:Rng=rng(scene_fr_942,(f64(scene_j_1054) + f64(9.0)),scene_S_936);let scene_a_1058:f64=scene_g_1056.range(-(2.2),2.2);let scene_l_1060:f64=scene_g_1056.range(1.5,4.0);let scene_r0_1062:f64=(f64(scene_R_932) + f64(1.0));
let scene_x0_1064:f64=(f64((f64(cos(scene_a_1058)) * f64(scene_r0_1062))) - f64(0.4));let scene_y0_1066:f64=(f64((f64(sin(scene_a_1058)) * f64(scene_r0_1062))) * f64(0.92));
scene_p_926.line(scene_x0_1064,scene_y0_1066,(f64(scene_x0_1064) + f64((f64(cos(scene_a_1058)) * f64(scene_l_1060)))),(f64(scene_y0_1066) + f64((f64(sin(scene_a_1058)) * f64(scene_l_1060)))),(truth((f64(scene_j_1054) % f64(2.0)))?$get4574(scene_C_930,4.0):$get4575(scene_C_930,5.0)));}}
scene_SP_1068=[WHITE,$get4576(scene_C_930,6.0),$get4577(scene_C_930,5.0),$get4578(scene_C_930,3.0)];
shared_beat_F_836(scene_t_927,scene_D_938,14.0,(f64(scene_S_936) + f64(5.0)),scene_fn1072,scene_fn1079);
let scene_pulse_1097:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64(scene_w_940) * f64(4.0)))))));
scene_p_926.glow(-(2.0),0.0,34.0,$get4579(scene_C_930,3.0),(f64(0.8) * f64(scene_pulse_1097)));
scene_p_926.glow(0.0,0.0,16.0,$get4580(scene_C_930,4.0),(f64(0.35) * f64(scene_pulse_1097)));
scene_p_926.glow(1.0,0.0,7.0,$get4581(scene_C_930,6.0),(f64(0.3) * f64(scene_pulse_1097)));
scene_p_926.glowLine(-(scene_R_932),0.0,(f64(-(scene_R_932)) * f64(4.6)),0.0,7.0,$get4582(scene_C_930,3.0),0.3);
{const $items4583=scene_drops_977;for(let $i4584:i32=0;$i4584<$items4583.length;$i4584++){let scene_d_1099:Record3299=$items4583[$i4584];{if((scene_d_1099.v_x < f64((f64(scene_left_944) + f64(4.0)))))continue;
if(($logical4585=(scene_d_1099.v_k < f64(0.6)),$logical4585?(scene_d_1099.v_x < f64((f64(-(scene_R_932)) * f64(3.5)))):false))scene_p_926.px(scene_d_1099.v_x,scene_d_1099.v_y,((scene_d_1099.v_k < f64(0.3))?$get4586(scene_C_930,7.0):$get4587(scene_C_930,6.0)));
scene_p_926.glow(scene_d_1099.v_x,scene_d_1099.v_y,(f64(3.0) + f64((f64(scene_d_1099.v_r) * f64(2.0)))),$get4588(scene_C_930,2.0),(f64(0.6) * f64(((f64(1.0) - f64(scene_d_1099.v_k))))));}}}}
function scene_fn952(scene_x_953:f64=NaN):f64{return (f64(sin((f64((f64(scene_x_953) * f64(0.2))) + f64((f64(scene_w_940) * f64(2.0)))))) * f64(((f64(0.3) + f64((f64(((f64(((f64(scene_T0_946) - f64(scene_x_953)))) / f64(44.0)))) * f64(1.8)))))));
return NaN;}
function scene_fn981(scene_r_982:Rng=changetype<Rng>(0)):f64{return scene_r_982.range(0.34,0.5);
return NaN;}
function scene_fn988(scene_age_989:f64=NaN,scene_life_990:f64=NaN,scene_r_991:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_993:f64=(f64(scene_age_989) / f64(scene_life_990));let scene_pull_995:f64=scene_r_991.range(450.0,800.0);let scene_x_997:f64=(f64((f64((f64(-(scene_R_932)) * f64(2.9))) - f64((f64((f64((f64(0.5) * f64(scene_pull_995))) * f64(scene_age_989))) * f64(scene_age_989))))) - f64((f64(scene_r_991.range(0.0,16.0)) * f64(scene_age_989))));
let scene_y_999:f64=(f64((f64(sin((f64((f64((f64(scene_w_940) * f64(2.0))) - f64(5.4))) + f64((f64(scene_age_989) * f64(12.0)))))) * f64(2.0))) + f64((f64((f64(scene_r_991.range(-(30.0),30.0)) * f64(scene_age_989))) * f64(((f64(0.4) + f64(scene_age_989)))))));
let scene_rad_1001:f64=(f64((f64(scene_R_932) * f64(scene_r_991.range(0.3,0.48)))) * f64(((f64(1.0) - f64((f64(scene_k_993) * f64(0.6)))))));
scene_drops_977.push($object4589(scene_x_997,scene_y_999,scene_rad_1001,(f64(0.97) * f64(((f64(1.0) - f64((f64(scene_k_993) * f64(0.75))))))),(f64(Math.sqrt((f64((f64(Math.max(0.0,(f64(1.0) - f64((f64(scene_k_993) * f64(1.3)))))) * f64(7.0))) * f64(0.3)))) / f64(scene_rad_1001)),scene_k_993));}
function scene_fn1008(scene_x_1009:f64=NaN,scene_y_1010:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_f_1012:f64=0.0;let scene_heat_1014:f64=0.0;let scene_hh_1016:f64=0.0;
{const $items4591=scene_all_1003;for(let $i4592:i32=0;$i4592<$items4591.length;$i4592++){let scene_b_1018:Record3299=$items4591[$i4592];{let scene_dx_1020:f64=(f64(scene_x_1009) - f64(scene_b_1018.v_x));let scene_dy_1022:f64=(f64(scene_y_1010) - f64(scene_b_1018.v_y));let scene_d2_1024:f64=(f64((f64(scene_dx_1020) * f64(scene_dx_1020))) + f64((f64(scene_dy_1022) * f64(scene_dy_1022))));let scene_q_1026:f64=(f64(scene_d2_1024) / f64(((f64((f64(4.0) * f64(scene_b_1018.v_r))) * f64(scene_b_1018.v_r)))));
if((scene_q_1026 < f64(1.0))){let scene_c_1028:f64=(f64(((f64(((f64(1.0) - f64(scene_q_1026)))) * f64(((f64(1.0) - f64(scene_q_1026))))))) / f64(0.5625));
(scene_f_1012 += scene_c_1028);
(scene_heat_1014 += (f64(scene_c_1028) * f64(scene_b_1018.v_h)));}
if(truth(scene_b_1018.v_core))(scene_hh_1016 += (f64(((f64((f64((f64(scene_b_1018.v_core) * f64(scene_b_1018.v_core))) * f64(scene_b_1018.v_r))) * f64(scene_b_1018.v_r)))) / f64(((f64(scene_d2_1024) + f64(0.3))))));}}}
if((scene_f_1012 < f64(1.0)))return NaN;
let scene_lvl_1030:f64=((scene_hh_1016 > f64(10.0))?7.0:((scene_hh_1016 > f64(4.6))?6.0:((scene_hh_1016 > f64(2.2))?5.0:((scene_f_1012 > f64(1.4))?4.0:3.0))));let scene_cap_1032:f64=round((f64(2.0) + f64((f64(((f64(scene_heat_1014) / f64(scene_f_1012)))) * f64(5.4)))));
return $get4593(scene_C_930,Math.max(2.0,Math.min((($logical4594=(scene_x_1009 > f64((f64(scene_R_932) * f64(0.3)))),$logical4594?(scene_lvl_1030 < f64(5.0)):false)?(f64(scene_lvl_1030) + f64(1.0)):scene_lvl_1030),scene_cap_1032)));
return NaN;}
function scene_fn1072(scene_r_1073:Rng=changetype<Rng>(0)):f64{return scene_r_1073.range(0.12,0.3);
return NaN;}
function scene_fn1079(scene_age_1080:f64=NaN,scene_life_1081:f64=NaN,scene_r_1082:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_a_1084:f64=scene_r_1082.range(-(2.4),2.4);let scene_sp_1086:f64=scene_r_1082.range(60.0,130.0);const $bind4595:Array<f64>=shared_wake_838((f64(cos(scene_a_1084)) * f64(((f64(scene_R_932) + f64(1.0))))),(f64(sin(scene_a_1084)) * f64(((f64(scene_R_932) + f64(1.0))))),(f64(cos(scene_a_1084)) * f64(scene_sp_1086)),(f64(sin(scene_a_1084)) * f64(scene_sp_1086)),scene_age_1080,(f64(scene_V_934) * f64(0.7)),4.0,0.0);let scene_x_1089:f64=$bind4595[0];let scene_y_1091:f64=$bind4595[1];let scene_vx_1093:f64=$bind4595[2];let scene_vy_1095:f64=$bind4595[3];
if(($logical4596=(scene_x_1089 > f64((f64(scene_left_944) + f64(4.0)))),$logical4596?(Math.abs(scene_y_1091) < f64(26.0)):false))shared_spark_840(scene_p_926,scene_x_1089,scene_y_1091,scene_vx_1093,scene_vy_1095,(f64(1.0) - f64((f64(scene_age_1080) / f64(scene_life_1081)))),scene_SP_1068,0.4,0.015,6.0);}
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
let support_PF_615:Record1668=$object4597(1.0,2.0,4.0);
let support_B_617:Record1680=$object4598(0.0,1.0,2.0);
function $array4496(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4497():Record473{const r=new Record473();return r;}
function $get4499(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4500(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4502(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4506(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4507(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4508():Record514{const r=new Record514();return r;}
function $get4510(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4512(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4514(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4517(a0:f64):Record1591{const r=new Record1591();r.v_length=a0;return r;}
function $from4519(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4521(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4525(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4530():Record2511{const r=new Record2511();return r;}
function $array4531(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4548(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4549(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4554(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3299{const r=new Record3299();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_h=a3;r.v_core=a4;return r;}
function $get4555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4556(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3299{const r=new Record3299();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_h=a3;r.v_core=a4;return r;}
function $object4558(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3299{const r=new Record3299();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_h=a3;r.v_core=a4;return r;}
function $cycle4560(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4565(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4566(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4567(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4568(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4569(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4570(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4571(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4572(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4588(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4589(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3299{const r=new Record3299();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_h=a3;r.v_core=a4;r.v_k=a5;return r;}
function $get4593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4597(a0:f64,a1:f64,a2:f64):Record1668{const r=new Record1668();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4598(a0:f64,a1:f64,a2:f64):Record1680{const r=new Record1680();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4600(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1725|null,a12:f64,a13:f64):Record1725|null{const r=new Record1725();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4602(a:Array<Record1725|null>,i:f64):Record1725|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1725>(0);}
function $array4609(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4611(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4615(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4616():Record1690{const r=new Record1690();return r;}

export function drawNative(time:f64):void{const o=new Record1100();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_size=PARAM[6];o.v_speed=PARAM[7];o.v_seed=PARAM[1];scene_draw_920(canvas,time%0.8,o);}
