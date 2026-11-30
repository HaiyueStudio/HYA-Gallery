// Native port of melee/spin-slash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record2965{v_a0:f64=NaN;v_dir:f64=NaN;v_sy:f64=NaN;v_k:f64=NaN;v_R:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;}
class Record1908{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record915{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_radius:f64=NaN;v_seed:f64=NaN;}
class Record2568{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3139{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record993>=changetype<Array<Record993>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record958=$object3801()){(this.v_list = []);
(this.v_ground = ($nullish3802=support_opts_320.v_ground,($nullish3802==null?(support_fn323):$nullish3802)));}
add(support_b_330:Record993=changetype<Record993>(0)):void{let support_life_332:f64=($nullish3790=support_b_330.v_life,(isNaN($nullish3790)?1.0:$nullish3790));
this.v_list.push($object3791(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record993=this.v_list[i32(support_i_344)];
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
if(($logical3794=($logical3793=(support_b_346.v_g <= f64(0.0)),$logical3793?true:(support_b_346.v_y < f64(support_floor_348))),$logical3794?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3795=(support_b_346.v_bounce > f64(0.0)),$logical3795?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3796=this.v_list;for(let $i3797:i32=0;$i3797<$items3796.length;$i3797++){let support_b_358:Record993=$items3796[$i3797];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3799((($nullish3800=support_b_358.v_ramp,($nullish3800==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3800))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record936{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record948{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record993{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record958{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3756:bool=false;
let $logical3761:f64=NaN;
let $logical3764:bool=false;
let $logical3765:f64=NaN;
let $logical3766:f64=NaN;
let $logical3768:f64=NaN;
let $logical3770:f64=NaN;
let $logical3776:bool=false;
let $logical3777:bool=false;
let $logical3778:bool=false;
let $logical3779:bool=false;
let $logical3781:bool=false;
let $logical3782:f64=NaN;
let $logical3783:bool=false;
let $logical3786:bool=false;
let $nullish3790:f64=NaN;
let $logical3793:bool=false;
let $logical3794:bool=false;
let $logical3795:bool=false;
let $nullish3798:Array<f64>=changetype<Array<f64>>(0);
let $nullish3800:Array<f64>=changetype<Array<f64>>(0);
let $nullish3802:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_step_826:f64=NaN;
let scene_th_822:f64=NaN;
let scene_R_820:f64=NaN;
let scene_k_839:f64=NaN;
let scene_ramp_818:Array<f64>=changetype<Array<f64>>(0);
let scene_f_816:f64=NaN;
let scene_half_809:f64=NaN;
let scene_ramp_782:Array<f64>=changetype<Array<f64>>(0);
let scene_U_780:f64=NaN;
let scene_rim_778:bool=false;
let scene_lag_776:f64=NaN;
let scene_w0_775:f64=NaN;
let scene_s_774:Record2965=changetype<Record2965>(0);
let scene_ring_803:((a0:Writer,a1:f64)=>void)=changetype<((a0:Writer,a1:f64)=>void)>(0);
let scene_body_764:((a0:Writer,a1:Record2965,a2:f64,a3:f64,a4:f64,a5:bool)=>void)=changetype<((a0:Writer,a1:Record2965,a2:f64,a3:f64,a4:f64,a5:bool)=>void)>(0);
let scene_lastU_762:f64=NaN;
let scene_closed_760:bool=false;
let scene_t_758:f64=NaN;
let scene_DIM_756:Array<f64>=changetype<Array<f64>>(0);
let scene_WE_754:f64=NaN;
let scene_W_752:f64=NaN;
let scene_E_750:Record2965=changetype<Record2965>(0);
let scene_A_748:Record2965=changetype<Record2965>(0);
let scene_lights_746:Lights=changetype<Lights>(0);
let scene_ps_741:Particles=changetype<Particles>(0);
let scene_Rg_737:Rng=changetype<Rng>(0);
let scene_n_735:f64=NaN;
let scene_C_733:Array<f64>=changetype<Array<f64>>(0);
let shared_rIn_585:f64=NaN;
let shared_pad_571:f64=NaN;
let shared_half_570:f64=NaN;
let shared_fn_569:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_567:f64=NaN;
let shared_u0_566:f64=NaN;
let shared_s_565:Record2965=changetype<Record2965>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3755(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3756=(support_r_434 <= f64(0.0)),$logical3756?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3757(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn483(shared_o_484:Record2965=changetype<Record2965>(0)):Record2965{return ($object3758(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_484));
return changetype<Record2965>(0);}
function shared_onSwing_465(shared_s_491:Record2965=changetype<Record2965>(0),shared_r_492:f64=NaN,shared_u_493:f64=NaN):Array<f64>{let shared_a_495:f64=(shared_s_491.v_a0 + (shared_s_491.v_dir * shared_u_493));let shared_lx_497:f64=(cos(shared_a_495) * shared_r_492);let shared_ly_499:f64=(((sin(shared_a_495) * shared_r_492) * shared_s_491.v_sy) - (shared_s_491.v_k * ((shared_s_491.v_R - shared_r_492))));let shared_c_501:f64=cos(shared_s_491.v_rot);let shared_n_503:f64=sin(shared_s_491.v_rot);
return [((shared_s_491.v_cx + (shared_lx_497 * shared_c_501)) - (shared_ly_499 * shared_n_503)),((shared_s_491.v_cy + (shared_lx_497 * shared_n_503)) + (shared_ly_499 * shared_c_501))];
return changetype<Array<f64>>(0);}
function shared_travel_467(shared_s_509:Record2965=changetype<Record2965>(0),shared_u_510:f64=NaN):Record1908{const $bind3759:Array<f64>=shared_onSwing_465(shared_s_509,shared_s_509.v_R,shared_u_510);let shared_x0_513:f64=$bind3759[0];let shared_y0_515:f64=$bind3759[1];const $bind3760:Array<f64>=shared_onSwing_465(shared_s_509,shared_s_509.v_R,(shared_u_510 + 0.01));let shared_x1_518:f64=$bind3760[0];let shared_y1_520:f64=$bind3760[1];let shared_l_522:f64=($logical3761=hypot((shared_x1_518 - shared_x0_513),(shared_y1_520 - shared_y0_515)),truth($logical3761)?$logical3761:1.0);
return $object3762(shared_x0_513,shared_y0_515,(((shared_x1_518 - shared_x0_513)) / shared_l_522),(((shared_y1_520 - shared_y0_515)) / shared_l_522),(shared_s_509.v_a0 + (shared_s_509.v_dir * shared_u_510)));
return changetype<Record1908>(0);}
function shared_plane_469(shared_s_529:Record2965=changetype<Record2965>(0),shared_x_530:f64=NaN,shared_y_531:f64=NaN):Array<f64>{let shared_c_533:f64=cos(shared_s_529.v_rot);let shared_n_535:f64=sin(shared_s_529.v_rot);let shared_dx_537:f64=(shared_x_530 - shared_s_529.v_cx);let shared_dy_539:f64=(shared_y_531 - shared_s_529.v_cy);let shared_lx_541:f64=((shared_dx_537 * shared_c_533) + (shared_dy_539 * shared_n_535));let shared_ly_543:f64=((-(shared_dx_537) * shared_n_535) + (shared_dy_539 * shared_c_533));
if(!(truth(shared_s_529.v_k)))return [hypot(shared_lx_541,(shared_ly_543 / shared_s_529.v_sy)),atan2((shared_ly_543 / shared_s_529.v_sy),shared_lx_541)];
let shared_m_545:f64=(shared_ly_543 + (shared_s_529.v_k * shared_s_529.v_R));let shared_A_547:f64=((shared_s_529.v_sy * shared_s_529.v_sy) - (shared_s_529.v_k * shared_s_529.v_k));let shared_B_549:f64=((2.0 * shared_m_545) * shared_s_529.v_k);let shared_Cc_551:f64=((((shared_lx_541 * shared_lx_541) * shared_s_529.v_sy) * shared_s_529.v_sy) + (shared_m_545 * shared_m_545));
let shared_r_553:f64=(((-(shared_B_549) + Math.sqrt(((shared_B_549 * shared_B_549) + ((4.0 * shared_A_547) * shared_Cc_551))))) / ((2.0 * shared_A_547)));
return [shared_r_553,atan2((((shared_m_545 - (shared_s_529.v_k * shared_r_553))) / shared_s_529.v_sy),shared_lx_541)];
return changetype<Array<f64>>(0);}
function shared_smear_471(shared_p_564:Writer=changetype<Writer>(0),$arg1:Record2965=changetype<Record2965>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_568:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_565=$arg1;shared_u0_566=$arg2;shared_u1_567=$arg3;shared_fn_569=$arg5;shared_half_570=$arg6;shared_pad_571=$arg7;if(((shared_u1_567 - shared_u0_566) < f64(0.005)))return;
let shared_c_573:f64=cos(shared_s_565.v_rot);let shared_n_575:f64=sin(shared_s_565.v_rot);let shared_A_577:f64=((shared_s_565.v_R + shared_pad_571) + 1.0);let shared_Bn_579:f64=((shared_A_577 * shared_s_565.v_sy) + (shared_s_565.v_k * ((shared_wMax_568 + 2.0))));
let shared_hx_581:f64=(hypot((shared_A_577 * shared_c_573),(shared_Bn_579 * shared_n_575)) + 1.0);let shared_hy_583:f64=(hypot((shared_A_577 * shared_n_575),(shared_Bn_579 * shared_c_573)) + 1.0);shared_rIn_585=((shared_s_565.v_R - shared_wMax_568) - 1.0);
let shared_over_587:f64=(((Math.abs(shared_n_575) * shared_A_577) + (shared_s_565.v_k * ((shared_wMax_568 + 2.0)))) + 2.0);let shared_y0_589:f64=((shared_half_570 > f64(0.0))?(shared_s_565.v_cy - shared_over_587):(shared_s_565.v_cy - shared_hy_583));let shared_y1_591:f64=((shared_half_570 < f64(0.0))?(shared_s_565.v_cy + shared_over_587):(shared_s_565.v_cy + shared_hy_583));
shared_p_564.shade((shared_s_565.v_cx - shared_hx_581),shared_y0_589,(shared_s_565.v_cx + shared_hx_581),shared_y1_591,shared_fn597);}
function shared_fn597(shared_x_598:f64=NaN,shared_y_599:f64=NaN,shared_out_600:PaintValue=changetype<PaintValue>(0)):f64{const $bind3763:Array<f64>=shared_plane_469(shared_s_565,shared_x_598,shared_y_599);let shared_r_603:f64=$bind3763[0];let shared_a_605:f64=$bind3763[1];
if(($logical3764=(shared_r_603 > f64((shared_s_565.v_R + shared_pad_571))),$logical3764?true:(shared_r_603 < f64(shared_rIn_585))))return NaN;
if(($logical3765=shared_half_570,truth($logical3765)?((((sin(shared_a_605) < f64(0.0))?-(1.0):1.0)) != shared_half_570):false))return NaN;
let shared_u_607:f64=(((shared_s_565.v_dir * ((shared_a_605 - shared_s_565.v_a0)))) % TAU);
if((shared_u_607 < f64(0.0)))(shared_u_607 += TAU);
while((shared_u_607 < f64(shared_u0_566)))(shared_u_607 += TAU);
if((shared_u_607 > f64(shared_u1_567)))return NaN;
return shared_fn_569(shared_u_607,shared_r_603,shared_out_600,shared_a_605);
return NaN;}
function shared_traceF_473(shared_p_619:Writer=changetype<Writer>(0),shared_s_620:Record2965=changetype<Record2965>(0),shared_r_621:f64=NaN,shared_u0_622:f64=NaN,shared_u1_623:f64=NaN,shared_c_624:f64=NaN,shared_a_625:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_626:f64=0.0,shared_step_627:f64=0.6):void{let shared_du_629:f64=(shared_step_627 / Math.max(4.0,shared_r_621));
{let shared_u_631:f64=shared_u0_622;for(;(shared_u_631 <= f64(shared_u1_623));(shared_u_631 += shared_du_629)){let shared_g_633:f64=(shared_s_620.v_a0 + (shared_s_620.v_dir * shared_u_631));
if(($logical3766=shared_half_626,truth($logical3766)?((((sin(shared_g_633) < f64(0.0))?-(1.0):1.0)) != shared_half_626):false))continue;
const $bind3767:Array<f64>=shared_onSwing_465(shared_s_620,shared_r_621,shared_u_631);let shared_x_636:f64=$bind3767[0];let shared_y_638:f64=$bind3767[1];let shared_k_640:f64=shared_a_625(shared_u_631);
if((shared_k_640 > f64(0.0)))shared_p_619.dot(shared_x_636,shared_y_638,shared_c_624,shared_k_640);}}}
function shared_glowAlongF_475(shared_p_653:Writer=changetype<Writer>(0),shared_s_654:Record2965=changetype<Record2965>(0),shared_r_655:f64=NaN,shared_u0_656:f64=NaN,shared_u1_657:f64=NaN,shared_rad_658:f64=NaN,shared_c_659:f64=NaN,shared_k_660:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_661:f64=0.0,shared_step_662:f64=0.35):void{{let shared_u_664:f64=shared_u0_656;for(;(shared_u_664 <= f64(shared_u1_657));(shared_u_664 += shared_step_662)){let shared_g_666:f64=(shared_s_654.v_a0 + (shared_s_654.v_dir * shared_u_664));
if(($logical3768=shared_half_661,truth($logical3768)?((((sin(shared_g_666) < f64(0.0))?-(1.0):1.0)) != shared_half_661):false))continue;
const $bind3769:Array<f64>=shared_onSwing_465(shared_s_654,shared_r_655,shared_u_664);let shared_x_669:f64=$bind3769[0];let shared_y_671:f64=$bind3769[1];let shared_kk_673:f64=shared_k_660(shared_u_664);
if((shared_kk_673 > f64(0.004)))shared_p_653.glow(shared_x_669,shared_y_671,shared_rad_658,shared_c_659,shared_kk_673);}}}
function shared_glowAlongN_477(shared_p_686:Writer=changetype<Writer>(0),shared_s_687:Record2965=changetype<Record2965>(0),shared_r_688:f64=NaN,shared_u0_689:f64=NaN,shared_u1_690:f64=NaN,shared_rad_691:f64=NaN,shared_c_692:f64=NaN,shared_k_693:f64=NaN,shared_half_694:f64=0.0,shared_step_695:f64=0.35):void{{let shared_u_697:f64=shared_u0_689;for(;(shared_u_697 <= f64(shared_u1_690));(shared_u_697 += shared_step_695)){let shared_g_699:f64=(shared_s_687.v_a0 + (shared_s_687.v_dir * shared_u_697));
if(($logical3770=shared_half_694,truth($logical3770)?((((sin(shared_g_699) < f64(0.0))?-(1.0):1.0)) != shared_half_694):false))continue;
const $bind3771:Array<f64>=shared_onSwing_465(shared_s_687,shared_r_688,shared_u_697);let shared_x_702:f64=$bind3771[0];let shared_y_704:f64=$bind3771[1];let shared_kk_706:f64=shared_k_693;
if((shared_kk_706 > f64(0.004)))shared_p_686.glow(shared_x_702,shared_y_704,shared_rad_691,shared_c_692,shared_kk_706);}}}
function scene_fn718(scene_t_719:f64=NaN):f64{return (1.0 - pow((1.0 - clamp((scene_t_719 / scene_SW_710))),1.6));
return NaN;}
function scene_fn725(scene_f_726:f64=NaN):f64{return (scene_SW_710 * ((1.0 - pow((1.0 - clamp(scene_f_726)),(1.0 / 1.6)))));
return NaN;}
function scene_create_708(scene_o_731:Record915=changetype<Record915>(0)):Record3139{scene_C_733=fit(scene_o_731.v_palette,7.0);scene_n_735=scene_C_733.length;scene_Rg_737=new Rng(scene_o_731.v_seed);let scene_R0_739:f64=scene_o_731.v_radius;
scene_ps_741=new Particles(scene_Rg_737,scene_fn744,scene_o_731.v_sparks,0);scene_lights_746=new Lights();
scene_A_748=shared_swing_479($object3773(0.0,-(17.0),scene_R0_739,0.27,-(0.1),0.5,-(1.0),0.15));
scene_E_750=$object3774(scene_A_748,(scene_R0_739 * 0.8),0.1);
scene_W_752=16.0;scene_WE_754=5.0;
scene_DIM_756=[scene_C_733[i32(0.0)],scene_C_733[i32(0.0)],scene_C_733[i32(1.0)],scene_C_733[i32(2.0)],scene_C_733[i32(3.0)],scene_C_733[i32(4.0)],scene_C_733[i32(5.0)]];
scene_t_758=0.0;scene_closed_760=false;scene_lastU_762=0.0;
scene_body_764=scene_fn772;
scene_ring_803=scene_fn807;
return $object3775(scene_fn848,scene_fn891,scene_fn895);
return changetype<Record3139>(0);}
function scene_fn744($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn772(scene_p_773:Writer=changetype<Writer>(0),$arg1:Record2965=changetype<Record2965>(0),$arg2:f64=NaN,$arg3:f64=NaN,scene_half_777:f64=NaN,$arg5:bool=false):void{scene_s_774=$arg1;scene_w0_775=$arg2;scene_lag_776=$arg3;scene_rim_778=$arg5;scene_U_780=(TAU * scene_turn_714((scene_t_758 - scene_lag_776)));scene_ramp_782=((scene_half_777 < f64(0.0))?scene_DIM_756:scene_C_733);
if(($logical3776=(scene_U_780 < f64(0.02)),$logical3776?true:((scene_t_758 - scene_lag_776) > f64((scene_SW_710 + 0.02)))))return;
shared_smear_471(scene_p_773,scene_s_774,0.0,scene_U_780,scene_w0_775,scene_fn788,scene_half_777,1.0);}
function scene_fn788(scene_u_789:f64=NaN,scene_r_790:f64=NaN,scene_out_791:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let scene_age_793:f64=((scene_t_758 - scene_lag_776) - scene_passedAt_721((scene_u_789 / TAU)));let scene_lead_795:f64=(scene_U_780 - scene_u_789);
let scene_w_797:f64=(((scene_w0_775 * pow(clamp((scene_lead_795 / 0.85)),0.5)) * ((0.3 + (0.7 * exp((-(scene_age_793) / 0.075)))))) * pow(clamp((scene_u_789 / 1.3)),0.7));
if((scene_w_797 < f64(0.45)))return NaN;
let scene_q_799:f64=(((scene_s_774.v_R - scene_r_790)) / scene_w_797);
if(($logical3777=(scene_q_799 < f64(0.0)),$logical3777?true:(scene_q_799 > f64(1.0))))return NaN;
let scene_ci_801:f64=(($logical3779=($logical3778=scene_rim_778,$logical3778?(scene_q_799 < f64(0.26)):false),$logical3779?(scene_age_793 < f64(0.06)):false)?0.0:round(((((scene_q_799 * ((scene_n_735 - 1.0))) * 0.7) + (scene_age_793 * 13.0)) + ((scene_rim_778?0.4:1.4)))));
(scene_out_791.c = scene_ramp_782[i32(((scene_n_735 - 1.0) - clamp(scene_ci_801,0.0,(scene_n_735 - 1.0))))]);
(scene_out_791.a = Math.min(1.0,((scene_u_789 / 1.1) + 0.2)));
return NaN;}
function scene_fn807(scene_p_808:Writer=changetype<Writer>(0),$arg1:f64=NaN):void{scene_half_809=$arg1;scene_body_764(scene_p_808,scene_E_750,scene_WE_754,0.025,scene_half_809,false);
scene_body_764(scene_p_808,scene_A_748,scene_W_752,0.0,scene_half_809,true);
if((scene_t_758 < f64((scene_SW_710 + 0.04))))shared_glowAlongF_475(scene_p_808,scene_A_748,(scene_A_748.v_R - 5.0),0.0,(TAU * scene_turn_714(scene_t_758)),14.0,scene_C_733[i32(3.0)],scene_fn813,scene_half_809,0.35);
if((scene_t_758 < f64(scene_SW_710)))return;
scene_f_816=(((scene_t_758 - scene_SW_710)) / scene_FLARE_712);scene_ramp_818=((scene_half_809 < f64(0.0))?scene_DIM_756:scene_C_733);
if((scene_f_816 < f64(1.0))){scene_R_820=(scene_A_748.v_R + (6.0 * ease_outCubic(scene_f_816)));scene_th_822=((scene_f_816 < f64(0.13))?9.0:Math.max(1.0,((6.0 * pow((1.0 - scene_f_816),1.5)) + 0.5)));let scene_S_824:Record2965=$object3780(scene_A_748,scene_R_820);
scene_step_826=((scene_f_816 < f64(0.13))?6.0:((scene_f_816 < f64(0.3))?5.0:((scene_f_816 < f64(0.55))?4.0:3.0)));
shared_smear_471(scene_p_808,scene_S_824,0.0,TAU,scene_th_822,scene_fn832,scene_half_809,1.0);
shared_glowAlongN_477(scene_p_808,scene_S_824,(scene_R_820 - 2.0),0.0,TAU,14.0,scene_C_733[i32(4.0)],((0.32 * ((1.0 - scene_f_816))) * ((1.0 - scene_f_816))),scene_half_809,0.35);}
scene_k_839=(1.0 - clamp(((((scene_t_758 - scene_SW_710) - 0.06)) / 0.4)));
if((scene_k_839 > f64(0.0)))shared_traceF_473(scene_p_808,scene_A_748,(scene_A_748.v_R - 0.5),0.0,TAU,scene_ramp_818[i32(4.0)],scene_fn843,scene_half_809,0.6);}
function scene_fn813(scene_u_814:f64=NaN):f64{return ((((scene_half_809 < f64(0.0))?0.2:0.3)) * exp((-(((scene_t_758 - scene_passedAt_721((scene_u_814 / TAU))))) / 0.08)));
return NaN;}
function scene_fn832(scene_u_833:f64=NaN,scene_r_834:f64=NaN,scene_out_835:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let scene_q_837:f64=(((scene_R_820 - scene_r_834)) / scene_th_822);
if(($logical3781=(scene_q_837 < f64(0.0)),$logical3781?true:(scene_q_837 > f64(1.0))))return NaN;
(scene_out_835.c = ((scene_f_816 < f64(0.13))?(((scene_q_837 < f64(0.6))?WHITE:scene_ramp_818[i32(5.0)])):((scene_q_837 < f64(0.45))?scene_ramp_818[i32(scene_step_826)]:scene_ramp_818[i32((scene_step_826 - 1.0))])));
(scene_out_835.a = ((scene_f_816 < f64(0.4))?1.0:(1.3 - scene_f_816)));
return NaN;}
function scene_fn843(scene_u_844:f64=NaN):f64{return (clamp(((scene_k_839 * 1.5) - (rand(Math.floor((scene_u_844 * 30.0)),5.0) * 0.8))) * 0.95);
return NaN;}
function scene_fn848(scene_dt_849:f64=NaN):void{(scene_t_758 += scene_dt_849);
let scene_U_851:f64=(TAU * scene_turn_714(scene_t_758));
if((scene_t_758 < f64(scene_SW_710))){{let scene_u_853:f64=scene_lastU_762;for(;(scene_u_853 < f64(scene_U_851));(scene_u_853 += 0.3)){let scene_tr_855:Record1908=shared_travel_467(scene_A_748,scene_u_853);let scene_ox_857:f64=(scene_tr_855.v_x - scene_A_748.v_cx);let scene_oy_859:f64=(scene_tr_855.v_y - scene_A_748.v_cy);let scene_l_861:f64=($logical3782=hypot(scene_ox_857,scene_oy_859),truth($logical3782)?$logical3782:1.0);let scene_sp_863:f64=scene_Rg_737.range(40.0,120.0);
scene_ps_741.spawn(1.0,scene_tr_855.v_x,scene_tr_855.v_y,((scene_tr_855.v_dx * scene_sp_863) + ((((scene_ox_857 / scene_l_861)) * scene_sp_863) * 0.35)),(((scene_tr_855.v_dy * scene_sp_863) * 0.6) - scene_Rg_737.range(5.0,30.0)),scene_Rg_737.range(0.22,0.45),scene_C_733[i32((4.0 + scene_Rg_737.int(0.0,1.0)))],0.55,0.0,((sin(scene_tr_855.v_a) < f64(0.0))?support_PF_310.v_BACK:0.0));}}
(scene_lastU_762 = scene_U_851);}
if(($logical3783=!(scene_closed_760),$logical3783?(scene_t_758 >= f64(scene_SW_710)):false)){(scene_closed_760 = true);
scene_lights_746.add(scene_A_748.v_cx,(scene_A_748.v_cy + 4.0),90.0,scene_C_733[i32(3.0)],0.4,0.4);
let scene_end_865:Record1908=shared_travel_467(scene_A_748,TAU);
{let scene_i_867:f64=0.0;for(;(scene_i_867 < f64(9.0));scene_i_867++){let scene_a_869:f64=(atan2(scene_end_865.v_dy,scene_end_865.v_dx) + scene_Rg_737.range(-(0.45),0.35));let scene_sp_871:f64=scene_Rg_737.range(160.0,360.0);
scene_ps_741.spawn(0.0,scene_end_865.v_x,scene_end_865.v_y,(cos(scene_a_869) * scene_sp_871),((sin(scene_a_869) * scene_sp_871) - scene_Rg_737.range(20.0,70.0)),scene_Rg_737.range(0.14,0.36));}}
{let scene_i_873:f64=0.0;for(;(scene_i_873 < f64(16.0));scene_i_873++){let scene_u_875:f64=scene_Rg_737.range(0.0,TAU);let scene_tr_877:Record1908=shared_travel_467(scene_A_748,scene_u_875);let scene_sp_879:f64=scene_Rg_737.range(110.0,260.0);
scene_ps_741.spawn(0.0,scene_tr_877.v_x,scene_tr_877.v_y,(scene_tr_877.v_dx * scene_sp_879),((scene_tr_877.v_dy * scene_sp_879) - scene_Rg_737.range(20.0,80.0)),scene_Rg_737.range(0.12,0.32),0.0,1.0,0.0,((sin(scene_tr_877.v_a) < f64(0.0))?support_PF_310.v_BACK:0.0));}}
{let scene_i_881:f64=0.0;for(;(scene_i_881 < f64(6.0));scene_i_881++){let scene_u_883:f64=scene_Rg_737.range(0.0,TAU);const $bind3784:Array<f64>=shared_onSwing_465(scene_A_748,(scene_A_748.v_R + scene_Rg_737.range(-(1.0),3.0)),scene_u_883);let scene_x_886:f64=$bind3784[0];let scene_y_888:f64=$bind3784[1];
scene_ps_741.spawn(6.0,scene_x_886,scene_y_888,0.0,-(scene_Rg_737.range(2.0,8.0)),scene_Rg_737.range(0.25,0.5),(scene_Rg_737.chance(0.5)?scene_C_733[i32(5.0)]:WHITE),scene_Rg_737.range(1.2,2.6),scene_Rg_737.range(0.04,0.16),((sin((scene_A_748.v_a0 + (scene_A_748.v_dir * scene_u_883))) < f64(0.0))?support_PF_310.v_BACK:0.0));}}}
scene_ps_741.update(scene_dt_849);
scene_lights_746.update(scene_dt_849);}
function scene_fn891(scene_p_892:Writer=changetype<Writer>(0)):void{scene_ring_803(scene_p_892,-(1.0));
scene_ps_741.draw(1);}
function scene_fn895(scene_p_896:Writer=changetype<Writer>(0)):void{scene_ring_803(scene_p_896,1.0);
if((scene_t_758 < f64(0.06))){const $bind3785:Array<f64>=shared_onSwing_465(scene_A_748,(scene_A_748.v_R - 3.0),0.0);let scene_x_899:f64=$bind3785[0];let scene_y_901:f64=$bind3785[1];
sparkle(scene_p_896,scene_x_899,scene_y_901,(7.0 * ((1.0 - (scene_t_758 / 0.06)))),scene_C_733[i32(5.0)],scene_C_733[i32(3.0)],0.5);}
let scene_g_903:f64=(scene_t_758 - (scene_SW_710 * 0.85));let scene_tip_905:Array<f64>=shared_onSwing_465(scene_A_748,(scene_A_748.v_R - 3.0),TAU);
if(($logical3786=(scene_g_903 > f64(0.0)),$logical3786?(scene_g_903 < f64(0.24)):false))sparkle(scene_p_896,scene_tip_905[i32(0.0)],scene_tip_905[i32(1.0)],((10.0 * ease_outBack(Math.min(1.0,(scene_g_903 / 0.05)))) * ((1.0 - (scene_g_903 / 0.24)))),scene_C_733[i32(5.0)],scene_C_733[i32(3.0)],0.6);
if((scene_t_758 < f64((scene_SW_710 + 0.05)))){let scene_U_907:f64=(TAU * scene_turn_714(scene_t_758));const $bind3787:Array<f64>=shared_onSwing_465(scene_A_748,(scene_A_748.v_R - 5.0),scene_U_907);let scene_x_910:f64=$bind3787[0];let scene_y_912:f64=$bind3787[1];let scene_far_914:bool=(sin((scene_A_748.v_a0 + (scene_A_748.v_dir * scene_U_907))) < f64(0.0));
scene_p_896.glow(scene_x_910,scene_y_912,(scene_far_914?26.0:38.0),scene_C_733[i32(3.0)],(((scene_far_914?0.3:0.5)) * ((1.0 - smooth((scene_SW_710 - 0.04),(scene_SW_710 + 0.05),scene_t_758)))));}
scene_ps_741.draw(0);
scene_lights_746.draw();}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record936=$object3788(1.0,2.0,4.0);
let support_B_312:Record948=$object3789(0.0,1.0,2.0);
let shared_swing_479:((a0:Record2965)=>Record2965)=shared_fn483;
let scene_SW_710:f64=0.17;
let scene_FLARE_712:f64=0.3;
let scene_turn_714:((a0:f64)=>f64)=scene_fn718;
let scene_passedAt_721:((a0:f64)=>f64)=scene_fn725;
function $array3755(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3757(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3758(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record2965):Record2965{const r=new Record2965();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;return r;}
function $object3762(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1908{const r=new Record1908();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3772(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2568{const r=new Record2568();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object3773(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record2965{const r=new Record2965();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;return r;}
function $object3774(a0:Record2965,a1:f64,a2:f64):Record2965{const r=new Record2965();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;r.v_R=a1;r.v_k=a2;return r;}
function $object3775(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3139{const r=new Record3139();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object3780(a0:Record2965,a1:f64):Record2965{const r=new Record2965();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;r.v_R=a1;return r;}
function $object3788(a0:f64,a1:f64,a2:f64):Record936{const r=new Record936();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3789(a0:f64,a1:f64,a2:f64):Record948{const r=new Record948();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3791(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record993,a12:f64,a13:f64):Record993{const r=new Record993();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3799(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3801():Record958{const r=new Record958();return r;}
let savedFx:Record3139=changetype<Record3139>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record915();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_radius=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_708(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
