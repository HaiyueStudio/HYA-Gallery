// Native port of transitions/star-iris; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record1954{v_r:f64=NaN;v_a:f64=NaN;}
class Record2034{v_length:f64=NaN;}
class Record747{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_focus:Array<f64>=changetype<Array<f64>>(0);}
class Record2105{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2146{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record825>=changetype<Array<Record825>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record790=$object3110()){(this.v_list = []);
(this.v_ground = ($nullish3111=support_opts_320.v_ground,($nullish3111==null?(support_fn323):$nullish3111)));}
add(support_b_330:Record825=changetype<Record825>(0)):void{let support_life_332:f64=($nullish3099=support_b_330.v_life,(isNaN($nullish3099)?1.0:$nullish3099));
this.v_list.push($object3100(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record825=this.v_list[i32(support_i_344)];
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
if(($logical3103=($logical3102=(support_b_346.v_g <= f64(0.0)),$logical3102?true:(support_b_346.v_y < f64(support_floor_348))),$logical3103?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3104=(support_b_346.v_bounce > f64(0.0)),$logical3104?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3105=this.v_list;for(let $i3106:i32=0;$i3106<$items3105.length;$i3106++){let support_b_358:Record825=$items3105[$i3106];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3108((($nullish3109=support_b_358.v_ramp,($nullish3109==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3109))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record768{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record780{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record825{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record790{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3059:bool=false;
let $logical3061:bool=false;
let $logical3062:bool=false;
let $logical3063:bool=false;
let $logical3064:bool=false;
let $logical3075:bool=false;
let $logical3076:bool=false;
let $logical3077:bool=false;
let $logical3078:bool=false;
let $logical3079:bool=false;
let $logical3080:bool=false;
let $logical3081:bool=false;
let $logical3088:bool=false;
let $logical3089:bool=false;
let $logical3090:bool=false;
let $logical3092:bool=false;
let $logical3093:bool=false;
let $logical3094:bool=false;
let $logical3095:bool=false;
let $logical3096:bool=false;
let $nullish3099:f64=NaN;
let $logical3102:bool=false;
let $logical3103:bool=false;
let $logical3104:bool=false;
let $nullish3107:Array<f64>=changetype<Array<f64>>(0);
let $nullish3109:Array<f64>=changetype<Array<f64>>(0);
let $nullish3111:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_end_628:f64=NaN;
let scene_prev_626:Record1954=changetype<Record1954>(0);
let scene_opened_624:bool=false;
let scene_shut_622:bool=false;
let scene_t_620:f64=NaN;
let scene_lights_618:Lights=changetype<Lights>(0);
let scene_ps_616:Particles=changetype<Particles>(0);
let scene_fy_614:f64=NaN;
let scene_fx_612:f64=NaN;
let scene_R_609:Rng=changetype<Rng>(0);
let scene_ink_607:f64=NaN;
let scene_C_605:Array<f64>=changetype<Array<f64>>(0);
let scene_a_587:f64=NaN;
let scene_r_586:f64=NaN;
let scene_fy_585:f64=NaN;
let scene_fx_584:f64=NaN;
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3058(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3059=(support_r_434 <= f64(0.0)),$logical3059?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3060(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical3061=(shared_p_477.sn == 0.0),$logical3061?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_glint_467(shared_p_526:Writer=changetype<Writer>(0),shared_x_527:f64=NaN,shared_y_528:f64=NaN,shared_L_529:f64=NaN,shared_ang_530:f64=NaN,shared_c1_531:f64=NaN,shared_c2_532:f64=NaN,shared_a_533:f64=1.0):void{if(($logical3062=(shared_L_529 < f64(0.8)),$logical3062?true:(shared_a_533 <= f64(0.0))))return;
{let shared_i_535:f64=0.0;for(;(shared_i_535 < f64(8.0));shared_i_535++){let shared_diag_537:bool=((shared_i_535 % 2.0) == 1.0);let shared_an_539:f64=(shared_ang_530 + (((shared_i_535 * TAU)) / 8.0));let shared_len_541:f64=(shared_diag_537?(shared_L_529 * 0.42):shared_L_529);let shared_ca_543:f64=cos(shared_an_539);let shared_sa_545:f64=sin(shared_an_539);
{let shared_d_547:f64=0.0;for(;(shared_d_547 <= f64(shared_len_541));(shared_d_547 += 0.5)){let shared_u_549:f64=(shared_d_547 / shared_len_541);let shared_c_551:f64=(shared_diag_537?(((shared_u_549 < f64(0.5))?shared_c1_531:shared_c2_532)):((shared_u_549 < f64(0.3))?WHITE:((shared_u_549 < f64(0.65))?shared_c1_531:shared_c2_532)));
shared_p_526.dot((shared_x_527 + (shared_ca_543 * shared_d_547)),(shared_y_528 + (shared_sa_545 * shared_d_547)),shared_c_551,(shared_a_533 * (((shared_u_549 < f64(0.7))?1.0:(1.0 - (((shared_u_549 - 0.7)) / 0.35))))));
if(($logical3064=($logical3063=!(shared_diag_537),$logical3063?(shared_u_549 < f64(0.22)):false),$logical3064?(shared_L_529 > f64(4.0)):false))(shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) - shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) + shared_ca_543),shared_c1_531,shared_a_533) , shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) + shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) - shared_ca_543),shared_c1_531,shared_a_533));}}}}
shared_p_526.dot(shared_x_527,shared_y_528,WHITE,shared_a_533);
shared_p_526.glow(shared_x_527,shared_y_528,(4.0 + (shared_L_529 * 1.4)),shared_c1_531,(0.5 * shared_a_533));
shared_p_526.glow(shared_x_527,shared_y_528,(2.0 + (shared_L_529 * 0.5)),WHITE,(0.4 * shared_a_533));}
function scene_starAt_553(scene_t_572:f64=NaN):Record1954{if((scene_t_572 < f64(scene_CLOSE_557)))return $object3065((scene_RMAX_563 * pow(((1.0 - ease_inOutQuad((scene_t_572 / scene_CLOSE_557)))),1.3)),((-(Math.PI) / 2.0) + ((ease_inOutCubic((scene_t_572 / scene_CLOSE_557)) * 1.6) * TAU)));
if((scene_t_572 < f64(scene_OPEN0_559)))return $object3066(0.0,0.0);
let scene_u_574:f64=clamp((((scene_t_572 - scene_OPEN0_559)) / ((scene_OPEN1_561 - scene_OPEN0_559))));
return $object3067((scene_RMAX_563 * pow(ease_inOutCubic(scene_u_574),1.15)),((-(Math.PI) / 2.0) - ((ease_inOutCubic(scene_u_574) * 1.6) * TAU)));
return changetype<Record1954>(0);}
function scene_fn583($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN):Array<Array<f64>>{scene_fx_584=$arg0;scene_fy_585=$arg1;scene_r_586=$arg2;scene_a_587=$arg3;return $from3070(10.0,scene_fn592);
return changetype<Array<Array<f64>>>(0);}
function scene_fn592(scene___593:f64=NaN,scene_i_594:f64=NaN):Array<f64>{let scene_rr_596:f64=(truth((scene_i_594 % 2.0))?(scene_r_586 * scene_INNER_565):scene_r_586);let scene_an_598:f64=(scene_a_587 + (((scene_i_594 * Math.PI)) / 5.0));
return [(scene_fx_584 + (cos(scene_an_598) * scene_rr_596)),(scene_fy_585 + (sin(scene_an_598) * scene_rr_596))];
return changetype<Array<f64>>(0);}
function scene_create_555(scene_o_603:Record747=changetype<Record747>(0)):Record2146{scene_C_605=fit(scene_o_603.v_palette,8.0);scene_ink_607=hex(scene_o_603.v_color);scene_R_609=new Rng(scene_o_603.v_seed);const $bind3071:Array<f64>=scene_o_603.v_focus;scene_fx_612=$bind3071[0];scene_fy_614=$bind3071[1];
scene_ps_616=new Particles(scene_R_609,null,[WHITE,scene_C_605[i32(6.0)],scene_C_605[i32(5.0)],scene_C_605[i32(4.0)]],0);scene_lights_618=new Lights();
scene_t_620=0.0;scene_shut_622=false;scene_opened_624=false;scene_prev_626=scene_starAt_553(0.0);
scene_end_628=(2.2 - 0.05);
return $object3073(scene_fn632,scene_fn659);
return changetype<Record2146>(0);}
function scene_fn632(scene_dt_633:f64=NaN):void{(scene_t_620 += scene_dt_633);
let scene_s_635:Record1954=scene_starAt_553(scene_t_620);let scene_pts_637:Array<Array<f64>>=scene_points_576(scene_fx_612,scene_fy_614,scene_s_635.v_r,scene_s_635.v_a);let scene_spin_639:f64=(((scene_s_635.v_a - scene_prev_626.v_a)) / scene_dt_633);
if((scene_s_635.v_r > f64(2.0))){let scene_i_641:f64=0.0;for(;(scene_i_641 < f64(10.0));(scene_i_641 += 2.0)){const $bind3074:Array<f64>=scene_pts_637[i32(scene_i_641)];let scene_x_644:f64=$bind3074[0];let scene_y_646:f64=$bind3074[1];
if(($logical3078=($logical3077=($logical3076=($logical3075=(scene_x_644 < f64(0.0)),$logical3075?true:(scene_y_646 < f64(0.0))),$logical3076?true:(scene_x_644 >= f64(shared_W_469))),$logical3077?true:(scene_y_646 >= f64(shared_H_471))),$logical3078?true:!(scene_R_609.chance(0.35))))continue;
let scene_an_648:f64=(scene_s_635.v_a + (((scene_i_641 * Math.PI)) / 5.0));let scene_v_650:f64=((scene_spin_639 * scene_s_635.v_r) * 0.25);
scene_ps_616.spawn((scene_R_609.chance(0.6)?6.0:1.0),scene_x_644,scene_y_646,((-(sin(scene_an_648)) * scene_v_650) + (cos(scene_an_648) * 20.0)),((cos(scene_an_648) * scene_v_650) + (sin(scene_an_648) * 20.0)),Math.min(scene_R_609.range(0.25,0.55),(scene_end_628 - scene_t_620)),(scene_R_609.chance(0.5)?scene_C_605[i32(6.0)]:scene_C_605[i32(5.0)]),scene_R_609.range(0.6,1.8));}}
if(($logical3079=!(scene_shut_622),$logical3079?(scene_t_620 >= f64(scene_CLOSE_557)):false)){(scene_shut_622 = true);
scene_lights_618.add(scene_fx_612,scene_fy_614,60.0,scene_C_605[i32(5.0)],0.7,0.3);}
if(($logical3080=!(scene_opened_624),$logical3080?(scene_t_620 >= f64(scene_OPEN0_559)):false)){(scene_opened_624 = true);
scene_lights_618.add(scene_fx_612,scene_fy_614,120.0,scene_C_605[i32(5.0)],0.7,0.4);
scene_lights_618.add(scene_fx_612,scene_fy_614,40.0,WHITE,0.8,0.12);
{let scene_i_652:f64=0.0;for(;(scene_i_652 < f64(24.0));scene_i_652++){let scene_a_654:f64=scene_R_609.range(0.0,TAU);let scene_v_656:f64=scene_R_609.range(60.0,200.0);
scene_ps_616.spawn(6.0,scene_fx_612,scene_fy_614,(cos(scene_a_654) * scene_v_656),(sin(scene_a_654) * scene_v_656),scene_R_609.range(0.3,0.6),(scene_R_609.chance(0.5)?WHITE:scene_C_605[i32(6.0)]),scene_R_609.range(0.6,2.0));}}}
(scene_prev_626 = scene_s_635);
scene_ps_616.update(scene_dt_633);
scene_lights_618.update(scene_dt_633);}
function scene_fn659(scene_p0_660:Writer=changetype<Writer>(0)):void{let scene_p_662:Writer=clipTo(scene_p0_660);let scene_s_664:Record1954=scene_starAt_553(scene_t_620);
if(($logical3081=(scene_t_620 >= f64(scene_CLOSE_557)),$logical3081?(scene_t_620 < f64(scene_OPEN0_559)):false))shared_rect_465(scene_p0_660,0.0,0.0,shared_W_469,shared_H_471,scene_ink_607);else if((scene_s_664.v_r < f64((scene_RMAX_563 - 2.0)))){let scene_pts_666:Array<Array<f64>>=scene_points_576(scene_fx_612,scene_fy_614,scene_s_664.v_r,scene_s_664.v_a);
{let scene_y_668:f64=0.0;for(;(scene_y_668 < f64(shared_H_471));scene_y_668++){let scene_yc_670:f64=(scene_y_668 + 0.5);let scene_xs_672:Array<f64>=[];
{let scene_i_674:f64=0.0;let scene_j_676:f64=9.0;for(;(scene_i_674 < f64(10.0));(scene_j_676 = scene_i_674++)){const $bind3082:Array<f64>=scene_pts_666[i32(scene_i_674)];let scene_xi_679:f64=$bind3082[0];let scene_yi_681:f64=$bind3082[1];const $bind3083:Array<f64>=scene_pts_666[i32(scene_j_676)];let scene_xj_684:f64=$bind3083[0];let scene_yj_686:f64=$bind3083[1];
if(((scene_yi_681 > f64(scene_yc_670)) != (scene_yj_686 > f64(scene_yc_670))))scene_xs_672.push((scene_xi_679 + (((((scene_yc_670 - scene_yi_681)) * ((scene_xj_684 - scene_xi_679)))) / ((scene_yj_686 - scene_yi_681)))));}}
$sort3085(scene_xs_672,scene_fn691);
let scene_x_695:f64=0.0;
{let scene_k_697:f64=0.0;for(;((scene_k_697 + 1.0) < f64(scene_xs_672.length));(scene_k_697 += 2.0)){let scene_a_699:f64=clamp(round(scene_xs_672[i32(scene_k_697)]),0.0,shared_W_469);
if((scene_a_699 > f64(scene_x_695)))shared_rect_465(scene_p0_660,scene_x_695,scene_y_668,(scene_a_699 - scene_x_695),1.0,scene_ink_607);
(scene_x_695 = Math.max(scene_x_695,clamp(round(scene_xs_672[i32((scene_k_697 + 1.0))]),0.0,shared_W_469)));}}
if((scene_x_695 < f64(shared_W_469)))shared_rect_465(scene_p0_660,scene_x_695,scene_y_668,(shared_W_469 - scene_x_695),1.0,scene_ink_607);}}
{let scene_i_701:f64=0.0;let scene_j_703:f64=9.0;for(;(scene_i_701 < f64(10.0));(scene_j_703 = scene_i_701++)){const $bind3086:Array<f64>=scene_pts_666[i32(scene_j_703)];let scene_ax_706:f64=$bind3086[0];let scene_ay_708:f64=$bind3086[1];const $bind3087:Array<f64>=scene_pts_666[i32(scene_i_701)];let scene_bx_711:f64=$bind3087[0];let scene_by_713:f64=$bind3087[1];let scene_L_715:f64=hypot((scene_bx_711 - scene_ax_706),(scene_by_713 - scene_ay_708));
if((scene_L_715 < f64(0.5)))continue;
let scene_ux_717:f64=(((scene_bx_711 - scene_ax_706)) / scene_L_715);let scene_uy_719:f64=(((scene_by_713 - scene_ay_708)) / scene_L_715);let scene_nx_721:f64=-(scene_uy_719);let scene_ny_723:f64=scene_ux_717;
let scene_lit_725:bool=(((scene_nx_721 * -(0.6)) + (scene_ny_723 * -(0.8))) > f64(0.1));
{let scene_sx_727:f64=0.0;for(;(scene_sx_727 <= f64(scene_L_715));(scene_sx_727 += 0.5)){let scene_x0_729:f64=(scene_ax_706 + (scene_ux_717 * scene_sx_727));let scene_y0_731:f64=(scene_ay_708 + (scene_uy_719 * scene_sx_727));
if(($logical3090=($logical3089=($logical3088=(scene_x0_729 < f64(-(scene_RW_567))),$logical3088?true:(scene_y0_731 < f64(-(scene_RW_567)))),$logical3089?true:(scene_x0_729 > f64((shared_W_469 + scene_RW_567)))),$logical3090?true:(scene_y0_731 > f64((shared_H_471 + scene_RW_567)))))continue;
{let scene_d_733:f64=0.0;for(;(scene_d_733 < f64(scene_RW_567));(scene_d_733 += 0.5)){let scene_c_735:f64=((scene_d_733 < f64(1.0))?((scene_lit_725?WHITE:scene_C_605[i32(6.0)])):((scene_d_733 < f64(2.0))?scene_C_605[i32(5.0)]:((scene_d_733 < f64(3.0))?scene_C_605[i32(4.0)]:scene_C_605[i32(3.0)])));
scene_p_662.px((scene_x0_729 + (scene_nx_721 * scene_d_733)),(scene_y0_731 + (scene_ny_723 * scene_d_733)),scene_c_735);}}
if(((scene_sx_727 % 2.0) == 0.0))scene_p_662.light(scene_x0_729,scene_y0_731,scene_C_605[i32(5.0)],0.5);}}}}
{let scene_i_737:f64=0.0;for(;(scene_i_737 < f64(10.0));(scene_i_737 += 2.0)){const $bind3091:Array<f64>=scene_pts_666[i32(scene_i_737)];let scene_x_740:f64=$bind3091[0];let scene_y_742:f64=$bind3091[1];
if(($logical3094=($logical3093=($logical3092=(scene_x_740 < f64(2.0)),$logical3092?true:(scene_y_742 < f64(2.0))),$logical3093?true:(scene_x_740 > f64((shared_W_469 - 2.0)))),$logical3094?true:(scene_y_742 > f64((shared_H_471 - 2.0)))))continue;
shared_glint_467(scene_p_662,scene_x_740,scene_y_742,(5.0 + (3.0 * sin(((scene_t_620 * 13.0) + scene_i_737)))),((scene_t_620 * 2.0) + scene_i_737),scene_C_605[i32(6.0)],scene_C_605[i32(5.0)],1.0);}}
if((scene_s_664.v_r < f64(140.0)))scene_p_662.glow(scene_fx_612,scene_fy_614,((scene_s_664.v_r * 0.7) + 8.0),scene_C_605[i32(5.0)],(0.35 * ((1.0 - (scene_s_664.v_r / 140.0)))));}
let scene_u_744:f64=(scene_t_620 - scene_CLOSE_557);
if(($logical3095=(scene_u_744 > f64(-(0.05))),$logical3095?(scene_u_744 < f64(0.2)):false))shared_glint_467(scene_p_662,scene_fx_612,scene_fy_614,(14.0 * ((1.0 - (Math.abs(scene_u_744) / 0.2)))),(scene_u_744 * 4.0),scene_C_605[i32(6.0)],scene_C_605[i32(5.0)],1.0);
let scene_v_746:f64=(scene_t_620 - scene_OPEN0_559);
if(($logical3096=(scene_v_746 >= f64(0.0)),$logical3096?(scene_v_746 < f64(0.16)):false))(shared_glint_467(scene_p_662,scene_fx_612,scene_fy_614,(18.0 * ((1.0 - (scene_v_746 / 0.16)))),(0.3 - (scene_v_746 * 5.0)),scene_C_605[i32(6.0)],scene_C_605[i32(5.0)],1.0) , scene_p_662.glow(scene_fx_612,scene_fy_614,50.0,WHITE,(0.5 * ((1.0 - (scene_v_746 / 0.16))))));
scene_ps_616.draw();
scene_lights_618.draw();}
function scene_fn691(scene_a_692:f64=NaN,scene_b_693:f64=NaN):f64{return (scene_a_692 - scene_b_693);
return NaN;}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record768=$object3097(1.0,2.0,4.0);
let support_B_312:Record780=$object3098(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_CLOSE_557:f64=0.98;let scene_OPEN0_559:f64=1.16;let scene_OPEN1_561:f64=2.0;let scene_RMAX_563:f64=430.0;let scene_INNER_565:f64=0.46;let scene_RW_567:f64=4.0;
let scene_points_576:((a0:f64,a1:f64,a2:f64,a3:f64)=>Array<Array<f64>>)=scene_fn583;
function $array3058(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3060(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3065(a0:f64,a1:f64):Record1954{const r=new Record1954();r.v_r=a0;r.v_a=a1;return r;}
function $object3066(a0:f64,a1:f64):Record1954{const r=new Record1954();r.v_r=a0;r.v_a=a1;return r;}
function $object3067(a0:f64,a1:f64):Record1954{const r=new Record1954();r.v_r=a0;r.v_a=a1;return r;}
function $object3068(a0:f64):Record2034{const r=new Record2034();r.v_length=a0;return r;}
function $from3070(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object3072(a0:Rng,a1:Array<f64>):Record2105{const r=new Record2105();r.v_rng=a0;r.v_sparks=a1;return r;}
function $object3073(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2146{const r=new Record2146();r.v_update=a0;r.v_draw=a1;return r;}
function $sort3085(a:Array<f64>,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const tmp=new Array<f64>(a.length);for(let w:i32=1;w<a.length;w*=2)for(let lo:i32=0;lo<a.length;lo+=2*w){const mid=min(lo+w,a.length),hi=min(lo+2*w,a.length);let i=lo,j=mid,k=lo;while(i<mid||j<hi){if(j>=hi||(i<mid&&cb(a[i],a[j])<=0))tmp[k++]=a[i++];else tmp[k++]=a[j++];}for(let p=lo;p<hi;p++)a[p]=tmp[p];}return a;}
function $object3097(a0:f64,a1:f64,a2:f64):Record768{const r=new Record768();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3098(a0:f64,a1:f64,a2:f64):Record780{const r=new Record780();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3100(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record825,a12:f64,a13:f64):Record825{const r=new Record825();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3108(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3110():Record790{const r=new Record790();return r;}
let savedFx:Record2146=changetype<Record2146>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record747();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];o.v_focus=[PARAM[25],PARAM[26]];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_555(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
