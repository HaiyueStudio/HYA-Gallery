// Native port of nature/thorns; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1827{v_length:f64=NaN;}
class Record2747{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1102{v_x:f64=NaN;v_w:f64=NaN;v_hook:f64=NaN;v_lean:f64=NaN;v_seed:f64=NaN;v_sink:f64=NaN;v_at:f64=NaN;v_h:f64=NaN;v_up:bool=false;has_v_up:bool=false;v_down:bool=false;has_v_down:bool=false;}
class Record1105{v_base:f64=NaN;v_white:bool=false;has_v_white:bool=false;v_a:f64=NaN;}
class Record1332{v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:Array<f64>=changetype<Array<f64>>(0);v_soil:Array<f64>=changetype<Array<f64>>(0);v_count:f64=NaN;v_seed:f64=NaN;}
class Record4749{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4786{v_length:f64=NaN;}
class Record5043{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record4942{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_life:f64=NaN;}
class support_Class619{v_list:Array<Record1961|null>=changetype<Array<Record1961|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1926=$object6699()){(this.v_list = []);
(this.v_ground = ($nullish6700=support_opts_625.v_ground,($nullish6700==null?(support_fn628):$nullish6700)));}
add(support_b_635:Record1961|null=changetype<Record1961>(0)):void{let support_life_637:f64=($nullish6682=support_b_635!.v_life,(isNaN($nullish6682)?1.0:$nullish6682));
this.v_list.push($object6683(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1961|null=$get6685(this.v_list,support_i_649);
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
if(($logical6687=($logical6686=(support_b_651!.v_g <= f64(0.0)),$logical6686?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6687?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6688=(support_b_651!.v_bounce > f64(0.0)),$logical6688?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6689=this.v_list;for(let $i6690:i32=0;$i6690<$items6689.length;$i6690++){let support_b_663:Record1961|null=$items6689[$i6690];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6692(((($nullish6693=support_b_663!.v_ramp,($nullish6693==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6693))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6694(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6695(support_R_673,(f64(support_n_675) - f64(1.0))):$get6696(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6697(support_R_673,(f64(support_n_675) - f64(3.0))):$get6698(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1904{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1916{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1961{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1926{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6497:bool=false;
let $logical6506:f64=NaN;
let $logical6507:f64=NaN;
let $logical6526:bool=false;
let $nullish6534:f64=NaN;
let $nullish6535:f64=NaN;
let $logical6536:bool=false;
let $logical6537:bool=false;
let $logical6538:bool=false;
let $logical6539:bool=false;
let $logical6541:bool=false;
let $logical6543:bool=false;
let $logical6544:bool=false;
let $logical6550:bool=false;
let $logical6561:bool=false;
let $logical6562:bool=false;
let $logical6563:bool=false;
let $logical6567:bool=false;
let $logical6568:bool=false;
let $logical6569:bool=false;
let $logical6581:f64=NaN;
let $logical6582:bool=false;
let $logical6583:bool=false;
let $logical6584:bool=false;
let $logical6586:bool=false;
let $logical6587:f64=NaN;
let $logical6588:f64=NaN;
let $logical6589:f64=NaN;
let $logical6591:bool=false;
let $logical6592:bool=false;
let $logical6593:bool=false;
let $logical6598:bool=false;
let $nullish6600:f64=NaN;
let $logical6601:bool=false;
let $logical6602:bool=false;
let $logical6603:bool=false;
let $logical6604:bool=false;
let $nullish6606:f64=NaN;
let $logical6607:bool=false;
let $logical6608:bool=false;
let $logical6610:bool=false;
let $logical6615:bool=false;
let $logical6616:bool=false;
let $logical6636:bool=false;
let $logical6650:bool=false;
let $logical6652:bool=false;
let $logical6653:bool=false;
let $logical6654:bool=false;
let $logical6657:bool=false;
let $logical6663:bool=false;
let $logical6667:bool=false;
let $nullish6682:f64=NaN;
let $logical6686:bool=false;
let $logical6687:bool=false;
let $logical6688:bool=false;
let $nullish6691:Array<f64>=changetype<Array<f64>>(0);
let $nullish6693:Array<f64>=changetype<Array<f64>>(0);
let $nullish6700:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_sunk_1256:((a0:Record1102|null)=>f64)=changetype<((a0:Record1102|null)=>f64)>(0);
let scene_grown_1249:((a0:Record1102|null)=>f64)=changetype<((a0:Record1102|null)=>f64)>(0);
let scene_chip_1232:((a0:f64,a1:f64,a2:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64)=>void)>(0);
let scene_t_1230:f64=NaN;
let scene_reach_1228:f64=NaN;
let scene_list_1215:Array<Record1102|null>=changetype<Array<Record1102|null>>(0);
let scene_chips_1213:Array<Record4942|null>=changetype<Array<Record4942|null>>(0);
let scene_lights_1211:Lights=changetype<Lights>(0);
let scene_ps_1209:Particles=changetype<Particles>(0);
let scene_n_1207:f64=NaN;
let scene_R_1200:Rng=changetype<Rng>(0);
let scene_S_1198:Array<f64>=changetype<Array<f64>>(0);
let scene_G_1196:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1194:Array<f64>=changetype<Array<f64>>(0);
let scene_hw_1135:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cx_1128:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_base_1124:f64=NaN;
let scene_lean_1122:f64=NaN;
let scene_hook_1120:f64=NaN;
let scene_w_1118:f64=NaN;
let scene_x_1116:f64=NaN;
let scene_h_1111:f64=NaN;
let shared_w_1058:f64=NaN;
let shared_sa_1054:f64=NaN;
let shared_ca_1052:f64=NaN;
let shared_len_1045:f64=NaN;
let shared_N_983:f64=NaN;
let shared_V_932:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_sa_930:f64=NaN;
let shared_ca_928:f64=NaN;
let shared_s_917:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6497=(numbers_t_415 <= f64(numbers_t0_416)),$logical6497?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6498((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6499()):Array<Array<f64>|null>{const $bind6500:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6500.v_jag)?0.22:$bind6500.v_jag);let shape_depth_485:f64=(isNaN($bind6500.v_depth)?5.0:$bind6500.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6501(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6503:Array<f64>|null=$get6502(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6503![0];let shape_ay_498:f64=$bind6503![1];const $bind6505:Array<f64>|null=$get6504(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6505![0];let shape_by_503:f64=$bind6505![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6509(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6506=shape_L_509,truth($logical6506)?$logical6506:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6507=shape_L_509,truth($logical6507)?$logical6507:1.0)))))) * f64(shape_off_511))))],$get6508(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6510()):Array<Array<Array<f64>|null>>{const $bind6511:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6511.v_count)?3.0:$bind6511.v_count);let shape_len_523:f64=(isNaN($bind6511.v_len)?20.0:$bind6511.v_len);let shape_jag_525:f64=(isNaN($bind6511.v_jag)?0.3:$bind6511.v_jag);let shape_spread_527:f64=(isNaN($bind6511.v_spread)?0.9:$bind6511.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6513:Array<f64>|null=$get6512(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6513![0];let shape_y_538:f64=$bind6513![1];const $bind6515:Array<f64>|null=$get6514(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6515![0];let shape_py_543:f64=$bind6515![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6516(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6521(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6523((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6524(support_R_707,(f64(support_n_709) - f64(2.0))):$get6525(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6526=(support_r_739 <= f64(0.0)),$logical6526?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6527((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6528(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6529(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6530(support_R_750,(f64(support_n_752) - f64(3.0))):$get6531(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2747=$object6532()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6533((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6534=support_opts_786.v_a,(isNaN($nullish6534)?1.0:$nullish6534));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6535=support_opts_786.v_glint,(isNaN($nullish6535)?-(1.0):$nullish6535));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6539=($logical6537=($logical6536=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6536?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6537?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6539?true:(($logical6538=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6538?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6540(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6541=(support_glint_805 >= f64(0.0)),$logical6541?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6542(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6544=($logical6543=(support_u_816 >= f64(0.0)),$logical6543?(support_u_816 <= f64(1.0)):false),$logical6544?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_846:Rng=changetype<Rng>(0),shared_n_847:f64=shared_R_846.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_849:Array<Array<f64>>=[];let shared_a0_851:f64=shared_R_846.range(0.0,TAU);let shared_squash_853:f64=shared_R_846.range(0.7,1.0);
{let shared_i_855:f64=0.0;for(;(shared_i_855 < f64(shared_n_847));shared_i_855++){let shared_a_857:f64=(f64(shared_a0_851) + f64((f64(((f64(((f64(shared_i_855) + f64(shared_R_846.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_847))));let shared_r_859:f64=shared_R_846.range(0.72,1.12);
shared_pts_849.push([(f64(cos(shared_a_857)) * f64(shared_r_859)),(f64((f64(sin(shared_a_857)) * f64(shared_r_859))) * f64(shared_squash_853))]);}}
return shared_pts_849;
return changetype<Array<Array<f64>>>(0);}
function shared_fn871(shared_V_872:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_873:f64=NaN,shared_y_874:f64=NaN):bool{let shared_inside_876:bool=false;
{let shared_i_878:f64=0.0;let shared_j_880:f64=(f64(shared_V_872.length) - f64(1.0));for(;(shared_i_878 < f64(shared_V_872.length));(shared_j_880 = shared_i_878++)){const $bind6547:Array<f64>|null=$get6546(shared_V_872,shared_i_878);let shared_xi_883:f64=$bind6547![0];let shared_yi_885:f64=$bind6547![1];const $bind6549:Array<f64>|null=$get6548(shared_V_872,shared_j_880);let shared_xj_888:f64=$bind6549![0];let shared_yj_890:f64=$bind6549![1];
if(($logical6550=((shared_yi_885 > f64(shared_y_874)) != (shared_yj_890 > f64(shared_y_874))),$logical6550?(shared_x_873 < f64((f64((f64(((f64(((f64(shared_xj_888) - f64(shared_xi_883)))) * f64(((f64(shared_y_874) - f64(shared_yi_885))))))) / f64(((f64(shared_yj_890) - f64(shared_yi_885)))))) + f64(shared_xi_883)))):false))(shared_inside_876 = !(shared_inside_876));}}
return shared_inside_876;
return false;}
function shared_drawRock_838(shared_p_914:Writer=changetype<Writer>(0),shared_x_915:f64=NaN,shared_y_916:f64=NaN,$arg3:f64=NaN,shared_a_918:f64=NaN,shared_pts_919:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_920:Array<f64>=changetype<Array<f64>>(0),shared_alpha_921:f64=1.0,shared_white_922:bool=false):void{shared_s_917=$arg3;let shared_n_924:f64=shared_S_920.length;let shared_top_926:f64=(f64(shared_n_924) - f64(2.0));shared_ca_928=cos(shared_a_918);shared_sa_930=sin(shared_a_918);
if((shared_s_917 < f64(1.4))){shared_p_914.dot(shared_x_915,shared_y_916,$get6551(shared_S_920,(f64(shared_top_926) - f64(1.0))),shared_alpha_921);
shared_p_914.dot((f64(shared_x_915) + f64(1.0)),shared_y_916,$get6552(shared_S_920,(f64(shared_top_926) - f64(3.0))),shared_alpha_921);
return;}
shared_V_932=$array6553((shared_pts_919)!,shared_fn936);
let shared_ang_942:Array<f64>=$array6554((shared_V_932)!,shared_fn946);
let shared_lit_952:Array<f64>=$array6555((shared_V_932)!,shared_fn957);
let shared_X0_979:f64=(f64((f64(Math.floor(shared_x_915)) - f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) - f64(1.0));let shared_Y0_981:f64=(f64((f64(Math.floor(shared_y_916)) - f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) - f64(1.0));shared_N_983=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) + f64(3.0)));
{let shared_j_985:f64=0.0;for(;(shared_j_985 < f64(shared_N_983));shared_j_985++){let shared_i_987:f64=0.0;for(;(shared_i_987 < f64(shared_N_983));shared_i_987++){let shared_dx_989:f64=(f64((f64((f64(shared_X0_979) + f64(shared_i_987))) + f64(0.5))) - f64(shared_x_915));let shared_dy_991:f64=(f64((f64((f64(shared_Y0_981) + f64(shared_j_985))) + f64(0.5))) - f64(shared_y_916));let shared_k_993:f64=(f64((f64(shared_j_985) * f64(64.0))) + f64(shared_i_987));
$store6556(shared_MASK_892,shared_k_993,(shared_inPoly_865(shared_V_932,shared_dx_989,shared_dy_991)?1.0:0.0));
if(!(truth($get6557(shared_MASK_892,shared_k_993))))continue;
let shared_g_995:f64=atan2(shared_dy_991,shared_dx_989);
let shared_f_997:f64=0.0;
{let shared_q_999:f64=0.0;for(;(shared_q_999 < f64(shared_ang_942.length));shared_q_999++){let shared_a0_1001:f64=$get6558(shared_ang_942,shared_q_999);let shared_a1_1003:f64=$get6559(shared_ang_942,(f64(((f64(shared_q_999) + f64(1.0)))) % f64(shared_ang_942.length)));
let shared_d_1005:f64=(f64(((f64(shared_g_995) - f64(shared_a0_1001)))) % f64(TAU));let shared_span_1007:f64=(f64(((f64(shared_a1_1003) - f64(shared_a0_1001)))) % f64(TAU));
if((shared_d_1005 < f64(0.0)))(shared_d_1005 += TAU);
if((shared_span_1007 < f64(0.0)))(shared_span_1007 += TAU);
if((shared_d_1005 <= f64(shared_span_1007))){(shared_f_997 = shared_q_999);
break;}}}
$store6560(shared_FACE_894,shared_k_993,shared_f_997);}}}
let shared_at_1009:((a0:f64,a1:f64)=>bool)=shared_fn1014;
{let shared_j_1018:f64=-(1.0);for(;(shared_j_1018 <= f64(shared_N_983));shared_j_1018++){let shared_i_1020:f64=-(1.0);for(;(shared_i_1020 <= f64(shared_N_983));shared_i_1020++){let shared_X_1022:f64=(f64(shared_X0_979) + f64(shared_i_1020));let shared_Y_1024:f64=(f64(shared_Y0_981) + f64(shared_j_1018));
if(!(shared_at_1009(shared_i_1020,shared_j_1018))){if(($logical6563=($logical6562=($logical6561=shared_at_1009((f64(shared_i_1020) - f64(1.0)),shared_j_1018),$logical6561?true:shared_at_1009((f64(shared_i_1020) + f64(1.0)),shared_j_1018)),$logical6562?true:shared_at_1009(shared_i_1020,(f64(shared_j_1018) - f64(1.0)))),$logical6563?true:shared_at_1009(shared_i_1020,(f64(shared_j_1018) + f64(1.0)))))shared_p_914.dot(shared_X_1022,shared_Y_1024,$get6564(shared_S_920,0.0),shared_alpha_921);
continue;}
if(shared_white_922){shared_p_914.dot(shared_X_1022,shared_Y_1024,WHITE,shared_alpha_921);
continue;}
let shared_L_1026:f64=$get6565(shared_lit_952,$get6566(shared_FACE_894,(f64((f64(shared_j_1018) * f64(64.0))) + f64(shared_i_1020))));let shared_edge_1028:bool=($logical6569=($logical6568=($logical6567=!(shared_at_1009((f64(shared_i_1020) - f64(1.0)),shared_j_1018)),$logical6567?true:!(shared_at_1009((f64(shared_i_1020) + f64(1.0)),shared_j_1018))),$logical6568?true:!(shared_at_1009(shared_i_1020,(f64(shared_j_1018) - f64(1.0))))),$logical6569?true:!(shared_at_1009(shared_i_1020,(f64(shared_j_1018) + f64(1.0)))));
let shared_c_1030:f64=((shared_L_1026 > f64(0.55))?$get6570(shared_S_920,shared_top_926):((shared_L_1026 > f64(0.15))?$get6571(shared_S_920,(f64(shared_top_926) - f64(1.0))):((shared_L_1026 > f64(-(0.3)))?$get6572(shared_S_920,(f64(shared_top_926) - f64(2.0))):$get6573(shared_S_920,(f64(shared_top_926) - f64(3.0))))));
if(shared_edge_1028)(shared_c_1030 = ((shared_L_1026 > f64(0.3))?$get6574(shared_S_920,(f64(shared_top_926) + f64(1.0))):((shared_L_1026 < f64(-(0.2)))?$get6575(shared_S_920,Math.max(1.0,(f64(shared_top_926) - f64(4.0)))):shared_c_1030)));
shared_p_914.dot(shared_X_1022,shared_Y_1024,shared_c_1030,shared_alpha_921);}}}}
function shared_fn936($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind6576:Array<f64>=$arg0;let shared_u_938:f64=$bind6576[0];let shared_v_940:f64=$bind6576[1];return [(f64(((f64((f64(shared_u_938) * f64(shared_ca_928))) - f64((f64(shared_v_940) * f64(shared_sa_930)))))) * f64(shared_s_917)),(f64(((f64((f64(shared_u_938) * f64(shared_sa_930))) + f64((f64(shared_v_940) * f64(shared_ca_928)))))) * f64(shared_s_917))];
return changetype<Array<f64>>(0);}
function shared_fn946($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6577:Array<f64>|null=$arg0;let shared_vx_948:f64=$bind6577![0];let shared_vy_950:f64=$bind6577![1];return atan2(shared_vy_950,shared_vx_948);
return NaN;}
function shared_fn957($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_962:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6578:Array<f64>|null=$arg0;let shared_ax_959:f64=$bind6578![0];let shared_ay_961:f64=$bind6578![1];const $bind6580:Array<f64>|null=$get6579(shared_V_932,(f64(((f64(shared_i_962) + f64(1.0)))) % f64(shared_V_932.length)));let shared_bx_965:f64=$bind6580![0];let shared_by_967:f64=$bind6580![1];let shared_ex_969:f64=(f64(shared_bx_965) - f64(shared_ax_959));let shared_ey_971:f64=(f64(shared_by_967) - f64(shared_ay_961));let shared_l_973:f64=($logical6581=hypot(shared_ex_969,shared_ey_971),truth($logical6581)?$logical6581:1.0);
let shared_nx_975:f64=(f64(shared_ey_971) / f64(shared_l_973));let shared_ny_977:f64=(f64(-(shared_ex_969)) / f64(shared_l_973));
if(((f64((f64(shared_nx_975) * f64(((f64(shared_ax_959) + f64(shared_bx_965)))))) + f64((f64(shared_ny_977) * f64(((f64(shared_ay_961) + f64(shared_by_967))))))) < f64(0.0)))(((shared_nx_975 = -(shared_nx_975))) , ((shared_ny_977 = -(shared_ny_977))));
return (f64((f64(shared_nx_975) * f64(shared_LX_861))) + f64((f64(shared_ny_977) * f64(shared_LY_863))));
return NaN;}
function shared_fn1014(shared_i_1015:f64=NaN,shared_j_1016:f64=NaN):bool{return ($logical6586=($logical6584=($logical6583=($logical6582=(shared_i_1015 >= f64(0.0)),$logical6582?(shared_j_1016 >= f64(0.0)):false),$logical6583?(shared_i_1015 < f64(shared_N_983)):false),$logical6584?(shared_j_1016 < f64(shared_N_983)):false),$logical6586?($get6585(shared_MASK_892,(f64((f64(shared_j_1016) * f64(64.0))) + f64(shared_i_1015))) == 1.0):false);
return false;}
function shared_drawLeaf_840(shared_p_1042:Writer=changetype<Writer>(0),shared_x_1043:f64=NaN,shared_y_1044:f64=NaN,$arg3:f64=NaN,shared_wid_1046:f64=NaN,shared_ang_1047:f64=NaN,shared_fl_1048:f64=NaN,shared_pal_1049:Array<f64>=changetype<Array<f64>>(0),shared_alpha_1050:f64=1.0):void{shared_len_1045=$arg3;shared_ca_1052=cos(shared_ang_1047);shared_sa_1054=sin(shared_ang_1047);let shared_sq_1056:f64=cos(shared_fl_1048);shared_w_1058=Math.max(0.55,(f64(Math.abs(shared_sq_1056)) * f64(shared_wid_1046)));let shared_under_1060:bool=(shared_sq_1056 < f64(0.0));
let shared_R_1062:f64=Math.ceil((f64((f64(shared_len_1045) / f64(2.0))) + f64(2.0)));let shared_X_1064:f64=round(shared_x_1043);let shared_Y_1066:f64=round(shared_y_1044);
let shared_inside_1068:((a0:f64,a1:f64)=>f64)=shared_fn1073;
{let shared_j_1083:f64=-(shared_R_1062);for(;(shared_j_1083 <= f64(shared_R_1062));shared_j_1083++){let shared_i_1085:f64=-(shared_R_1062);for(;(shared_i_1085 <= f64(shared_R_1062));shared_i_1085++){let shared_s_1087:f64=shared_inside_1068(shared_i_1085,shared_j_1083);
if(!(truth(shared_s_1087))){if(truth(($logical6589=($logical6588=($logical6587=shared_inside_1068((f64(shared_i_1085) - f64(1.0)),shared_j_1083),truth($logical6587)?$logical6587:shared_inside_1068((f64(shared_i_1085) + f64(1.0)),shared_j_1083)),truth($logical6588)?$logical6588:shared_inside_1068(shared_i_1085,(f64(shared_j_1083) - f64(1.0)))),truth($logical6589)?$logical6589:shared_inside_1068(shared_i_1085,(f64(shared_j_1083) + f64(1.0))))))shared_p_1042.dot((f64(shared_X_1064) + f64(shared_i_1085)),(f64(shared_Y_1066) + f64(shared_j_1083)),$get6590(shared_pal_1049,0.0),shared_alpha_1050);
continue;}
let shared_u_1089:f64=(f64((f64((f64(((f64(shared_i_1085) + f64(0.5)))) * f64(shared_ca_1052))) + f64((f64(((f64(shared_j_1083) + f64(0.5)))) * f64(shared_sa_1054))))) + f64((f64(shared_len_1045) / f64(2.0))));let shared_v_1091:f64=(f64((f64(-(((f64(shared_i_1085) + f64(0.5))))) * f64(shared_sa_1054))) + f64((f64(((f64(shared_j_1083) + f64(0.5)))) * f64(shared_ca_1052))));
let shared_rib_1093:bool=($logical6593=($logical6592=($logical6591=(Math.abs(shared_v_1091) < f64(0.5)),$logical6591?(shared_u_1089 > f64((f64(shared_len_1045) * f64(0.12)))):false),$logical6592?(shared_u_1089 < f64((f64(shared_len_1045) * f64(0.88)))):false),$logical6593?(shared_w_1058 > f64(1.2)):false);
shared_p_1042.dot((f64(shared_X_1064) + f64(shared_i_1085)),(f64(shared_Y_1066) + f64(shared_j_1083)),(shared_rib_1093?$get6594(shared_pal_1049,1.0):((((shared_s_1087 == 1.0)) != shared_under_1060)?$get6595(shared_pal_1049,3.0):$get6596(shared_pal_1049,2.0))),shared_alpha_1050);}}}
shared_p_1042.dot((f64(shared_X_1064) - f64((f64(shared_ca_1052) * f64(((f64((f64(shared_len_1045) / f64(2.0))) + f64(1.0))))))),(f64(shared_Y_1066) - f64((f64(shared_sa_1054) * f64(((f64((f64(shared_len_1045) / f64(2.0))) + f64(1.0))))))),$get6597(shared_pal_1049,1.0),shared_alpha_1050);}
function shared_fn1073(shared_i_1074:f64=NaN,shared_j_1075:f64=NaN):f64{let shared_u_1077:f64=(f64((f64((f64(((f64(shared_i_1074) + f64(0.5)))) * f64(shared_ca_1052))) + f64((f64(((f64(shared_j_1075) + f64(0.5)))) * f64(shared_sa_1054))))) + f64((f64(shared_len_1045) / f64(2.0))));let shared_v_1079:f64=(f64((f64(-(((f64(shared_i_1074) + f64(0.5))))) * f64(shared_sa_1054))) + f64((f64(((f64(shared_j_1075) + f64(0.5)))) * f64(shared_ca_1052))));
if(($logical6598=(shared_u_1077 < f64(0.0)),$logical6598?true:(shared_u_1077 > f64(shared_len_1045))))return 0.0;
let shared_half_1081:f64=(f64(shared_w_1058) * f64(pow(sin((f64(((f64(Math.PI) * f64(shared_u_1077)))) / f64(shared_len_1045))),0.75)));
return ((Math.abs(shared_v_1079) <= f64(shared_half_1081))?(((shared_v_1079 < f64(0.0))?1.0:2.0)):0.0);
return NaN;}
function scene_thorn_1095(scene_p_1109:Writer=changetype<Writer>(0),scene_s_1110:Record1102|null=changetype<Record1102>(0),$arg2:f64=NaN,scene_C_1112:Array<f64>=changetype<Array<f64>>(0),scene_opts_1113:Record1105=changetype<Record1105>(0)):void{scene_h_1111=$arg2;if((scene_h_1111 < f64(1.5)))return;
const $bind6599:Record1102|null=scene_s_1110;scene_x_1116=$bind6599!.v_x;scene_w_1118=$bind6599!.v_w;scene_hook_1120=$bind6599!.v_hook;scene_lean_1122=$bind6599!.v_lean;scene_base_1124=($nullish6600=scene_opts_1113.v_base,(isNaN($nullish6600)?0.0:$nullish6600));let scene_white_1126:bool=scene_opts_1113.v_white;
scene_cx_1128=scene_fn1132;scene_hw_1135=scene_fn1139;
let scene_inside_1142:((a0:f64,a1:f64)=>bool)=scene_fn1147;
let scene_X0_1157:f64=Math.floor((f64((f64(scene_x_1116) - f64(scene_w_1118))) - f64(6.0)));let scene_X1_1159:f64=Math.ceil((f64((f64((f64((f64(scene_x_1116) + f64((f64(scene_w_1118) / f64(2.0))))) + f64(Math.abs(scene_lean_1122)))) + f64(Math.abs(scene_hook_1120)))) + f64(2.0)));
{let scene_py_1161:f64=(f64(Math.floor((f64(scene_base_1124) - f64(scene_h_1111)))) - f64(1.0));for(;(scene_py_1161 <= f64(Math.min(0.0,Math.ceil(scene_base_1124))));scene_py_1161++){let scene_px_1163:f64=scene_X0_1157;for(;(scene_px_1163 <= f64(scene_X1_1159));scene_px_1163++){if(!(scene_inside_1142(scene_px_1163,scene_py_1161))){if(($logical6604=(scene_py_1161 <= f64(0.0)),$logical6604?(($logical6603=($logical6602=($logical6601=scene_inside_1142((f64(scene_px_1163) - f64(1.0)),scene_py_1161),$logical6601?true:scene_inside_1142((f64(scene_px_1163) + f64(1.0)),scene_py_1161)),$logical6602?true:scene_inside_1142(scene_px_1163,(f64(scene_py_1161) + f64(1.0)))),$logical6603?true:scene_inside_1142(scene_px_1163,(f64(scene_py_1161) - f64(1.0))))):false))scene_p_1109.dot(scene_px_1163,scene_py_1161,$get6605(scene_C_1112,0.0),($nullish6606=scene_opts_1113.v_a,(isNaN($nullish6606)?1.0:$nullish6606)));
continue;}
if(scene_white_1126){scene_p_1109.px(scene_px_1163,scene_py_1161,WHITE);
continue;}
let scene_u_1165:f64=(f64(((f64(scene_base_1124) - f64(((f64(scene_py_1161) + f64(0.5))))))) / f64(scene_h_1111));let scene_c_1167:f64=scene_cx_1128(scene_u_1165);let scene_r_1169:f64=scene_hw_1135(scene_u_1165);let scene_q_1171:f64=(f64(((f64((f64(scene_px_1163) + f64(0.5))) - f64(((f64(scene_c_1167) - f64(scene_r_1169))))))) / f64(((f64(2.0) * f64(scene_r_1169)))));
let scene_i_1173:f64=((scene_q_1171 < f64(0.0))?4.0:((scene_q_1171 < f64(0.16))?6.0:((scene_q_1171 < f64(0.36))?5.0:((scene_q_1171 < f64(0.46))?7.0:((scene_q_1171 < f64(0.7))?4.0:((scene_q_1171 < f64(0.86))?3.0:2.0))))));
if((scene_u_1165 > f64(0.86)))(scene_i_1173 = ((scene_q_1171 < f64(0.6))?7.0:5.0));
if(($logical6608=($logical6607=(scene_i_1173 < f64(7.0)),$logical6607?(scene_i_1173 > f64(2.0)):false),$logical6608?(rand(scene_px_1163,Math.floor((f64(((f64((f64(scene_py_1161) + f64(0.5))) - f64(scene_base_1124)))) / f64(3.0))),scene_s_1110!.v_seed) < f64(0.12)):false))(scene_i_1173 -= 1.0);
scene_p_1109.px(scene_px_1163,scene_py_1161,$get6609(scene_C_1112,scene_i_1173));}}}
if(($logical6610=!(scene_white_1126),$logical6610?(scene_h_1111 > f64(14.0)):false)){let scene_u0_1175:f64=0.34;let scene_u1_1177:f64=0.46;let scene_y0_1179:f64=(f64(scene_base_1124) - f64((f64(scene_u0_1175) * f64(scene_h_1111))));let scene_y1_1181:f64=(f64(scene_base_1124) - f64((f64(scene_u1_1177) * f64(scene_h_1111))));let scene_e0_1183:f64=(f64(scene_cx_1128(scene_u0_1175)) - f64(scene_hw_1135(scene_u0_1175)));let scene_e1_1185:f64=(f64(scene_cx_1128(scene_u1_1177)) - f64(scene_hw_1135(scene_u1_1177)));let scene_L_1187:f64=(f64(scene_w_1118) * f64(0.45));
if((scene_y0_1179 <= f64(0.0))){scene_p_1109.tri((f64(scene_e0_1183) + f64(0.5)),scene_y0_1179,(f64(scene_e1_1185) + f64(0.5)),scene_y1_1181,(f64(scene_e1_1185) - f64(scene_L_1187)),(f64(scene_y1_1181) - f64((f64(scene_L_1187) * f64(0.7)))),$get6611(scene_C_1112,3.0));
scene_p_1109.line(scene_e1_1185,scene_y1_1181,(f64(scene_e1_1185) - f64(scene_L_1187)),(f64(scene_y1_1181) - f64((f64(scene_L_1187) * f64(0.7)))),$get6612(scene_C_1112,6.0));
scene_p_1109.px((f64(scene_e1_1185) - f64(scene_L_1187)),(f64(scene_y1_1181) - f64((f64(scene_L_1187) * f64(0.7)))),$get6613(scene_C_1112,7.0));
scene_p_1109.line(scene_e0_1183,(f64(scene_y0_1179) + f64(1.0)),(f64((f64(scene_e1_1185) - f64(scene_L_1187))) + f64(1.0)),(f64((f64(scene_y1_1181) - f64((f64(scene_L_1187) * f64(0.7))))) + f64(1.0)),$get6614(scene_C_1112,0.0));}}}
function scene_fn1132(scene_u_1133:f64=NaN):f64{return (f64((f64(scene_x_1116) + f64((f64(scene_lean_1122) * f64(scene_u_1133))))) + f64((f64(scene_hook_1120) * f64(pow(scene_u_1133,2.4)))));
return NaN;}
function scene_fn1139(scene_u_1140:f64=NaN):f64{return (f64((f64(((f64(scene_w_1118) / f64(2.0)))) * f64(pow((f64(1.0) - f64(scene_u_1140)),0.9)))) + f64(0.25));
return NaN;}
function scene_fn1147(scene_px_1148:f64=NaN,scene_py_1149:f64=NaN):bool{let scene_u_1151:f64=(f64(((f64(scene_base_1124) - f64(((f64(scene_py_1149) + f64(0.5))))))) / f64(scene_h_1111));
if(($logical6616=($logical6615=(scene_u_1151 < f64(0.0)),$logical6615?true:(scene_u_1151 > f64(1.0))),$logical6616?true:((f64(scene_py_1149) + f64(0.5)) > f64(0.0))))return false;
let scene_c_1153:f64=scene_cx_1128(scene_u_1151);let scene_fx_1155:f64=(f64(scene_px_1148) + f64(0.5));
return (Math.abs((f64(scene_fx_1155) - f64(scene_c_1153))) <= f64(scene_hw_1135(scene_u_1151)));
return false;}
function scene_create_1097(scene_o_1192:Record1332=changetype<Record1332>(0)):Record5043{scene_C_1194=fit(scene_o_1192.v_palette,8.0);scene_G_1196=fit(scene_o_1192.v_glow,4.0);scene_S_1198=fit(scene_o_1192.v_soil,8.0);scene_R_1200=new Rng(scene_o_1192.v_seed);let scene_floor_1202:((a0:f64)=>f64)=scene_fn1205;scene_n_1207=Math.max(2.0,scene_o_1192.v_count);
scene_ps_1209=new Particles(scene_R_1200,scene_floor_1202,[$get6622(scene_G_1196,3.0),$get6623(scene_G_1196,2.0),$get6624(scene_G_1196,1.0),$get6625(scene_G_1196,0.0)],0);
scene_lights_1211=new Lights();scene_chips_1213=[];
scene_list_1215=$from6628(scene_n_1207,scene_fn1220);
scene_reach_1228=(f64($get6629(scene_list_1215,(f64(scene_n_1207) - f64(1.0)))!.v_x) + f64(8.0));
scene_t_1230=0.0;
scene_chip_1232=scene_fn1238;
scene_grown_1249=scene_fn1253;
scene_sunk_1256=scene_fn1260;
return $object6630(scene_fn1265,scene_fn1293,scene_fn1307);
return changetype<Record5043>(0);}
function scene_fn1205($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1220(scene___1221:f64=NaN,scene_i_1222:f64=NaN):Record1102|null{let scene_k_1224:f64=(f64(scene_i_1222) / f64(((f64(scene_n_1207) - f64(1.0)))));let scene_h_1226:f64=(f64((f64(12.0) + f64((f64(36.0) * f64(scene_k_1224))))) + f64(scene_R_1200.range(-(1.5),1.5)));
return $object6631((f64((f64(10.0) + f64((f64(scene_i_1222) * f64(((f64(104.0) / f64(((f64(scene_n_1207) - f64(1.0))))))))))) + f64(scene_R_1200.range(-(3.0),3.0))),scene_h_1226,(f64(6.0) + f64((f64(9.0) * f64(scene_k_1224)))),(f64(scene_R_1200.range(-(1.0),1.5)) + f64((f64(scene_k_1224) * f64(2.0)))),(f64(scene_h_1226) * f64(scene_R_1200.range(0.14,0.22))),(f64(0.12) + f64((f64(scene_i_1222) * f64(0.075)))),(f64(1.45) + f64((f64(scene_i_1222) * f64(0.06)))),scene_R_1200.int(1.0,999.0),false,false);
return changetype<Record1102>(0);}
function scene_fn1238(scene_x_1239:f64=NaN,scene_sp_1240:f64=NaN,scene_nn_1241:f64=NaN):void{{let scene_i_1243:f64=0.0;for(;(scene_i_1243 < f64(scene_nn_1241));scene_i_1243++){let scene_a_1245:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1200.range(-(1.1),1.1)));let scene_v_1247:f64=(f64(scene_R_1200.range(60.0,210.0)) * f64(scene_sp_1240));
scene_chips_1213.push($object6632((f64(scene_x_1239) + f64(scene_R_1200.range(-(3.0),3.0))),-(1.0),(f64(cos(scene_a_1245)) * f64(scene_v_1247)),(f64(sin(scene_a_1245)) * f64(scene_v_1247)),scene_R_1200.range(0.0,TAU),scene_R_1200.range(-(15.0),15.0),(f64(scene_R_1200.range(1.3,2.6)) * f64(Math.sqrt(scene_sp_1240))),shared_stoneShape_836(scene_R_1200),Math.min(scene_R_1200.range(0.7,1.1),(f64((f64(2.4) - f64(0.05))) - f64(scene_t_1230)))));}}}
function scene_fn1253(scene_s_1254:Record1102|null=changetype<Record1102>(0)):f64{return (((scene_t_1230 < f64(scene_s_1254!.v_at))?0.0:ease_outBack(clamp((f64(((f64(scene_t_1230) - f64(scene_s_1254!.v_at)))) / f64(scene_RISE_1099))),2.4)));
return NaN;}
function scene_fn1260(scene_s_1261:Record1102|null=changetype<Record1102>(0)):f64{return smooth(scene_s_1261!.v_sink,(f64(scene_s_1261!.v_sink) + f64(scene_SINK_1101)),scene_t_1230);
return NaN;}
function scene_fn1265(scene_dt_1266:f64=NaN):void{(scene_t_1230 += scene_dt_1266);
let scene_f_1268:f64=Math.min(1.0,(f64(scene_dt_1266) * f64(120.0)));
{const $items6634=scene_list_1215;for(let $i6635:i32=0;$i6635<$items6634.length;$i6635++){let scene_s_1270:Record1102|null=$items6634[$i6635];{let scene_k_1272:f64=(f64(scene_s_1270!.v_h) / f64(48.0));
if(($logical6636=!(scene_s_1270!.v_up),$logical6636?(scene_t_1230 >= f64(scene_s_1270!.v_at)):false)){(scene_s_1270!.v_up = true);
scene_lights_1211.add(scene_s_1270!.v_x,(f64(-(scene_s_1270!.v_h)) * f64(0.5)),(f64(18.0) + f64((f64(18.0) * f64(scene_k_1272)))),WHITE,0.45,0.08);
scene_lights_1211.add(scene_s_1270!.v_x,(f64(-(scene_s_1270!.v_h)) * f64(0.4)),(f64(26.0) + f64((f64(26.0) * f64(scene_k_1272)))),$get6637(scene_G_1196,2.0),0.45,0.4);
scene_chip_1232(scene_s_1270!.v_x,(f64(0.6) + f64((f64(0.6) * f64(scene_k_1272)))),(f64(3.0) + f64(round((f64(5.0) * f64(scene_k_1272))))));
{let scene_i_1274:f64=0.0;for(;(scene_i_1274 < f64((f64(10.0) + f64((f64(18.0) * f64(scene_k_1272))))));scene_i_1274++){let scene_a_1276:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1200.range(-(1.0),1.0)));let scene_v_1278:f64=(f64(scene_R_1200.range(60.0,230.0)) * f64(((f64(0.6) + f64((f64(0.6) * f64(scene_k_1272)))))));
scene_ps_1209.spawn(11.0,(f64(scene_s_1270!.v_x) + f64(scene_R_1200.range((f64(-(scene_s_1270!.v_w)) / f64(3.0)),(f64(scene_s_1270!.v_w) / f64(3.0))))),-(1.0),(f64(cos(scene_a_1276)) * f64(scene_v_1278)),(f64(sin(scene_a_1276)) * f64(scene_v_1278)),scene_R_1200.range(0.6,1.1),[$get6641(scene_S_1198,5.0),$get6642(scene_S_1198,4.0),$get6643(scene_S_1198,3.0)][i32(Math.floor(scene_R_1200.next()*[$get6644(scene_S_1198,5.0),$get6645(scene_S_1198,4.0),$get6646(scene_S_1198,3.0)].length))],(scene_R_1200.chance(0.3)?2.0:1.0));}}
{let scene_i_1280:f64=0.0;for(;(scene_i_1280 < f64((f64(3.0) + f64((f64(5.0) * f64(scene_k_1272))))));scene_i_1280++)scene_ps_1209.spawn(8.0,(f64(scene_s_1270!.v_x) + f64(scene_R_1200.range(-(4.0),4.0))),-(scene_R_1200.range(1.0,4.0)),(f64(scene_R_1200.sign()) * f64(scene_R_1200.range(20.0,80.0))),-(scene_R_1200.range(5.0,25.0)),scene_R_1200.range(0.7,1.2),$get6647(scene_S_1198,5.0),(f64(scene_R_1200.range(3.0,5.5)) * f64(((f64(0.6) + f64((f64(0.5) * f64(scene_k_1272))))))),0.0,0.0);}
{let scene_i_1282:f64=0.0;for(;(scene_i_1282 < f64((f64(2.0) + f64((f64(3.0) * f64(scene_k_1272))))));scene_i_1282++)scene_ps_1209.spawn(6.0,(f64((f64(scene_s_1270!.v_x) + f64((f64(scene_s_1270!.v_hook) * f64(0.8))))) + f64(scene_R_1200.range(-(3.0),3.0))),(f64(-(scene_s_1270!.v_h)) * f64(scene_R_1200.range(0.5,1.0))),scene_R_1200.range(-(10.0),10.0),-(scene_R_1200.range(5.0,20.0)),scene_R_1200.range(0.3,0.6),$get6648(scene_G_1196,3.0),scene_R_1200.range(0.8,2.0),scene_R_1200.range(0.0,0.12));}
{let scene_i_1284:f64=0.0;for(;(scene_i_1284 < f64(4.0));scene_i_1284++)scene_ps_1209.spawn(1.0,(f64(scene_s_1270!.v_x) + f64(scene_R_1200.range(-(3.0),3.0))),-(scene_R_1200.range(2.0,(f64(scene_s_1270!.v_h) * f64(0.6)))),scene_R_1200.range(-(20.0),20.0),-(scene_R_1200.range(30.0,70.0)),scene_R_1200.range(0.4,0.8),$get6649(scene_G_1196,3.0),0.7);}}
if(($logical6650=!(scene_s_1270!.v_down),$logical6650?(scene_t_1230 >= f64(scene_s_1270!.v_sink)):false)){(scene_s_1270!.v_down = true);
scene_chip_1232(scene_s_1270!.v_x,0.35,(f64(2.0) + f64(round((f64(2.0) * f64(scene_k_1272))))));
{let scene_i_1286:f64=0.0;for(;(scene_i_1286 < f64((f64(3.0) + f64((f64(3.0) * f64(scene_k_1272))))));scene_i_1286++)scene_ps_1209.spawn(5.0,(f64(scene_s_1270!.v_x) + f64(scene_R_1200.range((f64(-(scene_s_1270!.v_w)) / f64(2.0)),(f64(scene_s_1270!.v_w) / f64(2.0))))),-(scene_R_1200.range(0.0,3.0)),(f64(scene_R_1200.sign()) * f64(scene_R_1200.range(15.0,50.0))),-(scene_R_1200.range(2.0,10.0)),Math.min(scene_R_1200.range(0.4,0.7),(f64((f64(2.4) - f64(0.05))) - f64(scene_t_1230))),$get6651(scene_S_1198,5.0),scene_R_1200.range(2.0,4.0));}}
if(($logical6654=($logical6653=($logical6652=scene_s_1270!.v_up,$logical6652?!(scene_s_1270!.v_down):false),$logical6653?(scene_t_1230 > f64((f64(scene_s_1270!.v_at) + f64(0.2)))):false),$logical6654?scene_R_1200.chance((f64(0.05) * f64(scene_f_1268))):false))scene_ps_1209.spawn(6.0,(f64((f64(scene_s_1270!.v_x) + f64((f64(scene_s_1270!.v_lean) * f64(0.5))))) - f64((f64(scene_s_1270!.v_w) * f64(0.15)))),(f64(-(scene_s_1270!.v_h)) * f64(scene_R_1200.range(0.3,0.8))),0.0,-(3.0),scene_R_1200.range(0.25,0.45),$get6655(scene_C_1194,7.0),scene_R_1200.range(0.8,1.8));}}}
{let scene_i_1288:f64=(f64(scene_chips_1213.length) - f64(1.0));for(;(scene_i_1288 >= f64(0.0));scene_i_1288--){let scene_c_1290:Record4942|null=$get6656(scene_chips_1213,scene_i_1288);
if((((scene_c_1290!.v_life -= scene_dt_1266)) <= f64(0.0)))scene_chips_1213.splice(i32(scene_i_1288),i32(1.0));
(scene_c_1290!.v_vy += (f64(950.0) * f64(scene_dt_1266)));
(scene_c_1290!.v_x += (f64(scene_c_1290!.v_vx) * f64(scene_dt_1266)));
(scene_c_1290!.v_y += (f64(scene_c_1290!.v_vy) * f64(scene_dt_1266)));
(scene_c_1290!.v_a += (f64(scene_c_1290!.v_va) * f64(scene_dt_1266)));
if(($logical6657=(scene_c_1290!.v_y > f64(0.0)),$logical6657?(scene_c_1290!.v_vy > f64(0.0)):false))((scene_c_1290!.v_vy > f64(120.0))?((((((scene_c_1290!.v_y = 0.0)) , ((scene_c_1290!.v_vy *= -(0.3)))) , ((scene_c_1290!.v_vx *= 0.6))) , ((scene_c_1290!.v_va *= 0.5)))):((((scene_c_1290!.v_y = 0.0)) , ((scene_c_1290!.v_vy = (scene_c_1290!.v_vx = (scene_c_1290!.v_va = 0.0)))))));}}
scene_ps_1209.update(scene_dt_1266);
scene_lights_1211.update(scene_dt_1266);}
function scene_fn1293(scene_p_1294:Writer=changetype<Writer>(0)):void{let scene_run_1296:f64=(f64(ease_outCubic(clamp((f64(((f64(scene_t_1230) - f64(0.04)))) / f64(0.5))))) * f64(scene_reach_1228));let scene_fade_1298:f64=(f64(1.0) - f64(smooth(1.9,2.3,scene_t_1230)));
{let scene_x_1300:f64=-(2.0);for(;(scene_x_1300 <= f64(scene_run_1296));scene_x_1300++){let scene_hot_1302:f64=(f64(clamp((f64(1.0) - f64((f64(((f64(scene_run_1296) - f64(scene_x_1300)))) / f64(18.0)))))) * f64(((f64(1.0) - f64(smooth(0.6,1.2,scene_t_1230))))));let scene_h_1304:f64=rand(scene_x_1300,31.0);
scene_p_1294.dot(scene_x_1300,0.0,((scene_hot_1302 > f64(0.4))?$get6658(scene_G_1196,3.0):((scene_hot_1302 > f64(0.1))?$get6659(scene_G_1196,2.0):$get6660(scene_S_1198,0.0))),scene_fade_1298);
if((scene_h_1304 < f64(0.5)))scene_p_1294.dot(scene_x_1300,1.0,$get6661(scene_S_1198,1.0),(f64(scene_fade_1298) * f64(0.8)));
if((scene_h_1304 < f64(0.15)))scene_p_1294.dot(scene_x_1300,-(1.0),$get6662(scene_S_1198,4.0),scene_fade_1298);
if(($logical6663=(scene_hot_1302 > f64(0.3)),$logical6663?((f64(i32(i64(scene_x_1300))&i32(i64(3.0)))) == 0.0):false))scene_p_1294.glow(scene_x_1300,0.0,6.0,$get6664(scene_G_1196,2.0),(f64(0.3) * f64(scene_hot_1302)));}}
scene_ps_1209.draw(1);}
function scene_fn1307(scene_p_1308:Writer=changetype<Writer>(0)):void{{const $items6665=scene_list_1215;for(let $i6666:i32=0;$i6666<$items6665.length;$i6666++){let scene_s_1310:Record1102|null=$items6665[$i6666];{let scene_g_1312:f64=scene_grown_1249(scene_s_1310);let scene_k_1314:f64=scene_sunk_1256(scene_s_1310);
if(($logical6667=(scene_g_1312 <= f64(0.0)),$logical6667?true:(scene_k_1314 >= f64(1.0))))continue;
scene_thorn_1095(scene_p_1308,scene_s_1310,(f64(scene_s_1310!.v_h) * f64(scene_g_1312)),scene_C_1194,$object6668(((f64(scene_t_1230) - f64(scene_s_1310!.v_at)) < f64(0.035)),(f64((f64(scene_k_1314) * f64(scene_s_1310!.v_h))) * f64(1.05))));
if(((f64(scene_t_1230) - f64(scene_s_1310!.v_at)) < f64(0.3)))scene_p_1308.glow(scene_s_1310!.v_x,(f64((f64(-(scene_s_1310!.v_h)) * f64(0.5))) * f64(scene_g_1312)),(f64((f64(scene_s_1310!.v_h) * f64(0.6))) + f64(6.0)),$get6669(scene_G_1196,2.0),(f64(0.35) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1230) - f64(scene_s_1310!.v_at)))) / f64(0.3))))))));
let scene_lk_1316:f64=(f64(clamp((f64(((f64((f64(scene_t_1230) - f64(scene_s_1310!.v_at))) - f64(0.04)))) / f64(0.18)))) * f64(((f64(1.0) - f64(scene_k_1314)))));let scene_lw_1318:f64=(f64(scene_s_1310!.v_w) * f64(0.5));
if((scene_lk_1316 > f64(0.05))){const $items6670=[[-(1.0),-(2.5),1.0],[1.0,-(0.55),0.9],[-(1.0),-(1.9),0.7]];for(let $i6671:i32=0;$i6671<$items6670.length;$i6671++){const $bind6672:Array<f64>=$items6670[$i6671];let scene_sd_1321:f64=$bind6672[0];let scene_a0_1323:f64=$bind6672[1];let scene_sz_1325:f64=$bind6672[2];{let scene_la_1327:f64=(f64((f64(scene_a0_1323) + f64((f64((f64(scene_sd_1321) * f64(0.25))) * f64(((f64(1.0) - f64(scene_lk_1316)))))))) + f64((f64(sin((f64((f64(scene_t_1230) * f64(4.0))) + f64(scene_s_1310!.v_x)))) * f64(0.06))));let scene_L_1329:f64=(f64((f64(((f64(5.0) + f64((f64(scene_s_1310!.v_w) * f64(0.45)))))) * f64(scene_sz_1325))) * f64(scene_lk_1316));
shared_drawLeaf_840(scene_p_1308,(f64((f64(scene_s_1310!.v_x) + f64((f64(scene_sd_1321) * f64(scene_lw_1318))))) + f64((f64((f64(cos(scene_la_1327)) * f64(scene_L_1329))) * f64(0.5)))),(f64(-(1.0)) + f64((f64((f64(sin(scene_la_1327)) * f64(scene_L_1329))) * f64(0.5)))),scene_L_1329,(f64(1.4) + f64((f64((f64(scene_s_1310!.v_w) * f64(0.1))) * f64(scene_sz_1325)))),scene_la_1327,0.35,[$get6673(scene_G_1196,0.0),$get6674(scene_G_1196,1.0),$get6675(scene_G_1196,2.0),$get6676(scene_G_1196,3.0)]);}}}
scene_p_1308.glow(scene_s_1310!.v_x,-(2.0),(f64(scene_s_1310!.v_w) + f64(6.0)),$get6677(scene_G_1196,2.0),(f64(0.18) * f64(scene_lk_1316)));}}}
{const $items6678=scene_chips_1213;for(let $i6679:i32=0;$i6679<$items6678.length;$i6679++){let scene_c_1331:Record4942|null=$items6678[$i6679];shared_drawRock_838(scene_p_1308,scene_c_1331!.v_x,scene_c_1331!.v_y,scene_c_1331!.v_s,scene_c_1331!.v_a,scene_c_1331!.v_pts,scene_S_1198,Math.min(1.0,(f64(scene_c_1331!.v_life) / f64(0.25))));}}
scene_ps_1209.draw(0);
scene_lights_1211.draw();}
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
let support_PF_615:Record1904=$object6680(1.0,2.0,4.0);
let support_B_617:Record1916=$object6681(0.0,1.0,2.0);
let shared_LX_861:f64=-(0.6);let shared_LY_863:f64=-(0.8);
let shared_inPoly_865:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn871;
let shared_MASK_892:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_894:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_896:f64=400.0;let shared_RL_898:Float32Array=new Float32Array(i32(shared_ROWS_896));let shared_RR_900:Float32Array=new Float32Array(i32(shared_ROWS_896));let shared_RU_902:Float32Array=new Float32Array(i32(shared_ROWS_896));
let scene_RISE_1099:f64=0.11;let scene_SINK_1101:f64=0.36;
function $array6498(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6499():Record473{const r=new Record473();return r;}
function $get6501(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6502(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6504(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6508(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6509(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6510():Record514{const r=new Record514();return r;}
function $get6512(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6514(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6516(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6519(a0:f64):Record1827{const r=new Record1827();r.v_length=a0;return r;}
function $from6521(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6523(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6527(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6530(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6531(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6532():Record2747{const r=new Record2747();return r;}
function $array6533(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6546(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6548(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6553(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6554(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6555(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store6556(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get6557(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store6560(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get6564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6565(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6566(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6579(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6585(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6590(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6596(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6611(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6619(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6621(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6617(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4749{const r=new Record4749();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get6622(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6623(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6624(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6625(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6626(a0:f64):Record4786{const r=new Record4786();r.v_length=a0;return r;}
function $from6628(n:f64,cb:((a0:f64,a1:f64)=>Record1102|null)):Array<Record1102|null>{const out=new Array<Record1102|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get6629(a:Array<Record1102|null>,i:f64):Record1102|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1102>(0);}
function $object6630(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5043{const r=new Record5043();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object6631(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:bool,a9:bool):Record1102|null{const r=new Record1102();r.v_x=a0;r.v_h=a1;r.v_w=a2;r.v_lean=a3;r.v_hook=a4;r.v_at=a5;r.v_sink=a6;r.v_seed=a7;r.v_up=a8;r.has_v_up=true;r.v_down=a9;r.has_v_down=true;return r;}
function $object6632(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<Array<f64>>,a8:f64):Record4942|null{const r=new Record4942();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_va=a5;r.v_s=a6;r.v_pts=a7;r.v_life=a8;return r;}
function $get6637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6638(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6639(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6640(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6641(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6642(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6643(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6644(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6645(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6646(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6647(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6656(a:Array<Record4942|null>,i:f64):Record4942|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4942>(0);}
function $get6658(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6659(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6660(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6661(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6668(a0:bool,a1:f64):Record1105{const r=new Record1105();r.v_white=a0;r.has_v_white=true;r.v_base=a1;return r;}
function $get6669(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6673(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6674(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6675(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6676(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6677(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6680(a0:f64,a1:f64,a2:f64):Record1904{const r=new Record1904();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6681(a0:f64,a1:f64,a2:f64):Record1916{const r=new Record1916();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6683(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1961|null,a12:f64,a13:f64):Record1961|null{const r=new Record1961();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6685(a:Array<Record1961|null>,i:f64):Record1961|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1961>(0);}
function $array6692(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6694(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6697(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6699():Record1926{const r=new Record1926();return r;}
let savedFx:Record5043=changetype<Record5043>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1332();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_glow=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_soil=[f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35])))];o.v_count=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1097(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
