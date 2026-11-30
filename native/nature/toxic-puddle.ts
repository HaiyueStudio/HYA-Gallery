// Native port of nature/toxic-puddle; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1594{v_length:f64=NaN;}
class Record2514{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1102{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sheen:Array<f64>=changetype<Array<f64>>(0);v_width:f64=NaN;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1728|null>=changetype<Array<Record1728|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1693=$object4778()){(this.v_list = []);
(this.v_ground = ($nullish4779=support_opts_625.v_ground,($nullish4779==null?(support_fn628):$nullish4779)));}
add(support_b_635:Record1728|null=changetype<Record1728>(0)):void{let support_life_637:f64=($nullish4761=support_b_635!.v_life,(isNaN($nullish4761)?1.0:$nullish4761));
this.v_list.push($object4762(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1728|null=$get4764(this.v_list,support_i_649);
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
if(($logical4766=($logical4765=(support_b_651!.v_g <= f64(0.0)),$logical4765?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4766?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4767=(support_b_651!.v_bounce > f64(0.0)),$logical4767?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4768=this.v_list;for(let $i4769:i32=0;$i4769<$items4768.length;$i4769++){let support_b_663:Record1728|null=$items4768[$i4769];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4771(((($nullish4772=support_b_663!.v_ramp,($nullish4772==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4772))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4773(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4774(support_R_673,(f64(support_n_675) - f64(1.0))):$get4775(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4776(support_R_673,(f64(support_n_675) - f64(3.0))):$get4777(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1671{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1683{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1728{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1693{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4655:bool=false;
let $logical4664:f64=NaN;
let $logical4665:f64=NaN;
let $logical4684:bool=false;
let $nullish4692:f64=NaN;
let $nullish4693:f64=NaN;
let $logical4694:bool=false;
let $logical4695:bool=false;
let $logical4696:bool=false;
let $logical4697:bool=false;
let $logical4699:bool=false;
let $logical4701:bool=false;
let $logical4702:bool=false;
let $logical4703:bool=false;
let $logical4704:bool=false;
let $logical4705:bool=false;
let $logical4706:bool=false;
let $logical4709:bool=false;
let $logical4724:bool=false;
let $logical4732:bool=false;
let $logical4748:bool=false;
let $nullish4761:f64=NaN;
let $logical4765:bool=false;
let $logical4766:bool=false;
let $logical4767:bool=false;
let $nullish4770:Array<f64>=changetype<Array<f64>>(0);
let $nullish4772:Array<f64>=changetype<Array<f64>>(0);
let $nullish4779:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_W_1085:f64=NaN;
let scene_C_1081:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1078:f64=NaN;
let scene_p_1077:Writer=changetype<Writer>(0);
let scene_seed_921:f64=NaN;
let scene_t_920:f64=NaN;
let scene_W_919:f64=NaN;
let scene_Sh_918:Array<f64>=changetype<Array<f64>>(0);
let scene_C_917:Array<f64>=changetype<Array<f64>>(0);
let scene_p_916:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4655=(numbers_t_415 <= f64(numbers_t0_416)),$logical4655?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4656((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4657()):Array<Array<f64>|null>{const $bind4658:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4658.v_jag)?0.22:$bind4658.v_jag);let shape_depth_485:f64=(isNaN($bind4658.v_depth)?5.0:$bind4658.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4659(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4661:Array<f64>|null=$get4660(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4661![0];let shape_ay_498:f64=$bind4661![1];const $bind4663:Array<f64>|null=$get4662(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4663![0];let shape_by_503:f64=$bind4663![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4667(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4664=shape_L_509,truth($logical4664)?$logical4664:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4665=shape_L_509,truth($logical4665)?$logical4665:1.0)))))) * f64(shape_off_511))))],$get4666(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4668()):Array<Array<Array<f64>|null>>{const $bind4669:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4669.v_count)?3.0:$bind4669.v_count);let shape_len_523:f64=(isNaN($bind4669.v_len)?20.0:$bind4669.v_len);let shape_jag_525:f64=(isNaN($bind4669.v_jag)?0.3:$bind4669.v_jag);let shape_spread_527:f64=(isNaN($bind4669.v_spread)?0.9:$bind4669.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4671:Array<f64>|null=$get4670(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4671![0];let shape_y_538:f64=$bind4671![1];const $bind4673:Array<f64>|null=$get4672(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4673![0];let shape_py_543:f64=$bind4673![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4674(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4679(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4681((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4682(support_R_707,(f64(support_n_709) - f64(2.0))):$get4683(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4684=(support_r_739 <= f64(0.0)),$logical4684?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4685((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4686(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4687(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4688(support_R_750,(f64(support_n_752) - f64(3.0))):$get4689(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2514=$object4690()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4691((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4692=support_opts_786.v_a,(isNaN($nullish4692)?1.0:$nullish4692));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4693=support_opts_786.v_glint,(isNaN($nullish4693)?-(1.0):$nullish4693));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4697=($logical4695=($logical4694=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4694?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4695?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4697?true:(($logical4696=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4696?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4698(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4699=(support_glint_805 >= f64(0.0)),$logical4699?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4700(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4702=($logical4701=(support_u_816 >= f64(0.0)),$logical4701?(support_u_816 <= f64(1.0)):false),$logical4702?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_surf_836(scene_x_855:f64=NaN,scene_W_856:f64=NaN,scene_t_857:f64=NaN):f64{let scene_d_859:f64=Math.min(1.0,(f64(Math.abs(scene_x_855)) / f64(scene_W_856)));let scene_ph_861:f64=(f64(((f64(TAU) * f64(scene_t_857)))) / f64(scene_D_848));
let scene_lens_863:f64=(f64((f64(Math.sqrt((f64(1.0) - f64((f64(scene_d_859) * f64(scene_d_859)))))) * f64(6.6))) + f64((((scene_d_859 > f64(0.8))?(f64(1.6) * f64(smooth(0.8,0.9,scene_d_859))):0.0))));let scene_swell_865:f64=(f64((f64(pow(Math.max(0.0,sin((f64((f64(scene_x_855) * f64(0.09))) - f64(scene_ph_861)))),6.0)) * f64(1.2))) + f64((f64(pow(Math.max(0.0,sin((f64((f64((f64(scene_x_855) * f64(0.06))) + f64((f64(scene_ph_861) * f64(2.0))))) + f64(1.0)))),8.0)) * f64(0.9))));
return -(round((f64(scene_lens_863) + f64((f64(scene_swell_865) * f64(((f64(1.0) - f64(scene_d_859)))))))));
return NaN;}
function scene_pool_838(scene_p_874:Writer=changetype<Writer>(0),scene_C_875:Array<f64>=changetype<Array<f64>>(0),scene_Sh_876:Array<f64>=changetype<Array<f64>>(0),scene_W_877:f64=NaN,scene_t_878:f64=NaN,scene_seed_879:f64=NaN):void{let scene_ph_881:f64=(f64(scene_t_878) / f64(scene_D_848));
{let scene_x_883:f64=Math.floor((f64(-(scene_W_877)) - f64(1.0)));for(;(scene_x_883 <= f64(Math.ceil((f64(scene_W_877) + f64(1.0)))));scene_x_883++){let scene_d_885:f64=(f64(Math.abs((f64(scene_x_883) + f64(0.5)))) / f64(scene_W_877));
if((scene_d_885 > f64(1.03)))continue;
let scene_top_887:f64=scene_surf_836((f64(scene_x_883) + f64(0.5)),scene_W_877,scene_t_878);let scene_oil_889:f64=(f64((f64(0.6) * f64(tileNoise((f64(scene_x_883) * f64(0.08)),(f64(scene_ph_881) * f64(4.0)),0.0,4.0,scene_seed_879)))) + f64((f64(0.6) * f64(tileNoise((f64((f64(scene_x_883) * f64(0.11))) - f64((f64(scene_ph_881) * f64(4.0)))),1.0,4.0,0.0,(f64(scene_seed_879) + f64(1.0)))))));let scene_hue_891:f64=tileNoise((f64(scene_x_883) * f64(0.05)),(f64((f64(scene_ph_881) * f64(2.0))) + f64(7.0)),0.0,2.0,(f64(scene_seed_879) + f64(3.0)));
{let scene_y_893:f64=scene_top_887;for(;(scene_y_893 <= f64(2.0));scene_y_893++){if(($logical4705=(($logical4703=(scene_y_893 == 2.0),$logical4703?(scene_d_885 > f64(0.75)):false)),$logical4705?true:(($logical4704=(scene_y_893 == 1.0),$logical4704?(scene_d_885 > f64(0.9)):false))))continue;
let scene_c_895:f64=NaN;
if(($logical4706=(scene_d_885 > f64(0.93)),$logical4706?(scene_y_893 <= f64(0.0)):false))(scene_c_895 = ((scene_y_893 == scene_top_887)?$get4707(scene_C_875,7.0):$get4708(scene_C_875,6.0)));else if((scene_y_893 == scene_top_887)){let scene_glint_897:bool=($logical4709=(Math.abs((f64((f64(((f64((f64(((f64((f64(scene_x_883) * f64(0.07))) - f64((f64(scene_ph_881) * f64(3.0)))))) % f64(1.0))) + f64(1.0)))) % f64(1.0))) - f64(0.5))) < f64(0.012)),$logical4709?true:(rand(scene_x_883,Math.floor((f64(scene_t_878) * f64(10.0)))) < f64(0.015)));
(scene_c_895 = (scene_glint_897?WHITE:((scene_oil_889 > f64(0.55))?(((scene_hue_891 > f64(0.0))?$get4710(scene_Sh_876,3.0):$get4711(scene_Sh_876,2.0))):((scene_oil_889 > f64(0.15))?(((scene_hue_891 > f64(0.0))?$get4712(scene_Sh_876,1.0):$get4713(scene_C_875,5.0))):$get4714(scene_C_875,5.0)))));
if(scene_glint_897)scene_p_874.light(scene_x_883,scene_y_893,$get4715(scene_C_875,7.0),0.5);}else if((scene_y_893 == (f64(scene_top_887) + f64(1.0))))(scene_c_895 = ((scene_oil_889 > f64(0.4))?$get4716(scene_Sh_876,0.0):$get4717(scene_C_875,3.0)));else if((scene_y_893 >= f64(1.0)))(scene_c_895 = $get4718(scene_C_875,0.0));else {let scene_pulse_899:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(((f64(TAU) * f64(scene_t_878)))) / f64(scene_D_848))) + f64((f64(scene_x_883) * f64(0.03)))))))));let scene_v_901:f64=Math.abs((f64(tileNoise((f64(scene_x_883) * f64(0.09)),(f64((f64(scene_y_893) * f64(0.75))) + f64((f64(scene_ph_881) * f64(4.0)))),0.0,4.0,(f64(scene_seed_879) + f64(7.0)))) + f64((f64(0.2) * f64(sin((f64((f64(((f64((f64(TAU) * f64(scene_t_878))) * f64(2.0)))) / f64(scene_D_848))) + f64((f64(scene_x_883) * f64(0.15))))))))));let scene_w_903:f64=(f64(0.6) + f64((f64(0.6) * f64(scene_pulse_899))));
(scene_c_895 = ((scene_v_901 < f64((f64(0.035) * f64(scene_w_903))))?$get4719(scene_C_875,7.0):((scene_v_901 < f64((f64(0.08) * f64(scene_w_903))))?$get4720(scene_C_875,6.0):((scene_v_901 < f64((f64(0.14) * f64(scene_w_903))))?$get4721(scene_C_875,4.0):$get4722(scene_C_875,1.0)))));
if((scene_v_901 < f64((f64(0.08) * f64(scene_w_903)))))scene_p_874.light(scene_x_883,scene_y_893,$get4723(scene_C_875,6.0),(f64(0.25) + f64((f64(0.3) * f64(scene_pulse_899)))));}
scene_p_874.px(scene_x_883,scene_y_893,scene_c_895);}}
if(($logical4724=(scene_d_885 > f64(0.9)),$logical4724?(scene_d_885 <= f64(1.03)):false))scene_p_874.px(scene_x_883,(f64(scene_top_887) - f64(1.0)),$get4725(scene_C_875,1.0));}}
{const $items4726=[-(1.0),1.0];for(let $i4727:i32=0;$i4727<$items4726.length;$i4727++){let scene_s_905:f64=$items4726[$i4727];{let scene_k_907:f64=1.0;for(;(scene_k_907 <= f64(6.0));scene_k_907++)scene_p_874.dot((f64(scene_s_905) * f64(((f64(scene_W_877) + f64(scene_k_907))))),0.0,((scene_k_907 < f64(3.0))?$get4728(scene_C_875,6.0):$get4729(scene_C_875,5.0)),(f64(1.0) - f64((f64(scene_k_907) / f64(7.0)))));}}}}
function scene_bubbles_840($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_p_916=$arg0;scene_C_917=$arg1;scene_Sh_918=$arg2;scene_W_919=$arg3;scene_t_920=$arg4;scene_seed_921=$arg5;$cycle4730(scene_t_920,scene_D_848,8.0,scene_seed_921,scene_fn925,scene_fn932);}
function scene_fn925(scene_g_926:Rng=changetype<Rng>(0)):f64{return scene_g_926.range(2.4,3.2);
return NaN;}
function scene_fn932(scene_age_933:f64=NaN,scene_L_934:f64=NaN,scene_R_935:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_swell_937:f64=scene_R_935.range(1.0,1.6);let scene_x_939:f64=(f64(scene_R_935.range(-(0.7),0.7)) * f64(scene_W_919));let scene_rmax_941:f64=scene_R_935.range(4.5,8.0);let scene_sy_943:f64=(f64(scene_surf_836(scene_x_939,scene_W_919,scene_t_920)) + f64(0.5));
if((scene_age_933 < f64(scene_swell_937))){let scene_k_945:f64=(f64(scene_age_933) / f64(scene_swell_937));let scene_st_947:f64=smooth(0.65,1.0,scene_k_945);let scene_gr_949:f64=ease_outCubic(Math.min(1.0,(f64(scene_k_945) * f64(1.3))));let scene_rx_951:f64=(f64((f64(scene_rmax_941) * f64(scene_gr_949))) * f64(((f64(1.0) - f64((f64(0.18) * f64(scene_st_947)))))));let scene_ry_953:f64=(f64((f64(scene_rmax_941) * f64(scene_gr_949))) * f64(((f64(1.0) + f64((f64(0.5) * f64(scene_st_947)))))));
let scene_X_955:f64=round(scene_x_939);let scene_Y_957:f64=round(scene_sy_943);let scene_inner_959:f64=(f64(0.35) + f64((f64(0.65) * f64(scene_k_945))));
{let scene_j_961:f64=(f64(-(Math.ceil(scene_ry_953))) - f64(1.0));for(;(scene_j_961 <= f64(0.0));scene_j_961++){let scene_i_963:f64=(f64(-(Math.ceil(scene_rx_951))) - f64(1.0));for(;(scene_i_963 <= f64((f64(Math.ceil(scene_rx_951)) + f64(1.0))));scene_i_963++){let scene_dd_965:f64=hypot((f64(scene_i_963) / f64(Math.max(0.6,scene_rx_951))),(f64(scene_j_961) / f64(Math.max(0.6,scene_ry_953))));
if((scene_dd_965 > f64(1.1)))continue;
let scene_c_967:f64=NaN;
if((scene_dd_965 > f64(0.9)))(scene_c_967 = $get4731(scene_C_917,0.0));else if(($logical4732=(scene_dd_965 < f64((f64(0.55) * f64(scene_inner_959)))),$logical4732?(scene_j_961 > f64((f64(-(scene_ry_953)) * f64(0.75)))):false))(scene_c_967 = ((scene_dd_965 < f64((f64(0.3) * f64(scene_inner_959))))?$get4733(scene_C_917,6.0):$get4734(scene_C_917,5.0)));else if((scene_dd_965 < f64((f64(0.8) * f64(scene_inner_959)))))(scene_c_967 = $get4735(scene_C_917,4.0));else (scene_c_967 = ((scene_j_961 < f64((f64(-(scene_ry_953)) * f64(0.5))))?$get4736(scene_C_917,2.0):$get4737(scene_C_917,3.0)));
scene_p_916.px((f64(scene_X_955) + f64(scene_i_963)),(f64(scene_Y_957) + f64(scene_j_961)),scene_c_967);}}}
if((scene_rx_951 > f64(1.8))){let scene_a_969:f64=3.5;for(;(scene_a_969 < f64(4.7));(scene_a_969 += 0.16))scene_p_916.px((f64(scene_X_955) + f64((f64((f64(cos(scene_a_969)) * f64(scene_rx_951))) * f64(0.68)))),(f64(scene_Y_957) + f64((f64((f64(sin(scene_a_969)) * f64(scene_ry_953))) * f64(0.68)))),((scene_a_969 < f64(3.9))?$get4738(scene_Sh_918,3.0):((scene_a_969 < f64(4.3))?$get4739(scene_C_917,7.0):$get4740(scene_Sh_918,1.0))));}
if((scene_rx_951 > f64(1.2)))(scene_p_916.px((f64(scene_X_955) - f64(round((f64(scene_rx_951) * f64(0.35))))),(f64(scene_Y_957) - f64(round((f64(scene_ry_953) * f64(0.62))))),WHITE) , scene_p_916.px((f64((f64(scene_X_955) - f64(round((f64(scene_rx_951) * f64(0.35)))))) + f64(1.0)),(f64(scene_Y_957) - f64(round((f64(scene_ry_953) * f64(0.62))))),$get4741(scene_C_917,7.0)));
scene_p_916.glow(scene_x_939,(f64(scene_sy_943) - f64((f64(scene_ry_953) * f64(0.5)))),(f64(7.0) + f64((f64(scene_rx_951) * f64(1.4)))),$get4742(scene_C_917,6.0),(f64(((f64(0.2) + f64((f64(0.35) * f64(scene_st_947)))))) * f64(scene_gr_949)));
return;}
let scene_e_971:f64=(f64(scene_age_933) - f64(scene_swell_937));
if((scene_e_971 < f64(0.3))){let scene_k_973:f64=(f64(scene_e_971) / f64(0.3));let scene_rr_975:f64=(f64(2.0) + f64((f64(14.0) * f64(ease_outCubic(scene_k_973)))));
{let scene_a_977:f64=0.0;for(;(scene_a_977 < f64(TAU));(scene_a_977 += (f64(0.5) / f64(scene_rr_975)))){let scene_rx2_979:f64=(f64(scene_x_939) + f64((f64(cos(scene_a_977)) * f64(scene_rr_975))));let scene_ry2_981:f64=(f64(scene_sy_943) + f64((f64((f64(sin(scene_a_977)) * f64(scene_rr_975))) * f64(0.22))));
if((Math.abs(scene_rx2_979) < f64((f64(scene_W_919) * f64(0.95)))))scene_p_916.dot(scene_rx2_979,scene_ry2_981,((scene_k_973 < f64(0.4))?WHITE:((scene_k_973 < f64(0.7))?$get4743(scene_C_917,7.0):$get4744(scene_C_917,6.0))),(f64(((f64(1.0) - f64(scene_k_973)))) * f64(1.4)));}}
scene_p_916.glowRing(scene_x_939,scene_sy_943,scene_rr_975,3.0,$get4745(scene_C_917,6.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_k_973))))));
if((scene_e_971 < f64(0.1)))scene_p_916.glow(scene_x_939,(f64(scene_sy_943) - f64(2.0)),18.0,$get4746(scene_C_917,6.0),(f64(0.7) * f64(((f64(1.0) - f64((f64(scene_e_971) / f64(0.1))))))));}
{let scene_j_983:f64=0.0;for(;(scene_j_983 < f64(7.0));scene_j_983++){let scene_vx_985:f64=(f64(((f64(rand(scene_j_983,scene_seed_921,round((f64(scene_x_939) * f64(10.0))))) - f64(0.5)))) * f64(80.0));let scene_vy_987:f64=(f64(-(45.0)) - f64((f64(rand(scene_j_983,(f64(scene_seed_921) + f64(3.0)),round((f64(scene_x_939) * f64(10.0))))) * f64(70.0))));const $bind4747:Array<f64>=fly(scene_x_939,(f64(scene_sy_943) - f64(2.0)),scene_vx_985,scene_vy_987,scene_e_971,420.0);let scene_dx_990:f64=$bind4747[0];let scene_dy_992:f64=$bind4747[1];
if(($logical4748=(scene_dy_992 < f64(scene_sy_943)),$logical4748?(scene_e_971 < f64(0.6)):false)){scene_p_916.px(scene_dx_990,scene_dy_992,$get4749(scene_C_917,1.0));
scene_p_916.px(scene_dx_990,(f64(scene_dy_992) - f64(1.0)),(truth(f64(i32(i64(scene_j_983))&i32(i64(1.0))))?$get4750(scene_Sh_918,3.0):$get4751(scene_C_917,6.0)));}}}
scene_ribbon_842(scene_p_916,scene_C_917,scene_x_939,(f64(scene_sy_943) - f64(2.0)),scene_e_971,(f64(scene_L_934) - f64(scene_swell_937)),scene_R_935,0.9);}
function scene_ribbon_842(scene_p_1004:Writer=changetype<Writer>(0),scene_C_1005:Array<f64>=changetype<Array<f64>>(0),scene_x0_1006:f64=NaN,scene_y0_1007:f64=NaN,scene_age_1008:f64=NaN,scene_life_1009:f64=NaN,scene_R_1010:Rng=changetype<Rng>(0),scene_k_1011:f64=NaN):void{let scene_u_1013:f64=(f64(scene_age_1008) / f64(scene_life_1009));let scene_len_1015:f64=scene_R_1010.range(16.0,26.0);let scene_rise_1017:f64=scene_R_1010.range(9.0,14.0);let scene_amp_1019:f64=scene_R_1010.range(2.0,4.5);let scene_w_1021:f64=scene_R_1010.range(0.18,0.3);let scene_ph_1023:f64=scene_R_1010.range(0.0,TAU);
let scene_head_1025:f64=(f64(scene_rise_1017) * f64(scene_age_1008));let scene_tail_1027:f64=Math.max(0.0,(f64(scene_head_1025) - f64(scene_len_1015)));let scene_fray_1029:f64=smooth(0.35,0.85,scene_u_1013);let scene_fade_1031:f64=(f64((f64(smooth(0.0,0.12,scene_u_1013)) * f64(((f64(1.0) - f64(smooth(0.5,1.0,scene_u_1013))))))) * f64(scene_k_1011));
if((scene_fade_1031 < f64(0.02)))return;
let scene_GREY_1033:f64=hex(-5326668.0);let scene_n_1035:f64=((scene_fray_1029 > f64(0.05))?3.0:1.0);
{let scene_h_1037:f64=scene_tail_1027;for(;(scene_h_1037 <= f64(scene_head_1025));(scene_h_1037 += 0.5)){let scene_s_1039:f64=(f64(((f64(scene_h_1037) - f64(scene_tail_1027)))) / f64(Math.max(1.0,(f64(scene_head_1025) - f64(scene_tail_1027)))));let scene_cx_1041:f64=(f64(scene_x0_1006) + f64((f64((f64(scene_amp_1019) * f64(sin((f64((f64((f64(scene_h_1037) * f64(scene_w_1021))) + f64(scene_ph_1023))) + f64((f64(scene_age_1008) * f64(1.6)))))))) * f64(((f64(0.3) + f64(scene_s_1039)))))));let scene_y_1043:f64=(f64(scene_y0_1007) - f64(scene_h_1037));let scene_a_1045:f64=(f64((f64(scene_fade_1031) * f64(sin((f64(Math.PI) * f64(scene_s_1039)))))) * f64(0.45));
let scene_lit_1047:f64=(f64(Math.max(0.0,(f64(1.0) - f64((f64(scene_h_1037) / f64(22.0)))))) * f64(((f64(1.0) - f64((f64(0.6) * f64(scene_fray_1029)))))));let scene_VAP_1049:f64=mix(scene_GREY_1033,$get4752(scene_C_1005,6.0),(f64(0.75) * f64(scene_lit_1047)));
{let scene_q_1051:f64=0.0;for(;(scene_q_1051 < f64(scene_n_1035));scene_q_1051++){let scene_off_1053:f64=((scene_n_1035 == 1.0)?0.0:(f64((f64((f64((f64(scene_fray_1029) * f64(scene_s_1039))) * f64(((f64(scene_q_1051) - f64(1.0)))))) * f64(3.0))) + f64((f64((f64(scene_fray_1029) * f64(2.5))) * f64(sin((f64((f64((f64(scene_h_1037) * f64(((f64(0.35) + f64((f64(scene_q_1051) * f64(0.17)))))))) + f64((f64(scene_ph_1023) * f64(((f64(scene_q_1051) + f64(1.0)))))))) + f64((f64(scene_age_1008) * f64(2.0))))))))));
scene_p_1004.blend((f64(scene_cx_1041) + f64(scene_off_1053)),scene_y_1043,scene_VAP_1049,(f64((f64(scene_a_1045) * f64((((scene_n_1035 == 1.0)?1.0:(f64(0.65) - f64((f64(0.25) * f64(scene_fray_1029))))))))) * f64(((f64(0.8) + f64((f64(0.4) * f64(scene_lit_1047))))))));}}}}}
function scene_drawBack_844(scene_p_1059:Writer=changetype<Writer>(0),scene_t_1060:f64=NaN,scene_o_1061:Record1102=changetype<Record1102>(0)):void{let scene_C_1063:Array<f64>=fit(scene_o_1061.v_palette,8.0);let scene_Sh_1065:Array<f64>=fit(scene_o_1061.v_sheen,4.0);let scene_W_1067:f64=scene_o_1061.v_width;let scene_pulse_1069:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64(((f64((f64(TAU) * f64(scene_t_1060))) * f64(2.0)))) / f64(scene_D_848)))))));
scene_p_1059.glow(0.0,-(3.0),(f64(scene_W_1067) * f64(1.25)),$get4753(scene_C_1063,5.0),(f64(0.22) * f64(scene_pulse_1069)));
scene_p_1059.glow(0.0,-(10.0),(f64(scene_W_1067) * f64(1.1)),$get4754(scene_C_1063,6.0),(f64(0.1) * f64(scene_pulse_1069)));
{const $items4755=[-(1.0),1.0];for(let $i4756:i32=0;$i4756<$items4755.length;$i4756++){let scene_s_1071:f64=$items4755[$i4756];scene_p_1059.glow((f64(scene_s_1071) * f64(scene_W_1067)),-(1.0),12.0,$get4757(scene_C_1063,6.0),(f64(0.35) * f64(scene_pulse_1069)));}}
scene_pool_838(scene_p_1059,scene_C_1063,scene_Sh_1065,scene_W_1067,scene_t_1060,scene_o_1061.v_seed);}
function scene_draw_846($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_1079:Record1102=changetype<Record1102>(0)):void{scene_p_1077=$arg0;scene_t_1078=$arg1;scene_C_1081=fit(scene_o_1079.v_palette,8.0);let scene_Sh_1083:Array<f64>=fit(scene_o_1079.v_sheen,4.0);scene_W_1085=scene_o_1079.v_width;
scene_bubbles_840(scene_p_1077,scene_C_1081,scene_Sh_1083,scene_W_1085,scene_t_1078,(f64((f64(scene_o_1079.v_seed) * f64(7.0))) + f64(1.0)));
$cycle4758(scene_t_1078,scene_D_848,9.0,(f64((f64(scene_o_1079.v_seed) * f64(13.0))) + f64(4.0)),scene_fn1089,scene_fn1096);}
function scene_fn1089(scene_g_1090:Rng=changetype<Rng>(0)):f64{return scene_g_1090.range(2.4,3.4);
return NaN;}
function scene_fn1096(scene_age_1097:f64=NaN,scene_L_1098:f64=NaN,scene_R_1099:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_1101:f64=(f64(scene_R_1099.range(-(0.85),0.85)) * f64(scene_W_1085));
scene_ribbon_842(scene_p_1077,scene_C_1081,scene_x_1101,(f64(scene_surf_836(scene_x_1101,scene_W_1085,scene_t_1078)) - f64(1.0)),scene_age_1097,scene_L_1098,scene_R_1099,0.75);}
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
let support_PF_615:Record1671=$object4759(1.0,2.0,4.0);
let support_B_617:Record1683=$object4760(0.0,1.0,2.0);
let scene_D_848:f64=4.0;
function $array4656(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4657():Record473{const r=new Record473();return r;}
function $get4659(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4660(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4662(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4666(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4667(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4668():Record514{const r=new Record514();return r;}
function $get4670(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4672(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4674(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4677(a0:f64):Record1594{const r=new Record1594();r.v_length=a0;return r;}
function $from4679(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4681(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4682(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4683(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4685(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4686(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4687(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4688(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4689(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4690():Record2514{const r=new Record2514();return r;}
function $array4691(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4700(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4707(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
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
function $get4725(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4729(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4730(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4731(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4733(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4735(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4758(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object4759(a0:f64,a1:f64,a2:f64):Record1671{const r=new Record1671();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4760(a0:f64,a1:f64,a2:f64):Record1683{const r=new Record1683();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4762(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1728|null,a12:f64,a13:f64):Record1728|null{const r=new Record1728();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4764(a:Array<Record1728|null>,i:f64):Record1728|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1728>(0);}
function $array4771(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4778():Record1693{const r=new Record1693();return r;}

export function drawNative(time:f64):void{const o=new Record1102();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_sheen=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_width=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_844(canvas,time%4,o);scene_draw_846(canvas,time%4,o);}
