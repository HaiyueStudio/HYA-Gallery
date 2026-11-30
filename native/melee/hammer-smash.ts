// Native port of melee/hammer-smash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record504{v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_k:f64=NaN;v_sy:f64=NaN;v_R:f64=NaN;v_dir:f64=NaN;v_a0:f64=NaN;}
class Record597{v_light:f64=NaN;v_shade:f64=NaN;v_body:f64=NaN;v_dust:f64=NaN;v_dark:f64=NaN;}
class Record596{v_s:f64=NaN;v_life:f64=NaN;v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_max:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_dusted:bool=false;}
class Record2709{v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_at:f64=NaN;v_fork:bool=false;}
class Record975{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record2897{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2914{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3001{v_a:f64=NaN;v_L:f64=NaN;}
class Record3452{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record596>=changetype<Array<Record596>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record2914=$object5281()){(this.v_list = []);
(this.v_ground = ($nullish5282=support_opts_320.v_ground,($nullish5282==null?(support_fn323):$nullish5282)));}
add(support_b_330:Record596=changetype<Record596>(0)):void{let support_life_332:f64=($nullish5270=support_b_330.v_life,(isNaN($nullish5270)?1.0:$nullish5270));
this.v_list.push($object5271(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record596=this.v_list[i32(support_i_344)];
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
if(($logical5274=($logical5273=(support_b_346.v_g <= f64(0.0)),$logical5273?true:(support_b_346.v_y < f64(support_floor_348))),$logical5274?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical5275=(support_b_346.v_bounce > f64(0.0)),$logical5275?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items5276=this.v_list;for(let $i5277:i32=0;$i5277<$items5276.length;$i5277++){let support_b_358:Record596=$items5276[$i5277];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array5279((($nullish5280=support_b_358.v_ramp,($nullish5280==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish5280))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record993{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1005{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5208:bool=false;
let $logical5212:bool=false;
let $logical5213:f64=NaN;
let $logical5215:bool=false;
let $logical5217:bool=false;
let $logical5218:bool=false;
let $logical5224:bool=false;
let $logical5231:bool=false;
let $logical5236:bool=false;
let $logical5237:bool=false;
let $logical5238:bool=false;
let $callspread5242:Array<f64>=changetype<Array<f64>>(0);
let $logical5244:bool=false;
let $logical5245:bool=false;
let $logical5248:bool=false;
let $logical5249:bool=false;
let $logical5250:bool=false;
let $logical5251:Record596=changetype<Record596>(0);
let $logical5254:bool=false;
let $logical5255:bool=false;
let $logical5258:bool=false;
let $logical5265:bool=false;
let $logical5266:bool=false;
let $nullish5270:f64=NaN;
let $logical5273:bool=false;
let $logical5274:bool=false;
let $logical5275:bool=false;
let $nullish5278:Array<f64>=changetype<Array<f64>>(0);
let $nullish5280:Array<f64>=changetype<Array<f64>>(0);
let $nullish5282:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_926:f64=NaN;
let scene_th_924:f64=NaN;
let scene_r_922:f64=NaN;
let scene_d_920:f64=NaN;
let scene_fade_896:f64=NaN;
let scene_q_894:f64=NaN;
let scene_p_892:Writer=changetype<Writer>(0);
let scene_len_779:f64=NaN;
let scene_after_773:f64=NaN;
let scene_U_771:f64=NaN;
let scene_wedge_763:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);
let scene_Rm_761:f64=NaN;
let scene_hit_759:bool=false;
let scene_t_757:f64=NaN;
let scene_rays_748:Array<Record3001>=changetype<Array<Record3001>>(0);
let scene_lines_746:Array<Record2709>=changetype<Array<Record2709>>(0);
let scene_X_744:f64=NaN;
let scene_HW_741:f64=NaN;
let scene_U1_739:f64=NaN;
let scene_A_737:Record504=changetype<Record504>(0);
let scene_lights_735:Lights=changetype<Lights>(0);
let scene_chips_733:support_Class314=changetype<support_Class314>(0);
let scene_bits_731:support_Class314=changetype<support_Class314>(0);
let scene_ps_729:Particles=changetype<Particles>(0);
let scene_st_722:Record597=changetype<Record597>(0);
let scene_R_720:Rng=changetype<Rng>(0);
let scene_n_718:f64=NaN;
let scene_C_716:Array<f64>=changetype<Array<f64>>(0);
let shared_ly_611:f64=NaN;
let shared_lx_609:f64=NaN;
let shared_fade_607:f64=NaN;
let shared_r_605:f64=NaN;
let shared_st_603:Record597=changetype<Record597>(0);
let shared_b_602:Record596=changetype<Record596>(0);
let shared_rIn_566:f64=NaN;
let shared_pad_552:f64=NaN;
let shared_half_551:f64=NaN;
let shared_fn_550:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_548:f64=NaN;
let shared_u0_547:f64=NaN;
let shared_s_546:Record504=changetype<Record504>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array5207(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical5208=(support_r_434 <= f64(0.0)),$logical5208?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array5209(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn483(shared_o_484:Record504=changetype<Record504>(0)):Record504{return ($object5210(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_484));
return changetype<Record504>(0);}
function shared_onSwing_465(shared_s_491:Record504=changetype<Record504>(0),shared_r_492:f64=NaN,shared_u_493:f64=NaN):Array<f64>{let shared_a_495:f64=(shared_s_491.v_a0 + (shared_s_491.v_dir * shared_u_493));let shared_lx_497:f64=(cos(shared_a_495) * shared_r_492);let shared_ly_499:f64=(((sin(shared_a_495) * shared_r_492) * shared_s_491.v_sy) - (shared_s_491.v_k * ((shared_s_491.v_R - shared_r_492))));let shared_c_501:f64=cos(shared_s_491.v_rot);let shared_n_503:f64=sin(shared_s_491.v_rot);
return [((shared_s_491.v_cx + (shared_lx_497 * shared_c_501)) - (shared_ly_499 * shared_n_503)),((shared_s_491.v_cy + (shared_lx_497 * shared_n_503)) + (shared_ly_499 * shared_c_501))];
return changetype<Array<f64>>(0);}
function shared_plane_467(shared_s_510:Record504=changetype<Record504>(0),shared_x_511:f64=NaN,shared_y_512:f64=NaN):Array<f64>{let shared_c_514:f64=cos(shared_s_510.v_rot);let shared_n_516:f64=sin(shared_s_510.v_rot);let shared_dx_518:f64=(shared_x_511 - shared_s_510.v_cx);let shared_dy_520:f64=(shared_y_512 - shared_s_510.v_cy);let shared_lx_522:f64=((shared_dx_518 * shared_c_514) + (shared_dy_520 * shared_n_516));let shared_ly_524:f64=((-(shared_dx_518) * shared_n_516) + (shared_dy_520 * shared_c_514));
if(!(truth(shared_s_510.v_k)))return [hypot(shared_lx_522,(shared_ly_524 / shared_s_510.v_sy)),atan2((shared_ly_524 / shared_s_510.v_sy),shared_lx_522)];
let shared_m_526:f64=(shared_ly_524 + (shared_s_510.v_k * shared_s_510.v_R));let shared_A_528:f64=((shared_s_510.v_sy * shared_s_510.v_sy) - (shared_s_510.v_k * shared_s_510.v_k));let shared_B_530:f64=((2.0 * shared_m_526) * shared_s_510.v_k);let shared_Cc_532:f64=((((shared_lx_522 * shared_lx_522) * shared_s_510.v_sy) * shared_s_510.v_sy) + (shared_m_526 * shared_m_526));
let shared_r_534:f64=(((-(shared_B_530) + Math.sqrt(((shared_B_530 * shared_B_530) + ((4.0 * shared_A_528) * shared_Cc_532))))) / ((2.0 * shared_A_528)));
return [shared_r_534,atan2((((shared_m_526 - (shared_s_510.v_k * shared_r_534))) / shared_s_510.v_sy),shared_lx_522)];
return changetype<Array<f64>>(0);}
function shared_smear_469(shared_p_545:Writer=changetype<Writer>(0),$arg1:Record504=changetype<Record504>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_549:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_546=$arg1;shared_u0_547=$arg2;shared_u1_548=$arg3;shared_fn_550=$arg5;shared_half_551=$arg6;shared_pad_552=$arg7;if(((shared_u1_548 - shared_u0_547) < f64(0.005)))return;
let shared_c_554:f64=cos(shared_s_546.v_rot);let shared_n_556:f64=sin(shared_s_546.v_rot);let shared_A_558:f64=((shared_s_546.v_R + shared_pad_552) + 1.0);let shared_Bn_560:f64=((shared_A_558 * shared_s_546.v_sy) + (shared_s_546.v_k * ((shared_wMax_549 + 2.0))));
let shared_hx_562:f64=(hypot((shared_A_558 * shared_c_554),(shared_Bn_560 * shared_n_556)) + 1.0);let shared_hy_564:f64=(hypot((shared_A_558 * shared_n_556),(shared_Bn_560 * shared_c_554)) + 1.0);shared_rIn_566=((shared_s_546.v_R - shared_wMax_549) - 1.0);
let shared_over_568:f64=(((Math.abs(shared_n_556) * shared_A_558) + (shared_s_546.v_k * ((shared_wMax_549 + 2.0)))) + 2.0);let shared_y0_570:f64=((shared_half_551 > f64(0.0))?(shared_s_546.v_cy - shared_over_568):(shared_s_546.v_cy - shared_hy_564));let shared_y1_572:f64=((shared_half_551 < f64(0.0))?(shared_s_546.v_cy + shared_over_568):(shared_s_546.v_cy + shared_hy_564));
shared_p_545.shade((shared_s_546.v_cx - shared_hx_562),shared_y0_570,(shared_s_546.v_cx + shared_hx_562),shared_y1_572,shared_fn578);}
function shared_fn578(shared_x_579:f64=NaN,shared_y_580:f64=NaN,shared_out_581:PaintValue=changetype<PaintValue>(0)):f64{const $bind5211:Array<f64>=shared_plane_467(shared_s_546,shared_x_579,shared_y_580);let shared_r_584:f64=$bind5211[0];let shared_a_586:f64=$bind5211[1];
if(($logical5212=(shared_r_584 > f64((shared_s_546.v_R + shared_pad_552))),$logical5212?true:(shared_r_584 < f64(shared_rIn_566))))return NaN;
if(($logical5213=shared_half_551,truth($logical5213)?((((sin(shared_a_586) < f64(0.0))?-(1.0):1.0)) != shared_half_551):false))return NaN;
let shared_u_588:f64=(((shared_s_546.v_dir * ((shared_a_586 - shared_s_546.v_a0)))) % TAU);
if((shared_u_588 < f64(0.0)))(shared_u_588 += TAU);
while((shared_u_588 < f64(shared_u0_547)))(shared_u_588 += TAU);
if((shared_u_588 > f64(shared_u1_548)))return NaN;
return shared_fn_550(shared_u_588,shared_r_584,shared_out_581,shared_a_586);
return NaN;}
function shared_stone_471(shared_c_593:f64=NaN):Record597{(shared_c_593 = hex(shared_c_593));
return $object5214(mix(scale(shared_c_593,1.35),WHITE,0.08),shared_c_593,scale(shared_c_593,0.64),mix(scale(shared_c_593,1.2),rgb(150.0,140.0,150.0),0.3),scale(shared_c_593,0.42));
return changetype<Record597>(0);}
function shared_rock_473(shared_p_601:Writer=changetype<Writer>(0),$arg1:Record596=changetype<Record596>(0),$arg2:Record597=changetype<Record597>(0)):void{shared_b_602=$arg1;shared_st_603=$arg2;shared_r_605=(0.6 + (shared_b_602.v_s * 0.75));shared_fade_607=Math.min(1.0,(shared_b_602.v_life / 0.5));shared_lx_609=((cos(shared_b_602.v_a) * shared_r_605) * 0.4);shared_ly_611=((sin(shared_b_602.v_a) * shared_r_605) * 0.4);
shared_p_601.shade(((shared_b_602.v_x - shared_r_605) - 1.0),((shared_b_602.v_y - shared_r_605) - 1.0),((shared_b_602.v_x + shared_r_605) + 1.0),((shared_b_602.v_y + shared_r_605) + 1.0),shared_fn617);}
function shared_fn617(shared_x_618:f64=NaN,shared_y_619:f64=NaN,shared_out_620:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_622:f64=(shared_x_618 - shared_b_602.v_x);let shared_dy_624:f64=(shared_y_619 - shared_b_602.v_y);let shared_d_626:f64=hypot((shared_dx_622 * 1.15),shared_dy_624);
if((shared_d_626 > f64((shared_r_605 + 0.9))))return NaN;
let shared_lit_628:f64=((shared_dx_622 * shared_lx_609) + (shared_dy_624 * shared_ly_611));
(shared_out_620.c = ((shared_d_626 > f64(shared_r_605))?shared_OUTLINE_595:((shared_lit_628 < f64(-(0.4)))?shared_st_603.v_light:((shared_lit_628 > f64(0.6))?shared_st_603.v_shade:shared_st_603.v_body))));
(shared_out_620.a = shared_fade_607);
return NaN;}
function shared_cracks_475(shared_R_638:Rng=changetype<Rng>(0),shared_x0_639:f64=NaN,shared_n_640:f64=NaN,shared_reach_641:f64=NaN,shared_depth_642:f64=7.0,shared_bias_643:f64=0.3):Array<Record2709>{let shared_out_645:Array<Record2709>=[];
{let shared_i_647:f64=0.0;for(;(shared_i_647 < f64(shared_n_640));shared_i_647++){let shared_side_649:f64=(shared_R_638.chance((0.5 + (shared_bias_643 * 0.5)))?1.0:-(1.0));let shared_L_651:f64=((shared_reach_641 * shared_R_638.range(0.45,1.0)) * (((shared_i_647 < f64(2.0))?1.0:0.7)));let shared_pts_653:Array<Array<f64>>=[[(shared_x0_639 + (shared_side_649 * shared_R_638.range(0.0,1.5))),0.0]];
let shared_x_655:f64=shared_pts_653[i32(0.0)][i32(0.0)];let shared_y_657:f64=0.0;
while(($logical5215=(Math.abs((shared_x_655 - shared_x0_639)) < f64(shared_L_651)),$logical5215?(shared_y_657 < f64(shared_depth_642)):false)){(shared_x_655 += (shared_side_649 * shared_R_638.range(1.5,3.5)));
(shared_y_657 = Math.min(shared_depth_642,Math.max(0.0,(shared_y_657 + (shared_R_638.range(-(0.6),1.6) * (((Math.abs((shared_x_655 - shared_x0_639)) > f64(3.0))?1.0:0.3)))))));
shared_pts_653.push([round(shared_x_655),round(shared_y_657)]);
if(($logical5218=($logical5217=shared_R_638.chance(0.18),$logical5217?(shared_pts_653.length > f64(3.0)):false),$logical5218?(shared_y_657 < f64((shared_depth_642 - 2.0))):false)){let shared_f_659:Array<Array<f64>>=[[round(shared_x_655),round(shared_y_657)]];
let shared_fx_661:f64=shared_x_655;let shared_fy_663:f64=shared_y_657;
{let shared_j_665:f64=shared_R_638.int(1.0,3.0);for(;(shared_j_665 > f64(0.0));shared_j_665--)((((shared_fx_661 += (shared_side_649 * shared_R_638.range(1.0,3.0)))) , ((shared_fy_663 += shared_R_638.range(0.8,2.0)))) , shared_f_659.push([round(shared_fx_661),round(Math.min((shared_depth_642 + 1.0),shared_fy_663))]));}
shared_out_645.push($object5220(shared_f_659,(Math.abs((shared_x_655 - shared_x0_639)) / shared_reach_641),true));}}
shared_out_645.push($object5222(shared_pts_653,0.0,false));}}
return shared_out_645;
return changetype<Array<Record2709>>(0);}
function shared_along_477(shared_pts_672:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_len_673:f64=NaN,shared_fn_674:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)>(0)):void{let shared_d_676:f64=0.0;
{let shared_i_678:f64=1.0;for(;($logical5224=(shared_i_678 < f64(shared_pts_672.length)),$logical5224?(shared_d_676 < f64(shared_len_673)):false);shared_i_678++){const $bind5225:Array<f64>=shared_pts_672[i32((shared_i_678 - 1.0))];let shared_x0_681:f64=$bind5225[0];let shared_y0_683:f64=$bind5225[1];const $bind5226:Array<f64>=shared_pts_672[i32(shared_i_678)];let shared_x1_686:f64=$bind5226[0];let shared_y1_688:f64=$bind5226[1];let shared_l_690:f64=hypot((shared_x1_686 - shared_x0_681),(shared_y1_688 - shared_y0_683));let shared_f_692:f64=Math.min(1.0,(((shared_len_673 - shared_d_676)) / shared_l_690));
shared_fn_674(shared_x0_681,shared_y0_683,(shared_x0_681 + (((shared_x1_686 - shared_x0_681)) * shared_f_692)),(shared_y0_683 + (((shared_y1_688 - shared_y0_683)) * shared_f_692)),shared_d_676);
(shared_d_676 += shared_l_690);}}}
function scene_fn706(scene_t_707:f64=NaN):f64{let scene_x_709:f64=clamp((((scene_t_707 + 0.03)) / ((scene_DROP_700 + 0.03))));
return ((0.28 * scene_x_709) + ((0.72 * scene_x_709) * scene_x_709));
return NaN;}
function scene_create_694(scene_o_714:Record975=changetype<Record975>(0)):Record3452{scene_C_716=fit(scene_o_714.v_palette,8.0);scene_n_718=scene_C_716.length;scene_R_720=new Rng(scene_o_714.v_seed);scene_st_722=shared_stone_471(scene_o_714.v_stone);let scene_floor_724:((a0:f64)=>f64)=scene_fn727;
scene_ps_729=new Particles(scene_R_720,scene_floor_724,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0);scene_bits_731=new support_Class314($object5228(scene_floor_724));scene_chips_733=new support_Class314($object5229(scene_floor_724));scene_lights_735=new Lights();
scene_A_737=shared_swing_479($object5230(5.0,-(25.0),32.0,1.0,0.0,-(2.25),1.0));
scene_U1_739=0.0;
while(($logical5231=(shared_onSwing_465(scene_A_737,scene_A_737.v_R,scene_U1_739)[i32(1.0)] < f64(-(0.5))),$logical5231?(scene_U1_739 < f64(4.0)):false))(scene_U1_739 += 0.005);
scene_HW_741=13.0;const $bind5232:Array<f64>=shared_onSwing_465(scene_A_737,(scene_A_737.v_R - (scene_HW_741 / 2.0)),scene_U1_739);scene_X_744=$bind5232[0];
scene_lines_746=shared_cracks_475(scene_R_720,scene_X_744,5.0,24.0,6.0,0.0);
scene_rays_748=$array5233([-(0.95),-(0.6),-(0.3),-(0.05),0.22,0.5,0.85],scene_fn753);
scene_t_757=0.0;scene_hit_759=false;
scene_Rm_761=(scene_A_737.v_R - (scene_HW_741 / 2.0));
scene_wedge_763=scene_fn766;
return $object5234(scene_fn822,scene_fn868,scene_fn891);
return changetype<Record3452>(0);}
function scene_fn727($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn753(scene_d_754:f64=NaN,scene_i_755:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record3001{return ($object5235((((-(Math.PI) / 2.0) + scene_d_754) + scene_R_720.range(-(0.06),0.06)),((((scene_i_755 == 3.0)?34.0:(($logical5236=(scene_i_755 == 2.0),$logical5236?true:(scene_i_755 == 4.0))?26.0:(($logical5237=(scene_i_755 == 1.0),$logical5237?true:(scene_i_755 == 5.0))?18.0:12.0)))) * scene_R_720.range(0.9,1.1))));
return changetype<Record3001>(0);}
function scene_fn766(scene_p_767:Writer=changetype<Writer>(0)):void{let scene_h_769:f64=scene_head_702(scene_t_757);scene_U_771=(scene_U1_739 * scene_h_769);scene_after_773=smooth(scene_DROP_700,(scene_DROP_700 + 0.07),scene_t_757);let scene_lagU_775:f64=Math.max(0.0,(scene_U_771 - ((0.3 + (1.05 * scene_h_769)))));let scene_T_777:f64=(scene_lagU_775 + ((((scene_U_771 - scene_lagU_775)) * scene_after_773) * 0.8));
if(($logical5238=((scene_U_771 - scene_T_777) < f64(0.03)),$logical5238?true:(scene_after_773 >= f64(1.0))))return;
scene_len_779=(((scene_U_771 - scene_T_777)) * scene_Rm_761);
shared_smear_469(scene_p_767,scene_A_737,scene_T_777,scene_U_771,(scene_HW_741 + 1.0),scene_fn785,0.0,1.0);
if((scene_after_773 < f64(0.6))){const $items5239=[[((-(scene_HW_741) / 2.0) - 2.0),3.0,26.0],[((-(scene_HW_741) / 2.0) - 5.0),9.0,16.0],[((scene_HW_741 / 2.0) + 2.0),2.0,30.0],[((scene_HW_741 / 2.0) + 5.0),8.0,18.0],[-(1.0),(scene_len_779 + 2.0),14.0],[3.0,(scene_len_779 + 4.0),9.0]];for(let $i5240:i32=0;$i5240<$items5239.length;$i5240++){const $bind5241:Array<f64>=$items5239[$i5240];let scene_dr_801:f64=$bind5241[0];let scene_l0_803:f64=$bind5241[1];let scene_L_805:f64=$bind5241[2];{let scene_r_807:f64=(scene_Rm_761 + scene_dr_801);
{let scene_d_809:f64=scene_l0_803;for(;(scene_d_809 < f64((scene_l0_803 + (scene_L_805 * ((1.0 - scene_after_773))))));(scene_d_809 += 0.5)){let scene_u_811:f64=(scene_U_771 - (scene_d_809 / scene_r_807));let scene_k_813:f64=(((scene_d_809 - scene_l0_803)) / scene_L_805);
if((scene_u_811 < f64(0.0)))break;
scene_p_767.dot(($callspread5242=shared_onSwing_465(scene_A_737,scene_r_807,scene_u_811),$callspread5242[0]),$callspread5242[1],((scene_k_813 < f64(0.25))?scene_C_716[i32(6.0)]:((scene_k_813 < f64(0.6))?scene_C_716[i32(5.0)]:scene_C_716[i32(4.0)])),(((1.0 - scene_k_813)) * ((1.0 - scene_after_773))));}}}}}
const $bind5243:Array<f64>=shared_onSwing_465(scene_A_737,scene_Rm_761,scene_U_771);let scene_hx_816:f64=$bind5243[0];let scene_hy_818:f64=$bind5243[1];
scene_p_767.glow(scene_hx_816,scene_hy_818,34.0,scene_C_716[i32(4.0)],(0.5 * ((1.0 - smooth((scene_DROP_700 - 0.03),scene_DROP_700,scene_t_757)))));}
function scene_fn785(scene_u_786:f64=NaN,scene_r_787:f64=NaN,scene_out_788:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let scene_lead_790:f64=(((scene_U_771 - scene_u_786)) * scene_Rm_761);let scene_f_792:f64=(scene_lead_790 / scene_len_779);let scene_w_794:f64=((scene_HW_741 * (((scene_lead_790 < f64(3.0))?1.0:pow((1.0 - (((scene_lead_790 - 3.0)) / Math.max(1.0,(scene_len_779 - 3.0)))),0.85)))) * ((1.0 - (scene_after_773 * 0.5))));
let scene_off_796:f64=(((scene_r_787 - scene_Rm_761)) / (((scene_w_794 / 2.0) + 0.01)));
if(($logical5244=(scene_w_794 < f64(0.6)),$logical5244?true:(Math.abs(scene_off_796) > f64(1.0))))return NaN;
let scene_ci_798:f64=((scene_lead_790 < f64(2.0))?0.0:round(((((1.0 + (scene_f_792 * 3.4)) + (Math.abs(scene_off_796) * 1.4)) - (((scene_off_796 > f64(0.55))?1.0:0.0))) + (scene_after_773 * 3.0))));
if((scene_ci_798 > f64((scene_n_718 - 3.0))))return NaN;
(scene_out_788.c = scene_C_716[i32(((scene_n_718 - 1.0) - Math.max(0.0,scene_ci_798)))]);
return NaN;}
function scene_fn822(scene_dt_823:f64=NaN):void{(scene_t_757 += scene_dt_823);
if(($logical5245=!(scene_hit_759),$logical5245?(scene_t_757 >= f64(scene_DROP_700)):false)){(scene_hit_759 = true);
scene_lights_735.add(scene_X_744,-(5.0),16.0,WHITE,0.35,0.08);
scene_lights_735.add(scene_X_744,-(10.0),64.0,scene_C_716[i32(4.0)],0.42,0.6);
{let scene_i_825:f64=0.0;for(;(scene_i_825 < f64(15.0));scene_i_825++){let scene_s_827:f64=scene_R_720.sign();
scene_bits_731.add($object5246(support_B_312.v_CHUNK,(scene_X_744 + (scene_s_827 * scene_R_720.range(0.0,5.0))),-(2.0),(scene_s_827 * scene_R_720.range(20.0,105.0)),-(scene_R_720.range(110.0,300.0)),1.0,0.35,0.38,scene_R_720.range(1.25,1.65),scene_R_720.range(0.0,TAU),scene_R_720.range(-(16.0),16.0),[1.0,1.0,2.0,2.0,3.0][i32(Math.floor(scene_R_720.next()*[1.0,1.0,2.0,2.0,3.0].length))]));}}
{let scene_i_829:f64=0.0;for(;(scene_i_829 < f64(11.0));scene_i_829++){let scene_a_831:f64=((-(Math.PI) / 2.0) + scene_R_720.range(-(1.2),1.2));let scene_sp_833:f64=scene_R_720.range(90.0,230.0);
scene_chips_733.add($object5247(support_B_312.v_SHARD,(scene_X_744 + scene_R_720.range(-(4.0),4.0)),-(2.0),(cos(scene_a_831) * scene_sp_833),(sin(scene_a_831) * scene_sp_833),0.9,0.5,0.35,scene_R_720.range(0.9,1.5),1.0));}}
{let scene_i_835:f64=0.0;for(;(scene_i_835 < f64(40.0));scene_i_835++){let scene_a_837:f64=((-(Math.PI) / 2.0) + scene_R_720.range(-(1.1),1.1));let scene_sp_839:f64=scene_R_720.range(50.0,210.0);
scene_ps_729.spawn(11.0,(scene_X_744 + scene_R_720.range(-(4.0),4.0)),-(1.0),(cos(scene_a_837) * scene_sp_839),(sin(scene_a_837) * scene_sp_839),scene_R_720.range(0.9,1.5),[scene_st_722.v_light,scene_st_722.v_body,scene_st_722.v_body,scene_st_722.v_shade][i32(Math.floor(scene_R_720.next()*[scene_st_722.v_light,scene_st_722.v_body,scene_st_722.v_body,scene_st_722.v_shade].length))],(scene_R_720.chance(0.4)?2.0:1.0));}}
{let scene_i_841:f64=0.0;for(;(scene_i_841 < f64(14.0));scene_i_841++){let scene_s_843:f64=(truth((scene_i_841 % 2.0))?-(1.0):1.0);let scene_sp_845:f64=scene_R_720.range(120.0,260.0);
scene_ps_729.spawn(1.0,(scene_X_744 + (scene_s_843 * 6.0)),-(scene_R_720.range(1.0,4.0)),(scene_s_843 * scene_sp_845),-(scene_R_720.range(0.0,30.0)),scene_R_720.range(0.18,0.34),(scene_R_720.chance(0.5)?scene_C_716[i32(6.0)]:scene_C_716[i32(5.0)]),0.8,scene_R_720.range(0.02,0.05));}}
{let scene_i_847:f64=0.0;for(;(scene_i_847 < f64(24.0));scene_i_847++){let scene_a_849:f64=((-(Math.PI) / 2.0) + scene_R_720.range(-(1.4),1.4));let scene_sp_851:f64=scene_R_720.range(150.0,380.0);
scene_ps_729.spawn(0.0,(scene_X_744 + (cos(scene_a_849) * 6.0)),(-(2.0) + (sin(scene_a_849) * 4.0)),(cos(scene_a_849) * scene_sp_851),((sin(scene_a_849) * scene_sp_851) - 30.0),scene_R_720.range(0.12,0.42),0.0,1.0,scene_R_720.range(0.035,0.08));}}
{let scene_i_853:f64=0.0;for(;(scene_i_853 < f64(20.0));scene_i_853++){let scene_s_855:f64=(truth((scene_i_853 % 2.0))?-(1.0):1.0);
scene_ps_729.spawn(8.0,(scene_X_744 + (scene_s_855 * scene_R_720.range(2.0,10.0))),-(scene_R_720.range(2.0,7.0)),(scene_s_855 * scene_R_720.range(40.0,125.0)),-(scene_R_720.range(2.0,14.0)),scene_R_720.range(0.95,1.5),scene_st_722.v_dust,scene_R_720.range(6.0,9.0),scene_R_720.range(0.02,0.08),support_PF_310.v_BIG);}}
{let scene_i_857:f64=0.0;for(;(scene_i_857 < f64(7.0));scene_i_857++)scene_ps_729.spawn(8.0,(scene_X_744 + scene_R_720.range(-(6.0),6.0)),-(scene_R_720.range(3.0,9.0)),scene_R_720.range(-(20.0),20.0),-(scene_R_720.range(30.0,80.0)),scene_R_720.range(1.0,1.4),scene_st_722.v_dust,scene_R_720.range(5.0,7.5),scene_R_720.range(0.04,0.14),support_PF_310.v_BIG);}
{let scene_i_859:f64=0.0;for(;(scene_i_859 < f64(8.0));scene_i_859++)scene_ps_729.spawn(5.0,(scene_X_744 + scene_R_720.range(-(6.0),6.0)),-(scene_R_720.range(1.0,4.0)),scene_R_720.range(-(70.0),70.0),-(scene_R_720.range(8.0,30.0)),scene_R_720.range(0.35,0.7),scene_st_722.v_dust,scene_R_720.range(2.0,3.5));}}
scene_bits_731.update(scene_dt_823);
scene_chips_733.update(scene_dt_823);
if(($logical5250=($logical5249=($logical5248=scene_hit_759,$logical5248?(scene_t_757 > f64((scene_DROP_700 + 0.4))):false),$logical5249?(scene_t_757 < f64((scene_DROP_700 + 1.2))):false),$logical5250?scene_R_720.chance(0.08):false)){let scene_b_861:Record596=scene_bits_731.v_list[i32(Math.floor(scene_R_720.next()*scene_bits_731.v_list.length))];
if(($logical5251=scene_b_861,(changetype<usize>($logical5251)!=0)?scene_b_861.v_rest:false))scene_ps_729.spawn(6.0,(scene_b_861.v_x + scene_R_720.range(-(1.0),1.0)),((scene_b_861.v_y - 1.5) - scene_b_861.v_s),0.0,-(2.0),scene_R_720.range(0.25,0.45),(scene_R_720.chance(0.5)?scene_HOT_698[i32(0.0)]:WHITE),scene_R_720.range(0.6,1.6));}
{const $items5252=scene_bits_731.v_list;for(let $i5253:i32=0;$i5253<$items5252.length;$i5253++){let scene_b_863:Record596=$items5252[$i5253];if(($logical5254=scene_b_863.v_rest,$logical5254?!(scene_b_863.v_dusted):false)){(scene_b_863.v_dusted = true);
{let scene_i_865:f64=0.0;for(;(scene_i_865 < f64(3.0));scene_i_865++)scene_ps_729.spawn(5.0,(scene_b_863.v_x + scene_R_720.range(-(1.5),1.5)),-(0.5),(scene_R_720.sign() * scene_R_720.range(8.0,35.0)),-(scene_R_720.range(2.0,14.0)),scene_R_720.range(0.3,0.6),scene_st_722.v_dust,scene_R_720.range(1.3,2.6));}}}}
scene_ps_729.update(scene_dt_823);
scene_lights_735.update(scene_dt_823);}
function scene_fn868(scene_p_869:Writer=changetype<Writer>(0)):void{let scene_q_871:f64=(scene_t_757 - scene_DROP_700);
if((scene_q_871 >= f64(0.0))){let scene_fade_873:f64=(1.0 - smooth(1.3,1.7,scene_q_871));
{let scene_x_875:f64=-(11.0);for(;(scene_x_875 <= f64(11.0));scene_x_875++){let scene_u_877:f64=(scene_x_875 / 10.0);let scene_d_879:f64=((Math.abs(scene_x_875) > f64(10.0))?0.0:round(((3.2 * ((1.0 - (scene_u_877 * scene_u_877)))) + (((rand(scene_x_875,4.0) - 0.5)) * 0.8))));
{let scene_y_881:f64=0.0;for(;(scene_y_881 < f64(scene_d_879));scene_y_881++)scene_p_869.dot((scene_X_744 + scene_x_875),scene_y_881,((scene_y_881 == 0.0)?scene_SOOT_696:scene_st_722.v_dark),scene_fade_873);}
if((scene_d_879 > f64(0.0)))scene_p_869.dot((scene_X_744 + scene_x_875),scene_d_879,((Math.abs(scene_x_875) < f64(7.0))?scene_st_722.v_light:scene_st_722.v_body),scene_fade_873);
if((Math.abs(scene_x_875) >= f64(8.0)))scene_p_869.dot((scene_X_744 + scene_x_875),-(1.0),((Math.abs(scene_x_875) >= f64(10.0))?scene_st_722.v_body:scene_st_722.v_light),scene_fade_873);
if(($logical5255=(Math.abs(scene_x_875) == 9.0),$logical5255?(rand(scene_x_875,7.0) < f64(0.7)):false))scene_p_869.dot((scene_X_744 + scene_x_875),-(2.0),scene_st_722.v_body,scene_fade_873);}}
let scene_k_883:f64=(scene_q_871 / 0.5);
if((scene_k_883 < f64(1.0)))support_band_306(scene_p_869,scene_X_744,0.5,(6.0 + (50.0 * ease_outCubic(scene_k_883))),0.16,Math.max(1.0,(2.0 * ((1.0 - scene_k_883)))),(1.15 - scene_k_883),[scene_st_722.v_body,scene_C_716[i32(3.0)],scene_C_716[i32(5.0)],scene_C_716[i32(7.0)]],scene_fn887,false);}
scene_ps_729.draw(1);}
function scene_fn887(scene_g_888:f64=NaN):bool{return (sin(scene_g_888) < f64(0.0));
return false;}
function scene_fn891($arg0:Writer=changetype<Writer>(0)):void{scene_p_892=$arg0;scene_q_894=(scene_t_757 - scene_DROP_700);
scene_wedge_763(scene_p_892);
if((scene_q_894 >= f64(0.0))){scene_fade_896=(1.0 - smooth(1.3,1.7,scene_q_894));
{const $items5256=scene_lines_746;for(let $i5257:i32=0;$i5257<$items5256.length;$i5257++){let scene_c_898:Record2709=$items5256[$i5257];{let scene_reach_900:f64=((30.0 * ease_outCubic(clamp((((scene_q_894 - (scene_c_898.v_at * 0.06))) / 0.08)))) * ((scene_c_898.v_fork?0.3:1.0)));
if((scene_reach_900 > f64(0.0)))shared_along_477(scene_c_898.v_pts,scene_reach_900,scene_fn907);}}}
let scene_k_913:f64=(scene_q_894 / 0.5);
if((scene_k_913 < f64(1.0)))support_band_306(scene_p_892,scene_X_744,0.5,(6.0 + (50.0 * ease_outCubic(scene_k_913))),0.16,Math.max(1.0,(2.0 * ((1.0 - scene_k_913)))),(1.15 - scene_k_913),[scene_st_722.v_body,scene_C_716[i32(3.0)],scene_C_716[i32(5.0)],scene_C_716[i32(7.0)]],scene_fn917,false);
scene_d_920=(((scene_q_894 - 0.045)) / 0.4);
if(($logical5258=(scene_d_920 >= f64(0.0)),$logical5258?(scene_d_920 < f64(1.0)):false)){scene_r_922=(12.0 + (30.0 * ease_outCubic(scene_d_920)));scene_th_924=Math.max(1.0,(3.6 * pow((1.0 - scene_d_920),0.8)));scene_a_926=((scene_d_920 < f64(0.6))?1.0:(((1.0 - scene_d_920)) / 0.4));
scene_p_892.shade(((scene_X_744 - scene_r_922) - 1.0),(-(scene_r_922) - 1.0),((scene_X_744 + scene_r_922) + 1.0),0.0,scene_fn932);
{let scene_i_941:f64=0.0;for(;(scene_i_941 < f64(7.0));scene_i_941++){let scene_g_943:f64=(-(Math.PI) * ((0.08 + (((scene_i_941 / 6.0)) * 0.84))));
scene_p_892.glow((scene_X_744 + (cos(scene_g_943) * scene_r_922)),(sin(scene_g_943) * scene_r_922),14.0,scene_C_716[i32(4.0)],(0.36 * ((1.0 - scene_d_920))));}}}
if((scene_q_894 < f64(0.2))){const $items5259=scene_rays_748;for(let $i5260:i32=0;$i5260<$items5259.length;$i5260++){let scene_ry_945:Record3001=$items5259[$i5260];{let scene_d1_947:f64=(scene_ry_945.v_L * ease_outCubic(Math.min(1.0,(scene_q_894 / 0.05))));let scene_d0_949:f64=(scene_ry_945.v_L * smooth(0.04,0.2,scene_q_894));let scene_ca_951:f64=cos(scene_ry_945.v_a);let scene_sa_953:f64=sin(scene_ry_945.v_a);
if(((scene_d1_947 - scene_d0_949) < f64(1.0)))continue;
scene_p_892.lineFn((scene_X_744 + (scene_ca_951 * ((2.0 + scene_d0_949)))),(-(1.0) + (scene_sa_953 * ((2.0 + scene_d0_949)))),(scene_X_744 + (scene_ca_951 * scene_d1_947)),(-(1.0) + (scene_sa_953 * scene_d1_947)),scene_fn957);
scene_p_892.glowLine((scene_X_744 + (scene_ca_951 * scene_d0_949)),(-(1.0) + (scene_sa_953 * scene_d0_949)),(scene_X_744 + (scene_ca_951 * scene_d1_947)),(-(1.0) + (scene_sa_953 * scene_d1_947)),4.0,scene_C_716[i32(5.0)],(0.18 * ((1.0 - (scene_q_894 / 0.2)))));}}}
if((scene_q_894 < f64(0.07))){let scene_hot_960:bool=(scene_q_894 < f64(0.035));let scene_rx_962:f64=(scene_hot_960?16.0:12.0);let scene_ry_964:f64=(scene_hot_960?3.0:2.0);
scene_p_892.ellipse(scene_X_744,0.0,(scene_rx_962 + 2.0),(scene_ry_964 + 1.0),(scene_hot_960?scene_C_716[i32(6.0)]:scene_C_716[i32(5.0)]));
scene_p_892.ellipse(scene_X_744,0.0,scene_rx_962,scene_ry_964,(scene_hot_960?WHITE:scene_C_716[i32(7.0)]));}
if((scene_q_894 < f64(0.2))){let scene_pop_966:f64=exp((-(scene_q_894) / 0.05));
scene_p_892.glow(scene_X_744,-(5.0),26.0,scene_C_716[i32(5.0)],(0.3 * scene_pop_966));}
scene_p_892.glow(scene_X_744,-(1.0),16.0,scene_HOT_698[i32(2.0)],(0.28 * exp((-(scene_q_894) / 0.35))));}
{const $items5261=scene_bits_731.v_list;for(let $i5262:i32=0;$i5262<$items5261.length;$i5262++){let scene_b_968:Record596=$items5261[$i5262];shared_rock_473(scene_p_892,scene_b_968,scene_st_722);}}
{const $items5263=scene_chips_733.v_list;for(let $i5264:i32=0;$i5264<$items5263.length;$i5264++){let scene_b_970:Record596=$items5263[$i5264];{let scene_k_972:f64=(scene_b_970.v_life / scene_b_970.v_max);let scene_c_974:f64=((scene_k_972 > f64(0.7))?scene_HOT_698[i32(0.0)]:((scene_k_972 > f64(0.45))?scene_HOT_698[i32(1.0)]:((scene_k_972 > f64(0.25))?scene_HOT_698[i32(2.0)]:scene_HOT_698[i32(3.0)])));
scene_p_892.dot(scene_b_970.v_x,scene_b_970.v_y,scene_c_974,Math.min(1.0,(scene_k_972 * 4.0)));
if(!(scene_b_970.v_rest))scene_p_892.dot((scene_b_970.v_x - (scene_b_970.v_vx * 0.012)),(scene_b_970.v_y - (scene_b_970.v_vy * 0.012)),scene_HOT_698[i32(3.0)],Math.min(1.0,(scene_k_972 * 4.0)));
scene_p_892.glow(scene_b_970.v_x,scene_b_970.v_y,4.0,scene_c_974,(0.35 * scene_k_972));}}}
scene_ps_729.draw(0);
scene_lights_735.draw();}
function scene_fn907(scene_x0_908:f64=NaN,scene_y0_909:f64=NaN,scene_x1_910:f64=NaN,scene_y1_911:f64=NaN,$arg4:f64=NaN):void{if((scene_q_894 >= f64(0.12)))scene_p_892.line(scene_x0_908,(scene_y0_909 + 3.0),scene_x1_910,(scene_y1_911 + 3.0),scene_st_722.v_shade,scene_fade_896);
scene_p_892.line(scene_x0_908,(scene_y0_909 + 2.0),scene_x1_910,(scene_y1_911 + 2.0),((scene_q_894 < f64(0.05))?WHITE:((scene_q_894 < f64(0.12))?scene_C_716[i32(5.0)]:scene_SOOT_696)),scene_fade_896);}
function scene_fn917(scene_g_918:f64=NaN):bool{return (sin(scene_g_918) >= f64(0.0));
return false;}
function scene_fn932(scene_x_933:f64=NaN,scene_y_934:f64=NaN,scene_out_935:PaintValue=changetype<PaintValue>(0)):f64{let scene_e_937:f64=(scene_r_922 - hypot((scene_x_933 - scene_X_744),scene_y_934));
if(($logical5266=($logical5265=(scene_e_937 < f64(0.0)),$logical5265?true:(scene_e_937 > f64(scene_th_924))),$logical5266?true:(scene_y_934 > f64(-(0.5)))))return NaN;
let scene_v_939:f64=(scene_e_937 / scene_th_924);
(scene_out_935.c = ((scene_d_920 < f64(0.1))?(((scene_v_939 < f64(0.6))?WHITE:scene_C_716[i32(6.0)])):((scene_v_939 < f64(0.34))?(((scene_d_920 < f64(0.45))?WHITE:scene_C_716[i32(6.0)])):((scene_v_939 < f64(0.67))?scene_C_716[i32(5.0)]:scene_C_716[i32(4.0)]))));
(scene_out_935.a = scene_a_926);
return NaN;}
function scene_fn957(scene_u_958:f64=NaN):f64{return (((scene_u_958 < f64(0.5))?WHITE:((scene_u_958 < f64(0.8))?scene_C_716[i32(6.0)]:scene_C_716[i32(5.0)])));
return NaN;}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record993=$object5267(1.0,2.0,4.0);
let support_B_312:Record1005=$object5268(0.0,1.0,2.0);
let shared_swing_479:((a0:Record504)=>Record504)=shared_fn483;
let shared_OUTLINE_595:f64=hex(4280423450.0);
let scene_SOOT_696:f64=hex(4279372301.0);let scene_HOT_698:Array<f64>=$array5269([4289131519.0,4282237695.0,4280978175.0,4280232137.0],hex);
let scene_DROP_700:f64=0.15;
let scene_head_702:((a0:f64)=>f64)=scene_fn706;
function $array5207(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5209(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5210(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record504):Record504{const r=new Record504();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;return r;}
function $object5214(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record597{const r=new Record597();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_dark=a4;return r;}
function $object5220(a0:Array<Array<f64>>,a1:f64,a2:bool):Record2709{const r=new Record2709();r.v_pts=a0;r.v_at=a1;r.v_fork=a2;return r;}
function $object5222(a0:Array<Array<f64>>,a1:f64,a2:bool):Record2709{const r=new Record2709();r.v_pts=a0;r.v_at=a1;r.v_fork=a2;return r;}
function $object5227(a0:Rng,a1:((a0:f64)=>f64)):Record2897{const r=new Record2897();r.v_rng=a0;r.v_ground=a1;return r;}
function $object5228(a0:((a0:f64)=>f64)):Record2914{const r=new Record2914();r.v_ground=a0;return r;}
function $object5229(a0:((a0:f64)=>f64)):Record2914{const r=new Record2914();r.v_ground=a0;return r;}
function $object5230(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record504{const r=new Record504();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;return r;}
function $array5233(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record3001)):Array<Record3001>{const out=new Array<Record3001>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5234(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3452{const r=new Record3452();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5235(a0:f64,a1:f64):Record3001{const r=new Record3001();r.v_a=a0;r.v_L=a1;return r;}
function $object5246(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record596{const r=new Record596();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $object5247(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record596{const r=new Record596();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_s=a9;return r;}
function $object5267(a0:f64,a1:f64,a2:f64):Record993{const r=new Record993();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5268(a0:f64,a1:f64,a2:f64):Record1005{const r=new Record1005();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array5269(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5271(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record596,a12:f64,a13:f64):Record596{const r=new Record596();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;if(true)r.v_dusted=a11.v_dusted;r.v_life=a12;r.v_max=a13;return r;}
function $array5279(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5281():Record2914{const r=new Record2914();return r;}
let savedFx:Record3452=changetype<Record3452>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record975();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_stone=PARAM[24];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_694(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
