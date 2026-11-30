// Native port of nature/root-snare; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1840{v_length:f64=NaN;}
class Record2760{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1239{v_at:f64=NaN;v_th0:f64=NaN;v_dir:f64=NaN;v_turns:f64=NaN;v_r0:f64=NaN;v_leg:f64=NaN;v_h:f64=NaN;v_buds:Array<f64>=changetype<Array<f64>>(0);v_burst:bool=false;has_v_burst:bool=false;}
class Record4425{v_z:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_s:f64=NaN;}
class Record1349{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record4784{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4821{v_length:f64=NaN;}
class Record4980{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record5096{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_life:f64=NaN;}
class support_Class619{v_list:Array<Record1974|null>=changetype<Array<Record1974|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1939=$object6924()){(this.v_list = []);
(this.v_ground = ($nullish6925=support_opts_625.v_ground,($nullish6925==null?(support_fn628):$nullish6925)));}
add(support_b_635:Record1974|null=changetype<Record1974>(0)):void{let support_life_637:f64=($nullish6907=support_b_635!.v_life,(isNaN($nullish6907)?1.0:$nullish6907));
this.v_list.push($object6908(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1974|null=$get6910(this.v_list,support_i_649);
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
if(($logical6912=($logical6911=(support_b_651!.v_g <= f64(0.0)),$logical6911?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6912?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6913=(support_b_651!.v_bounce > f64(0.0)),$logical6913?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6914=this.v_list;for(let $i6915:i32=0;$i6915<$items6914.length;$i6915++){let support_b_663:Record1974|null=$items6914[$i6915];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6917(((($nullish6918=support_b_663!.v_ramp,($nullish6918==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6918))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6919(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6920(support_R_673,(f64(support_n_675) - f64(1.0))):$get6921(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6922(support_R_673,(f64(support_n_675) - f64(3.0))):$get6923(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1917{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1929{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1974{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1939{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6691:bool=false;
let $logical6700:f64=NaN;
let $logical6701:f64=NaN;
let $logical6720:bool=false;
let $nullish6728:f64=NaN;
let $nullish6729:f64=NaN;
let $logical6730:bool=false;
let $logical6731:bool=false;
let $logical6732:bool=false;
let $logical6733:bool=false;
let $logical6735:bool=false;
let $logical6737:bool=false;
let $logical6738:bool=false;
let $logical6744:bool=false;
let $logical6755:bool=false;
let $logical6756:bool=false;
let $logical6757:bool=false;
let $logical6761:bool=false;
let $logical6762:bool=false;
let $logical6763:bool=false;
let $logical6775:f64=NaN;
let $logical6776:bool=false;
let $logical6777:bool=false;
let $logical6778:bool=false;
let $logical6780:bool=false;
let $logical6782:f64=NaN;
let $logical6783:f64=NaN;
let $logical6784:f64=NaN;
let $logical6786:bool=false;
let $logical6787:bool=false;
let $logical6788:bool=false;
let $logical6793:bool=false;
let $logical6798:f64=NaN;
let $logical6799:bool=false;
let $logical6800:bool=false;
let $logical6802:bool=false;
let $logical6818:bool=false;
let $logical6827:bool=false;
let $logical6832:bool=false;
let $logical6836:bool=false;
let $logical6837:bool=false;
let $logical6839:bool=false;
let $logical6845:f64=NaN;
let $logical6858:bool=false;
let $logical6879:bool=false;
let $logical6880:bool=false;
let $logical6885:bool=false;
let $logical6891:bool=false;
let $nullish6907:f64=NaN;
let $logical6911:bool=false;
let $logical6912:bool=false;
let $logical6913:bool=false;
let $nullish6916:Array<f64>=changetype<Array<f64>>(0);
let $nullish6918:Array<f64>=changetype<Array<f64>>(0);
let $nullish6925:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_squeeze_1245:(()=>f64)=changetype<(()=>f64)>(0);
let scene_grow_1238:((a0:Record1239)=>f64)=changetype<((a0:Record1239)=>f64)>(0);
let scene_broken_1236:bool=false;
let scene_cinched_1234:bool=false;
let scene_t_1232:f64=NaN;
let scene_cracks_1230:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_roots_1221:Array<Record1239>=changetype<Array<Record1239>>(0);
let scene_chips_1219:Array<Record5096|null>=changetype<Array<Record5096|null>>(0);
let scene_lights_1217:Lights=changetype<Lights>(0);
let scene_ps_1215:Particles=changetype<Particles>(0);
let scene_R_1208:Rng=changetype<Rng>(0);
let scene_G_1206:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1204:Array<f64>=changetype<Array<f64>>(0);
let shared_w_1073:f64=NaN;
let shared_sa_1069:f64=NaN;
let shared_ca_1067:f64=NaN;
let shared_len_1060:f64=NaN;
let shared_N_985:f64=NaN;
let shared_V_934:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_sa_932:f64=NaN;
let shared_ca_930:f64=NaN;
let shared_s_919:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6691=(numbers_t_415 <= f64(numbers_t0_416)),$logical6691?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6692((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6693()):Array<Array<f64>|null>{const $bind6694:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6694.v_jag)?0.22:$bind6694.v_jag);let shape_depth_485:f64=(isNaN($bind6694.v_depth)?5.0:$bind6694.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6695(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6697:Array<f64>|null=$get6696(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6697![0];let shape_ay_498:f64=$bind6697![1];const $bind6699:Array<f64>|null=$get6698(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6699![0];let shape_by_503:f64=$bind6699![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6703(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6700=shape_L_509,truth($logical6700)?$logical6700:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6701=shape_L_509,truth($logical6701)?$logical6701:1.0)))))) * f64(shape_off_511))))],$get6702(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6704()):Array<Array<Array<f64>|null>>{const $bind6705:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6705.v_count)?3.0:$bind6705.v_count);let shape_len_523:f64=(isNaN($bind6705.v_len)?20.0:$bind6705.v_len);let shape_jag_525:f64=(isNaN($bind6705.v_jag)?0.3:$bind6705.v_jag);let shape_spread_527:f64=(isNaN($bind6705.v_spread)?0.9:$bind6705.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6707:Array<f64>|null=$get6706(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6707![0];let shape_y_538:f64=$bind6707![1];const $bind6709:Array<f64>|null=$get6708(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6709![0];let shape_py_543:f64=$bind6709![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6710(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6715(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6717((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6718(support_R_707,(f64(support_n_709) - f64(2.0))):$get6719(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6720=(support_r_739 <= f64(0.0)),$logical6720?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6721((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6722(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6723(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6724(support_R_750,(f64(support_n_752) - f64(3.0))):$get6725(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2760=$object6726()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6727((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6728=support_opts_786.v_a,(isNaN($nullish6728)?1.0:$nullish6728));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6729=support_opts_786.v_glint,(isNaN($nullish6729)?-(1.0):$nullish6729));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6733=($logical6731=($logical6730=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6730?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6731?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6733?true:(($logical6732=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6732?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6734(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6735=(support_glint_805 >= f64(0.0)),$logical6735?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6736(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6738=($logical6737=(support_u_816 >= f64(0.0)),$logical6737?(support_u_816 <= f64(1.0)):false),$logical6738?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_848:Rng=changetype<Rng>(0),shared_n_849:f64=shared_R_848.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_851:Array<Array<f64>>=[];let shared_a0_853:f64=shared_R_848.range(0.0,TAU);let shared_squash_855:f64=shared_R_848.range(0.7,1.0);
{let shared_i_857:f64=0.0;for(;(shared_i_857 < f64(shared_n_849));shared_i_857++){let shared_a_859:f64=(f64(shared_a0_853) + f64((f64(((f64(((f64(shared_i_857) + f64(shared_R_848.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_849))));let shared_r_861:f64=shared_R_848.range(0.72,1.12);
shared_pts_851.push([(f64(cos(shared_a_859)) * f64(shared_r_861)),(f64((f64(sin(shared_a_859)) * f64(shared_r_861))) * f64(shared_squash_855))]);}}
return shared_pts_851;
return changetype<Array<Array<f64>>>(0);}
function shared_fn873(shared_V_874:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_875:f64=NaN,shared_y_876:f64=NaN):bool{let shared_inside_878:bool=false;
{let shared_i_880:f64=0.0;let shared_j_882:f64=(f64(shared_V_874.length) - f64(1.0));for(;(shared_i_880 < f64(shared_V_874.length));(shared_j_882 = shared_i_880++)){const $bind6741:Array<f64>|null=$get6740(shared_V_874,shared_i_880);let shared_xi_885:f64=$bind6741![0];let shared_yi_887:f64=$bind6741![1];const $bind6743:Array<f64>|null=$get6742(shared_V_874,shared_j_882);let shared_xj_890:f64=$bind6743![0];let shared_yj_892:f64=$bind6743![1];
if(($logical6744=((shared_yi_887 > f64(shared_y_876)) != (shared_yj_892 > f64(shared_y_876))),$logical6744?(shared_x_875 < f64((f64((f64(((f64(((f64(shared_xj_890) - f64(shared_xi_885)))) * f64(((f64(shared_y_876) - f64(shared_yi_887))))))) / f64(((f64(shared_yj_892) - f64(shared_yi_887)))))) + f64(shared_xi_885)))):false))(shared_inside_878 = !(shared_inside_878));}}
return shared_inside_878;
return false;}
function shared_drawRock_838(shared_p_916:Writer=changetype<Writer>(0),shared_x_917:f64=NaN,shared_y_918:f64=NaN,$arg3:f64=NaN,shared_a_920:f64=NaN,shared_pts_921:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_922:Array<f64>=changetype<Array<f64>>(0),shared_alpha_923:f64=1.0,shared_white_924:bool=false):void{shared_s_919=$arg3;let shared_n_926:f64=shared_S_922.length;let shared_top_928:f64=(f64(shared_n_926) - f64(2.0));shared_ca_930=cos(shared_a_920);shared_sa_932=sin(shared_a_920);
if((shared_s_919 < f64(1.4))){shared_p_916.dot(shared_x_917,shared_y_918,$get6745(shared_S_922,(f64(shared_top_928) - f64(1.0))),shared_alpha_923);
shared_p_916.dot((f64(shared_x_917) + f64(1.0)),shared_y_918,$get6746(shared_S_922,(f64(shared_top_928) - f64(3.0))),shared_alpha_923);
return;}
shared_V_934=$array6747((shared_pts_921)!,shared_fn938);
let shared_ang_944:Array<f64>=$array6748((shared_V_934)!,shared_fn948);
let shared_lit_954:Array<f64>=$array6749((shared_V_934)!,shared_fn959);
let shared_X0_981:f64=(f64((f64(Math.floor(shared_x_917)) - f64(Math.ceil((f64(shared_s_919) * f64(1.25)))))) - f64(1.0));let shared_Y0_983:f64=(f64((f64(Math.floor(shared_y_918)) - f64(Math.ceil((f64(shared_s_919) * f64(1.25)))))) - f64(1.0));shared_N_985=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_919) * f64(1.25)))))) + f64(3.0)));
{let shared_j_987:f64=0.0;for(;(shared_j_987 < f64(shared_N_985));shared_j_987++){let shared_i_989:f64=0.0;for(;(shared_i_989 < f64(shared_N_985));shared_i_989++){let shared_dx_991:f64=(f64((f64((f64(shared_X0_981) + f64(shared_i_989))) + f64(0.5))) - f64(shared_x_917));let shared_dy_993:f64=(f64((f64((f64(shared_Y0_983) + f64(shared_j_987))) + f64(0.5))) - f64(shared_y_918));let shared_k_995:f64=(f64((f64(shared_j_987) * f64(64.0))) + f64(shared_i_989));
$store6750(shared_MASK_894,shared_k_995,(shared_inPoly_867(shared_V_934,shared_dx_991,shared_dy_993)?1.0:0.0));
if(!(truth($get6751(shared_MASK_894,shared_k_995))))continue;
let shared_g_997:f64=atan2(shared_dy_993,shared_dx_991);
let shared_f_999:f64=0.0;
{let shared_q_1001:f64=0.0;for(;(shared_q_1001 < f64(shared_ang_944.length));shared_q_1001++){let shared_a0_1003:f64=$get6752(shared_ang_944,shared_q_1001);let shared_a1_1005:f64=$get6753(shared_ang_944,(f64(((f64(shared_q_1001) + f64(1.0)))) % f64(shared_ang_944.length)));
let shared_d_1007:f64=(f64(((f64(shared_g_997) - f64(shared_a0_1003)))) % f64(TAU));let shared_span_1009:f64=(f64(((f64(shared_a1_1005) - f64(shared_a0_1003)))) % f64(TAU));
if((shared_d_1007 < f64(0.0)))(shared_d_1007 += TAU);
if((shared_span_1009 < f64(0.0)))(shared_span_1009 += TAU);
if((shared_d_1007 <= f64(shared_span_1009))){(shared_f_999 = shared_q_1001);
break;}}}
$store6754(shared_FACE_896,shared_k_995,shared_f_999);}}}
let shared_at_1011:((a0:f64,a1:f64)=>bool)=shared_fn1016;
{let shared_j_1020:f64=-(1.0);for(;(shared_j_1020 <= f64(shared_N_985));shared_j_1020++){let shared_i_1022:f64=-(1.0);for(;(shared_i_1022 <= f64(shared_N_985));shared_i_1022++){let shared_X_1024:f64=(f64(shared_X0_981) + f64(shared_i_1022));let shared_Y_1026:f64=(f64(shared_Y0_983) + f64(shared_j_1020));
if(!(shared_at_1011(shared_i_1022,shared_j_1020))){if(($logical6757=($logical6756=($logical6755=shared_at_1011((f64(shared_i_1022) - f64(1.0)),shared_j_1020),$logical6755?true:shared_at_1011((f64(shared_i_1022) + f64(1.0)),shared_j_1020)),$logical6756?true:shared_at_1011(shared_i_1022,(f64(shared_j_1020) - f64(1.0)))),$logical6757?true:shared_at_1011(shared_i_1022,(f64(shared_j_1020) + f64(1.0)))))shared_p_916.dot(shared_X_1024,shared_Y_1026,$get6758(shared_S_922,0.0),shared_alpha_923);
continue;}
if(shared_white_924){shared_p_916.dot(shared_X_1024,shared_Y_1026,WHITE,shared_alpha_923);
continue;}
let shared_L_1028:f64=$get6759(shared_lit_954,$get6760(shared_FACE_896,(f64((f64(shared_j_1020) * f64(64.0))) + f64(shared_i_1022))));let shared_edge_1030:bool=($logical6763=($logical6762=($logical6761=!(shared_at_1011((f64(shared_i_1022) - f64(1.0)),shared_j_1020)),$logical6761?true:!(shared_at_1011((f64(shared_i_1022) + f64(1.0)),shared_j_1020))),$logical6762?true:!(shared_at_1011(shared_i_1022,(f64(shared_j_1020) - f64(1.0))))),$logical6763?true:!(shared_at_1011(shared_i_1022,(f64(shared_j_1020) + f64(1.0)))));
let shared_c_1032:f64=((shared_L_1028 > f64(0.55))?$get6764(shared_S_922,shared_top_928):((shared_L_1028 > f64(0.15))?$get6765(shared_S_922,(f64(shared_top_928) - f64(1.0))):((shared_L_1028 > f64(-(0.3)))?$get6766(shared_S_922,(f64(shared_top_928) - f64(2.0))):$get6767(shared_S_922,(f64(shared_top_928) - f64(3.0))))));
if(shared_edge_1030)(shared_c_1032 = ((shared_L_1028 > f64(0.3))?$get6768(shared_S_922,(f64(shared_top_928) + f64(1.0))):((shared_L_1028 < f64(-(0.2)))?$get6769(shared_S_922,Math.max(1.0,(f64(shared_top_928) - f64(4.0)))):shared_c_1032)));
shared_p_916.dot(shared_X_1024,shared_Y_1026,shared_c_1032,shared_alpha_923);}}}}
function shared_fn938($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind6770:Array<f64>=$arg0;let shared_u_940:f64=$bind6770[0];let shared_v_942:f64=$bind6770[1];return [(f64(((f64((f64(shared_u_940) * f64(shared_ca_930))) - f64((f64(shared_v_942) * f64(shared_sa_932)))))) * f64(shared_s_919)),(f64(((f64((f64(shared_u_940) * f64(shared_sa_932))) + f64((f64(shared_v_942) * f64(shared_ca_930)))))) * f64(shared_s_919))];
return changetype<Array<f64>>(0);}
function shared_fn948($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6771:Array<f64>|null=$arg0;let shared_vx_950:f64=$bind6771![0];let shared_vy_952:f64=$bind6771![1];return atan2(shared_vy_952,shared_vx_950);
return NaN;}
function shared_fn959($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_964:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6772:Array<f64>|null=$arg0;let shared_ax_961:f64=$bind6772![0];let shared_ay_963:f64=$bind6772![1];const $bind6774:Array<f64>|null=$get6773(shared_V_934,(f64(((f64(shared_i_964) + f64(1.0)))) % f64(shared_V_934.length)));let shared_bx_967:f64=$bind6774![0];let shared_by_969:f64=$bind6774![1];let shared_ex_971:f64=(f64(shared_bx_967) - f64(shared_ax_961));let shared_ey_973:f64=(f64(shared_by_969) - f64(shared_ay_963));let shared_l_975:f64=($logical6775=hypot(shared_ex_971,shared_ey_973),truth($logical6775)?$logical6775:1.0);
let shared_nx_977:f64=(f64(shared_ey_973) / f64(shared_l_975));let shared_ny_979:f64=(f64(-(shared_ex_971)) / f64(shared_l_975));
if(((f64((f64(shared_nx_977) * f64(((f64(shared_ax_961) + f64(shared_bx_967)))))) + f64((f64(shared_ny_979) * f64(((f64(shared_ay_963) + f64(shared_by_969))))))) < f64(0.0)))(((shared_nx_977 = -(shared_nx_977))) , ((shared_ny_979 = -(shared_ny_979))));
return (f64((f64(shared_nx_977) * f64(shared_LX_863))) + f64((f64(shared_ny_979) * f64(shared_LY_865))));
return NaN;}
function shared_fn1016(shared_i_1017:f64=NaN,shared_j_1018:f64=NaN):bool{return ($logical6780=($logical6778=($logical6777=($logical6776=(shared_i_1017 >= f64(0.0)),$logical6776?(shared_j_1018 >= f64(0.0)):false),$logical6777?(shared_i_1017 < f64(shared_N_985)):false),$logical6778?(shared_j_1018 < f64(shared_N_985)):false),$logical6780?($get6779(shared_MASK_894,(f64((f64(shared_j_1018) * f64(64.0))) + f64(shared_i_1017))) == 1.0):false);
return false;}
function shared_floorCrack_840(shared_R_1039:Rng=changetype<Rng>(0),shared_side_1040:f64=NaN,shared_len_1041:f64=NaN):Array<Array<f64>|null>{let shared_pts_1043:Array<Array<f64>|null>=[[0.0,0.0]];
{let shared_x_1045:f64=0.0;for(;(Math.abs(shared_x_1045) < f64(shared_len_1041));){(shared_x_1045 += (f64(shared_side_1040) * f64(shared_R_1039.range(2.0,5.0))));
shared_pts_1043.push([shared_x_1045,shared_R_1039.int(0.0,2.0)]);}}
return shared_pts_1043;
return changetype<Array<Array<f64>|null>>(0);}
function shared_drawLeaf_842(shared_p_1057:Writer=changetype<Writer>(0),shared_x_1058:f64=NaN,shared_y_1059:f64=NaN,$arg3:f64=NaN,shared_wid_1061:f64=NaN,shared_ang_1062:f64=NaN,shared_fl_1063:f64=NaN,shared_pal_1064:Array<f64>=changetype<Array<f64>>(0),shared_alpha_1065:f64=1.0):void{shared_len_1060=$arg3;shared_ca_1067=cos(shared_ang_1062);shared_sa_1069=sin(shared_ang_1062);let shared_sq_1071:f64=cos(shared_fl_1063);shared_w_1073=Math.max(0.55,(f64(Math.abs(shared_sq_1071)) * f64(shared_wid_1061)));let shared_under_1075:bool=(shared_sq_1071 < f64(0.0));
let shared_R_1077:f64=Math.ceil((f64((f64(shared_len_1060) / f64(2.0))) + f64(2.0)));let shared_X_1079:f64=round(shared_x_1058);let shared_Y_1081:f64=round(shared_y_1059);
let shared_inside_1083:((a0:f64,a1:f64)=>f64)=shared_fn1088;
{let shared_j_1098:f64=-(shared_R_1077);for(;(shared_j_1098 <= f64(shared_R_1077));shared_j_1098++){let shared_i_1100:f64=-(shared_R_1077);for(;(shared_i_1100 <= f64(shared_R_1077));shared_i_1100++){let shared_s_1102:f64=shared_inside_1083(shared_i_1100,shared_j_1098);
if(!(truth(shared_s_1102))){if(truth(($logical6784=($logical6783=($logical6782=shared_inside_1083((f64(shared_i_1100) - f64(1.0)),shared_j_1098),truth($logical6782)?$logical6782:shared_inside_1083((f64(shared_i_1100) + f64(1.0)),shared_j_1098)),truth($logical6783)?$logical6783:shared_inside_1083(shared_i_1100,(f64(shared_j_1098) - f64(1.0)))),truth($logical6784)?$logical6784:shared_inside_1083(shared_i_1100,(f64(shared_j_1098) + f64(1.0))))))shared_p_1057.dot((f64(shared_X_1079) + f64(shared_i_1100)),(f64(shared_Y_1081) + f64(shared_j_1098)),$get6785(shared_pal_1064,0.0),shared_alpha_1065);
continue;}
let shared_u_1104:f64=(f64((f64((f64(((f64(shared_i_1100) + f64(0.5)))) * f64(shared_ca_1067))) + f64((f64(((f64(shared_j_1098) + f64(0.5)))) * f64(shared_sa_1069))))) + f64((f64(shared_len_1060) / f64(2.0))));let shared_v_1106:f64=(f64((f64(-(((f64(shared_i_1100) + f64(0.5))))) * f64(shared_sa_1069))) + f64((f64(((f64(shared_j_1098) + f64(0.5)))) * f64(shared_ca_1067))));
let shared_rib_1108:bool=($logical6788=($logical6787=($logical6786=(Math.abs(shared_v_1106) < f64(0.5)),$logical6786?(shared_u_1104 > f64((f64(shared_len_1060) * f64(0.12)))):false),$logical6787?(shared_u_1104 < f64((f64(shared_len_1060) * f64(0.88)))):false),$logical6788?(shared_w_1073 > f64(1.2)):false);
shared_p_1057.dot((f64(shared_X_1079) + f64(shared_i_1100)),(f64(shared_Y_1081) + f64(shared_j_1098)),(shared_rib_1108?$get6789(shared_pal_1064,1.0):((((shared_s_1102 == 1.0)) != shared_under_1075)?$get6790(shared_pal_1064,3.0):$get6791(shared_pal_1064,2.0))),shared_alpha_1065);}}}
shared_p_1057.dot((f64(shared_X_1079) - f64((f64(shared_ca_1067) * f64(((f64((f64(shared_len_1060) / f64(2.0))) + f64(1.0))))))),(f64(shared_Y_1081) - f64((f64(shared_sa_1069) * f64(((f64((f64(shared_len_1060) / f64(2.0))) + f64(1.0))))))),$get6792(shared_pal_1064,1.0),shared_alpha_1065);}
function shared_fn1088(shared_i_1089:f64=NaN,shared_j_1090:f64=NaN):f64{let shared_u_1092:f64=(f64((f64((f64(((f64(shared_i_1089) + f64(0.5)))) * f64(shared_ca_1067))) + f64((f64(((f64(shared_j_1090) + f64(0.5)))) * f64(shared_sa_1069))))) + f64((f64(shared_len_1060) / f64(2.0))));let shared_v_1094:f64=(f64((f64(-(((f64(shared_i_1089) + f64(0.5))))) * f64(shared_sa_1069))) + f64((f64(((f64(shared_j_1090) + f64(0.5)))) * f64(shared_ca_1067))));
if(($logical6793=(shared_u_1092 < f64(0.0)),$logical6793?true:(shared_u_1092 > f64(shared_len_1060))))return 0.0;
let shared_half_1096:f64=(f64(shared_w_1073) * f64(pow(sin((f64(((f64(Math.PI) * f64(shared_u_1092)))) / f64(shared_len_1060))),0.75)));
return ((Math.abs(shared_v_1094) <= f64(shared_half_1096))?(((shared_v_1094 < f64(0.0))?1.0:2.0)):0.0);
return NaN;}
function scene_path_1110(scene_r_1128:Record1239=changetype<Record1239>(0),scene_cinch_1129:f64=NaN):Array<Record4425|null>{let scene_pts_1131:Array<Record4425|null>=[];
{let scene_i_1133:f64=0.0;for(;(scene_i_1133 <= f64(scene_NP_1122));scene_i_1133++){let scene_s_1135:f64=(f64(scene_i_1133) / f64(scene_NP_1122));let scene_th_1137:f64=(f64(scene_r_1128.v_th0) + f64((f64((f64((f64(scene_r_1128.v_dir) * f64(TAU))) * f64(scene_r_1128.v_turns))) * f64(scene_s_1135))));let scene_rad_1139:f64=lerp(scene_r_1128.v_r0,(f64(scene_r_1128.v_leg) - f64((f64(scene_cinch_1129) * f64(1.6)))),ease_outCubic(Math.min(1.0,(f64(scene_s_1135) * f64(3.5)))));
scene_pts_1131.push($object6794((f64(cos(scene_th_1137)) * f64(scene_rad_1139)),(f64((f64(-(scene_r_1128.v_h)) * f64(pow(scene_s_1135,1.05)))) + f64((f64((f64(sin(scene_th_1137)) * f64(scene_rad_1139))) * f64(scene_SY_1116)))),sin(scene_th_1137),scene_s_1135));}}
return scene_pts_1131;
return changetype<Array<Record4425|null>>(0);}
function scene_root_1112(scene_p_1148:Writer=changetype<Writer>(0),scene_pts_1149:Array<Record4425|null>=changetype<Array<Record4425|null>>(0),scene_g_1150:f64=NaN,scene_C_1151:Array<f64>=changetype<Array<f64>>(0),scene_back_1152:bool=false,scene_a_1153:f64=NaN):void{let scene_n_1155:f64=Math.floor((f64(scene_NP_1122) * f64(scene_g_1150)));
{let scene_i_1157:f64=0.0;for(;(scene_i_1157 < f64(scene_n_1155));scene_i_1157++){let scene_A_1159:Record4425|null=$get6796(scene_pts_1149,scene_i_1157);let scene_Bp_1161:Record4425|null=$get6797(scene_pts_1149,(f64(scene_i_1157) + f64(1.0)));let scene_front_1163:bool=((f64(((f64(scene_A_1159!.v_z) + f64(scene_Bp_1161!.v_z)))) / f64(2.0)) >= f64(0.0));
if((scene_front_1163 == scene_back_1152))continue;
let scene_dx_1165:f64=(f64(scene_Bp_1161!.v_x) - f64(scene_A_1159!.v_x));let scene_dy_1167:f64=(f64(scene_Bp_1161!.v_y) - f64(scene_A_1159!.v_y));let scene_L_1169:f64=($logical6798=hypot(scene_dx_1165,scene_dy_1167),truth($logical6798)?$logical6798:1.0);let scene_nx_1171:f64=(f64(-(scene_dy_1167)) / f64(scene_L_1169));let scene_ny_1173:f64=(f64(scene_dx_1165) / f64(scene_L_1169));let scene_up_1175:f64=(((f64((f64(scene_nx_1171) * f64(-(0.6)))) + f64((f64(scene_ny_1173) * f64(-(0.8))))) > f64(0.0))?1.0:-(1.0));
let scene_w_1177:f64=(f64((f64(((f64(1.4) + f64((f64(3.6) * f64(pow((f64(1.0) - f64(scene_A_1159!.v_s)),0.8))))))) / f64(2.0))) + f64(0.35));let scene_dim_1179:f64=(scene_back_1152?1.0:0.0);
{let scene_y_1181:f64=Math.floor((f64((f64(Math.min(scene_A_1159!.v_y,scene_Bp_1161!.v_y)) - f64(scene_w_1177))) - f64(1.0)));for(;(scene_y_1181 <= f64(Math.ceil((f64((f64(Math.max(scene_A_1159!.v_y,scene_Bp_1161!.v_y)) + f64(scene_w_1177))) + f64(1.0)))));scene_y_1181++){let scene_x_1183:f64=Math.floor((f64((f64(Math.min(scene_A_1159!.v_x,scene_Bp_1161!.v_x)) - f64(scene_w_1177))) - f64(1.0)));for(;(scene_x_1183 <= f64(Math.ceil((f64((f64(Math.max(scene_A_1159!.v_x,scene_Bp_1161!.v_x)) + f64(scene_w_1177))) + f64(1.0)))));scene_x_1183++){if((scene_y_1181 > f64(0.0)))continue;
let scene_px_1185:f64=(f64((f64(scene_x_1183) + f64(0.5))) - f64(scene_A_1159!.v_x));let scene_py_1187:f64=(f64((f64(scene_y_1181) + f64(0.5))) - f64(scene_A_1159!.v_y));let scene_u_1189:f64=(f64(((f64((f64(scene_px_1185) * f64(scene_dx_1165))) + f64((f64(scene_py_1187) * f64(scene_dy_1167)))))) / f64(((f64(scene_L_1169) * f64(scene_L_1169)))));
if(($logical6799=(scene_u_1189 < f64(-(0.2))),$logical6799?true:(scene_u_1189 > f64(1.2))))continue;
let scene_d_1191:f64=(f64((f64(scene_px_1185) * f64(scene_nx_1171))) + f64((f64(scene_py_1187) * f64(scene_ny_1173))));
if((Math.abs(scene_d_1191) > f64(scene_w_1177)))continue;
let scene_side_1193:f64=(f64(Math.sign(scene_d_1191)) * f64(scene_up_1175));let scene_q_1195:f64=(f64(Math.abs(scene_d_1191)) / f64(scene_w_1177));
let scene_i2_1197:f64=((scene_q_1195 > f64(0.72))?(((scene_side_1193 > f64(0.0))?7.0:1.0)):((scene_side_1193 > f64(0.0))?(((scene_q_1195 > f64(0.3))?6.0:5.0)):((scene_q_1195 > f64(0.35))?2.0:3.0)));
if(($logical6800=(scene_q_1195 < f64(0.25)),$logical6800?(rand(round((f64(scene_A_1159!.v_s) * f64(40.0))),3.0) < f64(0.4)):false))(scene_i2_1197 = 4.0);
scene_p_1148.dot(scene_x_1183,scene_y_1181,$get6801(scene_C_1151,Math.max(1.0,(f64(scene_i2_1197) - f64(scene_dim_1179)))),scene_a_1153);}}}
if(($logical6802=((f64(scene_i_1157) % f64(7.0)) == 3.0),$logical6802?(scene_w_1177 > f64(1.2)):false))scene_p_1148.dot((f64(scene_A_1159!.v_x) - f64((f64((f64(scene_nx_1171) * f64(scene_up_1175))) * f64(((f64(scene_w_1177) + f64(1.0))))))),(f64(scene_A_1159!.v_y) - f64((f64((f64(scene_ny_1173) * f64(scene_up_1175))) * f64(((f64(scene_w_1177) + f64(1.0))))))),$get6803(scene_C_1151,(f64(2.0) - f64(scene_dim_1179))),scene_a_1153);}}}
function scene_create_1114(scene_o_1202:Record1349=changetype<Record1349>(0)):Record4980{scene_C_1204=fit(scene_o_1202.v_palette,8.0);scene_G_1206=fit(scene_o_1202.v_glow,4.0);scene_R_1208=new Rng(scene_o_1202.v_seed);let scene_floor_1210:((a0:f64)=>f64)=scene_fn1213;
scene_ps_1215=new Particles(scene_R_1208,scene_floor_1210,[$get6809(scene_G_1206,3.0),$get6810(scene_G_1206,2.0),$get6811(scene_G_1206,1.0),$get6812(scene_G_1206,0.0)],0);
scene_lights_1217=new Lights();scene_chips_1219=[];
scene_roots_1221=$from6815(5.0,scene_fn1226);
scene_cracks_1230=[shared_floorCrack_840(scene_R_1208,-(1.0),scene_R_1208.range(18.0,26.0)),shared_floorCrack_840(scene_R_1208,1.0,scene_R_1208.range(18.0,26.0))];
scene_t_1232=0.0;scene_cinched_1234=false;scene_broken_1236=false;
scene_grow_1238=scene_fn1242;
scene_squeeze_1245=scene_fn1248;
return $object6816(scene_fn1252,scene_fn1288,scene_fn1318);
return changetype<Record4980>(0);}
function scene_fn1213($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1226(scene___1227:f64=NaN,scene_i_1228:f64=NaN):Record1239{return ($object6817((f64((f64(((f64(scene_i_1228) / f64(5.0)))) * f64(TAU))) + f64(scene_R_1208.range(-(0.3),0.3))),(truth((f64(scene_i_1228) % f64(2.0)))?1.0:-(1.0)),scene_R_1208.range(1.1,1.6),scene_R_1208.range(14.0,19.0),scene_R_1208.range(8.0,10.0),scene_R_1208.range(13.0,21.0),(f64((f64(0.16) + f64((f64(scene_i_1228) * f64(0.07))))) + f64(scene_R_1208.range(0.0,0.04))),[scene_R_1208.range(0.35,0.55),scene_R_1208.range(0.6,0.85)]));
return changetype<Record1239>(0);}
function scene_fn1242(scene_r_1243:Record1239=changetype<Record1239>(0)):f64{return ease_outCubic(clamp((f64(((f64(scene_t_1232) - f64(scene_r_1243.v_at)))) / f64(0.32))));
return NaN;}
function scene_fn1248():f64{return (f64(smooth((f64(scene_CINCH_1118) - f64(0.03)),(f64(scene_CINCH_1118) + f64(0.05)),scene_t_1232)) * f64(((f64(1.0) - f64((f64(0.4) * f64(smooth((f64(scene_CINCH_1118) + f64(0.05)),(f64(scene_CINCH_1118) + f64(0.25)),scene_t_1232))))))));
return NaN;}
function scene_fn1252(scene_dt_1253:f64=NaN):void{(scene_t_1232 += scene_dt_1253);
let scene_f_1255:f64=Math.min(1.0,(f64(scene_dt_1253) * f64(120.0)));
if(($logical6818=(scene_t_1232 < f64(0.4)),$logical6818?scene_R_1208.chance((f64(0.3) * f64(scene_f_1255))):false)){let scene_sd_1257:f64=scene_R_1208.sign();
scene_ps_1215.spawn(11.0,(f64(scene_sd_1257) * f64(scene_R_1208.range(4.0,22.0))),-(1.0),scene_R_1208.range(-(20.0),20.0),-(scene_R_1208.range(30.0,90.0)),scene_R_1208.range(0.5,0.9),[$get6821(scene_C_1204,5.0),$get6822(scene_C_1204,4.0)][i32(Math.floor(scene_R_1208.next()*[$get6823(scene_C_1204,5.0),$get6824(scene_C_1204,4.0)].length))],1.0);}
{const $items6825=scene_roots_1221;for(let $i6826:i32=0;$i6826<$items6825.length;$i6826++){let scene_r_1259:Record1239=$items6825[$i6826];if(($logical6827=!(scene_r_1259.v_burst),$logical6827?(scene_t_1232 >= f64(scene_r_1259.v_at)):false)){(scene_r_1259.v_burst = true);
let scene_x_1261:f64=(f64(cos(scene_r_1259.v_th0)) * f64(scene_r_1259.v_r0));
{let scene_i_1263:f64=0.0;for(;(scene_i_1263 < f64(4.0));scene_i_1263++)scene_chips_1219.push($object6828(scene_x_1261,-(1.0),scene_R_1208.range(-(60.0),60.0),-(scene_R_1208.range(60.0,160.0)),scene_R_1208.range(0.0,TAU),scene_R_1208.range(-(15.0),15.0),scene_R_1208.range(1.2,2.0),shared_stoneShape_836(scene_R_1208),scene_R_1208.range(0.6,0.9)));}
{let scene_i_1265:f64=0.0;for(;(scene_i_1265 < f64(3.0));scene_i_1265++)scene_ps_1215.spawn(5.0,scene_x_1261,-(1.0),scene_R_1208.range(-(25.0),25.0),-(scene_R_1208.range(4.0,18.0)),scene_R_1208.range(0.4,0.8),$get6830(scene_C_1204,5.0),scene_R_1208.range(2.0,3.5));}
scene_lights_1217.add(scene_x_1261,-(4.0),20.0,$get6831(scene_G_1206,2.0),0.35,0.3);}}}
if(($logical6832=!(scene_cinched_1234),$logical6832?(scene_t_1232 >= f64(scene_CINCH_1118)):false)){(scene_cinched_1234 = true);
scene_lights_1217.add(0.0,-(10.0),40.0,$get6833(scene_G_1206,3.0),0.5,0.3);
scene_lights_1217.add(0.0,-(10.0),16.0,WHITE,0.4,0.06);
{let scene_i_1267:f64=0.0;for(;(scene_i_1267 < f64(8.0));scene_i_1267++)scene_ps_1215.spawn(5.0,scene_R_1208.range(-(12.0),12.0),-(scene_R_1208.range(0.0,4.0)),(f64(scene_R_1208.sign()) * f64(scene_R_1208.range(20.0,60.0))),-(scene_R_1208.range(4.0,14.0)),scene_R_1208.range(0.5,0.9),$get6834(scene_C_1204,5.0),scene_R_1208.range(2.0,3.5));}
{let scene_i_1269:f64=0.0;for(;(scene_i_1269 < f64(6.0));scene_i_1269++)scene_ps_1215.spawn(6.0,scene_R_1208.range(-(9.0),9.0),-(scene_R_1208.range(4.0,20.0)),0.0,-(4.0),scene_R_1208.range(0.25,0.5),$get6835(scene_G_1206,3.0),scene_R_1208.range(0.8,1.8),scene_R_1208.range(0.0,0.1));}}
if(($logical6837=($logical6836=(scene_t_1232 > f64(scene_CINCH_1118)),$logical6836?(scene_t_1232 < f64(scene_BREAK_1120)):false),$logical6837?scene_R_1208.chance((f64(0.06) * f64(scene_f_1255))):false))scene_ps_1215.spawn(1.0,scene_R_1208.range(-(9.0),9.0),-(scene_R_1208.range(3.0,18.0)),scene_R_1208.range(-(6.0),6.0),-(scene_R_1208.range(14.0,30.0)),scene_R_1208.range(0.5,0.9),$get6838(scene_G_1206,3.0),0.6);
if(($logical6839=!(scene_broken_1236),$logical6839?(scene_t_1232 >= f64(scene_BREAK_1120)):false)){(scene_broken_1236 = true);
scene_lights_1217.add(0.0,-(10.0),36.0,$get6840(scene_G_1206,2.0),0.4,0.25);
{const $items6841=scene_roots_1221;for(let $i6842:i32=0;$i6842<$items6841.length;$i6842++){let scene_r_1271:Record1239=$items6841[$i6842];{let scene_pts_1273:Array<Record4425|null>=scene_path_1110(scene_r_1271,1.0);
{let scene_i_1275:f64=2.0;for(;(scene_i_1275 < f64(scene_NP_1122));(scene_i_1275 += 4.0)){let scene_q_1277:Record4425|null=$get6843(scene_pts_1273,scene_i_1275);let scene_w_1279:f64=(f64(1.4) + f64((f64(3.6) * f64(pow((f64(1.0) - f64(scene_q_1277!.v_s)),0.8)))));
scene_chips_1219.push($object6844(scene_q_1277!.v_x,Math.min(scene_q_1277!.v_y,-(1.0)),(f64((f64((($logical6845=Math.sign(scene_q_1277!.v_x),truth($logical6845)?$logical6845:1.0))) * f64(scene_R_1208.range(25.0,85.0)))) + f64((f64(scene_q_1277!.v_x) * f64(3.0)))),-(scene_R_1208.range(50.0,150.0)),scene_R_1208.range(0.0,TAU),scene_R_1208.range(-(10.0),10.0),clamp((f64(scene_w_1279) * f64(0.75)),1.5,3.0),shared_stoneShape_836(scene_R_1208),Math.min(scene_R_1208.range(0.7,0.95),(f64((f64(2.7) - f64(0.05))) - f64(scene_t_1232)))));
if(((f64(scene_i_1275) % f64(10.0)) == 2.0))scene_ps_1215.spawn(11.0,scene_q_1277!.v_x,Math.min(scene_q_1277!.v_y,-(1.0)),scene_R_1208.range(-(40.0),40.0),-(scene_R_1208.range(20.0,80.0)),Math.min(scene_R_1208.range(0.6,0.9),(f64((f64(2.7) - f64(0.05))) - f64(scene_t_1232))),[$get6850(scene_C_1204,4.0),$get6851(scene_C_1204,3.0),$get6852(scene_C_1204,2.0)][i32(Math.floor(scene_R_1208.next()*[$get6853(scene_C_1204,4.0),$get6854(scene_C_1204,3.0),$get6855(scene_C_1204,2.0)].length))],(scene_R_1208.chance(0.3)?2.0:1.0));}}}}}
{let scene_i_1281:f64=0.0;for(;(scene_i_1281 < f64(10.0));scene_i_1281++)scene_ps_1215.spawn(8.0,scene_R_1208.range(-(12.0),12.0),-(scene_R_1208.range(2.0,16.0)),scene_R_1208.range(-(25.0),25.0),-(scene_R_1208.range(5.0,20.0)),Math.min(scene_R_1208.range(0.6,0.9),(f64((f64(2.7) - f64(0.05))) - f64(scene_t_1232))),$get6856(scene_C_1204,5.0),scene_R_1208.range(3.0,5.0),0.0,0.0);}}
{let scene_i_1283:f64=(f64(scene_chips_1219.length) - f64(1.0));for(;(scene_i_1283 >= f64(0.0));scene_i_1283--){let scene_c_1285:Record5096|null=$get6857(scene_chips_1219,scene_i_1283);
if((((scene_c_1285!.v_life -= scene_dt_1253)) <= f64(0.0)))scene_chips_1219.splice(i32(scene_i_1283),i32(1.0));
(scene_c_1285!.v_vy += (f64(950.0) * f64(scene_dt_1253)));
(scene_c_1285!.v_x += (f64(scene_c_1285!.v_vx) * f64(scene_dt_1253)));
(scene_c_1285!.v_y += (f64(scene_c_1285!.v_vy) * f64(scene_dt_1253)));
(scene_c_1285!.v_a += (f64(scene_c_1285!.v_va) * f64(scene_dt_1253)));
if(($logical6858=(scene_c_1285!.v_y > f64(0.0)),$logical6858?(scene_c_1285!.v_vy > f64(0.0)):false))((scene_c_1285!.v_vy > f64(110.0))?(((((scene_c_1285!.v_y = 0.0)) , ((scene_c_1285!.v_vy *= -(0.3)))) , ((scene_c_1285!.v_vx *= 0.5)))):((((scene_c_1285!.v_y = 0.0)) , ((scene_c_1285!.v_vy = (scene_c_1285!.v_vx = (scene_c_1285!.v_va = 0.0)))))));}}
scene_ps_1215.update(scene_dt_1253);
scene_lights_1217.update(scene_dt_1253);}
function scene_fn1288(scene_p_1289:Writer=changetype<Writer>(0)):void{let scene_open_1291:f64=ease_outCubic(clamp((f64(scene_t_1232) / f64(0.25))));let scene_hot_1293:f64=(f64(smooth(0.0,0.3,scene_t_1232)) * f64(((f64(1.0) - f64(smooth(0.5,1.4,scene_t_1232))))));let scene_fade_1295:f64=(f64(1.0) - f64(smooth((f64(2.7) - f64(0.6)),(f64(2.7) - f64(0.15)),scene_t_1232)));
{const $items6859=scene_cracks_1230;for(let $i6860:i32=0;$i6860<$items6859.length;$i6860++){let scene_c_1297:Array<Array<f64>|null>=$items6859[$i6860];{let scene_m_1299:f64=Math.max(2.0,Math.ceil((f64(scene_c_1297.length) * f64(scene_open_1291))));
{let scene_k_1301:f64=1.0;for(;(scene_k_1301 < f64(scene_m_1299));scene_k_1301++){const $bind6862:Array<f64>|null=$get6861(scene_c_1297,(f64(scene_k_1301) - f64(1.0)));let scene_x0_1304:f64=$bind6862![0];let scene_y0_1306:f64=$bind6862![1];const $bind6864:Array<f64>|null=$get6863(scene_c_1297,scene_k_1301);let scene_x1_1309:f64=$bind6864![0];let scene_y1_1311:f64=$bind6864![1];
scene_p_1289.line(scene_x0_1304,(f64(scene_y0_1306) + f64(1.0)),scene_x1_1309,(f64(scene_y1_1311) + f64(1.0)),$get6865(scene_C_1204,0.0),scene_fade_1295);
scene_p_1289.line(scene_x0_1304,scene_y0_1306,scene_x1_1309,scene_y1_1311,((scene_hot_1293 > f64(0.5))?$get6866(scene_G_1206,3.0):((scene_hot_1293 > f64(0.2))?$get6867(scene_G_1206,2.0):$get6868(scene_C_1204,1.0))),scene_fade_1295);
if(((f64(scene_k_1301) % f64(2.0)) == 0.0))scene_p_1289.glow(scene_x1_1309,scene_y1_1311,6.0,$get6869(scene_G_1206,2.0),(f64(0.3) * f64(scene_hot_1293)));}}}}}
let scene_hold_1313:f64=(f64((f64(smooth(0.3,scene_CINCH_1118,scene_t_1232)) * f64(((f64(1.0) - f64(smooth(scene_BREAK_1120,(f64(scene_BREAK_1120) + f64(0.3)),scene_t_1232))))))) * f64(((f64(0.8) + f64((f64(0.2) * f64(sin((f64(scene_t_1232) * f64(8.0))))))))));
if((scene_hold_1313 > f64(0.0)))(scene_p_1289.glow(0.0,-(12.0),30.0,$get6870(scene_G_1206,2.0),(f64(0.3) * f64(scene_hold_1313))) , scene_p_1289.glow(0.0,-(1.0),22.0,$get6871(scene_G_1206,3.0),(f64(0.16) * f64(scene_hold_1313))));
if((scene_t_1232 < f64(scene_BREAK_1120))){const $items6872=scene_roots_1221;for(let $i6873:i32=0;$i6873<$items6872.length;$i6873++){let scene_r_1315:Record1239=$items6872[$i6873];if((scene_t_1232 > f64(scene_r_1315.v_at)))scene_root_1112(scene_p_1289,scene_path_1110(scene_r_1315,scene_squeeze_1245()),scene_grow_1238(scene_r_1315),scene_C_1204,true,1.0);}}
scene_ps_1215.draw(1);}
function scene_fn1318(scene_p_1319:Writer=changetype<Writer>(0)):void{if((scene_t_1232 < f64(scene_BREAK_1120))){{const $items6874=scene_roots_1221;for(let $i6875:i32=0;$i6875<$items6874.length;$i6875++){let scene_r_1321:Record1239=$items6874[$i6875];{if((scene_t_1232 <= f64(scene_r_1321.v_at)))continue;
let scene_pts_1323:Array<Record4425|null>=scene_path_1110(scene_r_1321,scene_squeeze_1245());let scene_g_1325:f64=scene_grow_1238(scene_r_1321);
scene_root_1112(scene_p_1319,scene_pts_1323,scene_g_1325,scene_C_1204,false,1.0);
{const $items6876=scene_r_1321.v_buds;for(let $i6877:i32=0;$i6877<$items6876.length;$i6877++){let scene_b_1327:f64=$items6876[$i6877];{let scene_q_1329:Record4425|null=$get6878(scene_pts_1323,Math.floor((f64(scene_b_1327) * f64(scene_NP_1122))));let scene_lk_1331:f64=clamp((f64(((f64((f64((f64(scene_t_1232) - f64(scene_CINCH_1118))) - f64(0.1))) - f64((f64(scene_b_1327) * f64(0.2)))))) / f64(0.25)));
if(($logical6880=($logical6879=(scene_b_1327 > f64(scene_g_1325)),$logical6879?true:(scene_lk_1331 <= f64(0.0))),$logical6880?true:(scene_q_1329!.v_z < f64(0.0))))continue;
shared_drawLeaf_842(scene_p_1319,(f64(scene_q_1329!.v_x) + f64(2.0)),(f64(scene_q_1329!.v_y) - f64(2.0)),(f64(5.0) * f64(scene_lk_1331)),1.6,(f64(-(0.6)) + f64((f64(sin((f64((f64(scene_t_1232) * f64(5.0))) + f64((f64(scene_b_1327) * f64(9.0)))))) * f64(0.2)))),0.3,[$get6881(scene_G_1206,0.0),$get6882(scene_G_1206,1.0),$get6883(scene_G_1206,2.0),$get6884(scene_G_1206,3.0)]);}}}}}}
let scene_e_1333:f64=(f64(scene_t_1232) - f64(scene_CINCH_1118));
if(($logical6885=(scene_e_1333 > f64(0.0)),$logical6885?(scene_e_1333 < f64(0.12)):false)){const $items6886=[[-(8.0),-(6.0)],[8.0,-(10.0)],[-(7.0),-(15.0)]];for(let $i6887:i32=0;$i6887<$items6886.length;$i6887++){const $bind6888:Array<f64>=$items6886[$i6887];let scene_x_1336:f64=$bind6888[0];let scene_y_1338:f64=$bind6888[1];sparkle(scene_p_1319,scene_x_1336,scene_y_1338,(f64(5.0) * f64(((f64(1.0) - f64((f64(scene_e_1333) / f64(0.12))))))),$get6889(scene_C_1204,7.0),$get6890(scene_G_1206,3.0),0.4);}}
let scene_w_1340:f64=(f64(scene_BREAK_1120) - f64(scene_t_1232));
if(($logical6891=(scene_w_1340 > f64(0.0)),$logical6891?(scene_w_1340 < f64(0.05)):false)){const $items6892=scene_roots_1221;for(let $i6893:i32=0;$i6893<$items6892.length;$i6893++){let scene_r_1342:Record1239=$items6892[$i6893];{const $items6894=scene_path_1110(scene_r_1342,1.0);for(let $i6895:i32=0;$i6895<$items6894.length;$i6895++){let scene_q_1344:Record4425|null=$items6894[$i6895];if((scene_q_1344!.v_z >= f64(0.0)))scene_p_1319.px(scene_q_1344!.v_x,scene_q_1344!.v_y,WHITE);}}}}}
let scene_BARK_1346:Array<f64>=[$get6896(scene_C_1204,0.0),$get6897(scene_C_1204,1.0),$get6898(scene_C_1204,2.0),$get6899(scene_C_1204,2.0),$get6900(scene_C_1204,3.0),$get6901(scene_C_1204,4.0),$get6902(scene_C_1204,5.0)];
{const $items6903=scene_chips_1219;for(let $i6904:i32=0;$i6904<$items6903.length;$i6904++){let scene_c_1348:Record5096|null=$items6903[$i6904];shared_drawRock_838(scene_p_1319,scene_c_1348!.v_x,scene_c_1348!.v_y,scene_c_1348!.v_s,scene_c_1348!.v_a,scene_c_1348!.v_pts,scene_BARK_1346,Math.min(1.0,(f64(scene_c_1348!.v_life) / f64(0.25))));}}
scene_ps_1215.draw(0);
scene_lights_1217.draw();}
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
let support_PF_615:Record1917=$object6905(1.0,2.0,4.0);
let support_B_617:Record1929=$object6906(0.0,1.0,2.0);
let shared_LX_863:f64=-(0.6);let shared_LY_865:f64=-(0.8);
let shared_inPoly_867:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn873;
let shared_MASK_894:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_896:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_898:f64=400.0;let shared_RL_900:Float32Array=new Float32Array(i32(shared_ROWS_898));let shared_RR_902:Float32Array=new Float32Array(i32(shared_ROWS_898));let shared_RU_904:Float32Array=new Float32Array(i32(shared_ROWS_898));
let scene_SY_1116:f64=0.34;let scene_CINCH_1118:f64=0.62;let scene_BREAK_1120:f64=1.75;let scene_NP_1122:f64=48.0;
function $array6692(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6693():Record473{const r=new Record473();return r;}
function $get6695(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6696(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6698(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6702(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6703(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6704():Record514{const r=new Record514();return r;}
function $get6706(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6708(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6710(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6713(a0:f64):Record1840{const r=new Record1840();r.v_length=a0;return r;}
function $from6715(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6717(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6721(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6725(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6726():Record2760{const r=new Record2760();return r;}
function $array6727(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6740(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6742(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6747(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6748(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6749(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store6750(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get6751(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store6754(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get6758(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6759(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6760(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6764(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6766(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6773(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6779(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6791(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6792(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6794(a0:f64,a1:f64,a2:f64,a3:f64):Record4425|null{const r=new Record4425();r.v_x=a0;r.v_y=a1;r.v_z=a2;r.v_s=a3;return r;}
function $get6796(a:Array<Record4425|null>,i:f64):Record4425|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4425>(0);}
function $get6797(a:Array<Record4425|null>,i:f64):Record4425|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4425>(0);}
function $get6801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6808(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6804(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4784{const r=new Record4784();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get6809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6813(a0:f64):Record4821{const r=new Record4821();r.v_length=a0;return r;}
function $from6815(n:f64,cb:((a0:f64,a1:f64)=>Record1239)):Array<Record1239>{const out=new Array<Record1239>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object6816(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4980{const r=new Record4980();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object6817(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<f64>):Record1239{const r=new Record1239();r.v_th0=a0;r.v_dir=a1;r.v_turns=a2;r.v_r0=a3;r.v_leg=a4;r.v_h=a5;r.v_at=a6;r.v_buds=a7;return r;}
function $get6819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6828(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<Array<f64>>,a8:f64):Record5096|null{const r=new Record5096();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_va=a5;r.v_s=a6;r.v_pts=a7;r.v_life=a8;return r;}
function $get6830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6843(a:Array<Record4425|null>,i:f64):Record4425|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4425>(0);}
function $object6844(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<Array<f64>>,a8:f64):Record5096|null{const r=new Record5096();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_va=a5;r.v_s=a6;r.v_pts=a7;r.v_life=a8;return r;}
function $get6847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6850(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6851(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6852(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6857(a:Array<Record5096|null>,i:f64):Record5096|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record5096>(0);}
function $get6861(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6863(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6865(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6866(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6867(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6868(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6869(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6870(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6871(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6878(a:Array<Record4425|null>,i:f64):Record4425|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4425>(0);}
function $get6881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6882(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6883(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6898(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6899(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6905(a0:f64,a1:f64,a2:f64):Record1917{const r=new Record1917();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6906(a0:f64,a1:f64,a2:f64):Record1929{const r=new Record1929();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6908(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1974|null,a12:f64,a13:f64):Record1974|null{const r=new Record1974();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6910(a:Array<Record1974|null>,i:f64):Record1974|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1974>(0);}
function $array6917(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6922(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6923(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6924():Record1939{const r=new Record1939();return r;}
let savedFx:Record4980=changetype<Record4980>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1349();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_glow=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1114(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
