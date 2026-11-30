// Native port of impacts/crit-hit; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1621{v_length:f64=NaN;}
class Record2541{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record844{v_len:Array<f64>=changetype<Array<f64>>(0);v_w:Array<f64>=changetype<Array<f64>>(0);v_fwd:f64=NaN;v_back:f64=NaN;v_jag:f64=NaN;v_jit:f64=NaN;}
class Record2964{v_length:f64=NaN;}
class Record3079{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record3269{v_gap:f64=NaN;v_dr:f64=NaN;v_a:f64=NaN;v_w:f64=NaN;}
class Record1130{v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_aim:f64=NaN;v_seed:f64=NaN;}
class Record3709{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3737{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3801{v_length:f64=NaN;}
class Record1755{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record4243{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3485{v0:f64=NaN;v1:f64=NaN;v2:f64=NaN;v3:f64=NaN;v4:Array<f64>=changetype<Array<f64>>(0);}
class support_Class619{v_list:Array<Record1755|null>=changetype<Array<Record1755|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record3737=$object4882()){(this.v_list = []);
(this.v_ground = ($nullish4883=support_opts_625.v_ground,($nullish4883==null?(support_fn628):$nullish4883)));}
add(support_b_635:Record1755|null=changetype<Record1755>(0)):void{let support_life_637:f64=($nullish4865=support_b_635!.v_life,(isNaN($nullish4865)?1.0:$nullish4865));
this.v_list.push($object4866(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1755|null=$get4868(this.v_list,support_i_649);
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
if(($logical4870=($logical4869=(support_b_651!.v_g <= f64(0.0)),$logical4869?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4870?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4871=(support_b_651!.v_bounce > f64(0.0)),$logical4871?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4872=this.v_list;for(let $i4873:i32=0;$i4873<$items4872.length;$i4873++){let support_b_663:Record1755|null=$items4872[$i4873];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4875(((($nullish4876=support_b_663!.v_ramp,($nullish4876==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4876))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4877(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4878(support_R_673,(f64(support_n_675) - f64(1.0))):$get4879(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4880(support_R_673,(f64(support_n_675) - f64(3.0))):$get4881(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1698{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1710{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical4718:bool=false;
let $logical4727:f64=NaN;
let $logical4728:f64=NaN;
let $logical4747:bool=false;
let $nullish4755:f64=NaN;
let $nullish4756:f64=NaN;
let $logical4757:bool=false;
let $logical4758:bool=false;
let $logical4759:bool=false;
let $logical4760:bool=false;
let $logical4762:bool=false;
let $logical4764:bool=false;
let $logical4765:bool=false;
let $logical4779:bool=false;
let $logical4780:bool=false;
let $nullish4783:f64=NaN;
let $logical4791:bool=false;
let $logical4844:bool=false;
let $logical4848:bool=false;
let $logical4852:bool=false;
let $nullish4865:f64=NaN;
let $logical4869:bool=false;
let $logical4870:bool=false;
let $logical4871:bool=false;
let $nullish4874:Array<f64>=changetype<Array<f64>>(0);
let $nullish4876:Array<f64>=changetype<Array<f64>>(0);
let $nullish4883:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_1090:f64=NaN;
let scene_segs_1053:Array<Record3269>=changetype<Array<Record3269>>(0);
let scene_sp_1039:Array<Record3079>=changetype<Array<Record3079>>(0);
let scene_lights_1037:Lights=changetype<Lights>(0);
let scene_bits_1035:support_Class619=changetype<support_Class619>(0);
let scene_ps_1033:Particles=changetype<Particles>(0);
let scene_A_1026:f64=NaN;
let scene_Y_1024:f64=NaN;
let scene_X_1022:f64=NaN;
let scene_R_1020:Rng=changetype<Rng>(0);
let scene_C_1018:Array<f64>=changetype<Array<f64>>(0);
let shared_jit_862:f64=NaN;
let shared_jag_860:f64=NaN;
let shared_back_858:f64=NaN;
let shared_fwd_856:f64=NaN;
let shared_w_854:Array<f64>=changetype<Array<f64>>(0);
let shared_len_852:Array<f64>=changetype<Array<f64>>(0);
let shared_aim_850:f64=NaN;
let shared_n_849:f64=NaN;
let shared_R_848:Rng=changetype<Rng>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4718=(numbers_t_415 <= f64(numbers_t0_416)),$logical4718?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4719((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4720()):Array<Array<f64>|null>{const $bind4721:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4721.v_jag)?0.22:$bind4721.v_jag);let shape_depth_485:f64=(isNaN($bind4721.v_depth)?5.0:$bind4721.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4722(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4724:Array<f64>|null=$get4723(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4724![0];let shape_ay_498:f64=$bind4724![1];const $bind4726:Array<f64>|null=$get4725(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4726![0];let shape_by_503:f64=$bind4726![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4730(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4727=shape_L_509,truth($logical4727)?$logical4727:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4728=shape_L_509,truth($logical4728)?$logical4728:1.0)))))) * f64(shape_off_511))))],$get4729(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4731()):Array<Array<Array<f64>|null>>{const $bind4732:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4732.v_count)?3.0:$bind4732.v_count);let shape_len_523:f64=(isNaN($bind4732.v_len)?20.0:$bind4732.v_len);let shape_jag_525:f64=(isNaN($bind4732.v_jag)?0.3:$bind4732.v_jag);let shape_spread_527:f64=(isNaN($bind4732.v_spread)?0.9:$bind4732.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4734:Array<f64>|null=$get4733(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4734![0];let shape_y_538:f64=$bind4734![1];const $bind4736:Array<f64>|null=$get4735(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4736![0];let shape_py_543:f64=$bind4736![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4737(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4742(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4744((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4745(support_R_707,(f64(support_n_709) - f64(2.0))):$get4746(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4747=(support_r_739 <= f64(0.0)),$logical4747?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4748((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4749(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4750(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4751(support_R_750,(f64(support_n_752) - f64(3.0))):$get4752(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2541=$object4753()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4754((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4755=support_opts_786.v_a,(isNaN($nullish4755)?1.0:$nullish4755));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4756=support_opts_786.v_glint,(isNaN($nullish4756)?-(1.0):$nullish4756));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4760=($logical4758=($logical4757=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4757?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4758?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4760?true:(($logical4759=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4759?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4761(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4762=(support_glint_805 >= f64(0.0)),$logical4762?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4763(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4765=($logical4764=(support_u_816 >= f64(0.0)),$logical4764?(support_u_816 <= f64(1.0)):false),$logical4765?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spikes_836($arg0:Rng=changetype<Rng>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:Record844=$object4766()):Array<Record3079>{shared_R_848=$arg0;shared_n_849=$arg1;shared_aim_850=$arg2;const $bind4767:Record844=$arg3;shared_len_852=($bind4767.v_len==null?[7.0,10.0]:$bind4767.v_len);shared_w_854=($bind4767.v_w==null?[1.5,2.1]:$bind4767.v_w);shared_fwd_856=(isNaN($bind4767.v_fwd)?1.8:$bind4767.v_fwd);shared_back_858=(isNaN($bind4767.v_back)?0.6:$bind4767.v_back);shared_jag_860=(isNaN($bind4767.v_jag)?1.0:$bind4767.v_jag);shared_jit_862=(isNaN($bind4767.v_jit)?0.18:$bind4767.v_jit);return $from4770(shared_n_849,shared_fn867);
return changetype<Array<Record3079>>(0);}
function shared_fn867(shared___868:f64=NaN,shared_i_869:f64=NaN):Record3079{let shared_a_871:f64=(f64((f64(shared_aim_850) + f64((f64(((f64(shared_i_869) / f64(shared_n_849)))) * f64(TAU))))) + f64(shared_R_848.range(-(shared_jit_862),shared_jit_862)));let shared_cb_873:f64=cos((f64(shared_a_871) - f64(shared_aim_850)));
let shared_L_875:f64=(f64((f64(shared_R_848.range($get4771(shared_len_852,0.0),$get4772(shared_len_852,1.0))) * f64(((f64((f64(1.0) + f64((f64(shared_fwd_856) * f64(pow(Math.max(0.0,shared_cb_873),3.0)))))) + f64((f64(shared_back_858) * f64(pow(Math.max(0.0,-(shared_cb_873)),3.0))))))))) * f64(((truth((f64(shared_i_869) % f64(2.0)))?shared_jag_860:1.0))));
return $object4773(shared_a_871,shared_L_875,(f64(shared_R_848.range($get4774(shared_w_854,0.0),$get4775(shared_w_854,1.0))) * f64(((truth((f64(shared_i_869) % f64(2.0)))?Math.sqrt(shared_jag_860):1.0)))));
return changetype<Record3079>(0);}
function shared_star_838(shared_p_887:Writer=changetype<Writer>(0),shared_x_888:f64=NaN,shared_y_889:f64=NaN,shared_list_890:Array<Record3079>=changetype<Array<Record3079>>(0),shared_sc_891:f64=NaN,shared_th_892:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_901:f64=1.0,shared_heart_902:f64=2.4):void{const $bind4776:Array<f64>=$arg6;let shared_rim_894:f64=$bind4776[0];let shared_body_896:f64=$bind4776[1];let shared_inner_898:f64=$bind4776[2];let shared_core_900:f64=$bind4776[3];{let shared_pass_904:f64=0.0;for(;(shared_pass_904 < f64(3.0));shared_pass_904++){const $items4777=shared_list_890;for(let $i4778:i32=0;$i4778<$items4777.length;$i4778++){let shared_s_906:Record3079=$items4777[$i4778];{let shared_c_908:f64=cos(shared_s_906.v_a);let shared_sn_910:f64=sin(shared_s_906.v_a);let shared_L_912:f64=(f64(shared_s_906.v_len) * f64(shared_sc_891));
{let shared_d_914:f64=0.0;for(;(shared_d_914 <= f64(shared_L_912));(shared_d_914 += 0.5)){if(($logical4779=(shared_pass_904 == 2.0),$logical4779?(shared_d_914 > f64((f64(shared_L_912) * f64(0.55)))):false))break;
let shared_hw0_916:f64=(f64((f64((f64(shared_s_906.v_w) * f64(shared_th_892))) * f64(((f64(1.0) - f64((f64(shared_d_914) / f64(shared_L_912)))))))) * f64(Math.min(1.0,(f64(0.5) + f64((f64(shared_d_914) / f64(3.0)))))));
let shared_hw_918:f64=((shared_pass_904 == 0.0)?(f64(shared_hw0_916) + f64(0.8)):((shared_pass_904 == 1.0)?shared_hw0_916:(f64(shared_hw0_916) * f64(0.45))));
let shared_col_920:f64=((shared_pass_904 == 0.0)?shared_rim_894:((shared_pass_904 == 1.0)?(((shared_d_914 < f64((f64(shared_L_912) * f64(0.35))))?shared_inner_898:shared_body_896)):shared_core_900));
{let shared_o_922:f64=-(shared_hw_918);for(;(shared_o_922 <= f64(shared_hw_918));(shared_o_922 += 0.5))shared_p_887.dot((f64((f64(shared_x_888) + f64((f64(shared_c_908) * f64(shared_d_914))))) - f64((f64(shared_sn_910) * f64(shared_o_922)))),(f64((f64(shared_y_889) + f64((f64(shared_sn_910) * f64(shared_d_914))))) + f64((f64(shared_c_908) * f64(shared_o_922)))),shared_col_920,shared_a_901);}}}}}}}
let shared_r_924:f64=(f64((f64(shared_heart_902) * f64(shared_sc_891))) * f64(Math.sqrt(shared_th_892)));
shared_p_887.circle(shared_x_888,shared_y_889,(f64(shared_r_924) + f64(0.8)),shared_inner_898,shared_a_901);
shared_p_887.circle(shared_x_888,shared_y_889,shared_r_924,shared_core_900,shared_a_901);}
function shared_brokenRing_840(shared_p_939:Writer=changetype<Writer>(0),shared_x_940:f64=NaN,shared_y_941:f64=NaN,shared_r_942:f64=NaN,shared_th_943:f64=NaN,shared_segs_944:Array<Record3269>=changetype<Array<Record3269>>(0),shared_brk_945:f64=NaN,shared_c_946:f64=NaN,shared_c2_947:f64=shared_c_946,shared_k_948:f64=1.0,shared_sy_949:f64=1.0,shared_maxY_950:f64=Infinity):void{if(($logical4780=(shared_r_942 <= f64(0.0)),$logical4780?true:(shared_k_948 <= f64(0.0))))return;
let shared_full_952:f64=(f64(TAU) / f64(shared_segs_944.length));
{const $items4781=shared_segs_944;for(let $i4782:i32=0;$i4782<$items4781.length;$i4782++){let shared_s_954:Record3269=$items4781[$i4782];{let shared_span_956:f64=(f64((f64(shared_full_952) * f64(((f64(1.0) - f64((f64(shared_s_954.v_gap) * f64(shared_brk_945)))))))) + f64(0.02));let shared_rr_958:f64=(f64(shared_r_942) * f64(((f64(1.0) + f64((f64(shared_s_954.v_dr) * f64(shared_brk_945)))))));let shared_m_960:f64=Math.max(4.0,Math.ceil((f64((f64(shared_rr_958) * f64(shared_span_956))) * f64(1.8))));
{let shared_j_962:f64=0.0;for(;(shared_j_962 <= f64(shared_m_960));shared_j_962++){let shared_u_964:f64=(f64(shared_j_962) / f64(shared_m_960));let shared_ang_966:f64=(f64(shared_s_954.v_a) + f64((f64(((f64(shared_u_964) - f64(0.5)))) * f64(shared_span_956))));let shared_w_968:f64=Math.max(0.5,(f64((f64(shared_th_943) * f64((($nullish4783=shared_s_954.v_w,(isNaN($nullish4783)?1.0:$nullish4783)))))) * f64(((f64(1.0) - f64((f64(shared_brk_945) * f64(pow(Math.abs((f64((f64(2.0) * f64(shared_u_964))) - f64(1.0))),1.6)))))))));
let shared_ca_970:f64=cos(shared_ang_966);let shared_sa_972:f64=sin(shared_ang_966);
{let shared_o_974:f64=(f64(-(shared_w_968)) / f64(2.0));for(;(shared_o_974 <= f64((f64((f64(shared_w_968) / f64(2.0))) + f64(0.01))));(shared_o_974 += 0.5))if(((f64(shared_y_941) + f64((f64((f64(shared_sa_972) * f64(((f64(shared_rr_958) + f64(shared_o_974)))))) * f64(shared_sy_949)))) < f64(shared_maxY_950)))shared_p_939.dot((f64(shared_x_940) + f64((f64(shared_ca_970) * f64(((f64(shared_rr_958) + f64(shared_o_974))))))),(f64(shared_y_941) + f64((f64((f64(shared_sa_972) * f64(((f64(shared_rr_958) + f64(shared_o_974)))))) * f64(shared_sy_949)))),((shared_o_974 > f64(-(0.26)))?shared_c_946:shared_c2_947),shared_k_948);}}}}}}}
function scene_flare_976(scene_p_989:Writer=changetype<Writer>(0),scene_x_990:f64=NaN,scene_y_991:f64=NaN,scene_L_992:f64=NaN,scene_k_993:f64=NaN,scene_C_994:Array<f64>=changetype<Array<f64>>(0)):void{{const $items4784=[[1.0,0.0,scene_L_992],[0.0,1.0,(f64(scene_L_992) * f64(0.45))],[0.7,0.7,(f64(scene_L_992) * f64(0.16))],[0.7,-(0.7),(f64(scene_L_992) * f64(0.16))]];for(let $i4785:i32=0;$i4785<$items4784.length;$i4785++){const $bind4786:Array<f64>=$items4784[$i4785];let scene_dx_997:f64=$bind4786[0];let scene_dy_999:f64=$bind4786[1];let scene_len_1001:f64=$bind4786[2];{const $items4787=[-(1.0),1.0];for(let $i4788:i32=0;$i4788<$items4787.length;$i4788++){let scene_s_1003:f64=$items4787[$i4788];{let scene_d_1005:f64=1.0;for(;(scene_d_1005 <= f64(scene_len_1001));scene_d_1005++){let scene_u_1007:f64=(f64(scene_d_1005) / f64(scene_len_1001));let scene_a_1009:f64=((scene_u_1007 < f64(0.7))?1.0:(f64(scene_k_993) * f64(((f64(1.6) - f64(scene_u_1007))))));
scene_p_989.dot((f64(scene_x_990) + f64((f64((f64(scene_s_1003) * f64(scene_dx_997))) * f64(scene_d_1005)))),(f64(scene_y_991) + f64((f64((f64(scene_s_1003) * f64(scene_dy_999))) * f64(scene_d_1005)))),((scene_u_1007 < f64(0.35))?WHITE:((scene_u_1007 < f64(0.7))?$get4789(scene_C_994,6.0):$get4790(scene_C_994,5.0))),scene_a_1009);
if(($logical4791=(scene_dy_999 == 0.0),$logical4791?(scene_u_1007 < f64(0.42)):false)){const $items4792=[-(1.0),1.0];for(let $i4793:i32=0;$i4793<$items4792.length;$i4793++){let scene_e_1011:f64=$items4792[$i4793];scene_p_989.dot((f64(scene_x_990) + f64((f64(scene_s_1003) * f64(scene_d_1005)))),(f64(scene_y_991) + f64(scene_e_1011)),((scene_u_1007 < f64(0.2))?$get4794(scene_C_994,6.0):$get4795(scene_C_994,5.0)),((scene_u_1007 < f64(0.3))?1.0:scene_k_993));}}}}}}}}
scene_p_989.glowLine((f64(scene_x_990) - f64(scene_L_992)),scene_y_991,(f64(scene_x_990) + f64(scene_L_992)),scene_y_991,6.0,$get4796(scene_C_994,6.0),(f64(0.5) * f64(scene_k_993)));
scene_p_989.glowLine(scene_x_990,(f64(scene_y_991) - f64((f64(scene_L_992) * f64(0.45)))),scene_x_990,(f64(scene_y_991) + f64((f64(scene_L_992) * f64(0.45)))),4.0,$get4797(scene_C_994,6.0),(f64(0.3) * f64(scene_k_993)));}
function scene_create_978(scene_o_1016:Record1130=changetype<Record1130>(0)):Record4243{scene_C_1018=fit(scene_o_1016.v_palette,8.0);scene_R_1020=new Rng(scene_o_1016.v_seed);scene_X_1022=0.0;scene_Y_1024=-(scene_o_1016.v_height);scene_A_1026=scene_o_1016.v_aim;let scene_floor_1028:((a0:f64)=>f64)=scene_fn1031;
scene_ps_1033=new Particles(scene_R_1020,scene_floor_1028,[$get4803(scene_C_1018,7.0),$get4804(scene_C_1018,6.0),$get4805(scene_C_1018,5.0),$get4806(scene_C_1018,3.0)],0);
scene_bits_1035=new support_Class619($object4807(scene_floor_1028));scene_lights_1037=new Lights();
scene_sp_1039=shared_spikes_836(scene_R_1020,14.0,scene_A_1026,$object4808([11.0,15.0],[1.8,2.5],1.4,0.6,0.5));
$array4811((stableSort<Record3079>((($spread4813(scene_sp_1039))!),scene_fn1044).slice(i32(0.0),i32(2.0)))!,scene_fn1050);
scene_segs_1053=$from4816(7.0,scene_fn1058);
scene_lights_1037.add(scene_X_1022,scene_Y_1024,84.0,$get4817(scene_C_1018,5.0),0.6,0.5);
scene_lights_1037.add(scene_X_1022,scene_Y_1024,30.0,WHITE,0.7,0.1);
scene_lights_1037.add(scene_X_1022,-(4.0),44.0,$get4818(scene_C_1018,4.0),0.3,0.45);
{let scene_i_1064:f64=0.0;for(;(scene_i_1064 < f64(36.0));scene_i_1064++){let scene_back_1066:bool=scene_R_1020.chance(0.22);let scene_a_1068:f64=(f64(((scene_back_1066?(f64(scene_A_1026) + f64(Math.PI)):scene_A_1026))) + f64((f64(scene_R_1020.range(-(1.0),1.0)) * f64(((scene_back_1066?0.6:0.8))))));let scene_v_1070:f64=(f64(scene_R_1020.range(170.0,430.0)) * f64(((scene_back_1066?0.6:1.0))));
scene_ps_1033.spawn(0.0,scene_X_1022,scene_Y_1024,(f64(cos(scene_a_1068)) * f64(scene_v_1070)),(f64((f64(sin(scene_a_1068)) * f64(scene_v_1070))) - f64(50.0)),scene_R_1020.range(0.15,0.5),WHITE,1.0,(scene_R_1020.chance(0.3)?scene_R_1020.range(0.0,0.04):0.0));}}
{let scene_i_1072:f64=0.0;for(;(scene_i_1072 < f64(10.0));scene_i_1072++){let scene_a_1074:f64=(f64((f64(scene_A_1026) + f64((f64(scene_R_1020.range(-(1.0),1.0)) * f64(1.1))))) - f64(0.35));let scene_v_1076:f64=scene_R_1020.range(110.0,280.0);
scene_bits_1035.add($object4819(support_B_617.v_SHARD,scene_X_1022,scene_Y_1024,(f64(cos(scene_a_1074)) * f64(scene_v_1076)),(f64((f64(sin(scene_a_1074)) * f64(scene_v_1076))) - f64(40.0)),0.8,0.7,0.35,scene_R_1020.range(0.55,0.85),scene_R_1020.range(0.0,TAU),scene_R_1020.range(-(25.0),25.0),scene_R_1020.range(2.0,4.5),[$get4824(scene_C_1018,7.0),$get4825(scene_C_1018,6.0),$get4826(scene_C_1018,6.0),$get4827(scene_C_1018,5.0)][i32(Math.floor(scene_R_1020.next()*[$get4828(scene_C_1018,7.0),$get4829(scene_C_1018,6.0),$get4830(scene_C_1018,6.0),$get4831(scene_C_1018,5.0)].length))]));}}
{let scene_i_1078:f64=0.0;for(;(scene_i_1078 < f64(12.0));scene_i_1078++){let scene_a_1080:f64=(f64((f64(scene_A_1026) - f64((f64(Math.PI) / f64(2.0))))) + f64(scene_R_1020.range(-(1.4),1.4)));let scene_v_1082:f64=scene_R_1020.range(35.0,110.0);
scene_ps_1033.spawn(1.0,(f64(scene_X_1022) + f64((f64(cos(scene_a_1080)) * f64(4.0)))),(f64(scene_Y_1024) + f64((f64(sin(scene_a_1080)) * f64(4.0)))),(f64(cos(scene_a_1080)) * f64(scene_v_1082)),(f64((f64(sin(scene_a_1080)) * f64(scene_v_1082))) - f64(15.0)),scene_R_1020.range(0.35,0.7),[$get4835(scene_C_1018,6.0),$get4836(scene_C_1018,5.0),$get4837(scene_C_1018,5.0)][i32(Math.floor(scene_R_1020.next()*[$get4838(scene_C_1018,6.0),$get4839(scene_C_1018,5.0),$get4840(scene_C_1018,5.0)].length))],0.6,scene_R_1020.range(0.0,0.05));}}
{let scene_i_1084:f64=0.0;for(;(scene_i_1084 < f64(5.0));scene_i_1084++){let scene_a_1086:f64=scene_R_1020.range(0.0,TAU);let scene_d_1088:f64=scene_R_1020.range(14.0,34.0);
scene_ps_1033.spawn(6.0,(f64(scene_X_1022) + f64((f64(cos(scene_a_1086)) * f64(scene_d_1088)))),(f64(scene_Y_1024) + f64((f64((f64(sin(scene_a_1086)) * f64(scene_d_1088))) * f64(0.8)))),0.0,-(4.0),scene_R_1020.range(0.22,0.38),(scene_R_1020.chance(0.5)?$get4841(scene_C_1018,6.0):WHITE),scene_R_1020.range(1.6,3.0),scene_R_1020.range(0.08,0.32));}}
scene_t_1090=0.0;
return $object4842(scene_fn1094,scene_fn1098);
return changetype<Record4243>(0);}
function scene_fn1031($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1044(scene_a_1045:Record3079=changetype<Record3079>(0),scene_b_1046:Record3079=changetype<Record3079>(0)):f64{return (f64(scene_b_1046.v_len) - f64(scene_a_1045.v_len));
return NaN;}
function scene_fn1050(scene_s_1051:Record3079=changetype<Record3079>(0),$arg1:f64=NaN,$arg2:Array<Record3079>=changetype<Array<Record3079>>(0)):f64{return ((scene_s_1051.v_len *= 1.3));
return NaN;}
function scene_fn1058(scene___1059:f64=NaN,scene_i_1060:f64=NaN):Record3269{let scene_a_1062:f64=(f64(scene_A_1026) + f64((f64(((f64(scene_i_1060) / f64(7.0)))) * f64(TAU))));
return $object4843(scene_a_1062,scene_R_1020.range(0.55,0.85),(f64(scene_R_1020.range(0.08,0.4)) + f64((f64(0.15) * f64(Math.max(0.0,cos((f64(scene_a_1062) - f64(scene_A_1026)))))))),(f64(0.7) + f64((f64(0.5) * f64(Math.max(0.0,cos((f64(scene_a_1062) - f64(scene_A_1026)))))))));
return changetype<Record3269>(0);}
function scene_fn1094(scene_dt_1095:f64=NaN):void{(scene_t_1090 += scene_dt_1095);
scene_ps_1033.update(scene_dt_1095);
scene_bits_1035.update(scene_dt_1095);
scene_lights_1037.update(scene_dt_1095);}
function scene_fn1098(scene_p_1099:Writer=changetype<Writer>(0)):void{let scene_u_1101:f64=clamp((f64(((f64(scene_t_1090) - f64(0.03)))) / f64(0.37)));
if(($logical4844=(scene_t_1090 >= f64(0.03)),$logical4844?(scene_u_1101 < f64(1.0)):false)){let scene_r_1103:f64=(f64(10.0) + f64((f64(30.0) * f64(ease_outCubic(scene_u_1101)))));let scene_brk_1105:f64=smooth(0.12,0.6,scene_u_1101);let scene_th_1107:f64=Math.max(1.0,(f64(3.6) * f64(pow((f64(1.0) - f64(scene_u_1101)),1.2))));
let scene_i_1109:f64=((scene_u_1101 < f64(0.12))?7.0:((scene_u_1101 < f64(0.3))?6.0:((scene_u_1101 < f64(0.5))?5.0:((scene_u_1101 < f64(0.75))?4.0:3.0))));
shared_brokenRing_840(scene_p_1099,scene_X_1022,scene_Y_1024,scene_r_1103,scene_th_1107,scene_segs_1053,scene_brk_1105,$get4845(scene_C_1018,scene_i_1109),$get4846(scene_C_1018,Math.max(2.0,(f64(scene_i_1109) - f64(2.0)))),((scene_u_1101 < f64(0.6))?1.0:(f64(((f64(1.0) - f64(scene_u_1101)))) / f64(0.4))),1.0,0.0);
if((scene_u_1101 < f64(0.6)))scene_p_1099.glowRing(scene_X_1022,scene_Y_1024,scene_r_1103,6.0,$get4847(scene_C_1018,5.0),(f64(0.35) * f64(pow((f64(1.0) - f64((f64(scene_u_1101) / f64(0.6)))),2.0))));}
scene_bits_1035.draw(scene_p_1099);
scene_ps_1033.draw();
let scene_f_1111:f64=(f64(((f64(scene_t_1090) - f64(0.04)))) / f64(0.28));
if(($logical4848=(scene_f_1111 > f64(0.0)),$logical4848?(scene_f_1111 < f64(1.0)):false)){scene_flare_976(scene_p_1099,scene_X_1022,scene_Y_1024,(f64(64.0) * f64(pow((f64(1.0) - f64(scene_f_1111)),1.3))),(f64(1.0) - f64(scene_f_1111)),scene_C_1018);
scene_p_1099.glow(scene_X_1022,scene_Y_1024,56.0,$get4849(scene_C_1018,5.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_f_1111))))));}
{let scene_i_1113:f64=0.0;for(;(scene_i_1113 < f64((f64(scene_KEYS_980.length) - f64(1.0))));scene_i_1113++)if(($logical4852=(scene_t_1090 >= f64($get4850(scene_KEYS_980,scene_i_1113).v0)),$logical4852?(scene_t_1090 < f64($get4851(scene_KEYS_980,(f64(scene_i_1113) + f64(1.0))).v0)):false)){const $bind4854:Record3485=$get4853(scene_KEYS_980,scene_i_1113);let scene_sc_1116:f64=$bind4854.v1;let scene_th_1118:f64=$bind4854.v2;let scene_a_1120:f64=$bind4854.v3;let scene_cols_1122:Array<f64>=$bind4854.v4;
shared_star_838(scene_p_1099,scene_X_1022,scene_Y_1024,scene_sp_1039,scene_sc_1116,scene_th_1118,$array4855((scene_cols_1122)!,scene_fn1126),scene_a_1120,2.6);}}
let scene_pop_1129:f64=exp((f64(-(scene_t_1090)) / f64(0.05)));
if((scene_pop_1129 > f64(0.02))){scene_p_1099.glow(scene_X_1022,scene_Y_1024,44.0,$get4856(scene_C_1018,5.0),(f64(0.4) * f64(scene_pop_1129)));
scene_p_1099.glow(scene_X_1022,scene_Y_1024,12.0,WHITE,(f64(0.6) * f64(scene_pop_1129)));}
scene_lights_1037.draw();}
function scene_fn1126(scene_j_1127:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return $get4857(scene_C_1018,scene_j_1127);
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
let support_PF_615:Record1698=$object4858(1.0,2.0,4.0);
let support_B_617:Record1710=$object4859(0.0,1.0,2.0);
let scene_KEYS_980:Array<Record3485>=[$tuple4860(0.0,1.0,1.0,1.0,[6.0,7.0,7.0,7.0]),$tuple4861(0.025,1.3,1.0,1.0,[2.0,5.0,6.0,7.0]),$tuple4862(0.058,1.05,0.72,1.0,[2.0,4.0,5.0,6.0]),$tuple4863(0.092,1.22,0.3,1.0,[1.0,2.0,3.0,4.0]),$tuple4864(0.125,NaN,NaN,NaN,changetype<Array<f64>>(0))];
function $array4719(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4720():Record473{const r=new Record473();return r;}
function $get4722(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4723(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4725(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4729(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4730(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4731():Record514{const r=new Record514();return r;}
function $get4733(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4735(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4737(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4740(a0:f64):Record1621{const r=new Record1621();r.v_length=a0;return r;}
function $from4742(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4744(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4748(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4753():Record2541{const r=new Record2541();return r;}
function $array4754(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4766():Record844{const r=new Record844();return r;}
function $object4768(a0:f64):Record2964{const r=new Record2964();r.v_length=a0;return r;}
function $from4770(n:f64,cb:((a0:f64,a1:f64)=>Record3079)):Array<Record3079>{const out=new Array<Record3079>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get4771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4773(a0:f64,a1:f64,a2:f64):Record3079{const r=new Record3079();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $get4789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4795(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4796(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4798(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3709{const r=new Record3709();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4807(a0:((a0:f64)=>f64)):Record3737{const r=new Record3737();r.v_ground=a0;return r;}
function $object4808(a0:Array<f64>,a1:Array<f64>,a2:f64,a3:f64,a4:f64):Record844{const r=new Record844();r.v_len=a0;r.v_w=a1;r.v_fwd=a2;r.v_back=a3;r.v_jag=a4;return r;}
function $spread4809(a0:Array<Record3079>):Array<Record3079>{const r=new Array<Record3079>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread4810(a0:Array<Record3079>):Array<Record3079>{const r=new Array<Record3079>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array4811(a:Array<Record3079>,cb:((a0:Record3079,a1:f64,a2:Array<Record3079>)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $spread4812(a0:Array<Record3079>):Array<Record3079>{const r=new Array<Record3079>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread4813(a0:Array<Record3079>):Array<Record3079>{const r=new Array<Record3079>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $object4814(a0:f64):Record3801{const r=new Record3801();r.v_length=a0;return r;}
function $from4816(n:f64,cb:((a0:f64,a1:f64)=>Record3269)):Array<Record3269>{const out=new Array<Record3269>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get4817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4829(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4819(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1755|null{const r=new Record1755();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get4832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4836(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4842(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record4243{const r=new Record4243();r.v_update=a0;r.v_draw=a1;return r;}
function $object4843(a0:f64,a1:f64,a2:f64,a3:f64):Record3269{const r=new Record3269();r.v_a=a0;r.v_gap=a1;r.v_dr=a2;r.v_w=a3;return r;}
function $get4845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4850(a:Array<Record3485>,i:f64):Record3485{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3485>(0);}
function $get4851(a:Array<Record3485>,i:f64):Record3485{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3485>(0);}
function $get4853(a:Array<Record3485>,i:f64):Record3485{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3485>(0);}
function $array4855(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get4856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4857(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4858(a0:f64,a1:f64,a2:f64):Record1698{const r=new Record1698();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4859(a0:f64,a1:f64,a2:f64):Record1710{const r=new Record1710();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $tuple4860(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record3485{const r=new Record3485();r.v0=a0;r.v1=a1;r.v2=a2;r.v3=a3;r.v4=a4;return r;}
function $tuple4861(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record3485{const r=new Record3485();r.v0=a0;r.v1=a1;r.v2=a2;r.v3=a3;r.v4=a4;return r;}
function $tuple4862(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record3485{const r=new Record3485();r.v0=a0;r.v1=a1;r.v2=a2;r.v3=a3;r.v4=a4;return r;}
function $tuple4863(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record3485{const r=new Record3485();r.v0=a0;r.v1=a1;r.v2=a2;r.v3=a3;r.v4=a4;return r;}
function $tuple4864(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record3485{const r=new Record3485();r.v0=a0;r.v1=a1;r.v2=a2;r.v3=a3;r.v4=a4;return r;}
function $object4866(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1755|null,a12:f64,a13:f64):Record1755|null{const r=new Record1755();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4868(a:Array<Record1755|null>,i:f64):Record1755|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1755>(0);}
function $array4875(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4877(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4880(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4882():Record3737{const r=new Record3737();return r;}
let savedFx:Record4243=changetype<Record4243>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1130();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_height=PARAM[6];o.v_aim=PARAM[7];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_978(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
