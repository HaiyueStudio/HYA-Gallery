// Native port of ui/health-bar-hit; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1525{v_length:f64=NaN;}
class Record2445{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record843{v_outline:f64=NaN;v_rim:f64=NaN;v_low:f64=NaN;v_top:f64=NaN;v_body:f64=NaN;}
class Record844{v_r:f64=NaN;v_a:f64=NaN;v_shine:f64=NaN;}
class Record4083{v_k:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_o:f64=NaN;v_m:f64=NaN;v_d:f64=NaN;}
class Record1034{v_palette:Array<f64>=changetype<Array<f64>>(0);v_from:f64=NaN;v_to:f64=NaN;v_seed:f64=NaN;}
class Record3223{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record3302{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1659{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class619{v_list:Array<Record1659|null>=changetype<Array<Record1659|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1624=$object4496()){(this.v_list = []);
(this.v_ground = ($nullish4497=support_opts_625.v_ground,($nullish4497==null?(support_fn628):$nullish4497)));}
add(support_b_635:Record1659|null=changetype<Record1659>(0)):void{let support_life_637:f64=($nullish4479=support_b_635!.v_life,(isNaN($nullish4479)?1.0:$nullish4479));
this.v_list.push($object4480(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1659|null=$get4482(this.v_list,support_i_649);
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
if(($logical4484=($logical4483=(support_b_651!.v_g <= f64(0.0)),$logical4483?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4484?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4485=(support_b_651!.v_bounce > f64(0.0)),$logical4485?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4486=this.v_list;for(let $i4487:i32=0;$i4487<$items4486.length;$i4487++){let support_b_663:Record1659|null=$items4486[$i4487];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4489(((($nullish4490=support_b_663!.v_ramp,($nullish4490==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4490))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4491(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4492(support_R_673,(f64(support_n_675) - f64(1.0))):$get4493(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4494(support_R_673,(f64(support_n_675) - f64(3.0))):$get4495(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1602{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1614{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1624{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4360:bool=false;
let $logical4369:f64=NaN;
let $logical4370:f64=NaN;
let $logical4389:bool=false;
let $nullish4397:f64=NaN;
let $nullish4398:f64=NaN;
let $logical4399:bool=false;
let $logical4400:bool=false;
let $logical4401:bool=false;
let $logical4402:bool=false;
let $logical4404:bool=false;
let $logical4406:bool=false;
let $logical4407:bool=false;
let $logical4410:bool=false;
let $logical4411:bool=false;
let $logical4418:bool=false;
let $logical4430:bool=false;
let $logical4445:bool=false;
let $logical4446:bool=false;
let $logical4448:bool=false;
let $logical4453:bool=false;
let $logical4455:bool=false;
let $logical4459:bool=false;
let $logical4466:bool=false;
let $logical4467:bool=false;
let $nullish4479:f64=NaN;
let $logical4483:bool=false;
let $logical4484:bool=false;
let $logical4485:bool=false;
let $nullish4488:Array<f64>=changetype<Array<f64>>(0);
let $nullish4490:Array<f64>=changetype<Array<f64>>(0);
let $nullish4497:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_white_1014:bool=false;
let scene_ghost_1012:f64=NaN;
let scene_val_1010:f64=NaN;
let scene_oy_1002:f64=NaN;
let scene_ox_1000:f64=NaN;
let scene_ghostAt_959:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_hit_955:bool=false;
let scene_t_953:f64=NaN;
let scene_pal_951:Record4083=changetype<Record4083>(0);
let scene_PALE_949:f64=NaN;
let scene_lights_947:Lights=changetype<Lights>(0);
let scene_bits_945:support_Class619=changetype<support_Class619>(0);
let scene_ps_943:Particles=changetype<Particles>(0);
let scene_to_941:f64=NaN;
let scene_from_939:f64=NaN;
let scene_R_937:Rng=changetype<Rng>(0);
let scene_C_935:Array<f64>=changetype<Array<f64>>(0);
let scene_o_933:Record1034=changetype<Record1034>(0);
let shared_Y1_863:f64=NaN;
let shared_X1_861:f64=NaN;
let shared_shine_859:f64=NaN;
let shared_a_857:f64=NaN;
let shared_r_855:f64=NaN;
let shared_col_853:Record843=changetype<Record843>(0);
let shared_h_852:f64=NaN;
let shared_y_850:f64=NaN;
let shared_x_849:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4360=(numbers_t_415 <= f64(numbers_t0_416)),$logical4360?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4361((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4362()):Array<Array<f64>|null>{const $bind4363:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4363.v_jag)?0.22:$bind4363.v_jag);let shape_depth_485:f64=(isNaN($bind4363.v_depth)?5.0:$bind4363.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4364(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4366:Array<f64>|null=$get4365(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4366![0];let shape_ay_498:f64=$bind4366![1];const $bind4368:Array<f64>|null=$get4367(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4368![0];let shape_by_503:f64=$bind4368![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4372(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4369=shape_L_509,truth($logical4369)?$logical4369:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4370=shape_L_509,truth($logical4370)?$logical4370:1.0)))))) * f64(shape_off_511))))],$get4371(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4373()):Array<Array<Array<f64>|null>>{const $bind4374:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4374.v_count)?3.0:$bind4374.v_count);let shape_len_523:f64=(isNaN($bind4374.v_len)?20.0:$bind4374.v_len);let shape_jag_525:f64=(isNaN($bind4374.v_jag)?0.3:$bind4374.v_jag);let shape_spread_527:f64=(isNaN($bind4374.v_spread)?0.9:$bind4374.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4376:Array<f64>|null=$get4375(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4376![0];let shape_y_538:f64=$bind4376![1];const $bind4378:Array<f64>|null=$get4377(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4378![0];let shape_py_543:f64=$bind4378![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4379(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4384(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4386((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4387(support_R_707,(f64(support_n_709) - f64(2.0))):$get4388(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4389=(support_r_739 <= f64(0.0)),$logical4389?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4390((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4391(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4392(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4393(support_R_750,(f64(support_n_752) - f64(3.0))):$get4394(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2445=$object4395()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4396((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4397=support_opts_786.v_a,(isNaN($nullish4397)?1.0:$nullish4397));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4398=support_opts_786.v_glint,(isNaN($nullish4398)?-(1.0):$nullish4398));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4402=($logical4400=($logical4399=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4399?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4400?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4402?true:(($logical4401=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4401?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4403(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4404=(support_glint_805 >= f64(0.0)),$logical4404?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4405(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4407=($logical4406=(support_u_816 >= f64(0.0)),$logical4406?(support_u_816 <= f64(1.0)):false),$logical4407?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_panel_836(shared_p_848:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_w_851:f64=NaN,$arg4:f64=NaN,$arg5:Record843=changetype<Record843>(0),$arg6:Record844=$object4408()):void{shared_x_849=$arg1;shared_y_850=$arg2;shared_h_852=$arg4;shared_col_853=$arg5;const $bind4409:Record844=$arg6;shared_r_855=(isNaN($bind4409.v_r)?3.0:$bind4409.v_r);shared_a_857=(isNaN($bind4409.v_a)?1.0:$bind4409.v_a);shared_shine_859=($bind4409.v_shine==null?null:$bind4409.v_shine);if(($logical4410=(shared_w_851 < f64(2.0)),$logical4410?true:(shared_h_852 < f64(2.0))))return;
shared_X1_861=(f64(shared_x_849) + f64(shared_w_851));shared_Y1_863=(f64(shared_y_850) + f64(shared_h_852));
shared_p_848.shade(shared_x_849,shared_y_850,shared_X1_861,shared_Y1_863,shared_fn869);}
function shared_fn869(shared_px_870:f64=NaN,shared_py_871:f64=NaN,shared_o_872:PaintValue=changetype<PaintValue>(0)):f64{let shared_cx_874:f64=Math.max(Math.max((f64((f64(shared_x_849) + f64(shared_r_855))) - f64(shared_px_870)),0.0),(f64(shared_px_870) - f64(((f64(shared_X1_861) - f64(shared_r_855))))));let shared_cy_876:f64=Math.max(Math.max((f64((f64(shared_y_850) + f64(shared_r_855))) - f64(shared_py_871)),0.0),(f64(shared_py_871) - f64(((f64(shared_Y1_863) - f64(shared_r_855))))));
let shared_e_878:f64=(($logical4411=(shared_cx_874 > f64(0.0)),$logical4411?(shared_cy_876 > f64(0.0)):false)?(f64(shared_r_855) - f64(hypot(shared_cx_874,shared_cy_876))):Math.min(Math.min(Math.min((f64(shared_px_870) - f64(shared_x_849)),(f64(shared_X1_861) - f64(shared_px_870))),(f64(shared_py_871) - f64(shared_y_850))),(f64(shared_Y1_863) - f64(shared_py_871))));
if((shared_e_878 < f64(0.0)))return NaN;
(shared_o_872.a = shared_a_857);
if((shared_e_878 < f64(1.0)))return shared_col_853.v_outline;
if(((f64(shared_py_871) - f64(shared_y_850)) < f64(2.0)))return shared_col_853.v_rim;
if(((f64(shared_Y1_863) - f64(shared_py_871)) < f64(2.0)))return shared_col_853.v_low;
if((shared_shine_859 != null)){let shared_d_880:f64=Math.abs((f64((f64(shared_px_870) - f64((f64(((f64(shared_py_871) - f64(shared_y_850)))) * f64(0.6))))) - f64(shared_shine_859)));
if((shared_d_880 < f64(1.3)))return WHITE;
if((shared_d_880 < f64(3.0)))return shared_col_853.v_rim;}
return (((f64(shared_py_871) - f64(shared_y_850)) < f64((f64(shared_h_852) * f64(0.45))))?shared_col_853.v_top:shared_col_853.v_body);
return NaN;}
function shared_fn888(shared_C_889:Array<f64>=changetype<Array<f64>>(0)):Record4083{return ($object4412($get4413(shared_C_889,0.0),WHITE,$get4414(shared_C_889,5.0),$get4415(shared_C_889,4.0),$get4416(shared_C_889,3.0),$get4417(shared_C_889,2.0)));
return changetype<Record4083>(0);}
function shared_shake_838(shared_t_899:f64=NaN,shared_amp_900:f64=NaN,shared_t0_901:f64=0.0,shared_len_902:f64=0.3,shared_seed_903:f64=1.0,shared_hz_904:f64=32.0):Array<f64>{if(($logical4418=(shared_t_899 < f64(shared_t0_901)),$logical4418?true:(shared_t_899 > f64((f64(shared_t0_901) + f64(shared_len_902))))))return [0.0,0.0];
let shared_k_906:f64=(f64(1.0) - f64((f64(((f64(shared_t_899) - f64(shared_t0_901)))) / f64(shared_len_902))));
return [round((f64((f64((f64(noise((f64(shared_t_899) * f64(shared_hz_904)),shared_seed_903)) * f64(shared_amp_900))) * f64(shared_k_906))) * f64(1.7))),round((f64((f64((f64(noise((f64(shared_t_899) * f64(shared_hz_904)),(f64(shared_seed_903) + f64(7.0)))) * f64(shared_amp_900))) * f64(shared_k_906))) * f64(1.3)))];
return changetype<Array<f64>>(0);}
function scene_create_908($arg0:Record1034=changetype<Record1034>(0)):Record3302{scene_o_933=$arg0;scene_C_935=fit(scene_o_933.v_palette,8.0);scene_R_937=new Rng(scene_o_933.v_seed);scene_from_939=clamp(scene_o_933.v_from);scene_to_941=clamp(Math.min(scene_o_933.v_to,scene_from_939));
scene_ps_943=new Particles(scene_R_937,null,[$get4424(scene_C_935,7.0),$get4425(scene_C_935,6.0),$get4426(scene_C_935,5.0),$get4427(scene_C_935,3.0)],0);scene_bits_945=new support_Class619();scene_lights_947=new Lights();
scene_PALE_949=mix($get4428(scene_C_935,6.0),hex(-5707265.0),0.5);scene_pal_951=shared_heartPal_884(scene_C_935);
scene_t_953=0.0;scene_hit_955=false;
let scene_end_957:f64=(f64(2.0) - f64(0.05));
scene_ghostAt_959=scene_fn963;
return $object4429(scene_fn968,scene_fn988);
return changetype<Record3302>(0);}
function scene_fn963(scene_t_964:f64=NaN):f64{return (((scene_t_964 < f64(scene_DRAIN_912))?scene_from_939:(f64(scene_from_939) - f64((f64(((f64(scene_from_939) - f64(scene_to_941)))) * f64(ease_inOutQuad(numbers_seg_397(scene_t_964,scene_DRAIN_912,scene_DRAINED_914))))))));
return NaN;}
function scene_fn968(scene_dt_969:f64=NaN):void{(scene_t_953 += scene_dt_969);
if(($logical4430=!(scene_hit_955),$logical4430?(scene_t_953 >= f64(scene_HIT_910)):false)){(scene_hit_955 = true);
scene_lights_947.add((f64(scene_BX_918) + f64((f64((f64(scene_BW_920) * f64(((f64(scene_to_941) + f64(scene_from_939)))))) / f64(2.0)))),(f64(scene_BY_922) + f64(4.0)),50.0,$get4431(scene_C_935,5.0),0.7,0.3);
scene_lights_947.add((f64(scene_BX_918) + f64((f64((f64(scene_BW_920) * f64(((f64(scene_to_941) + f64(scene_from_939)))))) / f64(2.0)))),(f64(scene_BY_922) + f64(4.0)),24.0,WHITE,0.6,0.08);
{let scene_i_971:f64=0.0;for(;(scene_i_971 < f64(12.0));scene_i_971++){let scene_x_973:f64=(f64(scene_BX_918) + f64((f64(scene_BW_920) * f64(scene_R_937.range(scene_to_941,scene_from_939)))));let scene_an_975:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_937.range(-(1.2),1.2)));let scene_sp_977:f64=scene_R_937.range(50.0,130.0);
scene_bits_945.add($object4432(support_B_617.v_SHARD,scene_x_973,(f64(scene_BY_922) + f64(scene_R_937.range(1.0,7.0))),(f64(cos(scene_an_975)) * f64(scene_sp_977)),(f64(sin(scene_an_975)) * f64(scene_sp_977)),0.45,1.2,scene_R_937.range(0.35,0.6),scene_R_937.range(0.0,TAU),scene_R_937.range(-(20.0),20.0),scene_R_937.range(1.5,3.0),[$get4437(scene_C_935,7.0),$get4438(scene_C_935,6.0),$get4439(scene_C_935,5.0),$get4440(scene_C_935,4.0)][i32(Math.floor(scene_R_937.next()*[$get4441(scene_C_935,7.0),$get4442(scene_C_935,6.0),$get4443(scene_C_935,5.0),$get4444(scene_C_935,4.0)].length))]));}}
{let scene_i_979:f64=0.0;for(;(scene_i_979 < f64(10.0));scene_i_979++){let scene_an_981:f64=scene_R_937.range(0.0,TAU);let scene_sp_983:f64=scene_R_937.range(60.0,160.0);
scene_ps_943.spawn(0.0,(f64(scene_BX_918) + f64((f64(scene_BW_920) * f64(scene_R_937.range(scene_to_941,scene_from_939))))),(f64(scene_BY_922) + f64(4.0)),(f64(cos(scene_an_981)) * f64(scene_sp_983)),(f64((f64((f64(sin(scene_an_981)) * f64(scene_sp_983))) * f64(0.6))) - f64(30.0)),scene_R_937.range(0.12,0.26));}}}
if(($logical4446=($logical4445=(scene_t_953 > f64(scene_DRAIN_912)),$logical4445?(scene_t_953 < f64(scene_DRAINED_914)):false),$logical4446?scene_R_937.chance(0.5):false)){let scene_x_985:f64=(f64(scene_BX_918) + f64((f64(scene_BW_920) * f64(scene_ghostAt_959(scene_t_953)))));
scene_ps_943.spawn(0.0,scene_x_985,(f64(scene_BY_922) + f64(scene_R_937.range(1.0,7.0))),scene_R_937.range(-(20.0),60.0),-(scene_R_937.range(20.0,70.0)),scene_R_937.range(0.1,0.22));}
scene_bits_945.update(scene_dt_969);
scene_ps_943.update(scene_dt_969);
scene_lights_947.update(scene_dt_969);}
function scene_fn988(scene_p_989:Writer=changetype<Writer>(0)):void{const $bind4447:Array<f64>=shared_shake_838(scene_t_953,3.0,scene_HIT_910,0.28,scene_o_933.v_seed);let scene_jx_992:f64=$bind4447[0];let scene_jy_994:f64=$bind4447[1];let scene_dip_996:f64=((scene_t_953 > f64(scene_HIT_910))?round((f64((f64(3.0) * f64(exp((f64(-(((f64(scene_t_953) - f64(scene_HIT_910))))) * f64(10.0)))))) * f64(cos((f64(((f64(scene_t_953) - f64(scene_HIT_910)))) * f64(24.0)))))):0.0);
let scene_open_998:f64=(f64(ease_outBack(numbers_seg_397(scene_t_953,0.0,0.14),2.0)) * f64(((f64(1.0) - f64(ease_inBack(numbers_seg_397(scene_t_953,scene_FOLD_916,(f64(scene_FOLD_916) + f64(0.18))),2.0))))));
if((scene_open_998 > f64(0.04))){scene_ox_1000=scene_jx_992;scene_oy_1002=(f64(scene_jy_994) + f64(scene_dip_996));let scene_h_1004:f64=(f64(18.0) * f64(scene_open_998));let scene_y0_1006:f64=(f64(-(9.0)) + f64((f64(((f64(18.0) - f64(scene_h_1004)))) / f64(2.0))));
let scene_red_1008:bool=($logical4448=(scene_t_953 >= f64(scene_HIT_910)),$logical4448?(scene_t_953 < f64((f64(scene_HIT_910) + f64(0.07)))):false);
shared_panel_836(scene_p_989,(f64((f64(scene_BX_918) - f64(22.0))) + f64(scene_ox_1000)),(f64(scene_y0_1006) + f64(scene_oy_1002)),(f64(scene_BW_920) + f64(26.0)),scene_h_1004,(scene_red_1008?$object4449(scene_INK_928,$get4450(scene_C_935,4.0),$get4451(scene_C_935,6.0)):scene_INK_928),$object4452(Math.min(5.0,(f64(scene_h_1004) / f64(2.0)))));
if((scene_open_998 > f64(0.75))){scene_val_1010=((scene_t_953 < f64(scene_HIT_910))?scene_from_939:scene_to_941);scene_ghost_1012=((scene_t_953 < f64(scene_HIT_910))?scene_from_939:scene_ghostAt_959(scene_t_953));scene_white_1014=($logical4453=(scene_t_953 >= f64(scene_HIT_910)),$logical4453?(scene_t_953 < f64((f64(scene_HIT_910) + f64(0.07)))):false);
scene_p_989.rect((f64(scene_BX_918) + f64(scene_ox_1000)),(f64(scene_BY_922) + f64(scene_oy_1002)),scene_BW_920,scene_BH_924,hex(-15463923.0));
scene_p_989.shade((f64(scene_BX_918) + f64(scene_ox_1000)),(f64(scene_BY_922) + f64(scene_oy_1002)),(f64((f64(scene_BX_918) + f64(scene_BW_920))) + f64(scene_ox_1000)),(f64((f64(scene_BY_922) + f64(scene_BH_924))) + f64(scene_oy_1002)),scene_fn1019);
{let scene_i_1027:f64=1.0;for(;(scene_i_1027 < f64(scene_CELLS_926));scene_i_1027++)scene_p_989.rect((f64((f64(scene_BX_918) + f64(scene_ox_1000))) + f64(round((f64(((f64(scene_BW_920) * f64(scene_i_1027)))) / f64(scene_CELLS_926))))),(f64(scene_BY_922) + f64(scene_oy_1002)),1.0,scene_BH_924,hex(-15463923.0));}
if((scene_t_953 > f64(scene_HIT_910)))scene_p_989.rect((f64((f64((f64(scene_BX_918) + f64(scene_ox_1000))) + f64(round((f64(scene_BW_920) * f64(scene_val_1010)))))) - f64(1.0)),(f64(scene_BY_922) + f64(scene_oy_1002)),1.0,scene_BH_924,$get4454(scene_C_935,7.0));
if(($logical4455=(scene_t_953 > f64(scene_DRAIN_912)),$logical4455?(scene_t_953 < f64(scene_DRAINED_914)):false)){let scene_gx_1029:f64=(f64((f64(scene_BX_918) + f64(scene_ox_1000))) + f64((f64(scene_BW_920) * f64(scene_ghost_1012))));
scene_p_989.rect((f64(scene_gx_1029) - f64(1.0)),(f64((f64(scene_BY_922) + f64(scene_oy_1002))) - f64(1.0)),2.0,(f64(scene_BH_924) + f64(2.0)),WHITE);
scene_p_989.glow(scene_gx_1029,(f64((f64(scene_BY_922) + f64(scene_oy_1002))) + f64(4.0)),10.0,$get4456(scene_C_935,5.0),0.6);}
scene_p_989.glow((f64((f64(scene_BX_918) + f64(scene_ox_1000))) + f64((f64((f64(scene_BW_920) * f64(scene_val_1010))) * f64(0.5)))),(f64((f64(scene_BY_922) + f64(scene_oy_1002))) + f64(4.0)),(f64(scene_BW_920) * f64(0.4)),$get4457(scene_C_935,3.0),0.12);
let scene_hk_1031:f64=(f64(scene_t_953) - f64(scene_HIT_910));let scene_hop_1033:f64=((scene_hk_1031 > f64(0.0))?round((f64((f64(-(3.0)) * f64(exp((f64(-(scene_hk_1031)) * f64(12.0)))))) * f64(Math.abs(cos((f64(scene_hk_1031) * f64(22.0))))))):0.0);
$sprite4458(scene_p_989,shared_HEART_882,scene_pal_951,(f64((f64(scene_BX_918) - f64(17.0))) + f64(scene_ox_1000)),(f64((f64(scene_oy_1002) - f64(6.0))) + f64(scene_hop_1033)));
if(($logical4459=(scene_hk_1031 > f64(0.0)),$logical4459?(scene_hk_1031 < f64(0.07)):false))$sprite4462(scene_p_989,shared_HEART_882,$object4463(scene_pal_951,0.0,WHITE,WHITE,WHITE,WHITE,$get4464(scene_C_935,6.0)),(f64((f64(scene_BX_918) - f64(17.0))) + f64(scene_ox_1000)),(f64((f64(scene_oy_1002) - f64(6.0))) + f64(scene_hop_1033)));
scene_p_989.glow((f64((f64(scene_BX_918) - f64(11.0))) + f64(scene_ox_1000)),scene_oy_1002,10.0,$get4465(scene_C_935,4.0),(f64(0.25) + f64(((($logical4466=(scene_hk_1031 > f64(0.0)),$logical4466?(scene_hk_1031 < f64(0.2)):false)?0.4:0.0)))));
if(($logical4467=(scene_t_953 < f64(scene_HIT_910)),$logical4467?((f64(((f64(scene_t_953) * f64(2.5)))) % f64(1.0)) < f64(0.3)):false))sparkle(scene_p_989,(f64((f64(scene_BX_918) - f64(14.0))) + f64(scene_ox_1000)),(f64(scene_oy_1002) - f64(3.0)),2.0,$get4468(scene_C_935,7.0),$get4469(scene_C_935,6.0),0.3);}}
scene_bits_945.draw(scene_p_989);
scene_ps_943.draw();
scene_lights_947.draw();}
function scene_fn1019(scene_x_1020:f64=NaN,scene_y_1021:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1023:f64=(f64(((f64((f64(scene_x_1020) - f64(scene_BX_918))) - f64(scene_ox_1000)))) / f64(scene_BW_920));let scene_v_1025:f64=(f64((f64(scene_y_1021) - f64(scene_BY_922))) - f64(scene_oy_1002));
if((scene_u_1023 < f64(scene_val_1010)))return ((scene_v_1025 < f64(1.0))?$get4470(scene_C_935,6.0):((scene_v_1025 < f64(2.0))?$get4471(scene_C_935,5.0):((scene_v_1025 < f64(5.0))?$get4472(scene_C_935,4.0):((scene_v_1025 < f64(7.0))?$get4473(scene_C_935,3.0):$get4474(scene_C_935,2.0)))));
if((scene_u_1023 < f64(scene_ghost_1012)))return (scene_white_1014?WHITE:((scene_v_1025 < f64(1.0))?WHITE:((scene_v_1025 < f64(6.0))?scene_PALE_949:$get4475(scene_C_935,5.0))));
return ((scene_v_1025 < f64(1.0))?hex(-13098198.0):hex(-14412775.0));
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
let support_PF_615:Record1602=$object4476(1.0,2.0,4.0);
let support_B_617:Record1614=$object4477(0.0,1.0,2.0);
let shared_HEART_882:Array<string>=["..kkk...kkk..",".khhok.khook.","khwhookoooomk","khwoooooooomk","khoooooooommk","kooooooooomdk",".kooooooomdk.","..kooooomdk..","...kooomdk...","....komdk....",".....kdk.....","......k......"];
let shared_heartPal_884:((a0:Array<f64>)=>Record4083)=shared_fn888;
let scene_HIT_910:f64=0.2;let scene_DRAIN_912:f64=0.62;let scene_DRAINED_914:f64=1.05;let scene_FOLD_916:f64=1.62;
let scene_BX_918:f64=-(48.0);let scene_BW_920:f64=104.0;let scene_BY_922:f64=-(4.0);let scene_BH_924:f64=8.0;let scene_CELLS_926:f64=10.0;
let scene_INK_928:Record843=$object4478(hex(-15463923.0),hex(-10469302.0),hex(-13098198.0),hex(-14083810.0),hex(-15134700.0));
function $array4361(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4362():Record473{const r=new Record473();return r;}
function $get4364(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4365(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4367(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4371(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4372(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4373():Record514{const r=new Record514();return r;}
function $get4375(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4377(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4379(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4382(a0:f64):Record1525{const r=new Record1525();r.v_length=a0;return r;}
function $from4384(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4386(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4390(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4395():Record2445{const r=new Record2445();return r;}
function $array4396(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4408():Record844{const r=new Record844();return r;}
function $get4413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4412(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record4083{const r=new Record4083();r.v_k=a0;r.v_w=a1;r.v_h=a2;r.v_o=a3;r.v_m=a4;r.v_d=a5;return r;}
function $get4420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4419(a0:Rng,a1:Array<f64>):Record3223{const r=new Record3223();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get4424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4429(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3302{const r=new Record3302();r.v_update=a0;r.v_draw=a1;return r;}
function $get4431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4432(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1659|null{const r=new Record1659();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_life=a7;r.v_a=a8;r.v_va=a9;r.v_s=a10;r.v_c=a11;return r;}
function $get4450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4449(a0:Record843,a1:f64,a2:f64):Record843{const r=new Record843();if(!isNaN(a0!.v_outline)){r.v_outline=a0!.v_outline;}if(!isNaN(a0!.v_rim)){r.v_rim=a0!.v_rim;}if(!isNaN(a0!.v_low)){r.v_low=a0!.v_low;}if(!isNaN(a0!.v_top)){r.v_top=a0!.v_top;}if(!isNaN(a0!.v_body)){r.v_body=a0!.v_body;}r.v_outline=a1;r.v_rim=a2;return r;}
function $object4452(a0:f64):Record844{const r=new Record844();r.v_r=a0;return r;}
function $get4454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $sprite4458(p:Writer,rows:Array<string>,pal:Record4083,x:f64,y:f64):void{p.sprite(rows!,[107.0,pal.v_k,119.0,pal.v_w,104.0,pal.v_h,111.0,pal.v_o,109.0,pal.v_m,100.0,pal.v_d],x,y,NaN,1.0,1.0,false,false);}
function $get4461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4460(a0:Record4083,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record4083{const r=new Record4083();if(!isNaN(a0!.v_k)){r.v_k=a0!.v_k;}if(!isNaN(a0!.v_w)){r.v_w=a0!.v_w;}if(!isNaN(a0!.v_h)){r.v_h=a0!.v_h;}if(!isNaN(a0!.v_o)){r.v_o=a0!.v_o;}if(!isNaN(a0!.v_m)){r.v_m=a0!.v_m;}if(!isNaN(a0!.v_d)){r.v_d=a0!.v_d;}r.v_k=a1;r.v_w=a2;r.v_h=a3;r.v_o=a4;r.v_m=a5;r.v_d=a6;return r;}
function $sprite4462(p:Writer,rows:Array<string>,pal:Record4083,x:f64,y:f64):void{p.sprite(rows!,[107.0,pal.v_k,119.0,pal.v_w,104.0,pal.v_h,111.0,pal.v_o,109.0,pal.v_m,100.0,pal.v_d],x,y,NaN,1.0,1.0,false,false);}
function $get4464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4463(a0:Record4083,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record4083{const r=new Record4083();if(!isNaN(a0!.v_k)){r.v_k=a0!.v_k;}if(!isNaN(a0!.v_w)){r.v_w=a0!.v_w;}if(!isNaN(a0!.v_h)){r.v_h=a0!.v_h;}if(!isNaN(a0!.v_o)){r.v_o=a0!.v_o;}if(!isNaN(a0!.v_m)){r.v_m=a0!.v_m;}if(!isNaN(a0!.v_d)){r.v_d=a0!.v_d;}r.v_k=a1;r.v_w=a2;r.v_h=a3;r.v_o=a4;r.v_m=a5;r.v_d=a6;return r;}
function $get4465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4469(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4470(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4471(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4475(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4476(a0:f64,a1:f64,a2:f64):Record1602{const r=new Record1602();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4477(a0:f64,a1:f64,a2:f64):Record1614{const r=new Record1614();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4478(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record843{const r=new Record843();r.v_outline=a0;r.v_rim=a1;r.v_top=a2;r.v_body=a3;r.v_low=a4;return r;}
function $object4480(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1659|null,a12:f64,a13:f64):Record1659|null{const r=new Record1659();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4482(a:Array<Record1659|null>,i:f64):Record1659|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1659>(0);}
function $array4489(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4496():Record1624{const r=new Record1624();return r;}
let savedFx:Record3302=changetype<Record3302>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1034();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_from=PARAM[6];o.v_to=PARAM[7];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_908(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
