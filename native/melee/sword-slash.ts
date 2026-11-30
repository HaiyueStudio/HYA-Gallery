// Native port of melee/sword-slash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record474{v_sy:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_R:f64=NaN;v_t0:f64=NaN;v_a1:f64=NaN;v_a0:f64=NaN;v_sweep:f64=NaN;v_hold:f64=NaN;v_trail:f64=NaN;v_W:f64=NaN;}
class Record2123{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;}
class Record668{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_radius:f64=NaN;v_seed:f64=NaN;}
class Record2160{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2272{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record746>=changetype<Array<Record746>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record711=$object2634()){(this.v_list = []);
(this.v_ground = ($nullish2635=support_opts_320.v_ground,($nullish2635==null?(support_fn323):$nullish2635)));}
add(support_b_330:Record746=changetype<Record746>(0)):void{let support_life_332:f64=($nullish2623=support_b_330.v_life,(isNaN($nullish2623)?1.0:$nullish2623));
this.v_list.push($object2624(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record746=this.v_list[i32(support_i_344)];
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
if(($logical2627=($logical2626=(support_b_346.v_g <= f64(0.0)),$logical2626?true:(support_b_346.v_y < f64(support_floor_348))),$logical2627?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical2628=(support_b_346.v_bounce > f64(0.0)),$logical2628?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items2629=this.v_list;for(let $i2630:i32=0;$i2630<$items2629.length;$i2630++){let support_b_358:Record746=$items2629[$i2630];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array2632((($nullish2633=support_b_358.v_ramp,($nullish2633==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish2633))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record689{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record701{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record746{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record711{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical2599:bool=false;
let $logical2601:bool=false;
let $logical2603:bool=false;
let $logical2604:bool=false;
let $logical2605:bool=false;
let $logical2606:bool=false;
let $logical2610:f64=NaN;
let $logical2616:bool=false;
let $logical2618:f64=NaN;
let $logical2619:bool=false;
let $nullish2623:f64=NaN;
let $logical2626:bool=false;
let $logical2627:bool=false;
let $logical2628:bool=false;
let $nullish2631:Array<f64>=changetype<Array<f64>>(0);
let $nullish2633:Array<f64>=changetype<Array<f64>>(0);
let $nullish2635:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_landed_628:bool=false;
let scene_t_626:f64=NaN;
let scene_tip_624:Record2123=changetype<Record2123>(0);
let scene_E_622:Record474=changetype<Record474>(0);
let scene_A_620:Record474=changetype<Record474>(0);
let scene_a1_618:f64=NaN;
let scene_a0_616:f64=NaN;
let scene_ps_609:Particles=changetype<Particles>(0);
let scene_Rg_607:Rng=changetype<Rng>(0);
let scene_C_605:Array<f64>=changetype<Array<f64>>(0);
let scene_sn_516:f64=NaN;
let scene_c_514:f64=NaN;
let scene_span_512:f64=NaN;
let scene_dir_510:f64=NaN;
let scene_n_508:f64=NaN;
let scene_R_506:Array<f64>=changetype<Array<f64>>(0);
let scene_age_504:f64=NaN;
let scene_W_503:f64=NaN;
let scene_ta_501:f64=NaN;
let scene_s_500:Record474=changetype<Record474>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array2598(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical2599=(support_r_434 <= f64(0.0)),$logical2599?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array2600(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function scene_onArc_465(scene_s_480:Record474=changetype<Record474>(0),scene_r_481:f64=NaN,scene_a_482:f64=NaN):Array<f64>{let scene_lx_484:f64=(cos(scene_a_482) * scene_r_481);let scene_ly_486:f64=((sin(scene_a_482) * scene_r_481) * scene_s_480.v_sy);let scene_c_488:f64=cos(scene_s_480.v_rot);let scene_n_490:f64=sin(scene_s_480.v_rot);
return [((scene_s_480.v_cx + (scene_lx_484 * scene_c_488)) - (scene_ly_486 * scene_n_490)),((scene_s_480.v_cy + (scene_lx_484 * scene_n_490)) + (scene_ly_486 * scene_c_488))];
return changetype<Array<f64>>(0);}
function scene_crescent_467(scene_p_499:Writer=changetype<Writer>(0),$arg1:Record474=changetype<Record474>(0),$arg2:f64=NaN,scene_L_502:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_s_500=$arg1;scene_ta_501=$arg2;scene_W_503=$arg4;scene_age_504=$arg5;if(($logical2601=(Math.abs(scene_L_502) < f64(0.02)),$logical2601?true:(scene_W_503 < f64(0.3))))return;
scene_R_506=scene_s_500.v_ramp;scene_n_508=scene_R_506.length;scene_dir_510=Math.sign(scene_L_502);scene_span_512=Math.abs(scene_L_502);scene_c_514=cos(scene_s_500.v_rot);scene_sn_516=sin(scene_s_500.v_rot);let scene_B_518:f64=(scene_s_500.v_R + 2.0);
scene_p_499.shade((scene_s_500.v_cx - scene_B_518),(scene_s_500.v_cy - scene_B_518),(scene_s_500.v_cx + scene_B_518),(scene_s_500.v_cy + scene_B_518),scene_fn524);
{let scene_u_549:f64=0.0;for(;(scene_u_549 <= f64(scene_span_512));(scene_u_549 += 0.3)){const $bind2602:Array<f64>=scene_onArc_465(scene_s_500,(scene_s_500.v_R - (scene_W_503 * 0.4)),(scene_ta_501 + (scene_dir_510 * scene_u_549)));let scene_x_552:f64=$bind2602[0];let scene_y_554:f64=$bind2602[1];
scene_p_499.glow(scene_x_552,scene_y_554,(5.0 + scene_W_503),scene_R_506[i32((scene_n_508 - 3.0))],((0.22 * ((1.0 - scene_age_504))) * ((scene_u_549 / scene_span_512))));}}}
function scene_fn524(scene_x_525:f64=NaN,scene_y_526:f64=NaN,scene_out_527:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_529:f64=(scene_x_525 - scene_s_500.v_cx);let scene_dy_531:f64=(scene_y_526 - scene_s_500.v_cy);let scene_lx_533:f64=((scene_dx_529 * scene_c_514) + (scene_dy_531 * scene_sn_516));let scene_ly_535:f64=((((-(scene_dx_529) * scene_sn_516) + (scene_dy_531 * scene_c_514))) / scene_s_500.v_sy);let scene_r_537:f64=hypot(scene_lx_533,scene_ly_535);
if(($logical2603=(scene_r_537 > f64((scene_s_500.v_R + 0.5))),$logical2603?true:(scene_r_537 < f64(((scene_s_500.v_R - scene_W_503) - 1.0)))))return NaN;
let scene_u_539:f64=(((scene_dir_510 * ((atan2(scene_ly_535,scene_lx_533) - scene_ta_501)))) % TAU);
if((scene_u_539 < f64(0.0)))(scene_u_539 += TAU);
if((scene_u_539 > f64(scene_span_512)))return NaN;
let scene_v_541:f64=(scene_u_539 / scene_span_512);let scene_w_543:f64=(scene_W_503 * pow(sin((Math.PI * pow(scene_v_541,2.2))),0.6));
if((scene_w_543 < f64(0.35)))return NaN;
let scene_q_545:f64=(((scene_s_500.v_R - scene_r_537)) / scene_w_543);
if(($logical2604=(scene_q_545 < f64(0.0)),$logical2604?true:(scene_q_545 > f64(1.0))))return NaN;
let scene_ci_547:f64=(($logical2605=(scene_q_545 < f64(0.22)),$logical2605?(scene_age_504 < f64(0.5)):false)?0.0:round((((((scene_q_545 * ((scene_n_508 - 1.0))) * 0.75) + (scene_age_504 * 2.4)) - (scene_v_541 * 0.8)) + 0.4)));
(scene_out_527.c = scene_R_506[i32(((scene_n_508 - 1.0) - clamp(scene_ci_547,0.0,(scene_n_508 - 1.0))))]);
(scene_out_527.a = Math.min(1.0,(scene_v_541 / 0.4)));
return NaN;}
function scene_drawSlash_469(scene_p_560:Writer=changetype<Writer>(0),scene_s_561:Record474=changetype<Record474>(0),scene_t_562:f64=NaN):void{let scene_u_564:f64=(scene_t_562 - scene_s_561.v_t0);
if((scene_u_564 < f64(0.0)))return;
let scene_span_566:f64=(scene_s_561.v_a1 - scene_s_561.v_a0);let scene_head_568:f64=ease_outExpo(clamp((scene_u_564 / scene_s_561.v_sweep)));let scene_tail_570:f64=smooth((scene_s_561.v_sweep + scene_s_561.v_hold),((scene_s_561.v_sweep + scene_s_561.v_hold) + scene_s_561.v_trail),scene_u_564);
let scene_age_572:f64=clamp((scene_u_564 / (((scene_s_561.v_sweep + scene_s_561.v_hold) + scene_s_561.v_trail))));
if((scene_tail_570 < f64(1.0)))scene_crescent_467(scene_p_560,scene_s_561,(scene_s_561.v_a0 + (scene_span_566 * scene_tail_570)),(scene_span_566 * ((scene_head_568 - scene_tail_570))),(scene_s_561.v_W * ((1.0 - (scene_tail_570 * 0.55)))),scene_age_572);
let scene_th_574:f64=(0.7 * ((1.0 - clamp(((((scene_u_564 - scene_s_561.v_sweep) - scene_s_561.v_hold)) / ((scene_s_561.v_trail + 0.2)))))));
if(($logical2606=(scene_tail_570 > f64(0.02)),$logical2606?(scene_th_574 > f64(0.0)):false)){let scene_k_576:f64=0.0;for(;(scene_k_576 <= f64(scene_tail_570));(scene_k_576 += (0.6 / ((Math.abs(scene_span_566) * scene_s_561.v_R))))){const $bind2607:Array<f64>=scene_onArc_465(scene_s_561,(scene_s_561.v_R - 0.5),(scene_s_561.v_a0 + (scene_span_566 * scene_k_576)));let scene_x_579:f64=$bind2607[0];let scene_y_581:f64=$bind2607[1];
scene_p_560.dot(scene_x_579,scene_y_581,scene_s_561.v_ramp[i32(1.0)],(scene_th_574 * ((0.4 + (0.6 * scene_k_576)))));}}}
function scene_tipOf_471(scene_s_586:Record474=changetype<Record474>(0)):Record2123{const $bind2608:Array<f64>=scene_onArc_465(scene_s_586,(scene_s_586.v_R - (scene_s_586.v_W * 0.3)),scene_s_586.v_a1);let scene_x_589:f64=$bind2608[0];let scene_y_591:f64=$bind2608[1];const $bind2609:Array<f64>=scene_onArc_465(scene_s_586,(scene_s_586.v_R - (scene_s_586.v_W * 0.3)),(scene_s_586.v_a1 + (Math.sign((scene_s_586.v_a1 - scene_s_586.v_a0)) * 0.05)));let scene_x2_594:f64=$bind2609[0];let scene_y2_596:f64=$bind2609[1];
let scene_l_598:f64=($logical2610=hypot((scene_x2_594 - scene_x_589),(scene_y2_596 - scene_y_591)),truth($logical2610)?$logical2610:1.0);
return $object2611(scene_x_589,scene_y_591,(((scene_x2_594 - scene_x_589)) / scene_l_598),(((scene_y2_596 - scene_y_591)) / scene_l_598));
return changetype<Record2123>(0);}
function scene_create_473(scene_o_603:Record668=changetype<Record668>(0)):Record2272{scene_C_605=fit(scene_o_603.v_palette,7.0);scene_Rg_607=new Rng(scene_o_603.v_seed);scene_ps_609=new Particles(scene_Rg_607,scene_fn612,scene_o_603.v_sparks,0);
let scene_R0_614:f64=scene_o_603.v_radius;scene_a0_616=-(2.55);scene_a1_618=0.95;
scene_A_620=$object2613(6.0,-(26.0),scene_R0_614,0.6,-(0.38),scene_a0_616,scene_a1_618,12.0,0.0,0.06,0.06,0.24,scene_C_605);
scene_E_622=$object2614(scene_A_620,(scene_R0_614 * ((33.0 / 42.0))),(scene_R0_614 * ((4.5 / 42.0))),(scene_a0_616 + (((scene_a1_618 - scene_a0_616)) * 0.1)),(scene_a1_618 - (((scene_a1_618 - scene_a0_616)) * ((0.15 / 3.5)))),0.017,0.03,0.2,scene_C_605.slice(i32(0.0),i32(6.0)));
scene_tip_624=scene_tipOf_471(scene_A_620);
scene_t_626=0.0;scene_landed_628=false;
return $object2615(scene_fn632,scene_fn659);
return changetype<Record2272>(0);}
function scene_fn612($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn632(scene_dt_633:f64=NaN):void{(scene_t_626 += scene_dt_633);
if(($logical2616=!(scene_landed_628),$logical2616?(scene_t_626 >= f64(scene_A_620.v_sweep)):false)){(scene_landed_628 = true);
{let scene_i_635:f64=0.0;for(;(scene_i_635 < f64(10.0));scene_i_635++){let scene_a_637:f64=(atan2(scene_tip_624.v_dy,scene_tip_624.v_dx) + scene_Rg_607.range(-(0.5),0.5));let scene_sp_639:f64=scene_Rg_607.range(150.0,400.0);
scene_ps_609.spawn(0.0,scene_tip_624.v_x,scene_tip_624.v_y,(cos(scene_a_637) * scene_sp_639),(sin(scene_a_637) * scene_sp_639),scene_Rg_607.range(0.12,0.35));}}
{let scene_i_641:f64=0.0;for(;(scene_i_641 < f64(16.0));scene_i_641++){let scene_a_643:f64=(scene_a0_616 + (((scene_a1_618 - scene_a0_616)) * scene_Rg_607.range(0.3,1.0)));const $bind2617:Array<f64>=scene_onArc_465(scene_A_620,scene_A_620.v_R,scene_a_643);let scene_x_646:f64=$bind2617[0];let scene_y_648:f64=$bind2617[1];
let scene_ox_650:f64=(scene_x_646 - scene_A_620.v_cx);let scene_oy_652:f64=(scene_y_648 - scene_A_620.v_cy);let scene_l_654:f64=($logical2618=hypot(scene_ox_650,scene_oy_652),truth($logical2618)?$logical2618:1.0);let scene_sp_656:f64=scene_Rg_607.range(30.0,100.0);
scene_ps_609.spawn(1.0,scene_x_646,scene_y_648,(((scene_ox_650 / scene_l_654)) * scene_sp_656),((((scene_oy_652 / scene_l_654)) * scene_sp_656) - 10.0),scene_Rg_607.range(0.25,0.55),scene_C_605[i32((4.0 + scene_Rg_607.int(0.0,1.0)))],0.6);}}}
scene_ps_609.update(scene_dt_633);}
function scene_fn659(scene_p_660:Writer=changetype<Writer>(0)):void{scene_drawSlash_469(scene_p_660,scene_E_622,scene_t_626);
scene_drawSlash_469(scene_p_660,scene_A_620,scene_t_626);
let scene_g_662:f64=(scene_t_626 - (scene_A_620.v_sweep * 0.6));
if(($logical2619=(scene_g_662 > f64(0.0)),$logical2619?(scene_g_662 < f64(0.22)):false))sparkle(scene_p_660,scene_tip_624.v_x,scene_tip_624.v_y,((9.0 * ease_outBack(Math.min(1.0,(scene_g_662 / 0.05)))) * ((1.0 - (scene_g_662 / 0.22)))),scene_C_605[i32(5.0)],scene_C_605[i32(3.0)],0.6);
if((scene_t_626 < f64(0.3))){const $bind2620:Array<f64>=scene_onArc_465(scene_A_620,(scene_A_620.v_R - 4.0),(scene_A_620.v_a0 + (((scene_A_620.v_a1 - scene_A_620.v_a0)) * ease_outExpo(clamp((scene_t_626 / scene_A_620.v_sweep))))));let scene_x_665:f64=$bind2620[0];let scene_y_667:f64=$bind2620[1];
scene_p_660.glow(scene_x_665,scene_y_667,40.0,scene_C_605[i32(3.0)],(0.5 * ((1.0 - (scene_t_626 / 0.3)))));}
scene_ps_609.draw();}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record689=$object2621(1.0,2.0,4.0);
let support_B_312:Record701=$object2622(0.0,1.0,2.0);
function $array2598(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array2600(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2611(a0:f64,a1:f64,a2:f64,a3:f64):Record2123{const r=new Record2123();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;return r;}
function $object2612(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2160{const r=new Record2160();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object2613(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record474{const r=new Record474();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_a1=a6;r.v_W=a7;r.v_t0=a8;r.v_sweep=a9;r.v_hold=a10;r.v_trail=a11;r.v_ramp=a12;return r;}
function $object2614(a0:Record474,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Array<f64>):Record474{const r=new Record474();if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(!isNaN(a0.v_a1))r.v_a1=a0.v_a1;if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_W))r.v_W=a0.v_W;r.v_R=a1;r.v_W=a2;r.v_a0=a3;r.v_a1=a4;r.v_t0=a5;r.v_hold=a6;r.v_trail=a7;r.v_ramp=a8;return r;}
function $object2615(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2272{const r=new Record2272();r.v_update=a0;r.v_draw=a1;return r;}
function $object2621(a0:f64,a1:f64,a2:f64):Record689{const r=new Record689();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object2622(a0:f64,a1:f64,a2:f64):Record701{const r=new Record701();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object2624(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record746,a12:f64,a13:f64):Record746{const r=new Record746();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array2632(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2634():Record711{const r=new Record711();return r;}
let savedFx:Record2272=changetype<Record2272>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record668();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_radius=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_473(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
