// Native port of transitions/crt-off; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record1868{v_h:f64=NaN;v_w:f64=NaN;}
class Record652{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);}
class support_Class314{v_list:Array<Record727>=changetype<Array<Record727>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record692=$object2884()){(this.v_list = []);
(this.v_ground = ($nullish2885=support_opts_320.v_ground,($nullish2885==null?(support_fn323):$nullish2885)));}
add(support_b_330:Record727=changetype<Record727>(0)):void{let support_life_332:f64=($nullish2873=support_b_330.v_life,(isNaN($nullish2873)?1.0:$nullish2873));
this.v_list.push($object2874(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record727=this.v_list[i32(support_i_344)];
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
if(($logical2877=($logical2876=(support_b_346.v_g <= f64(0.0)),$logical2876?true:(support_b_346.v_y < f64(support_floor_348))),$logical2877?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical2878=(support_b_346.v_bounce > f64(0.0)),$logical2878?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items2879=this.v_list;for(let $i2880:i32=0;$i2880<$items2879.length;$i2880++){let support_b_358:Record727=$items2879[$i2880];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array2882((($nullish2883=support_b_358.v_ramp,($nullish2883==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish2883))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record670{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record682{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record727{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record692{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical2848:bool=false;
let $logical2850:bool=false;
let $logical2851:bool=false;
let $logical2852:bool=false;
let $logical2853:bool=false;
let $logical2861:bool=false;
let $logical2864:bool=false;
let $logical2865:bool=false;
let $logical2866:bool=false;
let $logical2867:bool=false;
let $logical2868:bool=false;
let $logical2869:bool=false;
let $logical2870:bool=false;
let $nullish2873:f64=NaN;
let $logical2876:bool=false;
let $logical2877:bool=false;
let $logical2878:bool=false;
let $nullish2881:Array<f64>=changetype<Array<f64>>(0);
let $nullish2883:Array<f64>=changetype<Array<f64>>(0);
let $nullish2885:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array2847(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical2848=(support_r_434 <= f64(0.0)),$logical2848?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array2849(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical2850=(shared_p_477.sn == 0.0),$logical2850?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_glint_467(shared_p_526:Writer=changetype<Writer>(0),shared_x_527:f64=NaN,shared_y_528:f64=NaN,shared_L_529:f64=NaN,shared_ang_530:f64=NaN,shared_c1_531:f64=NaN,shared_c2_532:f64=NaN,shared_a_533:f64=1.0):void{if(($logical2851=(shared_L_529 < f64(0.8)),$logical2851?true:(shared_a_533 <= f64(0.0))))return;
{let shared_i_535:f64=0.0;for(;(shared_i_535 < f64(8.0));shared_i_535++){let shared_diag_537:bool=((shared_i_535 % 2.0) == 1.0);let shared_an_539:f64=(shared_ang_530 + (((shared_i_535 * TAU)) / 8.0));let shared_len_541:f64=(shared_diag_537?(shared_L_529 * 0.42):shared_L_529);let shared_ca_543:f64=cos(shared_an_539);let shared_sa_545:f64=sin(shared_an_539);
{let shared_d_547:f64=0.0;for(;(shared_d_547 <= f64(shared_len_541));(shared_d_547 += 0.5)){let shared_u_549:f64=(shared_d_547 / shared_len_541);let shared_c_551:f64=(shared_diag_537?(((shared_u_549 < f64(0.5))?shared_c1_531:shared_c2_532)):((shared_u_549 < f64(0.3))?WHITE:((shared_u_549 < f64(0.65))?shared_c1_531:shared_c2_532)));
shared_p_526.dot((shared_x_527 + (shared_ca_543 * shared_d_547)),(shared_y_528 + (shared_sa_545 * shared_d_547)),shared_c_551,(shared_a_533 * (((shared_u_549 < f64(0.7))?1.0:(1.0 - (((shared_u_549 - 0.7)) / 0.35))))));
if(($logical2853=($logical2852=!(shared_diag_537),$logical2852?(shared_u_549 < f64(0.22)):false),$logical2853?(shared_L_529 > f64(4.0)):false))(shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) - shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) + shared_ca_543),shared_c1_531,shared_a_533) , shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) + shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) - shared_ca_543),shared_c1_531,shared_a_533));}}}}
shared_p_526.dot(shared_x_527,shared_y_528,WHITE,shared_a_533);
shared_p_526.glow(shared_x_527,shared_y_528,(4.0 + (shared_L_529 * 1.4)),shared_c1_531,(0.5 * shared_a_533));
shared_p_526.glow(shared_x_527,shared_y_528,(2.0 + (shared_L_529 * 0.5)),WHITE,(0.4 * shared_a_533));}
function scene_shape_553(scene_t_578:f64=NaN):Record1868{if((scene_t_578 < f64(scene_SQ0_561)))return $object2854(shared_H_471,scene_XC_559);
if((scene_t_578 < f64(scene_SQ1_563)))return $object2855(Math.max(1.0,(shared_H_471 * ((1.0 - ease_inCubic((((scene_t_578 - scene_SQ0_561)) / ((scene_SQ1_563 - scene_SQ0_561)))))))),scene_XC_559);
if((scene_t_578 < f64(scene_LN1_565)))return $object2856(1.0,(scene_XC_559 * ((1.0 - ease_inQuad((((scene_t_578 - scene_SQ1_563)) / ((scene_LN1_565 - scene_SQ1_563))))))));
if((scene_t_578 < f64(scene_ON0_569)))return $object2857(0.0,0.0);
if((scene_t_578 < f64(scene_ON1_571)))return $object2858(1.0,(scene_XC_559 * ease_outExpo((((scene_t_578 - scene_ON0_569)) / ((scene_ON1_571 - scene_ON0_569))))));
return $object2859(Math.max(1.0,(shared_H_471 * ease_outCubic(clamp((((scene_t_578 - scene_ON1_571)) / ((scene_OPEN1_573 - scene_ON1_571))))))),scene_XC_559);
return changetype<Record1868>(0);}
function scene_draw_555(scene_p0_584:Writer=changetype<Writer>(0),scene_t_585:f64=NaN,scene_o_586:Record652=changetype<Record652>(0)):void{let scene_C_588:Array<f64>=fit(scene_o_586.v_palette,8.0);let scene_ink_590:f64=hex(scene_o_586.v_color);let scene_p_592:Writer=clipTo(scene_p0_584);const $bind2860:Record1868=scene_shape_553(scene_t_585);let scene_h_595:f64=$bind2860.v_h;let scene_w_597:f64=$bind2860.v_w;let scene_fl_599:f64=(0.85 + (0.15 * rand(Math.floor((scene_t_585 * 30.0)),7.0,scene_o_586.v_seed)));
if(($logical2861=(scene_t_585 >= f64((scene_OPEN1_573 + 0.02))),$logical2861?(scene_t_585 < f64((scene_OPEN1_573 + 0.6))):false)){let scene_u_601:f64=(((scene_t_585 - scene_OPEN1_573)) / 0.6);let scene_band_603:f64=(-(20.0) + (scene_u_601 * ((shared_H_471 + 40.0))));
{let scene_y_605:f64=0.0;for(;(scene_y_605 < f64(shared_H_471));scene_y_605++){let scene_k_607:f64=(((0.22 * pow(((1.0 - scene_u_601)),2.0)) + ((0.3 * pow(Math.max(0.0,(1.0 - (Math.abs((scene_y_605 - scene_band_603)) / 10.0))),2.0)) * ((1.0 - scene_u_601)))) + ((truth(f64(i32(scene_y_605)&i32(1.0)))?(0.05 * ((1.0 - scene_u_601))):0.0)));
if((scene_k_607 > f64(0.01))){let scene_x_609:f64=0.0;for(;(scene_x_609 < f64(shared_W_469));(scene_x_609 += 1.0))scene_p0_584.light(scene_x_609,scene_y_605,scene_C_588[i32(5.0)],scene_k_607);}}}
return;}
if((scene_h_595 >= f64(shared_H_471)))return;
let scene_top_611:f64=round((scene_YC_557 - (scene_h_595 / 2.0)));let scene_bot_613:f64=round((scene_YC_557 + (scene_h_595 / 2.0)));
if((scene_top_611 > f64(0.0)))shared_rect_465(scene_p0_584,0.0,0.0,shared_W_469,scene_top_611,scene_ink_590);
if((scene_bot_613 < f64(shared_H_471)))shared_rect_465(scene_p0_584,0.0,scene_bot_613,shared_W_469,(shared_H_471 - scene_bot_613),scene_ink_590);
if((scene_h_595 > f64(2.0))){let scene_sq_615:f64=(1.0 - (scene_h_595 / shared_H_471));
{let scene_y_617:f64=scene_top_611;for(;(scene_y_617 < f64(scene_bot_613));scene_y_617++){let scene_e_619:f64=Math.min((scene_y_617 - scene_top_611),((scene_bot_613 - 1.0) - scene_y_617));let scene_k_621:f64=((((0.55 * scene_sq_615) * scene_sq_615) + ((truth(f64(i32(scene_y_617)&i32(1.0)))?(0.08 * scene_sq_615):0.0))) + (0.35 * pow(Math.max(0.0,(1.0 - (scene_e_619 / 6.0))),2.0)));
{let scene_x_623:f64=0.0;for(;(scene_x_623 < f64(shared_W_469));scene_x_623++)scene_p0_584.light(scene_x_623,scene_y_617,scene_C_588[i32(5.0)],(scene_k_621 * scene_fl_599));}}}
{const $items2862=[(scene_top_611 - 1.0),scene_bot_613];for(let $i2863:i32=0;$i2863<$items2862.length;$i2863++){let scene_y_625:f64=$items2862[$i2863];if(($logical2864=(scene_y_625 >= f64(0.0)),$logical2864?(scene_y_625 < f64(shared_H_471)):false))shared_rect_465(scene_p0_584,0.0,scene_y_625,shared_W_469,1.0,((scene_sq_615 > f64(0.6))?scene_C_588[i32(6.0)]:scene_C_588[i32(5.0)]));}}
return;}
let scene_dotPhase_627:bool=($logical2865=(scene_t_585 >= f64(scene_LN1_565)),$logical2865?(scene_t_585 < f64(scene_ON0_569)):false);let scene_x0_629:f64=Math.floor((scene_XC_559 - scene_w_597));let scene_x1_631:f64=Math.ceil((scene_XC_559 + scene_w_597));let scene_fresh_633:bool=($logical2867=(scene_t_585 < f64((scene_SQ1_563 + 0.08))),$logical2867?true:(($logical2866=(scene_t_585 > f64(scene_ON0_569)),$logical2866?(scene_t_585 < f64((scene_ON1_571 + 0.04))):false)));
if(($logical2868=(scene_h_595 > f64(0.0)),$logical2868?(scene_w_597 >= f64(1.0)):false)){let scene_fr_635:f64=Math.floor((scene_t_585 * 30.0));
{let scene_x_637:f64=Math.max(0.0,scene_x0_629);for(;(scene_x_637 < f64(Math.min(shared_W_469,scene_x1_631)));scene_x_637++){let scene_u_639:f64=(Math.abs(((scene_x_637 + 0.5) - scene_XC_559)) / scene_w_597);let scene_y_641:f64=(scene_YC_557 + round((noise(((scene_x_637 / 23.0) + (scene_t_585 * 9.0)),scene_o_586.v_seed) * ((0.7 + (0.5 * scene_u_639))))));
scene_p0_584.px(scene_x_637,scene_y_641,((scene_u_639 < f64(0.85))?WHITE:scene_C_588[i32(6.0)]));
if((scene_u_639 < f64(0.92)))(scene_p0_584.px(scene_x_637,(scene_y_641 - 1.0),scene_C_588[i32(6.0)]) , scene_p0_584.px(scene_x_637,(scene_y_641 + 1.0),((scene_u_639 < f64(0.6))?scene_C_588[i32(6.0)]:scene_C_588[i32(5.0)])));
if(($logical2869=scene_fresh_633,$logical2869?(scene_u_639 < f64(0.8)):false))(scene_p0_584.dot(scene_x_637,(scene_y_641 - 2.0),scene_C_588[i32(4.0)],0.5) , scene_p0_584.dot(scene_x_637,(scene_y_641 + 2.0),scene_C_588[i32(4.0)],0.5));
if((rand(scene_x_637,scene_fr_635,(scene_o_586.v_seed + 3.0)) < f64(0.06)))scene_p_592.px(scene_x_637,(scene_y_641 + ((((rand(scene_x_637,scene_fr_635,(scene_o_586.v_seed + 4.0)) < f64(0.5))?-(1.0):1.0)) * ((2.0 + Math.floor((rand(scene_x_637,scene_fr_635,(scene_o_586.v_seed + 5.0)) * 4.0)))))),((rand(scene_x_637,scene_fr_635,6.0) < f64(0.5))?WHITE:scene_C_588[i32(5.0)]));
scene_p0_584.light(scene_x_637,scene_y_641,scene_C_588[i32(6.0)],((0.5 * scene_fl_599) * ((1.0 - (scene_u_639 * 0.6)))));}}
{let scene_x_643:f64=scene_x0_629;for(;(scene_x_643 <= f64(scene_x1_631));(scene_x_643 += 9.0))scene_p_592.glow(scene_x_643,scene_YC_557,10.0,scene_C_588[i32(5.0)],(0.35 * scene_fl_599));}
scene_p_592.glow(scene_XC_559,scene_YC_557,Math.min(70.0,(16.0 + (scene_w_597 * 0.4))),scene_C_588[i32(5.0)],(0.4 * scene_fl_599));}
if(scene_dotPhase_627){let scene_u_645:f64=(((scene_t_585 - scene_LN1_565)) / ((scene_DOT1_567 - scene_LN1_565)));
if((scene_u_645 < f64(0.35)))shared_glint_467(scene_p_592,scene_XC_559,scene_YC_557,((10.0 * ((1.0 - (scene_u_645 / 0.35)))) + 3.0),(0.2 + (scene_u_645 * 2.0)),scene_C_588[i32(6.0)],scene_C_588[i32(5.0)],1.0);
if((scene_u_645 < f64(1.0))){scene_p_592.px(scene_XC_559,scene_YC_557,((scene_u_645 < f64(0.5))?WHITE:((scene_u_645 < f64(0.75))?scene_C_588[i32(6.0)]:scene_C_588[i32(4.0)])));
scene_p_592.px((scene_XC_559 - 1.0),scene_YC_557,((scene_u_645 < f64(0.4))?scene_C_588[i32(6.0)]:scene_C_588[i32(4.0)]));
let scene_sm_647:f64=round((9.0 * ((1.0 - scene_u_645))));
{let scene_k_649:f64=2.0;for(;(scene_k_649 <= f64(scene_sm_647));scene_k_649++)(scene_p_592.dot((scene_XC_559 - scene_k_649),scene_YC_557,scene_C_588[i32(4.0)],(1.0 - (scene_k_649 / ((scene_sm_647 + 1.0))))) , scene_p_592.dot(((scene_XC_559 + scene_k_649) - 1.0),scene_YC_557,scene_C_588[i32(4.0)],(1.0 - (scene_k_649 / ((scene_sm_647 + 1.0))))));}
scene_p_592.glow(scene_XC_559,scene_YC_557,(22.0 * ((1.0 - (scene_u_645 * 0.5)))),scene_C_588[i32(5.0)],(0.55 * pow(((1.0 - scene_u_645)),1.5)));}}
let scene_s_651:f64=(scene_t_585 - scene_ON0_569);
if(($logical2870=(scene_s_651 >= f64(0.0)),$logical2870?(scene_s_651 < f64(0.14)):false))(shared_glint_467(scene_p_592,scene_XC_559,scene_YC_557,((12.0 * ((1.0 - (scene_s_651 / 0.14)))) + 2.0),(0.4 + (scene_s_651 * 6.0)),scene_C_588[i32(6.0)],scene_C_588[i32(5.0)],1.0) , scene_p_592.glow(scene_XC_559,scene_YC_557,40.0,WHITE,(0.5 * ((1.0 - (scene_s_651 / 0.14))))));}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record670=$object2871(1.0,2.0,4.0);
let support_B_312:Record682=$object2872(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_YC_557:f64=(shared_H_471 / 2.0);let scene_XC_559:f64=(shared_W_469 / 2.0);
let scene_SQ0_561:f64=0.06;let scene_SQ1_563:f64=0.34;let scene_LN1_565:f64=0.56;let scene_DOT1_567:f64=0.86;let scene_ON0_569:f64=1.06;let scene_ON1_571:f64=1.16;let scene_OPEN1_573:f64=1.42;
function $array2847(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array2849(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2854(a0:f64,a1:f64):Record1868{const r=new Record1868();r.v_h=a0;r.v_w=a1;return r;}
function $object2855(a0:f64,a1:f64):Record1868{const r=new Record1868();r.v_h=a0;r.v_w=a1;return r;}
function $object2856(a0:f64,a1:f64):Record1868{const r=new Record1868();r.v_h=a0;r.v_w=a1;return r;}
function $object2857(a0:f64,a1:f64):Record1868{const r=new Record1868();r.v_h=a0;r.v_w=a1;return r;}
function $object2858(a0:f64,a1:f64):Record1868{const r=new Record1868();r.v_h=a0;r.v_w=a1;return r;}
function $object2859(a0:f64,a1:f64):Record1868{const r=new Record1868();r.v_h=a0;r.v_w=a1;return r;}
function $object2871(a0:f64,a1:f64,a2:f64):Record670{const r=new Record670();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object2872(a0:f64,a1:f64,a2:f64):Record682{const r=new Record682();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object2874(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record727,a12:f64,a13:f64):Record727{const r=new Record727();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array2882(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2884():Record692{const r=new Record692();return r;}

export function drawNative(time:f64):void{const o=new Record652();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];scene_draw_555(canvas,Math.min(time,2),o);}
