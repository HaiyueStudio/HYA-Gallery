// Native port of scifi/warp-out; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1495{v_length:f64=NaN;}
class Record2415{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1007{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2852{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3018{v_x:f64=NaN;v_y:f64=NaN;v_x0:f64=NaN;v_y0:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_tr:f64=NaN;v_c:f64=NaN;v_free:bool=false;has_v_free:bool=false;v_j:f64=NaN;v_rim:bool=false;has_v_rim:bool=false;}
class Record3177{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1629|null>=changetype<Array<Record1629|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1594=$object4603()){(this.v_list = []);
(this.v_ground = ($nullish4604=support_opts_625.v_ground,($nullish4604==null?(support_fn628):$nullish4604)));}
add(support_b_635:Record1629|null=changetype<Record1629>(0)):void{let support_life_637:f64=($nullish4586=support_b_635!.v_life,(isNaN($nullish4586)?1.0:$nullish4586));
this.v_list.push($object4587(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1629|null=$get4589(this.v_list,support_i_649);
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
if(($logical4591=($logical4590=(support_b_651!.v_g <= f64(0.0)),$logical4590?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4591?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4592=(support_b_651!.v_bounce > f64(0.0)),$logical4592?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4593=this.v_list;for(let $i4594:i32=0;$i4594<$items4593.length;$i4594++){let support_b_663:Record1629|null=$items4593[$i4594];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4596(((($nullish4597=support_b_663!.v_ramp,($nullish4597==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4597))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4598(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4599(support_R_673,(f64(support_n_675) - f64(1.0))):$get4600(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4601(support_R_673,(f64(support_n_675) - f64(3.0))):$get4602(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1572{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1584{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1629{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1594{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4462:bool=false;
let $logical4471:f64=NaN;
let $logical4472:f64=NaN;
let $logical4491:bool=false;
let $nullish4499:f64=NaN;
let $nullish4500:f64=NaN;
let $logical4501:bool=false;
let $logical4502:bool=false;
let $logical4503:bool=false;
let $logical4504:bool=false;
let $logical4506:bool=false;
let $logical4508:bool=false;
let $logical4509:bool=false;
let $logical4517:bool=false;
let $logical4518:bool=false;
let $logical4519:bool=false;
let $logical4523:f64=NaN;
let $logical4525:f64=NaN;
let $logical4526:f64=NaN;
let $logical4527:f64=NaN;
let $logical4530:bool=false;
let $logical4531:bool=false;
let $logical4532:bool=false;
let $logical4534:bool=false;
let $logical4535:bool=false;
let $logical4538:bool=false;
let $logical4542:bool=false;
let $logical4549:bool=false;
let $logical4550:bool=false;
let $logical4562:bool=false;
let $logical4567:bool=false;
let $logical4576:bool=false;
let $logical4577:bool=false;
let $logical4578:bool=false;
let $nullish4586:f64=NaN;
let $logical4590:bool=false;
let $logical4591:bool=false;
let $logical4592:bool=false;
let $nullish4595:Array<f64>=changetype<Array<f64>>(0);
let $nullish4597:Array<f64>=changetype<Array<f64>>(0);
let $nullish4604:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_head_1001:f64=NaN;
let scene_foot_904:(()=>f64)=changetype<(()=>f64)>(0);
let scene_width_899:(()=>f64)=changetype<(()=>f64)>(0);
let scene_lifted_897:bool=false;
let scene_flashed_895:bool=false;
let scene_t_893:f64=NaN;
let scene_edge_879:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_bits_868:Array<Record3018|null>=changetype<Array<Record3018|null>>(0);
let scene_lights_866:Lights=changetype<Lights>(0);
let scene_ps_861:Particles=changetype<Particles>(0);
let scene_A_859:MaskActor=changetype<MaskActor>(0);
let scene_R_857:Rng=changetype<Rng>(0);
let scene_C_855:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4462=(numbers_t_415 <= f64(numbers_t0_416)),$logical4462?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4463((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4464()):Array<Array<f64>|null>{const $bind4465:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4465.v_jag)?0.22:$bind4465.v_jag);let shape_depth_485:f64=(isNaN($bind4465.v_depth)?5.0:$bind4465.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4466(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4468:Array<f64>|null=$get4467(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4468![0];let shape_ay_498:f64=$bind4468![1];const $bind4470:Array<f64>|null=$get4469(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4470![0];let shape_by_503:f64=$bind4470![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4474(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4471=shape_L_509,truth($logical4471)?$logical4471:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4472=shape_L_509,truth($logical4472)?$logical4472:1.0)))))) * f64(shape_off_511))))],$get4473(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4475()):Array<Array<Array<f64>|null>>{const $bind4476:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4476.v_count)?3.0:$bind4476.v_count);let shape_len_523:f64=(isNaN($bind4476.v_len)?20.0:$bind4476.v_len);let shape_jag_525:f64=(isNaN($bind4476.v_jag)?0.3:$bind4476.v_jag);let shape_spread_527:f64=(isNaN($bind4476.v_spread)?0.9:$bind4476.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4478:Array<f64>|null=$get4477(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4478![0];let shape_y_538:f64=$bind4478![1];const $bind4480:Array<f64>|null=$get4479(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4480![0];let shape_py_543:f64=$bind4480![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4481(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4486(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4488((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4489(support_R_707,(f64(support_n_709) - f64(2.0))):$get4490(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4491=(support_r_739 <= f64(0.0)),$logical4491?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4492((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4493(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4494(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4495(support_R_750,(f64(support_n_752) - f64(3.0))):$get4496(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2415=$object4497()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4498((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4499=support_opts_786.v_a,(isNaN($nullish4499)?1.0:$nullish4499));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4500=support_opts_786.v_glint,(isNaN($nullish4500)?-(1.0):$nullish4500));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4504=($logical4502=($logical4501=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4501?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4502?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4504?true:(($logical4503=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4503?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4505(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4506=(support_glint_805 >= f64(0.0)),$logical4506?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4507(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4509=($logical4508=(support_u_816 >= f64(0.0)),$logical4508?(support_u_816 <= f64(1.0)):false),$logical4509?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_create_836(scene_o_853:Record1007=changetype<Record1007>(0)):Record3177{scene_C_855=fit(scene_o_853.v_palette,8.0);scene_R_857=new Rng(scene_o_853.v_seed);scene_A_859=scene_o_853.v_actor;
scene_ps_861=new Particles(scene_R_857,scene_fn864,[WHITE,$get4514(scene_C_855,6.0),$get4515(scene_C_855,5.0),$get4516(scene_C_855,4.0)],0);scene_lights_866=new Lights();
scene_bits_868=[];let scene_on_870:((a0:f64,a1:f64)=>f64)=scene_fn875;
scene_edge_879=[];
{let scene_my_881:f64=-(1.0);for(;(scene_my_881 <= f64(scene_A_859.h));scene_my_881++){let scene_mx_883:f64=-(1.0);for(;(scene_mx_883 <= f64(scene_A_859.w));scene_mx_883++){if(truth(scene_on_870(scene_mx_883,scene_my_881))){let scene_x_885:f64=(f64(scene_A_859.x) + f64(scene_mx_883));let scene_y_887:f64=(f64(scene_A_859.y) + f64(scene_my_881));let scene_tr_889:f64=(f64((f64(scene_BREAK0_840) + f64((f64(((f64(scene_my_881) / f64(scene_A_859.h)))) * f64(((f64((f64(scene_BREAK1_842) - f64(scene_BREAK0_840))) - f64(0.12)))))))) + f64(scene_R_857.range(0.0,0.12)));
let scene_rim_891:bool=($logical4519=($logical4518=($logical4517=!(truth(scene_on_870((f64(scene_mx_883) - f64(1.0)),scene_my_881))),$logical4517?true:!(truth(scene_on_870((f64(scene_mx_883) + f64(1.0)),scene_my_881)))),$logical4518?true:!(truth(scene_on_870(scene_mx_883,(f64(scene_my_881) - f64(1.0)))))),$logical4519?true:!(truth(scene_on_870(scene_mx_883,(f64(scene_my_881) + f64(1.0))))));
scene_bits_868.push($object4520(scene_x_885,scene_y_887,scene_x_885,scene_y_887,0.0,0.0,scene_tr_889,($logical4523=$get4521(scene_A_859.pixels,(f64((f64(scene_my_881) * f64(scene_A_859.w))) + f64(scene_mx_883))),truth($logical4523)?$logical4523:$get4522(scene_C_855,3.0)),false,scene_R_857.next(),scene_rim_891));}else if(truth(($logical4527=($logical4526=($logical4525=scene_on_870((f64(scene_mx_883) - f64(1.0)),scene_my_881),truth($logical4525)?$logical4525:scene_on_870((f64(scene_mx_883) + f64(1.0)),scene_my_881)),truth($logical4526)?$logical4526:scene_on_870(scene_mx_883,(f64(scene_my_881) - f64(1.0)))),truth($logical4527)?$logical4527:scene_on_870(scene_mx_883,(f64(scene_my_881) + f64(1.0))))))scene_edge_879.push([(f64(scene_A_859.x) + f64(scene_mx_883)),(f64(scene_A_859.y) + f64(scene_my_881))]);}}}
scene_t_893=0.0;scene_flashed_895=false;scene_lifted_897=false;
scene_width_899=scene_fn902;
scene_foot_904=scene_fn907;
return $object4529(scene_fn911,scene_fn943,scene_fn966);
return changetype<Record3177>(0);}
function scene_fn864($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn875(scene_x_876:f64=NaN,scene_y_877:f64=NaN):f64{return ($logical4534=($logical4532=($logical4531=($logical4530=(scene_x_876 >= f64(0.0)),$logical4530?(scene_y_877 >= f64(0.0)):false),$logical4531?(scene_x_876 < f64(scene_A_859.w)):false),$logical4532?(scene_y_877 < f64(scene_A_859.h)):false),$logical4534?$get4533(scene_A_859.mask.data,(f64((f64(scene_y_877) * f64(scene_A_859.w))) + f64(scene_x_876))):0.0);
return NaN;}
function scene_fn902():f64{return (((scene_t_893 < f64(scene_BREAK0_840))?0.0:((scene_t_893 < f64(scene_LIFT_844))?(f64(2.0) + f64((f64(7.0) * f64(ease_outCubic(clamp((f64(((f64(scene_t_893) - f64(scene_BREAK0_840)))) / f64(0.35)))))))):lerp(9.0,0.6,ease_inCubic(clamp((f64(((f64(scene_t_893) - f64(scene_LIFT_844)))) / f64(((f64(scene_GONE_846) - f64(scene_LIFT_844)))))))))));
return NaN;}
function scene_fn907():f64{return (((scene_t_893 < f64(scene_LIFT_844))?0.0:lerp(0.0,scene_TOP_848,ease_inQuad(clamp((f64(((f64(scene_t_893) - f64(scene_LIFT_844)))) / f64(((f64(scene_GONE_846) - f64(scene_LIFT_844))))))))));
return NaN;}
function scene_fn911(scene_dt_912:f64=NaN):void{(scene_t_893 += scene_dt_912);
if(($logical4535=(scene_t_893 < f64((f64(scene_FLASH_838) - f64(0.05)))),$logical4535?scene_R_857.chance(0.7):false)){let scene_a_914:f64=scene_R_857.range(0.0,TAU);let scene_D_916:f64=scene_R_857.range(26.0,48.0);let scene_T_918:f64=scene_R_857.range(0.16,0.26);let scene_v_920:f64=(f64(((f64(scene_D_916) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_918)))) - f64(1.0)))));let scene_cy_922:f64=-(19.0);
scene_ps_861.spawn(2.0,(f64(cos(scene_a_914)) * f64(scene_D_916)),(f64(scene_cy_922) + f64((f64((f64(sin(scene_a_914)) * f64(scene_D_916))) * f64(0.8)))),(f64(-(cos(scene_a_914))) * f64(scene_v_920)),(f64((f64(-(sin(scene_a_914))) * f64(scene_v_920))) * f64(0.8)),scene_T_918,(scene_R_857.chance(0.5)?$get4536(scene_C_855,6.0):$get4537(scene_C_855,5.0)));}
if(($logical4538=(scene_t_893 >= f64(scene_FLASH_838)),$logical4538?!(scene_flashed_895):false)){(scene_flashed_895 = true);
scene_lights_866.add(0.0,-(20.0),80.0,$get4539(scene_C_855,4.0),0.9,0.5);
scene_lights_866.add(0.0,-(20.0),30.0,WHITE,0.8,0.12);
{let scene_i_924:f64=0.0;for(;(scene_i_924 < f64(14.0));scene_i_924++)scene_ps_861.spawn(6.0,scene_R_857.range(-(14.0),14.0),-(scene_R_857.range(2.0,40.0)),scene_R_857.range(-(20.0),20.0),-(scene_R_857.range(10.0,40.0)),scene_R_857.range(0.3,0.6),(scene_R_857.chance(0.5)?WHITE:$get4540(scene_C_855,6.0)),scene_R_857.range(0.8,1.8));}}
{let scene_i_926:f64=(f64(scene_bits_868.length) - f64(1.0));for(;(scene_i_926 >= f64(0.0));scene_i_926--){let scene_b_928:Record3018|null=$get4541(scene_bits_868,scene_i_926);
if((scene_t_893 < f64(scene_b_928!.v_tr)))continue;
if(!(scene_b_928!.v_free)){(scene_b_928!.v_free = true);
let scene_ox_930:f64=(f64(scene_b_928!.v_x) + f64(0.5));let scene_oy_932:f64=(f64(scene_b_928!.v_y) + f64(19.0));
(scene_b_928!.v_vx = (f64((f64(scene_ox_930) * f64(scene_R_857.range(1.5,4.0)))) + f64(scene_R_857.range(-(10.0),10.0))));
(scene_b_928!.v_vy = (f64((f64(scene_oy_932) * f64(scene_R_857.range(0.5,1.5)))) - f64(scene_R_857.range(10.0,40.0))));}
(scene_b_928!.v_vy -= (f64(560.0) * f64(scene_dt_912)));
(scene_b_928!.v_vx += (f64(((f64((f64(-(((f64(scene_b_928!.v_x) + f64(0.5))))) * f64(14.0))) - f64((f64(scene_b_928!.v_vx) * f64(3.0)))))) * f64(scene_dt_912)));
(scene_b_928!.v_x += (f64(scene_b_928!.v_vx) * f64(scene_dt_912)));
(scene_b_928!.v_y += (f64(scene_b_928!.v_vy) * f64(scene_dt_912)));
if((scene_b_928!.v_y < f64((f64(scene_TOP_848) + f64(2.0)))))scene_bits_868.splice(i32(scene_i_926),i32(1.0));}}
if(($logical4542=(scene_t_893 >= f64(scene_LIFT_844)),$logical4542?!(scene_lifted_897):false)){(scene_lifted_897 = true);
scene_lights_866.add(0.0,-(2.0),40.0,$get4543(scene_C_855,4.0),0.7,0.3);
{let scene_i_934:f64=0.0;for(;(scene_i_934 < f64(22.0));scene_i_934++){let scene_a_936:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_857.range(-(1.4),1.4)));let scene_sp_938:f64=scene_R_857.range(80.0,220.0);
scene_ps_861.spawn(0.0,scene_R_857.range(-(3.0),3.0),-(1.0),(f64(cos(scene_a_936)) * f64(scene_sp_938)),(f64(sin(scene_a_936)) * f64(scene_sp_938)),scene_R_857.range(0.2,0.55));}}
{let scene_i_940:f64=0.0;for(;(scene_i_940 < f64(16.0));scene_i_940++)scene_ps_861.spawn(6.0,scene_R_857.range(-(10.0),10.0),-(scene_R_857.range(4.0,70.0)),scene_R_857.range(-(6.0),6.0),-(scene_R_857.range(10.0,30.0)),scene_R_857.range(0.5,0.95),(scene_R_857.chance(0.4)?WHITE:$get4544(scene_C_855,6.0)),scene_R_857.range(0.6,1.6),scene_R_857.range(0.0,0.3));}}
scene_ps_861.update(scene_dt_912);
scene_lights_866.update(scene_dt_912);}
function scene_fn943(scene_p_944:Writer=changetype<Writer>(0)):void{let scene_k_946:f64=clamp((f64(scene_t_893) / f64(scene_FLASH_838)));let scene_fade_948:f64=(f64(1.0) - f64(smooth(scene_LIFT_844,(f64(scene_LIFT_844) + f64(0.6)),scene_t_893)));
if((scene_fade_948 > f64(0.0)))support_band_609(scene_p_944,0.0,0.0,lerp(30.0,14.0,ease_outCubic(scene_k_946)),0.16,1.5,(f64(((f64(0.4) + f64((f64(0.6) * f64(scene_k_946)))))) * f64(scene_fade_948)),[$get4545(scene_C_855,3.0),$get4546(scene_C_855,4.0),$get4547(scene_C_855,5.0),$get4548(scene_C_855,6.0)],scene_fn952);
let scene_w_955:f64=scene_width_899();let scene_f_957:f64=scene_foot_904();
if(($logical4549=(scene_w_955 > f64(0.3)),$logical4549?(scene_t_893 < f64(scene_GONE_846)):false)){let scene_y_959:f64=Math.floor(scene_TOP_848);for(;(scene_y_959 < f64((f64(scene_f_957) + f64((((scene_t_893 < f64(scene_LIFT_844))?0.0:0.0))))));scene_y_959++){if(($logical4550=(scene_y_959 >= f64(scene_f_957)),$logical4550?(scene_t_893 >= f64(scene_LIFT_844)):false))break;
{let scene_x_961:f64=(f64(Math.floor(-(scene_w_955))) - f64(1.0));for(;(scene_x_961 <= f64(Math.ceil(scene_w_955)));scene_x_961++){let scene_q_963:f64=(f64(Math.abs((f64(scene_x_961) + f64(0.5)))) / f64(scene_w_955));
if((scene_q_963 > f64((f64(1.0) + f64((f64(1.0) / f64(scene_w_955)))))))continue;
if((scene_w_955 < f64(2.2)))scene_p_944.px(scene_x_961,scene_y_959,((scene_q_963 < f64(0.7))?WHITE:$get4551(scene_C_855,6.0)));else if((scene_q_963 > f64(1.0)))scene_p_944.dot(scene_x_961,scene_y_959,$get4552(scene_C_855,4.0),0.5);else if((scene_q_963 > f64((f64(1.0) - f64((f64(1.2) / f64(scene_w_955)))))))scene_p_944.px(scene_x_961,scene_y_959,$get4553(scene_C_855,6.0));else scene_p_944.blend((f64(scene_x_961) + f64(0.5)),(f64(scene_y_959) + f64(0.5)),$get4554(scene_C_855,5.0),(f64(0.12) + f64((f64((f64(0.25) * f64(scene_q_963))) * f64(scene_q_963)))));}}
if(((f64(i32(i64(scene_y_959))&i32(i64(7.0)))) == 0.0))scene_p_944.glow(0.0,scene_y_959,Math.min((f64((f64(scene_w_955) * f64(2.5))) + f64(6.0)),(f64((f64(scene_y_959) - f64(scene_TOP_848))) + f64(2.0))),$get4555(scene_C_855,4.0),0.28);}}
scene_ps_861.draw(1);}
function scene_fn952(scene_g_953:f64=NaN):bool{return (sin(scene_g_953) < f64(0.0));
return false;}
function scene_fn966(scene_p_967:Writer=changetype<Writer>(0)):void{let scene_k_969:f64=clamp((f64(scene_t_893) / f64(scene_FLASH_838)));let scene_fade_971:f64=(f64(1.0) - f64(smooth(scene_LIFT_844,(f64(scene_LIFT_844) + f64(0.6)),scene_t_893)));
if((scene_fade_971 > f64(0.0)))support_band_609(scene_p_967,0.0,0.0,lerp(30.0,14.0,ease_outCubic(scene_k_969)),0.16,1.5,(f64(((f64(0.4) + f64((f64(0.6) * f64(scene_k_969)))))) * f64(scene_fade_971)),[$get4556(scene_C_855,3.0),$get4557(scene_C_855,5.0),$get4558(scene_C_855,6.0),WHITE],scene_fn975);
if((scene_t_893 < f64(scene_FLASH_838))){let scene_fr_978:f64=Math.floor((f64(scene_t_893) * f64(24.0)));
{const $items4559=scene_edge_879;for(let $i4560:i32=0;$i4560<$items4559.length;$i4560++){const $bind4561:Array<f64>=$items4559[$i4560];let scene_x_981:f64=$bind4561[0];let scene_y_983:f64=$bind4561[1];if((rand(scene_x_981,scene_y_983,scene_fr_978) < f64((f64(0.25) + f64((f64(0.7) * f64(scene_k_969)))))))scene_p_967.px(scene_x_981,scene_y_983,(($logical4562=(scene_k_969 > f64(0.7)),$logical4562?(rand(scene_x_981,scene_y_983,scene_fr_978,1.0) < f64(0.5)):false)?WHITE:$get4563(scene_C_855,5.0)));}}
scene_p_967.glow(0.0,-(20.0),26.0,$get4564(scene_C_855,4.0),(f64(0.4) * f64(scene_k_969)));}
{const $items4565=scene_bits_868;for(let $i4566:i32=0;$i4566<$items4565.length;$i4566++){let scene_b_985:Record3018|null=$items4565[$i4566];{if(($logical4567=scene_b_985!.v_free,$logical4567?true:(scene_t_893 < f64(scene_FLASH_838))))continue;
let scene_a_987:f64=(f64(scene_t_893) - f64(scene_FLASH_838));let scene_scan_989:bool=((f64(((f64((f64(((f64(scene_b_985!.v_y) + f64(Math.floor((f64(scene_t_893) * f64(40.0))))))) % f64(4.0))) + f64(4.0)))) % f64(4.0)) == 0.0);
let scene_c_991:f64=((scene_a_987 < f64(0.07))?WHITE:((scene_a_987 < f64(0.16))?$get4568(scene_C_855,6.0):(scene_b_985!.v_rim?$get4569(scene_C_855,6.0):mix(scene_b_985!.v_c,(scene_scan_989?$get4570(scene_C_855,6.0):$get4571(scene_C_855,5.0)),(scene_scan_989?0.6:0.45)))));
scene_p_967.px(scene_b_985!.v_x,scene_b_985!.v_y,(((f64(scene_b_985!.v_tr) - f64(scene_t_893)) < f64(0.06))?WHITE:scene_c_991));}}}
{const $items4572=scene_bits_868;for(let $i4573:i32=0;$i4573<$items4572.length;$i4573++){let scene_b_993:Record3018|null=$items4572[$i4573];{if(!(scene_b_993!.v_free))continue;
let scene_sp_995:f64=Math.abs(scene_b_993!.v_vy);let scene_L_997:f64=Math.min(8.0,(f64(scene_sp_995) * f64(0.02)));let scene_u_999:f64=clamp((f64(((f64(scene_b_993!.v_y) - f64(scene_TOP_848)))) / f64(((f64(scene_b_993!.v_y0) - f64(scene_TOP_848))))));
scene_head_1001=((scene_u_999 > f64(0.75))?WHITE:((scene_u_999 > f64(0.4))?$get4574(scene_C_855,6.0):$get4575(scene_C_855,5.0)));
if(($logical4576=(scene_L_997 >= f64(1.0)),$logical4576?(scene_b_993!.v_j < f64(0.33)):false))scene_p_967.lineFn(scene_b_993!.v_x,scene_b_993!.v_y,(f64(scene_b_993!.v_x) - f64((f64(scene_b_993!.v_vx) * f64(0.01)))),(f64(scene_b_993!.v_y) + f64(scene_L_997)),scene_fn1005);else if(($logical4577=(scene_b_993!.v_j < f64(0.75)),$logical4577?true:(scene_u_999 > f64(0.6))))scene_p_967.px(scene_b_993!.v_x,scene_b_993!.v_y,((scene_b_993!.v_j > f64(0.9))?WHITE:scene_head_1001));}}}
if(($logical4578=(scene_t_893 >= f64(scene_FLASH_838)),$logical4578?(scene_t_893 < f64((f64(scene_FLASH_838) + f64(0.12)))):false))sparkle(scene_p_967,0.0,-(20.0),(f64(10.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_893) - f64(scene_FLASH_838)))) / f64(0.12))))))),$get4579(scene_C_855,6.0),$get4580(scene_C_855,5.0),0.6);
scene_ps_861.draw(0);
scene_lights_866.draw();}
function scene_fn975(scene_g_976:f64=NaN):bool{return (sin(scene_g_976) >= f64(0.0));
return false;}
function scene_fn1005(scene_s_1006:f64=NaN):f64{return (((scene_s_1006 < f64(0.25))?scene_head_1001:((scene_s_1006 < f64(0.6))?$get4581(scene_C_855,5.0):$get4582(scene_C_855,3.0))));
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
let support_PF_615:Record1572=$object4583(1.0,2.0,4.0);
let support_B_617:Record1584=$object4584(0.0,1.0,2.0);
let scene_FLASH_838:f64=0.42;let scene_BREAK0_840:f64=0.5;let scene_BREAK1_842:f64=1.1;let scene_LIFT_844:f64=1.3;let scene_GONE_846:f64=1.62;let scene_TOP_848:f64=-($get4585([64.0,128.0],1.0));
function $array4463(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4464():Record473{const r=new Record473();return r;}
function $get4466(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4467(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4469(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4473(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4474(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4475():Record514{const r=new Record514();return r;}
function $get4477(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4479(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4481(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4484(a0:f64):Record1495{const r=new Record1495();r.v_length=a0;return r;}
function $from4486(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4488(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4490(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4492(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4496(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4497():Record2415{const r=new Record2415();return r;}
function $array4498(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4510(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2852{const r=new Record2852();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4521(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4520(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:bool,a9:f64,a10:bool):Record3018|null{const r=new Record3018();r.v_x=a0;r.v_y=a1;r.v_x0=a2;r.v_y0=a3;r.v_vx=a4;r.v_vy=a5;r.v_tr=a6;r.v_c=a7;r.v_free=a8;r.has_v_free=true;r.v_j=a9;r.v_rim=a10;r.has_v_rim=true;return r;}
function $object4529(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3177{const r=new Record3177();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4533(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4536(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4537(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4541(a:Array<Record3018|null>,i:f64):Record3018|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3018>(0);}
function $get4543(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4548(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4554(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4556(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4557(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4568(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4569(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4583(a0:f64,a1:f64,a2:f64):Record1572{const r=new Record1572();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4584(a0:f64,a1:f64,a2:f64):Record1584{const r=new Record1584();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $get4585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4587(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1629|null,a12:f64,a13:f64):Record1629|null{const r=new Record1629();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4589(a:Array<Record1629|null>,i:f64):Record1629|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1629>(0);}
function $array4596(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4599(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4603():Record1594{const r=new Record1594();return r;}
let savedFx:Record3177=changetype<Record3177>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1007();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_836(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
