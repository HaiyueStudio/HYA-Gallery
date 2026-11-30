// Native port of melee/spear-sweep; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record487{v_a0:f64=NaN;v_dir:f64=NaN;v_sy:f64=NaN;v_k:f64=NaN;v_R:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_t0:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_sweep:f64=NaN;v_hold:f64=NaN;v_trail:f64=NaN;v_hot:f64=NaN;v_span:f64=NaN;v_W:f64=NaN;v_lens:f64=NaN;}
class Record1812{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record2727{v_light:f64=NaN;v_body:f64=NaN;v_shade:f64=NaN;v_dust:f64=NaN;v_dark:f64=NaN;}
class Record819{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record2785{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2859{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record897>=changetype<Array<Record897>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record862=$object3444()){(this.v_list = []);
(this.v_ground = ($nullish3445=support_opts_320.v_ground,($nullish3445==null?(support_fn323):$nullish3445)));}
add(support_b_330:Record897=changetype<Record897>(0)):void{let support_life_332:f64=($nullish3433=support_b_330.v_life,(isNaN($nullish3433)?1.0:$nullish3433));
this.v_list.push($object3434(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record897=this.v_list[i32(support_i_344)];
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
if(($logical3437=($logical3436=(support_b_346.v_g <= f64(0.0)),$logical3436?true:(support_b_346.v_y < f64(support_floor_348))),$logical3437?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3438=(support_b_346.v_bounce > f64(0.0)),$logical3438?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3439=this.v_list;for(let $i3440:i32=0;$i3440<$items3439.length;$i3440++){let support_b_358:Record897=$items3439[$i3440];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3442((($nullish3443=support_b_358.v_ramp,($nullish3443==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3443))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record840{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record852{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record897{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record862{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3403:bool=false;
let $logical3408:f64=NaN;
let $logical3411:bool=false;
let $logical3412:f64=NaN;
let $logical3413:f64=NaN;
let $logical3415:f64=NaN;
let $nullish3417:f64=NaN;
let $logical3418:bool=false;
let $logical3419:bool=false;
let $logical3420:bool=false;
let $logical3421:bool=false;
let $logical3422:bool=false;
let $logical3428:bool=false;
let $logical3429:bool=false;
let $nullish3433:f64=NaN;
let $logical3436:bool=false;
let $logical3437:bool=false;
let $logical3438:bool=false;
let $nullish3441:Array<f64>=changetype<Array<f64>>(0);
let $nullish3443:Array<f64>=changetype<Array<f64>>(0);
let $nullish3445:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_done_778:bool=false;
let scene_lastU_776:f64=NaN;
let scene_t_774:f64=NaN;
let scene_end_772:Record1812=changetype<Record1812>(0);
let scene_A_770:Record487=changetype<Record487>(0);
let scene_lights_768:Lights=changetype<Lights>(0);
let scene_ps_763:Particles=changetype<Particles>(0);
let scene_st_761:Record2727=changetype<Record2727>(0);
let scene_Rg_759:Rng=changetype<Rng>(0);
let scene_C_757:Array<f64>=changetype<Array<f64>>(0);
let shared_th_731:f64=NaN;
let shared_W_707:f64=NaN;
let shared_T_705:f64=NaN;
let shared_U_703:f64=NaN;
let shared_age_701:f64=NaN;
let shared_hot_695:f64=NaN;
let shared_n_691:f64=NaN;
let shared_R_689:Array<f64>=changetype<Array<f64>>(0);
let shared_s_683:Record487=changetype<Record487>(0);
let shared_rIn_587:f64=NaN;
let shared_pad_573:f64=NaN;
let shared_half_572:f64=NaN;
let shared_fn_571:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_569:f64=NaN;
let shared_u0_568:f64=NaN;
let shared_s_567:Record487=changetype<Record487>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3402(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3403=(support_r_434 <= f64(0.0)),$logical3403?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3404(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn485(shared_o_486:Record487=changetype<Record487>(0)):Record487{return ($object3405(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_486));
return changetype<Record487>(0);}
function shared_onSwing_465(shared_s_493:Record487=changetype<Record487>(0),shared_r_494:f64=NaN,shared_u_495:f64=NaN):Array<f64>{let shared_a_497:f64=(shared_s_493.v_a0 + (shared_s_493.v_dir * shared_u_495));let shared_lx_499:f64=(cos(shared_a_497) * shared_r_494);let shared_ly_501:f64=(((sin(shared_a_497) * shared_r_494) * shared_s_493.v_sy) - (shared_s_493.v_k * ((shared_s_493.v_R - shared_r_494))));let shared_c_503:f64=cos(shared_s_493.v_rot);let shared_n_505:f64=sin(shared_s_493.v_rot);
return [((shared_s_493.v_cx + (shared_lx_499 * shared_c_503)) - (shared_ly_501 * shared_n_505)),((shared_s_493.v_cy + (shared_lx_499 * shared_n_505)) + (shared_ly_501 * shared_c_503))];
return changetype<Array<f64>>(0);}
function shared_travel_467(shared_s_511:Record487=changetype<Record487>(0),shared_u_512:f64=NaN):Record1812{const $bind3406:Array<f64>=shared_onSwing_465(shared_s_511,shared_s_511.v_R,shared_u_512);let shared_x0_515:f64=$bind3406[0];let shared_y0_517:f64=$bind3406[1];const $bind3407:Array<f64>=shared_onSwing_465(shared_s_511,shared_s_511.v_R,(shared_u_512 + 0.01));let shared_x1_520:f64=$bind3407[0];let shared_y1_522:f64=$bind3407[1];let shared_l_524:f64=($logical3408=hypot((shared_x1_520 - shared_x0_515),(shared_y1_522 - shared_y0_517)),truth($logical3408)?$logical3408:1.0);
return $object3409(shared_x0_515,shared_y0_517,(((shared_x1_520 - shared_x0_515)) / shared_l_524),(((shared_y1_522 - shared_y0_517)) / shared_l_524),(shared_s_511.v_a0 + (shared_s_511.v_dir * shared_u_512)));
return changetype<Record1812>(0);}
function shared_plane_469(shared_s_531:Record487=changetype<Record487>(0),shared_x_532:f64=NaN,shared_y_533:f64=NaN):Array<f64>{let shared_c_535:f64=cos(shared_s_531.v_rot);let shared_n_537:f64=sin(shared_s_531.v_rot);let shared_dx_539:f64=(shared_x_532 - shared_s_531.v_cx);let shared_dy_541:f64=(shared_y_533 - shared_s_531.v_cy);let shared_lx_543:f64=((shared_dx_539 * shared_c_535) + (shared_dy_541 * shared_n_537));let shared_ly_545:f64=((-(shared_dx_539) * shared_n_537) + (shared_dy_541 * shared_c_535));
if(!(truth(shared_s_531.v_k)))return [hypot(shared_lx_543,(shared_ly_545 / shared_s_531.v_sy)),atan2((shared_ly_545 / shared_s_531.v_sy),shared_lx_543)];
let shared_m_547:f64=(shared_ly_545 + (shared_s_531.v_k * shared_s_531.v_R));let shared_A_549:f64=((shared_s_531.v_sy * shared_s_531.v_sy) - (shared_s_531.v_k * shared_s_531.v_k));let shared_B_551:f64=((2.0 * shared_m_547) * shared_s_531.v_k);let shared_Cc_553:f64=((((shared_lx_543 * shared_lx_543) * shared_s_531.v_sy) * shared_s_531.v_sy) + (shared_m_547 * shared_m_547));
let shared_r_555:f64=(((-(shared_B_551) + Math.sqrt(((shared_B_551 * shared_B_551) + ((4.0 * shared_A_549) * shared_Cc_553))))) / ((2.0 * shared_A_549)));
return [shared_r_555,atan2((((shared_m_547 - (shared_s_531.v_k * shared_r_555))) / shared_s_531.v_sy),shared_lx_543)];
return changetype<Array<f64>>(0);}
function shared_smear_471(shared_p_566:Writer=changetype<Writer>(0),$arg1:Record487=changetype<Record487>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_570:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_567=$arg1;shared_u0_568=$arg2;shared_u1_569=$arg3;shared_fn_571=$arg5;shared_half_572=$arg6;shared_pad_573=$arg7;if(((shared_u1_569 - shared_u0_568) < f64(0.005)))return;
let shared_c_575:f64=cos(shared_s_567.v_rot);let shared_n_577:f64=sin(shared_s_567.v_rot);let shared_A_579:f64=((shared_s_567.v_R + shared_pad_573) + 1.0);let shared_Bn_581:f64=((shared_A_579 * shared_s_567.v_sy) + (shared_s_567.v_k * ((shared_wMax_570 + 2.0))));
let shared_hx_583:f64=(hypot((shared_A_579 * shared_c_575),(shared_Bn_581 * shared_n_577)) + 1.0);let shared_hy_585:f64=(hypot((shared_A_579 * shared_n_577),(shared_Bn_581 * shared_c_575)) + 1.0);shared_rIn_587=((shared_s_567.v_R - shared_wMax_570) - 1.0);
let shared_over_589:f64=(((Math.abs(shared_n_577) * shared_A_579) + (shared_s_567.v_k * ((shared_wMax_570 + 2.0)))) + 2.0);let shared_y0_591:f64=((shared_half_572 > f64(0.0))?(shared_s_567.v_cy - shared_over_589):(shared_s_567.v_cy - shared_hy_585));let shared_y1_593:f64=((shared_half_572 < f64(0.0))?(shared_s_567.v_cy + shared_over_589):(shared_s_567.v_cy + shared_hy_585));
shared_p_566.shade((shared_s_567.v_cx - shared_hx_583),shared_y0_591,(shared_s_567.v_cx + shared_hx_583),shared_y1_593,shared_fn599);}
function shared_fn599(shared_x_600:f64=NaN,shared_y_601:f64=NaN,shared_out_602:PaintValue=changetype<PaintValue>(0)):f64{const $bind3410:Array<f64>=shared_plane_469(shared_s_567,shared_x_600,shared_y_601);let shared_r_605:f64=$bind3410[0];let shared_a_607:f64=$bind3410[1];
if(($logical3411=(shared_r_605 > f64((shared_s_567.v_R + shared_pad_573))),$logical3411?true:(shared_r_605 < f64(shared_rIn_587))))return NaN;
if(($logical3412=shared_half_572,truth($logical3412)?((((sin(shared_a_607) < f64(0.0))?-(1.0):1.0)) != shared_half_572):false))return NaN;
let shared_u_609:f64=(((shared_s_567.v_dir * ((shared_a_607 - shared_s_567.v_a0)))) % TAU);
if((shared_u_609 < f64(0.0)))(shared_u_609 += TAU);
while((shared_u_609 < f64(shared_u0_568)))(shared_u_609 += TAU);
if((shared_u_609 > f64(shared_u1_569)))return NaN;
return shared_fn_571(shared_u_609,shared_r_605,shared_out_602,shared_a_607);
return NaN;}
function shared_traceF_473(shared_p_621:Writer=changetype<Writer>(0),shared_s_622:Record487=changetype<Record487>(0),shared_r_623:f64=NaN,shared_u0_624:f64=NaN,shared_u1_625:f64=NaN,shared_c_626:f64=NaN,shared_a_627:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_628:f64=0.0,shared_step_629:f64=0.6):void{let shared_du_631:f64=(shared_step_629 / Math.max(4.0,shared_r_623));
{let shared_u_633:f64=shared_u0_624;for(;(shared_u_633 <= f64(shared_u1_625));(shared_u_633 += shared_du_631)){let shared_g_635:f64=(shared_s_622.v_a0 + (shared_s_622.v_dir * shared_u_633));
if(($logical3413=shared_half_628,truth($logical3413)?((((sin(shared_g_635) < f64(0.0))?-(1.0):1.0)) != shared_half_628):false))continue;
const $bind3414:Array<f64>=shared_onSwing_465(shared_s_622,shared_r_623,shared_u_633);let shared_x_638:f64=$bind3414[0];let shared_y_640:f64=$bind3414[1];let shared_k_642:f64=shared_a_627(shared_u_633);
if((shared_k_642 > f64(0.0)))shared_p_621.dot(shared_x_638,shared_y_640,shared_c_626,shared_k_642);}}}
function shared_glowAlongF_475(shared_p_655:Writer=changetype<Writer>(0),shared_s_656:Record487=changetype<Record487>(0),shared_r_657:f64=NaN,shared_u0_658:f64=NaN,shared_u1_659:f64=NaN,shared_rad_660:f64=NaN,shared_c_661:f64=NaN,shared_k_662:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_663:f64=0.0,shared_step_664:f64=0.35):void{{let shared_u_666:f64=shared_u0_658;for(;(shared_u_666 <= f64(shared_u1_659));(shared_u_666 += shared_step_664)){let shared_g_668:f64=(shared_s_656.v_a0 + (shared_s_656.v_dir * shared_u_666));
if(($logical3415=shared_half_663,truth($logical3415)?((((sin(shared_g_668) < f64(0.0))?-(1.0):1.0)) != shared_half_663):false))continue;
const $bind3416:Array<f64>=shared_onSwing_465(shared_s_656,shared_r_657,shared_u_666);let shared_x_671:f64=$bind3416[0];let shared_y_673:f64=$bind3416[1];let shared_kk_675:f64=shared_k_662(shared_u_666);
if((shared_kk_675 > f64(0.004)))shared_p_655.glow(shared_x_671,shared_y_673,shared_rad_660,shared_c_661,shared_kk_675);}}}
function shared_slash_477(shared_p_682:Writer=changetype<Writer>(0),$arg1:Record487=changetype<Record487>(0),shared_t_684:f64=NaN,shared_half_685:f64=0.0):void{shared_s_683=$arg1;let shared_u_687:f64=(shared_t_684 - shared_s_683.v_t0);
if((shared_u_687 < f64(0.0)))return;
shared_R_689=shared_s_683.v_ramp;shared_n_691=shared_R_689.length;let shared_life_693:f64=((shared_s_683.v_sweep + shared_s_683.v_hold) + shared_s_683.v_trail);shared_hot_695=($nullish3417=shared_s_683.v_hot,(isNaN($nullish3417)?0.0:$nullish3417));
let shared_head_697:f64=ease_outExpo(clamp((shared_u_687 / shared_s_683.v_sweep)));let shared_tail_699:f64=smooth((shared_s_683.v_sweep + shared_s_683.v_hold),shared_life_693,shared_u_687);shared_age_701=clamp((shared_u_687 / shared_life_693));
shared_U_703=(shared_s_683.v_span * shared_head_697);shared_T_705=(shared_s_683.v_span * shared_tail_699);shared_W_707=(shared_s_683.v_W * ((1.0 - (shared_tail_699 * 0.55))));
if(($logical3418=(shared_tail_699 < f64(1.0)),$logical3418?((shared_U_703 - shared_T_705) > f64(0.01)):false)){shared_smear_471(shared_p_682,shared_s_683,shared_T_705,shared_U_703,shared_W_707,shared_fn713,shared_half_685,1.0);
shared_glowAlongF_475(shared_p_682,shared_s_683,(shared_s_683.v_R - (shared_W_707 * 0.4)),shared_T_705,shared_U_703,(5.0 + shared_W_707),shared_R_689[i32((shared_n_691 - 3.0))],shared_fn728,shared_half_685,0.3);}
shared_th_731=(0.7 * ((1.0 - clamp(((((shared_u_687 - shared_s_683.v_sweep) - shared_s_683.v_hold)) / ((shared_s_683.v_trail + 0.2)))))));
if(($logical3419=(shared_tail_699 > f64(0.02)),$logical3419?(shared_th_731 > f64(0.0)):false))shared_traceF_473(shared_p_682,shared_s_683,(shared_s_683.v_R - 0.5),0.0,shared_T_705,shared_R_689[i32(2.0)],shared_fn735,shared_half_685,0.6);}
function shared_fn713(shared_uu_714:f64=NaN,shared_r_715:f64=NaN,shared_out_716:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let shared_v_718:f64=(((shared_uu_714 - shared_T_705)) / ((shared_U_703 - shared_T_705)));let shared_w_720:f64=(shared_W_707 * pow(sin((Math.PI * pow(shared_v_718,(truth(shared_s_683.v_lens)?1.0:2.2)))),(truth(shared_s_683.v_lens)?0.75:0.6)));
if((shared_w_720 < f64(0.35)))return NaN;
let shared_q_722:f64=(((shared_s_683.v_R - shared_r_715)) / shared_w_720);
if(($logical3420=(shared_q_722 < f64(0.0)),$logical3420?true:(shared_q_722 > f64(1.0))))return NaN;
let shared_ci_724:f64=(($logical3422=(($logical3421=(shared_q_722 < f64(0.22)),$logical3421?(shared_age_701 < f64(0.5)):false)),$logical3422?true:(shared_q_722 < f64((shared_hot_695 * 0.7))))?0.0:round(((((((shared_q_722 * ((shared_n_691 - 1.0))) * 0.75) + (shared_age_701 * 2.4)) - (shared_v_718 * 0.8)) + 0.4) - (shared_hot_695 * 3.0))));
(shared_out_716.c = shared_R_689[i32(((shared_n_691 - 1.0) - clamp(shared_ci_724,0.0,(shared_n_691 - 1.0))))]);
(shared_out_716.a = Math.min(1.0,(shared_v_718 / ((truth(shared_s_683.v_lens)?0.1:0.4)))));
return NaN;}
function shared_fn728(shared_uu_729:f64=NaN):f64{return ((((0.22 + (shared_hot_695 * 0.3))) * ((1.0 - shared_age_701))) * ((((shared_uu_729 - shared_T_705)) / ((shared_U_703 - shared_T_705)))));
return NaN;}
function shared_fn735(shared_uu_736:f64=NaN):f64{return (shared_th_731 * ((0.4 + ((0.6 * shared_uu_736) / shared_s_683.v_span))));
return NaN;}
function shared_fn742(shared_s_743:Record487=changetype<Record487>(0)):Record1812{return shared_travel_467($object3423(shared_s_743,(shared_s_743.v_R - (shared_s_743.v_W * 0.3))),shared_s_743.v_span);
return changetype<Record1812>(0);}
function shared_stone_479(shared_c_748:f64=NaN):Record2727{(shared_c_748 = hex(shared_c_748));
return $object3424(mix(scale(shared_c_748,1.35),WHITE,0.08),shared_c_748,scale(shared_c_748,0.64),mix(scale(shared_c_748,1.2),rgb(150.0,140.0,150.0),0.3),scale(shared_c_748,0.42));
return changetype<Record2727>(0);}
function scene_create_750(scene_o_755:Record819=changetype<Record819>(0)):Record2859{scene_C_757=fit(scene_o_755.v_palette,7.0);scene_Rg_759=new Rng(scene_o_755.v_seed);scene_st_761=shared_stone_479(scene_o_755.v_stone);scene_ps_763=new Particles(scene_Rg_759,scene_fn766,scene_o_755.v_sparks,0);scene_lights_768=new Lights();
scene_A_770=shared_swing_481($object3426(2.0,-(12.0),50.0,0.2,0.19,-(0.04),(Math.PI + 0.55),-(1.0),(Math.PI + 0.35),19.0,0.0,0.13,0.05,0.3,scene_C_757));
scene_end_772=shared_slashEnd_738(scene_A_770);
scene_t_774=0.0;scene_lastU_776=0.0;scene_done_778=false;
return $object3427(scene_fn782,scene_fn806,scene_fn810);
return changetype<Record2859>(0);}
function scene_fn766($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn782(scene_dt_783:f64=NaN):void{(scene_t_774 += scene_dt_783);
let scene_U_785:f64=(scene_A_770.v_span * ease_outExpo(clamp((scene_t_774 / scene_A_770.v_sweep))));
{let scene_u_787:f64=scene_lastU_776;for(;(scene_u_787 < f64(scene_U_785));(scene_u_787 += 0.09)){let scene_tr_789:Record1812=shared_travel_467(scene_A_770,scene_u_787);let scene_near_791:bool=(sin(scene_tr_789.v_a) >= f64(0.0));let scene_fy_793:f64=(scene_near_791?-(1.0):-(3.0));let scene_sp_795:f64=scene_Rg_759.range(30.0,90.0);
scene_ps_763.spawn(8.0,scene_tr_789.v_x,(scene_fy_793 - scene_Rg_759.range(0.0,2.0)),(scene_tr_789.v_dx * scene_sp_795),-(scene_Rg_759.range(4.0,16.0)),scene_Rg_759.range(0.7,1.15),scene_st_761.v_dust,scene_Rg_759.range(3.0,5.5),scene_Rg_759.range(0.0,0.05));
if(scene_Rg_759.chance(0.6))scene_ps_763.spawn(11.0,scene_tr_789.v_x,scene_fy_793,((scene_tr_789.v_dx * scene_Rg_759.range(40.0,120.0)) + scene_Rg_759.range(-(20.0),20.0)),-(scene_Rg_759.range(40.0,130.0)),scene_Rg_759.range(0.6,1.0),[scene_st_761.v_light,scene_st_761.v_body,scene_st_761.v_shade][i32(Math.floor(scene_Rg_759.next()*[scene_st_761.v_light,scene_st_761.v_body,scene_st_761.v_shade].length))],(scene_Rg_759.chance(0.3)?2.0:1.0));
if(scene_Rg_759.chance(0.35))scene_ps_763.spawn(1.0,scene_tr_789.v_x,scene_tr_789.v_y,(scene_tr_789.v_dx * scene_Rg_759.range(40.0,100.0)),((scene_tr_789.v_dy * 40.0) - scene_Rg_759.range(5.0,20.0)),scene_Rg_759.range(0.2,0.4),(scene_Rg_759.chance(0.5)?scene_C_757[i32(4.0)]:scene_C_757[i32(5.0)]),0.6,0.0,(scene_near_791?0.0:support_PF_310.v_BACK));}}
(scene_lastU_776 = scene_U_785);
if(($logical3428=!(scene_done_778),$logical3428?(scene_t_774 >= f64(scene_A_770.v_sweep)):false)){(scene_done_778 = true);
scene_lights_768.add(scene_end_772.v_x,(scene_end_772.v_y - 4.0),50.0,scene_C_757[i32(3.0)],0.5,0.35);
{let scene_i_797:f64=0.0;for(;(scene_i_797 < f64(8.0));scene_i_797++){let scene_a_799:f64=(atan2(scene_end_772.v_dy,scene_end_772.v_dx) + scene_Rg_759.range(-(0.5),0.3));let scene_sp_801:f64=scene_Rg_759.range(120.0,260.0);
scene_ps_763.spawn(0.0,scene_end_772.v_x,scene_end_772.v_y,(cos(scene_a_799) * scene_sp_801),((sin(scene_a_799) * scene_sp_801) - 40.0),scene_Rg_759.range(0.12,0.3));}}
{let scene_i_803:f64=0.0;for(;(scene_i_803 < f64(6.0));scene_i_803++)scene_ps_763.spawn(8.0,(scene_end_772.v_x + scene_Rg_759.range(-(6.0),4.0)),-(scene_Rg_759.range(1.0,4.0)),scene_Rg_759.range(30.0,90.0),-(scene_Rg_759.range(4.0,14.0)),scene_Rg_759.range(0.9,1.25),scene_st_761.v_dust,scene_Rg_759.range(4.5,7.0),scene_Rg_759.range(0.0,0.08),support_PF_310.v_BIG);}}
scene_ps_763.update(scene_dt_783);
scene_lights_768.update(scene_dt_783);}
function scene_fn806(scene_p_807:Writer=changetype<Writer>(0)):void{shared_slash_477(scene_p_807,scene_A_770,scene_t_774,-(1.0));
scene_ps_763.draw(1);}
function scene_fn810(scene_p_811:Writer=changetype<Writer>(0)):void{shared_slash_477(scene_p_811,scene_A_770,scene_t_774,1.0);
let scene_g_813:f64=(scene_t_774 - (scene_A_770.v_sweep * 0.6));
if(($logical3429=(scene_g_813 > f64(0.0)),$logical3429?(scene_g_813 < f64(0.24)):false))sparkle(scene_p_811,scene_end_772.v_x,scene_end_772.v_y,((9.0 * ease_outBack(Math.min(1.0,(scene_g_813 / 0.05)))) * ((1.0 - (scene_g_813 / 0.24)))),scene_C_757[i32(5.0)],scene_C_757[i32(3.0)],0.55);
if((scene_t_774 < f64((scene_A_770.v_sweep + 0.12)))){const $bind3430:Array<f64>=shared_onSwing_465(scene_A_770,(scene_A_770.v_R - 5.0),(scene_A_770.v_span * ease_outExpo(clamp((scene_t_774 / scene_A_770.v_sweep)))));let scene_x_816:f64=$bind3430[0];let scene_y_818:f64=$bind3430[1];
scene_p_811.glow(scene_x_816,scene_y_818,36.0,scene_C_757[i32(3.0)],(0.45 * ((1.0 - (scene_t_774 / ((scene_A_770.v_sweep + 0.12)))))));}
scene_ps_763.draw(0);
scene_lights_768.draw();}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record840=$object3431(1.0,2.0,4.0);
let support_B_312:Record852=$object3432(0.0,1.0,2.0);
let shared_swing_481:((a0:Record487)=>Record487)=shared_fn485;
let shared_slashEnd_738:((a0:Record487)=>Record1812)=shared_fn742;
function $array3402(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3404(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3405(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record487):Record487{const r=new Record487();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_t0))r.v_t0=a8.v_t0;if(a8.v_ramp!=null)r.v_ramp=a8.v_ramp;if(!isNaN(a8.v_sweep))r.v_sweep=a8.v_sweep;if(!isNaN(a8.v_hold))r.v_hold=a8.v_hold;if(!isNaN(a8.v_trail))r.v_trail=a8.v_trail;if(!isNaN(a8.v_hot))r.v_hot=a8.v_hot;if(!isNaN(a8.v_span))r.v_span=a8.v_span;if(!isNaN(a8.v_W))r.v_W=a8.v_W;if(a8.v_lens!=null)r.v_lens=a8.v_lens;return r;}
function $object3409(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1812{const r=new Record1812();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3423(a0:Record487,a1:f64):Record487{const r=new Record487();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_hot))r.v_hot=a0.v_hot;if(!isNaN(a0.v_span))r.v_span=a0.v_span;if(!isNaN(a0.v_W))r.v_W=a0.v_W;if(a0.v_lens!=null)r.v_lens=a0.v_lens;r.v_R=a1;return r;}
function $object3424(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record2727{const r=new Record2727();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_dark=a4;return r;}
function $object3425(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2785{const r=new Record2785();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object3426(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:Array<f64>):Record487{const r=new Record487();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_k=a4;r.v_rot=a5;r.v_a0=a6;r.v_dir=a7;r.v_span=a8;r.v_W=a9;r.v_t0=a10;r.v_sweep=a11;r.v_hold=a12;r.v_trail=a13;r.v_ramp=a14;return r;}
function $object3427(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record2859{const r=new Record2859();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object3431(a0:f64,a1:f64,a2:f64):Record840{const r=new Record840();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3432(a0:f64,a1:f64,a2:f64):Record852{const r=new Record852();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3434(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record897,a12:f64,a13:f64):Record897{const r=new Record897();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3442(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3444():Record862{const r=new Record862();return r;}
let savedFx:Record2859=changetype<Record2859>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record819();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_stone=PARAM[27];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_750(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
