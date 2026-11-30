// Native port of impacts/shield-block; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1561{v_length:f64=NaN;}
class Record2481{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record842{v_len:Array<f64>=changetype<Array<f64>>(0);v_w:Array<f64>=changetype<Array<f64>>(0);v_fwd:f64=NaN;v_back:f64=NaN;v_jag:f64=NaN;v_jit:f64=NaN;}
class Record2904{v_length:f64=NaN;}
class Record3019{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record1070{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3256{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3879{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1695|null>=changetype<Array<Record1695|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1660=$object4427()){(this.v_list = []);
(this.v_ground = ($nullish4428=support_opts_625.v_ground,($nullish4428==null?(support_fn628):$nullish4428)));}
add(support_b_635:Record1695|null=changetype<Record1695>(0)):void{let support_life_637:f64=($nullish4410=support_b_635!.v_life,(isNaN($nullish4410)?1.0:$nullish4410));
this.v_list.push($object4411(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1695|null=$get4413(this.v_list,support_i_649);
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
if(($logical4415=($logical4414=(support_b_651!.v_g <= f64(0.0)),$logical4414?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4415?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4416=(support_b_651!.v_bounce > f64(0.0)),$logical4416?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4417=this.v_list;for(let $i4418:i32=0;$i4418<$items4417.length;$i4418++){let support_b_663:Record1695|null=$items4417[$i4418];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4420(((($nullish4421=support_b_663!.v_ramp,($nullish4421==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4421))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4422(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4423(support_R_673,(f64(support_n_675) - f64(1.0))):$get4424(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4425(support_R_673,(f64(support_n_675) - f64(3.0))):$get4426(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1638{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1650{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record3199{v_lon:f64=NaN;v_lat:f64=NaN;}
class Record1695{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1660{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4306:bool=false;
let $logical4315:f64=NaN;
let $logical4316:f64=NaN;
let $logical4335:bool=false;
let $nullish4343:f64=NaN;
let $nullish4344:f64=NaN;
let $logical4345:bool=false;
let $logical4346:bool=false;
let $logical4347:bool=false;
let $logical4348:bool=false;
let $logical4350:bool=false;
let $logical4352:bool=false;
let $logical4353:bool=false;
let $logical4367:bool=false;
let $logical4373:bool=false;
let $logical4374:bool=false;
let $logical4378:bool=false;
let $logical4380:bool=false;
let $logical4382:bool=false;
let $logical4383:bool=false;
let $logical4384:bool=false;
let $logical4389:bool=false;
let $logical4393:bool=false;
let $logical4394:bool=false;
let $nullish4410:f64=NaN;
let $logical4414:bool=false;
let $logical4415:bool=false;
let $logical4416:bool=false;
let $nullish4419:Array<f64>=changetype<Array<f64>>(0);
let $nullish4421:Array<f64>=changetype<Array<f64>>(0);
let $nullish4428:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_dome_984:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_t_982:f64=NaN;
let scene_sp_972:Array<Record3019>=changetype<Array<Record3019>>(0);
let scene_hy_970:f64=NaN;
let scene_hx_968:f64=NaN;
let scene_lights_965:Lights=changetype<Lights>(0);
let scene_ps_963:Particles=changetype<Particles>(0);
let scene_R_956:Rng=changetype<Rng>(0);
let scene_S_954:Array<f64>=changetype<Array<f64>>(0);
let scene_C_952:Array<f64>=changetype<Array<f64>>(0);
let shared_jit_860:f64=NaN;
let shared_jag_858:f64=NaN;
let shared_back_856:f64=NaN;
let shared_fwd_854:f64=NaN;
let shared_w_852:Array<f64>=changetype<Array<f64>>(0);
let shared_len_850:Array<f64>=changetype<Array<f64>>(0);
let shared_aim_848:f64=NaN;
let shared_n_847:f64=NaN;
let shared_R_846:Rng=changetype<Rng>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4306=(numbers_t_415 <= f64(numbers_t0_416)),$logical4306?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4307((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4308()):Array<Array<f64>|null>{const $bind4309:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4309.v_jag)?0.22:$bind4309.v_jag);let shape_depth_485:f64=(isNaN($bind4309.v_depth)?5.0:$bind4309.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4310(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4312:Array<f64>|null=$get4311(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4312![0];let shape_ay_498:f64=$bind4312![1];const $bind4314:Array<f64>|null=$get4313(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4314![0];let shape_by_503:f64=$bind4314![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4318(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4315=shape_L_509,truth($logical4315)?$logical4315:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4316=shape_L_509,truth($logical4316)?$logical4316:1.0)))))) * f64(shape_off_511))))],$get4317(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4319()):Array<Array<Array<f64>|null>>{const $bind4320:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4320.v_count)?3.0:$bind4320.v_count);let shape_len_523:f64=(isNaN($bind4320.v_len)?20.0:$bind4320.v_len);let shape_jag_525:f64=(isNaN($bind4320.v_jag)?0.3:$bind4320.v_jag);let shape_spread_527:f64=(isNaN($bind4320.v_spread)?0.9:$bind4320.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4322:Array<f64>|null=$get4321(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4322![0];let shape_y_538:f64=$bind4322![1];const $bind4324:Array<f64>|null=$get4323(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4324![0];let shape_py_543:f64=$bind4324![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4325(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4330(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4332((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4333(support_R_707,(f64(support_n_709) - f64(2.0))):$get4334(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4335=(support_r_739 <= f64(0.0)),$logical4335?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4336((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4337(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4338(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4339(support_R_750,(f64(support_n_752) - f64(3.0))):$get4340(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2481=$object4341()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4342((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4343=support_opts_786.v_a,(isNaN($nullish4343)?1.0:$nullish4343));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4344=support_opts_786.v_glint,(isNaN($nullish4344)?-(1.0):$nullish4344));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4348=($logical4346=($logical4345=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4345?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4346?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4348?true:(($logical4347=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4347?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4349(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4350=(support_glint_805 >= f64(0.0)),$logical4350?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4351(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4353=($logical4352=(support_u_816 >= f64(0.0)),$logical4352?(support_u_816 <= f64(1.0)):false),$logical4353?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spikes_836($arg0:Rng=changetype<Rng>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:Record842=$object4354()):Array<Record3019>{shared_R_846=$arg0;shared_n_847=$arg1;shared_aim_848=$arg2;const $bind4355:Record842=$arg3;shared_len_850=($bind4355.v_len==null?[7.0,10.0]:$bind4355.v_len);shared_w_852=($bind4355.v_w==null?[1.5,2.1]:$bind4355.v_w);shared_fwd_854=(isNaN($bind4355.v_fwd)?1.8:$bind4355.v_fwd);shared_back_856=(isNaN($bind4355.v_back)?0.6:$bind4355.v_back);shared_jag_858=(isNaN($bind4355.v_jag)?1.0:$bind4355.v_jag);shared_jit_860=(isNaN($bind4355.v_jit)?0.18:$bind4355.v_jit);return $from4358(shared_n_847,shared_fn865);
return changetype<Array<Record3019>>(0);}
function shared_fn865(shared___866:f64=NaN,shared_i_867:f64=NaN):Record3019{let shared_a_869:f64=(f64((f64(shared_aim_848) + f64((f64(((f64(shared_i_867) / f64(shared_n_847)))) * f64(TAU))))) + f64(shared_R_846.range(-(shared_jit_860),shared_jit_860)));let shared_cb_871:f64=cos((f64(shared_a_869) - f64(shared_aim_848)));
let shared_L_873:f64=(f64((f64(shared_R_846.range($get4359(shared_len_850,0.0),$get4360(shared_len_850,1.0))) * f64(((f64((f64(1.0) + f64((f64(shared_fwd_854) * f64(pow(Math.max(0.0,shared_cb_871),3.0)))))) + f64((f64(shared_back_856) * f64(pow(Math.max(0.0,-(shared_cb_871)),3.0))))))))) * f64(((truth((f64(shared_i_867) % f64(2.0)))?shared_jag_858:1.0))));
return $object4361(shared_a_869,shared_L_873,(f64(shared_R_846.range($get4362(shared_w_852,0.0),$get4363(shared_w_852,1.0))) * f64(((truth((f64(shared_i_867) % f64(2.0)))?Math.sqrt(shared_jag_858):1.0)))));
return changetype<Record3019>(0);}
function shared_star_838(shared_p_885:Writer=changetype<Writer>(0),shared_x_886:f64=NaN,shared_y_887:f64=NaN,shared_list_888:Array<Record3019>=changetype<Array<Record3019>>(0),shared_sc_889:f64=NaN,shared_th_890:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_899:f64=1.0,shared_heart_900:f64=2.4):void{const $bind4364:Array<f64>=$arg6;let shared_rim_892:f64=$bind4364[0];let shared_body_894:f64=$bind4364[1];let shared_inner_896:f64=$bind4364[2];let shared_core_898:f64=$bind4364[3];{let shared_pass_902:f64=0.0;for(;(shared_pass_902 < f64(3.0));shared_pass_902++){const $items4365=shared_list_888;for(let $i4366:i32=0;$i4366<$items4365.length;$i4366++){let shared_s_904:Record3019=$items4365[$i4366];{let shared_c_906:f64=cos(shared_s_904.v_a);let shared_sn_908:f64=sin(shared_s_904.v_a);let shared_L_910:f64=(f64(shared_s_904.v_len) * f64(shared_sc_889));
{let shared_d_912:f64=0.0;for(;(shared_d_912 <= f64(shared_L_910));(shared_d_912 += 0.5)){if(($logical4367=(shared_pass_902 == 2.0),$logical4367?(shared_d_912 > f64((f64(shared_L_910) * f64(0.55)))):false))break;
let shared_hw0_914:f64=(f64((f64((f64(shared_s_904.v_w) * f64(shared_th_890))) * f64(((f64(1.0) - f64((f64(shared_d_912) / f64(shared_L_910)))))))) * f64(Math.min(1.0,(f64(0.5) + f64((f64(shared_d_912) / f64(3.0)))))));
let shared_hw_916:f64=((shared_pass_902 == 0.0)?(f64(shared_hw0_914) + f64(0.8)):((shared_pass_902 == 1.0)?shared_hw0_914:(f64(shared_hw0_914) * f64(0.45))));
let shared_col_918:f64=((shared_pass_902 == 0.0)?shared_rim_892:((shared_pass_902 == 1.0)?(((shared_d_912 < f64((f64(shared_L_910) * f64(0.35))))?shared_inner_896:shared_body_894)):shared_core_898));
{let shared_o_920:f64=-(shared_hw_916);for(;(shared_o_920 <= f64(shared_hw_916));(shared_o_920 += 0.5))shared_p_885.dot((f64((f64(shared_x_886) + f64((f64(shared_c_906) * f64(shared_d_912))))) - f64((f64(shared_sn_908) * f64(shared_o_920)))),(f64((f64(shared_y_887) + f64((f64(shared_sn_908) * f64(shared_d_912))))) + f64((f64(shared_c_906) * f64(shared_o_920)))),shared_col_918,shared_a_899);}}}}}}}
let shared_r_922:f64=(f64((f64(shared_heart_900) * f64(shared_sc_889))) * f64(Math.sqrt(shared_th_890)));
shared_p_885.circle(shared_x_886,shared_y_887,(f64(shared_r_922) + f64(0.8)),shared_inner_896,shared_a_899);
shared_p_885.circle(shared_x_886,shared_y_887,shared_r_922,shared_core_898,shared_a_899);}
function scene_fn943(scene_lon_944:f64=NaN,scene_lat_945:f64=NaN):Array<f64>{return [(f64(scene_CX_926) + f64((f64((f64(scene_RX_928) * f64(cos(scene_lat_945)))) * f64(sin(scene_lon_944))))),(f64(-(scene_RY_930)) * f64(sin(scene_lat_945)))];
return changetype<Array<f64>>(0);}
function scene_create_924(scene_o_950:Record1070=changetype<Record1070>(0)):Record3879{scene_C_952=fit(scene_o_950.v_palette,8.0);scene_S_954=fit(scene_o_950.v_sparks,4.0);scene_R_956=new Rng(scene_o_950.v_seed);let scene_floor_958:((a0:f64)=>f64)=scene_fn961;
scene_ps_963=new Particles(scene_R_956,scene_floor_958,scene_S_954,0);
scene_lights_965=new Lights();
const $bind4369:Array<f64>=scene_onDome_938(scene_HIT_934.v_lon,scene_HIT_934.v_lat);scene_hx_968=$bind4369[0];scene_hy_970=$bind4369[1];scene_sp_972=shared_spikes_836(scene_R_956,8.0,0.2,$object4370([5.0,8.0],[1.4,1.9],1.2,0.3));
scene_lights_965.add(scene_hx_968,scene_hy_970,40.0,$get4371(scene_S_954,1.0),0.7,0.2);
scene_lights_965.add(scene_hx_968,scene_hy_970,12.0,WHITE,0.7,0.06);
let scene_nA_974:f64=atan2((f64(-(sin(scene_HIT_934.v_lat))) / f64(scene_RY_930)),(f64(((f64(cos(scene_HIT_934.v_lat)) * f64(sin(scene_HIT_934.v_lon))))) / f64(scene_RX_928)));
{let scene_i_976:f64=0.0;for(;(scene_i_976 < f64(14.0));scene_i_976++){let scene_a_978:f64=(f64(scene_nA_974) + f64(scene_R_956.range(-(1.2),0.9)));let scene_v_980:f64=scene_R_956.range(130.0,300.0);
scene_ps_963.spawn(0.0,(f64(scene_hx_968) + f64(1.0)),scene_hy_970,(f64(cos(scene_a_978)) * f64(scene_v_980)),(f64((f64(sin(scene_a_978)) * f64(scene_v_980))) - f64(30.0)),scene_R_956.range(0.15,0.42),WHITE,1.0,((scene_i_976 > f64(10.0))?scene_R_956.range(0.01,0.04):0.0));}}
scene_t_982=0.0;
scene_dome_984=scene_fn988;
return $object4372(scene_fn1047,scene_fn1060,scene_fn1064);
return changetype<Record3879>(0);}
function scene_fn961($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn988(scene_p_989:Writer=changetype<Writer>(0),scene_back_990:bool=false):void{let scene_fade_992:f64=(f64(1.0) - f64(smooth((f64(scene_GONE_936) + f64(0.35)),(f64(scene_GONE_936) + f64(0.55)),scene_t_982)));
if((scene_fade_992 <= f64(0.0)))return;
{let scene_y_994:f64=(f64(-(scene_RY_930)) - f64(1.0));for(;(scene_y_994 < f64(0.0));scene_y_994++){let scene_x_996:f64=scene_CX_926;for(;(scene_x_996 <= f64((f64((f64(scene_CX_926) + f64(scene_RX_928))) + f64(1.0))));scene_x_996++){let scene_u_998:f64=(f64(((f64((f64(scene_x_996) + f64(0.5))) - f64(scene_CX_926)))) / f64(scene_RX_928));let scene_v_1000:f64=(f64(-(((f64(scene_y_994) + f64(0.5))))) / f64(scene_RY_930));let scene_q_1002:f64=(f64((f64(scene_u_998) * f64(scene_u_998))) + f64((f64(scene_v_1000) * f64(scene_v_1000))));
if(($logical4374=($logical4373=(scene_q_1002 > f64(1.0)),$logical4373?true:(scene_u_998 < f64(0.0))),$logical4374?true:(scene_v_1000 < f64(0.0))))continue;
let scene_z_1004:f64=(f64(Math.sqrt((f64(1.0) - f64(scene_q_1002)))) * f64(((scene_back_990?-(1.0):1.0))));let scene_lon_1006:f64=atan2(scene_u_998,scene_z_1004);let scene_lat_1008:f64=Math.asin(clamp(scene_v_1000));
let scene_a_1010:f64=(f64(((f64(scene_lon_1006) + f64(scene_lat_1008)))) * f64(scene_GRID_932));let scene_b_1012:f64=(f64(((f64(scene_lon_1006) - f64(scene_lat_1008)))) * f64(scene_GRID_932));let scene_fa_1014:f64=(f64(scene_a_1010) - f64(Math.floor(scene_a_1010)));let scene_fb_1016:f64=(f64(scene_b_1012) - f64(Math.floor(scene_b_1012)));
let scene_cell_1018:f64=rand(Math.floor(scene_a_1010),Math.floor(scene_b_1012),31.0);let scene_line_1020:bool=(Math.min(Math.min(Math.min(scene_fa_1014,(f64(1.0) - f64(scene_fa_1014))),scene_fb_1016),(f64(1.0) - f64(scene_fb_1016))) < f64(0.13));
let scene_gone_1022:f64=(f64(scene_GONE_936) + f64((f64(scene_cell_1018) * f64(0.35))));
if((scene_t_982 > f64(scene_gone_1022)))continue;
let scene_d_1024:f64=Math.acos(clamp((f64((f64((f64(cos(scene_lat_1008)) * f64(cos(scene_HIT_934.v_lat)))) * f64(cos((f64(scene_lon_1006) - f64(scene_HIT_934.v_lon)))))) + f64((f64(sin(scene_lat_1008)) * f64(sin(scene_HIT_934.v_lat))))),-(1.0),1.0));
let scene_hit_1026:f64=0.0;
{const $items4375=[[0.0,1.0],[0.12,0.55]];for(let $i4376:i32=0;$i4376<$items4375.length;$i4376++){const $bind4377:Array<f64>=$items4375[$i4376];let scene_t0_1029:f64=$bind4377[0];let scene_k0_1031:f64=$bind4377[1];{let scene_k_1033:f64=(f64(scene_t_982) - f64(scene_t0_1029));let scene_front_1035:f64=(f64(scene_k_1033) * f64(3.6));
if(($logical4378=(scene_k_1033 < f64(0.0)),$logical4378?true:(scene_k_1033 > f64(0.55))))continue;
if((Math.abs((f64(scene_d_1024) - f64(scene_front_1035))) < f64(0.2)))(scene_hit_1026 = Math.max(scene_hit_1026,(f64(scene_k0_1031) * f64(((f64(1.0) - f64((f64(scene_k_1033) / f64(0.55)))))))));else if((scene_d_1024 < f64(scene_front_1035)))(scene_hit_1026 = Math.max(scene_hit_1026,(f64((f64(0.3) * f64(scene_k0_1031))) * f64(((f64(1.0) - f64((f64(scene_k_1033) / f64(0.55)))))))));}}}
let scene_rim_1037:f64=(f64(1.0) - f64(Math.abs(scene_z_1004)));let scene_flash_1039:bool=(scene_t_982 < f64(0.05));let scene_blink_1041:bool=(scene_t_982 > f64((f64(scene_gone_1022) - f64(0.06))));let scene_sheen_1043:bool=(Math.abs((f64((f64(((f64((f64(((f64((f64((f64(scene_lat_1008) * f64(0.8))) - f64((f64(scene_lon_1006) * f64(0.3))))) - f64((f64(scene_t_982) * f64(1.6)))))) % f64(1.0))) + f64(1.0)))) % f64(1.0))) - f64(0.5))) < f64(0.05));
if(scene_back_990){if(scene_line_1020)scene_p_989.dot(scene_x_996,scene_y_994,$get4379(scene_C_952,3.0),(f64(0.5) * f64(scene_fade_992)));
continue;}
if((scene_q_1002 > f64(0.9)))scene_p_989.dot(scene_x_996,scene_y_994,(($logical4380=scene_flash_1039,$logical4380?true:(scene_hit_1026 > f64(0.5)))?WHITE:$get4381(scene_C_952,6.0)),scene_fade_992);else if(scene_line_1020)scene_p_989.dot(scene_x_996,scene_y_994,(($logical4383=($logical4382=scene_flash_1039,$logical4382?true:scene_blink_1041),$logical4383?true:(scene_hit_1026 > f64(0.5)))?WHITE:(($logical4384=(scene_hit_1026 > f64(0.2)),$logical4384?true:scene_sheen_1043)?$get4385(scene_C_952,6.0):((scene_rim_1037 > f64(0.7))?$get4386(scene_C_952,5.0):((scene_rim_1037 > f64(0.35))?$get4387(scene_C_952,4.0):$get4388(scene_C_952,3.0))))),scene_fade_992);else scene_p_989.blend(scene_x_996,scene_y_994,(($logical4389=scene_flash_1039,$logical4389?true:(scene_hit_1026 > f64(0.35)))?$get4390(scene_C_952,6.0):$get4391(scene_C_952,3.0)),(f64(scene_fade_992) * f64(Math.min(0.85,(f64(((scene_flash_1039?0.35:(f64(0.1) + f64((f64((f64(0.25) * f64(scene_rim_1037))) * f64(scene_rim_1037))))))) + f64((f64(scene_hit_1026) * f64(0.65))))))));
if(((f64(i32(i64(((f64((f64(scene_x_996) * f64(7.0))) + f64((f64(scene_y_994) * f64(3.0)))))))&i32(i64(15.0)))) == 0.0))scene_p_989.light(scene_x_996,scene_y_994,$get4392(scene_C_952,4.0),(f64(0.15) + f64((f64(0.5) * f64(scene_hit_1026)))));}}}}
function scene_fn1047(scene_dt_1048:f64=NaN):void{(scene_t_982 += scene_dt_1048);
if(($logical4394=($logical4393=(scene_t_982 > f64(scene_GONE_936)),$logical4393?(scene_t_982 < f64((f64(scene_GONE_936) + f64(0.38)))):false),$logical4394?scene_R_956.chance(0.5):false)){let scene_lon_1050:f64=scene_R_956.range(0.0,(f64(Math.PI) / f64(2.0)));let scene_lat_1052:f64=scene_R_956.range(0.05,1.4);const $bind4395:Array<f64>=scene_onDome_938(scene_lon_1050,scene_lat_1052);let scene_x_1055:f64=$bind4395[0];let scene_y_1057:f64=$bind4395[1];
scene_ps_963.spawn(6.0,scene_x_1055,scene_y_1057,scene_R_956.range(-(10.0),10.0),-(scene_R_956.range(10.0,40.0)),scene_R_956.range(0.2,0.36),(scene_R_956.chance(0.5)?$get4396(scene_C_952,6.0):$get4397(scene_C_952,5.0)),scene_R_956.range(0.6,1.4));}
scene_ps_963.update(scene_dt_1048);
scene_lights_965.update(scene_dt_1048);}
function scene_fn1060(scene_p_1061:Writer=changetype<Writer>(0)):void{scene_dome_984(scene_p_1061,true);}
function scene_fn1064(scene_p_1065:Writer=changetype<Writer>(0)):void{scene_dome_984(scene_p_1065,false);
let scene_fade_1067:f64=(f64(1.0) - f64(smooth((f64(scene_GONE_936) + f64(0.3)),(f64(scene_GONE_936) + f64(0.55)),scene_t_982)));
if((scene_fade_1067 > f64(0.0))){let scene_x_1069:f64=scene_CX_926;for(;(scene_x_1069 <= f64((f64(scene_CX_926) + f64(scene_RX_928))));scene_x_1069++)scene_p_1065.dot(scene_x_1069,0.0,((scene_t_982 < f64(0.05))?WHITE:$get4398(scene_C_952,5.0)),(f64(scene_fade_1067) * f64(((f64(0.6) + f64((f64(0.4) * f64(((f64(((f64(scene_x_1069) - f64(scene_CX_926)))) / f64(scene_RX_928)))))))))));}
if((scene_t_982 < f64(0.03)))shared_star_838(scene_p_1065,scene_hx_968,scene_hy_970,scene_sp_972,1.0,1.0,[$get4399(scene_S_954,3.0),$get4400(scene_S_954,0.0),$get4401(scene_S_954,1.0),WHITE],1.0,2.0);else if((scene_t_982 < f64(0.06)))shared_star_838(scene_p_1065,scene_hx_968,scene_hy_970,scene_sp_972,1.25,0.55,[$get4402(scene_S_954,3.0),$get4403(scene_S_954,1.0),$get4404(scene_S_954,2.0),$get4405(scene_S_954,0.0)],1.0,2.0);
scene_ps_963.draw();
scene_p_1065.glow((f64(scene_CX_926) + f64((f64(scene_RX_928) * f64(0.5)))),(f64(-(scene_RY_930)) * f64(0.45)),(f64(scene_RY_930) * f64(0.9)),$get4406(scene_C_952,4.0),(f64((f64(0.2) * f64(((f64(1.0) - f64(smooth(scene_GONE_936,(f64(scene_GONE_936) + f64(0.55)),scene_t_982))))))) + f64((f64(0.35) * f64(exp((f64(-(scene_t_982)) / f64(0.08))))))));
scene_lights_965.draw();}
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
let support_PF_615:Record1638=$object4407(1.0,2.0,4.0);
let support_B_617:Record1650=$object4408(0.0,1.0,2.0);
let scene_CX_926:f64=3.0;let scene_RX_928:f64=28.0;let scene_RY_930:f64=44.0;let scene_GRID_932:f64=3.4;
let scene_HIT_934:Record3199=$object4409(1.18,0.5);let scene_GONE_936:f64=0.5;
let scene_onDome_938:((a0:f64,a1:f64)=>Array<f64>)=scene_fn943;
function $array4307(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4308():Record473{const r=new Record473();return r;}
function $get4310(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4311(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4313(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4317(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4318(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4319():Record514{const r=new Record514();return r;}
function $get4321(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4323(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4325(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4328(a0:f64):Record1561{const r=new Record1561();r.v_length=a0;return r;}
function $from4330(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4332(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4336(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4341():Record2481{const r=new Record2481();return r;}
function $array4342(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4354():Record842{const r=new Record842();return r;}
function $object4356(a0:f64):Record2904{const r=new Record2904();r.v_length=a0;return r;}
function $from4358(n:f64,cb:((a0:f64,a1:f64)=>Record3019)):Array<Record3019>{const out=new Array<Record3019>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get4359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4361(a0:f64,a1:f64,a2:f64):Record3019{const r=new Record3019();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object4368(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3256{const r=new Record3256();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object4370(a0:Array<f64>,a1:Array<f64>,a2:f64,a3:f64):Record842{const r=new Record842();r.v_len=a0;r.v_w=a1;r.v_fwd=a2;r.v_back=a3;return r;}
function $get4371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4372(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3879{const r=new Record3879();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4407(a0:f64,a1:f64,a2:f64):Record1638{const r=new Record1638();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4408(a0:f64,a1:f64,a2:f64):Record1650{const r=new Record1650();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4409(a0:f64,a1:f64):Record3199{const r=new Record3199();r.v_lon=a0;r.v_lat=a1;return r;}
function $object4411(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1695|null,a12:f64,a13:f64):Record1695|null{const r=new Record1695();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4413(a:Array<Record1695|null>,i:f64):Record1695|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1695>(0);}
function $array4420(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4427():Record1660{const r=new Record1660();return r;}
let savedFx:Record3879=changetype<Record3879>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1070();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_sparks=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_924(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
