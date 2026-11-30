// Native port of melee/claw-swipe; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record544{v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_k:f64=NaN;v_sy:f64=NaN;v_R:f64=NaN;v_dir:f64=NaN;v_a0:f64=NaN;v_span:f64=NaN;}
class Record1858{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record813{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2421{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2434{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record740{v_t0:f64=NaN;v_s:Record544=changetype<Record544>(0);v_W:f64=NaN;v_open:bool=false;v_end:Record1858=changetype<Record1858>(0);}
class Record2526{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record889{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class314{v_list:Array<Record889>=changetype<Array<Record889>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record2434=$object3226()){(this.v_list = []);
(this.v_ground = ($nullish3227=support_opts_320.v_ground,($nullish3227==null?(support_fn323):$nullish3227)));}
add(support_b_330:Record889=changetype<Record889>(0)):void{let support_life_332:f64=($nullish3215=support_b_330.v_life,(isNaN($nullish3215)?1.0:$nullish3215));
this.v_list.push($object3216(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record889=this.v_list[i32(support_i_344)];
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
if(($logical3219=($logical3218=(support_b_346.v_g <= f64(0.0)),$logical3218?true:(support_b_346.v_y < f64(support_floor_348))),$logical3219?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3220=(support_b_346.v_bounce > f64(0.0)),$logical3220?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3221=this.v_list;for(let $i3222:i32=0;$i3222<$items3221.length;$i3222++){let support_b_358:Record889=$items3221[$i3222];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3224((($nullish3225=support_b_358.v_ramp,($nullish3225==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3225))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record832{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record844{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical3180:bool=false;
let $logical3187:f64=NaN;
let $logical3190:bool=false;
let $logical3191:f64=NaN;
let $logical3192:f64=NaN;
let $logical3194:f64=NaN;
let $logical3204:bool=false;
let $logical3210:bool=false;
let $logical3211:bool=false;
let $logical3212:bool=false;
let $nullish3215:f64=NaN;
let $logical3218:bool=false;
let $logical3219:bool=false;
let $logical3220:bool=false;
let $nullish3223:Array<f64>=changetype<Array<f64>>(0);
let $nullish3225:Array<f64>=changetype<Array<f64>>(0);
let $nullish3227:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_heat_791:f64=NaN;
let scene_c_785:f64=NaN;
let scene_head_783:f64=NaN;
let scene_S_781:f64=NaN;
let scene_m_777:Record740=changetype<Record740>(0);
let scene_heatAt_739:((a0:Record740)=>f64)=changetype<((a0:Record740)=>f64)>(0);
let scene_t_737:f64=NaN;
let scene_marks_728:Array<Record740>=changetype<Array<Record740>>(0);
let scene_lights_726:Lights=changetype<Lights>(0);
let scene_drips_724:support_Class314=changetype<support_Class314>(0);
let scene_ps_722:Particles=changetype<Particles>(0);
let scene_Rg_715:Rng=changetype<Rng>(0);
let scene_n_713:f64=NaN;
let scene_C_711:Array<f64>=changetype<Array<f64>>(0);
let shared_rIn_606:f64=NaN;
let shared_pad_592:f64=NaN;
let shared_half_591:f64=NaN;
let shared_fn_590:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_588:f64=NaN;
let shared_u0_587:f64=NaN;
let shared_s_586:Record544=changetype<Record544>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3179(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3180=(support_r_434 <= f64(0.0)),$logical3180?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3181(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn483(shared_o_484:Record544=changetype<Record544>(0)):Record544{return ($object3182(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_484));
return changetype<Record544>(0);}
function shared_through_465(shared_x_496:f64=NaN,shared_y_497:f64=NaN,shared_th_498:f64=NaN,shared_dir_499:f64=NaN,shared_R_500:f64=NaN,shared_span_501:f64=NaN,shared_at_502:f64=0.55,shared_extra_503:Record544=$object3183()):Record544{let shared_a_505:f64=(shared_th_498 - (((shared_dir_499 * Math.PI)) / 2.0));
return shared_swing_479($object3184((shared_x_496 - (cos(shared_a_505) * shared_R_500)),(shared_y_497 - (sin(shared_a_505) * shared_R_500)),shared_R_500,1.0,0.0,(shared_a_505 - ((shared_dir_499 * shared_span_501) * shared_at_502)),shared_dir_499,shared_span_501,shared_extra_503));
return changetype<Record544>(0);}
function shared_onSwing_467(shared_s_512:Record544=changetype<Record544>(0),shared_r_513:f64=NaN,shared_u_514:f64=NaN):Array<f64>{let shared_a_516:f64=(shared_s_512.v_a0 + (shared_s_512.v_dir * shared_u_514));let shared_lx_518:f64=(cos(shared_a_516) * shared_r_513);let shared_ly_520:f64=(((sin(shared_a_516) * shared_r_513) * shared_s_512.v_sy) - (shared_s_512.v_k * ((shared_s_512.v_R - shared_r_513))));let shared_c_522:f64=cos(shared_s_512.v_rot);let shared_n_524:f64=sin(shared_s_512.v_rot);
return [((shared_s_512.v_cx + (shared_lx_518 * shared_c_522)) - (shared_ly_520 * shared_n_524)),((shared_s_512.v_cy + (shared_lx_518 * shared_n_524)) + (shared_ly_520 * shared_c_522))];
return changetype<Array<f64>>(0);}
function shared_travel_469(shared_s_530:Record544=changetype<Record544>(0),shared_u_531:f64=NaN):Record1858{const $bind3185:Array<f64>=shared_onSwing_467(shared_s_530,shared_s_530.v_R,shared_u_531);let shared_x0_534:f64=$bind3185[0];let shared_y0_536:f64=$bind3185[1];const $bind3186:Array<f64>=shared_onSwing_467(shared_s_530,shared_s_530.v_R,(shared_u_531 + 0.01));let shared_x1_539:f64=$bind3186[0];let shared_y1_541:f64=$bind3186[1];let shared_l_543:f64=($logical3187=hypot((shared_x1_539 - shared_x0_534),(shared_y1_541 - shared_y0_536)),truth($logical3187)?$logical3187:1.0);
return $object3188(shared_x0_534,shared_y0_536,(((shared_x1_539 - shared_x0_534)) / shared_l_543),(((shared_y1_541 - shared_y0_536)) / shared_l_543),(shared_s_530.v_a0 + (shared_s_530.v_dir * shared_u_531)));
return changetype<Record1858>(0);}
function shared_plane_471(shared_s_550:Record544=changetype<Record544>(0),shared_x_551:f64=NaN,shared_y_552:f64=NaN):Array<f64>{let shared_c_554:f64=cos(shared_s_550.v_rot);let shared_n_556:f64=sin(shared_s_550.v_rot);let shared_dx_558:f64=(shared_x_551 - shared_s_550.v_cx);let shared_dy_560:f64=(shared_y_552 - shared_s_550.v_cy);let shared_lx_562:f64=((shared_dx_558 * shared_c_554) + (shared_dy_560 * shared_n_556));let shared_ly_564:f64=((-(shared_dx_558) * shared_n_556) + (shared_dy_560 * shared_c_554));
if(!(truth(shared_s_550.v_k)))return [hypot(shared_lx_562,(shared_ly_564 / shared_s_550.v_sy)),atan2((shared_ly_564 / shared_s_550.v_sy),shared_lx_562)];
let shared_m_566:f64=(shared_ly_564 + (shared_s_550.v_k * shared_s_550.v_R));let shared_A_568:f64=((shared_s_550.v_sy * shared_s_550.v_sy) - (shared_s_550.v_k * shared_s_550.v_k));let shared_B_570:f64=((2.0 * shared_m_566) * shared_s_550.v_k);let shared_Cc_572:f64=((((shared_lx_562 * shared_lx_562) * shared_s_550.v_sy) * shared_s_550.v_sy) + (shared_m_566 * shared_m_566));
let shared_r_574:f64=(((-(shared_B_570) + Math.sqrt(((shared_B_570 * shared_B_570) + ((4.0 * shared_A_568) * shared_Cc_572))))) / ((2.0 * shared_A_568)));
return [shared_r_574,atan2((((shared_m_566 - (shared_s_550.v_k * shared_r_574))) / shared_s_550.v_sy),shared_lx_562)];
return changetype<Array<f64>>(0);}
function shared_smear_473(shared_p_585:Writer=changetype<Writer>(0),$arg1:Record544=changetype<Record544>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_589:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_586=$arg1;shared_u0_587=$arg2;shared_u1_588=$arg3;shared_fn_590=$arg5;shared_half_591=$arg6;shared_pad_592=$arg7;if(((shared_u1_588 - shared_u0_587) < f64(0.005)))return;
let shared_c_594:f64=cos(shared_s_586.v_rot);let shared_n_596:f64=sin(shared_s_586.v_rot);let shared_A_598:f64=((shared_s_586.v_R + shared_pad_592) + 1.0);let shared_Bn_600:f64=((shared_A_598 * shared_s_586.v_sy) + (shared_s_586.v_k * ((shared_wMax_589 + 2.0))));
let shared_hx_602:f64=(hypot((shared_A_598 * shared_c_594),(shared_Bn_600 * shared_n_596)) + 1.0);let shared_hy_604:f64=(hypot((shared_A_598 * shared_n_596),(shared_Bn_600 * shared_c_594)) + 1.0);shared_rIn_606=((shared_s_586.v_R - shared_wMax_589) - 1.0);
let shared_over_608:f64=(((Math.abs(shared_n_596) * shared_A_598) + (shared_s_586.v_k * ((shared_wMax_589 + 2.0)))) + 2.0);let shared_y0_610:f64=((shared_half_591 > f64(0.0))?(shared_s_586.v_cy - shared_over_608):(shared_s_586.v_cy - shared_hy_604));let shared_y1_612:f64=((shared_half_591 < f64(0.0))?(shared_s_586.v_cy + shared_over_608):(shared_s_586.v_cy + shared_hy_604));
shared_p_585.shade((shared_s_586.v_cx - shared_hx_602),shared_y0_610,(shared_s_586.v_cx + shared_hx_602),shared_y1_612,shared_fn618);}
function shared_fn618(shared_x_619:f64=NaN,shared_y_620:f64=NaN,shared_out_621:PaintValue=changetype<PaintValue>(0)):f64{const $bind3189:Array<f64>=shared_plane_471(shared_s_586,shared_x_619,shared_y_620);let shared_r_624:f64=$bind3189[0];let shared_a_626:f64=$bind3189[1];
if(($logical3190=(shared_r_624 > f64((shared_s_586.v_R + shared_pad_592))),$logical3190?true:(shared_r_624 < f64(shared_rIn_606))))return NaN;
if(($logical3191=shared_half_591,truth($logical3191)?((((sin(shared_a_626) < f64(0.0))?-(1.0):1.0)) != shared_half_591):false))return NaN;
let shared_u_628:f64=(((shared_s_586.v_dir * ((shared_a_626 - shared_s_586.v_a0)))) % TAU);
if((shared_u_628 < f64(0.0)))(shared_u_628 += TAU);
while((shared_u_628 < f64(shared_u0_587)))(shared_u_628 += TAU);
if((shared_u_628 > f64(shared_u1_588)))return NaN;
return shared_fn_590(shared_u_628,shared_r_624,shared_out_621,shared_a_626);
return NaN;}
function shared_traceN_475(shared_p_640:Writer=changetype<Writer>(0),shared_s_641:Record544=changetype<Record544>(0),shared_r_642:f64=NaN,shared_u0_643:f64=NaN,shared_u1_644:f64=NaN,shared_c_645:f64=NaN,shared_a_646:f64=NaN,shared_half_647:f64=0.0,shared_step_648:f64=0.6):void{let shared_du_650:f64=(shared_step_648 / Math.max(4.0,shared_r_642));
{let shared_u_652:f64=shared_u0_643;for(;(shared_u_652 <= f64(shared_u1_644));(shared_u_652 += shared_du_650)){let shared_g_654:f64=(shared_s_641.v_a0 + (shared_s_641.v_dir * shared_u_652));
if(($logical3192=shared_half_647,truth($logical3192)?((((sin(shared_g_654) < f64(0.0))?-(1.0):1.0)) != shared_half_647):false))continue;
const $bind3193:Array<f64>=shared_onSwing_467(shared_s_641,shared_r_642,shared_u_652);let shared_x_657:f64=$bind3193[0];let shared_y_659:f64=$bind3193[1];let shared_k_661:f64=shared_a_646;
if((shared_k_661 > f64(0.0)))shared_p_640.dot(shared_x_657,shared_y_659,shared_c_645,shared_k_661);}}}
function shared_glowAlongN_477(shared_p_674:Writer=changetype<Writer>(0),shared_s_675:Record544=changetype<Record544>(0),shared_r_676:f64=NaN,shared_u0_677:f64=NaN,shared_u1_678:f64=NaN,shared_rad_679:f64=NaN,shared_c_680:f64=NaN,shared_k_681:f64=NaN,shared_half_682:f64=0.0,shared_step_683:f64=0.35):void{{let shared_u_685:f64=shared_u0_677;for(;(shared_u_685 <= f64(shared_u1_678));(shared_u_685 += shared_step_683)){let shared_g_687:f64=(shared_s_675.v_a0 + (shared_s_675.v_dir * shared_u_685));
if(($logical3194=shared_half_682,truth($logical3194)?((((sin(shared_g_687) < f64(0.0))?-(1.0):1.0)) != shared_half_682):false))continue;
const $bind3195:Array<f64>=shared_onSwing_467(shared_s_675,shared_r_676,shared_u_685);let shared_x_690:f64=$bind3195[0];let shared_y_692:f64=$bind3195[1];let shared_kk_694:f64=shared_k_681;
if((shared_kk_694 > f64(0.004)))shared_p_674.glow(shared_x_690,shared_y_692,shared_rad_679,shared_c_680,shared_kk_694);}}}
function scene_create_696(scene_o_709:Record813=changetype<Record813>(0)):Record2526{scene_C_711=fit(scene_o_709.v_palette,8.0);scene_n_713=scene_C_711.length;scene_Rg_715=new Rng(scene_o_709.v_seed);let scene_floor_717:((a0:f64)=>f64)=scene_fn720;
scene_ps_722=new Particles(scene_Rg_715,scene_floor_717,scene_o_709.v_sparks,0);scene_drips_724=new support_Class314($object3197(scene_floor_717));scene_lights_726=new Lights();
scene_marks_728=$array3198([0.0,1.0,2.0],scene_fn732);
scene_t_737=0.0;
scene_heatAt_739=scene_fn743;
return $object3199(scene_fn748,scene_fn774);
return changetype<Record2526>(0);}
function scene_fn720($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn732(scene_i_733:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record740{let scene_s_735:Record544=shared_through_465((31.0 + (scene_i_733 * 8.0)),(-(23.0) + (scene_i_733 * 2.0)),1.84,1.0,40.0,(0.84 - (scene_i_733 * 0.05)),0.5,$object3200());
return $object3201(scene_s_735,(scene_i_733 * scene_STAGGER_700),(4.2 - (scene_i_733 * 0.4)),false,shared_travel_469(scene_s_735,scene_s_735.v_span));
return changetype<Record740>(0);}
function scene_fn743(scene_m_744:Record740=changetype<Record740>(0)):f64{return clamp((1.0 - (((scene_t_737 - scene_m_744.v_t0)) / 0.42)));
return NaN;}
function scene_fn748(scene_dt_749:f64=NaN):void{(scene_t_737 += scene_dt_749);
{const $items3202=scene_marks_728;for(let $i3203:i32=0;$i3203<$items3202.length;$i3203++){let scene_m_751:Record740=$items3202[$i3203];{if(($logical3204=!(scene_m_751.v_open),$logical3204?(scene_t_737 >= f64((scene_m_751.v_t0 + (scene_RAKE_698 * 0.7)))):false)){(scene_m_751.v_open = true);
scene_lights_726.add(scene_m_751.v_end.v_x,(scene_m_751.v_end.v_y - 6.0),34.0,scene_C_711[i32(4.0)],0.45,0.3);
{let scene_i_753:f64=0.0;for(;(scene_i_753 < f64(7.0));scene_i_753++){let scene_a_755:f64=(atan2(scene_m_751.v_end.v_dy,scene_m_751.v_end.v_dx) + scene_Rg_715.range(-(0.5),0.5));let scene_sp_757:f64=scene_Rg_715.range(110.0,260.0);
scene_ps_722.spawn(0.0,scene_m_751.v_end.v_x,scene_m_751.v_end.v_y,(cos(scene_a_755) * scene_sp_757),(sin(scene_a_755) * scene_sp_757),scene_Rg_715.range(0.12,0.32));}}
{let scene_i_759:f64=0.0;for(;(scene_i_759 < f64(5.0));scene_i_759++){const $bind3205:Array<f64>=shared_onSwing_467(scene_m_751.v_s,scene_m_751.v_s.v_R,(scene_m_751.v_s.v_span * scene_Rg_715.range(0.15,0.9)));let scene_x_762:f64=$bind3205[0];let scene_y_764:f64=$bind3205[1];
scene_ps_722.spawn(1.0,scene_x_762,scene_y_764,scene_Rg_715.range(-(60.0),-(10.0)),scene_Rg_715.range(-(30.0),30.0),scene_Rg_715.range(0.2,0.4),(scene_Rg_715.chance(0.5)?scene_C_711[i32(5.0)]:scene_C_711[i32(4.0)]),0.5);}}
{let scene_i_766:f64=0.0;for(;(scene_i_766 < f64(2.0));scene_i_766++){const $bind3206:Array<f64>=shared_onSwing_467(scene_m_751.v_s,(scene_m_751.v_s.v_R - 1.0),(scene_m_751.v_s.v_span * scene_Rg_715.range(0.35,0.75)));let scene_x_769:f64=$bind3206[0];let scene_y_771:f64=$bind3206[1];
scene_drips_724.add($object3207(support_B_312.v_DRIP,scene_x_769,scene_y_771,scene_Rg_715.range(-(8.0),8.0),scene_Rg_715.range(10.0,40.0),0.55,1.2,scene_C_711[i32(3.0)]));}}}}}}
scene_drips_724.update(scene_dt_749);
scene_ps_722.update(scene_dt_749);
scene_lights_726.update(scene_dt_749);}
function scene_fn774(scene_p_775:Writer=changetype<Writer>(0)):void{{const $items3208=scene_marks_728;for(let $i3209:i32=0;$i3209<$items3208.length;$i3209++){scene_m_777=$items3208[$i3209];{let scene_u_779:f64=(scene_t_737 - scene_m_777.v_t0);
if((scene_u_779 < f64(0.0)))continue;
scene_S_781=scene_m_777.v_s.v_span;scene_head_783=(scene_S_781 * ease_outExpo(clamp((scene_u_779 / scene_RAKE_698))));scene_c_785=smooth(scene_CLOSE0_702,(scene_CLOSE0_702 + scene_CLOSE_704),scene_u_779);let scene_lo_787:f64=(((scene_S_781 / 2.0)) * scene_c_785);let scene_hi_789:f64=Math.min(scene_head_783,(scene_S_781 - (((scene_S_781 / 2.0)) * scene_c_785)));
scene_heat_791=scene_heatAt_739(scene_m_777);
if(((scene_hi_789 - scene_lo_787) > f64(0.02))){shared_smear_473(scene_p_775,scene_m_777.v_s,scene_lo_787,scene_hi_789,scene_m_777.v_W,scene_fn797,0.0,2.0);
shared_glowAlongN_477(scene_p_775,scene_m_777.v_s,(scene_m_777.v_s.v_R - (scene_m_777.v_W / 2.0)),scene_lo_787,scene_hi_789,11.0,scene_C_711[i32(4.0)],((0.42 * scene_heat_791) * scene_heat_791),0.0,0.2);}
let scene_k_810:f64=(0.8 * ((1.0 - clamp(((((scene_u_779 - scene_CLOSE0_702) - (scene_CLOSE_704 * 0.5))) / 0.4)))));
if(($logical3210=(scene_c_785 > f64(0.05)),$logical3210?(scene_k_810 > f64(0.0)):false)){shared_traceN_475(scene_p_775,scene_m_777.v_s,(scene_m_777.v_s.v_R - (scene_m_777.v_W / 2.0)),(0.04 * scene_S_781),scene_lo_787,scene_C_711[i32(2.0)],scene_k_810,0.0,0.6);
shared_traceN_475(scene_p_775,scene_m_777.v_s,(scene_m_777.v_s.v_R - (scene_m_777.v_W / 2.0)),(scene_S_781 - scene_lo_787),(0.96 * scene_S_781),scene_C_711[i32(2.0)],scene_k_810,0.0,0.6);}
let scene_g_812:f64=(scene_u_779 - (scene_RAKE_698 * 0.4));
if(($logical3211=(scene_g_812 > f64(0.0)),$logical3211?(scene_g_812 < f64(0.16)):false))sparkle(scene_p_775,scene_m_777.v_end.v_x,scene_m_777.v_end.v_y,((5.0 * ease_outBack(Math.min(1.0,(scene_g_812 / 0.04)))) * ((1.0 - (scene_g_812 / 0.16)))),scene_C_711[i32(6.0)],scene_C_711[i32(4.0)],0.4);}}}
scene_drips_724.draw(scene_p_775);
scene_ps_722.draw();
scene_lights_726.draw();}
function scene_fn797(scene_uu_798:f64=NaN,scene_r_799:f64=NaN,scene_out_800:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let scene_v_802:f64=(scene_uu_798 / scene_S_781);let scene_w_804:f64=((scene_m_777.v_W * pow(sin((Math.PI * scene_v_802)),1.15)) * ((1.0 - (0.55 * scene_c_785))));let scene_off_806:f64=(Math.abs((scene_r_799 - ((scene_m_777.v_s.v_R - (scene_m_777.v_W / 2.0))))) / (((scene_w_804 / 2.0) + 0.01)));
if(($logical3212=(scene_w_804 < f64(0.5)),$logical3212?true:(scene_off_806 > f64(1.0))))return NaN;
let scene_ci_808:f64=round((((((1.0 - scene_heat_791)) * 5.2) + (scene_off_806 * 1.6)) + ((((scene_head_783 < f64(scene_S_781))?(((scene_S_781 - scene_uu_798)) / scene_S_781):0.0)) * 0.5)));
(scene_out_800.c = scene_C_711[i32(((scene_n_713 - 1.0) - clamp(scene_ci_808,0.0,(scene_n_713 - 2.0))))]);
return NaN;}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record832=$object3213(1.0,2.0,4.0);
let support_B_312:Record844=$object3214(0.0,1.0,2.0);
let shared_swing_479:((a0:Record544)=>Record544)=shared_fn483;
let scene_RAKE_698:f64=0.05;
let scene_STAGGER_700:f64=0.04;
let scene_CLOSE0_702:f64=0.16;let scene_CLOSE_704:f64=0.3;
function $array3179(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3181(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3182(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record544):Record544{const r=new Record544();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_span))r.v_span=a8.v_span;return r;}
function $object3183():Record544{const r=new Record544();return r;}
function $object3184(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record544):Record544{const r=new Record544();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_span=a7;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_span))r.v_span=a8.v_span;return r;}
function $object3188(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1858{const r=new Record1858();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3196(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2421{const r=new Record2421();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object3197(a0:((a0:f64)=>f64)):Record2434{const r=new Record2434();r.v_ground=a0;return r;}
function $array3198(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record740)):Array<Record740>{const out=new Array<Record740>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object3199(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2526{const r=new Record2526();r.v_update=a0;r.v_draw=a1;return r;}
function $object3200():Record544{const r=new Record544();return r;}
function $object3201(a0:Record544,a1:f64,a2:f64,a3:bool,a4:Record1858):Record740{const r=new Record740();r.v_s=a0;r.v_t0=a1;r.v_W=a2;r.v_open=a3;r.v_end=a4;return r;}
function $object3207(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record889{const r=new Record889();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_life=a6;r.v_c=a7;return r;}
function $object3213(a0:f64,a1:f64,a2:f64):Record832{const r=new Record832();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3214(a0:f64,a1:f64,a2:f64):Record844{const r=new Record844();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3216(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record889,a12:f64,a13:f64):Record889{const r=new Record889();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3224(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3226():Record2434{const r=new Record2434();return r;}
let savedFx:Record2526=changetype<Record2526>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record813();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_sparks=[PARAM[24],PARAM[25],PARAM[26],PARAM[27]];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_696(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
