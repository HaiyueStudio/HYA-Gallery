// Native port of impacts/parry; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1521{v_length:f64=NaN;}
class Record2441{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2854{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record3044{v_gap:f64=NaN;v_dr:f64=NaN;v_a:f64=NaN;v_w:f64=NaN;}
class Record1032{v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record3230{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3330{v_length:f64=NaN;}
class Record3623{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1655|null>=changetype<Array<Record1655|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1620=$object4271()){(this.v_list = []);
(this.v_ground = ($nullish4272=support_opts_625.v_ground,($nullish4272==null?(support_fn628):$nullish4272)));}
add(support_b_635:Record1655|null=changetype<Record1655>(0)):void{let support_life_637:f64=($nullish4254=support_b_635!.v_life,(isNaN($nullish4254)?1.0:$nullish4254));
this.v_list.push($object4255(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1655|null=$get4257(this.v_list,support_i_649);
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
if(($logical4259=($logical4258=(support_b_651!.v_g <= f64(0.0)),$logical4258?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4259?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4260=(support_b_651!.v_bounce > f64(0.0)),$logical4260?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4261=this.v_list;for(let $i4262:i32=0;$i4262<$items4261.length;$i4262++){let support_b_663:Record1655|null=$items4261[$i4262];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4264(((($nullish4265=support_b_663!.v_ramp,($nullish4265==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4265))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4266(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4267(support_R_673,(f64(support_n_675) - f64(1.0))):$get4268(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4269(support_R_673,(f64(support_n_675) - f64(3.0))):$get4270(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1598{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1610{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1655{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1620{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4155:bool=false;
let $logical4164:f64=NaN;
let $logical4165:f64=NaN;
let $logical4184:bool=false;
let $nullish4192:f64=NaN;
let $nullish4193:f64=NaN;
let $logical4194:bool=false;
let $logical4195:bool=false;
let $logical4196:bool=false;
let $logical4197:bool=false;
let $logical4199:bool=false;
let $logical4201:bool=false;
let $logical4202:bool=false;
let $logical4206:bool=false;
let $logical4207:bool=false;
let $nullish4210:f64=NaN;
let $logical4234:bool=false;
let $nullish4254:f64=NaN;
let $logical4258:bool=false;
let $logical4259:bool=false;
let $logical4260:bool=false;
let $nullish4263:Array<f64>=changetype<Array<f64>>(0);
let $nullish4265:Array<f64>=changetype<Array<f64>>(0);
let $nullish4272:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_998:f64=NaN;
let scene_edges_976:Array<f64>=changetype<Array<f64>>(0);
let scene_segs_967:Array<Record3044>=changetype<Array<Record3044>>(0);
let scene_sp_963:Array<Record2854>=changetype<Array<Record2854>>(0);
let scene_lights_961:Lights=changetype<Lights>(0);
let scene_ps_959:Particles=changetype<Particles>(0);
let scene_Y_952:f64=NaN;
let scene_X_950:f64=NaN;
let scene_R_948:Rng=changetype<Rng>(0);
let scene_C_946:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4155=(numbers_t_415 <= f64(numbers_t0_416)),$logical4155?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4156((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4157()):Array<Array<f64>|null>{const $bind4158:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4158.v_jag)?0.22:$bind4158.v_jag);let shape_depth_485:f64=(isNaN($bind4158.v_depth)?5.0:$bind4158.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4159(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4161:Array<f64>|null=$get4160(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4161![0];let shape_ay_498:f64=$bind4161![1];const $bind4163:Array<f64>|null=$get4162(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4163![0];let shape_by_503:f64=$bind4163![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4167(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4164=shape_L_509,truth($logical4164)?$logical4164:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4165=shape_L_509,truth($logical4165)?$logical4165:1.0)))))) * f64(shape_off_511))))],$get4166(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4168()):Array<Array<Array<f64>|null>>{const $bind4169:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4169.v_count)?3.0:$bind4169.v_count);let shape_len_523:f64=(isNaN($bind4169.v_len)?20.0:$bind4169.v_len);let shape_jag_525:f64=(isNaN($bind4169.v_jag)?0.3:$bind4169.v_jag);let shape_spread_527:f64=(isNaN($bind4169.v_spread)?0.9:$bind4169.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4171:Array<f64>|null=$get4170(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4171![0];let shape_y_538:f64=$bind4171![1];const $bind4173:Array<f64>|null=$get4172(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4173![0];let shape_py_543:f64=$bind4173![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4174(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4179(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4181((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4182(support_R_707,(f64(support_n_709) - f64(2.0))):$get4183(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4184=(support_r_739 <= f64(0.0)),$logical4184?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4185((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4186(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4187(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4188(support_R_750,(f64(support_n_752) - f64(3.0))):$get4189(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2441=$object4190()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4191((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4192=support_opts_786.v_a,(isNaN($nullish4192)?1.0:$nullish4192));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4193=support_opts_786.v_glint,(isNaN($nullish4193)?-(1.0):$nullish4193));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4197=($logical4195=($logical4194=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4194?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4195?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4197?true:(($logical4196=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4196?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4198(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4199=(support_glint_805 >= f64(0.0)),$logical4199?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4200(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4202=($logical4201=(support_u_816 >= f64(0.0)),$logical4201?(support_u_816 <= f64(1.0)):false),$logical4202?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_star_836(shared_p_850:Writer=changetype<Writer>(0),shared_x_851:f64=NaN,shared_y_852:f64=NaN,shared_list_853:Array<Record2854>=changetype<Array<Record2854>>(0),shared_sc_854:f64=NaN,shared_th_855:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_864:f64=1.0,shared_heart_865:f64=2.4):void{const $bind4203:Array<f64>=$arg6;let shared_rim_857:f64=$bind4203[0];let shared_body_859:f64=$bind4203[1];let shared_inner_861:f64=$bind4203[2];let shared_core_863:f64=$bind4203[3];{let shared_pass_867:f64=0.0;for(;(shared_pass_867 < f64(3.0));shared_pass_867++){const $items4204=shared_list_853;for(let $i4205:i32=0;$i4205<$items4204.length;$i4205++){let shared_s_869:Record2854=$items4204[$i4205];{let shared_c_871:f64=cos(shared_s_869.v_a);let shared_sn_873:f64=sin(shared_s_869.v_a);let shared_L_875:f64=(f64(shared_s_869.v_len) * f64(shared_sc_854));
{let shared_d_877:f64=0.0;for(;(shared_d_877 <= f64(shared_L_875));(shared_d_877 += 0.5)){if(($logical4206=(shared_pass_867 == 2.0),$logical4206?(shared_d_877 > f64((f64(shared_L_875) * f64(0.55)))):false))break;
let shared_hw0_879:f64=(f64((f64((f64(shared_s_869.v_w) * f64(shared_th_855))) * f64(((f64(1.0) - f64((f64(shared_d_877) / f64(shared_L_875)))))))) * f64(Math.min(1.0,(f64(0.5) + f64((f64(shared_d_877) / f64(3.0)))))));
let shared_hw_881:f64=((shared_pass_867 == 0.0)?(f64(shared_hw0_879) + f64(0.8)):((shared_pass_867 == 1.0)?shared_hw0_879:(f64(shared_hw0_879) * f64(0.45))));
let shared_col_883:f64=((shared_pass_867 == 0.0)?shared_rim_857:((shared_pass_867 == 1.0)?(((shared_d_877 < f64((f64(shared_L_875) * f64(0.35))))?shared_inner_861:shared_body_859)):shared_core_863));
{let shared_o_885:f64=-(shared_hw_881);for(;(shared_o_885 <= f64(shared_hw_881));(shared_o_885 += 0.5))shared_p_850.dot((f64((f64(shared_x_851) + f64((f64(shared_c_871) * f64(shared_d_877))))) - f64((f64(shared_sn_873) * f64(shared_o_885)))),(f64((f64(shared_y_852) + f64((f64(shared_sn_873) * f64(shared_d_877))))) + f64((f64(shared_c_871) * f64(shared_o_885)))),shared_col_883,shared_a_864);}}}}}}}
let shared_r_887:f64=(f64((f64(shared_heart_865) * f64(shared_sc_854))) * f64(Math.sqrt(shared_th_855)));
shared_p_850.circle(shared_x_851,shared_y_852,(f64(shared_r_887) + f64(0.8)),shared_inner_861,shared_a_864);
shared_p_850.circle(shared_x_851,shared_y_852,shared_r_887,shared_core_863,shared_a_864);}
function shared_brokenRing_838(shared_p_902:Writer=changetype<Writer>(0),shared_x_903:f64=NaN,shared_y_904:f64=NaN,shared_r_905:f64=NaN,shared_th_906:f64=NaN,shared_segs_907:Array<Record3044>=changetype<Array<Record3044>>(0),shared_brk_908:f64=NaN,shared_c_909:f64=NaN,shared_c2_910:f64=shared_c_909,shared_k_911:f64=1.0,shared_sy_912:f64=1.0,shared_maxY_913:f64=Infinity):void{if(($logical4207=(shared_r_905 <= f64(0.0)),$logical4207?true:(shared_k_911 <= f64(0.0))))return;
let shared_full_915:f64=(f64(TAU) / f64(shared_segs_907.length));
{const $items4208=shared_segs_907;for(let $i4209:i32=0;$i4209<$items4208.length;$i4209++){let shared_s_917:Record3044=$items4208[$i4209];{let shared_span_919:f64=(f64((f64(shared_full_915) * f64(((f64(1.0) - f64((f64(shared_s_917.v_gap) * f64(shared_brk_908)))))))) + f64(0.02));let shared_rr_921:f64=(f64(shared_r_905) * f64(((f64(1.0) + f64((f64(shared_s_917.v_dr) * f64(shared_brk_908)))))));let shared_m_923:f64=Math.max(4.0,Math.ceil((f64((f64(shared_rr_921) * f64(shared_span_919))) * f64(1.8))));
{let shared_j_925:f64=0.0;for(;(shared_j_925 <= f64(shared_m_923));shared_j_925++){let shared_u_927:f64=(f64(shared_j_925) / f64(shared_m_923));let shared_ang_929:f64=(f64(shared_s_917.v_a) + f64((f64(((f64(shared_u_927) - f64(0.5)))) * f64(shared_span_919))));let shared_w_931:f64=Math.max(0.5,(f64((f64(shared_th_906) * f64((($nullish4210=shared_s_917.v_w,(isNaN($nullish4210)?1.0:$nullish4210)))))) * f64(((f64(1.0) - f64((f64(shared_brk_908) * f64(pow(Math.abs((f64((f64(2.0) * f64(shared_u_927))) - f64(1.0))),1.6)))))))));
let shared_ca_933:f64=cos(shared_ang_929);let shared_sa_935:f64=sin(shared_ang_929);
{let shared_o_937:f64=(f64(-(shared_w_931)) / f64(2.0));for(;(shared_o_937 <= f64((f64((f64(shared_w_931) / f64(2.0))) + f64(0.01))));(shared_o_937 += 0.5))if(((f64(shared_y_904) + f64((f64((f64(shared_sa_935) * f64(((f64(shared_rr_921) + f64(shared_o_937)))))) * f64(shared_sy_912)))) < f64(shared_maxY_913)))shared_p_902.dot((f64(shared_x_903) + f64((f64(shared_ca_933) * f64(((f64(shared_rr_921) + f64(shared_o_937))))))),(f64(shared_y_904) + f64((f64((f64(shared_sa_935) * f64(((f64(shared_rr_921) + f64(shared_o_937)))))) * f64(shared_sy_912)))),((shared_o_937 > f64(-(0.26)))?shared_c_909:shared_c2_910),shared_k_911);}}}}}}}
function scene_create_939(scene_o_944:Record1032=changetype<Record1032>(0)):Record3623{scene_C_946=fit(scene_o_944.v_palette,7.0);scene_R_948=new Rng(scene_o_944.v_seed);scene_X_950=0.0;scene_Y_952=-(scene_o_944.v_height);let scene_floor_954:((a0:f64)=>f64)=scene_fn957;
scene_ps_959=new Particles(scene_R_948,scene_floor_954,[$get4216(scene_C_946,4.0),$get4217(scene_C_946,4.0),$get4218(scene_C_946,3.0),$get4219(scene_C_946,2.0)],0);
scene_lights_961=new Lights();
scene_sp_963=[];
{let scene_i_965:f64=0.0;for(;(scene_i_965 < f64(8.0));scene_i_965++)scene_sp_963.push($object4220((f64((f64(((f64(scene_i_965) * f64(Math.PI)))) / f64(4.0))) + f64(scene_R_948.range(-(0.04),0.04))),(truth((f64(scene_i_965) % f64(2.0)))?scene_R_948.range(6.0,8.0):(((f64(scene_i_965) % f64(4.0)) == 0.0)?scene_R_948.range(19.0,22.0):scene_R_948.range(14.0,17.0))),(truth((f64(scene_i_965) % f64(2.0)))?1.2:2.2)));}
scene_segs_967=$from4224(6.0,scene_fn972);
scene_edges_976=[(f64(-(0.62)) + f64(scene_R_948.range(-(0.08),0.08))),(f64((f64(Math.PI) + f64(0.62))) + f64(scene_R_948.range(-(0.08),0.08)))];
scene_lights_961.add(scene_X_950,scene_Y_952,60.0,$get4225(scene_C_946,4.0),0.65,0.4);
scene_lights_961.add(scene_X_950,scene_Y_952,22.0,WHITE,0.8,0.08);
{let scene_i_978:f64=0.0;for(;(scene_i_978 < f64(24.0));scene_i_978++){let scene_s_980:f64=(truth((f64(scene_i_978) % f64(2.0)))?1.0:-(1.0));let scene_a_982:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_s_980) * f64(scene_R_948.range(0.3,1.3)))));let scene_v_984:f64=scene_R_948.range(130.0,290.0);
scene_ps_959.spawn(0.0,(f64(scene_X_950) + f64((f64(scene_s_980) * f64(scene_R_948.range(1.0,3.0))))),scene_Y_952,(f64(cos(scene_a_982)) * f64(scene_v_984)),(f64(sin(scene_a_982)) * f64(scene_v_984)),scene_R_948.range(0.45,0.85),WHITE,1.0,((scene_i_978 > f64(17.0))?scene_R_948.range(0.02,0.07):0.0));}}
{let scene_i_986:f64=0.0;for(;(scene_i_986 < f64(8.0));scene_i_986++){let scene_a_988:f64=scene_R_948.range(0.0,TAU);let scene_v_990:f64=scene_R_948.range(40.0,110.0);
scene_ps_959.spawn(1.0,scene_X_950,scene_Y_952,(f64(cos(scene_a_988)) * f64(scene_v_990)),(f64((f64(sin(scene_a_988)) * f64(scene_v_990))) - f64(20.0)),scene_R_948.range(0.3,0.55),[$get4228(scene_C_946,5.0),$get4229(scene_C_946,6.0)][i32(Math.floor(scene_R_948.next()*[$get4230(scene_C_946,5.0),$get4231(scene_C_946,6.0)].length))],0.6,scene_R_948.range(0.0,0.04));}}
{let scene_i_992:f64=0.0;for(;(scene_i_992 < f64(3.0));scene_i_992++){let scene_a_994:f64=scene_R_948.range(0.0,TAU);let scene_d_996:f64=scene_R_948.range(12.0,26.0);
scene_ps_959.spawn(6.0,(f64(scene_X_950) + f64((f64(cos(scene_a_994)) * f64(scene_d_996)))),(f64(scene_Y_952) + f64((f64(sin(scene_a_994)) * f64(scene_d_996)))),0.0,-(3.0),scene_R_948.range(0.22,0.34),WHITE,scene_R_948.range(1.6,2.6),scene_R_948.range(0.1,0.3));}}
scene_t_998=0.0;
return $object4232(scene_fn1002,scene_fn1006);
return changetype<Record3623>(0);}
function scene_fn957($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn972(scene___973:f64=NaN,scene_i_974:f64=NaN):Record3044{return ($object4233((f64((f64(((f64(scene_i_974) / f64(6.0)))) * f64(TAU))) + f64(scene_R_948.range(-(0.1),0.1))),scene_R_948.range(0.55,0.8),scene_R_948.range(0.1,0.35)));
return changetype<Record3044>(0);}
function scene_fn1002(scene_dt_1003:f64=NaN):void{(scene_t_998 += scene_dt_1003);
scene_ps_959.update(scene_dt_1003);
scene_lights_961.update(scene_dt_1003);}
function scene_fn1006(scene_p_1007:Writer=changetype<Writer>(0)):void{let scene_u_1009:f64=(f64(((f64(scene_t_998) - f64(0.03)))) / f64(0.36));
if(($logical4234=(scene_u_1009 >= f64(0.0)),$logical4234?(scene_u_1009 < f64(1.0)):false)){let scene_r_1011:f64=(f64(8.0) + f64((f64(24.0) * f64(ease_outCubic(scene_u_1009)))));let scene_brk_1013:f64=smooth(0.15,0.6,scene_u_1009);let scene_i_1015:f64=((scene_u_1009 < f64(0.15))?6.0:((scene_u_1009 < f64(0.35))?5.0:((scene_u_1009 < f64(0.6))?4.0:3.0)));
shared_brokenRing_838(scene_p_1007,scene_X_950,scene_Y_952,scene_r_1011,Math.max(1.0,(f64(2.6) * f64(pow((f64(1.0) - f64(scene_u_1009)),1.2)))),scene_segs_967,scene_brk_1013,$get4235(scene_C_946,scene_i_1015),$get4236(scene_C_946,Math.max(2.0,(f64(scene_i_1015) - f64(2.0)))),((scene_u_1009 < f64(0.6))?1.0:(f64(((f64(1.0) - f64(scene_u_1009)))) / f64(0.4))),1.0,0.0);
if((scene_u_1009 < f64(0.5)))scene_p_1007.glowRing(scene_X_950,scene_Y_952,scene_r_1011,5.0,$get4237(scene_C_946,4.0),(f64(0.3) * f64(((f64(1.0) - f64((f64(scene_u_1009) / f64(0.5))))))));}
scene_ps_959.draw();
if((scene_t_998 < f64(0.058))){const $items4238=scene_edges_976;for(let $i4239:i32=0;$i4239<$items4238.length;$i4239++){let scene_a_1017:f64=$items4238[$i4239];{let scene_ca_1019:f64=cos(scene_a_1017);let scene_sa_1021:f64=sin(scene_a_1017);let scene_L_1023:f64=((scene_t_998 < f64(0.025))?26.0:32.0);let scene_k_1025:f64=((scene_t_998 < f64(0.025))?1.0:0.6);
{let scene_d_1027:f64=-(scene_L_1023);for(;(scene_d_1027 <= f64(scene_L_1023));(scene_d_1027 += 0.5)){let scene_q_1029:f64=(f64(Math.abs(scene_d_1027)) / f64(scene_L_1023));
scene_p_1007.dot((f64(scene_X_950) + f64((f64(scene_ca_1019) * f64(scene_d_1027)))),(f64(scene_Y_952) + f64((f64(scene_sa_1021) * f64(scene_d_1027)))),((scene_q_1029 < f64(0.4))?WHITE:((scene_q_1029 < f64(0.75))?$get4240(scene_C_946,5.0):$get4241(scene_C_946,4.0))),((scene_q_1029 < f64(0.6))?1.0:(f64(scene_k_1025) * f64(((f64(1.3) - f64(scene_q_1029)))))));}}
scene_p_1007.glowLine((f64(scene_X_950) - f64((f64(scene_ca_1019) * f64(scene_L_1023)))),(f64(scene_Y_952) - f64((f64(scene_sa_1021) * f64(scene_L_1023)))),(f64(scene_X_950) + f64((f64(scene_ca_1019) * f64(scene_L_1023)))),(f64(scene_Y_952) + f64((f64(scene_sa_1021) * f64(scene_L_1023)))),4.0,$get4242(scene_C_946,5.0),(f64(0.35) * f64(scene_k_1025)));}}}
if((scene_t_998 < f64(0.025)))shared_star_836(scene_p_1007,scene_X_950,scene_Y_952,scene_sp_963,1.0,1.0,[$get4243(scene_C_946,4.0),WHITE,WHITE,WHITE],1.0,2.6);else if((scene_t_998 < f64(0.058)))shared_star_836(scene_p_1007,scene_X_950,scene_Y_952,scene_sp_963,1.25,0.65,[$get4244(scene_C_946,2.0),$get4245(scene_C_946,5.0),$get4246(scene_C_946,6.0),WHITE],1.0,2.6);else if((scene_t_998 < f64(0.092)))shared_star_836(scene_p_1007,scene_X_950,scene_Y_952,scene_sp_963,1.4,0.3,[$get4247(scene_C_946,2.0),$get4248(scene_C_946,4.0),$get4249(scene_C_946,5.0),$get4250(scene_C_946,6.0)],1.0,2.0);
let scene_pop_1031:f64=exp((f64(-(scene_t_998)) / f64(0.05)));
if((scene_pop_1031 > f64(0.02))){scene_p_1007.glow(scene_X_950,scene_Y_952,30.0,$get4251(scene_C_946,4.0),(f64(0.5) * f64(scene_pop_1031)));
scene_p_1007.glow(scene_X_950,scene_Y_952,10.0,WHITE,(f64(0.4) * f64(scene_pop_1031)));}
scene_lights_961.draw();}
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
let support_PF_615:Record1598=$object4252(1.0,2.0,4.0);
let support_B_617:Record1610=$object4253(0.0,1.0,2.0);
function $array4156(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4157():Record473{const r=new Record473();return r;}
function $get4159(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4160(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4162(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4166(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4167(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4168():Record514{const r=new Record514();return r;}
function $get4170(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4172(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4174(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4177(a0:f64):Record1521{const r=new Record1521();r.v_length=a0;return r;}
function $from4179(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4181(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4182(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4183(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4185(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4190():Record2441{const r=new Record2441();return r;}
function $array4191(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4198(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4212(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4213(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4214(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4215(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4211(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3230{const r=new Record3230();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4217(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4218(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4219(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4220(a0:f64,a1:f64,a2:f64):Record2854{const r=new Record2854();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object4222(a0:f64):Record3330{const r=new Record3330();r.v_length=a0;return r;}
function $from4224(n:f64,cb:((a0:f64,a1:f64)=>Record3044)):Array<Record3044>{const out=new Array<Record3044>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get4225(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4226(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4227(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4228(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4229(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4230(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4231(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4232(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3623{const r=new Record3623();r.v_update=a0;r.v_draw=a1;return r;}
function $object4233(a0:f64,a1:f64,a2:f64):Record3044{const r=new Record3044();r.v_a=a0;r.v_gap=a1;r.v_dr=a2;return r;}
function $get4235(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4236(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4237(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4240(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4241(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4242(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4243(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4244(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4245(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4246(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4247(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4248(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4249(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4250(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4251(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4252(a0:f64,a1:f64,a2:f64):Record1598{const r=new Record1598();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4253(a0:f64,a1:f64,a2:f64):Record1610{const r=new Record1610();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4255(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1655|null,a12:f64,a13:f64):Record1655|null{const r=new Record1655();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4257(a:Array<Record1655|null>,i:f64):Record1655|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1655>(0);}
function $array4264(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4266(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4269(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4270(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4271():Record1620{const r=new Record1620();return r;}
let savedFx:Record3623=changetype<Record3623>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1032();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_939(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
