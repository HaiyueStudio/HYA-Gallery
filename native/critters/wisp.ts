// Native port of critters/wisp; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1667{v_length:f64=NaN;}
class Record2587{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3620{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;}
class Record1178{v_palette:Array<f64>=changetype<Array<f64>>(0);v_hover:f64=NaN;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1801|null>=changetype<Array<Record1801|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1766=$object4790()){(this.v_list = []);
(this.v_ground = ($nullish4791=support_opts_625.v_ground,($nullish4791==null?(support_fn628):$nullish4791)));}
add(support_b_635:Record1801|null=changetype<Record1801>(0)):void{let support_life_637:f64=($nullish4773=support_b_635!.v_life,(isNaN($nullish4773)?1.0:$nullish4773));
this.v_list.push($object4774(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1801|null=$get4776(this.v_list,support_i_649);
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
if(($logical4778=($logical4777=(support_b_651!.v_g <= f64(0.0)),$logical4777?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4778?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4779=(support_b_651!.v_bounce > f64(0.0)),$logical4779?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4780=this.v_list;for(let $i4781:i32=0;$i4781<$items4780.length;$i4781++){let support_b_663:Record1801|null=$items4780[$i4781];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4783(((($nullish4784=support_b_663!.v_ramp,($nullish4784==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4784))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4785(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4786(support_R_673,(f64(support_n_675) - f64(1.0))):$get4787(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4788(support_R_673,(f64(support_n_675) - f64(3.0))):$get4789(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class868{v_ps:Particles=changetype<Particles>(0);constructor(shared_opts_874:Record3035=$object4795()){(this.v_ps = new Particles(new Rng(1.0),null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0));}
begin(shared_t_881:f64=NaN):shared_Class868{(this.v_ps.list.length=i32(0.0));
(this.v_ps.t = shared_t_881);
return this;
return changetype<shared_Class868>(0);}
add(shared_k_898:f64=NaN,shared_x_899:f64=NaN,shared_y_900:f64=NaN,shared_vx_901:f64=NaN,shared_vy_902:f64=NaN,shared_age_903:f64=NaN,shared_life_904:f64=NaN,shared_col_905:f64=WHITE,shared_size_906:f64=1.0,shared_flag_907:f64=0.0,shared_seed_908:f64=0.0):void{if(($logical4792=(shared_age_903 < f64(0.0)),$logical4792?true:(shared_age_903 >= f64(shared_life_904))))return;
this.v_ps.list.push($object4793(shared_k_898,shared_x_899,shared_y_900,shared_vx_901,shared_vy_902,(f64(shared_life_904) - f64(shared_age_903)),shared_life_904,(truth(shared_col_905)?hex(shared_col_905):0.0),shared_size_906,shared_seed_908,0.0,shared_flag_907));}
draw(shared_p_915:Writer=changetype<Writer>(0),shared_layer_916:f64=NaN):void{this.v_ps.draw(shared_layer_916);}}
class Record1744{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1756{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1801{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1766{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3035{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
let $logical4673:bool=false;
let $logical4682:f64=NaN;
let $logical4683:f64=NaN;
let $logical4702:bool=false;
let $nullish4710:f64=NaN;
let $nullish4711:f64=NaN;
let $logical4712:bool=false;
let $logical4713:bool=false;
let $logical4714:bool=false;
let $logical4715:bool=false;
let $logical4717:bool=false;
let $logical4719:bool=false;
let $logical4720:bool=false;
let $logical4721:bool=false;
let $logical4727:bool=false;
let $logical4729:bool=false;
let $logical4730:bool=false;
let $logical4745:bool=false;
let $nullish4773:f64=NaN;
let $logical4777:bool=false;
let $logical4778:bool=false;
let $logical4779:bool=false;
let $nullish4782:Array<f64>=changetype<Array<f64>>(0);
let $nullish4784:Array<f64>=changetype<Array<f64>>(0);
let $nullish4791:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical4792:bool=false;
let scene_sw_1134:shared_Class868=changetype<shared_Class868>(0);
let scene_R_1101:f64=NaN;
let scene_Y_1063:f64=NaN;
let scene_X_1061:f64=NaN;
let scene_heat_1055:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1051:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1049:f64=NaN;
let scene_o_1047:Record1178=changetype<Record1178>(0);
let scene_p_1045:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4673=(numbers_t_415 <= f64(numbers_t0_416)),$logical4673?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4674((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4675()):Array<Array<f64>|null>{const $bind4676:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4676.v_jag)?0.22:$bind4676.v_jag);let shape_depth_485:f64=(isNaN($bind4676.v_depth)?5.0:$bind4676.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4677(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4679:Array<f64>|null=$get4678(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4679![0];let shape_ay_498:f64=$bind4679![1];const $bind4681:Array<f64>|null=$get4680(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4681![0];let shape_by_503:f64=$bind4681![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4685(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4682=shape_L_509,truth($logical4682)?$logical4682:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4683=shape_L_509,truth($logical4683)?$logical4683:1.0)))))) * f64(shape_off_511))))],$get4684(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4686()):Array<Array<Array<f64>|null>>{const $bind4687:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4687.v_count)?3.0:$bind4687.v_count);let shape_len_523:f64=(isNaN($bind4687.v_len)?20.0:$bind4687.v_len);let shape_jag_525:f64=(isNaN($bind4687.v_jag)?0.3:$bind4687.v_jag);let shape_spread_527:f64=(isNaN($bind4687.v_spread)?0.9:$bind4687.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4689:Array<f64>|null=$get4688(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4689![0];let shape_y_538:f64=$bind4689![1];const $bind4691:Array<f64>|null=$get4690(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4691![0];let shape_py_543:f64=$bind4691![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4692(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4697(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4699((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4700(support_R_707,(f64(support_n_709) - f64(2.0))):$get4701(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4702=(support_r_739 <= f64(0.0)),$logical4702?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4703((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4704(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4705(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4706(support_R_750,(f64(support_n_752) - f64(3.0))):$get4707(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2587=$object4708()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4709((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4710=support_opts_786.v_a,(isNaN($nullish4710)?1.0:$nullish4710));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4711=support_opts_786.v_glint,(isNaN($nullish4711)?-(1.0):$nullish4711));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4715=($logical4713=($logical4712=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4712?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4713?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4715?true:(($logical4714=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4714?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4716(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4717=(support_glint_805 >= f64(0.0)),$logical4717?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4718(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4720=($logical4719=(support_u_816 >= f64(0.0)),$logical4719?(support_u_816 <= f64(1.0)):false),$logical4720?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn848(shared_t_849:f64=NaN,shared_D_850:f64=NaN,shared_seed_851:f64=1.0):f64{return wrap((f64(shared_t_849) + f64((f64((f64(((f64(shared_seed_851) - f64(1.0)))) * f64(0.618))) * f64(shared_D_850)))),shared_D_850);
return NaN;}
function shared_fn861(shared_t_862:f64=NaN,shared_D_863:f64=NaN,shared_F_864:f64=NaN,shared_off_865:f64=0.0,shared_seed_866:f64=0.0):f64{return tileNoise((f64((f64(((f64(shared_t_862) / f64(shared_D_863)))) * f64(shared_F_864))) + f64(shared_off_865)),0.5,shared_F_864,0.0,shared_seed_866);
return NaN;}
function shared_tongue_836(shared_p_932:Writer=changetype<Writer>(0),shared_x_933:f64=NaN,shared_y_934:f64=NaN,shared_h_935:f64=NaN,shared_w_936:f64=NaN,shared_sx_937:f64=NaN,shared_t_938:f64=NaN,shared_D_939:f64=NaN,shared_n_940:f64=NaN,shared_heat_941:Array<f64>=changetype<Array<f64>>(0),shared_only_942:f64=-(1.0)):void{if((shared_h_935 < f64(1.0)))return;
let shared_F1_944:f64=Math.max(1.0,round((f64(9.0) * f64(shared_D_939))));let shared_F2_946:f64=Math.max(1.0,round((f64(4.0) * f64(shared_D_939))));
{let shared_li_948:f64=0.0;for(;(shared_li_948 < f64(shared_LAYERS_918.length));shared_li_948++){if(($logical4721=(shared_only_942 >= f64(0.0)),$logical4721?(shared_li_948 != shared_only_942):false))continue;
const $bind4723:Array<f64>|null=$get4722(shared_LAYERS_918,shared_li_948);let shared_lw_951:f64=$bind4723![0];let shared_lh_953:f64=$bind4723![1];let shared_ri_955:f64=$bind4723![2];
let shared_H_957:f64=(f64(shared_h_935) * f64(shared_lh_953));let shared_col_959:f64=$get4724(shared_heat_941,shared_ri_955);
{let shared_r_961:f64=0.0;for(;(shared_r_961 <= f64(shared_H_957));shared_r_961++){let shared_u_963:f64=(f64(shared_r_961) / f64(Math.max(1.0,shared_H_957)));
let shared_half_965:f64=(f64((f64((f64((f64(shared_w_936) * f64(shared_lw_951))) * f64(pow((f64(1.0) - f64(shared_u_963)),0.85)))) * f64(Math.min(1.0,(f64(((f64(shared_r_961) + f64(1.5)))) / f64(3.5)))))) + f64((f64(shared_lnoise_853(shared_t_938,shared_D_939,shared_F1_944,(f64(shared_r_961) * f64(0.45)),shared_n_940)) * f64(0.5))));
let shared_cx_967:f64=(f64((f64(shared_x_933) + f64((f64((f64((f64(shared_sx_937) * f64(shared_u_963))) * f64(shared_u_963))) * f64(shared_lh_953))))) + f64((f64((f64(shared_lnoise_853(shared_t_938,shared_D_939,shared_F2_946,(f64(shared_r_961) * f64(0.2)),(f64(shared_n_940) + f64(7.0)))) * f64(shared_u_963))) * f64(1.1))));
if((shared_half_965 < f64(0.3)))continue;
{let shared_px_969:f64=round((f64(shared_cx_967) - f64(shared_half_965)));for(;(shared_px_969 <= f64(round((f64(shared_cx_967) + f64(shared_half_965)))));shared_px_969++)shared_p_932.px(shared_px_969,round((f64(shared_y_934) - f64(shared_r_961))),shared_col_959);}}}}}}
function shared_firePuff_838(shared_p_979:Writer=changetype<Writer>(0),shared_x_980:f64=NaN,shared_y_981:f64=NaN,shared_k_982:f64=NaN,shared_size_983:f64=NaN,shared_seed_984:f64=NaN,shared_heat_985:Array<f64>=changetype<Array<f64>>(0)):void{let shared_age_987:f64=(f64(1.0) - f64(shared_k_982));let shared_n_989:f64=shared_heat_985.length;let shared_hot_991:f64=Math.min(0.999,(f64(pow(shared_age_987,0.62)) + f64((f64(((f64(shared_seed_984) % f64(1.0)))) * f64(0.1)))));
let shared_idx_993:f64=Math.min((f64(shared_n_989) - f64(2.0)),Math.floor((f64(shared_hot_991) * f64(((f64(shared_n_989) - f64(1.0)))))));
let shared_r_995:f64=(f64((f64(shared_size_983) * f64(((f64(0.55) + f64((f64(0.45) * f64(Math.min(1.0,(f64(shared_age_987) * f64(7.0))))))))))) * f64(((f64(1.0) - f64((f64(shared_age_987) * f64(0.55)))))));let shared_c_997:f64=$get4725(shared_heat_985,shared_idx_993);
if((shared_idx_993 >= f64((f64(shared_n_989) - f64(2.0)))))return shared_p_979.disc(shared_x_980,shared_y_981,shared_r_995,shared_c_997,(f64(Math.min(1.0,(f64(shared_k_982) * f64(3.0)))) * f64(0.85)));
shared_p_979.circle(shared_x_980,shared_y_981,shared_r_995,$get4726(shared_heat_985,Math.min((f64(shared_n_989) - f64(1.0)),(f64(shared_idx_993) + f64(2.0)))));
shared_p_979.circle((f64(shared_x_980) - f64((f64(shared_r_995) * f64(0.16)))),(f64(shared_y_981) - f64((f64(shared_r_995) * f64(0.22)))),(f64(shared_r_995) * f64(0.78)),shared_c_997);
if((shared_r_995 > f64(1.6)))shared_p_979.circle(shared_x_980,(f64(shared_y_981) - f64((f64(shared_r_995) * f64(0.9)))),(f64(shared_r_995) * f64(0.42)),shared_c_997);
if(($logical4727=(shared_idx_993 <= f64(3.0)),$logical4727?(shared_r_995 > f64(1.8)):false))shared_p_979.circle((f64(shared_x_980) - f64((f64(shared_r_995) * f64(0.28)))),(f64(shared_y_981) - f64((f64(shared_r_995) * f64(0.34)))),(f64(shared_r_995) * f64(0.36)),$get4728(shared_heat_985,Math.max(0.0,(f64(shared_idx_993) - f64(1.0)))));
if((shared_idx_993 < f64(6.0)))shared_p_979.glow(shared_x_980,shared_y_981,(f64((f64(shared_r_995) * f64(2.4))) + f64(2.0)),shared_c_997,(f64(0.18) * f64(shared_k_982)));}
function shared_shadow_840(shared_p_1008:Writer=changetype<Writer>(0),shared_cx_1009:f64=NaN,shared_cy_1010:f64=NaN,shared_rx_1011:f64=NaN,shared_ry_1012:f64=NaN,shared_c_1013:f64=NaN,shared_a_1014:f64=NaN):void{if(($logical4730=($logical4729=(shared_rx_1011 <= f64(0.0)),$logical4729?true:(shared_ry_1012 <= f64(0.0))),$logical4730?true:(shared_a_1014 <= f64(0.0))))return;
{let shared_y_1016:f64=Math.floor((f64(shared_cy_1010) - f64(shared_ry_1012)));for(;(shared_y_1016 <= f64(Math.ceil((f64(shared_cy_1010) + f64(shared_ry_1012)))));shared_y_1016++){let shared_x_1018:f64=Math.floor((f64(shared_cx_1009) - f64(shared_rx_1011)));for(;(shared_x_1018 <= f64(Math.ceil((f64(shared_cx_1009) + f64(shared_rx_1011)))));shared_x_1018++){let shared_d_1020:f64=(f64(pow(((f64(((f64((f64(shared_x_1018) + f64(0.5))) - f64(shared_cx_1009)))) / f64(shared_rx_1011))),2.0)) + f64(pow(((f64(((f64((f64(shared_y_1016) + f64(0.5))) - f64(shared_cy_1010)))) / f64(shared_ry_1012))),2.0)));
if((shared_d_1020 < f64(1.0)))shared_p_1008.blend(shared_x_1018,shared_y_1016,shared_c_1013,(f64(shared_a_1014) * f64(pow(((f64(1.0) - f64(shared_d_1020))),0.7))));}}}}
function scene_at_1022(scene_t_1036:f64=NaN,scene_hover_1037:f64=NaN):Record3620{let scene_a_1039:f64=(f64(((f64(scene_t_1036) / f64(scene_D_1028)))) * f64(TAU));
return $object4731((f64(34.0) * f64(sin(scene_a_1039))),(f64(-(scene_hover_1037)) - f64((f64(10.0) * f64(sin((f64(2.0) * f64(scene_a_1039))))))),(f64(((f64(((f64(34.0) * f64(TAU)))) / f64(scene_D_1028)))) * f64(cos(scene_a_1039))),(f64(((f64(((f64(-(20.0)) * f64(TAU)))) / f64(scene_D_1028)))) * f64(cos((f64(2.0) * f64(scene_a_1039))))));
return changetype<Record3620>(0);}
function scene_draw_1024($arg0:Writer=changetype<Writer>(0),scene_time_1046:f64=NaN,$arg2:Record1178=changetype<Record1178>(0)):void{scene_p_1045=$arg0;scene_o_1047=$arg2;scene_t_1049=shared_shift_842(scene_time_1046,scene_D_1028,scene_o_1047.v_seed);scene_C_1051=fit(scene_o_1047.v_palette,7.0);let scene_S_1053:Record3620=scene_at_1022(scene_t_1049,scene_o_1047.v_hover);
scene_heat_1055=[$get4732(scene_C_1051,6.0),$get4733(scene_C_1051,6.0),$get4734(scene_C_1051,5.0),$get4735(scene_C_1051,5.0),$get4736(scene_C_1051,4.0),$get4737(scene_C_1051,4.0),$get4738(scene_C_1051,3.0),$get4739(scene_C_1051,3.0),$get4740(scene_C_1051,3.0)];
let scene_lean_1057:f64=clamp((f64(-(scene_S_1053.v_vx)) / f64(80.0)),-(0.9),0.9);let scene_stretch_1059:f64=clamp((f64(scene_S_1053.v_vy) / f64(120.0)),-(0.3),0.4);scene_X_1061=scene_S_1053.v_x;scene_Y_1063=scene_S_1053.v_y;
$cycle4741(scene_t_1049,scene_D_1028,30.0,(f64((f64(scene_o_1047.v_seed) * f64(7.0))) + f64(1.0)),scene_fn1067,scene_fn1074);
let scene_tails_1086:Array<Array<f64>>=[[-(3.5),13.0,2.5,3.0],[3.5,14.0,2.5,7.0],[0.0,20.0,3.2,11.0]];
{let scene_li_1088:f64=0.0;for(;(scene_li_1088 < f64(4.0));scene_li_1088++){const $items4742=scene_tails_1086;for(let $i4743:i32=0;$i4743<$items4742.length;$i4743++){const $bind4744:Array<f64>=$items4742[$i4743];let scene_dx_1091:f64=$bind4744[0];let scene_h_1093:f64=$bind4744[1];let scene_w_1095:f64=$bind4744[2];let scene_n_1097:f64=$bind4744[3];{let scene_hh_1099:f64=(f64(((f64(scene_h_1093) + f64((f64((f64(0.25) * f64(scene_h_1093))) * f64(shared_lnoise_853(scene_t_1049,scene_D_1028,9.0,scene_n_1097,5.0))))))) * f64(((f64(1.0) + f64(scene_stretch_1059)))));
shared_tongue_836(scene_p_1045,(f64(scene_X_1061) + f64(scene_dx_1091)),(f64(scene_Y_1063) - f64(2.0)),scene_hh_1099,scene_w_1095,(f64((f64(shared_lnoise_853(scene_t_1049,scene_D_1028,6.0,scene_n_1097,40.0)) * f64(1.5))) + f64((f64((f64(scene_lean_1057) * f64(scene_hh_1099))) * f64(0.9)))),scene_t_1049,scene_D_1028,scene_n_1097,scene_heat_1055,scene_li_1088);}}}}
scene_R_1101=7.5;
scene_p_1045.shade((f64((f64(scene_X_1061) - f64(scene_R_1101))) - f64(2.0)),(f64((f64(scene_Y_1063) - f64(scene_R_1101))) - f64(2.0)),(f64((f64(scene_X_1061) + f64(scene_R_1101))) + f64(2.0)),(f64((f64(scene_Y_1063) + f64(scene_R_1101))) + f64(2.0)),scene_fn1107);
let scene_look_1122:f64=round(clamp((f64(scene_S_1053.v_vx) / f64(60.0)),-(1.0),1.0));let scene_blink_1124:bool=($logical4745=(wrap(scene_t_1049,scene_D_1028) > f64(2.2)),$logical4745?(wrap(scene_t_1049,scene_D_1028) < f64(2.28)):false);
{const $items4746=[-(1.0),1.0];for(let $i4747:i32=0;$i4747<$items4746.length;$i4747++){let scene_s_1126:f64=$items4746[$i4747];{let scene_ex_1128:f64=(f64((f64((f64(round(scene_X_1061)) + f64((f64(scene_s_1126) * f64(2.0))))) - f64((((scene_s_1126 > f64(0.0))?0.0:1.0))))) + f64(scene_look_1122));let scene_ey_1130:f64=(f64(round(scene_Y_1063)) - f64(1.0));
if(scene_blink_1124)(scene_p_1045.px(scene_ex_1128,(f64(scene_ey_1130) + f64(1.0)),$get4748(scene_C_1051,1.0)) , scene_p_1045.px((f64(scene_ex_1128) + f64(1.0)),(f64(scene_ey_1130) + f64(1.0)),$get4749(scene_C_1051,1.0)));else {{let scene_k_1132:f64=0.0;for(;(scene_k_1132 < f64(3.0));scene_k_1132++)(scene_p_1045.px(scene_ex_1128,(f64(scene_ey_1130) + f64(scene_k_1132)),$get4750(scene_C_1051,1.0)) , scene_p_1045.px((f64(scene_ex_1128) + f64(1.0)),(f64(scene_ey_1130) + f64(scene_k_1132)),$get4751(scene_C_1051,1.0)));}
scene_p_1045.px((f64(scene_ex_1128) + f64((((scene_look_1122 > f64(0.0))?1.0:0.0)))),scene_ey_1130,$get4752(scene_C_1051,6.0));}}}}
scene_p_1045.px((f64(round(scene_X_1061)) + f64(scene_look_1122)),(f64(round(scene_Y_1063)) + f64(3.0)),$get4753(scene_C_1051,2.0));
scene_p_1045.px((f64((f64(round(scene_X_1061)) - f64(1.0))) + f64(scene_look_1122)),(f64(round(scene_Y_1063)) + f64(3.0)),$get4754(scene_C_1051,2.0));
scene_sw_1134=scene_SWARM_1030.begin(scene_t_1049);
(scene_sw_1134.v_ps.sparks = [$get4755(scene_C_1051,6.0),$get4756(scene_C_1051,5.0),$get4757(scene_C_1051,4.0),$get4758(scene_C_1051,3.0)]);
$cycle4759(scene_t_1049,scene_D_1028,26.0,(f64((f64(scene_o_1047.v_seed) * f64(7.0))) + f64(2.0)),scene_fn1138,scene_fn1145);
scene_sw_1134.draw(scene_p_1045,NaN);
let scene_fl_1159:f64=(f64(0.85) + f64((f64(0.15) * f64(shared_lnoise_853(scene_t_1049,scene_D_1028,22.0,0.0,9.0)))));
scene_p_1045.glow((f64(scene_X_1061) + f64((f64(scene_lean_1057) * f64(3.0)))),(f64(scene_Y_1063) - f64(6.0)),(f64(46.0) * f64(scene_fl_1159)),$get4760(scene_C_1051,4.0),0.38);
scene_p_1045.glow(scene_X_1061,(f64(scene_Y_1063) - f64(1.0)),13.0,$get4761(scene_C_1051,5.0),(f64(0.35) * f64(scene_fl_1159)));}
function scene_fn1067(scene_r_1068:Rng=changetype<Rng>(0)):f64{return scene_r_1068.range(0.3,0.6);
return NaN;}
function scene_fn1074(scene_age_1075:f64=NaN,scene_L_1076:f64=NaN,scene_r_1077:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_1079:Record3620=scene_at_1022(wrap((f64(scene_t_1049) - f64(scene_age_1075)),scene_D_1028),scene_o_1047.v_hover);const $bind4762:Array<f64>=fly((f64(scene_S0_1079.v_x) + f64(scene_r_1077.range(-(3.0),3.0))),(f64(scene_S0_1079.v_y) - f64(scene_r_1077.range(0.0,4.0))),scene_r_1077.range(-(8.0),8.0),-(scene_r_1077.range(6.0,16.0)),scene_age_1075,-(40.0),2.5);let scene_x_1082:f64=$bind4762[0];let scene_y_1084:f64=$bind4762[1];
shared_firePuff_838(scene_p_1045,scene_x_1082,scene_y_1084,(f64(1.0) - f64((f64(scene_age_1075) / f64(scene_L_1076)))),scene_r_1077.range(1.2,2.6),(f64(scene_r_1077.next()) * f64(100.0)),scene_heat_1055);}
function scene_fn1107(scene_x_1108:f64=NaN,scene_y_1109:f64=NaN,scene_out_1110:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1112:f64=(f64(scene_x_1108) - f64(scene_X_1061));let scene_dy_1114:f64=(f64(scene_y_1109) - f64(scene_Y_1063));let scene_ang_1116:f64=atan2(scene_dy_1114,scene_dx_1112);let scene_rr_1118:f64=(f64((f64(scene_R_1101) + f64((f64(0.7) * f64(shared_lnoise_853(scene_t_1049,scene_D_1028,16.0,(f64((f64(scene_ang_1116) * f64(1.6))) + f64(10.0)),3.0)))))) + f64((((scene_dy_1114 > f64(0.0))?-(0.6):0.0))));
let scene_d_1120:f64=(f64(hypot(scene_dx_1112,scene_dy_1114)) / f64(scene_rr_1118));
if((scene_d_1120 > f64(1.0)))return 0.0;
return ((scene_d_1120 < f64(0.42))?$get4763(scene_C_1051,6.0):((scene_d_1120 < f64(0.68))?$get4764(scene_C_1051,5.0):((scene_d_1120 < f64(0.88))?$get4765(scene_C_1051,4.0):$get4766(scene_C_1051,3.0))));
return NaN;}
function scene_fn1138(scene_r_1139:Rng=changetype<Rng>(0)):f64{return scene_r_1139.range(0.8,1.6);
return NaN;}
function scene_fn1145(scene_age_1146:f64=NaN,scene_L_1147:f64=NaN,scene_r_1148:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_1150:Record3620=scene_at_1022(wrap((f64(scene_t_1049) - f64(scene_age_1146)),scene_D_1028),scene_o_1047.v_hover);let scene_s_1152:f64=(f64(scene_r_1148.next()) * f64(100.0));const $bind4767:Array<f64>=fly((f64(scene_S0_1150.v_x) + f64(scene_r_1148.range(-(5.0),5.0))),(f64(scene_S0_1150.v_y) - f64(scene_r_1148.range(4.0,12.0))),scene_r_1148.range(-(20.0),20.0),-(scene_r_1148.range(20.0,45.0)),scene_age_1146,-(15.0),1.6);let scene_x_1155:f64=$bind4767[0];let scene_y_1157:f64=$bind4767[1];
scene_sw_1134.add(7.0,(f64(scene_x_1155) + f64((f64((f64(sin((f64((f64(scene_age_1146) * f64(2.3))) + f64(scene_s_1152)))) * f64(3.0))) * f64(Math.min(1.0,scene_age_1146))))),scene_y_1157,0.0,0.0,scene_age_1146,scene_L_1147,$get4768(scene_C_1051,4.0),(scene_r_1148.chance(0.3)?2.0:1.0),0.0,scene_s_1152);}
function scene_drawBack_1026(scene_p_1165:Writer=changetype<Writer>(0),scene_time_1166:f64=NaN,scene_o_1167:Record1178=changetype<Record1178>(0)):void{let scene_t_1169:f64=shared_shift_842(scene_time_1166,scene_D_1028,scene_o_1167.v_seed);let scene_C_1171:Array<f64>=fit(scene_o_1167.v_palette,7.0);let scene_S_1173:Record3620=scene_at_1022(scene_t_1169,scene_o_1167.v_hover);let scene_near_1175:f64=clamp((f64(1.0) - f64((f64(((f64(-(scene_S_1173.v_y)) - f64(24.0)))) / f64(30.0)))));
shared_shadow_840(scene_p_1165,scene_S_1173.v_x,0.0,7.0,1.2,$get4769(scene_C_1171,0.0),0.4);
{let scene_x_1177:f64=-(24.0);for(;(scene_x_1177 <= f64(24.0));(scene_x_1177 += 6.0))scene_p_1165.glow((f64(scene_S_1173.v_x) + f64(scene_x_1177)),-(1.0),16.0,$get4770(scene_C_1171,4.0),(f64(((f64(0.08) + f64((f64(0.1) * f64(scene_near_1175)))))) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1177)) / f64(32.0))))))));}}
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
let support_PF_615:Record1744=$object4771(1.0,2.0,4.0);
let support_B_617:Record1756=$object4772(0.0,1.0,2.0);
let shared_shift_842:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn848;
let shared_lnoise_853:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=shared_fn861;
let shared_LAYERS_918:Array<Array<f64>|null>=[[1.0,1.0,6.0],[0.76,0.86,4.0],[0.54,0.68,2.0],[0.3,0.42,0.0]];
let scene_D_1028:f64=3.2;let scene_SWARM_1030:shared_Class868=new shared_Class868();
function $array4674(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4675():Record473{const r=new Record473();return r;}
function $get4677(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4678(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4680(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4684(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4685(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4686():Record514{const r=new Record514();return r;}
function $get4688(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4690(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4692(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4695(a0:f64):Record1667{const r=new Record1667();r.v_length=a0;return r;}
function $from4697(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4699(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4700(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4701(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4703(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4704(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4707(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4708():Record2587{const r=new Record2587();return r;}
function $array4709(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4722(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4725(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4726(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4731(a0:f64,a1:f64,a2:f64,a3:f64):Record3620{const r=new Record3620();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;return r;}
function $get4732(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4733(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4735(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4741(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4748(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4755(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4758(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4759(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4760(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4764(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4766(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4770(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4771(a0:f64,a1:f64,a2:f64):Record1744{const r=new Record1744();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4772(a0:f64,a1:f64,a2:f64):Record1756{const r=new Record1756();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4774(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1801|null,a12:f64,a13:f64):Record1801|null{const r=new Record1801();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4776(a:Array<Record1801|null>,i:f64):Record1801|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1801>(0);}
function $array4783(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4790():Record1766{const r=new Record1766();return r;}
function $object4793(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Particle{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);return r;}
function $object4795():Record3035{const r=new Record3035();return r;}
function $object4796(a0:Rng,a1:Record3035):Record3035{const r=new Record3035();r.v_rng=a0;if(a1!.v_rng!=null){r.v_rng=a1!.v_rng;}if(a1!.v_sparks!=null){r.v_sparks=a1!.v_sparks;}if(a1!.v_ground!=null){r.v_ground=a1!.v_ground;}if(!isNaN(a1!.v_haze)){r.v_haze=a1!.v_haze;}return r;}

export function drawNative(time:f64):void{const o=new Record1178();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_hover=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_1026(canvas,time%3.2,o);scene_draw_1024(canvas,time%3.2,o);}
