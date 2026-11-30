// Native port of impacts/blunt-hit; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1580{v_length:f64=NaN;}
class Record2500{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record861{v_light:f64=NaN;v_body:f64=NaN;v_shade:f64=NaN;v_dust:f64=NaN;v_lip:f64=NaN;}
class Record2968{v_length:f64=NaN;}
class Record860{v_s:f64=NaN;v_pts:Array<f64>=changetype<Array<f64>>(0);v_life:f64=NaN;v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_max:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_pvy:f64=NaN;}
class Record1085{v_palette:Array<f64>=changetype<Array<f64>>(0);v_warm:f64=NaN;v_dust:f64=NaN;v_clod:f64=NaN;v_height:f64=NaN;v_seed:f64=NaN;}
class Record3293{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3334{v_length:f64=NaN;}
class Record3340{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;v_r0:f64=NaN;v_t0:f64=NaN;v_out:f64=NaN;v_back:f64=NaN;}
class Record3398{v_length:f64=NaN;}
class Record3438{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_r:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_t0:f64=NaN;v_lift:f64=NaN;}
class Record3704{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record860|null>=changetype<Array<Record860|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record3293=$object4743()){(this.v_list = []);
(this.v_ground = ($nullish4744=support_opts_625.v_ground,($nullish4744==null?(support_fn628):$nullish4744)));}
add(support_b_635:Record860|null=changetype<Record860>(0)):void{let support_life_637:f64=($nullish4726=support_b_635!.v_life,(isNaN($nullish4726)?1.0:$nullish4726));
this.v_list.push($object4727(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record860|null=$get4729(this.v_list,support_i_649);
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
if(($logical4731=($logical4730=(support_b_651!.v_g <= f64(0.0)),$logical4730?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4731?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4732=(support_b_651!.v_bounce > f64(0.0)),$logical4732?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4733=this.v_list;for(let $i4734:i32=0;$i4734<$items4733.length;$i4734++){let support_b_663:Record860|null=$items4733[$i4734];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4736(((($nullish4737=support_b_663!.v_ramp,($nullish4737==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4737))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4738(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4739(support_R_673,(f64(support_n_675) - f64(1.0))):$get4740(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4741(support_R_673,(f64(support_n_675) - f64(3.0))):$get4742(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1657{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1669{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical4617:bool=false;
let $logical4626:f64=NaN;
let $logical4627:f64=NaN;
let $logical4646:bool=false;
let $nullish4654:f64=NaN;
let $nullish4655:f64=NaN;
let $logical4656:bool=false;
let $logical4657:bool=false;
let $logical4658:bool=false;
let $logical4659:bool=false;
let $logical4661:bool=false;
let $logical4663:bool=false;
let $logical4664:bool=false;
let $nullish4688:f64=NaN;
let $logical4693:bool=false;
let $logical4701:bool=false;
let $logical4706:bool=false;
let $nullish4726:f64=NaN;
let $logical4730:bool=false;
let $logical4731:bool=false;
let $logical4732:bool=false;
let $nullish4735:Array<f64>=changetype<Array<f64>>(0);
let $nullish4737:Array<f64>=changetype<Array<f64>>(0);
let $nullish4744:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_n_1075:Array<f64>=changetype<Array<f64>>(0);
let scene_end_1073:Array<f64>=changetype<Array<f64>>(0);
let scene_tip_1071:Array<f64>=changetype<Array<f64>>(0);
let scene_sa_1065:f64=NaN;
let scene_ca_1063:f64=NaN;
let scene_R0_1036:f64=NaN;
let scene_f_1034:f64=NaN;
let scene_a_1018:f64=NaN;
let scene_t_991:f64=NaN;
let scene_kicks_989:Array<Record3438>=changetype<Array<Record3438>>(0);
let scene_puffs_962:Array<Record3438>=changetype<Array<Record3438>>(0);
let scene_wedges_953:Array<Record3340>=changetype<Array<Record3340>>(0);
let scene_bits_951:support_Class619=changetype<support_Class619>(0);
let scene_lights_949:Lights=changetype<Lights>(0);
let scene_st_947:Record861=changetype<Record861>(0);
let scene_DUST_945:f64=NaN;
let scene_WARM_943:f64=NaN;
let scene_PH_936:f64=NaN;
let scene_Y_934:f64=NaN;
let scene_X_932:f64=NaN;
let scene_R_930:Rng=changetype<Rng>(0);
let scene_C_928:Array<f64>=changetype<Array<f64>>(0);
let shared_sa_877:f64=NaN;
let shared_ca_875:f64=NaN;
let shared_fade_873:f64=NaN;
let shared_n_871:f64=NaN;
let shared_r_869:f64=NaN;
let shared_st_867:Record861=changetype<Record861>(0);
let shared_b_866:Record860|null=changetype<Record860>(0);
let shared_R_855:Rng=changetype<Rng>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4617=(numbers_t_415 <= f64(numbers_t0_416)),$logical4617?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4618((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4619()):Array<Array<f64>|null>{const $bind4620:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4620.v_jag)?0.22:$bind4620.v_jag);let shape_depth_485:f64=(isNaN($bind4620.v_depth)?5.0:$bind4620.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4621(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4623:Array<f64>|null=$get4622(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4623![0];let shape_ay_498:f64=$bind4623![1];const $bind4625:Array<f64>|null=$get4624(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4625![0];let shape_by_503:f64=$bind4625![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4629(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4626=shape_L_509,truth($logical4626)?$logical4626:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4627=shape_L_509,truth($logical4627)?$logical4627:1.0)))))) * f64(shape_off_511))))],$get4628(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4630()):Array<Array<Array<f64>|null>>{const $bind4631:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4631.v_count)?3.0:$bind4631.v_count);let shape_len_523:f64=(isNaN($bind4631.v_len)?20.0:$bind4631.v_len);let shape_jag_525:f64=(isNaN($bind4631.v_jag)?0.3:$bind4631.v_jag);let shape_spread_527:f64=(isNaN($bind4631.v_spread)?0.9:$bind4631.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4633:Array<f64>|null=$get4632(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4633![0];let shape_y_538:f64=$bind4633![1];const $bind4635:Array<f64>|null=$get4634(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4635![0];let shape_py_543:f64=$bind4635![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4636(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4641(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4643((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4644(support_R_707,(f64(support_n_709) - f64(2.0))):$get4645(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4646=(support_r_739 <= f64(0.0)),$logical4646?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4647((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4648(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4649(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4650(support_R_750,(f64(support_n_752) - f64(3.0))):$get4651(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2500=$object4652()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4653((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4654=support_opts_786.v_a,(isNaN($nullish4654)?1.0:$nullish4654));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4655=support_opts_786.v_glint,(isNaN($nullish4655)?-(1.0):$nullish4655));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4659=($logical4657=($logical4656=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4656?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4657?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4659?true:(($logical4658=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4658?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4660(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4661=(support_glint_805 >= f64(0.0)),$logical4661?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4662(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4664=($logical4663=(support_u_816 >= f64(0.0)),$logical4663?(support_u_816 <= f64(1.0)):false),$logical4664?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stone_836(shared_c_847:f64=NaN):Record861{(shared_c_847 = hex(shared_c_847));
return $object4665(mix(scale(shared_c_847,1.35),WHITE,0.08),shared_c_847,scale(shared_c_847,0.64),mix(scale(shared_c_847,1.2),rgb(150.0,140.0,150.0),0.3),mix(scale(shared_c_847,1.55),WHITE,0.12));
return changetype<Record861>(0);}
function shared_fn854($arg0:Rng=changetype<Rng>(0),shared_n_856:f64=6.0):Array<f64>{shared_R_855=$arg0;return $from4668(shared_n_856,shared_fn859);
return changetype<Array<f64>>(0);}
function shared_fn859():f64{return shared_R_855.range(0.7,1.12);
return NaN;}
function shared_rock_838(shared_p_865:Writer=changetype<Writer>(0),$arg1:Record860|null=changetype<Record860>(0),$arg2:Record861=changetype<Record861>(0)):void{shared_b_866=$arg1;shared_st_867=$arg2;shared_r_869=(f64(0.75) + f64((f64(shared_b_866!.v_s) * f64(0.8))));shared_n_871=shared_b_866!.v_pts.length;shared_fade_873=Math.min(1.0,(f64(shared_b_866!.v_life) / f64(0.5)));shared_ca_875=cos(shared_b_866!.v_a);shared_sa_877=sin(shared_b_866!.v_a);
shared_p_865.shade((f64((f64(shared_b_866!.v_x) - f64(shared_r_869))) - f64(2.0)),(f64((f64(shared_b_866!.v_y) - f64(shared_r_869))) - f64(2.0)),(f64((f64(shared_b_866!.v_x) + f64(shared_r_869))) + f64(2.0)),(f64((f64(shared_b_866!.v_y) + f64(shared_r_869))) + f64(2.0)),shared_fn883);}
function shared_fn883(shared_x_884:f64=NaN,shared_y_885:f64=NaN,shared_out_886:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_888:f64=(f64(shared_x_884) - f64(shared_b_866!.v_x));let shared_dy_890:f64=(f64(shared_y_885) - f64(shared_b_866!.v_y));let shared_u_892:f64=(f64((f64(shared_dx_888) * f64(shared_ca_875))) + f64((f64(shared_dy_890) * f64(shared_sa_877))));let shared_v_894:f64=(f64((f64(-(shared_dx_888)) * f64(shared_sa_877))) + f64((f64(shared_dy_890) * f64(shared_ca_875))));let shared_d_896:f64=hypot(shared_u_892,shared_v_894);
let shared_ang_898:f64=atan2(shared_v_894,shared_u_892);
if((shared_ang_898 < f64(0.0)))(shared_ang_898 += TAU);
let shared_f_900:f64=(f64(((f64(shared_ang_898) / f64(TAU)))) * f64(shared_n_871));let shared_i_902:f64=(f64(Math.floor(shared_f_900)) % f64(shared_n_871));let shared_w_904:f64=(f64(shared_f_900) - f64(Math.floor(shared_f_900)));let shared_edge_906:f64=(f64(shared_r_869) * f64(((f64((f64($get4669(shared_b_866!.v_pts,shared_i_902)) * f64(((f64(1.0) - f64(shared_w_904)))))) + f64((f64($get4670(shared_b_866!.v_pts,(f64(((f64(shared_i_902) + f64(1.0)))) % f64(shared_n_871)))) * f64(shared_w_904)))))));
if((shared_d_896 > f64((f64(shared_edge_906) + f64(0.85)))))return NaN;
(shared_out_886.a = shared_fade_873);
if((shared_d_896 > f64(shared_edge_906)))return shared_OUTLINE_840;
let shared_lit_908:f64=cos((f64((f64((f64(((f64(((f64(shared_i_902) + f64(0.5)))) / f64(shared_n_871)))) * f64(TAU))) + f64(shared_b_866!.v_a))) - f64(shared_LIGHT_842)));
if((shared_d_896 < f64((f64(shared_edge_906) * f64(0.42)))))return ((shared_lit_908 > f64(0.55))?shared_st_867.v_light:shared_st_867.v_body);
return ((shared_lit_908 > f64(0.35))?shared_st_867.v_light:((shared_lit_908 < f64(-(0.4)))?shared_st_867.v_shade:shared_st_867.v_body));
return NaN;}
function scene_fn918(scene_r_919:f64=NaN,scene_a_920:f64=NaN,scene_ph_921:f64=NaN):f64{return (f64(scene_r_919) * f64(((f64((f64(1.0) + f64((f64(0.15) * f64(sin((f64((f64(5.0) * f64(scene_a_920))) + f64(scene_ph_921)))))))) + f64((f64(0.08) * f64(sin((f64((f64(9.0) * f64(scene_a_920))) + f64((f64(scene_ph_921) * f64(2.3))))))))))));
return NaN;}
function scene_create_910(scene_o_926:Record1085=changetype<Record1085>(0)):Record3704{scene_C_928=fit(scene_o_926.v_palette,7.0);scene_R_930=new Rng(scene_o_926.v_seed);scene_X_932=0.0;scene_Y_934=-(scene_o_926.v_height);scene_PH_936=scene_R_930.range(0.0,TAU);let scene_floor_938:((a0:f64)=>f64)=scene_fn941;
scene_WARM_943=hex(scene_o_926.v_warm);scene_DUST_945=hex(scene_o_926.v_dust);scene_st_947=shared_stone_836(scene_o_926.v_clod);
scene_lights_949=new Lights();scene_bits_951=new support_Class619($object4671(scene_floor_938));
scene_lights_949.add(scene_X_932,scene_Y_934,48.0,scene_WARM_943,0.6,0.4);
scene_lights_949.add(scene_X_932,scene_Y_934,16.0,WHITE,0.6,0.07);
scene_lights_949.add(scene_X_932,-(2.0),36.0,scene_WARM_943,0.25,0.4);
scene_wedges_953=$from4674(9.0,scene_fn958);
scene_puffs_962=$from4677(30.0,scene_fn967);
{let scene_i_977:f64=0.0;for(;(scene_i_977 < f64(5.0));scene_i_977++)scene_puffs_962.push($object4678((f64(scene_X_932) + f64(scene_R_930.range(-(6.0),6.0))),(f64(scene_Y_934) - f64(scene_R_930.range(3.0,6.0))),scene_R_930.range(-(30.0),30.0),-(scene_R_930.range(20.0,45.0)),scene_R_930.range(3.5,5.5),scene_R_930.range(0.6,0.85),0.0,scene_R_930.range(0.05,0.1),scene_R_930.range(14.0,24.0)));}
{const $items4680=scene_puffs_962;for(let $i4681:i32=0;$i4681<$items4680.length;$i4681++){let scene_q_979:Record3438=$items4680[$i4681];(scene_q_979.v_max = scene_q_979.v_life);}}
{let scene_i_981:f64=0.0;for(;(scene_i_981 < f64(5.0));scene_i_981++){let scene_s_983:f64=scene_R_930.sign();let scene_a_985:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_s_983) * f64(scene_R_930.range(0.5,1.3)))));let scene_v_987:f64=scene_R_930.range(70.0,140.0);
scene_bits_951.add($object4682(support_B_617.v_CHUNK,(f64(scene_X_932) + f64((f64(scene_s_983) * f64(scene_R_930.range(4.0,8.0))))),(f64(scene_Y_934) + f64(scene_R_930.range(-(3.0),3.0))),(f64(cos(scene_a_985)) * f64(scene_v_987)),(f64(sin(scene_a_985)) * f64(scene_v_987)),1.0,0.6,0.28,scene_R_930.range(0.65,0.85),scene_R_930.range(0.0,TAU),(f64(scene_s_983) * f64(scene_R_930.range(8.0,16.0))),(scene_R_930.chance(0.4)?2.0:1.0),shared_rockShape_849(scene_R_930,6.0),0.0));}}
scene_kicks_989=[];
scene_t_991=0.0;
return $object4683(scene_fn995,scene_fn1009);
return changetype<Record3704>(0);}
function scene_fn941($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn958(scene___959:f64=NaN,scene_i_960:f64=NaN):Record3340{return ($object4684((f64((f64(((f64(scene_i_960) / f64(9.0)))) * f64(TAU))) + f64(scene_R_930.range(-(0.2),0.2))),scene_R_930.range(6.0,15.0),scene_R_930.range(3.2,5.0),scene_R_930.range(13.0,16.0),scene_R_930.range(0.015,0.04),scene_R_930.range(0.04,0.06),scene_R_930.range(0.09,0.14)));
return changetype<Record3340>(0);}
function scene_fn967(scene___968:f64=NaN,scene_i_969:f64=NaN):Record3438{let scene_a_971:f64=(f64((f64(((f64(scene_i_969) / f64(30.0)))) * f64(TAU))) + f64(scene_R_930.range(-(0.12),0.12)));let scene_side_973:f64=Math.abs(cos(scene_a_971));let scene_v_975:f64=(f64(scene_R_930.range(40.0,140.0)) * f64(((f64(0.6) + f64((f64(0.5) * f64(scene_side_973)))))));
return $object4685((f64(scene_X_932) + f64((f64(cos(scene_a_971)) * f64(9.0)))),(f64(scene_Y_934) + f64((f64(sin(scene_a_971)) * f64(6.0)))),(f64(cos(scene_a_971)) * f64(scene_v_975)),(f64((f64(sin(scene_a_971)) * f64(scene_v_975))) * f64(0.5)),(f64(scene_R_930.range(2.4,6.2)) * f64(((f64(0.75) + f64((f64(0.35) * f64(scene_side_973))))))),scene_R_930.range(0.35,0.85),0.0,scene_R_930.range(0.03,0.1),scene_R_930.range(4.0,16.0));
return changetype<Record3438>(0);}
function scene_fn995(scene_dt_996:f64=NaN):void{(scene_t_991 += scene_dt_996);
{const $items4686=scene_puffs_962;for(let $i4687:i32=0;$i4687<$items4686.length;$i4687++){let scene_q_998:Record3438=$items4686[$i4687];{if((scene_t_991 < f64(scene_q_998.v_t0)))continue;
(scene_q_998.v_life -= scene_dt_996);
(scene_q_998.v_vx -= (f64((f64(scene_q_998.v_vx) * f64(4.5))) * f64(scene_dt_996)));
(scene_q_998.v_vy -= (f64((f64((f64(scene_q_998.v_vy) * f64(4.5))) * f64(scene_dt_996))) + f64((f64((($nullish4688=scene_q_998.v_lift,(isNaN($nullish4688)?6.0:$nullish4688)))) * f64(scene_dt_996)))));
(scene_q_998.v_x += (f64(scene_q_998.v_vx) * f64(scene_dt_996)));
(scene_q_998.v_y += (f64(scene_q_998.v_vy) * f64(scene_dt_996)));}}}
{const $items4689=scene_bits_951.v_list;for(let $i4690:i32=0;$i4690<$items4689.length;$i4690++){let scene_b_1000:Record860|null=$items4689[$i4690];(scene_b_1000!.v_pvy = scene_b_1000!.v_vy);}}
scene_bits_951.update(scene_dt_996);
{const $items4691=scene_bits_951.v_list;for(let $i4692:i32=0;$i4692<$items4691.length;$i4692++){let scene_b_1002:Record860|null=$items4691[$i4692];if(($logical4693=(scene_b_1002!.v_pvy > f64(60.0)),$logical4693?(scene_b_1002!.v_vy <= f64(0.0)):false)){{let scene_i_1004:f64=0.0;for(;(scene_i_1004 < f64(2.0));scene_i_1004++)scene_kicks_989.push($object4694(scene_b_1002!.v_x,-(1.0),(f64(scene_R_930.sign()) * f64(scene_R_930.range(8.0,22.0))),-(scene_R_930.range(3.0,10.0)),scene_R_930.range(1.2,2.0),0.4,0.4,0.0));}
(scene_b_1002!.v_pvy = 0.0);}}}
{const $items4696=scene_kicks_989;for(let $i4697:i32=0;$i4697<$items4696.length;$i4697++){let scene_q_1006:Record3438=$items4696[$i4697];{(scene_q_1006.v_life -= scene_dt_996);
(scene_q_1006.v_vx -= (f64((f64(scene_q_1006.v_vx) * f64(4.0))) * f64(scene_dt_996)));
(scene_q_1006.v_vy -= (f64((f64(scene_q_1006.v_vy) * f64(4.0))) * f64(scene_dt_996)));
(scene_q_1006.v_x += (f64(scene_q_1006.v_vx) * f64(scene_dt_996)));
(scene_q_1006.v_y += (f64(scene_q_1006.v_vy) * f64(scene_dt_996)));}}}
scene_lights_949.update(scene_dt_996);}
function scene_fn1009(scene_p_1010:Writer=changetype<Writer>(0)):void{{const $items4698=$spread4700(scene_puffs_962,scene_kicks_989);for(let $i4699:i32=0;$i4699<$items4698.length;$i4699++){let scene_q_1012:Record3438=$items4698[$i4699];{let scene_k_1014:f64=(f64(scene_q_1012.v_life) / f64(scene_q_1012.v_max));
if(($logical4701=(scene_t_991 < f64(scene_q_1012.v_t0)),$logical4701?true:(scene_k_1014 <= f64(0.0))))continue;
let scene_r_1016:f64=(f64(scene_q_1012.v_r) * f64(((f64(0.7) + f64((f64(((f64(1.0) - f64(scene_k_1014)))) * f64(0.85)))))));scene_a_1018=(f64(pow(scene_k_1014,1.25)) * f64(Math.min(1.0,(f64(((f64(scene_t_991) - f64(scene_q_1012.v_t0)))) / f64(0.03)))));let scene_c_1020:f64=mix(scene_DUST_945,scene_WARM_943,(f64(clamp((f64(1.0) - f64((f64(((f64(scene_t_991) - f64(0.03)))) / f64(0.25)))))) * f64(0.55)));
scene_p_1010.discAlpha(scene_q_1012.v_x,scene_q_1012.v_y,scene_r_1016,scene_c_1020,scene_fn1024);
scene_p_1010.discAlpha((f64(scene_q_1012.v_x) - f64((f64(scene_r_1016) * f64(0.22)))),(f64(scene_q_1012.v_y) - f64((f64(scene_r_1016) * f64(0.32)))),(f64(scene_r_1016) * f64(0.58)),mix(scene_c_1020,WHITE,0.55),scene_fn1029);}}}
{const $items4702=scene_bits_951.v_list;for(let $i4703:i32=0;$i4703<$items4702.length;$i4703++){let scene_b_1032:Record860|null=$items4702[$i4703];shared_rock_838(scene_p_1010,scene_b_1032,scene_st_947);}}
if((scene_t_991 < f64(0.058))){scene_f_1034=((scene_t_991 < f64(0.025))?0.0:1.0);scene_R0_1036=(truth(scene_f_1034)?13.5:11.5);
scene_p_1010.shade((f64(scene_X_932) - f64((f64(scene_R0_1036) * f64(1.4)))),(f64(scene_Y_934) - f64((f64(scene_R0_1036) * f64(1.4)))),(f64(scene_X_932) + f64((f64(scene_R0_1036) * f64(1.4)))),(f64(scene_Y_934) + f64((f64(scene_R0_1036) * f64(1.4)))),scene_fn1041);}
{const $items4704=scene_wedges_953;for(let $i4705:i32=0;$i4705<$items4704.length;$i4705++){let scene_w_1055:Record3340=$items4704[$i4705];{let scene_u_1057:f64=(f64(scene_t_991) - f64(scene_w_1055.v_t0));
if(($logical4706=(scene_u_1057 < f64(0.0)),$logical4706?true:(scene_u_1057 > f64((f64(scene_w_1055.v_out) + f64(scene_w_1055.v_back))))))continue;
let scene_s_1059:f64=((scene_u_1057 < f64(scene_w_1055.v_out))?ease_outCubic((f64(scene_u_1057) / f64(scene_w_1055.v_out))):(f64(1.0) - f64(ease_inQuad((f64(((f64(scene_u_1057) - f64(scene_w_1055.v_out)))) / f64(scene_w_1055.v_back))))));let scene_L_1061:f64=(f64(scene_w_1055.v_len) * f64(scene_s_1059));
if((scene_L_1061 < f64(1.5)))continue;
scene_ca_1063=cos(scene_w_1055.v_a);scene_sa_1065=sin(scene_w_1055.v_a);let scene_r0_1067:f64=(f64(scene_w_1055.v_r0) + f64((f64(2.0) * f64(scene_s_1059))));let scene_hw_1069:f64=(f64(((f64(scene_w_1055.v_w) * f64(((f64(0.6) + f64((f64(0.4) * f64(scene_s_1059))))))))) / f64(2.0));
scene_tip_1071=[(f64(scene_X_932) + f64((f64(scene_ca_1063) * f64(scene_r0_1067)))),(f64(scene_Y_934) + f64((f64(scene_sa_1065) * f64(scene_r0_1067))))];scene_end_1073=[(f64(scene_X_932) + f64((f64(scene_ca_1063) * f64(((f64(scene_r0_1067) + f64(scene_L_1061))))))),(f64(scene_Y_934) + f64((f64(scene_sa_1065) * f64(((f64(scene_r0_1067) + f64(scene_L_1061)))))))];scene_n_1075=[(f64(-(scene_sa_1065)) * f64(scene_hw_1069)),(f64(scene_ca_1063) * f64(scene_hw_1069))];
let scene_wedge_1077:((a0:f64)=>Array<Array<f64>>)=scene_fn1081;
scene_p_1010.poly(changetype<Array<Array<f64>>>(scene_wedge_1077(1.0)),$get4707(scene_C_928,1.0));
scene_p_1010.poly(changetype<Array<Array<f64>>>(scene_wedge_1077(0.0)),((scene_u_1057 < f64((f64(scene_w_1055.v_out) + f64(0.02))))?WHITE:$get4708(scene_C_928,5.0)));}}}
let scene_pop_1084:f64=exp((f64(-(scene_t_991)) / f64(0.06)));
if((scene_pop_1084 > f64(0.02)))scene_p_1010.glow(scene_X_932,scene_Y_934,28.0,scene_WARM_943,(f64(0.5) * f64(scene_pop_1084)));
scene_lights_949.draw();}
function scene_fn1024(scene_d_1025:f64=NaN,$arg1:f64=NaN):f64{return (f64((f64(0.58) * f64(scene_a_1018))) * f64(((f64(1.0) - f64((f64((f64(scene_d_1025) * f64(scene_d_1025))) * f64(0.75)))))));
return NaN;}
function scene_fn1029(scene_d_1030:f64=NaN,$arg1:f64=NaN):f64{return (f64((f64(0.48) * f64(scene_a_1018))) * f64(((f64(1.0) - f64((f64(scene_d_1030) * f64(scene_d_1030)))))));
return NaN;}
function scene_fn1041(scene_x_1042:f64=NaN,scene_y_1043:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1045:f64=(f64(scene_x_1042) - f64(scene_X_932));let scene_dy_1047:f64=(f64(((f64(scene_y_1043) - f64(scene_Y_934)))) * f64(((truth(scene_f_1034)?1.25:1.1))));let scene_d_1049:f64=hypot(scene_dx_1045,scene_dy_1047);let scene_ro_1051:f64=scene_lump_912(scene_R0_1036,atan2(scene_dy_1047,scene_dx_1045),(f64(scene_PH_936) + f64((f64(scene_f_1034) * f64(0.6)))));
if((scene_d_1049 > f64(scene_ro_1051)))return NaN;
let scene_q_1053:f64=(f64(scene_d_1049) / f64(scene_ro_1051));
return ((scene_f_1034 == 0.0)?(((scene_q_1053 < f64(0.55))?WHITE:((scene_q_1053 < f64(0.86))?$get4709(scene_C_928,5.0):$get4710(scene_C_928,4.0)))):((scene_q_1053 < f64(0.3))?WHITE:((scene_q_1053 < f64(0.72))?$get4711(scene_C_928,5.0):((scene_q_1053 < f64(0.9))?$get4712(scene_C_928,4.0):$get4713(scene_C_928,3.0)))));
return NaN;}
function scene_fn1081(scene_g_1082:f64=NaN):Array<Array<f64>>{return [[(f64($get4714(scene_tip_1071,0.0)) - f64((f64(scene_ca_1063) * f64(scene_g_1082)))),(f64($get4715(scene_tip_1071,1.0)) - f64((f64(scene_sa_1065) * f64(scene_g_1082))))],[(f64((f64($get4716(scene_end_1073,0.0)) + f64((f64($get4717(scene_n_1075,0.0)) * f64(((f64(1.0) + f64((f64(scene_g_1082) * f64(0.45)))))))))) + f64((f64(scene_ca_1063) * f64(scene_g_1082)))),(f64((f64($get4718(scene_end_1073,1.0)) + f64((f64($get4719(scene_n_1075,1.0)) * f64(((f64(1.0) + f64((f64(scene_g_1082) * f64(0.45)))))))))) + f64((f64(scene_sa_1065) * f64(scene_g_1082))))],[(f64((f64($get4720(scene_end_1073,0.0)) - f64((f64($get4721(scene_n_1075,0.0)) * f64(((f64(1.0) + f64((f64(scene_g_1082) * f64(0.45)))))))))) + f64((f64(scene_ca_1063) * f64(scene_g_1082)))),(f64((f64($get4722(scene_end_1073,1.0)) - f64((f64($get4723(scene_n_1075,1.0)) * f64(((f64(1.0) + f64((f64(scene_g_1082) * f64(0.45)))))))))) + f64((f64(scene_sa_1065) * f64(scene_g_1082))))]];
return changetype<Array<Array<f64>>>(0);}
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
let support_PF_615:Record1657=$object4724(1.0,2.0,4.0);
let support_B_617:Record1669=$object4725(0.0,1.0,2.0);
let shared_OUTLINE_840:f64=hex(-14543846.0);
let shared_LIGHT_842:f64=atan2(-(1.0),-(1.0));
let shared_rockShape_849:((a0:Rng,a1:f64)=>Array<f64>)=shared_fn854;
let scene_lump_912:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn918;
function $array4618(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4619():Record473{const r=new Record473();return r;}
function $get4621(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4622(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4624(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4628(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4629(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4630():Record514{const r=new Record514();return r;}
function $get4632(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4634(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4636(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4639(a0:f64):Record1580{const r=new Record1580();r.v_length=a0;return r;}
function $from4641(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4643(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4644(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4645(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4647(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4652():Record2500{const r=new Record2500();return r;}
function $array4653(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4660(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4665(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record861{const r=new Record861();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_lip=a4;return r;}
function $object4666(a0:f64):Record2968{const r=new Record2968();r.v_length=a0;return r;}
function $from4668(n:f64,cb:(()=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $get4669(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4670(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4671(a0:((a0:f64)=>f64)):Record3293{const r=new Record3293();r.v_ground=a0;return r;}
function $object4672(a0:f64):Record3334{const r=new Record3334();r.v_length=a0;return r;}
function $from4674(n:f64,cb:((a0:f64,a1:f64)=>Record3340)):Array<Record3340>{const out=new Array<Record3340>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4675(a0:f64):Record3398{const r=new Record3398();r.v_length=a0;return r;}
function $from4677(n:f64,cb:((a0:f64,a1:f64)=>Record3438)):Array<Record3438>{const out=new Array<Record3438>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4678(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record3438{const r=new Record3438();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r=a4;r.v_life=a5;r.v_max=a6;r.v_t0=a7;r.v_lift=a8;return r;}
function $object4682(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>,a13:f64):Record860|null{const r=new Record860();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_pts=a12;r.v_pvy=a13;return r;}
function $object4683(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3704{const r=new Record3704();r.v_update=a0;r.v_draw=a1;return r;}
function $object4684(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record3340{const r=new Record3340();r.v_a=a0;r.v_len=a1;r.v_w=a2;r.v_r0=a3;r.v_t0=a4;r.v_out=a5;r.v_back=a6;return r;}
function $object4685(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record3438{const r=new Record3438();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r=a4;r.v_life=a5;r.v_max=a6;r.v_t0=a7;r.v_lift=a8;return r;}
function $object4694(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record3438{const r=new Record3438();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r=a4;r.v_life=a5;r.v_max=a6;r.v_t0=a7;return r;}
function $spread4700(a0:Array<Record3438>,a1:Array<Record3438>):Array<Record3438>{const r=new Array<Record3438>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);for(let i:i32=0;i<a1.length;i++)r.push(a1[i]);return r;}
function $get4707(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4711(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4714(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4717(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4724(a0:f64,a1:f64,a2:f64):Record1657{const r=new Record1657();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4725(a0:f64,a1:f64,a2:f64):Record1669{const r=new Record1669();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4727(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record860|null,a12:f64,a13:f64):Record860|null{const r=new Record860();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(a11!.v_pts!=null){r.v_pts=a11!.v_pts;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(!isNaN(a11!.v_pvy)){r.v_pvy=a11!.v_pvy;}r.v_life=a12;r.v_max=a13;return r;}
function $get4729(a:Array<Record860|null>,i:f64):Record860|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record860>(0);}
function $array4736(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4743():Record3293{const r=new Record3293();return r;}
let savedFx:Record3704=changetype<Record3704>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1085();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_warm=PARAM[23];o.v_dust=PARAM[24];o.v_clod=PARAM[25];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_910(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
