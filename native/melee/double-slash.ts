// Native port of melee/double-slash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record3794{v_a0:f64=NaN;v_dir:f64=NaN;v_sy:f64=NaN;v_k:f64=NaN;v_R:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_t0:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_sweep:f64=NaN;v_hold:f64=NaN;v_trail:f64=NaN;v_hot:f64=NaN;v_span:f64=NaN;v_W:f64=NaN;v_lens:bool=false;v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record941{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3109{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3201{v_a:f64=NaN;v_r:f64=NaN;v_v:f64=NaN;v_arc:f64=NaN;}
class Record3259{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record1017>=changetype<Array<Record1017>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record982=$object3949()){(this.v_list = []);
(this.v_ground = ($nullish3950=support_opts_320.v_ground,($nullish3950==null?(support_fn323):$nullish3950)));}
add(support_b_330:Record1017=changetype<Record1017>(0)):void{let support_life_332:f64=($nullish3938=support_b_330.v_life,(isNaN($nullish3938)?1.0:$nullish3938));
this.v_list.push($object3939(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record1017=this.v_list[i32(support_i_344)];
if((((support_b_346.v_life -= support_dt_342)) <= f64(0.0))){this.v_list.splice(i32(support_i_344),i32(1.0));
continue;}
if(support_b_346.v_rest)continue;
(support_b_346.v_vy += ((support_GRAVITY_308 * support_b_346.v_g) * support_dt_342));
(support_b_346.v_vx -= ((support_b_346.v_vx * support_b_346.v_drag) * support_dt_342));
(support_b_346.v_vy -= ((support_b_346.v_vy * support_b_346.v_drag) * support_dt_342));
(support_b_346.v_x += (support_b_346.v_vx * support_dt_342));
(support_b_346.v_y += (support_b_346.v_vy * support_dt_342));
(support_b_346.v_a += (support_b_346.v_va * support_dt_342));
let support_floor_348:f64=this.v_ground(support_b_346.v_x);let support_sp_350:f64=support_b_346.v_vy;
if(($logical3942=($logical3941=(support_b_346.v_g <= f64(0.0)),$logical3941?true:(support_b_346.v_y < f64(support_floor_348))),$logical3942?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3943=(support_b_346.v_bounce > f64(0.0)),$logical3943?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3944=this.v_list;for(let $i3945:i32=0;$i3945<$items3944.length;$i3945++){let support_b_358:Record1017=$items3944[$i3945];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3947((($nullish3948=support_b_358.v_ramp,($nullish3948==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3948))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record960{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record972{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1017{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record982{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3889:bool=false;
let $logical3896:f64=NaN;
let $logical3899:bool=false;
let $logical3900:f64=NaN;
let $logical3901:f64=NaN;
let $logical3903:f64=NaN;
let $nullish3905:f64=NaN;
let $logical3906:bool=false;
let $logical3907:bool=false;
let $logical3908:bool=false;
let $logical3909:bool=false;
let $logical3910:bool=false;
let $logical3913:f64=NaN;
let $logical3920:bool=false;
let $logical3921:bool=false;
let $logical3922:bool=false;
let $logical3923:bool=false;
let $logical3927:bool=false;
let $logical3928:bool=false;
let $logical3929:bool=false;
let $logical3934:bool=false;
let $nullish3938:f64=NaN;
let $logical3941:bool=false;
let $logical3942:bool=false;
let $logical3943:bool=false;
let $nullish3946:Array<f64>=changetype<Array<f64>>(0);
let $nullish3948:Array<f64>=changetype<Array<f64>>(0);
let $nullish3950:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_closed_894:bool=false;
let scene_cut2_892:bool=false;
let scene_cut1_890:bool=false;
let scene_t_888:f64=NaN;
let scene_CLOSE_886:f64=NaN;
let scene_slivers_879:Array<Record3201>=changetype<Array<Record3201>>(0);
let scene_ends_877:Array<Record3794>=changetype<Array<Record3794>>(0);
let scene_up_875:Record3794=changetype<Record3794>(0);
let scene_down_873:Record3794=changetype<Record3794>(0);
let scene_Y_871:f64=NaN;
let scene_X_869:f64=NaN;
let scene_lights_867:Lights=changetype<Lights>(0);
let scene_ps_862:Particles=changetype<Particles>(0);
let scene_Rg_860:Rng=changetype<Rng>(0);
let scene_C_858:Array<f64>=changetype<Array<f64>>(0);
let shared_th_756:f64=NaN;
let shared_W_732:f64=NaN;
let shared_T_730:f64=NaN;
let shared_U_728:f64=NaN;
let shared_age_726:f64=NaN;
let shared_hot_720:f64=NaN;
let shared_n_716:f64=NaN;
let shared_R_714:Array<f64>=changetype<Array<f64>>(0);
let shared_s_708:Record3794=changetype<Record3794>(0);
let shared_rIn_612:f64=NaN;
let shared_pad_598:f64=NaN;
let shared_half_597:f64=NaN;
let shared_fn_596:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_594:f64=NaN;
let shared_u0_593:f64=NaN;
let shared_s_592:Record3794=changetype<Record3794>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3888(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3889=(support_r_434 <= f64(0.0)),$logical3889?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3890(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn489(shared_o_490:Record3794=changetype<Record3794>(0)):Record3794{return ($object3891(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_490));
return changetype<Record3794>(0);}
function shared_through_465(shared_x_502:f64=NaN,shared_y_503:f64=NaN,shared_th_504:f64=NaN,shared_dir_505:f64=NaN,shared_R_506:f64=NaN,shared_span_507:f64=NaN,shared_at_508:f64=0.55,shared_extra_509:Record3794=$object3892()):Record3794{let shared_a_511:f64=(shared_th_504 - (((shared_dir_505 * Math.PI)) / 2.0));
return shared_swing_485($object3893((shared_x_502 - (cos(shared_a_511) * shared_R_506)),(shared_y_503 - (sin(shared_a_511) * shared_R_506)),shared_R_506,1.0,0.0,(shared_a_511 - ((shared_dir_505 * shared_span_507) * shared_at_508)),shared_dir_505,shared_span_507,shared_extra_509));
return changetype<Record3794>(0);}
function shared_onSwing_467(shared_s_518:Record3794=changetype<Record3794>(0),shared_r_519:f64=NaN,shared_u_520:f64=NaN):Array<f64>{let shared_a_522:f64=(shared_s_518.v_a0 + (shared_s_518.v_dir * shared_u_520));let shared_lx_524:f64=(cos(shared_a_522) * shared_r_519);let shared_ly_526:f64=(((sin(shared_a_522) * shared_r_519) * shared_s_518.v_sy) - (shared_s_518.v_k * ((shared_s_518.v_R - shared_r_519))));let shared_c_528:f64=cos(shared_s_518.v_rot);let shared_n_530:f64=sin(shared_s_518.v_rot);
return [((shared_s_518.v_cx + (shared_lx_524 * shared_c_528)) - (shared_ly_526 * shared_n_530)),((shared_s_518.v_cy + (shared_lx_524 * shared_n_530)) + (shared_ly_526 * shared_c_528))];
return changetype<Array<f64>>(0);}
function shared_travel_469(shared_s_536:Record3794=changetype<Record3794>(0),shared_u_537:f64=NaN):Record3794{const $bind3894:Array<f64>=shared_onSwing_467(shared_s_536,shared_s_536.v_R,shared_u_537);let shared_x0_540:f64=$bind3894[0];let shared_y0_542:f64=$bind3894[1];const $bind3895:Array<f64>=shared_onSwing_467(shared_s_536,shared_s_536.v_R,(shared_u_537 + 0.01));let shared_x1_545:f64=$bind3895[0];let shared_y1_547:f64=$bind3895[1];let shared_l_549:f64=($logical3896=hypot((shared_x1_545 - shared_x0_540),(shared_y1_547 - shared_y0_542)),truth($logical3896)?$logical3896:1.0);
return $object3897(shared_x0_540,shared_y0_542,(((shared_x1_545 - shared_x0_540)) / shared_l_549),(((shared_y1_547 - shared_y0_542)) / shared_l_549),(shared_s_536.v_a0 + (shared_s_536.v_dir * shared_u_537)));
return changetype<Record3794>(0);}
function shared_plane_471(shared_s_556:Record3794=changetype<Record3794>(0),shared_x_557:f64=NaN,shared_y_558:f64=NaN):Array<f64>{let shared_c_560:f64=cos(shared_s_556.v_rot);let shared_n_562:f64=sin(shared_s_556.v_rot);let shared_dx_564:f64=(shared_x_557 - shared_s_556.v_cx);let shared_dy_566:f64=(shared_y_558 - shared_s_556.v_cy);let shared_lx_568:f64=((shared_dx_564 * shared_c_560) + (shared_dy_566 * shared_n_562));let shared_ly_570:f64=((-(shared_dx_564) * shared_n_562) + (shared_dy_566 * shared_c_560));
if(!(truth(shared_s_556.v_k)))return [hypot(shared_lx_568,(shared_ly_570 / shared_s_556.v_sy)),atan2((shared_ly_570 / shared_s_556.v_sy),shared_lx_568)];
let shared_m_572:f64=(shared_ly_570 + (shared_s_556.v_k * shared_s_556.v_R));let shared_A_574:f64=((shared_s_556.v_sy * shared_s_556.v_sy) - (shared_s_556.v_k * shared_s_556.v_k));let shared_B_576:f64=((2.0 * shared_m_572) * shared_s_556.v_k);let shared_Cc_578:f64=((((shared_lx_568 * shared_lx_568) * shared_s_556.v_sy) * shared_s_556.v_sy) + (shared_m_572 * shared_m_572));
let shared_r_580:f64=(((-(shared_B_576) + Math.sqrt(((shared_B_576 * shared_B_576) + ((4.0 * shared_A_574) * shared_Cc_578))))) / ((2.0 * shared_A_574)));
return [shared_r_580,atan2((((shared_m_572 - (shared_s_556.v_k * shared_r_580))) / shared_s_556.v_sy),shared_lx_568)];
return changetype<Array<f64>>(0);}
function shared_smear_473(shared_p_591:Writer=changetype<Writer>(0),$arg1:Record3794=changetype<Record3794>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_595:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_592=$arg1;shared_u0_593=$arg2;shared_u1_594=$arg3;shared_fn_596=$arg5;shared_half_597=$arg6;shared_pad_598=$arg7;if(((shared_u1_594 - shared_u0_593) < f64(0.005)))return;
let shared_c_600:f64=cos(shared_s_592.v_rot);let shared_n_602:f64=sin(shared_s_592.v_rot);let shared_A_604:f64=((shared_s_592.v_R + shared_pad_598) + 1.0);let shared_Bn_606:f64=((shared_A_604 * shared_s_592.v_sy) + (shared_s_592.v_k * ((shared_wMax_595 + 2.0))));
let shared_hx_608:f64=(hypot((shared_A_604 * shared_c_600),(shared_Bn_606 * shared_n_602)) + 1.0);let shared_hy_610:f64=(hypot((shared_A_604 * shared_n_602),(shared_Bn_606 * shared_c_600)) + 1.0);shared_rIn_612=((shared_s_592.v_R - shared_wMax_595) - 1.0);
let shared_over_614:f64=(((Math.abs(shared_n_602) * shared_A_604) + (shared_s_592.v_k * ((shared_wMax_595 + 2.0)))) + 2.0);let shared_y0_616:f64=((shared_half_597 > f64(0.0))?(shared_s_592.v_cy - shared_over_614):(shared_s_592.v_cy - shared_hy_610));let shared_y1_618:f64=((shared_half_597 < f64(0.0))?(shared_s_592.v_cy + shared_over_614):(shared_s_592.v_cy + shared_hy_610));
shared_p_591.shade((shared_s_592.v_cx - shared_hx_608),shared_y0_616,(shared_s_592.v_cx + shared_hx_608),shared_y1_618,shared_fn624);}
function shared_fn624(shared_x_625:f64=NaN,shared_y_626:f64=NaN,shared_out_627:PaintValue=changetype<PaintValue>(0)):f64{const $bind3898:Array<f64>=shared_plane_471(shared_s_592,shared_x_625,shared_y_626);let shared_r_630:f64=$bind3898[0];let shared_a_632:f64=$bind3898[1];
if(($logical3899=(shared_r_630 > f64((shared_s_592.v_R + shared_pad_598))),$logical3899?true:(shared_r_630 < f64(shared_rIn_612))))return NaN;
if(($logical3900=shared_half_597,truth($logical3900)?((((sin(shared_a_632) < f64(0.0))?-(1.0):1.0)) != shared_half_597):false))return NaN;
let shared_u_634:f64=(((shared_s_592.v_dir * ((shared_a_632 - shared_s_592.v_a0)))) % TAU);
if((shared_u_634 < f64(0.0)))(shared_u_634 += TAU);
while((shared_u_634 < f64(shared_u0_593)))(shared_u_634 += TAU);
if((shared_u_634 > f64(shared_u1_594)))return NaN;
return shared_fn_596(shared_u_634,shared_r_630,shared_out_627,shared_a_632);
return NaN;}
function shared_traceF_475(shared_p_646:Writer=changetype<Writer>(0),shared_s_647:Record3794=changetype<Record3794>(0),shared_r_648:f64=NaN,shared_u0_649:f64=NaN,shared_u1_650:f64=NaN,shared_c_651:f64=NaN,shared_a_652:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_653:f64=0.0,shared_step_654:f64=0.6):void{let shared_du_656:f64=(shared_step_654 / Math.max(4.0,shared_r_648));
{let shared_u_658:f64=shared_u0_649;for(;(shared_u_658 <= f64(shared_u1_650));(shared_u_658 += shared_du_656)){let shared_g_660:f64=(shared_s_647.v_a0 + (shared_s_647.v_dir * shared_u_658));
if(($logical3901=shared_half_653,truth($logical3901)?((((sin(shared_g_660) < f64(0.0))?-(1.0):1.0)) != shared_half_653):false))continue;
const $bind3902:Array<f64>=shared_onSwing_467(shared_s_647,shared_r_648,shared_u_658);let shared_x_663:f64=$bind3902[0];let shared_y_665:f64=$bind3902[1];let shared_k_667:f64=shared_a_652(shared_u_658);
if((shared_k_667 > f64(0.0)))shared_p_646.dot(shared_x_663,shared_y_665,shared_c_651,shared_k_667);}}}
function shared_glowAlongF_477(shared_p_680:Writer=changetype<Writer>(0),shared_s_681:Record3794=changetype<Record3794>(0),shared_r_682:f64=NaN,shared_u0_683:f64=NaN,shared_u1_684:f64=NaN,shared_rad_685:f64=NaN,shared_c_686:f64=NaN,shared_k_687:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_688:f64=0.0,shared_step_689:f64=0.35):void{{let shared_u_691:f64=shared_u0_683;for(;(shared_u_691 <= f64(shared_u1_684));(shared_u_691 += shared_step_689)){let shared_g_693:f64=(shared_s_681.v_a0 + (shared_s_681.v_dir * shared_u_691));
if(($logical3903=shared_half_688,truth($logical3903)?((((sin(shared_g_693) < f64(0.0))?-(1.0):1.0)) != shared_half_688):false))continue;
const $bind3904:Array<f64>=shared_onSwing_467(shared_s_681,shared_r_682,shared_u_691);let shared_x_696:f64=$bind3904[0];let shared_y_698:f64=$bind3904[1];let shared_kk_700:f64=shared_k_687(shared_u_691);
if((shared_kk_700 > f64(0.004)))shared_p_680.glow(shared_x_696,shared_y_698,shared_rad_685,shared_c_686,shared_kk_700);}}}
function shared_slash_479(shared_p_707:Writer=changetype<Writer>(0),$arg1:Record3794=changetype<Record3794>(0),shared_t_709:f64=NaN,shared_half_710:f64=0.0):void{shared_s_708=$arg1;let shared_u_712:f64=(shared_t_709 - shared_s_708.v_t0);
if((shared_u_712 < f64(0.0)))return;
shared_R_714=shared_s_708.v_ramp;shared_n_716=shared_R_714.length;let shared_life_718:f64=((shared_s_708.v_sweep + shared_s_708.v_hold) + shared_s_708.v_trail);shared_hot_720=($nullish3905=shared_s_708.v_hot,(isNaN($nullish3905)?0.0:$nullish3905));
let shared_head_722:f64=ease_outExpo(clamp((shared_u_712 / shared_s_708.v_sweep)));let shared_tail_724:f64=smooth((shared_s_708.v_sweep + shared_s_708.v_hold),shared_life_718,shared_u_712);shared_age_726=clamp((shared_u_712 / shared_life_718));
shared_U_728=(shared_s_708.v_span * shared_head_722);shared_T_730=(shared_s_708.v_span * shared_tail_724);shared_W_732=(shared_s_708.v_W * ((1.0 - (shared_tail_724 * 0.55))));
if(($logical3906=(shared_tail_724 < f64(1.0)),$logical3906?((shared_U_728 - shared_T_730) > f64(0.01)):false)){shared_smear_473(shared_p_707,shared_s_708,shared_T_730,shared_U_728,shared_W_732,shared_fn738,shared_half_710,1.0);
shared_glowAlongF_477(shared_p_707,shared_s_708,(shared_s_708.v_R - (shared_W_732 * 0.4)),shared_T_730,shared_U_728,(5.0 + shared_W_732),shared_R_714[i32((shared_n_716 - 3.0))],shared_fn753,shared_half_710,0.3);}
shared_th_756=(0.7 * ((1.0 - clamp(((((shared_u_712 - shared_s_708.v_sweep) - shared_s_708.v_hold)) / ((shared_s_708.v_trail + 0.2)))))));
if(($logical3907=(shared_tail_724 > f64(0.02)),$logical3907?(shared_th_756 > f64(0.0)):false))shared_traceF_475(shared_p_707,shared_s_708,(shared_s_708.v_R - 0.5),0.0,shared_T_730,shared_R_714[i32(2.0)],shared_fn760,shared_half_710,0.6);}
function shared_fn738(shared_uu_739:f64=NaN,shared_r_740:f64=NaN,shared_out_741:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let shared_v_743:f64=(((shared_uu_739 - shared_T_730)) / ((shared_U_728 - shared_T_730)));let shared_w_745:f64=(shared_W_732 * pow(sin((Math.PI * pow(shared_v_743,(shared_s_708.v_lens?1.0:2.2)))),(shared_s_708.v_lens?0.75:0.6)));
if((shared_w_745 < f64(0.35)))return NaN;
let shared_q_747:f64=(((shared_s_708.v_R - shared_r_740)) / shared_w_745);
if(($logical3908=(shared_q_747 < f64(0.0)),$logical3908?true:(shared_q_747 > f64(1.0))))return NaN;
let shared_ci_749:f64=(($logical3910=(($logical3909=(shared_q_747 < f64(0.22)),$logical3909?(shared_age_726 < f64(0.5)):false)),$logical3910?true:(shared_q_747 < f64((shared_hot_720 * 0.7))))?0.0:round(((((((shared_q_747 * ((shared_n_716 - 1.0))) * 0.75) + (shared_age_726 * 2.4)) - (shared_v_743 * 0.8)) + 0.4) - (shared_hot_720 * 3.0))));
(shared_out_741.c = shared_R_714[i32(((shared_n_716 - 1.0) - clamp(shared_ci_749,0.0,(shared_n_716 - 1.0))))]);
(shared_out_741.a = Math.min(1.0,(shared_v_743 / ((shared_s_708.v_lens?0.1:0.4)))));
return NaN;}
function shared_fn753(shared_uu_754:f64=NaN):f64{return ((((0.22 + (shared_hot_720 * 0.3))) * ((1.0 - shared_age_726))) * ((((shared_uu_754 - shared_T_730)) / ((shared_U_728 - shared_T_730)))));
return NaN;}
function shared_fn760(shared_uu_761:f64=NaN):f64{return (shared_th_756 * ((0.4 + ((0.6 * shared_uu_761) / shared_s_708.v_span))));
return NaN;}
function shared_fn767(shared_s_768:Record3794=changetype<Record3794>(0)):Record3794{return shared_travel_469($object3911(shared_s_768,(shared_s_768.v_R - (shared_s_768.v_W * 0.3))),shared_s_768.v_span);
return changetype<Record3794>(0);}
function shared_shavings_481(shared_ps_778:Particles=changetype<Particles>(0),shared_R_779:Rng=changetype<Rng>(0),shared_s_780:Record3794=changetype<Record3794>(0),shared_n_781:f64=NaN,shared_colors_782:Array<f64>=changetype<Array<f64>>(0),shared_from_783:f64=0.3):void{{let shared_i_785:f64=0.0;for(;(shared_i_785 < f64(shared_n_781));shared_i_785++){const $bind3912:Array<f64>=shared_onSwing_467(shared_s_780,shared_s_780.v_R,(shared_s_780.v_span * shared_R_779.range(shared_from_783,1.0)));let shared_x_788:f64=$bind3912[0];let shared_y_790:f64=$bind3912[1];let shared_ox_792:f64=(shared_x_788 - shared_s_780.v_cx);let shared_oy_794:f64=(shared_y_790 - shared_s_780.v_cy);let shared_l_796:f64=($logical3913=hypot(shared_ox_792,shared_oy_794),truth($logical3913)?$logical3913:1.0);let shared_sp_798:f64=shared_R_779.range(30.0,100.0);
shared_ps_778.spawn(1.0,shared_x_788,shared_y_790,(((shared_ox_792 / shared_l_796)) * shared_sp_798),(Math.min(25.0,(((shared_oy_794 / shared_l_796)) * shared_sp_798)) - 10.0),shared_R_779.range(0.25,0.55),shared_colors_782[i32(Math.floor(shared_R_779.next()*shared_colors_782.length))],0.6);}}}
function shared_sliver_483(shared_p_809:Writer=changetype<Writer>(0),shared_x_810:f64=NaN,shared_y_811:f64=NaN,shared_a_812:f64=NaN,shared_r_813:f64=NaN,shared_arc_814:f64=NaN,shared_c_815:f64=NaN,shared_k_816:f64=NaN):void{let shared_n_818:f64=Math.ceil(((shared_r_813 * shared_arc_814) * 2.2));
{let shared_j_820:f64=0.0;for(;(shared_j_820 <= f64(shared_n_818));shared_j_820++){let shared_u_822:f64=((shared_j_820 / shared_n_818) - 0.5);let shared_th_824:f64=(shared_a_812 + (shared_u_822 * shared_arc_814));let shared_w_826:f64=(1.4 * ((1.0 - (Math.abs(shared_u_822) * 2.0))));
{let shared_o_828:f64=(-(shared_w_826) * 0.5);for(;(shared_o_828 <= f64(((shared_w_826 * 0.5) + 0.01)));(shared_o_828 += 0.5))shared_p_809.dot((shared_x_810 + (cos(shared_th_824) * ((shared_r_813 + shared_o_828)))),(shared_y_811 + (sin(shared_th_824) * ((shared_r_813 + shared_o_828)))),shared_c_815,shared_k_816);}}}}
function scene_fn845(scene_x_846:f64=NaN,scene_y_847:f64=NaN,scene_th_848:f64=NaN,scene_dir_849:f64=NaN,scene_span_850:f64=NaN,scene_extra_851:Record3794=changetype<Record3794>(0)):Record3794{return shared_through_465(scene_x_846,scene_y_847,scene_th_848,scene_dir_849,scene_R0_834,scene_span_850,0.55,scene_extra_851);
return changetype<Record3794>(0);}
function scene_create_830(scene_o_856:Record941=changetype<Record941>(0)):Record3259{scene_C_858=fit(scene_o_856.v_palette,7.0);scene_Rg_860=new Rng(scene_o_856.v_seed);scene_ps_862=new Particles(scene_Rg_860,scene_fn865,scene_o_856.v_sparks,0);scene_lights_867=new Lights();
scene_X_869=34.0;scene_Y_871=-(23.0);
scene_down_873=scene_cut_836(scene_X_869,scene_Y_871,0.72,1.0,0.84,$object3915(10.0,0.0,0.06,0.07,0.24,scene_C_858,true));
scene_up_875=scene_cut_836(scene_X_869,scene_Y_871,-(0.66),-(1.0),0.84,$object3916(11.0,scene_UP_832,0.06,0.06,0.26,scene_C_858,true));
scene_ends_877=[shared_slashEnd_763(scene_down_873),shared_slashEnd_763(scene_up_875)];scene_slivers_879=$array3917([-(2.4),-(1.1),0.2,1.6],scene_fn883);
scene_CLOSE_886=(scene_UP_832 + 0.012);
scene_t_888=0.0;scene_cut1_890=false;scene_cut2_892=false;scene_closed_894=false;
return $object3918(scene_fn898,scene_fn916);
return changetype<Record3259>(0);}
function scene_fn865($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn883(scene_a_884:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record3201{return ($object3919((scene_a_884 + scene_Rg_860.range(-(0.2),0.2)),scene_Rg_860.range(5.0,8.0),scene_Rg_860.range(70.0,120.0),scene_Rg_860.range(0.4,0.7)));
return changetype<Record3201>(0);}
function scene_fn898(scene_dt_899:f64=NaN):void{(scene_t_888 += scene_dt_899);
if(($logical3920=!(scene_cut1_890),$logical3920?(scene_t_888 >= f64(scene_down_873.v_sweep)):false)){(scene_cut1_890 = true);
shared_shavings_481(scene_ps_862,scene_Rg_860,scene_down_873,10.0,[scene_C_858[i32(4.0)],scene_C_858[i32(5.0)]],0.3);
{let scene_i_901:f64=0.0;for(;(scene_i_901 < f64(6.0));scene_i_901++){let scene_a_903:f64=(atan2(scene_ends_877[i32(0.0)].v_dy,scene_ends_877[i32(0.0)].v_dx) + scene_Rg_860.range(-(0.5),0.5));let scene_sp_905:f64=scene_Rg_860.range(120.0,300.0);
scene_ps_862.spawn(0.0,scene_ends_877[i32(0.0)].v_x,scene_ends_877[i32(0.0)].v_y,(cos(scene_a_903) * scene_sp_905),(sin(scene_a_903) * scene_sp_905),scene_Rg_860.range(0.12,0.3));}}}
if(($logical3921=!(scene_closed_894),$logical3921?(scene_t_888 >= f64(scene_CLOSE_886)):false)){(scene_closed_894 = true);
scene_lights_867.add(scene_X_869,scene_Y_871,56.0,scene_C_858[i32(3.0)],0.45,0.4);
scene_lights_867.add(scene_X_869,scene_Y_871,18.0,WHITE,0.6,0.08);
{let scene_i_907:f64=0.0;for(;(scene_i_907 < f64(18.0));scene_i_907++){let scene_a_909:f64=(scene_Rg_860.range(-(Math.PI),Math.PI) * 0.8);let scene_sp_911:f64=scene_Rg_860.range(140.0,360.0);
scene_ps_862.spawn(0.0,scene_X_869,scene_Y_871,(cos(scene_a_909) * scene_sp_911),((sin(scene_a_909) * scene_sp_911) - 40.0),scene_Rg_860.range(0.14,0.4));}}
{let scene_i_913:f64=0.0;for(;(scene_i_913 < f64(5.0));scene_i_913++)scene_ps_862.spawn(6.0,(scene_X_869 + scene_Rg_860.range(-(14.0),14.0)),(scene_Y_871 + scene_Rg_860.range(-(12.0),12.0)),0.0,-(4.0),scene_Rg_860.range(0.2,0.4),(scene_Rg_860.chance(0.5)?scene_C_858[i32(5.0)]:WHITE),scene_Rg_860.range(1.0,2.2),scene_Rg_860.range(0.05,0.2));}}
if(($logical3922=!(scene_cut2_892),$logical3922?(scene_t_888 >= f64((scene_UP_832 + scene_up_875.v_sweep))):false)){(scene_cut2_892 = true);
shared_shavings_481(scene_ps_862,scene_Rg_860,scene_up_875,12.0,[scene_C_858[i32(4.0)],scene_C_858[i32(5.0)]],0.3);}
scene_ps_862.update(scene_dt_899);
scene_lights_867.update(scene_dt_899);}
function scene_fn916(scene_p_917:Writer=changetype<Writer>(0)):void{let scene_flash_919:f64=(($logical3923=(scene_t_888 >= f64(scene_CLOSE_886)),$logical3923?(scene_t_888 < f64((scene_CLOSE_886 + 0.07))):false)?1.0:0.0);
(scene_down_873.v_hot = (scene_up_875.v_hot = scene_flash_919));
shared_slash_479(scene_p_917,scene_down_873,scene_t_888,0.0);
shared_slash_479(scene_p_917,scene_up_875,scene_t_888,0.0);
{const $items3924=[[scene_down_873,scene_ends_877[i32(0.0)]],[scene_up_875,scene_ends_877[i32(1.0)]]];for(let $i3925:i32=0;$i3925<$items3924.length;$i3925++){const $bind3926:Array<Record3794>=$items3924[$i3925];let scene_s_922:Record3794=$bind3926[0];let scene_e_924:Record3794=$bind3926[1];{let scene_g_926:f64=((scene_t_888 - scene_s_922.v_t0) - (scene_s_922.v_sweep * 0.6));
if(($logical3927=(scene_g_926 > f64(0.0)),$logical3927?(scene_g_926 < f64(0.2)):false))sparkle(scene_p_917,scene_e_924.v_x,scene_e_924.v_y,((7.0 * ease_outBack(Math.min(1.0,(scene_g_926 / 0.05)))) * ((1.0 - (scene_g_926 / 0.2)))),scene_C_858[i32(5.0)],scene_C_858[i32(3.0)],0.5);}}}
let scene_q_928:f64=(scene_t_888 - scene_CLOSE_886);
if(($logical3928=(scene_q_928 >= f64(0.0)),$logical3928?(scene_q_928 < f64(0.26)):false)){let scene_k_930:f64=(scene_q_928 / 0.26);
support_flare_304(scene_p_917,scene_X_869,scene_Y_871,(22.0 * pow((1.0 - scene_k_930),1.4)),(1.0 - scene_k_930),scene_C_858);
scene_p_917.glow(scene_X_869,scene_Y_871,34.0,scene_C_858[i32(4.0)],(0.35 * ((1.0 - scene_k_930))));}
if(($logical3929=(scene_q_928 >= f64(0.03)),$logical3929?(scene_q_928 < f64(0.15)):false)){let scene_k_932:f64=(((scene_q_928 - 0.03)) / 0.12);
{const $items3930=scene_slivers_879;for(let $i3931:i32=0;$i3931<$items3930.length;$i3931++){let scene_s_934:Record3201=$items3930[$i3931];shared_sliver_483(scene_p_917,scene_X_869,scene_Y_871,scene_s_934.v_a,(scene_s_934.v_r + (scene_s_934.v_v * ((scene_q_928 - 0.03)))),(scene_s_934.v_arc * ((1.0 - (0.4 * scene_k_932)))),((scene_k_932 < f64(0.4))?scene_C_858[i32(6.0)]:((scene_k_932 < f64(0.7))?scene_C_858[i32(5.0)]:scene_C_858[i32(4.0)])),(1.0 - scene_k_932));}}}
{const $items3932=[scene_down_873,scene_up_875];for(let $i3933:i32=0;$i3933<$items3932.length;$i3933++){let scene_s_936:Record3794=$items3932[$i3933];{let scene_u_938:f64=(scene_t_888 - scene_s_936.v_t0);
if(($logical3934=(scene_u_938 <= f64(0.0)),$logical3934?true:(scene_u_938 >= f64(0.25))))continue;
let scene_e_940:Record3794=shared_slashEnd_763($object3935(scene_s_936,(scene_s_936.v_span * ease_outExpo(clamp((scene_u_938 / scene_s_936.v_sweep))))));
scene_p_917.glow(scene_e_940.v_x,scene_e_940.v_y,40.0,scene_C_858[i32(3.0)],(0.5 * ((1.0 - (scene_u_938 / 0.25)))));}}}
scene_ps_862.draw();
scene_lights_867.draw();}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record960=$object3936(1.0,2.0,4.0);
let support_B_312:Record972=$object3937(0.0,1.0,2.0);
let shared_swing_485:((a0:Record3794)=>Record3794)=shared_fn489;
let shared_slashEnd_763:((a0:Record3794)=>Record3794)=shared_fn767;
let scene_UP_832:f64=0.14;
let scene_R0_834:f64=62.0;
let scene_cut_836:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:Record3794)=>Record3794)=scene_fn845;
function $array3888(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3890(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3891(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record3794):Record3794{const r=new Record3794();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_t0))r.v_t0=a8.v_t0;if(a8.v_ramp!=null)r.v_ramp=a8.v_ramp;if(!isNaN(a8.v_sweep))r.v_sweep=a8.v_sweep;if(!isNaN(a8.v_hold))r.v_hold=a8.v_hold;if(!isNaN(a8.v_trail))r.v_trail=a8.v_trail;if(!isNaN(a8.v_hot))r.v_hot=a8.v_hot;if(!isNaN(a8.v_span))r.v_span=a8.v_span;if(!isNaN(a8.v_W))r.v_W=a8.v_W;if(true)r.v_lens=a8.v_lens;if(!isNaN(a8.v_x))r.v_x=a8.v_x;if(!isNaN(a8.v_y))r.v_y=a8.v_y;if(!isNaN(a8.v_dx))r.v_dx=a8.v_dx;if(!isNaN(a8.v_dy))r.v_dy=a8.v_dy;if(!isNaN(a8.v_a))r.v_a=a8.v_a;return r;}
function $object3892():Record3794{const r=new Record3794();return r;}
function $object3893(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record3794):Record3794{const r=new Record3794();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_span=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_t0))r.v_t0=a8.v_t0;if(a8.v_ramp!=null)r.v_ramp=a8.v_ramp;if(!isNaN(a8.v_sweep))r.v_sweep=a8.v_sweep;if(!isNaN(a8.v_hold))r.v_hold=a8.v_hold;if(!isNaN(a8.v_trail))r.v_trail=a8.v_trail;if(!isNaN(a8.v_hot))r.v_hot=a8.v_hot;if(!isNaN(a8.v_span))r.v_span=a8.v_span;if(!isNaN(a8.v_W))r.v_W=a8.v_W;if(true)r.v_lens=a8.v_lens;if(!isNaN(a8.v_x))r.v_x=a8.v_x;if(!isNaN(a8.v_y))r.v_y=a8.v_y;if(!isNaN(a8.v_dx))r.v_dx=a8.v_dx;if(!isNaN(a8.v_dy))r.v_dy=a8.v_dy;if(!isNaN(a8.v_a))r.v_a=a8.v_a;return r;}
function $object3897(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3794{const r=new Record3794();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3911(a0:Record3794,a1:f64):Record3794{const r=new Record3794();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_hot))r.v_hot=a0.v_hot;if(!isNaN(a0.v_span))r.v_span=a0.v_span;if(!isNaN(a0.v_W))r.v_W=a0.v_W;if(true)r.v_lens=a0.v_lens;if(!isNaN(a0.v_x))r.v_x=a0.v_x;if(!isNaN(a0.v_y))r.v_y=a0.v_y;if(!isNaN(a0.v_dx))r.v_dx=a0.v_dx;if(!isNaN(a0.v_dy))r.v_dy=a0.v_dy;if(!isNaN(a0.v_a))r.v_a=a0.v_a;r.v_R=a1;return r;}
function $object3914(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3109{const r=new Record3109();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object3915(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:Array<f64>,a6:bool):Record3794{const r=new Record3794();r.v_W=a0;r.v_t0=a1;r.v_sweep=a2;r.v_hold=a3;r.v_trail=a4;r.v_ramp=a5;r.v_lens=a6;return r;}
function $object3916(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:Array<f64>,a6:bool):Record3794{const r=new Record3794();r.v_W=a0;r.v_t0=a1;r.v_sweep=a2;r.v_hold=a3;r.v_trail=a4;r.v_ramp=a5;r.v_lens=a6;return r;}
function $array3917(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record3201)):Array<Record3201>{const out=new Array<Record3201>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object3918(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3259{const r=new Record3259();r.v_update=a0;r.v_draw=a1;return r;}
function $object3919(a0:f64,a1:f64,a2:f64,a3:f64):Record3201{const r=new Record3201();r.v_a=a0;r.v_r=a1;r.v_v=a2;r.v_arc=a3;return r;}
function $object3935(a0:Record3794,a1:f64):Record3794{const r=new Record3794();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_hot))r.v_hot=a0.v_hot;if(!isNaN(a0.v_span))r.v_span=a0.v_span;if(!isNaN(a0.v_W))r.v_W=a0.v_W;if(true)r.v_lens=a0.v_lens;if(!isNaN(a0.v_x))r.v_x=a0.v_x;if(!isNaN(a0.v_y))r.v_y=a0.v_y;if(!isNaN(a0.v_dx))r.v_dx=a0.v_dx;if(!isNaN(a0.v_dy))r.v_dy=a0.v_dy;if(!isNaN(a0.v_a))r.v_a=a0.v_a;r.v_span=a1;return r;}
function $object3936(a0:f64,a1:f64,a2:f64):Record960{const r=new Record960();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3937(a0:f64,a1:f64,a2:f64):Record972{const r=new Record972();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3939(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1017,a12:f64,a13:f64):Record1017{const r=new Record1017();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3947(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3949():Record982{const r=new Record982();return r;}
let savedFx:Record3259=changetype<Record3259>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record941();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_830(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
