// Native port of transitions/iris; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record698{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_focus:Array<f64>=changetype<Array<f64>>(0);}
class Record1977{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2104{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record776>=changetype<Array<Record776>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record741=$object3281()){(this.v_list = []);
(this.v_ground = ($nullish3282=support_opts_320.v_ground,($nullish3282==null?(support_fn323):$nullish3282)));}
add(support_b_330:Record776=changetype<Record776>(0)):void{let support_life_332:f64=($nullish3270=support_b_330.v_life,(isNaN($nullish3270)?1.0:$nullish3270));
this.v_list.push($object3271(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record776=this.v_list[i32(support_i_344)];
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
if(($logical3274=($logical3273=(support_b_346.v_g <= f64(0.0)),$logical3273?true:(support_b_346.v_y < f64(support_floor_348))),$logical3274?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3275=(support_b_346.v_bounce > f64(0.0)),$logical3275?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3276=this.v_list;for(let $i3277:i32=0;$i3277<$items3276.length;$i3277++){let support_b_358:Record776=$items3276[$i3277];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3279((($nullish3280=support_b_358.v_ramp,($nullish3280==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3280))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record719{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record731{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record776{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record741{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3234:bool=false;
let $logical3236:bool=false;
let $logical3237:bool=false;
let $logical3238:bool=false;
let $logical3239:bool=false;
let $logical3246:bool=false;
let $logical3247:bool=false;
let $logical3248:bool=false;
let $logical3249:bool=false;
let $logical3250:bool=false;
let $logical3251:bool=false;
let $logical3252:bool=false;
let $logical3253:bool=false;
let $logical3254:bool=false;
let $logical3255:bool=false;
let $logical3256:bool=false;
let $logical3257:bool=false;
let $logical3258:bool=false;
let $logical3259:bool=false;
let $logical3260:bool=false;
let $logical3261:bool=false;
let $logical3262:bool=false;
let $logical3263:bool=false;
let $logical3264:bool=false;
let $logical3265:bool=false;
let $logical3266:bool=false;
let $logical3267:bool=false;
let $nullish3270:f64=NaN;
let $logical3273:bool=false;
let $logical3274:bool=false;
let $logical3275:bool=false;
let $nullish3278:Array<f64>=changetype<Array<f64>>(0);
let $nullish3280:Array<f64>=changetype<Array<f64>>(0);
let $nullish3282:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_end_618:f64=NaN;
let scene_prevR_616:f64=NaN;
let scene_popped_614:bool=false;
let scene_shut_612:bool=false;
let scene_t_610:f64=NaN;
let scene_radius_603:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lights_601:Lights=changetype<Lights>(0);
let scene_ps_599:Particles=changetype<Particles>(0);
let scene_R0_589:f64=NaN;
let scene_fy_587:f64=NaN;
let scene_fx_585:f64=NaN;
let scene_R_582:Rng=changetype<Rng>(0);
let scene_ink_580:f64=NaN;
let scene_C_578:Array<f64>=changetype<Array<f64>>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3233(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3234=(support_r_434 <= f64(0.0)),$logical3234?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3235(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical3236=(shared_p_477.sn == 0.0),$logical3236?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_glint_467(shared_p_526:Writer=changetype<Writer>(0),shared_x_527:f64=NaN,shared_y_528:f64=NaN,shared_L_529:f64=NaN,shared_ang_530:f64=NaN,shared_c1_531:f64=NaN,shared_c2_532:f64=NaN,shared_a_533:f64=1.0):void{if(($logical3237=(shared_L_529 < f64(0.8)),$logical3237?true:(shared_a_533 <= f64(0.0))))return;
{let shared_i_535:f64=0.0;for(;(shared_i_535 < f64(8.0));shared_i_535++){let shared_diag_537:bool=((shared_i_535 % 2.0) == 1.0);let shared_an_539:f64=(shared_ang_530 + (((shared_i_535 * TAU)) / 8.0));let shared_len_541:f64=(shared_diag_537?(shared_L_529 * 0.42):shared_L_529);let shared_ca_543:f64=cos(shared_an_539);let shared_sa_545:f64=sin(shared_an_539);
{let shared_d_547:f64=0.0;for(;(shared_d_547 <= f64(shared_len_541));(shared_d_547 += 0.5)){let shared_u_549:f64=(shared_d_547 / shared_len_541);let shared_c_551:f64=(shared_diag_537?(((shared_u_549 < f64(0.5))?shared_c1_531:shared_c2_532)):((shared_u_549 < f64(0.3))?WHITE:((shared_u_549 < f64(0.65))?shared_c1_531:shared_c2_532)));
shared_p_526.dot((shared_x_527 + (shared_ca_543 * shared_d_547)),(shared_y_528 + (shared_sa_545 * shared_d_547)),shared_c_551,(shared_a_533 * (((shared_u_549 < f64(0.7))?1.0:(1.0 - (((shared_u_549 - 0.7)) / 0.35))))));
if(($logical3239=($logical3238=!(shared_diag_537),$logical3238?(shared_u_549 < f64(0.22)):false),$logical3239?(shared_L_529 > f64(4.0)):false))(shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) - shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) + shared_ca_543),shared_c1_531,shared_a_533) , shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) + shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) - shared_ca_543),shared_c1_531,shared_a_533));}}}}
shared_p_526.dot(shared_x_527,shared_y_528,WHITE,shared_a_533);
shared_p_526.glow(shared_x_527,shared_y_528,(4.0 + (shared_L_529 * 1.4)),shared_c1_531,(0.5 * shared_a_533));
shared_p_526.glow(shared_x_527,shared_y_528,(2.0 + (shared_L_529 * 0.5)),WHITE,(0.4 * shared_a_533));}
function scene_create_553(scene_o_576:Record698=changetype<Record698>(0)):Record2104{scene_C_578=fit(scene_o_576.v_palette,8.0);scene_ink_580=hex(scene_o_576.v_color);scene_R_582=new Rng(scene_o_576.v_seed);const $bind3240:Array<f64>=scene_o_576.v_focus;scene_fx_585=$bind3240[0];scene_fy_587=$bind3240[1];
scene_R0_589=(($variadic3241($array3242([[0.0,0.0],[shared_W_469,0.0],[0.0,shared_H_471],[shared_W_469,shared_H_471]],scene_fn593)) + scene_RW_569) + 2.0);
scene_ps_599=new Particles(scene_R_582,null,[WHITE,scene_C_578[i32(6.0)],scene_C_578[i32(5.0)],scene_C_578[i32(4.0)]],0);scene_lights_601=new Lights();
scene_radius_603=scene_fn607;
scene_t_610=0.0;scene_shut_612=false;scene_popped_614=false;scene_prevR_616=scene_R0_589;
scene_end_618=(scene_D_555 - 0.05);
return $object3244(scene_fn622,scene_fn650);
return changetype<Record2104>(0);}
function scene_fn593($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{const $bind3245:Array<f64>=$arg0;let scene_x_595:f64=$bind3245[0];let scene_y_597:f64=$bind3245[1];return hypot((scene_x_595 - scene_fx_585),(scene_y_597 - scene_fy_587));
return NaN;}
function scene_fn607(scene_t_608:f64=NaN):f64{return ((scene_t_608 < f64(scene_CLOSE_557))?(scene_RS_567 + (((scene_R0_589 - scene_RS_567)) * ((1.0 - ease_inOutCubic((scene_t_608 / scene_CLOSE_557)))))):((scene_t_608 < f64(scene_SNAP_559))?(scene_RS_567 + ((sin((((scene_t_608 - scene_CLOSE_557)) * 22.0)) * 0.8) * ((1.0 - (((scene_t_608 - scene_CLOSE_557)) / ((scene_SNAP_559 - scene_CLOSE_557))))))):((scene_t_608 < f64(scene_SHUT_561))?(scene_RS_567 * ((1.0 - ease_inCubic((((scene_t_608 - scene_SNAP_559)) / ((scene_SHUT_561 - scene_SNAP_559))))))):((scene_t_608 < f64(scene_POP_563))?0.0:(scene_R0_589 * ease_outQuart(clamp((((scene_t_608 - scene_POP_563)) / ((scene_OPEN_565 - scene_POP_563))))))))));
return NaN;}
function scene_fn622(scene_dt_623:f64=NaN):void{(scene_t_610 += scene_dt_623);
let scene_r_625:f64=scene_radius_603(scene_t_610);
if(($logical3247=($logical3246=(scene_t_610 > f64((scene_CLOSE_557 - 0.25))),$logical3246?(scene_t_610 < f64(scene_SNAP_559)):false),$logical3247?scene_R_582.chance(0.25):false)){let scene_a_627:f64=scene_R_582.range(0.0,TAU);let scene_d_629:f64=((Math.sqrt(scene_R_582.next()) * scene_r_625) * 0.9);
scene_ps_599.spawn(7.0,(scene_fx_585 + (cos(scene_a_627) * scene_d_629)),(scene_fy_587 + (sin(scene_a_627) * scene_d_629)),scene_R_582.range(-(6.0),6.0),-(scene_R_582.range(4.0,14.0)),scene_R_582.range(0.4,0.8),0.0,1.0);}
if(($logical3249=($logical3248=(scene_t_610 > f64((scene_CLOSE_557 - 0.1))),$logical3248?(scene_t_610 < f64(scene_SNAP_559)):false),$logical3249?scene_R_582.chance(0.3):false)){let scene_a_631:f64=scene_R_582.range(0.0,TAU);
scene_ps_599.spawn(6.0,(scene_fx_585 + (cos(scene_a_631) * ((scene_r_625 + 1.0)))),(scene_fy_587 + (sin(scene_a_631) * ((scene_r_625 + 1.0)))),0.0,0.0,scene_R_582.range(0.2,0.4),(scene_R_582.chance(0.5)?WHITE:scene_C_578[i32(6.0)]),scene_R_582.range(1.0,2.4));}
if(($logical3250=!(scene_shut_612),$logical3250?(scene_t_610 >= f64(scene_SHUT_561)):false)){(scene_shut_612 = true);
scene_lights_601.add(scene_fx_585,scene_fy_587,50.0,scene_C_578[i32(5.0)],0.7,0.3);}
if(($logical3251=!(scene_popped_614),$logical3251?(scene_t_610 >= f64(scene_POP_563)):false)){(scene_popped_614 = true);
scene_lights_601.add(scene_fx_585,scene_fy_587,140.0,scene_C_578[i32(5.0)],0.7,0.45);
scene_lights_601.add(scene_fx_585,scene_fy_587,50.0,WHITE,0.9,0.12);
{let scene_i_633:f64=0.0;for(;(scene_i_633 < f64(40.0));scene_i_633++){let scene_a_635:f64=scene_R_582.range(0.0,TAU);let scene_v_637:f64=scene_R_582.range(150.0,420.0);
scene_ps_599.spawn(0.0,(scene_fx_585 + (cos(scene_a_635) * 3.0)),(scene_fy_587 + (sin(scene_a_635) * 3.0)),(cos(scene_a_635) * scene_v_637),(sin(scene_a_635) * scene_v_637),scene_R_582.range(0.2,0.5));}}}
if(($logical3252=(scene_t_610 > f64(scene_POP_563)),$logical3252?(scene_t_610 < f64((scene_OPEN_565 - 0.1))):false)){let scene_vr_639:f64=(((scene_r_625 - scene_prevR_616)) / scene_dt_623);
{let scene_k_641:f64=0.0;for(;(scene_k_641 < f64(2.0));scene_k_641++){if(!(scene_R_582.chance(0.6)))continue;
let scene_a_643:f64=scene_R_582.range(0.0,TAU);let scene_x_645:f64=(scene_fx_585 + (cos(scene_a_643) * scene_r_625));let scene_y_647:f64=(scene_fy_587 + (sin(scene_a_643) * scene_r_625));
if(($logical3255=($logical3254=($logical3253=(scene_x_645 < f64(0.0)),$logical3253?true:(scene_y_647 < f64(0.0))),$logical3254?true:(scene_x_645 >= f64(shared_W_469))),$logical3255?true:(scene_y_647 >= f64(shared_H_471))))continue;
scene_ps_599.spawn(1.0,scene_x_645,scene_y_647,((cos(scene_a_643) * scene_vr_639) * 0.35),((sin(scene_a_643) * scene_vr_639) * 0.35),Math.min(scene_R_582.range(0.2,0.45),(scene_end_618 - scene_t_610)),(scene_R_582.chance(0.5)?scene_C_578[i32(6.0)]:scene_C_578[i32(5.0)]),0.7);}}}
(scene_prevR_616 = scene_r_625);
scene_ps_599.update(scene_dt_623);
scene_lights_601.update(scene_dt_623);}
function scene_fn650(scene_p0_651:Writer=changetype<Writer>(0)):void{let scene_p_653:Writer=clipTo(scene_p0_651);let scene_r_655:f64=scene_radius_603(scene_t_610);
let scene_hot_657:f64=((scene_t_610 >= f64(scene_POP_563))?(1.0 - smooth(scene_POP_563,scene_OPEN_565,scene_t_610)):((scene_t_610 < f64(scene_SNAP_559))?(0.45 + (0.25 * smooth((scene_CLOSE_557 - 0.2),scene_CLOSE_557,scene_t_610))):0.7));
let scene_rw_659:f64=(scene_RW_569 + (((scene_t_610 >= f64(scene_POP_563))?(3.0 * scene_hot_657):0.0)));
if(($logical3258=(scene_t_610 < f64((scene_OPEN_565 + 0.05))),$logical3258?!((($logical3257=($logical3256=(scene_t_610 >= f64(scene_SHUT_561)),$logical3256?(scene_t_610 < f64(scene_POP_563)):false),$logical3257?(scene_r_655 <= f64(0.0)):false))):false)){{let scene_y_661:f64=0.0;for(;(scene_y_661 < f64(shared_H_471));scene_y_661++){let scene_dy_663:f64=((scene_y_661 + 0.5) - scene_fy_587);let scene_xo_665:f64=Math.sqrt(Math.max(0.0,(pow(((scene_r_655 + scene_rw_659)),2.0) - (scene_dy_663 * scene_dy_663))));let scene_xi_667:f64=((Math.abs(scene_dy_663) < f64(scene_r_655))?Math.sqrt(((scene_r_655 * scene_r_655) - (scene_dy_663 * scene_dy_663))):0.0);
if((scene_xo_665 <= f64(0.0))){shared_rect_465(scene_p0_651,0.0,scene_y_661,shared_W_469,1.0,scene_ink_580);
continue;}
let scene_a0_669:f64=clamp(Math.floor((scene_fx_585 - scene_xo_665)),0.0,shared_W_469);let scene_b1_671:f64=clamp(Math.ceil((scene_fx_585 + scene_xo_665)),0.0,shared_W_469);
if((scene_a0_669 > f64(0.0)))shared_rect_465(scene_p0_651,0.0,scene_y_661,scene_a0_669,1.0,scene_ink_580);
if((scene_b1_671 < f64(shared_W_469)))shared_rect_465(scene_p0_651,scene_b1_671,scene_y_661,(shared_W_469 - scene_b1_671),1.0,scene_ink_580);
let scene_g_673:f64=((scene_r_655 > f64(scene_GLO_571))?Math.sqrt(Math.max(0.0,(pow(((scene_r_655 - scene_GLO_571)),2.0) - (scene_dy_663 * scene_dy_663)))):0.0);
{let scene_x_675:f64=scene_a0_669;for(;(scene_x_675 < f64(scene_b1_671));scene_x_675++){let scene_dx_677:f64=((scene_x_675 + 0.5) - scene_fx_585);
if((Math.abs(scene_dx_677) < f64(scene_g_673)))continue;
let scene_d_679:f64=(hypot(scene_dx_677,scene_dy_663) - scene_r_655);
if((scene_d_679 >= f64(0.0))){let scene_q_681:f64=(scene_d_679 / scene_rw_659);let scene_lit_683:f64=(0.5 - ((0.5 * (((scene_dx_677 * 0.7) + (scene_dy_663 * 0.7)))) / (((scene_r_655 + scene_d_679) + 0.01))));let scene_h_685:f64=(scene_hot_657 * ((0.55 + (0.6 * scene_lit_683))));
scene_p0_651.px(scene_x_675,scene_y_661,((scene_q_681 >= f64(1.0))?scene_ink_580:((scene_q_681 < f64(0.2))?(((scene_h_685 > f64(0.5))?WHITE:((scene_h_685 > f64(0.3))?scene_C_578[i32(6.0)]:scene_C_578[i32(5.0)]))):((scene_q_681 < f64(0.4))?(((scene_h_685 > f64(0.38))?scene_C_578[i32(6.0)]:scene_C_578[i32(5.0)])):((scene_q_681 < f64(0.65))?(((scene_h_685 > f64(0.3))?scene_C_578[i32(5.0)]:scene_C_578[i32(4.0)])):((scene_q_681 < f64(0.85))?scene_C_578[i32(3.0)]:scene_C_578[i32(2.0)]))))));
if((scene_q_681 < f64(0.5)))scene_p0_651.light(scene_x_675,scene_y_661,scene_C_578[i32(5.0)],((0.45 * scene_h_685) * ((1.0 - (scene_q_681 * 2.0)))));}else if((scene_d_679 > f64(-(scene_GLO_571))))scene_p0_651.light(scene_x_675,scene_y_661,scene_C_578[i32(5.0)],(((0.18 + (0.3 * scene_hot_657))) * pow(((1.0 + (scene_d_679 / scene_GLO_571))),2.0)));}}}}}else if(($logical3259=(scene_t_610 >= f64(scene_SHUT_561)),$logical3259?(scene_t_610 < f64(scene_POP_563)):false))shared_rect_465(scene_p0_651,0.0,0.0,shared_W_469,shared_H_471,scene_ink_580);
if(($logical3261=($logical3260=(scene_r_655 > f64(0.0)),$logical3260?(scene_r_655 < f64(80.0)):false),$logical3261?(scene_t_610 < f64(scene_SHUT_561)):false)){let scene_k_687:f64=(1.0 - (scene_r_655 / 80.0));
scene_p_653.glow(scene_fx_585,scene_fy_587,((scene_r_655 * 1.15) + 6.0),scene_C_578[i32(5.0)],(0.18 + (0.32 * scene_k_687)));
scene_p_653.glow(scene_fx_585,scene_fy_587,((scene_r_655 * 0.6) + 3.0),scene_C_578[i32(6.0)],(0.25 * scene_k_687));}
if(($logical3262=(scene_t_610 > f64(0.08)),$logical3262?(scene_t_610 < f64(scene_SNAP_559)):false)){let scene_a_689:f64=(-(2.4) + (((((scene_t_610 - 0.08)) / ((scene_SNAP_559 - 0.08)))) * TAU));let scene_gx_691:f64=(scene_fx_585 + (cos(scene_a_689) * ((scene_r_655 + 1.0))));let scene_gy_693:f64=(scene_fy_587 + (sin(scene_a_689) * ((scene_r_655 + 1.0))));
if(($logical3265=($logical3264=($logical3263=(scene_gx_691 > f64(2.0)),$logical3263?(scene_gy_693 > f64(2.0)):false),$logical3264?(scene_gx_691 < f64((shared_W_469 - 2.0))):false),$logical3265?(scene_gy_693 < f64((shared_H_471 - 2.0))):false))shared_glint_467(scene_p_653,scene_gx_691,scene_gy_693,(7.0 + (3.0 * sin((scene_t_610 * 9.0)))),(scene_t_610 * 3.0),scene_C_578[i32(6.0)],scene_C_578[i32(5.0)],0.9);}
let scene_s_695:f64=(scene_t_610 - scene_SHUT_561);
if(($logical3266=(scene_s_695 > f64(-(0.06))),$logical3266?(scene_s_695 < f64(0.22)):false))shared_glint_467(scene_p_653,scene_fx_585,scene_fy_587,(14.0 * ((1.0 - (Math.abs((scene_s_695 + 0.01)) / 0.23)))),(scene_s_695 * 4.0),scene_C_578[i32(6.0)],scene_C_578[i32(5.0)],1.0);
let scene_u_697:f64=(scene_t_610 - scene_POP_563);
if(($logical3267=(scene_u_697 >= f64(0.0)),$logical3267?(scene_u_697 < f64(0.18)):false))(shared_glint_467(scene_p_653,scene_fx_585,scene_fy_587,(20.0 * ((1.0 - (scene_u_697 / 0.18)))),(0.4 - (scene_u_697 * 3.0)),scene_C_578[i32(6.0)],scene_C_578[i32(5.0)],1.0) , scene_p_653.glow(scene_fx_585,scene_fy_587,60.0,WHITE,(0.6 * ((1.0 - (scene_u_697 / 0.18))))));
scene_ps_599.draw();
scene_lights_601.draw();}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record719=$object3268(1.0,2.0,4.0);
let support_B_312:Record731=$object3269(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_D_555:f64=2.2;let scene_CLOSE_557:f64=0.62;let scene_SNAP_559:f64=0.9;let scene_SHUT_561:f64=0.99;let scene_POP_563:f64=1.2;let scene_OPEN_565:f64=1.75;let scene_RS_567:f64=24.0;let scene_RW_569:f64=5.0;let scene_GLO_571:f64=16.0;
function $array3233(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3235(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $variadic3241(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $array3242(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object3243(a0:Rng,a1:Array<f64>):Record1977{const r=new Record1977();r.v_rng=a0;r.v_sparks=a1;return r;}
function $object3244(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2104{const r=new Record2104();r.v_update=a0;r.v_draw=a1;return r;}
function $object3268(a0:f64,a1:f64,a2:f64):Record719{const r=new Record719();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3269(a0:f64,a1:f64,a2:f64):Record731{const r=new Record731();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3271(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record776,a12:f64,a13:f64):Record776{const r=new Record776();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3279(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3281():Record741{const r=new Record741();return r;}
let savedFx:Record2104=changetype<Record2104>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record698();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];o.v_focus=[PARAM[25],PARAM[26]];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_553(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
