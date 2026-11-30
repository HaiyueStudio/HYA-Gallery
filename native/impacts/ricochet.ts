// Native port of impacts/ricochet; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1552{v_length:f64=NaN;}
class Record2472{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2885{v_light:f64=NaN;v_body:f64=NaN;v_shade:f64=NaN;v_dust:f64=NaN;v_lip:f64=NaN;}
class Record851{v_len:Array<f64>=changetype<Array<f64>>(0);v_w:Array<f64>=changetype<Array<f64>>(0);v_fwd:f64=NaN;v_back:f64=NaN;v_jag:f64=NaN;v_jit:f64=NaN;}
class Record2951{v_length:f64=NaN;}
class Record3066{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record1063{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record3361{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3451{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1686|null>=changetype<Array<Record1686|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1651=$object4461()){(this.v_list = []);
(this.v_ground = ($nullish4462=support_opts_625.v_ground,($nullish4462==null?(support_fn628):$nullish4462)));}
add(support_b_635:Record1686|null=changetype<Record1686>(0)):void{let support_life_637:f64=($nullish4444=support_b_635!.v_life,(isNaN($nullish4444)?1.0:$nullish4444));
this.v_list.push($object4445(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1686|null=$get4447(this.v_list,support_i_649);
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
if(($logical4449=($logical4448=(support_b_651!.v_g <= f64(0.0)),$logical4448?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4449?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4450=(support_b_651!.v_bounce > f64(0.0)),$logical4450?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4451=this.v_list;for(let $i4452:i32=0;$i4452<$items4451.length;$i4452++){let support_b_663:Record1686|null=$items4451[$i4452];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4454(((($nullish4455=support_b_663!.v_ramp,($nullish4455==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4455))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4456(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4457(support_R_673,(f64(support_n_675) - f64(1.0))):$get4458(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4459(support_R_673,(f64(support_n_675) - f64(3.0))):$get4460(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1629{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1641{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1686{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1651{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4340:bool=false;
let $logical4349:f64=NaN;
let $logical4350:f64=NaN;
let $logical4369:bool=false;
let $nullish4377:f64=NaN;
let $nullish4378:f64=NaN;
let $logical4379:bool=false;
let $logical4380:bool=false;
let $logical4381:bool=false;
let $logical4382:bool=false;
let $logical4384:bool=false;
let $logical4386:bool=false;
let $logical4387:bool=false;
let $logical4402:bool=false;
let $logical4420:bool=false;
let $logical4426:bool=false;
let $logical4427:bool=false;
let $logical4437:bool=false;
let $nullish4444:f64=NaN;
let $logical4448:bool=false;
let $logical4449:bool=false;
let $logical4450:bool=false;
let $nullish4453:Array<f64>=changetype<Array<f64>>(0);
let $nullish4455:Array<f64>=changetype<Array<f64>>(0);
let $nullish4462:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_hit_997:bool=false;
let scene_t_995:f64=NaN;
let scene_sp_991:Array<Record3066>=changetype<Array<Record3066>>(0);
let scene_lights_989:Lights=changetype<Lights>(0);
let scene_ps_987:Particles=changetype<Particles>(0);
let scene_D_985:f64=NaN;
let scene_R_978:Rng=changetype<Rng>(0);
let scene_st_976:Record2885=changetype<Record2885>(0);
let scene_C_974:Array<f64>=changetype<Array<f64>>(0);
let shared_jit_869:f64=NaN;
let shared_jag_867:f64=NaN;
let shared_back_865:f64=NaN;
let shared_fwd_863:f64=NaN;
let shared_w_861:Array<f64>=changetype<Array<f64>>(0);
let shared_len_859:Array<f64>=changetype<Array<f64>>(0);
let shared_aim_857:f64=NaN;
let shared_n_856:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4340=(numbers_t_415 <= f64(numbers_t0_416)),$logical4340?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4341((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4342()):Array<Array<f64>|null>{const $bind4343:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4343.v_jag)?0.22:$bind4343.v_jag);let shape_depth_485:f64=(isNaN($bind4343.v_depth)?5.0:$bind4343.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4344(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4346:Array<f64>|null=$get4345(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4346![0];let shape_ay_498:f64=$bind4346![1];const $bind4348:Array<f64>|null=$get4347(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4348![0];let shape_by_503:f64=$bind4348![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4352(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4349=shape_L_509,truth($logical4349)?$logical4349:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4350=shape_L_509,truth($logical4350)?$logical4350:1.0)))))) * f64(shape_off_511))))],$get4351(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4353()):Array<Array<Array<f64>|null>>{const $bind4354:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4354.v_count)?3.0:$bind4354.v_count);let shape_len_523:f64=(isNaN($bind4354.v_len)?20.0:$bind4354.v_len);let shape_jag_525:f64=(isNaN($bind4354.v_jag)?0.3:$bind4354.v_jag);let shape_spread_527:f64=(isNaN($bind4354.v_spread)?0.9:$bind4354.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4356:Array<f64>|null=$get4355(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4356![0];let shape_y_538:f64=$bind4356![1];const $bind4358:Array<f64>|null=$get4357(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4358![0];let shape_py_543:f64=$bind4358![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4359(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4364(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4366((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4367(support_R_707,(f64(support_n_709) - f64(2.0))):$get4368(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4369=(support_r_739 <= f64(0.0)),$logical4369?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4370((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4371(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4372(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4373(support_R_750,(f64(support_n_752) - f64(3.0))):$get4374(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2472=$object4375()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4376((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4377=support_opts_786.v_a,(isNaN($nullish4377)?1.0:$nullish4377));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4378=support_opts_786.v_glint,(isNaN($nullish4378)?-(1.0):$nullish4378));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4382=($logical4380=($logical4379=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4379?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4380?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4382?true:(($logical4381=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4381?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4383(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4384=(support_glint_805 >= f64(0.0)),$logical4384?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4385(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4387=($logical4386=(support_u_816 >= f64(0.0)),$logical4386?(support_u_816 <= f64(1.0)):false),$logical4387?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stone_836(shared_c_847:f64=NaN):Record2885{(shared_c_847 = hex(shared_c_847));
return $object4388(mix(scale(shared_c_847,1.35),WHITE,0.08),shared_c_847,scale(shared_c_847,0.64),mix(scale(shared_c_847,1.2),rgb(150.0,140.0,150.0),0.3),mix(scale(shared_c_847,1.55),WHITE,0.12));
return changetype<Record2885>(0);}
function shared_spikes_838($arg0:Rng=changetype<Rng>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:Record851=$object4389()):Array<Record3066>{shared_R_855=$arg0;shared_n_856=$arg1;shared_aim_857=$arg2;const $bind4390:Record851=$arg3;shared_len_859=($bind4390.v_len==null?[7.0,10.0]:$bind4390.v_len);shared_w_861=($bind4390.v_w==null?[1.5,2.1]:$bind4390.v_w);shared_fwd_863=(isNaN($bind4390.v_fwd)?1.8:$bind4390.v_fwd);shared_back_865=(isNaN($bind4390.v_back)?0.6:$bind4390.v_back);shared_jag_867=(isNaN($bind4390.v_jag)?1.0:$bind4390.v_jag);shared_jit_869=(isNaN($bind4390.v_jit)?0.18:$bind4390.v_jit);return $from4393(shared_n_856,shared_fn874);
return changetype<Array<Record3066>>(0);}
function shared_fn874(shared___875:f64=NaN,shared_i_876:f64=NaN):Record3066{let shared_a_878:f64=(f64((f64(shared_aim_857) + f64((f64(((f64(shared_i_876) / f64(shared_n_856)))) * f64(TAU))))) + f64(shared_R_855.range(-(shared_jit_869),shared_jit_869)));let shared_cb_880:f64=cos((f64(shared_a_878) - f64(shared_aim_857)));
let shared_L_882:f64=(f64((f64(shared_R_855.range($get4394(shared_len_859,0.0),$get4395(shared_len_859,1.0))) * f64(((f64((f64(1.0) + f64((f64(shared_fwd_863) * f64(pow(Math.max(0.0,shared_cb_880),3.0)))))) + f64((f64(shared_back_865) * f64(pow(Math.max(0.0,-(shared_cb_880)),3.0))))))))) * f64(((truth((f64(shared_i_876) % f64(2.0)))?shared_jag_867:1.0))));
return $object4396(shared_a_878,shared_L_882,(f64(shared_R_855.range($get4397(shared_w_861,0.0),$get4398(shared_w_861,1.0))) * f64(((truth((f64(shared_i_876) % f64(2.0)))?Math.sqrt(shared_jag_867):1.0)))));
return changetype<Record3066>(0);}
function shared_star_840(shared_p_894:Writer=changetype<Writer>(0),shared_x_895:f64=NaN,shared_y_896:f64=NaN,shared_list_897:Array<Record3066>=changetype<Array<Record3066>>(0),shared_sc_898:f64=NaN,shared_th_899:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_908:f64=1.0,shared_heart_909:f64=2.4):void{const $bind4399:Array<f64>=$arg6;let shared_rim_901:f64=$bind4399[0];let shared_body_903:f64=$bind4399[1];let shared_inner_905:f64=$bind4399[2];let shared_core_907:f64=$bind4399[3];{let shared_pass_911:f64=0.0;for(;(shared_pass_911 < f64(3.0));shared_pass_911++){const $items4400=shared_list_897;for(let $i4401:i32=0;$i4401<$items4400.length;$i4401++){let shared_s_913:Record3066=$items4400[$i4401];{let shared_c_915:f64=cos(shared_s_913.v_a);let shared_sn_917:f64=sin(shared_s_913.v_a);let shared_L_919:f64=(f64(shared_s_913.v_len) * f64(shared_sc_898));
{let shared_d_921:f64=0.0;for(;(shared_d_921 <= f64(shared_L_919));(shared_d_921 += 0.5)){if(($logical4402=(shared_pass_911 == 2.0),$logical4402?(shared_d_921 > f64((f64(shared_L_919) * f64(0.55)))):false))break;
let shared_hw0_923:f64=(f64((f64((f64(shared_s_913.v_w) * f64(shared_th_899))) * f64(((f64(1.0) - f64((f64(shared_d_921) / f64(shared_L_919)))))))) * f64(Math.min(1.0,(f64(0.5) + f64((f64(shared_d_921) / f64(3.0)))))));
let shared_hw_925:f64=((shared_pass_911 == 0.0)?(f64(shared_hw0_923) + f64(0.8)):((shared_pass_911 == 1.0)?shared_hw0_923:(f64(shared_hw0_923) * f64(0.45))));
let shared_col_927:f64=((shared_pass_911 == 0.0)?shared_rim_901:((shared_pass_911 == 1.0)?(((shared_d_921 < f64((f64(shared_L_919) * f64(0.35))))?shared_inner_905:shared_body_903)):shared_core_907));
{let shared_o_929:f64=-(shared_hw_925);for(;(shared_o_929 <= f64(shared_hw_925));(shared_o_929 += 0.5))shared_p_894.dot((f64((f64(shared_x_895) + f64((f64(shared_c_915) * f64(shared_d_921))))) - f64((f64(shared_sn_917) * f64(shared_o_929)))),(f64((f64(shared_y_896) + f64((f64(shared_sn_917) * f64(shared_d_921))))) + f64((f64(shared_c_915) * f64(shared_o_929)))),shared_col_927,shared_a_908);}}}}}}}
let shared_r_931:f64=(f64((f64(shared_heart_909) * f64(shared_sc_898))) * f64(Math.sqrt(shared_th_899)));
shared_p_894.circle(shared_x_895,shared_y_896,(f64(shared_r_931) + f64(0.8)),shared_inner_905,shared_a_908);
shared_p_894.circle(shared_x_895,shared_y_896,shared_r_931,shared_core_907,shared_a_908);}
function scene_tracer_933(scene_p_953:Writer=changetype<Writer>(0),scene_hx_954:f64=NaN,scene_hy_955:f64=NaN,scene_a_956:f64=NaN,scene_L_957:f64=NaN,scene_C_958:Array<f64>=changetype<Array<f64>>(0),scene_k_959:f64=1.0):void{let scene_c_961:f64=cos(scene_a_956);let scene_s_963:f64=sin(scene_a_956);
{let scene_d_965:f64=0.0;for(;(scene_d_965 <= f64(scene_L_957));(scene_d_965 += 0.5)){let scene_u_967:f64=(f64(scene_d_965) / f64(scene_L_957));
scene_p_953.dot((f64(scene_hx_954) - f64((f64(scene_c_961) * f64(scene_d_965)))),(f64(scene_hy_955) - f64((f64(scene_s_963) * f64(scene_d_965)))),((scene_u_967 < f64(0.12))?WHITE:((scene_u_967 < f64(0.45))?$get4403(scene_C_958,5.0):((scene_u_967 < f64(0.75))?$get4404(scene_C_958,4.0):$get4405(scene_C_958,2.0)))),((scene_u_967 < f64(0.45))?1.0:(f64(scene_k_959) * f64(((f64(1.25) - f64(scene_u_967)))))));}}
scene_p_953.glow(scene_hx_954,scene_hy_955,9.0,$get4406(scene_C_958,4.0),(f64(0.6) * f64(scene_k_959)));}
function scene_create_935(scene_o_972:Record1063=changetype<Record1063>(0)):Record3451{scene_C_974=fit(scene_o_972.v_palette,7.0);scene_st_976=shared_stone_836(scene_o_972.v_stone);scene_R_978=new Rng(scene_o_972.v_seed);let scene_floor_980:((a0:f64)=>f64)=scene_fn983;scene_D_985=1.1;
scene_ps_987=new Particles(scene_R_978,scene_floor_980,[$get4412(scene_C_974,6.0),$get4413(scene_C_974,5.0),$get4414(scene_C_974,4.0),$get4415(scene_C_974,2.0)],0);
scene_lights_989=new Lights();
scene_sp_991=shared_spikes_838(scene_R_978,9.0,scene_OUT_943,$object4416([6.0,9.0],[1.4,1.9],2.6,0.6));
{const $items4417=scene_sp_991;for(let $i4418:i32=0;$i4418<$items4417.length;$i4418++){let scene_s_993:Record3066=$items4417[$i4418];{if((sin(scene_s_993.v_a) > f64(0.2)))(scene_s_993.v_len *= 0.3);
if((Math.abs(sin((f64(scene_s_993.v_a) - f64(scene_OUT_943)))) > f64(0.6)))(scene_s_993.v_len *= 0.65);}}}
scene_t_995=0.0;scene_hit_997=false;
return $object4419(scene_fn1001,scene_fn1021,scene_fn1039);
return changetype<Record3451>(0);}
function scene_fn983($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1001(scene_dt_1002:f64=NaN):void{(scene_t_995 += scene_dt_1002);
if(($logical4420=!(scene_hit_997),$logical4420?(scene_t_995 >= f64(scene_HIT_937)):false)){(scene_hit_997 = true);
scene_lights_989.add(0.0,-(2.0),44.0,$get4421(scene_C_974,4.0),0.65,0.25);
scene_lights_989.add(0.0,-(1.0),14.0,WHITE,0.6,0.06);
{let scene_i_1004:f64=0.0;for(;(scene_i_1004 < f64(18.0));scene_i_1004++){let scene_low_1006:bool=(scene_i_1004 < f64(12.0));let scene_a_1008:f64=(f64(scene_OUT_943) + f64(((scene_low_1006?scene_R_978.range(-(0.22),0.12):scene_R_978.range(-(0.7),0.25)))));let scene_v_1010:f64=(f64(scene_R_978.range(260.0,520.0)) * f64(((scene_low_1006?1.0:0.7))));
scene_ps_987.spawn(0.0,scene_R_978.range(-(1.0),2.0),-(1.0),(f64(cos(scene_a_1008)) * f64(scene_v_1010)),(f64(sin(scene_a_1008)) * f64(scene_v_1010)),(f64(scene_R_978.range(0.15,0.42)) * f64(((scene_low_1006?1.3:1.0)))),WHITE,1.0,(scene_low_1006?scene_R_978.range(0.0,0.05):0.0));}}
{let scene_i_1012:f64=0.0;for(;(scene_i_1012 < f64(7.0));scene_i_1012++){let scene_a_1014:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_978.range(-(0.2),0.9)));let scene_v_1016:f64=scene_R_978.range(60.0,170.0);
scene_ps_987.spawn(11.0,scene_R_978.range(0.0,4.0),-(1.0),(f64(cos(scene_a_1014)) * f64(scene_v_1016)),(f64(sin(scene_a_1014)) * f64(scene_v_1016)),scene_R_978.range(0.6,0.95),[scene_st_976.v_light,scene_st_976.v_body,scene_st_976.v_lip][i32(Math.floor(scene_R_978.next()*[scene_st_976.v_light,scene_st_976.v_body,scene_st_976.v_lip].length))],((scene_i_1012 < f64(2.0))?2.0:1.0));}}
{let scene_i_1018:f64=0.0;for(;(scene_i_1018 < f64(4.0));scene_i_1018++)scene_ps_987.spawn(5.0,scene_R_978.range(0.0,8.0),-(1.0),scene_R_978.range(20.0,70.0),-(scene_R_978.range(4.0,16.0)),scene_R_978.range(0.25,0.45),mix(scene_st_976.v_dust,WHITE,scene_R_978.range(0.1,0.3)),scene_R_978.range(1.2,2.0));}}
scene_ps_987.update(scene_dt_1002);
scene_lights_989.update(scene_dt_1002);}
function scene_fn1021(scene_p_1022:Writer=changetype<Writer>(0)):void{let scene_u_1024:f64=(f64(scene_t_995) - f64(scene_HIT_937));
if((scene_u_1024 >= f64(0.0))){let scene_heat_1026:f64=pow(clamp((f64(1.0) - f64((f64(scene_u_1024) / f64(0.85))))),1.2);let scene_fade_1028:f64=(f64(1.0) - f64(smooth((f64(scene_D_985) - f64(0.4)),(f64(scene_D_985) - f64(0.05)),scene_t_995)));let scene_L_1030:f64=(f64(12.0) * f64(Math.min(1.0,(f64(scene_u_1024) / f64(0.03)))));
{let scene_x_1032:f64=-(3.0);for(;(scene_x_1032 <= f64(scene_L_1030));scene_x_1032++){let scene_q_1034:f64=(f64(((f64(scene_x_1032) + f64(3.0)))) / f64(15.0));let scene_h_1036:f64=(f64(scene_heat_1026) * f64(((f64(1.15) - f64((f64(scene_q_1034) * f64(0.6)))))));
scene_p_1022.dot(scene_x_1032,0.0,((scene_h_1036 > f64(0.8))?WHITE:((scene_h_1036 > f64(0.55))?$get4422(scene_C_974,5.0):((scene_h_1036 > f64(0.35))?$get4423(scene_C_974,4.0):((scene_h_1036 > f64(0.18))?$get4424(scene_C_974,3.0):((scene_h_1036 > f64(0.08))?$get4425(scene_C_974,2.0):shared_SOOT_842))))),scene_fade_1028);
if(($logical4427=($logical4426=(scene_x_1032 > f64(-(2.0))),$logical4426?(scene_x_1032 < f64((f64(scene_L_1030) - f64(2.0)))):false),$logical4427?((f64(i32(i64(scene_x_1032))&i32(i64(1.0)))) == 0.0):false))scene_p_1022.dot(scene_x_1032,1.0,((scene_h_1036 > f64(0.4))?$get4428(scene_C_974,3.0):shared_SOOT_842),(f64(scene_fade_1028) * f64(0.7)));}}
if((scene_heat_1026 > f64(0.0)))scene_p_1022.glowLine(-(3.0),0.0,scene_L_1030,0.0,5.0,$get4429(scene_C_974,3.0),(f64(0.45) * f64(scene_heat_1026)));}
scene_ps_987.draw(1);}
function scene_fn1039(scene_p_1040:Writer=changetype<Writer>(0)):void{scene_ps_987.draw(0);
if((scene_t_995 < f64(scene_HIT_937))){let scene_d_1042:f64=(f64(((f64(scene_HIT_937) - f64(scene_t_995)))) * f64(scene_SPEED_939));
scene_tracer_933(scene_p_1040,(f64(-(cos(scene_IN_941))) * f64(scene_d_1042)),(f64(-(sin(scene_IN_941))) * f64(scene_d_1042)),scene_IN_941,22.0,scene_C_974);}else {let scene_u_1044:f64=(f64(scene_t_995) - f64(scene_HIT_937));
if((scene_u_1044 < f64(0.03)))shared_star_840(scene_p_1040,0.0,-(1.0),scene_sp_991,1.0,1.0,[$get4430(scene_C_974,2.0),$get4431(scene_C_974,5.0),$get4432(scene_C_974,4.0),WHITE],1.0,2.0);else if((scene_u_1044 < f64(0.06)))shared_star_840(scene_p_1040,0.0,-(1.0),scene_sp_991,1.25,0.55,[$get4433(scene_C_974,1.0),$get4434(scene_C_974,4.0),$get4435(scene_C_974,3.0),$get4436(scene_C_974,5.0)],1.0,2.0);
if((scene_u_1044 < f64(0.2))){let scene_head_1046:f64=(f64(4.0) + f64((f64(scene_u_1044) * f64(scene_SPEED_939))));let scene_k_1048:f64=(f64(1.0) - f64((f64(scene_u_1044) / f64(0.2))));
scene_tracer_933(scene_p_1040,(f64(cos(scene_OUT_943)) * f64(scene_head_1046)),(f64(-(1.0)) + f64((f64(sin(scene_OUT_943)) * f64(scene_head_1046)))),scene_OUT_943,Math.min((f64(scene_head_1046) - f64(2.0)),(f64(18.0) + f64((f64(scene_u_1044) * f64(200.0))))),scene_C_974,scene_k_1048);}
let scene_g_1050:f64=(f64(((f64(scene_u_1044) - f64(0.02)))) / f64(0.2));
if(($logical4437=(scene_g_1050 >= f64(0.0)),$logical4437?(scene_g_1050 < f64(1.0)):false)){let scene_r_1052:f64=(f64(5.0) + f64((f64(12.0) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64(scene_g_1050)),3.0))))))));let scene_c_1054:f64=((scene_g_1050 < f64(0.3))?$get4438(scene_C_974,5.0):((scene_g_1050 < f64(0.6))?$get4439(scene_C_974,4.0):$get4440(scene_C_974,3.0)));
{let scene_j_1056:f64=0.0;let scene_n_1058:f64=Math.ceil((f64((f64(scene_r_1052) * f64(Math.PI))) * f64(1.3)));for(;(scene_j_1056 <= f64(scene_n_1058));scene_j_1056++){let scene_a_1060:f64=(f64(-(Math.PI)) + f64((f64(((f64(scene_j_1056) / f64(scene_n_1058)))) * f64(Math.PI))));
scene_p_1040.dot((f64(cos(scene_a_1060)) * f64(scene_r_1052)),(f64(-(1.0)) + f64((f64(sin(scene_a_1060)) * f64(scene_r_1052)))),scene_c_1054,(f64(1.15) - f64(scene_g_1050)));}}}
let scene_pop_1062:f64=exp((f64(-(scene_u_1044)) / f64(0.045)));
if((scene_pop_1062 > f64(0.02))){scene_p_1040.glow(0.0,-(2.0),22.0,$get4441(scene_C_974,3.0),(f64(0.75) * f64(scene_pop_1062)));
scene_p_1040.glow(0.0,-(1.0),8.0,WHITE,(f64(0.5) * f64(scene_pop_1062)));}}
scene_lights_989.draw();}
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
let support_PF_615:Record1629=$object4442(1.0,2.0,4.0);
let support_B_617:Record1641=$object4443(0.0,1.0,2.0);
let shared_SOOT_842:f64=hex(-15594995.0);
let scene_HIT_937:f64=0.05;let scene_SPEED_939:f64=760.0;let scene_IN_941:f64=0.32;let scene_OUT_943:f64=-(0.21);
function $array4341(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4342():Record473{const r=new Record473();return r;}
function $get4344(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4345(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4347(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4351(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4352(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4353():Record514{const r=new Record514();return r;}
function $get4355(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4357(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4359(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4362(a0:f64):Record1552{const r=new Record1552();r.v_length=a0;return r;}
function $from4364(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4366(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4370(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4375():Record2472{const r=new Record2472();return r;}
function $array4376(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4388(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record2885{const r=new Record2885();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_lip=a4;return r;}
function $object4389():Record851{const r=new Record851();return r;}
function $object4391(a0:f64):Record2951{const r=new Record2951();r.v_length=a0;return r;}
function $from4393(n:f64,cb:((a0:f64,a1:f64)=>Record3066)):Array<Record3066>{const out=new Array<Record3066>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get4394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4396(a0:f64,a1:f64,a2:f64):Record3066{const r=new Record3066();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4407(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3361{const r=new Record3361();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4416(a0:Array<f64>,a1:Array<f64>,a2:f64,a3:f64):Record851{const r=new Record851();r.v_len=a0;r.v_w=a1;r.v_fwd=a2;r.v_back=a3;return r;}
function $object4419(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3451{const r=new Record3451();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4429(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4432(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4442(a0:f64,a1:f64,a2:f64):Record1629{const r=new Record1629();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4443(a0:f64,a1:f64,a2:f64):Record1641{const r=new Record1641();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4445(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1686|null,a12:f64,a13:f64):Record1686|null{const r=new Record1686();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4447(a:Array<Record1686|null>,i:f64):Record1686|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1686>(0);}
function $array4454(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4458(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4461():Record1651{const r=new Record1651();return r;}
let savedFx:Record3451=changetype<Record3451>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1063();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_stone=PARAM[23];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_935(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
