// Native port of ui/exclamation; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1502{v_length:f64=NaN;}
class Record2422{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1014{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3120{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record3147{v_y:f64=NaN;v_vy:f64=NaN;v_sq:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;}
class Record3173{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1636|null>=changetype<Array<Record1636|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1601=$object4105()){(this.v_list = []);
(this.v_ground = ($nullish4106=support_opts_625.v_ground,($nullish4106==null?(support_fn628):$nullish4106)));}
add(support_b_635:Record1636|null=changetype<Record1636>(0)):void{let support_life_637:f64=($nullish4088=support_b_635!.v_life,(isNaN($nullish4088)?1.0:$nullish4088));
this.v_list.push($object4089(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1636|null=$get4091(this.v_list,support_i_649);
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
if(($logical4093=($logical4092=(support_b_651!.v_g <= f64(0.0)),$logical4092?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4093?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4094=(support_b_651!.v_bounce > f64(0.0)),$logical4094?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4095=this.v_list;for(let $i4096:i32=0;$i4096<$items4095.length;$i4096++){let support_b_663:Record1636|null=$items4095[$i4096];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4098(((($nullish4099=support_b_663!.v_ramp,($nullish4099==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4099))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4100(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4101(support_R_673,(f64(support_n_675) - f64(1.0))):$get4102(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4103(support_R_673,(f64(support_n_675) - f64(3.0))):$get4104(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1579{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1591{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1636{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1601{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3977:bool=false;
let $logical3986:f64=NaN;
let $logical3987:f64=NaN;
let $logical4006:bool=false;
let $nullish4014:f64=NaN;
let $nullish4015:f64=NaN;
let $logical4016:bool=false;
let $logical4017:bool=false;
let $logical4018:bool=false;
let $logical4019:bool=false;
let $logical4021:bool=false;
let $logical4023:bool=false;
let $logical4024:bool=false;
let $logical4025:bool=false;
let $logical4026:bool=false;
let $logical4027:bool=false;
let $logical4028:bool=false;
let $logical4029:bool=false;
let $logical4030:bool=false;
let $logical4051:bool=false;
let $logical4052:bool=false;
let $logical4063:bool=false;
let $logical4077:bool=false;
let $logical4080:bool=false;
let $logical4082:bool=false;
let $nullish4088:f64=NaN;
let $logical4092:bool=false;
let $logical4093:bool=false;
let $logical4094:bool=false;
let $nullish4097:Array<f64>=changetype<Array<f64>>(0);
let $nullish4099:Array<f64>=changetype<Array<f64>>(0);
let $nullish4106:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_end_946:f64=NaN;
let scene_sprung_944:bool=false;
let scene_popped_942:bool=false;
let scene_t_940:f64=NaN;
let scene_m_938:Record3147=changetype<Record3147>(0);
let scene_lights_936:Lights=changetype<Lights>(0);
let scene_ps_934:Particles=changetype<Particles>(0);
let scene_R_932:Rng=changetype<Rng>(0);
let scene_C_930:Array<f64>=changetype<Array<f64>>(0);
let scene_inside_893:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_inDot_884:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_inBar_875:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_hw_868:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_sa_866:f64=NaN;
let scene_ca_864:f64=NaN;
let scene_white_862:bool=false;
let scene_sy_860:f64=NaN;
let scene_sx_859:f64=NaN;
let scene_y_858:f64=NaN;
let scene_x_857:f64=NaN;
let scene_C_856:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical3977=(numbers_t_415 <= f64(numbers_t0_416)),$logical3977?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3978((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object3979()):Array<Array<f64>|null>{const $bind3980:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind3980.v_jag)?0.22:$bind3980.v_jag);let shape_depth_485:f64=(isNaN($bind3980.v_depth)?5.0:$bind3980.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get3981(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind3983:Array<f64>|null=$get3982(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind3983![0];let shape_ay_498:f64=$bind3983![1];const $bind3985:Array<f64>|null=$get3984(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind3985![0];let shape_by_503:f64=$bind3985![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push3989(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical3986=shape_L_509,truth($logical3986)?$logical3986:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical3987=shape_L_509,truth($logical3987)?$logical3987:1.0)))))) * f64(shape_off_511))))],$get3988(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object3990()):Array<Array<Array<f64>|null>>{const $bind3991:Record514=$arg2;let shape_count_521:f64=(isNaN($bind3991.v_count)?3.0:$bind3991.v_count);let shape_len_523:f64=(isNaN($bind3991.v_len)?20.0:$bind3991.v_len);let shape_jag_525:f64=(isNaN($bind3991.v_jag)?0.3:$bind3991.v_jag);let shape_spread_527:f64=(isNaN($bind3991.v_spread)?0.9:$bind3991.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind3993:Array<f64>|null=$get3992(shape_path_519,shape_i_533);let shape_x_536:f64=$bind3993![0];let shape_y_538:f64=$bind3993![1];const $bind3995:Array<f64>|null=$get3994(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind3995![0];let shape_py_543:f64=$bind3995![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object3996(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4001(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4003((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4004(support_R_707,(f64(support_n_709) - f64(2.0))):$get4005(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4006=(support_r_739 <= f64(0.0)),$logical4006?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4007((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4008(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4009(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4010(support_R_750,(f64(support_n_752) - f64(3.0))):$get4011(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2422=$object4012()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4013((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4014=support_opts_786.v_a,(isNaN($nullish4014)?1.0:$nullish4014));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4015=support_opts_786.v_glint,(isNaN($nullish4015)?-(1.0):$nullish4015));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4019=($logical4017=($logical4016=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4016?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4017?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4019?true:(($logical4018=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4018?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4020(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4021=(support_glint_805 >= f64(0.0)),$logical4021?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4022(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4024=($logical4023=(support_u_816 >= f64(0.0)),$logical4023?(support_u_816 <= f64(1.0)):false),$logical4024?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_bang_836(scene_p_855:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,scene_a_861:f64=NaN,$arg7:bool=false):void{scene_C_856=$arg1;scene_x_857=$arg2;scene_y_858=$arg3;scene_sx_859=$arg4;scene_sy_860=$arg5;scene_white_862=$arg7;scene_ca_864=cos(scene_a_861);scene_sa_866=sin(scene_a_861);
scene_hw_868=scene_fn872;
scene_inBar_875=scene_fn880;
scene_inDot_884=scene_fn889;
scene_inside_893=scene_fn898;
scene_p_855.shade((f64(scene_x_857) - f64(16.0)),(f64(scene_y_858) - f64(34.0)),(f64(scene_x_857) + f64(16.0)),(f64(scene_y_858) + f64(6.0)),scene_fn905);}
function scene_fn872(scene_V_873:f64=NaN):f64{return (f64(2.3) + f64((f64(((f64(-(scene_V_873)) - f64(10.0)))) * f64(0.09))));
return NaN;}
function scene_fn880(scene_U_881:f64=NaN,scene_V_882:f64=NaN):bool{return ($logical4026=($logical4025=(scene_V_882 > f64(-(24.0))),$logical4025?(scene_V_882 < f64(-(9.5))):false),$logical4026?(Math.abs(scene_U_881) < f64(scene_hw_868(scene_V_882))):false);
return false;}
function scene_fn889(scene_U_890:f64=NaN,scene_V_891:f64=NaN):bool{return (hypot(scene_U_890,(f64(scene_V_891) + f64(3.6))) < f64(3.3));
return false;}
function scene_fn898(scene_U_899:f64=NaN,scene_V_900:f64=NaN):bool{return ($logical4027=scene_inBar_875(scene_U_899,scene_V_900),$logical4027?true:scene_inDot_884(scene_U_899,scene_V_900));
return false;}
function scene_fn905(scene_px_906:f64=NaN,scene_py_907:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_909:f64=(f64(scene_px_906) - f64(scene_x_857));let scene_dy_911:f64=(f64(scene_py_907) - f64(scene_y_858));let scene_u_913:f64=(f64(((f64((f64(scene_dx_909) * f64(scene_ca_864))) + f64((f64(scene_dy_911) * f64(scene_sa_866)))))) / f64(scene_sx_859));let scene_v_915:f64=(f64(((f64((f64(-(scene_dx_909)) * f64(scene_sa_866))) + f64((f64(scene_dy_911) * f64(scene_ca_864)))))) / f64(scene_sy_860));let scene_ex_917:f64=(f64(1.0) / f64(scene_sx_859));let scene_ey_919:f64=(f64(1.0) / f64(scene_sy_860));
if(!(scene_inside_893(scene_u_913,scene_v_915)))return (($logical4030=($logical4029=($logical4028=scene_inside_893((f64(scene_u_913) - f64(scene_ex_917)),scene_v_915),$logical4028?true:scene_inside_893((f64(scene_u_913) + f64(scene_ex_917)),scene_v_915)),$logical4029?true:scene_inside_893(scene_u_913,(f64(scene_v_915) - f64(scene_ey_919)))),$logical4030?true:scene_inside_893(scene_u_913,(f64(scene_v_915) + f64(scene_ey_919))))?$get4031(scene_C_856,0.0):NaN);
if(scene_white_862)return WHITE;
if(scene_inDot_884(scene_u_913,scene_v_915))return ((hypot((f64(scene_u_913) + f64(1.2)),(f64(scene_v_915) + f64(4.8))) < f64(1.2))?WHITE:(((f64((f64(scene_u_913) + f64(scene_v_915))) + f64(3.6)) < f64(-(0.5)))?$get4032(scene_C_856,6.0):(((f64((f64(scene_u_913) + f64(scene_v_915))) + f64(3.6)) < f64(1.5))?$get4033(scene_C_856,5.0):$get4034(scene_C_856,4.0))));
let scene_w_921:f64=scene_hw_868(scene_v_915);let scene_q_923:f64=(f64(((f64(scene_u_913) + f64(scene_w_921)))) / f64(((f64(2.0) * f64(scene_w_921)))));
if((scene_q_923 < f64(0.28)))return ((scene_v_915 < f64(-(20.0)))?WHITE:$get4035(scene_C_856,7.0));
if((scene_q_923 > f64(0.74)))return $get4036(scene_C_856,4.0);
return ((scene_v_915 < f64(-(18.0)))?$get4037(scene_C_856,6.0):((scene_v_915 < f64(-(13.0)))?$get4038(scene_C_856,5.0):$get4039(scene_C_856,5.0)));
return NaN;}
function scene_create_838(scene_o_928:Record1014=changetype<Record1014>(0)):Record3173{scene_C_930=fit(scene_o_928.v_palette,8.0);scene_R_932=new Rng(scene_o_928.v_seed);
scene_ps_934=new Particles(scene_R_932,null,[$get4045(scene_C_930,7.0),$get4046(scene_C_930,6.0),$get4047(scene_C_930,5.0),$get4048(scene_C_930,3.0)],0);scene_lights_936=new Lights();
scene_m_938=$object4049(scene_HEAD_840,-(420.0),0.0,false);
scene_t_940=0.0;scene_popped_942=false;scene_sprung_944=false;
scene_end_946=(f64(1.4) - f64(0.05));
return $object4050(scene_fn950,scene_fn966);
return changetype<Record3173>(0);}
function scene_fn950(scene_dt_951:f64=NaN):void{(scene_t_940 += scene_dt_951);
if((scene_t_940 < f64(scene_POP_844))){(scene_m_938.v_vy += (f64(((f64((f64(-(((f64(scene_m_938.v_y) - f64(scene_REST_842))))) * f64(900.0))) - f64((f64(scene_m_938.v_vy) * f64(14.0)))))) * f64(scene_dt_951)));
(scene_m_938.v_y += (f64(scene_m_938.v_vy) * f64(scene_dt_951)));
if(($logical4051=!(scene_m_938.v_landed),$logical4051?(scene_m_938.v_vy > f64(0.0)):false))(((scene_m_938.v_landed = true)) , ((scene_m_938.v_sq = 1.0)));}
(scene_m_938.v_sq = Math.max(0.0,(f64(scene_m_938.v_sq) - f64((f64(scene_dt_951) / f64(0.12))))));
if(($logical4052=!(scene_sprung_944),$logical4052?(scene_t_940 >= f64(0.04)):false)){(scene_sprung_944 = true);
scene_lights_936.add(0.0,(f64(scene_HEAD_840) - f64(4.0)),26.0,$get4053(scene_C_930,5.0),0.6,0.25);
{let scene_i_953:f64=0.0;for(;(scene_i_953 < f64(8.0));scene_i_953++){let scene_an_955:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_932.range(-(1.3),1.3)));let scene_sp_957:f64=scene_R_932.range(40.0,90.0);
scene_ps_934.spawn(6.0,scene_R_932.range(-(4.0),4.0),(f64(scene_HEAD_840) - f64(2.0)),(f64(cos(scene_an_955)) * f64(scene_sp_957)),(f64(sin(scene_an_955)) * f64(scene_sp_957)),scene_R_932.range(0.2,0.4),[$get4057(scene_C_930,7.0),$get4058(scene_C_930,6.0),$get4059(scene_C_930,5.0)][i32(Math.floor(scene_R_932.next()*[$get4060(scene_C_930,7.0),$get4061(scene_C_930,6.0),$get4062(scene_C_930,5.0)].length))],(truth((f64(scene_i_953) % f64(3.0)))?0.6:1.3));}}}
if(($logical4063=!(scene_popped_942),$logical4063?(scene_t_940 >= f64((f64(scene_POP_844) + f64(0.05)))):false)){(scene_popped_942 = true);
scene_lights_936.add(0.0,(f64(scene_REST_842) - f64(13.0)),28.0,$get4064(scene_C_930,5.0),0.5,0.2);
{let scene_i_959:f64=0.0;for(;(scene_i_959 < f64(7.0));scene_i_959++){let scene_an_961:f64=(f64((f64(((f64(scene_i_959) / f64(7.0)))) * f64(TAU))) + f64(scene_R_932.range(-(0.2),0.2)));let scene_sp_963:f64=scene_R_932.range(30.0,60.0);
scene_ps_934.spawn(6.0,(f64(cos(scene_an_961)) * f64(5.0)),(f64((f64(scene_REST_842) - f64(13.0))) + f64((f64(sin(scene_an_961)) * f64(9.0)))),(f64(cos(scene_an_961)) * f64(scene_sp_963)),(f64(sin(scene_an_961)) * f64(scene_sp_963)),Math.min(scene_R_932.range(0.2,0.35),(f64(scene_end_946) - f64(scene_t_940))),[$get4068(scene_C_930,7.0),$get4069(scene_C_930,6.0),$get4070(scene_C_930,5.0)][i32(Math.floor(scene_R_932.next()*[$get4071(scene_C_930,7.0),$get4072(scene_C_930,6.0),$get4073(scene_C_930,5.0)].length))],(truth((f64(scene_i_959) % f64(3.0)))?0.6:1.4));}}}
scene_ps_934.update(scene_dt_951);
scene_lights_936.update(scene_dt_951);}
function scene_fn966(scene_p_967:Writer=changetype<Writer>(0)):void{let scene_k_969:f64=scene_t_940;
{const $items4074=[[0.04,6.0],[0.48,4.5]];for(let $i4075:i32=0;$i4075<$items4074.length;$i4075++){const $bind4076:Array<f64>=$items4074[$i4075];let scene_t0_972:f64=$bind4076[0];let scene_len_974:f64=$bind4076[1];{let scene_u_976:f64=(f64(((f64(scene_k_969) - f64(scene_t0_972)))) / f64(0.24));
if(($logical4077=(scene_u_976 <= f64(0.0)),$logical4077?true:(scene_u_976 >= f64(1.0))))continue;
{const $items4078=[-(1.0),1.0];for(let $i4079:i32=0;$i4079<$items4078.length;$i4079++){let scene_s_978:f64=$items4078[$i4079];{let scene_i_980:f64=0.0;for(;(scene_i_980 < f64(3.0));scene_i_980++){let scene_an_982:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_s_978) * f64(((f64(0.55) + f64((f64(scene_i_980) * f64(0.42)))))))));let scene_r0_984:f64=(f64(14.0) + f64((f64(7.0) * f64(ease_outCubic(scene_u_976)))));let scene_L_986:f64=(f64((f64(scene_len_974) * f64(sin((f64(scene_u_976) * f64(Math.PI)))))) * f64((((scene_i_980 == 1.0)?1.0:0.75))));
let scene_cx_988:f64=0.0;let scene_cy_990:f64=(f64(scene_REST_842) - f64(13.0));let scene_ca_992:f64=cos(scene_an_982);let scene_sa_994:f64=sin(scene_an_982);
if((scene_L_986 < f64(0.8)))continue;
scene_p_967.lineFn((f64(scene_cx_988) + f64((f64(scene_ca_992) * f64(scene_r0_984)))),(f64(scene_cy_990) + f64((f64(scene_sa_994) * f64(scene_r0_984)))),(f64(scene_cx_988) + f64((f64(scene_ca_992) * f64(((f64(scene_r0_984) + f64(scene_L_986))))))),(f64(scene_cy_990) + f64((f64(scene_sa_994) * f64(((f64(scene_r0_984) + f64(scene_L_986))))))),scene_fn998);}}}}}}}
let scene_pu_1001:f64=(f64(((f64(scene_k_969) - f64(scene_POP_844)))) / f64(0.06));
if((scene_pu_1001 < f64(1.0))){let scene_speed_1003:f64=Math.min(1.0,(f64(Math.abs(scene_m_938.v_vy)) / f64(420.0)));let scene_up_1005:f64=((scene_m_938.v_vy < f64(0.0))?scene_speed_1003:0.0);
let scene_sx_1007:f64=(f64((f64(1.0) - f64((f64(0.3) * f64(scene_up_1005))))) + f64((f64(0.3) * f64(scene_m_938.v_sq))));let scene_sy_1009:f64=(f64((f64(1.0) + f64((f64(0.45) * f64(scene_up_1005))))) - f64((f64(0.28) * f64(scene_m_938.v_sq))));
if((scene_k_969 < f64(0.05)))(((scene_sx_1007 *= (f64(scene_k_969) / f64(0.05)))) , ((scene_sy_1009 *= (f64(scene_k_969) / f64(0.05)))));
if((scene_pu_1001 > f64(0.0)))((scene_sx_1007 = (scene_sy_1009 = (f64(1.0) + f64((f64(0.3) * f64(scene_pu_1001)))))));
let scene_wob_1011:f64=(f64((f64(0.28) * f64(exp((f64(-(scene_k_969)) * f64(4.0)))))) * f64(sin((f64(scene_k_969) * f64(26.0)))));let scene_white_1013:bool=($logical4080=(scene_k_969 < f64(0.06)),$logical4080?true:(scene_pu_1001 > f64(0.0)));
if((scene_sx_1007 > f64(0.1)))scene_bang_836(scene_p_967,scene_C_930,0.0,scene_m_938.v_y,scene_sx_1007,scene_sy_1009,scene_wob_1011,scene_white_1013);
scene_p_967.glow(0.0,(f64(scene_m_938.v_y) - f64(13.0)),20.0,$get4081(scene_C_930,5.0),(f64(0.35) + f64(((scene_white_1013?0.3:0.0)))));
if(($logical4082=(scene_k_969 > f64(0.6)),$logical4082?(scene_k_969 < f64(0.85)):false))sparkle(scene_p_967,-(3.0),(f64(scene_m_938.v_y) - f64(22.0)),(f64(3.5) * f64(sin((f64(((f64(((f64(scene_k_969) - f64(0.6)))) / f64(0.25)))) * f64(Math.PI))))),$get4083(scene_C_930,7.0),$get4084(scene_C_930,6.0),0.4);}
scene_ps_934.draw();
scene_lights_936.draw();}
function scene_fn998(scene_q_999:f64=NaN):f64{return (((scene_q_999 < f64(0.5))?WHITE:$get4085(scene_C_930,5.0)));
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
let support_PF_615:Record1579=$object4086(1.0,2.0,4.0);
let support_B_617:Record1591=$object4087(0.0,1.0,2.0);
let scene_HEAD_840:f64=-(40.0);let scene_REST_842:f64=-(45.0);let scene_POP_844:f64=1.1;
function $array3978(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3979():Record473{const r=new Record473();return r;}
function $get3981(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3982(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3984(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3988(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push3989(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3990():Record514{const r=new Record514();return r;}
function $get3992(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get3994(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object3996(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3999(a0:f64):Record1502{const r=new Record1502();r.v_length=a0;return r;}
function $from4001(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4003(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4007(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4012():Record2422{const r=new Record2422();return r;}
function $array4013(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4031(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4032(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4035(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4039(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4041(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4043(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4044(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4040(a0:Rng,a1:Array<f64>):Record3120{const r=new Record3120();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get4045(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4048(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4049(a0:f64,a1:f64,a2:f64,a3:bool):Record3147{const r=new Record3147();r.v_y=a0;r.v_vy=a1;r.v_sq=a2;r.v_landed=a3;r.has_v_landed=true;return r;}
function $object4050(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3173{const r=new Record3173();r.v_update=a0;r.v_draw=a1;return r;}
function $get4053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4058(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4059(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4060(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4068(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4069(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4070(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4071(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4073(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4081(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4083(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4084(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4085(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4086(a0:f64,a1:f64,a2:f64):Record1579{const r=new Record1579();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4087(a0:f64,a1:f64,a2:f64):Record1591{const r=new Record1591();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4089(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1636|null,a12:f64,a13:f64):Record1636|null{const r=new Record1636();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4091(a:Array<Record1636|null>,i:f64):Record1636|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1636>(0);}
function $array4098(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4100(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4101(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4102(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4103(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4104(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4105():Record1601{const r=new Record1601();return r;}
let savedFx:Record3173=changetype<Record3173>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1014();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_838(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
