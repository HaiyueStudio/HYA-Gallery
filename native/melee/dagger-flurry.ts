// Native port of melee/dagger-flurry; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record489{v_a0:f64=NaN;v_dir:f64=NaN;v_sy:f64=NaN;v_k:f64=NaN;v_R:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_t0:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_sweep:f64=NaN;v_hold:f64=NaN;v_trail:f64=NaN;v_hot:f64=NaN;v_span:f64=NaN;v_W:f64=NaN;v_lens:f64=NaN;}
class Record1912{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record921{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3076{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3231{v_a:f64=NaN;v_r:f64=NaN;v_v:f64=NaN;v_arc:f64=NaN;}
class Record3278{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record997>=changetype<Array<Record997>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record962=$object3922()){(this.v_list = []);
(this.v_ground = ($nullish3923=support_opts_320.v_ground,($nullish3923==null?(support_fn323):$nullish3923)));}
add(support_b_330:Record997=changetype<Record997>(0)):void{let support_life_332:f64=($nullish3911=support_b_330.v_life,(isNaN($nullish3911)?1.0:$nullish3911));
this.v_list.push($object3912(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record997=this.v_list[i32(support_i_344)];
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
if(($logical3915=($logical3914=(support_b_346.v_g <= f64(0.0)),$logical3914?true:(support_b_346.v_y < f64(support_floor_348))),$logical3915?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3916=(support_b_346.v_bounce > f64(0.0)),$logical3916?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3917=this.v_list;for(let $i3918:i32=0;$i3918<$items3917.length;$i3918++){let support_b_358:Record997=$items3917[$i3918];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3920((($nullish3921=support_b_358.v_ramp,($nullish3921==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3921))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record940{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record952{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record997{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record962{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3864:bool=false;
let $logical3869:f64=NaN;
let $logical3872:bool=false;
let $logical3873:f64=NaN;
let $logical3874:f64=NaN;
let $logical3876:f64=NaN;
let $nullish3878:f64=NaN;
let $logical3879:bool=false;
let $logical3880:bool=false;
let $logical3881:bool=false;
let $logical3882:bool=false;
let $logical3883:bool=false;
let $logical3886:f64=NaN;
let $logical3899:bool=false;
let $logical3903:bool=false;
let $logical3906:bool=false;
let $logical3907:bool=false;
let $nullish3911:f64=NaN;
let $logical3914:bool=false;
let $logical3915:bool=false;
let $logical3916:bool=false;
let $nullish3919:Array<f64>=changetype<Array<f64>>(0);
let $nullish3921:Array<f64>=changetype<Array<f64>>(0);
let $nullish3923:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_p_891:Writer=changetype<Writer>(0);
let scene_t_863:f64=NaN;
let scene_slivers_856:Array<Record3231>=changetype<Array<Record3231>>(0);
let scene_done_851:Array<bool>=changetype<Array<bool>>(0);
let scene_ends_849:Array<Record1912>=changetype<Array<Record1912>>(0);
let scene_all_847:Array<Record489>=changetype<Array<Record489>>(0);
let scene_big_845:Record489=changetype<Record489>(0);
let scene_lights_827:Lights=changetype<Lights>(0);
let scene_ps_822:Particles=changetype<Particles>(0);
let scene_Rg_820:Rng=changetype<Rng>(0);
let scene_C_818:Array<f64>=changetype<Array<f64>>(0);
let shared_th_733:f64=NaN;
let shared_W_709:f64=NaN;
let shared_T_707:f64=NaN;
let shared_U_705:f64=NaN;
let shared_age_703:f64=NaN;
let shared_hot_697:f64=NaN;
let shared_n_693:f64=NaN;
let shared_R_691:Array<f64>=changetype<Array<f64>>(0);
let shared_s_685:Record489=changetype<Record489>(0);
let shared_rIn_589:f64=NaN;
let shared_pad_575:f64=NaN;
let shared_half_574:f64=NaN;
let shared_fn_573:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_571:f64=NaN;
let shared_u0_570:f64=NaN;
let shared_s_569:Record489=changetype<Record489>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3863(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3864=(support_r_434 <= f64(0.0)),$logical3864?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3865(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn487(shared_o_488:Record489=changetype<Record489>(0)):Record489{return ($object3866(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_488));
return changetype<Record489>(0);}
function shared_onSwing_465(shared_s_495:Record489=changetype<Record489>(0),shared_r_496:f64=NaN,shared_u_497:f64=NaN):Array<f64>{let shared_a_499:f64=(shared_s_495.v_a0 + (shared_s_495.v_dir * shared_u_497));let shared_lx_501:f64=(cos(shared_a_499) * shared_r_496);let shared_ly_503:f64=(((sin(shared_a_499) * shared_r_496) * shared_s_495.v_sy) - (shared_s_495.v_k * ((shared_s_495.v_R - shared_r_496))));let shared_c_505:f64=cos(shared_s_495.v_rot);let shared_n_507:f64=sin(shared_s_495.v_rot);
return [((shared_s_495.v_cx + (shared_lx_501 * shared_c_505)) - (shared_ly_503 * shared_n_507)),((shared_s_495.v_cy + (shared_lx_501 * shared_n_507)) + (shared_ly_503 * shared_c_505))];
return changetype<Array<f64>>(0);}
function shared_travel_467(shared_s_513:Record489=changetype<Record489>(0),shared_u_514:f64=NaN):Record1912{const $bind3867:Array<f64>=shared_onSwing_465(shared_s_513,shared_s_513.v_R,shared_u_514);let shared_x0_517:f64=$bind3867[0];let shared_y0_519:f64=$bind3867[1];const $bind3868:Array<f64>=shared_onSwing_465(shared_s_513,shared_s_513.v_R,(shared_u_514 + 0.01));let shared_x1_522:f64=$bind3868[0];let shared_y1_524:f64=$bind3868[1];let shared_l_526:f64=($logical3869=hypot((shared_x1_522 - shared_x0_517),(shared_y1_524 - shared_y0_519)),truth($logical3869)?$logical3869:1.0);
return $object3870(shared_x0_517,shared_y0_519,(((shared_x1_522 - shared_x0_517)) / shared_l_526),(((shared_y1_524 - shared_y0_519)) / shared_l_526),(shared_s_513.v_a0 + (shared_s_513.v_dir * shared_u_514)));
return changetype<Record1912>(0);}
function shared_plane_469(shared_s_533:Record489=changetype<Record489>(0),shared_x_534:f64=NaN,shared_y_535:f64=NaN):Array<f64>{let shared_c_537:f64=cos(shared_s_533.v_rot);let shared_n_539:f64=sin(shared_s_533.v_rot);let shared_dx_541:f64=(shared_x_534 - shared_s_533.v_cx);let shared_dy_543:f64=(shared_y_535 - shared_s_533.v_cy);let shared_lx_545:f64=((shared_dx_541 * shared_c_537) + (shared_dy_543 * shared_n_539));let shared_ly_547:f64=((-(shared_dx_541) * shared_n_539) + (shared_dy_543 * shared_c_537));
if(!(truth(shared_s_533.v_k)))return [hypot(shared_lx_545,(shared_ly_547 / shared_s_533.v_sy)),atan2((shared_ly_547 / shared_s_533.v_sy),shared_lx_545)];
let shared_m_549:f64=(shared_ly_547 + (shared_s_533.v_k * shared_s_533.v_R));let shared_A_551:f64=((shared_s_533.v_sy * shared_s_533.v_sy) - (shared_s_533.v_k * shared_s_533.v_k));let shared_B_553:f64=((2.0 * shared_m_549) * shared_s_533.v_k);let shared_Cc_555:f64=((((shared_lx_545 * shared_lx_545) * shared_s_533.v_sy) * shared_s_533.v_sy) + (shared_m_549 * shared_m_549));
let shared_r_557:f64=(((-(shared_B_553) + Math.sqrt(((shared_B_553 * shared_B_553) + ((4.0 * shared_A_551) * shared_Cc_555))))) / ((2.0 * shared_A_551)));
return [shared_r_557,atan2((((shared_m_549 - (shared_s_533.v_k * shared_r_557))) / shared_s_533.v_sy),shared_lx_545)];
return changetype<Array<f64>>(0);}
function shared_smear_471(shared_p_568:Writer=changetype<Writer>(0),$arg1:Record489=changetype<Record489>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_572:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_569=$arg1;shared_u0_570=$arg2;shared_u1_571=$arg3;shared_fn_573=$arg5;shared_half_574=$arg6;shared_pad_575=$arg7;if(((shared_u1_571 - shared_u0_570) < f64(0.005)))return;
let shared_c_577:f64=cos(shared_s_569.v_rot);let shared_n_579:f64=sin(shared_s_569.v_rot);let shared_A_581:f64=((shared_s_569.v_R + shared_pad_575) + 1.0);let shared_Bn_583:f64=((shared_A_581 * shared_s_569.v_sy) + (shared_s_569.v_k * ((shared_wMax_572 + 2.0))));
let shared_hx_585:f64=(hypot((shared_A_581 * shared_c_577),(shared_Bn_583 * shared_n_579)) + 1.0);let shared_hy_587:f64=(hypot((shared_A_581 * shared_n_579),(shared_Bn_583 * shared_c_577)) + 1.0);shared_rIn_589=((shared_s_569.v_R - shared_wMax_572) - 1.0);
let shared_over_591:f64=(((Math.abs(shared_n_579) * shared_A_581) + (shared_s_569.v_k * ((shared_wMax_572 + 2.0)))) + 2.0);let shared_y0_593:f64=((shared_half_574 > f64(0.0))?(shared_s_569.v_cy - shared_over_591):(shared_s_569.v_cy - shared_hy_587));let shared_y1_595:f64=((shared_half_574 < f64(0.0))?(shared_s_569.v_cy + shared_over_591):(shared_s_569.v_cy + shared_hy_587));
shared_p_568.shade((shared_s_569.v_cx - shared_hx_585),shared_y0_593,(shared_s_569.v_cx + shared_hx_585),shared_y1_595,shared_fn601);}
function shared_fn601(shared_x_602:f64=NaN,shared_y_603:f64=NaN,shared_out_604:PaintValue=changetype<PaintValue>(0)):f64{const $bind3871:Array<f64>=shared_plane_469(shared_s_569,shared_x_602,shared_y_603);let shared_r_607:f64=$bind3871[0];let shared_a_609:f64=$bind3871[1];
if(($logical3872=(shared_r_607 > f64((shared_s_569.v_R + shared_pad_575))),$logical3872?true:(shared_r_607 < f64(shared_rIn_589))))return NaN;
if(($logical3873=shared_half_574,truth($logical3873)?((((sin(shared_a_609) < f64(0.0))?-(1.0):1.0)) != shared_half_574):false))return NaN;
let shared_u_611:f64=(((shared_s_569.v_dir * ((shared_a_609 - shared_s_569.v_a0)))) % TAU);
if((shared_u_611 < f64(0.0)))(shared_u_611 += TAU);
while((shared_u_611 < f64(shared_u0_570)))(shared_u_611 += TAU);
if((shared_u_611 > f64(shared_u1_571)))return NaN;
return shared_fn_573(shared_u_611,shared_r_607,shared_out_604,shared_a_609);
return NaN;}
function shared_traceF_473(shared_p_623:Writer=changetype<Writer>(0),shared_s_624:Record489=changetype<Record489>(0),shared_r_625:f64=NaN,shared_u0_626:f64=NaN,shared_u1_627:f64=NaN,shared_c_628:f64=NaN,shared_a_629:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_630:f64=0.0,shared_step_631:f64=0.6):void{let shared_du_633:f64=(shared_step_631 / Math.max(4.0,shared_r_625));
{let shared_u_635:f64=shared_u0_626;for(;(shared_u_635 <= f64(shared_u1_627));(shared_u_635 += shared_du_633)){let shared_g_637:f64=(shared_s_624.v_a0 + (shared_s_624.v_dir * shared_u_635));
if(($logical3874=shared_half_630,truth($logical3874)?((((sin(shared_g_637) < f64(0.0))?-(1.0):1.0)) != shared_half_630):false))continue;
const $bind3875:Array<f64>=shared_onSwing_465(shared_s_624,shared_r_625,shared_u_635);let shared_x_640:f64=$bind3875[0];let shared_y_642:f64=$bind3875[1];let shared_k_644:f64=shared_a_629(shared_u_635);
if((shared_k_644 > f64(0.0)))shared_p_623.dot(shared_x_640,shared_y_642,shared_c_628,shared_k_644);}}}
function shared_glowAlongF_475(shared_p_657:Writer=changetype<Writer>(0),shared_s_658:Record489=changetype<Record489>(0),shared_r_659:f64=NaN,shared_u0_660:f64=NaN,shared_u1_661:f64=NaN,shared_rad_662:f64=NaN,shared_c_663:f64=NaN,shared_k_664:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_665:f64=0.0,shared_step_666:f64=0.35):void{{let shared_u_668:f64=shared_u0_660;for(;(shared_u_668 <= f64(shared_u1_661));(shared_u_668 += shared_step_666)){let shared_g_670:f64=(shared_s_658.v_a0 + (shared_s_658.v_dir * shared_u_668));
if(($logical3876=shared_half_665,truth($logical3876)?((((sin(shared_g_670) < f64(0.0))?-(1.0):1.0)) != shared_half_665):false))continue;
const $bind3877:Array<f64>=shared_onSwing_465(shared_s_658,shared_r_659,shared_u_668);let shared_x_673:f64=$bind3877[0];let shared_y_675:f64=$bind3877[1];let shared_kk_677:f64=shared_k_664(shared_u_668);
if((shared_kk_677 > f64(0.004)))shared_p_657.glow(shared_x_673,shared_y_675,shared_rad_662,shared_c_663,shared_kk_677);}}}
function shared_slash_477(shared_p_684:Writer=changetype<Writer>(0),$arg1:Record489=changetype<Record489>(0),shared_t_686:f64=NaN,shared_half_687:f64=0.0):void{shared_s_685=$arg1;let shared_u_689:f64=(shared_t_686 - shared_s_685.v_t0);
if((shared_u_689 < f64(0.0)))return;
shared_R_691=shared_s_685.v_ramp;shared_n_693=shared_R_691.length;let shared_life_695:f64=((shared_s_685.v_sweep + shared_s_685.v_hold) + shared_s_685.v_trail);shared_hot_697=($nullish3878=shared_s_685.v_hot,(isNaN($nullish3878)?0.0:$nullish3878));
let shared_head_699:f64=ease_outExpo(clamp((shared_u_689 / shared_s_685.v_sweep)));let shared_tail_701:f64=smooth((shared_s_685.v_sweep + shared_s_685.v_hold),shared_life_695,shared_u_689);shared_age_703=clamp((shared_u_689 / shared_life_695));
shared_U_705=(shared_s_685.v_span * shared_head_699);shared_T_707=(shared_s_685.v_span * shared_tail_701);shared_W_709=(shared_s_685.v_W * ((1.0 - (shared_tail_701 * 0.55))));
if(($logical3879=(shared_tail_701 < f64(1.0)),$logical3879?((shared_U_705 - shared_T_707) > f64(0.01)):false)){shared_smear_471(shared_p_684,shared_s_685,shared_T_707,shared_U_705,shared_W_709,shared_fn715,shared_half_687,1.0);
shared_glowAlongF_475(shared_p_684,shared_s_685,(shared_s_685.v_R - (shared_W_709 * 0.4)),shared_T_707,shared_U_705,(5.0 + shared_W_709),shared_R_691[i32((shared_n_693 - 3.0))],shared_fn730,shared_half_687,0.3);}
shared_th_733=(0.7 * ((1.0 - clamp(((((shared_u_689 - shared_s_685.v_sweep) - shared_s_685.v_hold)) / ((shared_s_685.v_trail + 0.2)))))));
if(($logical3880=(shared_tail_701 > f64(0.02)),$logical3880?(shared_th_733 > f64(0.0)):false))shared_traceF_473(shared_p_684,shared_s_685,(shared_s_685.v_R - 0.5),0.0,shared_T_707,shared_R_691[i32(2.0)],shared_fn737,shared_half_687,0.6);}
function shared_fn715(shared_uu_716:f64=NaN,shared_r_717:f64=NaN,shared_out_718:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let shared_v_720:f64=(((shared_uu_716 - shared_T_707)) / ((shared_U_705 - shared_T_707)));let shared_w_722:f64=(shared_W_709 * pow(sin((Math.PI * pow(shared_v_720,(truth(shared_s_685.v_lens)?1.0:2.2)))),(truth(shared_s_685.v_lens)?0.75:0.6)));
if((shared_w_722 < f64(0.35)))return NaN;
let shared_q_724:f64=(((shared_s_685.v_R - shared_r_717)) / shared_w_722);
if(($logical3881=(shared_q_724 < f64(0.0)),$logical3881?true:(shared_q_724 > f64(1.0))))return NaN;
let shared_ci_726:f64=(($logical3883=(($logical3882=(shared_q_724 < f64(0.22)),$logical3882?(shared_age_703 < f64(0.5)):false)),$logical3883?true:(shared_q_724 < f64((shared_hot_697 * 0.7))))?0.0:round(((((((shared_q_724 * ((shared_n_693 - 1.0))) * 0.75) + (shared_age_703 * 2.4)) - (shared_v_720 * 0.8)) + 0.4) - (shared_hot_697 * 3.0))));
(shared_out_718.c = shared_R_691[i32(((shared_n_693 - 1.0) - clamp(shared_ci_726,0.0,(shared_n_693 - 1.0))))]);
(shared_out_718.a = Math.min(1.0,(shared_v_720 / ((truth(shared_s_685.v_lens)?0.1:0.4)))));
return NaN;}
function shared_fn730(shared_uu_731:f64=NaN):f64{return ((((0.22 + (shared_hot_697 * 0.3))) * ((1.0 - shared_age_703))) * ((((shared_uu_731 - shared_T_707)) / ((shared_U_705 - shared_T_707)))));
return NaN;}
function shared_fn737(shared_uu_738:f64=NaN):f64{return (shared_th_733 * ((0.4 + ((0.6 * shared_uu_738) / shared_s_685.v_span))));
return NaN;}
function shared_fn744(shared_s_745:Record489=changetype<Record489>(0),$arg1:f64=NaN,$arg2:Array<Record489>=changetype<Array<Record489>>(0)):Record1912{return shared_travel_467($object3884(shared_s_745,(shared_s_745.v_R - (shared_s_745.v_W * 0.3))),shared_s_745.v_span);
return changetype<Record1912>(0);}
function shared_shavings_479(shared_ps_755:Particles=changetype<Particles>(0),shared_R_756:Rng=changetype<Rng>(0),shared_s_757:Record489=changetype<Record489>(0),shared_n_758:f64=NaN,shared_colors_759:Array<f64>=changetype<Array<f64>>(0),shared_from_760:f64=0.3):void{{let shared_i_762:f64=0.0;for(;(shared_i_762 < f64(shared_n_758));shared_i_762++){const $bind3885:Array<f64>=shared_onSwing_465(shared_s_757,shared_s_757.v_R,(shared_s_757.v_span * shared_R_756.range(shared_from_760,1.0)));let shared_x_765:f64=$bind3885[0];let shared_y_767:f64=$bind3885[1];let shared_ox_769:f64=(shared_x_765 - shared_s_757.v_cx);let shared_oy_771:f64=(shared_y_767 - shared_s_757.v_cy);let shared_l_773:f64=($logical3886=hypot(shared_ox_769,shared_oy_771),truth($logical3886)?$logical3886:1.0);let shared_sp_775:f64=shared_R_756.range(30.0,100.0);
shared_ps_755.spawn(1.0,shared_x_765,shared_y_767,(((shared_ox_769 / shared_l_773)) * shared_sp_775),(Math.min(25.0,(((shared_oy_771 / shared_l_773)) * shared_sp_775)) - 10.0),shared_R_756.range(0.25,0.55),shared_colors_759[i32(Math.floor(shared_R_756.next()*shared_colors_759.length))],0.6);}}}
function shared_sliver_481(shared_p_786:Writer=changetype<Writer>(0),shared_x_787:f64=NaN,shared_y_788:f64=NaN,shared_a_789:f64=NaN,shared_r_790:f64=NaN,shared_arc_791:f64=NaN,shared_c_792:f64=NaN,shared_k_793:f64=NaN):void{let shared_n_795:f64=Math.ceil(((shared_r_790 * shared_arc_791) * 2.2));
{let shared_j_797:f64=0.0;for(;(shared_j_797 <= f64(shared_n_795));shared_j_797++){let shared_u_799:f64=((shared_j_797 / shared_n_795) - 0.5);let shared_th_801:f64=(shared_a_789 + (shared_u_799 * shared_arc_791));let shared_w_803:f64=(1.4 * ((1.0 - (Math.abs(shared_u_799) * 2.0))));
{let shared_o_805:f64=(-(shared_w_803) * 0.5);for(;(shared_o_805 <= f64(((shared_w_803 * 0.5) + 0.01)));(shared_o_805 += 0.5))shared_p_786.dot((shared_x_787 + (cos(shared_th_801) * ((shared_r_790 + shared_o_805)))),(shared_y_788 + (sin(shared_th_801) * ((shared_r_790 + shared_o_805)))),shared_c_792,shared_k_793);}}}}
function scene_create_807(scene_o_816:Record921=changetype<Record921>(0)):Record3278{scene_C_818=fit(scene_o_816.v_palette,7.0);scene_Rg_820=new Rng(scene_o_816.v_seed);scene_ps_822=new Particles(scene_Rg_820,scene_fn825,scene_o_816.v_sparks,0);scene_lights_827=new Lights();
let scene_small_829:Array<Record489>=$array3888(scene_CUTS_811,scene_fn834);
scene_big_845=shared_swing_483($object3889(24.0,-(26.0),30.0,0.36,0.24,0.12,3.0,-(1.0),2.85,11.0,((scene_small_829.length * scene_EVERY_809) + 0.04),0.055,0.06,0.24,scene_C_818));
scene_all_847=$spread3890(scene_small_829,scene_big_845);scene_ends_849=$array3891(scene_all_847,shared_slashEnd_740);scene_done_851=$array3892(scene_all_847,scene_fn854);
scene_slivers_856=$array3893([-(2.6),-(1.5),-(0.4),0.7],scene_fn860);
scene_t_863=0.0;
return $object3894(scene_fn867,scene_fn890);
return changetype<Record3278>(0);}
function scene_fn825($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn834($arg0:Array<f64>=changetype<Array<f64>>(0),scene_i_843:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record489{const $bind3895:Array<f64>=$arg0;let scene_x_836:f64=$bind3895[0];let scene_y_838:f64=$bind3895[1];let scene_rot_840:f64=$bind3895[2];let scene_dir_842:f64=$bind3895[3];return shared_swing_483($object3896(scene_x_836,scene_y_838,scene_Rg_820.range(12.0,15.0),scene_Rg_820.range(0.55,0.75),scene_rot_840,scene_Rg_820.range(-(2.8),-(2.2)),scene_dir_842,scene_Rg_820.range(2.3,2.8),scene_Rg_820.range(5.2,6.4),(scene_i_843 * scene_EVERY_809),0.035,0.03,0.13,scene_C_818));
return changetype<Record489>(0);}
function scene_fn854($arg0:Record489=changetype<Record489>(0),$arg1:f64=NaN,$arg2:Array<Record489>=changetype<Array<Record489>>(0)):bool{return false;
return false;}
function scene_fn860(scene_a_861:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record3231{return ($object3897((scene_a_861 + scene_Rg_820.range(-(0.2),0.2)),scene_Rg_820.range(4.0,7.0),scene_Rg_820.range(70.0,110.0),scene_Rg_820.range(0.4,0.7)));
return changetype<Record3231>(0);}
function scene_fn867(scene_dt_868:f64=NaN):void{(scene_t_863 += scene_dt_868);
$array3898(scene_all_847,scene_fn873);
scene_ps_822.update(scene_dt_868);
scene_lights_827.update(scene_dt_868);}
function scene_fn873(scene_s_874:Record489=changetype<Record489>(0),scene_i_875:f64=NaN,$arg2:Array<Record489>=changetype<Array<Record489>>(0)):void{if(($logical3899=scene_done_851[i32(scene_i_875)],$logical3899?true:(scene_t_863 < f64((scene_s_874.v_t0 + scene_s_874.v_sweep)))))return;
(scene_done_851[i32(scene_i_875)] = true);
let scene_e_877:Record1912=scene_ends_849[i32(scene_i_875)];let scene_last_879:bool=(scene_s_874 == scene_big_845);
scene_lights_827.add(scene_e_877.v_x,scene_e_877.v_y,(scene_last_879?56.0:26.0),scene_C_818[i32(3.0)],(scene_last_879?0.6:0.4),(scene_last_879?0.4:0.14));
if(scene_last_879)scene_lights_827.add(scene_e_877.v_x,scene_e_877.v_y,16.0,WHITE,0.7,0.08);
{let scene_k_881:f64=0.0;for(;(scene_k_881 < f64(((scene_last_879?12.0:3.0))));scene_k_881++){let scene_a_883:f64=(atan2(scene_e_877.v_dy,scene_e_877.v_dx) + scene_Rg_820.range(-(0.5),0.5));let scene_sp_885:f64=scene_Rg_820.range(100.0,(scene_last_879?340.0:220.0));
scene_ps_822.spawn(0.0,scene_e_877.v_x,scene_e_877.v_y,(cos(scene_a_883) * scene_sp_885),(sin(scene_a_883) * scene_sp_885),scene_Rg_820.range(0.1,(scene_last_879?0.35:0.22)));}}
shared_shavings_479(scene_ps_822,scene_Rg_820,scene_s_874,(scene_last_879?14.0:4.0),[scene_C_818[i32(4.0)],scene_C_818[i32(5.0)]],0.3);
if(scene_last_879){let scene_k_887:f64=0.0;for(;(scene_k_887 < f64(5.0));scene_k_887++)scene_ps_822.spawn(6.0,(scene_s_874.v_cx + scene_Rg_820.range(-(22.0),22.0)),(scene_s_874.v_cy + scene_Rg_820.range(-(14.0),14.0)),0.0,-(4.0),scene_Rg_820.range(0.2,0.45),(scene_Rg_820.chance(0.5)?scene_C_818[i32(5.0)]:WHITE),scene_Rg_820.range(1.0,2.2),scene_Rg_820.range(0.05,0.25));}}
function scene_fn890($arg0:Writer=changetype<Writer>(0)):void{scene_p_891=$arg0;{const $items3900=scene_all_847;for(let $i3901:i32=0;$i3901<$items3900.length;$i3901++){let scene_s_893:Record489=$items3900[$i3901];shared_slash_477(scene_p_891,scene_s_893,scene_t_863,0.0);}}
$array3902(scene_all_847,scene_fn898);
let scene_q_914:f64=((scene_t_863 - scene_big_845.v_t0) - scene_big_845.v_sweep);
if(($logical3903=(scene_q_914 > f64(0.02)),$logical3903?(scene_q_914 < f64(0.14)):false)){let scene_k_916:f64=(((scene_q_914 - 0.02)) / 0.12);let scene_e_918:Record1912=scene_ends_849[i32((scene_ends_849.length - 1.0))];
{const $items3904=scene_slivers_856;for(let $i3905:i32=0;$i3905<$items3904.length;$i3905++){let scene_s_920:Record3231=$items3904[$i3905];shared_sliver_481(scene_p_891,scene_e_918.v_x,scene_e_918.v_y,(scene_s_920.v_a + atan2(scene_e_918.v_dy,scene_e_918.v_dx)),(scene_s_920.v_r + (scene_s_920.v_v * ((scene_q_914 - 0.02)))),(scene_s_920.v_arc * ((1.0 - (0.4 * scene_k_916)))),((scene_k_916 < f64(0.4))?scene_C_818[i32(6.0)]:((scene_k_916 < f64(0.7))?scene_C_818[i32(5.0)]:scene_C_818[i32(4.0)])),(1.0 - scene_k_916));}}}
scene_ps_822.draw();
scene_lights_827.draw();}
function scene_fn898(scene_s_899:Record489=changetype<Record489>(0),scene_i_900:f64=NaN,$arg2:Array<Record489>=changetype<Array<Record489>>(0)):void{let scene_e_902:Record1912=scene_ends_849[i32(scene_i_900)];let scene_g_904:f64=((scene_t_863 - scene_s_899.v_t0) - (scene_s_899.v_sweep * 0.6));let scene_last_906:bool=(scene_s_899 == scene_big_845);let scene_life_908:f64=(scene_last_906?0.24:0.12);
if(($logical3906=(scene_g_904 > f64(0.0)),$logical3906?(scene_g_904 < f64(scene_life_908)):false))sparkle(scene_p_891,scene_e_902.v_x,scene_e_902.v_y,((((scene_last_906?10.0:4.0)) * ease_outBack(Math.min(1.0,(scene_g_904 / 0.04)))) * ((1.0 - (scene_g_904 / scene_life_908)))),scene_C_818[i32(5.0)],scene_C_818[i32(3.0)],(scene_last_906?0.6:0.35));
let scene_u_910:f64=(scene_t_863 - scene_s_899.v_t0);
if(($logical3907=(scene_u_910 > f64(0.0)),$logical3907?(scene_u_910 < f64((scene_s_899.v_sweep + 0.1))):false)){let scene_h_912:Record1912=shared_slashEnd_740($object3908(scene_s_899,(scene_s_899.v_span * ease_outExpo(clamp((scene_u_910 / scene_s_899.v_sweep))))),NaN,changetype<Array<Record489>>(0));
scene_p_891.glow(scene_h_912.v_x,scene_h_912.v_y,(scene_last_906?40.0:22.0),scene_C_818[i32(3.0)],(((scene_last_906?0.5:0.35)) * ((1.0 - (scene_u_910 / ((scene_s_899.v_sweep + 0.1)))))));}}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record940=$object3909(1.0,2.0,4.0);
let support_B_312:Record952=$object3910(0.0,1.0,2.0);
let shared_swing_483:((a0:Record489)=>Record489)=shared_fn487;
let shared_slashEnd_740:((a0:Record489,a1:f64,a2:Array<Record489>)=>Record1912)=shared_fn744;
let scene_EVERY_809:f64=0.055;
let scene_CUTS_811:Array<Array<f64>>=[[21.0,-(27.0),-(0.5),1.0],[33.0,-(16.0),0.9,-(1.0)],[26.0,-(38.0),2.4,1.0],[37.0,-(30.0),-(1.8),-(1.0)],[19.0,-(17.0),0.2,1.0],[30.0,-(24.0),1.4,-(1.0)]];
function $array3863(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3865(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3866(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record489):Record489{const r=new Record489();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_t0))r.v_t0=a8.v_t0;if(a8.v_ramp!=null)r.v_ramp=a8.v_ramp;if(!isNaN(a8.v_sweep))r.v_sweep=a8.v_sweep;if(!isNaN(a8.v_hold))r.v_hold=a8.v_hold;if(!isNaN(a8.v_trail))r.v_trail=a8.v_trail;if(!isNaN(a8.v_hot))r.v_hot=a8.v_hot;if(!isNaN(a8.v_span))r.v_span=a8.v_span;if(!isNaN(a8.v_W))r.v_W=a8.v_W;if(a8.v_lens!=null)r.v_lens=a8.v_lens;return r;}
function $object3870(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1912{const r=new Record1912();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3884(a0:Record489,a1:f64):Record489{const r=new Record489();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_hot))r.v_hot=a0.v_hot;if(!isNaN(a0.v_span))r.v_span=a0.v_span;if(!isNaN(a0.v_W))r.v_W=a0.v_W;if(a0.v_lens!=null)r.v_lens=a0.v_lens;r.v_R=a1;return r;}
function $object3887(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3076{const r=new Record3076();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $array3888(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record489)):Array<Record489>{const out=new Array<Record489>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object3889(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:Array<f64>):Record489{const r=new Record489();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_k=a4;r.v_rot=a5;r.v_a0=a6;r.v_dir=a7;r.v_span=a8;r.v_W=a9;r.v_t0=a10;r.v_sweep=a11;r.v_hold=a12;r.v_trail=a13;r.v_ramp=a14;return r;}
function $spread3890(a0:Array<Record489>,a1:Record489):Array<Record489>{const r=new Array<Record489>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);r.push(a1);return r;}
function $array3891(a:Array<Record489>,cb:((a0:Record489,a1:f64,a2:Array<Record489>)=>Record1912)):Array<Record1912>{const out=new Array<Record1912>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array3892(a:Array<Record489>,cb:((a0:Record489,a1:f64,a2:Array<Record489>)=>bool)):Array<bool>{const out=new Array<bool>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array3893(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record3231)):Array<Record3231>{const out=new Array<Record3231>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object3894(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3278{const r=new Record3278();r.v_update=a0;r.v_draw=a1;return r;}
function $object3896(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:Array<f64>):Record489{const r=new Record489();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_span=a7;r.v_W=a8;r.v_t0=a9;r.v_sweep=a10;r.v_hold=a11;r.v_trail=a12;r.v_ramp=a13;return r;}
function $object3897(a0:f64,a1:f64,a2:f64,a3:f64):Record3231{const r=new Record3231();r.v_a=a0;r.v_r=a1;r.v_v=a2;r.v_arc=a3;return r;}
function $array3898(a:Array<Record489>,cb:((a0:Record489,a1:f64,a2:Array<Record489>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array3902(a:Array<Record489>,cb:((a0:Record489,a1:f64,a2:Array<Record489>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $object3908(a0:Record489,a1:f64):Record489{const r=new Record489();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_hot))r.v_hot=a0.v_hot;if(!isNaN(a0.v_span))r.v_span=a0.v_span;if(!isNaN(a0.v_W))r.v_W=a0.v_W;if(a0.v_lens!=null)r.v_lens=a0.v_lens;r.v_span=a1;return r;}
function $object3909(a0:f64,a1:f64,a2:f64):Record940{const r=new Record940();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3910(a0:f64,a1:f64,a2:f64):Record952{const r=new Record952();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3912(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record997,a12:f64,a13:f64):Record997{const r=new Record997();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3920(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3922():Record962{const r=new Record962();return r;}
let savedFx:Record3278=changetype<Record3278>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record921();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_807(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
