// Native port of transitions/pixel-dissolve; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record650{v_tin:f64=NaN;v_tout:f64=NaN;v_glint:bool=false;v_x:f64=NaN;v_y:f64=NaN;v_s:f64=NaN;v_gx:f64=NaN;v_gy:f64=NaN;v_spin:f64=NaN;v_L:f64=NaN;}
class Record766{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);}
class Record2817{v0:Record650=changetype<Record650>(0);v1:f64=NaN;v2:f64=NaN;}
class support_Class314{v_list:Array<Record841>=changetype<Array<Record841>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record806=$object3414()){(this.v_list = []);
(this.v_ground = ($nullish3415=support_opts_320.v_ground,($nullish3415==null?(support_fn323):$nullish3415)));}
add(support_b_330:Record841=changetype<Record841>(0)):void{let support_life_332:f64=($nullish3403=support_b_330.v_life,(isNaN($nullish3403)?1.0:$nullish3403));
this.v_list.push($object3404(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record841=this.v_list[i32(support_i_344)];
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
if(($logical3407=($logical3406=(support_b_346.v_g <= f64(0.0)),$logical3406?true:(support_b_346.v_y < f64(support_floor_348))),$logical3407?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3408=(support_b_346.v_bounce > f64(0.0)),$logical3408?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3409=this.v_list;for(let $i3410:i32=0;$i3410<$items3409.length;$i3410++){let support_b_358:Record841=$items3409[$i3410];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3412((($nullish3413=support_b_358.v_ramp,($nullish3413==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3413))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record784{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record796{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record841{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record806{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3350:bool=false;
let $logical3352:bool=false;
let $logical3353:bool=false;
let $logical3354:bool=false;
let $logical3355:bool=false;
let $logical3369:bool=false;
let $logical3373:f64=NaN;
let $logical3375:bool=false;
let $logical3376:bool=false;
let $logical3380:f64=NaN;
let $logical3381:bool=false;
let $logical3382:bool=false;
let $logical3385:bool=false;
let $logical3389:f64=NaN;
let $logical3390:bool=false;
let $logical3391:f64=NaN;
let $logical3392:bool=false;
let $logical3395:bool=false;
let $logical3396:bool=false;
let $logical3400:bool=false;
let $nullish3403:f64=NaN;
let $logical3406:bool=false;
let $logical3407:bool=false;
let $logical3408:bool=false;
let $nullish3411:Array<f64>=changetype<Array<f64>>(0);
let $nullish3413:Array<f64>=changetype<Array<f64>>(0);
let $nullish3415:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_out_605:Float32Array=changetype<Float32Array>(0);
let scene_v_603:Array<f64>=changetype<Array<f64>>(0);
let scene_uout_644:Float32Array=changetype<Float32Array>(0);
let scene_uin_637:Float32Array=changetype<Float32Array>(0);
let scene_at_628:((a0:Record650,a1:f64)=>f64)=changetype<((a0:Record650,a1:f64)=>f64)>(0);
let scene_blocks_580:Array<Record650>|null=null;
let scene_seed_578:f64=NaN;
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3349(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3350=(support_r_434 <= f64(0.0)),$logical3350?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3351(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical3352=(shared_p_477.sn == 0.0),$logical3352?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_glint_467(shared_p_526:Writer=changetype<Writer>(0),shared_x_527:f64=NaN,shared_y_528:f64=NaN,shared_L_529:f64=NaN,shared_ang_530:f64=NaN,shared_c1_531:f64=NaN,shared_c2_532:f64=NaN,shared_a_533:f64=1.0):void{if(($logical3353=(shared_L_529 < f64(0.8)),$logical3353?true:(shared_a_533 <= f64(0.0))))return;
{let shared_i_535:f64=0.0;for(;(shared_i_535 < f64(8.0));shared_i_535++){let shared_diag_537:bool=((shared_i_535 % 2.0) == 1.0);let shared_an_539:f64=(shared_ang_530 + (((shared_i_535 * TAU)) / 8.0));let shared_len_541:f64=(shared_diag_537?(shared_L_529 * 0.42):shared_L_529);let shared_ca_543:f64=cos(shared_an_539);let shared_sa_545:f64=sin(shared_an_539);
{let shared_d_547:f64=0.0;for(;(shared_d_547 <= f64(shared_len_541));(shared_d_547 += 0.5)){let shared_u_549:f64=(shared_d_547 / shared_len_541);let shared_c_551:f64=(shared_diag_537?(((shared_u_549 < f64(0.5))?shared_c1_531:shared_c2_532)):((shared_u_549 < f64(0.3))?WHITE:((shared_u_549 < f64(0.65))?shared_c1_531:shared_c2_532)));
shared_p_526.dot((shared_x_527 + (shared_ca_543 * shared_d_547)),(shared_y_528 + (shared_sa_545 * shared_d_547)),shared_c_551,(shared_a_533 * (((shared_u_549 < f64(0.7))?1.0:(1.0 - (((shared_u_549 - 0.7)) / 0.35))))));
if(($logical3355=($logical3354=!(shared_diag_537),$logical3354?(shared_u_549 < f64(0.22)):false),$logical3355?(shared_L_529 > f64(4.0)):false))(shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) - shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) + shared_ca_543),shared_c1_531,shared_a_533) , shared_p_526.dot(((shared_x_527 + (shared_ca_543 * shared_d_547)) + shared_sa_545),((shared_y_528 + (shared_sa_545 * shared_d_547)) - shared_ca_543),shared_c1_531,shared_a_533));}}}}
shared_p_526.dot(shared_x_527,shared_y_528,WHITE,shared_a_533);
shared_p_526.glow(shared_x_527,shared_y_528,(4.0 + (shared_L_529 * 1.4)),shared_c1_531,(0.5 * shared_a_533));
shared_p_526.glow(shared_x_527,shared_y_528,(2.0 + (shared_L_529 * 0.5)),WHITE,(0.4 * shared_a_533));}
function scene_layout_553($arg0:f64=NaN):Array<Record650>|null{scene_seed_578=$arg0;if(scene_cache_573.has(scene_seed_578))return (scene_cache_573.has(scene_seed_578)?scene_cache_573.get(scene_seed_578):null);
scene_blocks_580=[];
{let scene_cy_582:f64=0.0;for(;(scene_cy_582 < f64((shared_H_471 / scene_CELL_571)));scene_cy_582++){let scene_cx_584:f64=0.0;for(;(scene_cx_584 < f64((shared_W_469 / scene_CELL_571)));scene_cx_584++){let scene_h_586:f64=rand(scene_cx_584,scene_cy_582,scene_seed_578);let scene_n_588:f64=((scene_h_586 < f64(0.32))?1.0:((scene_h_586 < f64(0.74))?2.0:4.0));let scene_s_590:f64=(scene_CELL_571 / scene_n_588);
{let scene_j_592:f64=0.0;for(;(scene_j_592 < f64(scene_n_588));scene_j_592++){let scene_i_594:f64=0.0;for(;(scene_i_594 < f64(scene_n_588));scene_i_594++)scene_blocks_580!.push($object3357(((scene_cx_584 * scene_CELL_571) + (scene_i_594 * scene_s_590)),((scene_cy_582 * scene_CELL_571) + (scene_j_592 * scene_s_590)),scene_s_590));}}}}}
let scene_rank_596:((a0:((a0:Record650,a1:f64,a2:Array<Record650>|null)=>f64))=>Float32Array)=scene_fn600;
scene_at_628=scene_fn633;
scene_uin_637=scene_rank_596(scene_fn641);
scene_uout_644=scene_rank_596(scene_fn648);
$array3359(scene_blocks_580,scene_fn654);
scene_cache_573.set(scene_seed_578,scene_blocks_580);
return scene_blocks_580;
return null;}
function scene_fn600(scene_key_601:((a0:Record650,a1:f64,a2:Array<Record650>|null)=>f64)=changetype<((a0:Record650,a1:f64,a2:Array<Record650>|null)=>f64)>(0)):Float32Array{scene_v_603=$array3361(scene_blocks_580,scene_key_601);scene_out_605=new Float32Array(i32(scene_v_603.length));
$array3365($sort3367($array3368(scene_v_603,scene_fn610),scene_fn617),scene_fn624);
return scene_out_605;
return changetype<Float32Array>(0);}
function scene_fn610(scene___611:f64=NaN,scene_i_612:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return scene_i_612;
return NaN;}
function scene_fn617(scene_a_618:f64=NaN,scene_b_619:f64=NaN):f64{return (scene_v_603[i32(scene_a_618)] - scene_v_603[i32(scene_b_619)]);
return NaN;}
function scene_fn624(scene_i_625:f64=NaN,scene_k_626:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return (scene_out_605[i32(scene_i_625)]=f32((scene_k_626 / ((scene_v_603.length - 1.0)))));
return NaN;}
function scene_fn633(scene_b_634:Record650=changetype<Record650>(0),scene_sd_635:f64=NaN):f64{return fbm((((scene_b_634.v_x + (scene_b_634.v_s / 2.0))) / 64.0),(((scene_b_634.v_y + (scene_b_634.v_s / 2.0))) / 64.0),scene_sd_635,3.0);
return NaN;}
function scene_fn641(scene_b_642:Record650=changetype<Record650>(0),$arg1:f64=NaN,$arg2:Array<Record650>|null=null):f64{return ((scene_at_628(scene_b_642,scene_seed_578) + (0.22 * rand(scene_b_642.v_x,scene_b_642.v_y,(scene_seed_578 + 1.0)))) + (((scene_b_642.v_s == 20.0)?0.12:((scene_b_642.v_s == 5.0)?-(0.08):0.0))));
return NaN;}
function scene_fn648(scene_b_649:Record650=changetype<Record650>(0),$arg1:f64=NaN,$arg2:Array<Record650>|null=null):f64{return ((scene_at_628(scene_b_649,(scene_seed_578 + 7.0)) + (0.22 * rand(scene_b_649.v_x,scene_b_649.v_y,(scene_seed_578 + 2.0)))) + (((scene_b_649.v_s == 20.0)?-(0.14):((scene_b_649.v_s == 5.0)?0.1:0.0))));
return NaN;}
function scene_fn654(scene_b_655:Record650=changetype<Record650>(0),scene_i_656:f64=NaN,$arg2:Array<Record650>|null=null):void{(scene_b_655.v_tin = (scene_IN0_563 + (scene_uin_637[i32(scene_i_656)] * ((scene_IN1_565 - scene_IN0_563)))));
(scene_b_655.v_tout = (scene_OUT0_567 + (scene_uout_644[i32(scene_i_656)] * ((scene_OUT1_569 - scene_OUT0_567)))));
(scene_b_655.v_glint = (rand(scene_b_655.v_x,scene_b_655.v_y,(scene_seed_578 + 3.0)) < f64((((scene_b_655.v_s >= f64(10.0))?0.32:0.1)))));
(scene_b_655.v_gx = (scene_b_655.v_x + (((rand(scene_b_655.v_x,scene_b_655.v_y,(scene_seed_578 + 4.0)) < f64(0.5))?0.0:scene_b_655.v_s))));
(scene_b_655.v_gy = (scene_b_655.v_y + (((rand(scene_b_655.v_x,scene_b_655.v_y,(scene_seed_578 + 5.0)) < f64(0.5))?0.0:scene_b_655.v_s))));
(scene_b_655.v_spin = (((rand(scene_b_655.v_x,scene_b_655.v_y,(scene_seed_578 + 6.0)) - 0.5)) * 3.0));
(scene_b_655.v_L = (($logical3369=(scene_b_655.v_s == 20.0),$logical3369?(rand(scene_b_655.v_x,scene_b_655.v_y,(scene_seed_578 + 8.0)) < f64(0.45)):false)?(9.0 + (6.0 * rand(scene_b_655.v_x,scene_b_655.v_y,(scene_seed_578 + 9.0)))):(2.5 + (scene_b_655.v_s * 0.32))));}
function scene_mote_555(scene_p_664:Writer=changetype<Writer>(0),scene_x_665:f64=NaN,scene_y_666:f64=NaN,scene_c_667:f64=NaN,scene_cross_668:bool=false):void{scene_p_664.px(scene_x_665,scene_y_666,scene_c_667);
if(scene_cross_668){const $items3370=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i3371:i32=0;$i3371<$items3370.length;$i3371++){const $bind3372:Array<f64>=$items3370[$i3371];let scene_dx_671:f64=$bind3372[0];let scene_dy_673:f64=$bind3372[1];scene_p_664.px((scene_x_665 + scene_dx_671),(scene_y_666 + scene_dy_673),scene_c_667);}}}
function scene_square_557(scene_p_682:Writer=changetype<Writer>(0),scene_x_683:f64=NaN,scene_y_684:f64=NaN,scene_s_685:f64=NaN,scene_fill_686:f64=NaN,scene_rim_687:f64=NaN):void{let scene_X_689:f64=round(scene_x_683);let scene_Y_691:f64=round(scene_y_684);let scene_S_693:f64=Math.max(1.0,round(scene_s_685));
if(truth(scene_fill_686))shared_rect_465(scene_p_682,scene_X_689,scene_Y_691,scene_S_693,scene_S_693,scene_fill_686);
if(($logical3373=scene_rim_687,truth($logical3373)?(scene_S_693 > f64(2.0)):false))(((shared_rect_465(scene_p_682,scene_X_689,scene_Y_691,scene_S_693,1.0,scene_rim_687) , shared_rect_465(scene_p_682,scene_X_689,((scene_Y_691 + scene_S_693) - 1.0),scene_S_693,1.0,scene_rim_687)) , shared_rect_465(scene_p_682,scene_X_689,scene_Y_691,1.0,scene_S_693,scene_rim_687)) , shared_rect_465(scene_p_682,((scene_X_689 + scene_S_693) - 1.0),scene_Y_691,1.0,scene_S_693,scene_rim_687));}
function scene_draw_559(scene_p0_699:Writer=changetype<Writer>(0),scene_t_700:f64=NaN,scene_o_701:Record766=changetype<Record766>(0)):void{let scene_C_703:Array<f64>=fit(scene_o_701.v_palette,8.0);let scene_ink_705:f64=hex(scene_o_701.v_color);let scene_p_707:Writer=clipTo(scene_p0_699);let scene_blocks_709:Array<Record650>|null=scene_layout_553(scene_o_701.v_seed);let scene_glints_711:Array<Record2817>=[];let scene_frame_713:f64=Math.floor((scene_t_700 * 15.0));
{let scene_n_715:f64=0.0;for(;(scene_n_715 < f64(scene_blocks_709!.length));scene_n_715++){let scene_b_717:Record650=scene_blocks_709![i32(scene_n_715)];let scene_ki_719:f64=(((scene_t_700 - scene_b_717.v_tin)) / scene_P_561);let scene_ko_721:f64=(((scene_t_700 - scene_b_717.v_tout)) / scene_P_561);const $bind3374:Record650=scene_b_717;let scene_x_724:f64=$bind3374.v_x;let scene_y_726:f64=$bind3374.v_y;let scene_s_728:f64=$bind3374.v_s;let scene_cx_730:f64=(scene_x_724 + (scene_s_728 / 2.0));let scene_cy_732:f64=(scene_y_726 + (scene_s_728 / 2.0));
if(($logical3375=(scene_ki_719 < f64(0.0)),$logical3375?true:(scene_ko_721 >= f64(1.6))))continue;
if((scene_ko_721 < f64(0.0))){if((scene_ki_719 >= f64(1.0)))scene_square_557(scene_p0_699,scene_x_724,scene_y_726,scene_s_728,scene_ink_705,NaN);else {let scene_g_734:f64=((scene_ki_719 < f64(0.35))?(0.35 + (0.65 * ease_outBack((scene_ki_719 / 0.35)))):1.0);let scene_h_736:f64=(scene_s_728 * scene_g_734);
let scene_rim_738:f64=((scene_ki_719 < f64(0.45))?WHITE:((scene_ki_719 < f64(0.6))?scene_C_703[i32(6.0)]:((scene_ki_719 < f64(0.75))?scene_C_703[i32(5.0)]:((scene_ki_719 < f64(0.9))?scene_C_703[i32(4.0)]:scene_C_703[i32(3.0)]))));
scene_square_557(scene_p_707,(scene_cx_730 - (scene_h_736 / 2.0)),(scene_cy_732 - (scene_h_736 / 2.0)),scene_h_736,((scene_ki_719 > f64(0.2))?scene_ink_705:0.0),scene_rim_738);
if(($logical3376=(scene_ki_719 < f64(0.3)),$logical3376?(scene_s_728 >= f64(10.0)):false)){const $items3377=[[0.0,0.0],[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i3378:i32=0;$i3378<$items3377.length;$i3378++){const $bind3379:Array<f64>=$items3377[$i3378];let scene_dx_741:f64=$bind3379[0];let scene_dy_743:f64=$bind3379[1];scene_p_707.px(((scene_cx_730 - 0.5) + scene_dx_741),((scene_cy_732 - 0.5) + scene_dy_743),(truth(($logical3380=scene_dx_741,truth($logical3380)?$logical3380:scene_dy_743))?scene_C_703[i32(6.0)]:WHITE));}}
scene_p_707.glow(scene_cx_730,scene_cy_732,((scene_s_728 * 0.8) + 4.0),scene_C_703[i32(5.0)],(0.45 * ((1.0 - scene_ki_719))));}
if(($logical3382=($logical3381=scene_b_717.v_glint,$logical3381?(scene_ki_719 > f64(0.15)):false),$logical3382?(scene_ki_719 < f64(1.6)):false))scene_glints_711.push($tuple3383(scene_b_717,(((scene_ki_719 - 0.15)) / 1.45),1.0));
if(($logical3385=(scene_ki_719 < f64(1.4)),$logical3385?(rand(scene_frame_713,scene_n_715,9.0) < f64(0.35)):false))scene_mote_555(scene_p_707,((scene_x_724 + (rand(scene_frame_713,scene_n_715,10.0) * ((scene_s_728 + 6.0)))) - 3.0),((scene_y_726 + (rand(scene_frame_713,scene_n_715,11.0) * ((scene_s_728 + 6.0)))) - 3.0),((rand(scene_frame_713,scene_n_715,12.0) < f64(0.5))?WHITE:scene_C_703[i32(6.0)]),(rand(scene_frame_713,scene_n_715,17.0) < f64(0.25)));}else {if((scene_ko_721 < f64(0.35))){let scene_q_745:f64=(scene_ko_721 / 0.35);
scene_square_557(scene_p0_699,scene_x_724,scene_y_726,scene_s_728,scene_ink_705,((scene_q_745 < f64(0.4))?scene_C_703[i32(4.0)]:((scene_q_745 < f64(0.75))?scene_C_703[i32(5.0)]:scene_C_703[i32(6.0)])));
scene_p_707.glow(scene_cx_730,scene_cy_732,((scene_s_728 * 0.8) + 3.0),scene_C_703[i32(4.0)],(0.35 * scene_q_745));}else if((scene_ko_721 < f64(0.75))){let scene_q_747:f64=(((scene_ko_721 - 0.35)) / 0.4);let scene_h_749:f64=(scene_s_728 * ((1.0 - (ease_inQuad(scene_q_747) * 0.85))));
scene_square_557(scene_p_707,(scene_cx_730 - (scene_h_749 / 2.0)),(scene_cy_732 - (scene_h_749 / 2.0)),scene_h_749,0.0,((scene_q_747 < f64(0.5))?WHITE:scene_C_703[i32(6.0)]));
scene_p_707.glow(scene_cx_730,scene_cy_732,((scene_s_728 * 0.8) + 4.0),scene_C_703[i32(5.0)],(0.45 * ((1.0 - (scene_q_747 * 0.5)))));}else if((scene_ko_721 < f64(1.0))){let scene_q_751:f64=(((scene_ko_721 - 0.75)) / 0.25);
{const $items3386=[[0.0,0.0],[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i3387:i32=0;$i3387<$items3386.length;$i3387++){const $bind3388:Array<f64>=$items3386[$i3387];let scene_dx_754:f64=$bind3388[0];let scene_dy_756:f64=$bind3388[1];if(($logical3390=!(truth((($logical3389=scene_dx_754,truth($logical3389)?$logical3389:scene_dy_756)))),$logical3390?true:(scene_q_751 < f64(0.5))))scene_p_707.px(((scene_cx_730 - 0.5) + scene_dx_754),((scene_cy_732 - 0.5) + scene_dy_756),(truth(($logical3391=scene_dx_754,truth($logical3391)?$logical3391:scene_dy_756))?scene_C_703[i32(6.0)]:WHITE));}}
scene_p_707.glow(scene_cx_730,scene_cy_732,((scene_s_728 * 0.5) + 3.0),scene_C_703[i32(5.0)],(0.35 * ((1.0 - scene_q_751))));}
if(($logical3392=scene_b_717.v_glint,$logical3392?(scene_ko_721 > f64(0.3)):false))scene_glints_711.push($tuple3393(scene_b_717,(((scene_ko_721 - 0.3)) / 1.3),-(1.0)));
if(($logical3396=($logical3395=(scene_ko_721 > f64(0.3)),$logical3395?(scene_ko_721 < f64(1.5)):false),$logical3396?(rand(scene_frame_713,scene_n_715,13.0) < f64(0.3)):false))scene_mote_555(scene_p_707,((scene_x_724 + (rand(scene_frame_713,scene_n_715,14.0) * ((scene_s_728 + 6.0)))) - 3.0),((scene_y_726 + (rand(scene_frame_713,scene_n_715,15.0) * ((scene_s_728 + 6.0)))) - 3.0),((rand(scene_frame_713,scene_n_715,16.0) < f64(0.5))?WHITE:scene_C_703[i32(6.0)]),(rand(scene_frame_713,scene_n_715,18.0) < f64(0.25)));}}}
{const $items3397=scene_glints_711;for(let $i3398:i32=0;$i3398<$items3397.length;$i3398++){const $bind3399:Record2817=$items3397[$i3398];let scene_b_759:Record650=$bind3399.v0;let scene_u_761:f64=$bind3399.v1;let scene_dir_763:f64=$bind3399.v2;{if(($logical3400=(scene_u_761 <= f64(0.0)),$logical3400?true:(scene_u_761 >= f64(1.0))))continue;
let scene_L_765:f64=(scene_b_759.v_L * pow(sin((Math.PI * scene_u_761)),0.7));
shared_glint_467(scene_p_707,scene_b_759.v_gx,scene_b_759.v_gy,scene_L_765,(((scene_b_759.v_spin * scene_u_761) * scene_dir_763) + 0.4),scene_C_703[i32(5.0)],scene_C_703[i32(4.0)],1.0);
if((scene_b_759.v_L > f64(8.0)))scene_p_707.glow(scene_b_759.v_gx,scene_b_759.v_gy,(18.0 + scene_L_765),scene_C_703[i32(5.0)],(0.25 * sin((Math.PI * scene_u_761))));}}}}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record784=$object3401(1.0,2.0,4.0);
let support_B_312:Record796=$object3402(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_P_561:f64=0.17;let scene_IN0_563:f64=0.04;let scene_IN1_565:f64=0.8;let scene_OUT0_567:f64=1.12;let scene_OUT1_569:f64=1.85;let scene_CELL_571:f64=20.0;
let scene_cache_573:Map<f64,Array<Record650>|null>=new Map<f64,Array<Record650>|null>();
function $array3349(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3351(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3357(a0:f64,a1:f64,a2:f64):Record650{const r=new Record650();r.v_x=a0;r.v_y=a1;r.v_s=a2;return r;}
function $array3359(a:Array<Record650>|null,cb:((a0:Record650,a1:f64,a2:Array<Record650>|null)=>void)):void{for(let i:i32=0;i<a!.length;i++)cb(a![i],f64(i),a);}
function $array3361(a:Array<Record650>|null,cb:((a0:Record650,a1:f64,a2:Array<Record650>|null)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a!.length;i++)out.push(cb(a![i],f64(i),a));return out;}
function $array3362(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $sort3363(a:Array<f64>,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const tmp=new Array<f64>(a.length);for(let w:i32=1;w<a.length;w*=2)for(let lo:i32=0;lo<a.length;lo+=2*w){const mid=min(lo+w,a.length),hi=min(lo+2*w,a.length);let i=lo,j=mid,k=lo;while(i<mid||j<hi){if(j>=hi||(i<mid&&cb(a[i],a[j])<=0))tmp[k++]=a[i++];else tmp[k++]=a[j++];}for(let p=lo;p<hi;p++)a[p]=tmp[p];}return a;}
function $array3364(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array3365(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array3366(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $sort3367(a:Array<f64>,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const tmp=new Array<f64>(a.length);for(let w:i32=1;w<a.length;w*=2)for(let lo:i32=0;lo<a.length;lo+=2*w){const mid=min(lo+w,a.length),hi=min(lo+2*w,a.length);let i=lo,j=mid,k=lo;while(i<mid||j<hi){if(j>=hi||(i<mid&&cb(a[i],a[j])<=0))tmp[k++]=a[i++];else tmp[k++]=a[j++];}for(let p=lo;p<hi;p++)a[p]=tmp[p];}return a;}
function $array3368(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $tuple3383(a0:Record650,a1:f64,a2:f64):Record2817{const r=new Record2817();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $tuple3393(a0:Record650,a1:f64,a2:f64):Record2817{const r=new Record2817();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $object3401(a0:f64,a1:f64,a2:f64):Record784{const r=new Record784();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3402(a0:f64,a1:f64,a2:f64):Record796{const r=new Record796();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3404(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record841,a12:f64,a13:f64):Record841{const r=new Record841();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3412(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3414():Record806{const r=new Record806();return r;}

export function drawNative(time:f64):void{const o=new Record766();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];scene_draw_559(canvas,Math.min(time,2.2),o);}
