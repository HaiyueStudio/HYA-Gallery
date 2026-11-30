// Native port of transitions/diamond-wipe; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record2003{v_cx:f64=NaN;v_cy:f64=NaN;v_tin:f64=NaN;v_tout:f64=NaN;v_glint:bool=false;v_spin:f64=NaN;}
class Record668{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);}
class Record2195{v0:Record2003=changetype<Record2003>(0);v1:f64=NaN;v2:f64=NaN;}
class support_Class314{v_list:Array<Record743>=changetype<Array<Record743>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record708=$object2844()){(this.v_list = []);
(this.v_ground = ($nullish2845=support_opts_320.v_ground,($nullish2845==null?(support_fn323):$nullish2845)));}
add(support_b_330:Record743=changetype<Record743>(0)):void{let support_life_332:f64=($nullish2833=support_b_330.v_life,(isNaN($nullish2833)?1.0:$nullish2833));
this.v_list.push($object2834(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record743=this.v_list[i32(support_i_344)];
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
if(($logical2837=($logical2836=(support_b_346.v_g <= f64(0.0)),$logical2836?true:(support_b_346.v_y < f64(support_floor_348))),$logical2837?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical2838=(support_b_346.v_bounce > f64(0.0)),$logical2838?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items2839=this.v_list;for(let $i2840:i32=0;$i2840<$items2839.length;$i2840++){let support_b_358:Record743=$items2839[$i2840];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array2842((($nullish2843=support_b_358.v_ramp,($nullish2843==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish2843))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record686{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record698{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record743{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record708{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical2793:bool=false;
let $logical2795:bool=false;
let $logical2796:bool=false;
let $logical2797:bool=false;
let $logical2798:bool=false;
let $logical2800:bool=false;
let $logical2801:bool=false;
let $logical2802:bool=false;
let $logical2808:bool=false;
let $logical2809:bool=false;
let $logical2812:bool=false;
let $logical2813:bool=false;
let $logical2814:bool=false;
let $logical2815:bool=false;
let $logical2816:bool=false;
let $logical2817:bool=false;
let $logical2818:bool=false;
let $logical2819:bool=false;
let $logical2820:bool=false;
let $logical2821:bool=false;
let $logical2822:bool=false;
let $logical2823:bool=false;
let $logical2824:bool=false;
let $logical2830:bool=false;
let $nullish2833:f64=NaN;
let $logical2836:bool=false;
let $logical2837:bool=false;
let $logical2838:bool=false;
let $nullish2841:Array<f64>=changetype<Array<f64>>(0);
let $nullish2843:Array<f64>=changetype<Array<f64>>(0);
let $nullish2845:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array2792(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical2793=(support_r_434 <= f64(0.0)),$logical2793?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array2794(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical2795=(shared_p_477.sn == 0.0),$logical2795?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_glint_467(shared_p_526:Writer=changetype<Writer>(0),shared_x_527:f64=NaN,shared_y_528:f64=NaN,shared_L_529:f64=NaN,shared_ang_530:f64=NaN,shared_c1_531:f64=NaN,shared_c2_532:f64=NaN,shared_a_533:f64=1.0):void{if(($logical2796=(shared_L_529 < f64(0.8)),$logical2796?true:(shared_a_533 <= f64(0.0))))return;
{let shared_i_535:f64=0.0;for(;(shared_i_535 < f64(8.0));shared_i_535++){let shared_diag_537:bool=((shared_i_535 % 2.0) == 1.0);let shared_an_539:f64=(shared_ang_530 + (((shared_i_535 * TAU)) / 8.0));let shared_len_541:f64=(shared_diag_537?(shared_L_529 * 0.42):shared_L_529);let shared_ca_543:f64=cos(shared_an_539);let shared_sa_545:f64=sin(shared_an_539);
{let shared_d_547:f64=0.0;for(;(shared_d_547 <= f64(shared_len_541));(shared_d_547 += 0.5)){let shared_u_549:f64=(shared_d_547 / shared_len_541);let shared_c_551:f64=(shared_diag_537?(((shared_u_549 < f64(0.5))?shared_c1_531:shared_c2_532)):((shared_u_549 < f64(0.3))?WHITE:((shared_u_549 < f64(0.65))?shared_c1_531:shared_c2_532)));
shared_p_526.dot((shared_x_527 + (shared_ca_543 * shared_d_547)),(shared_y_528 + (shared_sa_545 * shared_d_547)),shared_c_551,(shared_a_533 * (((shared_u_549 < f64(0.7))?1.0:(1.0 - (((shared_u_549 - 0.7)) / 0.35))))));
if(($logical2798=($logical2797=!(shared_diag_537),$logical2797?(shared_u_549 < f64(0.22)):false),$logical2798?(shared_L_529 > f64(4.0)):false))(shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) - shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) + shared_ca_543),shared_c1_531,shared_a_533) , shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) + shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) - shared_ca_543),shared_c1_531,shared_a_533));}}}}
shared_p_526.dot(shared_x_527,shared_y_528,WHITE,shared_a_533);
shared_p_526.glow(shared_x_527,shared_y_528,(4.0 + (shared_L_529 * 1.4)),shared_c1_531,(0.5 * shared_a_533));
shared_p_526.glow(shared_x_527,shared_y_528,(2.0 + (shared_L_529 * 0.5)),WHITE,(0.4 * shared_a_533));}
function scene_lattice_553(scene_seed_576:f64=NaN):Array<Record2003>|null{if(scene_cache_571.has(scene_seed_576))return (scene_cache_571.has(scene_seed_576)?scene_cache_571.get(scene_seed_576):null);
let scene_out_578:Array<Record2003>|null=[];
{let scene_j_580:f64=-(1.0);for(;(scene_j_580 <= f64((Math.ceil((shared_H_471 / ((scene_S_557 / 2.0)))) + 1.0)));scene_j_580++){let scene_i_582:f64=-(1.0);for(;(scene_i_582 <= f64((Math.ceil((shared_W_469 / scene_S_557)) + 1.0)));scene_i_582++){let scene_cx_584:f64=((scene_i_582 * scene_S_557) + ((truth(f64(i32(scene_j_580)&i32(1.0)))?(scene_S_557 / 2.0):0.0)));let scene_cy_586:f64=(((scene_j_580 * scene_S_557)) / 2.0);
if(($logical2802=($logical2801=($logical2800=((scene_cx_584 + scene_HD_559) < f64(0.0)),$logical2800?true:((scene_cy_586 + scene_HD_559) < f64(0.0))),$logical2801?true:((scene_cx_584 - scene_HD_559) > f64(shared_W_469))),$logical2802?true:((scene_cy_586 - scene_HD_559) > f64(shared_H_471))))continue;
let scene_u_588:f64=clamp((((scene_cx_584 + (0.45 * scene_cy_586))) / ((shared_W_469 + (0.45 * shared_H_471)))));let scene_jr_590:f64=rand(scene_i_582,scene_j_580,scene_seed_576);
scene_out_578!.push($object2803(scene_cx_584,scene_cy_586,(scene_IN0_563 + (((scene_IN1_565 - scene_IN0_563)) * clamp((scene_u_588 + (((scene_jr_590 - 0.5)) * 0.08))))),(scene_OUT0_567 + (((scene_OUT1_569 - scene_OUT0_567)) * clamp((scene_u_588 + (((rand(scene_i_582,scene_j_580,(scene_seed_576 + 1.0)) - 0.5)) * 0.08))))),(scene_jr_590 < f64(0.3)),(rand(scene_i_582,scene_j_580,(scene_seed_576 + 2.0)) * 3.0)));}}}
scene_cache_571.set(scene_seed_576,scene_out_578);
return scene_out_578;
return null;}
function scene_draw_555(scene_p0_596:Writer=changetype<Writer>(0),scene_t_597:f64=NaN,scene_o_598:Record668=changetype<Record668>(0)):void{let scene_C_600:Array<f64>=fit(scene_o_598.v_palette,8.0);let scene_ink_602:f64=hex(scene_o_598.v_color);let scene_p_604:Writer=clipTo(scene_p0_596);let scene_L_606:Array<Record2003>|null=scene_lattice_553(scene_o_598.v_seed);let scene_glints_608:Array<Record2195>=[];
let scene_FACE_610:Array<Array<f64>>=[[scene_C_600[i32(2.0)],scene_C_600[i32(1.0)],scene_C_600[i32(0.0)]],[scene_C_600[i32(1.0)],scene_C_600[i32(0.0)],scene_C_600[i32(0.0)]],[scene_C_600[i32(1.0)],scene_C_600[i32(0.0)],scene_C_600[i32(0.0)]],[scene_C_600[i32(0.0)],scene_C_600[i32(0.0)],scene_ink_602]];
{const $items2806=scene_L_606!;for(let $i2807:i32=0;$i2807<$items2806.length;$i2807++){let scene_d_612:Record2003=$items2806[$i2807];{let scene_ki_614:f64=(((scene_t_597 - scene_d_612.v_tin)) / scene_GROW_561);let scene_ko_616:f64=(((scene_t_597 - scene_d_612.v_tout)) / scene_GROW_561);
if(($logical2809=($logical2808=scene_d_612.v_glint,$logical2808?(scene_ko_616 > f64(0.7)):false),$logical2809?(scene_ko_616 < f64(1.5)):false))scene_glints_608.push($tuple2810(scene_d_612,(((scene_ko_616 - 0.7)) / 0.8),0.0));
if(($logical2812=(scene_ki_614 <= f64(0.0)),$logical2812?true:(scene_ko_616 >= f64(1.0))))continue;
let scene_hd_618:f64=(scene_HD_559 * (((scene_ko_616 > f64(0.0))?(1.0 - ease_inBack(scene_ko_616,2.0)):ease_outBack(Math.min(1.0,scene_ki_614),2.2))));
let scene_heat_620:f64=((scene_ko_616 > f64(0.0))?smooth(0.0,0.35,scene_ko_616):(1.0 - smooth(0.45,1.25,scene_ki_614)));
if((scene_hd_618 < f64(0.5)))continue;
let scene_settled_622:bool=(scene_heat_620 <= f64(0.0));
let scene_y0_624:f64=Math.max(0.0,Math.floor((scene_d_612.v_cy - scene_hd_618)));let scene_y1_626:f64=Math.min((shared_H_471 - 1.0),Math.ceil((scene_d_612.v_cy + scene_hd_618)));
{let scene_y_628:f64=scene_y0_624;for(;(scene_y_628 <= f64(scene_y1_626));scene_y_628++){let scene_dy_630:f64=((scene_y_628 + 0.5) - scene_d_612.v_cy);let scene_w_632:f64=(scene_hd_618 - Math.abs(scene_dy_630));
if((scene_w_632 <= f64(0.0)))continue;
let scene_x0_634:f64=Math.max(0.0,Math.ceil(((scene_d_612.v_cx - scene_w_632) - 0.5)));let scene_x1_636:f64=Math.min((shared_W_469 - 1.0),Math.floor(((scene_d_612.v_cx + scene_w_632) - 0.5)));
if((scene_x1_636 < f64(scene_x0_634)))continue;
if(scene_settled_622){shared_rect_465(scene_p0_596,scene_x0_634,scene_y_628,((scene_x1_636 - scene_x0_634) + 1.0),1.0,scene_ink_602);
continue;}
let scene_st_638:f64=((scene_heat_620 > f64(0.66))?0.0:((scene_heat_620 > f64(0.33))?1.0:2.0));
{let scene_x_640:f64=scene_x0_634;for(;(scene_x_640 <= f64(scene_x1_636));scene_x_640++){let scene_dx_642:f64=((scene_x_640 + 0.5) - scene_d_612.v_cx);let scene_e_644:f64=((scene_hd_618 - Math.abs(scene_dx_642)) - Math.abs(scene_dy_630));
let scene_q_646:f64=((((scene_dy_630 < f64(0.0))?0.0:2.0)) + (((scene_dx_642 < f64(0.0))?0.0:1.0)));let scene_vr_648:bool=($logical2813=(scene_dx_642 > f64(-(1.0))),$logical2813?(scene_dx_642 <= f64(0.0)):false);let scene_hr_650:bool=($logical2814=(scene_dy_630 > f64(-(1.0))),$logical2814?(scene_dy_630 <= f64(0.0)):false);
let scene_c_652:f64=NaN;
if((scene_e_644 < f64(1.0))){let scene_r_654:f64=[((scene_heat_620 > f64(0.5))?WHITE:scene_C_600[i32(6.0)]),((scene_heat_620 > f64(0.5))?scene_C_600[i32(6.0)]:scene_C_600[i32(5.0)]),((scene_heat_620 > f64(0.5))?scene_C_600[i32(5.0)]:scene_C_600[i32(4.0)]),((scene_heat_620 > f64(0.5))?scene_C_600[i32(4.0)]:scene_C_600[i32(3.0)])][i32(scene_q_646)];
(scene_c_652 = ((scene_heat_620 > f64(0.15))?scene_r_654:scene_ink_602));
if((scene_heat_620 > f64(0.15)))scene_p0_596.light(scene_x_640,scene_y_628,scene_C_600[i32(5.0)],((0.4 * scene_heat_620) * (((scene_q_646 == 0.0)?1.0:0.6))));}else if(($logical2816=($logical2815=(scene_e_644 < f64(2.0)),$logical2815?(scene_q_646 == 0.0):false),$logical2816?(scene_heat_620 > f64(0.4)):false))(scene_c_652 = scene_C_600[i32(5.0)]);else if(($logical2818=(($logical2817=scene_vr_648,$logical2817?true:scene_hr_650)),$logical2818?(scene_heat_620 > f64(0.3)):false)){let scene_tip_656:bool=($logical2819=scene_vr_648,$logical2819?(scene_dy_630 < f64((-(scene_hd_618) + 4.0))):false);let scene_sheen_658:bool=(Math.abs(((((((((scene_x_640 + scene_y_628) - (scene_t_597 * 260.0))) % 90.0) + 90.0)) % 90.0) - 45.0)) < f64(3.0));
(scene_c_652 = (($logical2821=scene_tip_656,$logical2821?true:(($logical2820=scene_sheen_658,$logical2820?(scene_heat_620 > f64(0.5)):false)))?WHITE:(($logical2822=scene_vr_648,$logical2822?(scene_dy_630 < f64(0.0)):false)?(((scene_heat_620 > f64(0.6))?scene_C_600[i32(6.0)]:scene_C_600[i32(5.0)])):((scene_heat_620 > f64(0.6))?scene_C_600[i32(3.0)]:scene_C_600[i32(2.0)]))));}else (scene_c_652 = ((scene_heat_620 > f64(0.15))?scene_FACE_610[i32(scene_q_646)][i32(scene_st_638)]:scene_ink_602));
scene_p0_596.px(scene_x_640,scene_y_628,scene_c_652);}}}}
if(!(scene_settled_622))scene_p_604.glow(scene_d_612.v_cx,scene_d_612.v_cy,(scene_hd_618 + 6.0),scene_C_600[i32(4.0)],(0.22 * scene_heat_620));
if(($logical2824=($logical2823=(scene_ki_614 > f64(0.6)),$logical2823?(scene_ki_614 < f64(1.8)):false),$logical2824?scene_d_612.v_glint:false))scene_glints_608.push($tuple2825(scene_d_612,(((scene_ki_614 - 0.6)) / 1.2),scene_hd_618));}}}
{const $items2827=scene_glints_608;for(let $i2828:i32=0;$i2828<$items2827.length;$i2828++){const $bind2829:Record2195=$items2827[$i2828];let scene_d_661:Record2003=$bind2829.v0;let scene_u_663:f64=$bind2829.v1;let scene_hd_665:f64=$bind2829.v2;{if(($logical2830=(scene_u_663 <= f64(0.0)),$logical2830?true:(scene_u_663 >= f64(1.0))))continue;
let scene_y_667:f64=(truth(scene_hd_665)?(scene_d_661.v_cy - scene_hd_665):scene_d_661.v_cy);
shared_glint_467(scene_p_604,scene_d_661.v_cx,scene_y_667,(9.0 * pow(sin((Math.PI * scene_u_663)),0.7)),(scene_d_661.v_spin + (scene_u_663 * 1.5)),scene_C_600[i32(6.0)],scene_C_600[i32(5.0)],1.0);}}}}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record686=$object2831(1.0,2.0,4.0);
let support_B_312:Record698=$object2832(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_S_557:f64=32.0;let scene_HD_559:f64=((scene_S_557 / 2.0) + 1.0);let scene_GROW_561:f64=0.24;let scene_IN0_563:f64=0.04;let scene_IN1_565:f64=0.66;let scene_OUT0_567:f64=1.05;let scene_OUT1_569:f64=1.56;
let scene_cache_571:Map<f64,Array<Record2003>|null>=new Map<f64,Array<Record2003>|null>();
function $array2792(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array2794(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2803(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64):Record2003{const r=new Record2003();r.v_cx=a0;r.v_cy=a1;r.v_tin=a2;r.v_tout=a3;r.v_glint=a4;r.v_spin=a5;return r;}
function $tuple2810(a0:Record2003,a1:f64,a2:f64):Record2195{const r=new Record2195();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $tuple2825(a0:Record2003,a1:f64,a2:f64):Record2195{const r=new Record2195();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $object2831(a0:f64,a1:f64,a2:f64):Record686{const r=new Record686();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object2832(a0:f64,a1:f64,a2:f64):Record698{const r=new Record698();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object2834(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record743,a12:f64,a13:f64):Record743{const r=new Record743();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array2842(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2844():Record708{const r=new Record708();return r;}

export function drawNative(time:f64):void{const o=new Record668();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];scene_draw_555(canvas,Math.min(time,2),o);}
