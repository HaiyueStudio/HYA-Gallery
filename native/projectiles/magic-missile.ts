// Native port of projectiles/magic-missile; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1471{v_length:f64=NaN;}
class Record2391{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record980{v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_reach:f64=NaN;v_seed:f64=NaN;}
class Record2819{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2892{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3006{v_x:f64=NaN;v_y:f64=NaN;v_t:f64=NaN;}
class support_Class619{v_list:Array<Record1605|null>=changetype<Array<Record1605|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1570=$object4231()){(this.v_list = []);
(this.v_ground = ($nullish4232=support_opts_625.v_ground,($nullish4232==null?(support_fn628):$nullish4232)));}
add(support_b_635:Record1605|null=changetype<Record1605>(0)):void{let support_life_637:f64=($nullish4214=support_b_635!.v_life,(isNaN($nullish4214)?1.0:$nullish4214));
this.v_list.push($object4215(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1605|null=$get4217(this.v_list,support_i_649);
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
if(($logical4219=($logical4218=(support_b_651!.v_g <= f64(0.0)),$logical4218?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4219?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4220=(support_b_651!.v_bounce > f64(0.0)),$logical4220?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4221=this.v_list;for(let $i4222:i32=0;$i4222<$items4221.length;$i4222++){let support_b_663:Record1605|null=$items4221[$i4222];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4224(((($nullish4225=support_b_663!.v_ramp,($nullish4225==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4225))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4226(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4227(support_R_673,(f64(support_n_675) - f64(1.0))):$get4228(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4229(support_R_673,(f64(support_n_675) - f64(3.0))):$get4230(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1548{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1560{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1605{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1570{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4103:bool=false;
let $logical4112:f64=NaN;
let $logical4113:f64=NaN;
let $logical4132:bool=false;
let $nullish4140:f64=NaN;
let $nullish4141:f64=NaN;
let $logical4142:bool=false;
let $logical4143:bool=false;
let $logical4144:bool=false;
let $logical4145:bool=false;
let $logical4147:bool=false;
let $logical4149:bool=false;
let $logical4150:bool=false;
let $logical4194:f64=NaN;
let $logical4207:bool=false;
let $nullish4214:f64=NaN;
let $logical4218:bool=false;
let $logical4219:bool=false;
let $logical4220:bool=false;
let $nullish4223:Array<f64>=changetype<Array<f64>>(0);
let $nullish4225:Array<f64>=changetype<Array<f64>>(0);
let $nullish4232:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_now_917:f64=NaN;
let scene_trail_873:Array<Record3006|null>=changetype<Array<Record3006|null>>(0);
let scene_burst_871:bool=false;
let scene_t_869:f64=NaN;
let scene_pos_862:((a0:f64)=>Array<f64>)=changetype<((a0:f64)=>Array<f64>)>(0);
let scene_lights_860:Lights=changetype<Lights>(0);
let scene_ps_855:Particles=changetype<Particles>(0);
let scene_R_853:Rng=changetype<Rng>(0);
let scene_X1_851:f64=NaN;
let scene_H_849:f64=NaN;
let scene_C_847:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4103=(numbers_t_415 <= f64(numbers_t0_416)),$logical4103?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4104((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4105()):Array<Array<f64>|null>{const $bind4106:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4106.v_jag)?0.22:$bind4106.v_jag);let shape_depth_485:f64=(isNaN($bind4106.v_depth)?5.0:$bind4106.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4107(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4109:Array<f64>|null=$get4108(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4109![0];let shape_ay_498:f64=$bind4109![1];const $bind4111:Array<f64>|null=$get4110(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4111![0];let shape_by_503:f64=$bind4111![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4115(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4112=shape_L_509,truth($logical4112)?$logical4112:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4113=shape_L_509,truth($logical4113)?$logical4113:1.0)))))) * f64(shape_off_511))))],$get4114(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4116()):Array<Array<Array<f64>|null>>{const $bind4117:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4117.v_count)?3.0:$bind4117.v_count);let shape_len_523:f64=(isNaN($bind4117.v_len)?20.0:$bind4117.v_len);let shape_jag_525:f64=(isNaN($bind4117.v_jag)?0.3:$bind4117.v_jag);let shape_spread_527:f64=(isNaN($bind4117.v_spread)?0.9:$bind4117.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4119:Array<f64>|null=$get4118(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4119![0];let shape_y_538:f64=$bind4119![1];const $bind4121:Array<f64>|null=$get4120(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4121![0];let shape_py_543:f64=$bind4121![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4122(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4127(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4129((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4130(support_R_707,(f64(support_n_709) - f64(2.0))):$get4131(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4132=(support_r_739 <= f64(0.0)),$logical4132?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4133((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4134(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4135(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4136(support_R_750,(f64(support_n_752) - f64(3.0))):$get4137(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2391=$object4138()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4139((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4140=support_opts_786.v_a,(isNaN($nullish4140)?1.0:$nullish4140));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4141=support_opts_786.v_glint,(isNaN($nullish4141)?-(1.0):$nullish4141));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4145=($logical4143=($logical4142=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4142?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4143?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4145?true:(($logical4144=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4144?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4146(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4147=(support_glint_805 >= f64(0.0)),$logical4147?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4148(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4150=($logical4149=(support_u_816 >= f64(0.0)),$logical4149?(support_u_816 <= f64(1.0)):false),$logical4150?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_create_836(scene_o_845:Record980=changetype<Record980>(0)):Record2892{scene_C_847=fit(scene_o_845.v_palette,8.0);scene_H_849=scene_o_845.v_height;scene_X1_851=scene_o_845.v_reach;scene_R_853=new Rng(scene_o_845.v_seed);
scene_ps_855=new Particles(scene_R_853,scene_fn858,[WHITE,$get4155(scene_C_847,6.0),$get4156(scene_C_847,5.0),$get4157(scene_C_847,4.0)],0);scene_lights_860=new Lights();
scene_pos_862=scene_fn866;
scene_t_869=0.0;scene_burst_871=false;
scene_trail_873=[];
return $object4158(scene_fn877,scene_fn914);
return changetype<Record2892>(0);}
function scene_fn858($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn866(scene_u_867:f64=NaN):Array<f64>{return [(f64((f64(scene_X1_851) * f64(ease_inOutSine(scene_u_867)))) + f64((f64(sin((f64(scene_u_867) * f64(Math.PI)))) * f64(6.0)))),(f64(-(scene_H_849)) + f64((f64((f64(sin((f64((f64(scene_u_867) * f64(TAU))) * f64(1.5)))) * f64(9.0))) * f64(sin((f64(scene_u_867) * f64(Math.PI)))))))];
return changetype<Array<f64>>(0);}
function scene_fn877(scene_dt_878:f64=NaN):void{(scene_t_869 += scene_dt_878);
if((scene_t_869 < f64(scene_CHARGE_838))){if(scene_R_853.chance(0.8)){let scene_a_880:f64=scene_R_853.range(0.0,TAU);let scene_d_882:f64=scene_R_853.range(12.0,26.0);let scene_sp_884:f64=(f64(scene_d_882) / f64(0.14));
scene_ps_855.spawn(1.0,(f64(cos(scene_a_880)) * f64(scene_d_882)),(f64(-(scene_H_849)) + f64((f64(sin(scene_a_880)) * f64(scene_d_882)))),(f64((f64(-(cos(scene_a_880))) * f64(scene_sp_884))) - f64((f64((f64(sin(scene_a_880)) * f64(scene_sp_884))) * f64(0.5)))),(f64((f64(-(sin(scene_a_880))) * f64(scene_sp_884))) + f64((f64((f64(cos(scene_a_880)) * f64(scene_sp_884))) * f64(0.5)))),0.14,[$get4161(scene_C_847,5.0),$get4162(scene_C_847,6.0),WHITE][i32(Math.floor(scene_R_853.next()*[$get4163(scene_C_847,5.0),$get4164(scene_C_847,6.0),WHITE].length))],0.8);}}else if((scene_t_869 < f64((f64(scene_CHARGE_838) + f64(scene_FLY_840))))){let scene_u_886:f64=(f64(((f64(scene_t_869) - f64(scene_CHARGE_838)))) / f64(scene_FLY_840));const $bind4165:Array<f64>=scene_pos_862(scene_u_886);let scene_x_889:f64=$bind4165[0];let scene_y_891:f64=$bind4165[1];
scene_trail_873.push($object4166(scene_x_889,scene_y_891,scene_t_869));
if(scene_R_853.chance(0.6))scene_ps_855.spawn(1.0,scene_x_889,scene_y_891,scene_R_853.range(-(50.0),50.0),scene_R_853.range(-(50.0),50.0),scene_R_853.range(0.2,0.4),[$get4171(scene_C_847,4.0),$get4172(scene_C_847,5.0),$get4173(scene_C_847,6.0)][i32(Math.floor(scene_R_853.next()*[$get4174(scene_C_847,4.0),$get4175(scene_C_847,5.0),$get4176(scene_C_847,6.0)].length))],0.7);
if(scene_R_853.chance(0.25))scene_ps_855.spawn(6.0,(f64(scene_x_889) + f64(scene_R_853.range(-(3.0),3.0))),(f64(scene_y_891) + f64(scene_R_853.range(-(3.0),3.0))),scene_R_853.range(-(10.0),10.0),scene_R_853.range(-(10.0),10.0),scene_R_853.range(0.25,0.5),$get4177(scene_C_847,6.0),scene_R_853.range(0.6,1.6));}else if(!(scene_burst_871)){(scene_burst_871 = true);
let scene_y_893:f64=-(scene_H_849);
scene_lights_860.add(scene_X1_851,scene_y_893,52.0,$get4178(scene_C_847,4.0),0.95,0.55);
scene_lights_860.add(scene_X1_851,scene_y_893,22.0,WHITE,0.8,0.12);
{let scene_i_895:f64=0.0;for(;(scene_i_895 < f64(26.0));scene_i_895++){let scene_a_897:f64=scene_R_853.range(0.0,TAU);let scene_sp_899:f64=(f64(scene_R_853.range(60.0,150.0)) * f64(((f64(1.0) - f64((f64(0.65) * f64(Math.max(0.0,sin(scene_a_897)))))))));
scene_ps_855.spawn((truth((f64(scene_i_895) % f64(3.0)))?1.0:6.0),scene_X1_851,scene_y_893,(f64(cos(scene_a_897)) * f64(scene_sp_899)),(f64(sin(scene_a_897)) * f64(scene_sp_899)),scene_R_853.range(0.25,0.45),[$get4181(scene_C_847,5.0),$get4182(scene_C_847,6.0),WHITE][i32(Math.floor(scene_R_853.next()*[$get4183(scene_C_847,5.0),$get4184(scene_C_847,6.0),WHITE].length))],scene_R_853.range(0.8,1.8));}}
{let scene_i_901:f64=0.0;for(;(scene_i_901 < f64(18.0));scene_i_901++){let scene_a_903:f64=scene_R_853.range(0.0,TAU);let scene_sp_905:f64=(f64(scene_R_853.range(110.0,240.0)) * f64(((f64(1.0) - f64((f64(0.5) * f64(Math.max(0.0,sin(scene_a_903)))))))));
scene_ps_855.spawn(0.0,scene_X1_851,scene_y_893,(f64(cos(scene_a_903)) * f64(scene_sp_905)),(f64((f64(sin(scene_a_903)) * f64(scene_sp_905))) - f64(30.0)),scene_R_853.range(0.12,0.3));}}
{let scene_i_907:f64=0.0;for(;(scene_i_907 < f64(14.0));scene_i_907++){let scene_a_909:f64=scene_R_853.range(0.0,TAU);let scene_d_911:f64=scene_R_853.range(4.0,22.0);
scene_ps_855.spawn(6.0,(f64(scene_X1_851) + f64((f64(cos(scene_a_909)) * f64(scene_d_911)))),(f64(scene_y_893) + f64((f64((f64(sin(scene_a_909)) * f64(scene_d_911))) * f64(0.8)))),0.0,-(scene_R_853.range(2.0,8.0)),scene_R_853.range(0.5,1.1),[$get4187(scene_C_847,6.0),WHITE,$get4188(scene_C_847,5.0)][i32(Math.floor(scene_R_853.next()*[$get4189(scene_C_847,6.0),WHITE,$get4190(scene_C_847,5.0)].length))],scene_R_853.range(0.8,2.6),scene_R_853.range(0.05,0.45));}}}
scene_ps_855.update(scene_dt_878);
scene_lights_860.update(scene_dt_878);}
function scene_fn914(scene_p_915:Writer=changetype<Writer>(0)):void{scene_now_917=scene_t_869;let scene_keep_919:Array<Record3006|null>=$array4191((scene_trail_873)!,scene_fn923);
{let scene_i_926:f64=1.0;for(;(scene_i_926 < f64(scene_keep_919.length));scene_i_926++){let scene_a_928:Record3006|null=$get4192(scene_keep_919,(f64(scene_i_926) - f64(1.0)));let scene_b_930:Record3006|null=$get4193(scene_keep_919,scene_i_926);let scene_dx_932:f64=(f64(scene_b_930!.v_x) - f64(scene_a_928!.v_x));let scene_dy_934:f64=(f64(scene_b_930!.v_y) - f64(scene_a_928!.v_y));let scene_l_936:f64=($logical4194=hypot(scene_dx_932,scene_dy_934),truth($logical4194)?$logical4194:1.0);let scene_nx_938:f64=(f64(-(scene_dy_934)) / f64(scene_l_936));let scene_ny_940:f64=(f64(scene_dx_932) / f64(scene_l_936));
{let scene_f_942:f64=0.0;for(;(scene_f_942 < f64(1.0));(scene_f_942 += (f64(0.5) / f64(scene_l_936)))){let scene_tt_944:f64=(f64(scene_a_928!.v_t) + f64((f64(((f64(scene_b_930!.v_t) - f64(scene_a_928!.v_t)))) * f64(scene_f_942))));let scene_k_946:f64=(f64(1.0) - f64((f64(((f64(scene_now_917) - f64(scene_tt_944)))) / f64(0.32))));let scene_tw_948:f64=sin((f64(scene_tt_944) * f64(26.0)));let scene_w_950:f64=(f64((f64((f64(3.2) * f64(scene_k_946))) * f64(Math.abs(scene_tw_948)))) + f64(0.4));let scene_face_952:bool=(scene_tw_948 > f64(0.0));
let scene_x_954:f64=(f64(scene_a_928!.v_x) + f64((f64(scene_dx_932) * f64(scene_f_942))));let scene_y_956:f64=(f64(scene_a_928!.v_y) + f64((f64(scene_dy_934) * f64(scene_f_942))));
{let scene_s_958:f64=-(scene_w_950);for(;(scene_s_958 <= f64(scene_w_950));(scene_s_958 += 0.5)){let scene_edge_960:bool=(Math.abs(scene_s_958) > f64((f64(scene_w_950) - f64(0.8))));let scene_c_962:f64=(scene_face_952?((scene_edge_960?$get4195(scene_C_847,6.0):((scene_k_946 > f64(0.6))?$get4196(scene_C_847,5.0):$get4197(scene_C_847,4.0)))):(scene_edge_960?$get4198(scene_C_847,4.0):$get4199(scene_C_847,2.0)));
scene_p_915.dot((f64(scene_x_954) + f64((f64(scene_nx_938) * f64(scene_s_958)))),(f64(scene_y_956) + f64((f64(scene_ny_940) * f64(scene_s_958)))),scene_c_962,((scene_k_946 > f64(0.35))?1.0:(f64(scene_k_946) / f64(0.35))));}}}}
if(((f64(scene_i_926) % f64(3.0)) == 0.0))scene_p_915.glow(scene_b_930!.v_x,scene_b_930!.v_y,6.0,$get4200(scene_C_847,4.0),(f64(0.25) * f64(((f64(1.0) - f64((f64(((f64(scene_now_917) - f64(scene_b_930!.v_t)))) / f64(0.32))))))));}}
scene_ps_855.draw();
if((scene_t_869 < f64((f64(scene_CHARGE_838) + f64(scene_FLY_840))))){let scene_k_964:f64=((scene_t_869 < f64(scene_CHARGE_838))?(f64(scene_t_869) / f64(scene_CHARGE_838)):1.0);const $bind4201:Array<f64>=((scene_t_869 < f64(scene_CHARGE_838))?[0.0,-(scene_H_849)]:scene_pos_862((f64(((f64(scene_t_869) - f64(scene_CHARGE_838)))) / f64(scene_FLY_840))));let scene_x_967:f64=$bind4201[0];let scene_y_969:f64=$bind4201[1];let scene_r_971:f64=(f64(1.0) + f64((f64(3.0) * f64(ease_outBack(scene_k_964)))));
scene_p_915.circle(scene_x_967,scene_y_969,(f64(scene_r_971) + f64(1.4)),$get4202(scene_C_847,3.0));
scene_p_915.circle(scene_x_967,scene_y_969,(f64(scene_r_971) + f64(0.4)),$get4203(scene_C_847,5.0));
scene_p_915.circle((f64(scene_x_967) - f64(0.4)),(f64(scene_y_969) - f64(0.4)),(f64(scene_r_971) * f64(0.55)),WHITE);
{let scene_i_973:f64=0.0;for(;(scene_i_973 < f64(3.0));scene_i_973++){let scene_a_975:f64=(f64((f64(scene_t_869) * f64(14.0))) + f64((f64(((f64(scene_i_973) * f64(TAU)))) / f64(3.0))));
scene_p_915.px((f64(scene_x_967) + f64((f64(cos(scene_a_975)) * f64(((f64(scene_r_971) + f64(3.0))))))),(f64(scene_y_969) + f64((f64((f64(sin(scene_a_975)) * f64(((f64(scene_r_971) + f64(3.0)))))) * f64(0.6)))),(truth(scene_i_973)?$get4204(scene_C_847,6.0):WHITE));}}
scene_p_915.glow(scene_x_967,scene_y_969,20.0,$get4205(scene_C_847,4.0),(f64(0.65) * f64(scene_k_964)));
scene_p_915.glow(scene_x_967,scene_y_969,7.0,$get4206(scene_C_847,6.0),(f64(0.5) * f64(scene_k_964)));}
let scene_q_977:f64=(f64((f64(scene_t_869) - f64(scene_CHARGE_838))) - f64(scene_FLY_840));
if(($logical4207=(scene_q_977 >= f64(0.0)),$logical4207?(scene_q_977 < f64(0.5)):false)){let scene_e_979:f64=(f64(scene_q_977) / f64(0.5));
if((scene_e_979 < f64(0.5)))support_flare_607(scene_p_915,scene_X1_851,-(scene_H_849),(f64((f64(26.0) * f64(pow((f64(1.0) - f64((f64(scene_e_979) * f64(2.0)))),1.2)))) + f64(2.0)),(f64(1.0) - f64((f64(scene_e_979) * f64(2.0)))),scene_C_847);
if((scene_e_979 < f64(0.12)))scene_p_915.circle(scene_X1_851,-(scene_H_849),(f64((f64(6.0) * f64(((f64(1.0) - f64((f64(scene_e_979) / f64(0.12)))))))) + f64(1.0)),WHITE);
scene_p_915.ring(scene_X1_851,-(scene_H_849),(f64(4.0) + f64((f64(20.0) * f64(ease_outCubic(scene_e_979))))),Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_e_979)))))),((scene_e_979 < f64(0.3))?$get4208(scene_C_847,6.0):$get4209(scene_C_847,5.0)),Math.min(1.0,(f64(((f64(1.0) - f64(scene_e_979)))) * f64(1.5))));
if((scene_e_979 < f64(0.4)))sparkle(scene_p_915,scene_X1_851,-(scene_H_849),(f64(7.0) * f64(((f64(1.0) - f64((f64(scene_e_979) / f64(0.4))))))),$get4210(scene_C_847,6.0),$get4211(scene_C_847,4.0),(f64(0.6) * f64(((f64(1.0) - f64((f64(scene_e_979) / f64(0.4))))))));}
scene_lights_860.draw();
((clamp,NaN) , smooth);}
function scene_fn923(scene_q_924:Record3006|null=changetype<Record3006>(0),$arg1:f64=NaN,$arg2:Array<Record3006|null>=changetype<Array<Record3006|null>>(0)):bool{return ((f64(scene_now_917) - f64(scene_q_924!.v_t)) < f64(0.32));
return false;}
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
let support_PF_615:Record1548=$object4212(1.0,2.0,4.0);
let support_B_617:Record1560=$object4213(0.0,1.0,2.0);
let scene_CHARGE_838:f64=0.2;let scene_FLY_840:f64=0.62;
function $array4104(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4105():Record473{const r=new Record473();return r;}
function $get4107(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4108(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4110(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4114(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4115(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4116():Record514{const r=new Record514();return r;}
function $get4118(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4120(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4122(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4125(a0:f64):Record1471{const r=new Record1471();r.v_length=a0;return r;}
function $from4127(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4129(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4130(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4131(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4133(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4134(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4135(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4136(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4137(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4138():Record2391{const r=new Record2391();return r;}
function $array4139(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4146(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4148(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4152(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4153(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4154(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4151(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2819{const r=new Record2819();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4155(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4156(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4157(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4158(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2892{const r=new Record2892();r.v_update=a0;r.v_draw=a1;return r;}
function $get4159(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4162(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4166(a0:f64,a1:f64,a2:f64):Record3006|null{const r=new Record3006();r.v_x=a0;r.v_y=a1;r.v_t=a2;return r;}
function $get4168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4169(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4171(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4172(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4173(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4174(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4175(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4176(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4177(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4178(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4179(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4180(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4181(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4182(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4183(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4184(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4191(a:Array<Record3006|null>,cb:((a0:Record3006|null,a1:f64,a2:Array<Record3006|null>)=>bool)):Array<Record3006|null>{const out=new Array<Record3006|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get4192(a:Array<Record3006|null>,i:f64):Record3006|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3006>(0);}
function $get4193(a:Array<Record3006|null>,i:f64):Record3006|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3006>(0);}
function $get4195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4196(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4197(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4198(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4199(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4203(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4204(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4206(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4208(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4209(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4210(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4211(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4212(a0:f64,a1:f64,a2:f64):Record1548{const r=new Record1548();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4213(a0:f64,a1:f64,a2:f64):Record1560{const r=new Record1560();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4215(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1605|null,a12:f64,a13:f64):Record1605|null{const r=new Record1605();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4217(a:Array<Record1605|null>,i:f64):Record1605|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1605>(0);}
function $array4224(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4226(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4227(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4228(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4229(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4230(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4231():Record1570{const r=new Record1570();return r;}
let savedFx:Record2892=changetype<Record2892>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record980();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_height=PARAM[6];o.v_reach=PARAM[7];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_836(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
