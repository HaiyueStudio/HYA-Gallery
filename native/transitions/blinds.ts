// Native port of transitions/blinds; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record698{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);}
class Record1977{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2007{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record773>=changetype<Array<Record773>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record738=$object2960()){(this.v_list = []);
(this.v_ground = ($nullish2961=support_opts_320.v_ground,($nullish2961==null?(support_fn323):$nullish2961)));}
add(support_b_330:Record773=changetype<Record773>(0)):void{let support_life_332:f64=($nullish2949=support_b_330.v_life,(isNaN($nullish2949)?1.0:$nullish2949));
this.v_list.push($object2950(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record773=this.v_list[i32(support_i_344)];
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
if(($logical2953=($logical2952=(support_b_346.v_g <= f64(0.0)),$logical2952?true:(support_b_346.v_y < f64(support_floor_348))),$logical2953?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical2954=(support_b_346.v_bounce > f64(0.0)),$logical2954?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items2955=this.v_list;for(let $i2956:i32=0;$i2956<$items2955.length;$i2956++){let support_b_358:Record773=$items2955[$i2956];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array2958((($nullish2959=support_b_358.v_ramp,($nullish2959==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish2959))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record716{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record728{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record773{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record738{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical2919:bool=false;
let $logical2921:bool=false;
let $logical2922:bool=false;
let $logical2923:bool=false;
let $logical2924:bool=false;
let $logical2927:bool=false;
let $logical2928:bool=false;
let $logical2931:bool=false;
let $logical2932:bool=false;
let $logical2933:bool=false;
let $logical2934:bool=false;
let $logical2935:bool=false;
let $logical2936:bool=false;
let $logical2937:bool=false;
let $logical2941:bool=false;
let $logical2942:bool=false;
let $logical2943:bool=false;
let $logical2944:bool=false;
let $logical2945:bool=false;
let $logical2946:bool=false;
let $nullish2949:f64=NaN;
let $logical2952:bool=false;
let $logical2953:bool=false;
let $logical2954:bool=false;
let $nullish2957:Array<f64>=changetype<Array<f64>>(0);
let $nullish2959:Array<f64>=changetype<Array<f64>>(0);
let $nullish2961:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_end_599:f64=NaN;
let scene_t_597:f64=NaN;
let scene_ps_595:Particles=changetype<Particles>(0);
let scene_R_593:Rng=changetype<Rng>(0);
let scene_ink_591:f64=NaN;
let scene_C_589:Array<f64>=changetype<Array<f64>>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array2918(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical2919=(support_r_434 <= f64(0.0)),$logical2919?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array2920(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical2921=(shared_p_477.sn == 0.0),$logical2921?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_glint_467(shared_p_526:Writer=changetype<Writer>(0),shared_x_527:f64=NaN,shared_y_528:f64=NaN,shared_L_529:f64=NaN,shared_ang_530:f64=NaN,shared_c1_531:f64=NaN,shared_c2_532:f64=NaN,shared_a_533:f64=1.0):void{if(($logical2922=(shared_L_529 < f64(0.8)),$logical2922?true:(shared_a_533 <= f64(0.0))))return;
{let shared_i_535:f64=0.0;for(;(shared_i_535 < f64(8.0));shared_i_535++){let shared_diag_537:bool=((shared_i_535 % 2.0) == 1.0);let shared_an_539:f64=(shared_ang_530 + (((shared_i_535 * TAU)) / 8.0));let shared_len_541:f64=(shared_diag_537?(shared_L_529 * 0.42):shared_L_529);let shared_ca_543:f64=cos(shared_an_539);let shared_sa_545:f64=sin(shared_an_539);
{let shared_d_547:f64=0.0;for(;(shared_d_547 <= f64(shared_len_541));(shared_d_547 += 0.5)){let shared_u_549:f64=(shared_d_547 / shared_len_541);let shared_c_551:f64=(shared_diag_537?(((shared_u_549 < f64(0.5))?shared_c1_531:shared_c2_532)):((shared_u_549 < f64(0.3))?WHITE:((shared_u_549 < f64(0.65))?shared_c1_531:shared_c2_532)));
shared_p_526.dot((shared_x_527 + (shared_ca_543 * shared_d_547)),(shared_y_528 + (shared_sa_545 * shared_d_547)),shared_c_551,(shared_a_533 * (((shared_u_549 < f64(0.7))?1.0:(1.0 - (((shared_u_549 - 0.7)) / 0.35))))));
if(($logical2924=($logical2923=!(shared_diag_537),$logical2923?(shared_u_549 < f64(0.22)):false),$logical2924?(shared_L_529 > f64(4.0)):false))(shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) - shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) + shared_ca_543),shared_c1_531,shared_a_533) , shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) + shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) - shared_ca_543),shared_c1_531,shared_a_533));}}}}
shared_p_526.dot(shared_x_527,shared_y_528,WHITE,shared_a_533);
shared_p_526.glow(shared_x_527,shared_y_528,(4.0 + (shared_L_529 * 1.4)),shared_c1_531,(0.5 * shared_a_533));
shared_p_526.glow(shared_x_527,shared_y_528,(2.0 + (shared_L_529 * 0.5)),WHITE,(0.4 * shared_a_533));}
function scene_angle_553(scene_i_581:f64=NaN,scene_t_582:f64=NaN):f64{if((scene_t_582 < f64(scene_OPEN0_563)))return (((Math.PI / 2.0)) * ease_outBack(clamp(((((scene_t_582 - scene_SHUT0_561) - (scene_i_581 * scene_STEP_565))) / scene_TURN_567)),1.6));
return (((Math.PI / 2.0)) * ((1.0 - ease_inOutCubic(clamp(((((scene_t_582 - scene_OPEN0_563) - (scene_i_581 * scene_OSTEP_569))) / scene_OTURN_571))))));
return NaN;}
function scene_create_555(scene_o_587:Record698=changetype<Record698>(0)):Record2007{scene_C_589=fit(scene_o_587.v_palette,8.0);scene_ink_591=hex(scene_o_587.v_color);scene_R_593=new Rng(scene_o_587.v_seed);
scene_ps_595=new Particles(scene_R_593,null,[WHITE,scene_C_589[i32(6.0)],scene_C_589[i32(5.0)],scene_C_589[i32(4.0)]],0);
scene_t_597=0.0;
scene_end_599=(2.0 - 0.05);
return $object2926(scene_fn603,scene_fn611);
return changetype<Record2007>(0);}
function scene_fn603(scene_dt_604:f64=NaN):void{(scene_t_597 += scene_dt_604);
if(($logical2927=(scene_t_597 < f64(scene_FADE0_573)),$logical2927?scene_R_593.chance(0.8):false)){let scene_i_606:f64=scene_R_593.int(0.0,(scene_N_557 - 1.0));let scene_th_608:f64=scene_angle_553(scene_i_606,scene_t_597);
if(($logical2928=(scene_th_608 > f64(0.2)),$logical2928?(scene_th_608 < f64(1.45)):false))scene_ps_595.spawn(7.0,scene_R_593.range(0.0,shared_W_469),((((scene_i_606 + 1.0)) * scene_SH_559) + scene_R_593.range(-(2.0),2.0)),scene_R_593.range(-(8.0),8.0),-(scene_R_593.range(2.0,8.0)),Math.min(scene_R_593.range(0.5,1.0),(scene_end_599 - scene_t_597)),0.0,1.0);}
scene_ps_595.update(scene_dt_604);}
function scene_fn611(scene_p0_612:Writer=changetype<Writer>(0)):void{let scene_p_614:Writer=clipTo(scene_p0_612);let scene_open_616:Uint8Array=new Uint8Array(i32(shared_H_471)).fill(u8(1.0));
{let scene_i_618:f64=0.0;for(;(scene_i_618 < f64(scene_N_557));scene_i_618++){let scene_h_620:f64=Math.max(1.0,(((scene_SH_559 + 1.0)) * Math.abs(sin(scene_angle_553(scene_i_618,scene_t_597)))));let scene_yc_622:f64=(((scene_i_618 + 0.5)) * scene_SH_559);
{let scene_y_624:f64=Math.max(0.0,Math.ceil(((scene_yc_622 - (scene_h_620 / 2.0)) - 0.5)));for(;(scene_y_624 <= f64(Math.min((shared_H_471 - 1.0),Math.floor(((scene_yc_622 + (scene_h_620 / 2.0)) - 0.5)))));scene_y_624++)scene_open_616[i32(scene_y_624)]=u8(0.0);}}}
{const $items2929=scene_ps_595.list;for(let $i2930:i32=0;$i2930<$items2929.length;$i2930++){let scene_q_626:Particle=$items2929[$i2930];{let scene_y_628:f64=Math.floor(scene_q_626.y);let scene_k_630:f64=(scene_q_626.life / scene_q_626.max);
if(($logical2935=($logical2934=($logical2933=($logical2932=($logical2931=(scene_q_626.delay > f64(0.0)),$logical2931?true:(scene_y_628 < f64(0.0))),$logical2932?true:(scene_y_628 >= f64(shared_H_471))),$logical2933?true:!(truth(scene_open_616[i32(scene_y_628)]))),$logical2934?true:(scene_q_626.x < f64(0.0))),$logical2935?true:(scene_q_626.x >= f64(shared_W_469))))continue;
let scene_tw_632:bool=($logical2936=(((scene_q_626.seed % 1.0)) < f64(0.3)),$logical2936?(sin(((scene_t_597 * 14.0) + scene_q_626.seed)) > f64(0.0)):false);
scene_p0_612.px(scene_q_626.x,scene_y_628,(($logical2937=scene_tw_632,$logical2937?true:(scene_k_630 > f64(0.5)))?WHITE:scene_C_589[i32(5.0)]));
if(scene_tw_632){const $items2938=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i2939:i32=0;$i2939<$items2938.length;$i2939++){const $bind2940:Array<f64>=$items2938[$i2939];let scene_dx_635:f64=$bind2940[0];let scene_dy_637:f64=$bind2940[1];if(truth(scene_open_616[i32((scene_y_628 + scene_dy_637))]))scene_p_614.px((scene_q_626.x + scene_dx_635),(scene_y_628 + scene_dy_637),scene_C_589[i32(6.0)]);}}
scene_p0_612.light(scene_q_626.x,scene_y_628,scene_C_589[i32(6.0)],(((scene_tw_632?0.7:0.4)) * scene_k_630));}}}
let scene_fade_639:f64=(1.0 - clamp((((scene_t_597 - scene_FADE0_573)) / ((scene_FADE1_575 - scene_FADE0_573)))));let scene_appear_641:f64=clamp((scene_t_597 / scene_SHUT0_561));
{let scene_i_643:f64=0.0;for(;(scene_i_643 < f64(scene_N_557));scene_i_643++){let scene_th_645:f64=scene_angle_553(scene_i_643,scene_t_597);let scene_s_647:f64=sin(scene_th_645);let scene_c_649:f64=cos(scene_th_645);let scene_yc_651:f64=(((scene_i_643 + 0.5)) * scene_SH_559);
let scene_h_653:f64=Math.max(1.0,(((scene_SH_559 + 1.0)) * Math.abs(scene_s_647)));let scene_y0_655:f64=Math.max(0.0,Math.ceil(((scene_yc_651 - (scene_h_653 / 2.0)) - 0.5)));let scene_y1_657:f64=Math.min((shared_H_471 - 1.0),Math.floor(((scene_yc_651 + (scene_h_653 / 2.0)) - 0.5)));
let scene_under_659:bool=(scene_th_645 > f64((Math.PI / 2.0)));
if((scene_h_653 < f64(2.5))){let scene_k_661:f64=Math.min(scene_appear_641,scene_fade_639);
if((scene_k_661 <= f64(0.0)))continue;
let scene_yy_663:f64=round((scene_yc_651 - 0.5));
shared_rect_465(scene_p0_612,0.0,scene_yy_663,shared_W_469,1.0,((scene_k_661 > f64(0.66))?scene_C_589[i32(6.0)]:((scene_k_661 > f64(0.33))?scene_C_589[i32(4.0)]:scene_C_589[i32(2.0)])));
if(($logical2941=(scene_h_653 >= f64(1.5)),$logical2941?((scene_yy_663 + 1.0) < f64(shared_H_471)):false))shared_rect_465(scene_p0_612,0.0,(scene_yy_663 + 1.0),shared_W_469,1.0,((scene_k_661 > f64(0.5))?scene_C_589[i32(3.0)]:scene_C_589[i32(1.0)]));
{let scene_x_665:f64=0.0;for(;(scene_x_665 < f64(shared_W_469));(scene_x_665 += 2.0))scene_p0_612.light(scene_x_665,scene_yy_663,scene_C_589[i32(5.0)],(0.18 * scene_k_661));}
continue;}
let scene_lit_667:f64=(scene_under_659?0.0:scene_c_649);
{let scene_y_669:f64=scene_y0_655;for(;(scene_y_669 <= f64(scene_y1_657));scene_y_669++){let scene_r_671:f64=(scene_y_669 - scene_y0_655);let scene_last_673:bool=(scene_y_669 == scene_y1_657);let scene_v_675:f64=(scene_r_671 / Math.max(1.0,(scene_y1_657 - scene_y0_655)));let scene_f_677:f64=(scene_lit_667 * ((1.0 - (scene_v_675 * 0.8))));
let scene_col_679:f64=((scene_r_671 == 0.0)?(((scene_lit_667 > f64(0.55))?WHITE:((scene_lit_667 > f64(0.3))?scene_C_589[i32(6.0)]:((scene_lit_667 > f64(0.12))?scene_C_589[i32(4.0)]:scene_ink_591)))):((scene_r_671 == 1.0)?(((scene_lit_667 > f64(0.45))?scene_C_589[i32(5.0)]:((scene_lit_667 > f64(0.2))?scene_C_589[i32(3.0)]:scene_ink_591))):(scene_last_673?scene_ink_591:((scene_f_677 > f64(0.55))?scene_C_589[i32(3.0)]:((scene_f_677 > f64(0.35))?scene_C_589[i32(2.0)]:((scene_f_677 > f64(0.15))?scene_C_589[i32(1.0)]:scene_ink_591))))));
shared_rect_465(scene_p0_612,0.0,scene_y_669,shared_W_469,1.0,scene_col_679);
if(($logical2942=(scene_r_671 == 0.0),$logical2942?(scene_lit_667 > f64(0.12)):false)){let scene_x_681:f64=0.0;for(;(scene_x_681 < f64(shared_W_469));(scene_x_681 += 2.0))scene_p0_612.light(scene_x_681,scene_y_669,scene_C_589[i32(5.0)],(0.35 * scene_lit_667));}}}
let scene_gap_683:f64=(scene_SH_559 - scene_h_653);
if(($logical2944=($logical2943=(scene_gap_683 > f64(0.5)),$logical2943?(scene_th_645 > f64(0.12)):false),$logical2944?!(scene_under_659):false)){let scene_k_685:f64=(((0.2 + (0.45 * pow(((1.0 - (scene_gap_683 / scene_SH_559))),1.5)))) * Math.min(1.0,(scene_th_645 / 0.4)));let scene_gy_687:f64=(scene_y1_657 + 1.0);
{let scene_y_689:f64=scene_gy_687;for(;(scene_y_689 < f64(Math.min(shared_H_471,(scene_gy_687 + Math.ceil(scene_gap_683)))));scene_y_689++){let scene_v_691:f64=((((scene_y_689 - scene_gy_687) + 0.5)) / scene_gap_683);let scene_kk_693:f64=(scene_k_685 * ((1.0 - (Math.abs((scene_v_691 - 0.5)) * 1.2))));
if((scene_kk_693 > f64(0.01))){let scene_x_695:f64=0.0;for(;(scene_x_695 < f64(shared_W_469));(scene_x_695 += 1.0))(scene_p0_612.light(scene_x_695,scene_y_689,scene_C_589[i32(6.0)],scene_kk_693) , scene_p0_612.light(scene_x_695,scene_y_689,scene_C_589[i32(4.0)],(scene_kk_693 * 0.5)));}}}}
let scene_u_697:f64=((scene_t_597 < f64(scene_OPEN0_563))?clamp(((((scene_t_597 - scene_SHUT0_561) - (scene_i_643 * scene_STEP_565))) / scene_TURN_567)):clamp(((((scene_t_597 - scene_OPEN0_563) - (scene_i_643 * scene_OSTEP_569))) / scene_OTURN_571)));
if(($logical2946=($logical2945=(scene_lit_667 > f64(0.3)),$logical2945?(scene_u_697 > f64(0.05)):false),$logical2946?(scene_u_697 < f64(0.95)):false))shared_glint_467(scene_p_614,(shared_W_469 * (((scene_t_597 < f64(scene_OPEN0_563))?scene_u_697:(1.0 - scene_u_697)))),scene_y0_655,(6.0 * sin((Math.PI * scene_u_697))),(scene_u_697 * 3.0),scene_C_589[i32(6.0)],scene_C_589[i32(5.0)],1.0);}}}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record716=$object2947(1.0,2.0,4.0);
let support_B_312:Record728=$object2948(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_N_557:f64=12.0;let scene_SH_559:f64=(shared_H_471 / scene_N_557);let scene_SHUT0_561:f64=0.08;let scene_OPEN0_563:f64=1.02;let scene_STEP_565:f64=0.038;let scene_TURN_567:f64=0.42;let scene_OSTEP_569:f64=0.03;let scene_OTURN_571:f64=0.4;let scene_FADE0_573:f64=1.72;let scene_FADE1_575:f64=1.94;
function $array2918(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array2920(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2925(a0:Rng,a1:Array<f64>):Record1977{const r=new Record1977();r.v_rng=a0;r.v_sparks=a1;return r;}
function $object2926(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2007{const r=new Record2007();r.v_update=a0;r.v_draw=a1;return r;}
function $object2947(a0:f64,a1:f64,a2:f64):Record716{const r=new Record716();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object2948(a0:f64,a1:f64,a2:f64):Record728{const r=new Record728();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object2950(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record773,a12:f64,a13:f64):Record773{const r=new Record773();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array2958(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2960():Record738{const r=new Record738();return r;}
let savedFx:Record2007=changetype<Record2007>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record698();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_555(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
