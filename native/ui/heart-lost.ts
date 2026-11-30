// Native port of ui/heart-lost; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1560{v_length:f64=NaN;}
class Record2480{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1073{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3385{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record3441{v_s:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;}
class Record3494{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1694{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class619{v_list:Array<Record1694|null>=changetype<Array<Record1694|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1659=$object4719()){(this.v_list = []);
(this.v_ground = ($nullish4720=support_opts_625.v_ground,($nullish4720==null?(support_fn628):$nullish4720)));}
add(support_b_635:Record1694|null=changetype<Record1694>(0)):void{let support_life_637:f64=($nullish4702=support_b_635!.v_life,(isNaN($nullish4702)?1.0:$nullish4702));
this.v_list.push($object4703(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1694|null=$get4705(this.v_list,support_i_649);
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
if(($logical4707=($logical4706=(support_b_651!.v_g <= f64(0.0)),$logical4706?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4707?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4708=(support_b_651!.v_bounce > f64(0.0)),$logical4708?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4709=this.v_list;for(let $i4710:i32=0;$i4710<$items4709.length;$i4710++){let support_b_663:Record1694|null=$items4709[$i4710];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4712(((($nullish4713=support_b_663!.v_ramp,($nullish4713==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4713))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4714(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4715(support_R_673,(f64(support_n_675) - f64(1.0))):$get4716(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4717(support_R_673,(f64(support_n_675) - f64(3.0))):$get4718(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1637{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1649{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1659{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4549:bool=false;
let $logical4558:f64=NaN;
let $logical4559:f64=NaN;
let $logical4578:bool=false;
let $nullish4586:f64=NaN;
let $nullish4587:f64=NaN;
let $logical4588:bool=false;
let $logical4589:bool=false;
let $logical4590:bool=false;
let $logical4591:bool=false;
let $logical4593:bool=false;
let $logical4595:bool=false;
let $logical4596:bool=false;
let $logical4597:bool=false;
let $logical4598:bool=false;
let $logical4599:bool=false;
let $logical4600:bool=false;
let $logical4602:bool=false;
let $logical4603:bool=false;
let $logical4604:bool=false;
let $logical4605:bool=false;
let $logical4606:bool=false;
let $logical4607:bool=false;
let $logical4608:bool=false;
let $logical4609:bool=false;
let $logical4610:bool=false;
let $logical4611:bool=false;
let $logical4619:bool=false;
let $logical4620:bool=false;
let $logical4621:bool=false;
let $logical4622:bool=false;
let $logical4623:bool=false;
let $logical4626:bool=false;
let $logical4643:bool=false;
let $logical4645:bool=false;
let $logical4668:bool=false;
let $logical4669:bool=false;
let $logical4683:bool=false;
let $logical4686:bool=false;
let $logical4687:bool=false;
let $logical4694:bool=false;
let $logical4695:bool=false;
let $logical4696:bool=false;
let $nullish4702:f64=NaN;
let $logical4706:bool=false;
let $logical4707:bool=false;
let $logical4708:bool=false;
let $nullish4711:Array<f64>=changetype<Array<f64>>(0);
let $nullish4713:Array<f64>=changetype<Array<f64>>(0);
let $nullish4720:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_sk_1045:f64=NaN;
let scene_end_995:f64=NaN;
let scene_gone_993:bool=false;
let scene_split_991:bool=false;
let scene_hit_989:bool=false;
let scene_t_987:f64=NaN;
let scene_halves_980:Array<Record3441>=changetype<Array<Record3441>>(0);
let scene_SOCKET_978:Array<f64>=changetype<Array<f64>>(0);
let scene_lights_976:Lights=changetype<Lights>(0);
let scene_bits_974:support_Class619=changetype<support_Class619>(0);
let scene_ps_972:Particles=changetype<Particles>(0);
let scene_R_970:Rng=changetype<Rng>(0);
let scene_C_968:Array<f64>=changetype<Array<f64>>(0);
let scene_o_966:Record1073=changetype<Record1073>(0);
let scene_own_931:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_py0_929:f64=NaN;
let scene_px0_927:f64=NaN;
let scene_sa_925:f64=NaN;
let scene_ca_923:f64=NaN;
let scene_alpha_921:f64=NaN;
let scene_crackK_920:f64=NaN;
let scene_white_919:bool=false;
let scene_y_917:f64=NaN;
let scene_x_916:f64=NaN;
let scene_side_915:f64=NaN;
let scene_C_914:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4549=(numbers_t_415 <= f64(numbers_t0_416)),$logical4549?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4550((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4551()):Array<Array<f64>|null>{const $bind4552:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4552.v_jag)?0.22:$bind4552.v_jag);let shape_depth_485:f64=(isNaN($bind4552.v_depth)?5.0:$bind4552.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4553(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4555:Array<f64>|null=$get4554(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4555![0];let shape_ay_498:f64=$bind4555![1];const $bind4557:Array<f64>|null=$get4556(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4557![0];let shape_by_503:f64=$bind4557![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4561(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4558=shape_L_509,truth($logical4558)?$logical4558:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4559=shape_L_509,truth($logical4559)?$logical4559:1.0)))))) * f64(shape_off_511))))],$get4560(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4562()):Array<Array<Array<f64>|null>>{const $bind4563:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4563.v_count)?3.0:$bind4563.v_count);let shape_len_523:f64=(isNaN($bind4563.v_len)?20.0:$bind4563.v_len);let shape_jag_525:f64=(isNaN($bind4563.v_jag)?0.3:$bind4563.v_jag);let shape_spread_527:f64=(isNaN($bind4563.v_spread)?0.9:$bind4563.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4565:Array<f64>|null=$get4564(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4565![0];let shape_y_538:f64=$bind4565![1];const $bind4567:Array<f64>|null=$get4566(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4567![0];let shape_py_543:f64=$bind4567![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4568(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4573(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4575((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4576(support_R_707,(f64(support_n_709) - f64(2.0))):$get4577(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4578=(support_r_739 <= f64(0.0)),$logical4578?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4579((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4580(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4581(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4582(support_R_750,(f64(support_n_752) - f64(3.0))):$get4583(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2480=$object4584()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4585((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4586=support_opts_786.v_a,(isNaN($nullish4586)?1.0:$nullish4586));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4587=support_opts_786.v_glint,(isNaN($nullish4587)?-(1.0):$nullish4587));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4591=($logical4589=($logical4588=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4588?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4589?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4591?true:(($logical4590=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4590?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4592(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4593=(support_glint_805 >= f64(0.0)),$logical4593?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4594(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4596=($logical4595=(support_u_816 >= f64(0.0)),$logical4595?(support_u_816 <= f64(1.0)):false),$logical4596?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_shake_836(shared_t_846:f64=NaN,shared_amp_847:f64=NaN,shared_t0_848:f64=0.0,shared_len_849:f64=0.3,shared_seed_850:f64=1.0,shared_hz_851:f64=32.0):Array<f64>{if(($logical4597=(shared_t_846 < f64(shared_t0_848)),$logical4597?true:(shared_t_846 > f64((f64(shared_t0_848) + f64(shared_len_849))))))return [0.0,0.0];
let shared_k_853:f64=(f64(1.0) - f64((f64(((f64(shared_t_846) - f64(shared_t0_848)))) / f64(shared_len_849))));
return [round((f64((f64((f64(noise((f64(shared_t_846) * f64(shared_hz_851)),shared_seed_850)) * f64(shared_amp_847))) * f64(shared_k_853))) * f64(1.7))),round((f64((f64((f64(noise((f64(shared_t_846) * f64(shared_hz_851)),(f64(shared_seed_850) + f64(7.0)))) * f64(shared_amp_847))) * f64(shared_k_853))) * f64(1.3)))];
return changetype<Array<f64>>(0);}
function scene_fn882(scene_i_883:f64=NaN,scene_j_884:f64=NaN):bool{return ($logical4602=($logical4600=($logical4599=($logical4598=(scene_i_883 >= f64(0.0)),$logical4598?(scene_j_884 >= f64(0.0)):false),$logical4599?(scene_i_883 < f64(scene_MW_869)):false),$logical4600?(scene_j_884 < f64(scene_MH_871)):false),$logical4602?($get4601(scene_MASK_867,scene_j_884)[i32(scene_i_883)] == "x"):false);
return false;}
function scene_shadeAt_855(scene_C_893:Array<f64>=changetype<Array<f64>>(0),scene_i_894:f64=NaN,scene_j_895:f64=NaN):f64{let scene_u_897:f64=(f64(((f64(scene_i_894) - f64(9.0)))) / f64(9.5));let scene_v_899:f64=(f64(((f64(scene_j_895) - f64(7.0)))) / f64(8.0));
if(($logical4607=($logical4605=(($logical4603=(scene_i_894 == 3.0),$logical4603?true:(scene_i_894 == 4.0))),$logical4605?(($logical4604=(scene_j_895 == 2.0),$logical4604?true:(scene_j_895 == 3.0))):false),$logical4607?!((($logical4606=(scene_i_894 == 4.0),$logical4606?(scene_j_895 == 3.0):false))):false))return WHITE;
if(($logical4611=($logical4610=($logical4609=($logical4608=(scene_i_894 >= f64(2.0)),$logical4608?(scene_i_894 <= f64(5.0)):false),$logical4609?(scene_j_895 >= f64(2.0)):false),$logical4610?(scene_j_895 <= f64(5.0)):false),$logical4611?((f64(scene_u_897) + f64(scene_v_899)) < f64(-(0.75))):false))return $get4612(scene_C_893,5.0);
let scene_l_901:f64=-(((f64((f64(scene_u_897) * f64(0.55))) + f64((f64(scene_v_899) * f64(0.65))))));
return ((scene_l_901 > f64(0.25))?$get4613(scene_C_893,4.0):((scene_l_901 > f64(-(0.3)))?$get4614(scene_C_893,3.0):((scene_l_901 > f64(-(0.6)))?$get4615(scene_C_893,2.0):$get4616(scene_C_893,1.0))));
return NaN;}
function scene_drawPart_857(scene_p_913:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,scene_a_918:f64=NaN,$arg6:bool=false,$arg7:f64=NaN,$arg8:f64=NaN):void{scene_C_914=$arg1;scene_side_915=$arg2;scene_x_916=$arg3;scene_y_917=$arg4;scene_white_919=$arg6;scene_crackK_920=$arg7;scene_alpha_921=$arg8;scene_ca_923=cos(scene_a_918);scene_sa_925=sin(scene_a_918);scene_px0_927=((scene_side_915 < f64(0.0))?-(4.5):((scene_side_915 > f64(0.0))?4.5:0.0));scene_py0_929=0.0;
scene_own_931=scene_fn936;
scene_p_913.shade((f64(scene_x_916) - f64(13.0)),(f64(scene_y_917) - f64(13.0)),(f64(scene_x_916) + f64(13.0)),(f64(scene_y_917) + f64(13.0)),scene_fn944);}
function scene_fn936(scene_i_937:f64=NaN,scene_j_938:f64=NaN):bool{return ($logical4620=scene_inMask_877(scene_i_937,scene_j_938),$logical4620?(($logical4619=(scene_side_915 == 0.0),$logical4619?true:(((scene_side_915 < f64(0.0))?(scene_i_937 < f64($get4617(scene_CRACK_X_886,scene_j_938))):(scene_i_937 >= f64($get4618(scene_CRACK_X_886,scene_j_938))))))):false);
return false;}
function scene_fn944(scene_sx_945:f64=NaN,scene_sy_946:f64=NaN,scene_o_947:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_949:f64=(f64(scene_sx_945) - f64(scene_x_916));let scene_dy_951:f64=(f64(scene_sy_946) - f64(scene_y_917));let scene_lx_953:f64=(f64((f64((f64(scene_dx_949) * f64(scene_ca_923))) + f64((f64(scene_dy_951) * f64(scene_sa_925))))) + f64(scene_px0_927));let scene_ly_955:f64=(f64((f64((f64(-(scene_dx_949)) * f64(scene_sa_925))) + f64((f64(scene_dy_951) * f64(scene_ca_923))))) + f64(scene_py0_929));
let scene_i_957:f64=Math.floor((f64(scene_lx_953) - f64(scene_OX_873)));let scene_j_959:f64=Math.floor((f64(scene_ly_955) - f64(scene_OY_875)));
if(!(scene_own_931(scene_i_957,scene_j_959)))return NaN;
(scene_o_947.a = scene_alpha_921);
let scene_edge_961:bool=($logical4623=($logical4622=($logical4621=!(scene_own_931((f64(scene_i_957) - f64(1.0)),scene_j_959)),$logical4621?true:!(scene_own_931((f64(scene_i_957) + f64(1.0)),scene_j_959))),$logical4622?true:!(scene_own_931(scene_i_957,(f64(scene_j_959) - f64(1.0))))),$logical4623?true:!(scene_own_931(scene_i_957,(f64(scene_j_959) + f64(1.0)))));
if(scene_white_919)return (scene_edge_961?$get4624(scene_C_914,6.0):WHITE);
if(scene_edge_961)return $get4625(scene_C_914,0.0);
if(($logical4626=(scene_side_915 == 0.0),$logical4626?((f64(scene_j_959) / f64(scene_MH_871)) < f64(scene_crackK_920)):false)){if((scene_i_957 == $get4627(scene_CRACK_X_886,scene_j_959)))return $get4628(scene_C_914,0.0);
if((scene_i_957 == (f64($get4629(scene_CRACK_X_886,scene_j_959)) - f64(1.0))))return $get4630(scene_C_914,6.0);}
return scene_shadeAt_855(scene_C_914,scene_i_957,scene_j_959);
return NaN;}
function scene_create_859($arg0:Record1073=changetype<Record1073>(0)):Record3494{scene_o_966=$arg0;scene_C_968=fit(scene_o_966.v_palette,8.0);scene_R_970=new Rng(scene_o_966.v_seed);
scene_ps_972=new Particles(scene_R_970,null,[$get4636(scene_C_968,7.0),$get4637(scene_C_968,6.0),$get4638(scene_C_968,5.0),$get4639(scene_C_968,3.0)],0);scene_bits_974=new support_Class619();scene_lights_976=new Lights();
scene_SOCKET_978=[hex(-15463923.0),hex(-13098198.0),hex(-11521220.0)];
scene_halves_980=$array4640(([-(1.0),1.0])!,scene_fn984);
scene_t_987=0.0;scene_hit_989=false;scene_split_991=false;scene_gone_993=false;
scene_end_995=(f64(1.5) - f64(0.05));
return $object4641(scene_fn999,scene_fn1035);
return changetype<Record3494>(0);}
function scene_fn984(scene_s_985:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record3441{return ($object4642(scene_s_985,(f64(scene_s_985) * f64(4.5)),0.0,(f64(scene_s_985) * f64(scene_R_970.range(55.0,70.0))),-(scene_R_970.range(60.0,80.0)),0.0,(f64(scene_s_985) * f64(scene_R_970.range(2.2,3.2)))));
return changetype<Record3441>(0);}
function scene_fn999(scene_dt_1000:f64=NaN):void{(scene_t_987 += scene_dt_1000);
if(($logical4643=!(scene_hit_989),$logical4643?(scene_t_987 >= f64(scene_HIT_861)):false)){(scene_hit_989 = true);
scene_lights_976.add(0.0,0.0,40.0,$get4644(scene_C_968,5.0),0.6,0.3);
{let scene_i_1002:f64=0.0;for(;(scene_i_1002 < f64(8.0));scene_i_1002++){let scene_an_1004:f64=scene_R_970.range(0.0,TAU);let scene_sp_1006:f64=scene_R_970.range(80.0,170.0);
scene_ps_972.spawn(0.0,(f64(cos(scene_an_1004)) * f64(9.0)),(f64(sin(scene_an_1004)) * f64(7.0)),(f64(cos(scene_an_1004)) * f64(scene_sp_1006)),(f64((f64(sin(scene_an_1004)) * f64(scene_sp_1006))) - f64(30.0)),scene_R_970.range(0.1,0.22));}}}
if(($logical4645=!(scene_split_991),$logical4645?(scene_t_987 >= f64(scene_SPLIT_865)):false)){(scene_split_991 = true);
scene_lights_976.add(0.0,0.0,44.0,WHITE,0.6,0.12);
scene_lights_976.add(0.0,0.0,50.0,$get4646(scene_C_968,5.0),0.5,0.4);
{let scene_i_1008:f64=0.0;for(;(scene_i_1008 < f64(12.0));scene_i_1008++){let scene_j_1010:f64=scene_R_970.int(1.0,14.0);let scene_an_1012:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_970.range(-(1.4),1.4)));let scene_sp_1014:f64=scene_R_970.range(40.0,100.0);
scene_bits_974.add($object4647(support_B_617.v_SHARD,(f64($get4648(scene_CRACK_X_886,scene_j_1010)) + f64(scene_OX_873)),(f64(scene_j_1010) + f64(scene_OY_875)),(f64(cos(scene_an_1012)) * f64(scene_sp_1014)),(f64(sin(scene_an_1012)) * f64(scene_sp_1014)),0.5,1.0,scene_R_970.range(0.35,0.55),scene_R_970.range(0.0,TAU),scene_R_970.range(-(20.0),20.0),scene_R_970.range(1.5,3.0),[$get4653(scene_C_968,6.0),$get4654(scene_C_968,5.0),$get4655(scene_C_968,4.0),$get4656(scene_C_968,3.0)][i32(Math.floor(scene_R_970.next()*[$get4657(scene_C_968,6.0),$get4658(scene_C_968,5.0),$get4659(scene_C_968,4.0),$get4660(scene_C_968,3.0)].length))]));}}
{let scene_i_1016:f64=0.0;for(;(scene_i_1016 < f64(5.0));scene_i_1016++)scene_ps_972.spawn(5.0,scene_R_970.range(-(2.0),2.0),scene_R_970.range(-(6.0),6.0),scene_R_970.range(-(25.0),25.0),scene_R_970.range(-(20.0),5.0),scene_R_970.range(0.35,0.6),$get4661(scene_C_968,2.0),scene_R_970.range(2.0,3.5));}
{let scene_i_1018:f64=0.0;for(;(scene_i_1018 < f64(6.0));scene_i_1018++){let scene_an_1020:f64=scene_R_970.range(0.0,TAU);let scene_sp_1022:f64=scene_R_970.range(30.0,70.0);
scene_ps_972.spawn(6.0,(f64(cos(scene_an_1020)) * f64(4.0)),(f64(sin(scene_an_1020)) * f64(4.0)),(f64(cos(scene_an_1020)) * f64(scene_sp_1022)),(f64(sin(scene_an_1020)) * f64(scene_sp_1022)),scene_R_970.range(0.25,0.45),[$get4664(scene_C_968,7.0),$get4665(scene_C_968,6.0)][i32(Math.floor(scene_R_970.next()*[$get4666(scene_C_968,7.0),$get4667(scene_C_968,6.0)].length))],(truth((f64(scene_i_1018) % f64(2.0)))?0.6:1.4));}}}
if(($logical4669=($logical4668=scene_split_991,$logical4668?!(scene_gone_993):false),$logical4669?(scene_t_987 >= f64(0.95)):false)){(scene_gone_993 = true);
{const $items4670=scene_halves_980;for(let $i4671:i32=0;$i4671<$items4670.length;$i4671++){let scene_h_1024:Record3441=$items4670[$i4671];{let scene_i_1026:f64=0.0;for(;(scene_i_1026 < f64(5.0));scene_i_1026++){let scene_an_1028:f64=scene_R_970.range(0.0,TAU);let scene_sp_1030:f64=scene_R_970.range(20.0,50.0);
scene_ps_972.spawn(6.0,(f64(scene_h_1024.v_x) + f64((f64(cos(scene_an_1028)) * f64(4.0)))),(f64(scene_h_1024.v_y) + f64((f64(sin(scene_an_1028)) * f64(4.0)))),(f64(cos(scene_an_1028)) * f64(scene_sp_1030)),(f64((f64(sin(scene_an_1028)) * f64(scene_sp_1030))) - f64(10.0)),Math.min(scene_R_970.range(0.2,0.35),(f64(scene_end_995) - f64(scene_t_987))),[$get4675(scene_C_968,7.0),$get4676(scene_C_968,6.0),$get4677(scene_C_968,5.0)][i32(Math.floor(scene_R_970.next()*[$get4678(scene_C_968,7.0),$get4679(scene_C_968,6.0),$get4680(scene_C_968,5.0)].length))],(truth(scene_i_1026)?0.6:1.3));}}}}}
if(scene_split_991){const $items4681=scene_halves_980;for(let $i4682:i32=0;$i4682<$items4681.length;$i4682++){let scene_h_1032:Record3441=$items4681[$i4682];{(scene_h_1032.v_vy += (f64(520.0) * f64(scene_dt_1000)));
(scene_h_1032.v_vx -= (f64((f64(scene_h_1032.v_vx) * f64(0.6))) * f64(scene_dt_1000)));
(scene_h_1032.v_x += (f64(scene_h_1032.v_vx) * f64(scene_dt_1000)));
(scene_h_1032.v_y += (f64(scene_h_1032.v_vy) * f64(scene_dt_1000)));
(scene_h_1032.v_a += (f64(scene_h_1032.v_va) * f64(scene_dt_1000)));
if(($logical4683=(scene_t_987 < f64(0.92)),$logical4683?scene_R_970.chance(0.05):false))scene_ps_972.spawn(7.0,scene_h_1032.v_x,scene_h_1032.v_y,scene_R_970.range(-(10.0),10.0),scene_R_970.range(-(10.0),5.0),Math.min(scene_R_970.range(0.3,0.5),(f64(scene_end_995) - f64(scene_t_987))),$get4684(scene_C_968,4.0),1.0);}}}
scene_bits_974.update(scene_dt_1000);
scene_ps_972.update(scene_dt_1000);
scene_lights_976.update(scene_dt_1000);}
function scene_fn1035(scene_p_1036:Writer=changetype<Writer>(0)):void{const $bind4685:Array<f64>=shared_shake_836(scene_t_987,3.0,scene_HIT_861,0.25,scene_o_966.v_seed);let scene_jx_1039:f64=$bind4685[0];let scene_jy_1041:f64=$bind4685[1];let scene_tremble_1043:f64=(($logical4686=(scene_t_987 > f64(scene_CRACK_863)),$logical4686?(scene_t_987 < f64(scene_SPLIT_865)):false)?round(sin((f64(scene_t_987) * f64(90.0)))):0.0);
scene_sk_1045=(f64(numbers_seg_397(scene_t_987,(f64(scene_SPLIT_865) - f64(0.05)),(f64(scene_SPLIT_865) + f64(0.1)))) * f64(((f64(1.0) - f64(numbers_seg_397(scene_t_987,1.15,1.4))))));
if((scene_sk_1045 > f64(0.0)))scene_p_1036.shade(-(12.0),-(10.0),12.0,10.0,scene_fn1051);
if((scene_t_987 < f64(scene_SPLIT_865))){let scene_beat_1062:f64=((scene_t_987 < f64(scene_HIT_861))?(f64(1.0) + f64((f64(0.08) * f64(Math.max(0.0,sin((f64(scene_t_987) * f64(22.0)))))))):1.0);let scene_white_1064:bool=($logical4687=(scene_t_987 >= f64(scene_HIT_861)),$logical4687?(scene_t_987 < f64((f64(scene_HIT_861) + f64(0.07)))):false);
scene_drawPart_857(scene_p_1036,scene_C_968,0.0,(f64(scene_jx_1039) + f64(scene_tremble_1043)),scene_jy_1041,0.0,scene_white_1064,numbers_seg_397(scene_t_987,scene_CRACK_863,(f64(scene_SPLIT_865) - f64(0.06))),1.0);
scene_p_1036.glow(0.0,0.0,(f64(18.0) * f64(scene_beat_1062)),$get4688(scene_C_968,4.0),(f64(0.3) + f64(((scene_white_1064?0.5:0.0)))));
if((scene_t_987 < f64(scene_HIT_861)))sparkle(scene_p_1036,-(6.0),-(5.0),(f64(2.5) * f64(Math.max(0.0,sin((f64(scene_t_987) * f64(22.0)))))),$get4689(scene_C_968,7.0),$get4690(scene_C_968,6.0),0.3);}else {let scene_fade_1066:f64=(f64(1.0) - f64(numbers_seg_397(scene_t_987,0.9,1.0)));let scene_white_1068:bool=(scene_t_987 < f64((f64(scene_SPLIT_865) + f64(0.05))));
if((scene_fade_1066 > f64(0.0))){const $items4691=scene_halves_980;for(let $i4692:i32=0;$i4692<$items4691.length;$i4692++){let scene_h_1070:Record3441=$items4691[$i4692];scene_drawPart_857(scene_p_1036,scene_C_968,scene_h_1070.v_s,scene_h_1070.v_x,scene_h_1070.v_y,scene_h_1070.v_a,scene_white_1068,0.0,scene_fade_1066);}}
let scene_rk_1072:f64=(f64(((f64(scene_t_987) - f64(scene_SPLIT_865)))) / f64(0.3));
if((scene_rk_1072 < f64(1.0)))scene_p_1036.ring(0.0,0.0,(f64(8.0) + f64((f64(16.0) * f64(ease_outCubic(scene_rk_1072))))),Math.max(1.0,(f64(2.0) * f64(((f64(1.0) - f64(scene_rk_1072)))))),((scene_rk_1072 < f64(0.3))?WHITE:$get4693(scene_C_968,5.0)),(f64(1.2) - f64(scene_rk_1072)));}
scene_bits_974.draw(scene_p_1036);
scene_ps_972.draw();
scene_lights_976.draw();}
function scene_fn1051(scene_sx_1052:f64=NaN,scene_sy_1053:f64=NaN,scene_out_1054:PaintValue=changetype<PaintValue>(0)):f64{let scene_i_1056:f64=Math.floor((f64(scene_sx_1052) - f64(scene_OX_873)));let scene_j_1058:f64=Math.floor((f64(scene_sy_1053) - f64(scene_OY_875)));
if(!(scene_inMask_877(scene_i_1056,scene_j_1058)))return NaN;
(scene_out_1054.a = scene_sk_1045);
let scene_edge_1060:bool=($logical4696=($logical4695=($logical4694=!(scene_inMask_877((f64(scene_i_1056) - f64(1.0)),scene_j_1058)),$logical4694?true:!(scene_inMask_877((f64(scene_i_1056) + f64(1.0)),scene_j_1058))),$logical4695?true:!(scene_inMask_877(scene_i_1056,(f64(scene_j_1058) - f64(1.0))))),$logical4696?true:!(scene_inMask_877(scene_i_1056,(f64(scene_j_1058) + f64(1.0)))));
return (scene_edge_1060?$get4697(scene_SOCKET_978,2.0):((scene_j_1058 < f64(3.0))?$get4698(scene_SOCKET_978,1.0):$get4699(scene_SOCKET_978,0.0)));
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
let support_PF_615:Record1637=$object4700(1.0,2.0,4.0);
let support_B_617:Record1649=$object4701(0.0,1.0,2.0);
let scene_HIT_861:f64=0.14;let scene_CRACK_863:f64=0.24;let scene_SPLIT_865:f64=0.5;
let scene_MASK_867:Array<string>=["....xxxx...xxxx....","..xxxxxxx.xxxxxxx..",".xxxxxxxxxxxxxxxxx.","xxxxxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxxxxx",".xxxxxxxxxxxxxxxxx.","..xxxxxxxxxxxxxxx..","...xxxxxxxxxxxxx...","....xxxxxxxxxxx....",".....xxxxxxxxx.....","......xxxxxxx......",".......xxxxx.......","........xxx........",".........x........."];
let scene_MW_869:f64=19.0;let scene_MH_871:f64=16.0;let scene_OX_873:f64=-(9.5);let scene_OY_875:f64=-(8.0);
let scene_inMask_877:((a0:f64,a1:f64)=>bool)=scene_fn882;
let scene_CRACK_X_886:Array<f64>=[9.0,9.0,10.0,9.0,8.0,8.0,9.0,10.0,10.0,9.0,8.0,9.0,9.0,10.0,9.0,9.0];
function $array4550(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4551():Record473{const r=new Record473();return r;}
function $get4553(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4554(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4556(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4560(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4561(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4562():Record514{const r=new Record514();return r;}
function $get4564(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4566(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4568(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4571(a0:f64):Record1560{const r=new Record1560();r.v_length=a0;return r;}
function $from4573(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4575(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4579(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4583(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4584():Record2480{const r=new Record2480();return r;}
function $array4585(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4592(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4601(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get4612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4615(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4616(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4617(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4624(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4625(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4627(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4628(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4631(a0:Rng,a1:Array<f64>):Record3385{const r=new Record3385();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get4636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4638(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4639(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4640(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record3441)):Array<Record3441>{const out=new Array<Record3441>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4641(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3494{const r=new Record3494();r.v_update=a0;r.v_draw=a1;return r;}
function $object4642(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record3441{const r=new Record3441();r.v_s=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_a=a5;r.v_va=a6;return r;}
function $get4644(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4646(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4657(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4658(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4659(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4660(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4647(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1694|null{const r=new Record1694();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_life=a7;r.v_a=a8;r.v_va=a9;r.v_s=a10;r.v_c=a11;return r;}
function $get4661(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4663(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4665(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4666(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4672(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4673(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4674(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4675(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4676(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4677(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4678(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4679(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4680(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4684(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4688(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4689(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4690(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4693(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4697(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4700(a0:f64,a1:f64,a2:f64):Record1637{const r=new Record1637();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4701(a0:f64,a1:f64,a2:f64):Record1649{const r=new Record1649();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4703(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1694|null,a12:f64,a13:f64):Record1694|null{const r=new Record1694();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4705(a:Array<Record1694|null>,i:f64):Record1694|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1694>(0);}
function $array4712(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4714(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4717(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4719():Record1659{const r=new Record1659();return r;}
let savedFx:Record3494=changetype<Record3494>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1073();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_859(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
