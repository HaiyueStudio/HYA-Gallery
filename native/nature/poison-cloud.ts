// Native port of nature/poison-cloud; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1604{v_length:f64=NaN;}
class Record2524{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record872{v_e:f64=NaN;v_flow:f64=NaN;v_h:f64=NaN;v_n:f64=NaN;v_dim:f64=NaN;v_a:f64=NaN;v_back:bool=false;has_v_back:bool=false;}
class Record3125{v_s:f64=NaN;v_x:f64=NaN;v_h:f64=NaN;v_q:f64=NaN;}
class Record1115{v_palette:Array<f64>=changetype<Array<f64>>(0);v_spread:f64=NaN;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1738|null>=changetype<Array<Record1738|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1703=$object4447()){(this.v_list = []);
(this.v_ground = ($nullish4448=support_opts_625.v_ground,($nullish4448==null?(support_fn628):$nullish4448)));}
add(support_b_635:Record1738|null=changetype<Record1738>(0)):void{let support_life_637:f64=($nullish4430=support_b_635!.v_life,(isNaN($nullish4430)?1.0:$nullish4430));
this.v_list.push($object4431(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1738|null=$get4433(this.v_list,support_i_649);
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
if(($logical4435=($logical4434=(support_b_651!.v_g <= f64(0.0)),$logical4434?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4435?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4436=(support_b_651!.v_bounce > f64(0.0)),$logical4436?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4437=this.v_list;for(let $i4438:i32=0;$i4438<$items4437.length;$i4438++){let support_b_663:Record1738|null=$items4437[$i4438];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4440(((($nullish4441=support_b_663!.v_ramp,($nullish4441==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4441))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4442(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4443(support_R_673,(f64(support_n_675) - f64(1.0))):$get4444(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4445(support_R_673,(f64(support_n_675) - f64(3.0))):$get4446(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1681{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1693{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1738{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1703{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4343:bool=false;
let $logical4352:f64=NaN;
let $logical4353:f64=NaN;
let $logical4372:bool=false;
let $nullish4380:f64=NaN;
let $nullish4381:f64=NaN;
let $logical4382:bool=false;
let $logical4383:bool=false;
let $logical4384:bool=false;
let $logical4385:bool=false;
let $logical4387:bool=false;
let $logical4389:bool=false;
let $logical4390:bool=false;
let $logical4397:bool=false;
let $logical4398:f64=NaN;
let $logical4406:bool=false;
let $logical4421:bool=false;
let $logical4424:bool=false;
let $nullish4430:f64=NaN;
let $logical4434:bool=false;
let $logical4435:bool=false;
let $logical4436:bool=false;
let $nullish4439:Array<f64>=changetype<Array<f64>>(0);
let $nullish4441:Array<f64>=changetype<Array<f64>>(0);
let $nullish4448:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_E_1107:f64=NaN;
let scene_C_1105:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1103:Record1115=changetype<Record1115>(0);
let scene_t_1102:f64=NaN;
let scene_p_1101:Writer=changetype<Writer>(0);
let scene_E_1076:f64=NaN;
let scene_C_1074:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1072:Record1115=changetype<Record1115>(0);
let scene_t_1071:f64=NaN;
let scene_p_1070:Writer=changetype<Writer>(0);
let scene_E_1038:f64=NaN;
let scene_C_1037:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1036:Writer=changetype<Writer>(0);
let scene_E_980:f64=NaN;
let scene_C_979:Array<f64>=changetype<Array<f64>>(0);
let scene_p_978:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4343=(numbers_t_415 <= f64(numbers_t0_416)),$logical4343?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4344((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4345()):Array<Array<f64>|null>{const $bind4346:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4346.v_jag)?0.22:$bind4346.v_jag);let shape_depth_485:f64=(isNaN($bind4346.v_depth)?5.0:$bind4346.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4347(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4349:Array<f64>|null=$get4348(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4349![0];let shape_ay_498:f64=$bind4349![1];const $bind4351:Array<f64>|null=$get4350(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4351![0];let shape_by_503:f64=$bind4351![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4355(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4352=shape_L_509,truth($logical4352)?$logical4352:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4353=shape_L_509,truth($logical4353)?$logical4353:1.0)))))) * f64(shape_off_511))))],$get4354(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4356()):Array<Array<Array<f64>|null>>{const $bind4357:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4357.v_count)?3.0:$bind4357.v_count);let shape_len_523:f64=(isNaN($bind4357.v_len)?20.0:$bind4357.v_len);let shape_jag_525:f64=(isNaN($bind4357.v_jag)?0.3:$bind4357.v_jag);let shape_spread_527:f64=(isNaN($bind4357.v_spread)?0.9:$bind4357.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4359:Array<f64>|null=$get4358(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4359![0];let shape_y_538:f64=$bind4359![1];const $bind4361:Array<f64>|null=$get4360(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4361![0];let shape_py_543:f64=$bind4361![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4362(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4367(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4369((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4370(support_R_707,(f64(support_n_709) - f64(2.0))):$get4371(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4372=(support_r_739 <= f64(0.0)),$logical4372?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4373((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4374(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4375(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4376(support_R_750,(f64(support_n_752) - f64(3.0))):$get4377(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2524=$object4378()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4379((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4380=support_opts_786.v_a,(isNaN($nullish4380)?1.0:$nullish4380));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4381=support_opts_786.v_glint,(isNaN($nullish4381)?-(1.0):$nullish4381));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4385=($logical4383=($logical4382=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4382?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4383?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4385?true:(($logical4384=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4384?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4386(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4387=(support_glint_805 >= f64(0.0)),$logical4387?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4388(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4390=($logical4389=(support_u_816 >= f64(0.0)),$logical4389?(support_u_816 <= f64(1.0)):false),$logical4390?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_tongues_836(scene_sh_860:Record872=changetype<Record872>(0),scene_si_861:f64=NaN,scene_E_862:f64=NaN,scene_ph_863:f64=NaN):Array<Record3125>{let scene_out_865:Array<Record3125>=[];
{const $items4391=[-(1.0),1.0];for(let $i4392:i32=0;$i4392<$items4391.length;$i4392++){let scene_s_867:f64=$items4391[$i4392];{let scene_i_869:f64=0.0;for(;(scene_i_869 < f64(scene_sh_860.v_n));scene_i_869++){let scene_q_871:f64=(f64(((f64((f64((f64(scene_ph_863) + f64((f64(scene_i_869) / f64(scene_sh_860.v_n))))) + f64((f64(scene_si_861) * f64(0.17))))) + f64((((scene_s_867 > f64(0.0))?(f64(0.5) / f64(scene_sh_860.v_n)):0.0)))))) % f64(1.0));
scene_out_865.push($object4393(scene_s_867,scene_q_871,(f64((f64(scene_s_867) * f64(scene_E_862))) * f64(((f64(0.3) + f64((f64(0.82) * f64(scene_q_871))))))),(f64(scene_sh_860.v_h) * f64(((f64(0.75) - f64((f64(0.45) * f64(scene_q_871)))))))));}}}}
return scene_out_865;
return changetype<Array<Record3125>>(0);}
function scene_height_838(scene_sh_882:Record872=changetype<Record872>(0),scene_si_883:f64=NaN,scene_E_884:f64=NaN,scene_x_885:f64=NaN,scene_ph_886:f64=NaN,scene_T_887:Array<Record3125>=changetype<Array<Record3125>>(0),scene_seed_888:f64=NaN):f64{let scene_ax_890:f64=Math.abs(scene_x_885);let scene_env_892:f64=(f64(1.0) - f64(smooth(0.5,1.0,(f64(scene_ax_890) / f64(((f64(scene_E_884) * f64(scene_sh_882.v_e))))))));let scene_r_894:f64=tileNoise((f64((f64(scene_ax_890) * f64(0.07))) - f64((f64(scene_ph_886) * f64(scene_sh_882.v_flow)))),(f64(scene_si_883) * f64(3.7)),scene_sh_882.v_flow,0.0,(f64(scene_seed_888) + f64(scene_si_883)));
let scene_h_896:f64=(f64((f64(scene_sh_882.v_h) * f64(scene_env_892))) * f64(((f64(0.55) + f64((f64(0.45) * f64(scene_r_894)))))));
{const $items4395=scene_T_887;for(let $i4396:i32=0;$i4396<$items4395.length;$i4396++){let scene_g_898:Record3125=$items4395[$i4396];{let scene_behind_900:f64=(f64(scene_g_898.v_s) * f64(((f64(scene_g_898.v_x) - f64(scene_x_885)))));
if(($logical4397=(scene_behind_900 < f64(-(1.5))),$logical4397?true:(scene_behind_900 > f64(30.0))))continue;
(scene_h_896 = Math.max(scene_h_896,(f64((f64((f64(scene_g_898.v_h) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64((f64(scene_behind_900) / f64(30.0))))))))) * f64(smooth(-(1.5),1.5,scene_behind_900)))) * f64(((f64(1.0) - f64(smooth(0.75,1.0,scene_g_898.v_q))))))));}}}
return scene_h_896;
return NaN;}
function scene_sheet_840(scene_p_911:Writer=changetype<Writer>(0),scene_C_912:Array<f64>=changetype<Array<f64>>(0),scene_sh_913:Record872=changetype<Record872>(0),scene_si_914:f64=NaN,scene_E_915:f64=NaN,scene_t_916:f64=NaN,scene_seed_917:f64=NaN):void{let scene_ph_919:f64=(f64(scene_t_916) / f64(scene_D_850));let scene_T_921:Array<Record3125>=scene_tongues_836(scene_sh_913,scene_si_914,scene_E_915,scene_ph_919);let scene_d_923:f64=scene_sh_913.v_dim;let scene_X_925:f64=Math.ceil((f64(scene_E_915) * f64(1.25)));
{let scene_x_927:f64=-(scene_X_925);for(;(scene_x_927 <= f64(scene_X_925));scene_x_927++){let scene_H_929:f64=scene_height_838(scene_sh_913,scene_si_914,scene_E_915,(f64(scene_x_927) + f64(0.5)),scene_ph_919,scene_T_921,scene_seed_917);
if((scene_H_929 < f64(0.6)))continue;
let scene_top_931:f64=-(round(scene_H_929));
{let scene_y_933:f64=scene_top_931;for(;(scene_y_933 <= f64(1.0));scene_y_933++){let scene_v_935:f64=clamp((f64(-(scene_y_933)) / f64(scene_H_929)));let scene_streak_937:f64=(f64(0.7) + f64((f64(0.3) * f64(tileNoise((f64((f64(scene_x_927) * f64(0.05))) - f64((f64((f64(scene_ph_919) * f64(scene_sh_913.v_flow))) * f64(Math.sign(($logical4398=scene_x_927,truth($logical4398)?$logical4398:1.0)))))),(f64(scene_y_933) * f64(0.55)),scene_sh_913.v_flow,0.0,(f64((f64(scene_seed_917) + f64(9.0))) + f64(scene_si_914)))))));
let scene_lv_939:f64=(f64(scene_v_935) - f64((f64(((f64(scene_streak_937) - f64(0.7)))) * f64(0.6))));let scene_c_941:f64=((scene_y_933 == scene_top_931)?$get4399(scene_C_912,Math.max(1.0,(f64(4.0) - f64(scene_d_923)))):((scene_lv_939 < f64(0.16))?$get4400(scene_C_912,(f64(6.0) - f64(scene_d_923))):((scene_lv_939 < f64(0.42))?$get4401(scene_C_912,(f64(5.0) - f64(scene_d_923))):((scene_lv_939 < f64(0.68))?$get4402(scene_C_912,(f64(4.0) - f64(scene_d_923))):$get4403(scene_C_912,Math.max(1.0,(f64(3.0) - f64(scene_d_923))))))));
scene_p_911.blend(scene_x_927,scene_y_933,scene_c_941,(f64(scene_sh_913.v_a) * f64((((scene_y_933 == scene_top_931)?0.65:(f64(((f64(0.6) + f64((f64(0.4) * f64(((f64(1.0) - f64(scene_v_935))))))))) * f64(scene_streak_937)))))));}}}}
{const $items4404=scene_T_921;for(let $i4405:i32=0;$i4405<$items4404.length;$i4405++){let scene_g_943:Record3125=$items4404[$i4405];{let scene_k_945:f64=sin((f64(Math.PI) * f64(scene_g_943.v_q)));
if(($logical4406=(scene_k_945 < f64(0.15)),$logical4406?true:(scene_g_943.v_h < f64(4.0))))continue;
let scene_r_947:f64=(f64(1.8) + f64((f64(scene_g_943.v_h) * f64(0.22))));let scene_cx_949:f64=(f64(scene_g_943.v_x) - f64((f64((f64(scene_g_943.v_s) * f64(scene_r_947))) * f64(0.6))));let scene_cy_951:f64=(f64(-(scene_g_943.v_h)) * f64(0.72));let scene_spin_953:f64=(f64((f64((f64(-(scene_g_943.v_s)) * f64(scene_g_943.v_q))) * f64(TAU))) * f64(2.2));
{let scene_a_955:f64=0.0;for(;(scene_a_955 < f64(4.6));(scene_a_955 += 0.1)){let scene_rr_957:f64=(f64(scene_r_947) * f64(((f64(1.0) - f64((f64(scene_a_955) * f64(0.12)))))));let scene_px_959:f64=(f64(scene_cx_949) + f64((f64((f64(scene_g_943.v_s) * f64(cos((f64(scene_spin_953) + f64(scene_a_955)))))) * f64(scene_rr_957))));let scene_py_961:f64=(f64(scene_cy_951) + f64((f64(sin((f64(scene_spin_953) + f64(scene_a_955)))) * f64(scene_rr_957))));let scene_w_963:f64=(f64(1.6) * f64(((f64(1.0) - f64((f64(scene_a_955) / f64(6.0)))))));
{let scene_o_965:f64=-(scene_w_963);for(;(scene_o_965 <= f64(scene_w_963));(scene_o_965 += 0.8)){let scene_qx_967:f64=(f64(scene_px_959) + f64((f64((f64(scene_g_943.v_s) * f64(cos((f64(scene_spin_953) + f64(scene_a_955)))))) * f64(scene_o_965))));let scene_qy_969:f64=(f64(scene_py_961) + f64((f64(sin((f64(scene_spin_953) + f64(scene_a_955)))) * f64(scene_o_965))));
scene_p_911.blend(scene_qx_967,scene_qy_969,((scene_o_965 > f64((f64(scene_w_963) * f64(0.4))))?$get4407(scene_C_912,(f64(5.0) - f64(scene_d_923))):$get4408(scene_C_912,(f64(4.0) - f64(scene_d_923)))),(f64((f64((f64(scene_sh_913.v_a) * f64(0.75))) * f64(scene_k_945))) * f64(((f64(1.0) - f64((f64(scene_a_955) / f64(5.5))))))));}}}}}}}}
function scene_plumes_842($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,scene_t_981:f64=NaN,scene_seed_982:f64=NaN):void{scene_p_978=$arg0;scene_C_979=$arg1;scene_E_980=$arg2;$cycle4409(scene_t_981,scene_D_850,5.0,scene_seed_982,scene_fn986,scene_fn993);}
function scene_fn986(scene_g_987:Rng=changetype<Rng>(0)):f64{return scene_g_987.range(2.4,3.2);
return NaN;}
function scene_fn993(scene_age_994:f64=NaN,scene_L_995:f64=NaN,scene_R_996:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_998:f64=(f64(scene_age_994) / f64(scene_L_995));let scene_x0_1000:f64=(f64(scene_R_996.range(-(0.55),0.55)) * f64(scene_E_980));let scene_rise_1002:f64=scene_R_996.range(13.0,19.0);let scene_len_1004:f64=scene_R_996.range(34.0,48.0);let scene_ph_1006:f64=scene_R_996.range(0.0,TAU);let scene_amp_1008:f64=scene_R_996.range(3.0,5.0);
let scene_head_1010:f64=(f64(14.0) + f64((f64(scene_rise_1002) * f64(scene_age_994))));let scene_tail_1012:f64=Math.max(10.0,(f64(scene_head_1010) - f64(scene_len_1004)));let scene_fade_1014:f64=(f64(smooth(0.0,0.15,scene_u_998)) * f64(((f64(1.0) - f64(smooth(0.5,1.0,scene_u_998))))));
{let scene_h_1016:f64=scene_tail_1012;for(;(scene_h_1016 <= f64(scene_head_1010));(scene_h_1016 += 0.7)){let scene_s_1018:f64=(f64(((f64(scene_h_1016) - f64(scene_tail_1012)))) / f64(Math.max(1.0,(f64(scene_head_1010) - f64(scene_tail_1012)))));let scene_tw_1020:f64=cos((f64((f64((f64(scene_h_1016) * f64(0.22))) + f64((f64(scene_age_994) * f64(2.4))))) + f64(scene_ph_1006)));let scene_w_1022:f64=(f64(0.6) + f64((f64((f64(2.2) * f64(Math.abs(scene_tw_1020)))) * f64(((f64(1.0) - f64((f64(scene_s_1018) * f64(0.5)))))))));
let scene_x_1024:f64=(f64(scene_x0_1000) + f64((f64((f64(scene_amp_1008) * f64(sin((f64((f64((f64(scene_h_1016) * f64(0.12))) + f64(scene_age_994))) + f64(scene_ph_1006)))))) * f64(((f64(0.4) + f64(scene_s_1018)))))));let scene_a_1026:f64=(f64((f64(scene_fade_1014) * f64(sin((f64(Math.PI) * f64(Math.min(1.0,(f64(scene_s_1018) * f64(1.2))))))))) * f64(0.32));
{let scene_o_1028:f64=-(scene_w_1022);for(;(scene_o_1028 <= f64(scene_w_1022));(scene_o_1028 += 1.0))scene_p_978.blend((f64(scene_x_1024) + f64(scene_o_1028)),-(scene_h_1016),((scene_tw_1020 > f64(0.0))?(((Math.abs(scene_o_1028) < f64((f64(scene_w_1022) * f64(0.5))))?$get4410(scene_C_979,6.0):$get4411(scene_C_979,5.0))):((Math.abs(scene_o_1028) < f64((f64(scene_w_1022) * f64(0.5))))?$get4412(scene_C_979,3.0):$get4413(scene_C_979,2.0))),scene_a_1026);}}}}
function scene_specks_844($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,scene_t_1039:f64=NaN,scene_seed_1040:f64=NaN):void{scene_p_1036=$arg0;scene_C_1037=$arg1;scene_E_1038=$arg2;$cycle4414(scene_t_1039,scene_D_850,30.0,scene_seed_1040,scene_fn1044,scene_fn1051);}
function scene_fn1044(scene_g_1045:Rng=changetype<Rng>(0)):f64{return scene_g_1045.range(1.5,2.6);
return NaN;}
function scene_fn1051(scene_age_1052:f64=NaN,scene_L_1053:f64=NaN,scene_R_1054:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_1056:f64=(f64(scene_age_1052) / f64(scene_L_1053));let scene_s_1058:f64=scene_R_1054.sign();let scene_x_1060:f64=(f64(scene_s_1058) * f64(((f64((f64(scene_R_1054.range(0.05,0.7)) * f64(scene_E_1038))) + f64((f64(scene_age_1052) * f64(scene_R_1054.range(6.0,14.0))))))));let scene_y_1062:f64=(f64(-(scene_R_1054.range(2.0,20.0))) - f64((f64(sin((f64((f64(scene_age_1052) * f64(scene_R_1054.range(1.5,3.0)))) + f64((f64(scene_R_1054.next()) * f64(TAU)))))) * f64(2.0))));
let scene_a_1064:f64=(f64((f64(Math.min(1.0,(f64(scene_u_1056) * f64(5.0)))) * f64(Math.min(1.0,(f64(((f64(1.0) - f64(scene_u_1056)))) * f64(3.0)))))) * f64(((f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_age_1052) * f64(scene_R_1054.range(6.0,10.0)))) + f64((f64(scene_R_1054.next()) * f64(TAU))))))))))));
if((scene_a_1064 < f64(0.1)))return;
scene_p_1036.dot(scene_x_1060,scene_y_1062,((scene_a_1064 > f64(0.7))?$get4415(scene_C_1037,7.0):$get4416(scene_C_1037,6.0)),(f64(scene_a_1064) * f64(1.3)));
scene_p_1036.glow(scene_x_1060,scene_y_1062,4.0,$get4417(scene_C_1037,6.0),(f64(0.3) * f64(scene_a_1064)));}
function scene_drawBack_846($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:Record1115=changetype<Record1115>(0)):void{scene_p_1070=$arg0;scene_t_1071=$arg1;scene_o_1072=$arg2;scene_C_1074=fit(scene_o_1072.v_palette,8.0);scene_E_1076=(f64(96.0) * f64(scene_o_1072.v_spread));let scene_pulse_1078:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64(((f64((f64(TAU) * f64(scene_t_1071))) * f64(2.0)))) / f64(scene_D_850)))))));
{let scene_x_1080:f64=-(scene_E_1076);for(;(scene_x_1080 <= f64(scene_E_1076));(scene_x_1080 += 22.0))scene_p_1070.glow(scene_x_1080,-(3.0),30.0,$get4418(scene_C_1074,5.0),(f64((f64(0.14) * f64(scene_pulse_1078))) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1080)) / f64(((f64(scene_E_1076) * f64(1.3)))))))))));}
{let scene_i_1082:f64=0.0;for(;(scene_i_1082 < f64(6.0));scene_i_1082++){let scene_R_1084:Rng=rng(scene_o_1072.v_seed,scene_i_1082,7.0);let scene_x_1086:f64=(f64((f64((f64(sin((f64((f64(((f64(TAU) * f64(scene_t_1071)))) / f64(scene_D_850))) + f64(scene_R_1084.range(0.0,TAU))))) * f64(scene_E_1076))) * f64(scene_R_1084.range(0.2,0.7)))) + f64((f64(scene_R_1084.range(-(0.3),0.3)) * f64(scene_E_1076))));let scene_k_1088:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(((f64((f64(TAU) * f64(scene_t_1071))) * f64(3.0)))) / f64(scene_D_850))) + f64(scene_i_1082)))))));
scene_p_1070.glow(scene_x_1086,-(scene_R_1084.range(4.0,10.0)),scene_R_1084.range(14.0,22.0),$get4419(scene_C_1074,6.0),(f64(0.2) * f64(scene_k_1088)));}}
$array4420((scene_SHEETS_852)!,scene_fn1093);}
function scene_fn1093(scene_sh_1094:Record872=changetype<Record872>(0),scene_i_1095:f64=NaN,$arg2:Array<Record872>=changetype<Array<Record872>>(0)):void{return ($logical4421=scene_sh_1094.v_back,$logical4421?scene_sheet_840(scene_p_1070,scene_C_1074,scene_sh_1094,scene_i_1095,scene_E_1076,scene_t_1071,scene_o_1072.v_seed):noop());}
function scene_draw_848($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:Record1115=changetype<Record1115>(0)):void{scene_p_1101=$arg0;scene_t_1102=$arg1;scene_o_1103=$arg2;scene_C_1105=fit(scene_o_1103.v_palette,8.0);scene_E_1107=(f64(96.0) * f64(scene_o_1103.v_spread));
scene_plumes_842(scene_p_1101,scene_C_1105,scene_E_1107,scene_t_1102,(f64((f64(scene_o_1103.v_seed) * f64(7.0))) + f64(2.0)));
$array4422((scene_SHEETS_852)!,scene_fn1112);
scene_specks_844(scene_p_1101,scene_C_1105,scene_E_1107,scene_t_1102,(f64((f64(scene_o_1103.v_seed) * f64(11.0))) + f64(5.0)));
scene_p_1101.glow(0.0,-(6.0),(f64(scene_E_1107) * f64(0.9)),$get4423(scene_C_1105,5.0),0.1);}
function scene_fn1112(scene_sh_1113:Record872=changetype<Record872>(0),scene_i_1114:f64=NaN,$arg2:Array<Record872>=changetype<Array<Record872>>(0)):void{return ($logical4424=!(scene_sh_1113.v_back),$logical4424?scene_sheet_840(scene_p_1101,scene_C_1105,scene_sh_1113,scene_i_1114,scene_E_1107,scene_t_1102,scene_o_1103.v_seed):noop());}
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
let support_PF_615:Record1681=$object4425(1.0,2.0,4.0);
let support_B_617:Record1693=$object4426(0.0,1.0,2.0);
let scene_D_850:f64=4.0;
let scene_SHEETS_852:Array<Record872>=[$object4427(36.0,0.84,0.46,2.0,4.0,2.0,true),$object4428(26.0,0.96,0.5,1.0,8.0,2.0,true),$object4429(16.0,1.04,0.56,0.0,8.0,3.0,false)];
function $array4344(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4345():Record473{const r=new Record473();return r;}
function $get4347(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4348(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4350(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4354(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4355(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4356():Record514{const r=new Record514();return r;}
function $get4358(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4360(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4362(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4365(a0:f64):Record1604{const r=new Record1604();r.v_length=a0;return r;}
function $from4367(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4369(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4373(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4378():Record2524{const r=new Record2524();return r;}
function $array4379(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4393(a0:f64,a1:f64,a2:f64,a3:f64):Record3125{const r=new Record3125();r.v_s=a0;r.v_q=a1;r.v_x=a2;r.v_h=a3;return r;}
function $get4399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4409(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4414(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4420(a:Array<Record872>,cb:((a0:Record872,a1:f64,a2:Array<Record872>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array4422(a:Array<Record872>,cb:((a0:Record872,a1:f64,a2:Array<Record872>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4425(a0:f64,a1:f64,a2:f64):Record1681{const r=new Record1681();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4426(a0:f64,a1:f64,a2:f64):Record1693{const r=new Record1693();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4427(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool):Record872{const r=new Record872();r.v_h=a0;r.v_e=a1;r.v_a=a2;r.v_dim=a3;r.v_flow=a4;r.v_n=a5;r.v_back=a6;r.has_v_back=true;return r;}
function $object4428(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool):Record872{const r=new Record872();r.v_h=a0;r.v_e=a1;r.v_a=a2;r.v_dim=a3;r.v_flow=a4;r.v_n=a5;r.v_back=a6;r.has_v_back=true;return r;}
function $object4429(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool):Record872{const r=new Record872();r.v_h=a0;r.v_e=a1;r.v_a=a2;r.v_dim=a3;r.v_flow=a4;r.v_n=a5;r.v_back=a6;r.has_v_back=true;return r;}
function $object4431(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1738|null,a12:f64,a13:f64):Record1738|null{const r=new Record1738();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4433(a:Array<Record1738|null>,i:f64):Record1738|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1738>(0);}
function $array4440(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4447():Record1703{const r=new Record1703();return r;}

export function drawNative(time:f64):void{const o=new Record1115();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_spread=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_846(canvas,time%4,o);scene_draw_848(canvas,time%4,o);}
