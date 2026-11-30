// Native port of melee/scythe-reap; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record519{v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_k:f64=NaN;v_sy:f64=NaN;v_R:f64=NaN;v_dir:f64=NaN;v_a0:f64=NaN;v_span:f64=NaN;}
class Record1792{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record804{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2304{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;v_sparks:Array<f64>=changetype<Array<f64>>(0);}
class Record704{v_blade:((a0:Writer,a1:f64)=>void)=changetype<((a0:Writer,a1:f64)=>void)>(0);v_threads:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record2377{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_seed:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_far:bool=false;}
class support_Class314{v_list:Array<Record877>=changetype<Array<Record877>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record842=$object3466()){(this.v_list = []);
(this.v_ground = ($nullish3467=support_opts_320.v_ground,($nullish3467==null?(support_fn323):$nullish3467)));}
add(support_b_330:Record877=changetype<Record877>(0)):void{let support_life_332:f64=($nullish3455=support_b_330.v_life,(isNaN($nullish3455)?1.0:$nullish3455));
this.v_list.push($object3456(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record877=this.v_list[i32(support_i_344)];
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
if(($logical3459=($logical3458=(support_b_346.v_g <= f64(0.0)),$logical3458?true:(support_b_346.v_y < f64(support_floor_348))),$logical3459?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3460=(support_b_346.v_bounce > f64(0.0)),$logical3460?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3461=this.v_list;for(let $i3462:i32=0;$i3462<$items3461.length;$i3462++){let support_b_358:Record877=$items3461[$i3462];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3464((($nullish3465=support_b_358.v_ramp,($nullish3465==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3465))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record820{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record832{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record877{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record842{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3420:bool=false;
let $logical3425:f64=NaN;
let $logical3428:bool=false;
let $logical3429:f64=NaN;
let $logical3430:f64=NaN;
let $logical3437:bool=false;
let $logical3439:bool=false;
let $logical3440:bool=false;
let $logical3445:bool=false;
let $logical3447:bool=false;
let $logical3448:bool=false;
let $logical3449:bool=false;
let $logical3450:bool=false;
let $nullish3455:f64=NaN;
let $logical3458:bool=false;
let $logical3459:bool=false;
let $logical3460:bool=false;
let $nullish3463:Array<f64>=changetype<Array<f64>>(0);
let $nullish3465:Array<f64>=changetype<Array<f64>>(0);
let $nullish3467:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_ramp_763:Array<f64>=changetype<Array<f64>>(0);
let scene_k_761:f64=NaN;
let scene_U_759:f64=NaN;
let scene_impl_705:Record704=changetype<Record704>(0);
let scene_addWisp_694:((a0:f64,a1:f64,a2:bool)=>f64)=changetype<((a0:f64,a1:f64,a2:bool)=>f64)>(0);
let scene_tear_689:(()=>f64)=changetype<(()=>f64)>(0);
let scene_lastTear_687:f64=NaN;
let scene_t_685:f64=NaN;
let scene_wisps_683:Array<Record2377>=changetype<Array<Record2377>>(0);
let scene_W_681:f64=NaN;
let scene_A_679:Record519=changetype<Record519>(0);
let scene_lights_677:Lights=changetype<Lights>(0);
let scene_ps_672:Particles=changetype<Particles>(0);
let scene_Rg_670:Rng=changetype<Rng>(0);
let scene_C_668:Array<f64>=changetype<Array<f64>>(0);
let shared_rIn_581:f64=NaN;
let shared_pad_567:f64=NaN;
let shared_half_566:f64=NaN;
let shared_fn_565:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_563:f64=NaN;
let shared_u0_562:f64=NaN;
let shared_s_561:Record519=changetype<Record519>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3419(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3420=(support_r_434 <= f64(0.0)),$logical3420?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3421(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn479(shared_o_480:Record519=changetype<Record519>(0)):Record519{return ($object3422(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_480));
return changetype<Record519>(0);}
function shared_onSwing_465(shared_s_487:Record519=changetype<Record519>(0),shared_r_488:f64=NaN,shared_u_489:f64=NaN):Array<f64>{let shared_a_491:f64=(shared_s_487.v_a0 + (shared_s_487.v_dir * shared_u_489));let shared_lx_493:f64=(cos(shared_a_491) * shared_r_488);let shared_ly_495:f64=(((sin(shared_a_491) * shared_r_488) * shared_s_487.v_sy) - (shared_s_487.v_k * ((shared_s_487.v_R - shared_r_488))));let shared_c_497:f64=cos(shared_s_487.v_rot);let shared_n_499:f64=sin(shared_s_487.v_rot);
return [((shared_s_487.v_cx + (shared_lx_493 * shared_c_497)) - (shared_ly_495 * shared_n_499)),((shared_s_487.v_cy + (shared_lx_493 * shared_n_499)) + (shared_ly_495 * shared_c_497))];
return changetype<Array<f64>>(0);}
function shared_travel_467(shared_s_505:Record519=changetype<Record519>(0),shared_u_506:f64=NaN):Record1792{const $bind3423:Array<f64>=shared_onSwing_465(shared_s_505,shared_s_505.v_R,shared_u_506);let shared_x0_509:f64=$bind3423[0];let shared_y0_511:f64=$bind3423[1];const $bind3424:Array<f64>=shared_onSwing_465(shared_s_505,shared_s_505.v_R,(shared_u_506 + 0.01));let shared_x1_514:f64=$bind3424[0];let shared_y1_516:f64=$bind3424[1];let shared_l_518:f64=($logical3425=hypot((shared_x1_514 - shared_x0_509),(shared_y1_516 - shared_y0_511)),truth($logical3425)?$logical3425:1.0);
return $object3426(shared_x0_509,shared_y0_511,(((shared_x1_514 - shared_x0_509)) / shared_l_518),(((shared_y1_516 - shared_y0_511)) / shared_l_518),(shared_s_505.v_a0 + (shared_s_505.v_dir * shared_u_506)));
return changetype<Record1792>(0);}
function shared_plane_469(shared_s_525:Record519=changetype<Record519>(0),shared_x_526:f64=NaN,shared_y_527:f64=NaN):Array<f64>{let shared_c_529:f64=cos(shared_s_525.v_rot);let shared_n_531:f64=sin(shared_s_525.v_rot);let shared_dx_533:f64=(shared_x_526 - shared_s_525.v_cx);let shared_dy_535:f64=(shared_y_527 - shared_s_525.v_cy);let shared_lx_537:f64=((shared_dx_533 * shared_c_529) + (shared_dy_535 * shared_n_531));let shared_ly_539:f64=((-(shared_dx_533) * shared_n_531) + (shared_dy_535 * shared_c_529));
if(!(truth(shared_s_525.v_k)))return [hypot(shared_lx_537,(shared_ly_539 / shared_s_525.v_sy)),atan2((shared_ly_539 / shared_s_525.v_sy),shared_lx_537)];
let shared_m_541:f64=(shared_ly_539 + (shared_s_525.v_k * shared_s_525.v_R));let shared_A_543:f64=((shared_s_525.v_sy * shared_s_525.v_sy) - (shared_s_525.v_k * shared_s_525.v_k));let shared_B_545:f64=((2.0 * shared_m_541) * shared_s_525.v_k);let shared_Cc_547:f64=((((shared_lx_537 * shared_lx_537) * shared_s_525.v_sy) * shared_s_525.v_sy) + (shared_m_541 * shared_m_541));
let shared_r_549:f64=(((-(shared_B_545) + Math.sqrt(((shared_B_545 * shared_B_545) + ((4.0 * shared_A_543) * shared_Cc_547))))) / ((2.0 * shared_A_543)));
return [shared_r_549,atan2((((shared_m_541 - (shared_s_525.v_k * shared_r_549))) / shared_s_525.v_sy),shared_lx_537)];
return changetype<Array<f64>>(0);}
function shared_smear_471(shared_p_560:Writer=changetype<Writer>(0),$arg1:Record519=changetype<Record519>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_564:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_561=$arg1;shared_u0_562=$arg2;shared_u1_563=$arg3;shared_fn_565=$arg5;shared_half_566=$arg6;shared_pad_567=$arg7;if(((shared_u1_563 - shared_u0_562) < f64(0.005)))return;
let shared_c_569:f64=cos(shared_s_561.v_rot);let shared_n_571:f64=sin(shared_s_561.v_rot);let shared_A_573:f64=((shared_s_561.v_R + shared_pad_567) + 1.0);let shared_Bn_575:f64=((shared_A_573 * shared_s_561.v_sy) + (shared_s_561.v_k * ((shared_wMax_564 + 2.0))));
let shared_hx_577:f64=(hypot((shared_A_573 * shared_c_569),(shared_Bn_575 * shared_n_571)) + 1.0);let shared_hy_579:f64=(hypot((shared_A_573 * shared_n_571),(shared_Bn_575 * shared_c_569)) + 1.0);shared_rIn_581=((shared_s_561.v_R - shared_wMax_564) - 1.0);
let shared_over_583:f64=(((Math.abs(shared_n_571) * shared_A_573) + (shared_s_561.v_k * ((shared_wMax_564 + 2.0)))) + 2.0);let shared_y0_585:f64=((shared_half_566 > f64(0.0))?(shared_s_561.v_cy - shared_over_583):(shared_s_561.v_cy - shared_hy_579));let shared_y1_587:f64=((shared_half_566 < f64(0.0))?(shared_s_561.v_cy + shared_over_583):(shared_s_561.v_cy + shared_hy_579));
shared_p_560.shade((shared_s_561.v_cx - shared_hx_577),shared_y0_585,(shared_s_561.v_cx + shared_hx_577),shared_y1_587,shared_fn593);}
function shared_fn593(shared_x_594:f64=NaN,shared_y_595:f64=NaN,shared_out_596:PaintValue=changetype<PaintValue>(0)):f64{const $bind3427:Array<f64>=shared_plane_469(shared_s_561,shared_x_594,shared_y_595);let shared_r_599:f64=$bind3427[0];let shared_a_601:f64=$bind3427[1];
if(($logical3428=(shared_r_599 > f64((shared_s_561.v_R + shared_pad_567))),$logical3428?true:(shared_r_599 < f64(shared_rIn_581))))return NaN;
if(($logical3429=shared_half_566,truth($logical3429)?((((sin(shared_a_601) < f64(0.0))?-(1.0):1.0)) != shared_half_566):false))return NaN;
let shared_u_603:f64=(((shared_s_561.v_dir * ((shared_a_601 - shared_s_561.v_a0)))) % TAU);
if((shared_u_603 < f64(0.0)))(shared_u_603 += TAU);
while((shared_u_603 < f64(shared_u0_562)))(shared_u_603 += TAU);
if((shared_u_603 > f64(shared_u1_563)))return NaN;
return shared_fn_565(shared_u_603,shared_r_599,shared_out_596,shared_a_601);
return NaN;}
function shared_glowAlongF_473(shared_p_616:Writer=changetype<Writer>(0),shared_s_617:Record519=changetype<Record519>(0),shared_r_618:f64=NaN,shared_u0_619:f64=NaN,shared_u1_620:f64=NaN,shared_rad_621:f64=NaN,shared_c_622:f64=NaN,shared_k_623:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_624:f64=0.0,shared_step_625:f64=0.35):void{{let shared_u_627:f64=shared_u0_619;for(;(shared_u_627 <= f64(shared_u1_620));(shared_u_627 += shared_step_625)){let shared_g_629:f64=(shared_s_617.v_a0 + (shared_s_617.v_dir * shared_u_627));
if(($logical3430=shared_half_624,truth($logical3430)?((((sin(shared_g_629) < f64(0.0))?-(1.0):1.0)) != shared_half_624):false))continue;
const $bind3431:Array<f64>=shared_onSwing_465(shared_s_617,shared_r_618,shared_u_627);let shared_x_632:f64=$bind3431[0];let shared_y_634:f64=$bind3431[1];let shared_kk_636:f64=shared_k_623(shared_u_627);
if((shared_kk_636 > f64(0.004)))shared_p_616.glow(shared_x_632,shared_y_634,shared_rad_621,shared_c_622,shared_kk_636);}}}
function scene_fn660(scene_t_661:f64=NaN):f64{return ease_inOutSine(clamp((((scene_t_661 - scene_T0_648)) / scene_SWEEP_642)));
return NaN;}
function scene_create_638(scene_o_666:Record804=changetype<Record804>(0)):Record704{scene_C_668=fit(scene_o_666.v_palette,8.0);scene_Rg_670=new Rng(scene_o_666.v_seed);scene_ps_672=new Particles(scene_Rg_670,scene_fn675,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],scene_C_668[i32(5.0)]);scene_lights_677=new Lights();
scene_A_679=shared_swing_475($object3433(8.0,-(33.0),52.0,0.6,0.1,0.08,-(0.5),1.0,3.5));
scene_W_681=21.0;
scene_wisps_683=[];
scene_t_685=0.0;scene_lastTear_687=0.0;
scene_tear_689=scene_fn692;
scene_addWisp_694=scene_fn700;
scene_impl_705=$object3434(scene_fn709,scene_fn734,scene_fn738,scene_fn755,scene_fn793);
return scene_impl_705;
return changetype<Record704>(0);}
function scene_fn675($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn692():f64{return smooth(scene_T2_652,scene_T3_654,scene_t_685);
return NaN;}
function scene_fn700(scene_x_701:f64=NaN,scene_y_702:f64=NaN,scene_far_703:bool=false):f64{return scene_wisps_683.push($object3435(scene_x_701,scene_y_702,scene_Rg_670.range(-(12.0),12.0),-(scene_Rg_670.range(8.0,26.0)),scene_Rg_670.range(0.5,0.9),0.0,scene_Rg_670.range(0.0,100.0),[],scene_far_703));
return NaN;}
function scene_fn709(scene_dt_710:f64=NaN):void{(scene_t_685 += scene_dt_710);
if(($logical3437=(scene_t_685 < f64(scene_WIND_640)),$logical3437?scene_Rg_670.chance(0.5):false)){const $bind3438:Array<f64>=shared_onSwing_465(scene_A_679,(scene_A_679.v_R - 4.0),0.0);let scene_x_713:f64=$bind3438[0];let scene_y_715:f64=$bind3438[1];
scene_ps_672.spawn(4.0,(scene_x_713 + scene_Rg_670.range(-(14.0),14.0)),(scene_y_715 + scene_Rg_670.range(-(8.0),8.0)),scene_Rg_670.range(-(10.0),10.0),scene_Rg_670.range(-(6.0),6.0),scene_Rg_670.range(0.3,0.5),scene_C_668[i32(5.0)],scene_Rg_670.range(1.5,2.5));}
if(($logical3440=($logical3439=(scene_t_685 > f64(scene_T0_648)),$logical3439?(scene_t_685 < f64(scene_T1_650)):false),$logical3440?scene_Rg_670.chance(0.5):false)){let scene_tr_717:Record1792=shared_travel_467(scene_A_679,((scene_A_679.v_span * scene_head_656(scene_t_685)) * scene_Rg_670.range(0.75,1.0)));
scene_ps_672.spawn(4.0,scene_tr_717.v_x,scene_tr_717.v_y,(scene_tr_717.v_dx * 20.0),-(scene_Rg_670.range(4.0,14.0)),scene_Rg_670.range(0.5,0.9),scene_C_668[i32(6.0)],scene_Rg_670.range(2.0,3.5),0.0,((sin(scene_tr_717.v_a) < f64(0.0))?support_PF_310.v_BACK:0.0));}
let scene_k_719:f64=scene_tear_689();
{let scene_u_721:f64=scene_lastTear_687;for(;(scene_u_721 < f64((scene_k_719 * 1.15)));(scene_u_721 += 0.022)){let scene_uu_723:f64=(Math.min(1.0,scene_u_721) * scene_A_679.v_span);let scene_tr_725:Record1792=shared_travel_467($object3441(scene_A_679,(scene_A_679.v_R - scene_Rg_670.range(0.0,8.0))),scene_uu_723);let scene_far_727:bool=(sin(scene_tr_725.v_a) < f64(0.0));
scene_addWisp_694(scene_tr_725.v_x,scene_tr_725.v_y,scene_far_727);
if(scene_Rg_670.chance(0.5))scene_ps_672.spawn(4.0,scene_tr_725.v_x,scene_tr_725.v_y,scene_Rg_670.range(-(10.0),10.0),-(scene_Rg_670.range(6.0,18.0)),scene_Rg_670.range(0.55,0.85),(scene_Rg_670.chance(0.5)?scene_C_668[i32(5.0)]:scene_C_668[i32(4.0)]),scene_Rg_670.range(2.5,4.5),0.0,(scene_far_727?support_PF_310.v_BACK:0.0));
if(scene_Rg_670.chance(0.2))scene_ps_672.spawn(6.0,(scene_tr_725.v_x + scene_Rg_670.range(-(3.0),3.0)),(scene_tr_725.v_y + scene_Rg_670.range(-(3.0),3.0)),0.0,-(6.0),scene_Rg_670.range(0.25,0.5),(scene_Rg_670.chance(0.5)?scene_C_668[i32(6.0)]:WHITE),scene_Rg_670.range(0.6,1.6),0.0,(scene_far_727?support_PF_310.v_BACK:0.0));}}
(scene_lastTear_687 = Math.max(scene_lastTear_687,(scene_k_719 * 1.15)));
{let scene_i_729:f64=(scene_wisps_683.length - 1.0);for(;(scene_i_729 >= f64(0.0));scene_i_729--){let scene_w_731:Record2377=scene_wisps_683[i32(scene_i_729)];
(scene_w_731.v_max += scene_dt_710);
if((scene_w_731.v_max > f64(scene_w_731.v_life))){scene_wisps_683.splice(i32(scene_i_729),i32(1.0));
continue;}
(scene_w_731.v_vy -= (30.0 * scene_dt_710));
(scene_w_731.v_vx += ((sin(((scene_w_731.v_max * 9.0) + scene_w_731.v_seed)) * 120.0) * scene_dt_710));
(scene_w_731.v_vx -= ((scene_w_731.v_vx * 2.0) * scene_dt_710));
(scene_w_731.v_vy -= ((scene_w_731.v_vy * 1.2) * scene_dt_710));
(scene_w_731.v_x += (scene_w_731.v_vx * scene_dt_710));
(scene_w_731.v_y += (scene_w_731.v_vy * scene_dt_710));
scene_w_731.v_pts.push([scene_w_731.v_x,scene_w_731.v_y]);
if((scene_w_731.v_pts.length > f64(14.0)))scene_w_731.v_pts.shift();}}
scene_ps_672.update(scene_dt_710);
scene_lights_677.update(scene_dt_710);}
function scene_fn734(scene_p_735:Writer=changetype<Writer>(0)):void{scene_impl_705.v_blade(scene_p_735,-(1.0));
scene_ps_672.draw(1);
scene_impl_705.v_threads(scene_p_735,true);}
function scene_fn738(scene_p_739:Writer=changetype<Writer>(0)):void{scene_impl_705.v_blade(scene_p_739,1.0);
if((scene_t_685 < f64((scene_WIND_640 + 0.05)))){const $bind3444:Array<f64>=shared_onSwing_465(scene_A_679,(scene_A_679.v_R - 3.0),0.0);let scene_x_742:f64=$bind3444[0];let scene_y_744:f64=$bind3444[1];
sparkle(scene_p_739,scene_x_742,scene_y_744,((6.0 * Math.min(1.0,(scene_t_685 / 0.04))) * ((1.0 - smooth((scene_WIND_640 - 0.02),(scene_WIND_640 + 0.05),scene_t_685)))),scene_C_668[i32(6.0)],scene_C_668[i32(5.0)],0.45);}
let scene_g_746:f64=((scene_t_685 - scene_T1_650) + 0.06);
if(($logical3445=(scene_g_746 > f64(0.0)),$logical3445?(scene_g_746 < f64(0.3)):false)){const $bind3446:Array<f64>=shared_onSwing_465(scene_A_679,(scene_A_679.v_R - 3.0),scene_A_679.v_span);let scene_x_749:f64=$bind3446[0];let scene_y_751:f64=$bind3446[1];
sparkle(scene_p_739,scene_x_749,scene_y_751,((9.0 * ease_outBack(Math.min(1.0,(scene_g_746 / 0.06)))) * ((1.0 - (scene_g_746 / 0.3)))),scene_C_668[i32(6.0)],scene_C_668[i32(5.0)],0.55);}
scene_ps_672.draw(0);
scene_impl_705.v_threads(scene_p_739,false);
scene_lights_677.draw();}
function scene_fn755(scene_p_756:Writer=changetype<Writer>(0),scene_half_757:f64=NaN):void{scene_U_759=(scene_A_679.v_span * scene_head_656(scene_t_685));scene_k_761=scene_tear_689();
if(($logical3447=(scene_U_759 < f64(0.02)),$logical3447?true:(scene_k_761 >= f64(1.0))))return;
scene_ramp_763=((scene_half_757 < f64(0.0))?[scene_C_668[i32(0.0)],scene_C_668[i32(0.0)],scene_C_668[i32(1.0)],scene_C_668[i32(2.0)],scene_C_668[i32(3.0)],scene_C_668[i32(4.0)],scene_C_668[i32(5.0)],scene_C_668[i32(6.0)]]:scene_C_668);
shared_smear_471(scene_p_756,scene_A_679,0.0,scene_U_759,scene_W_681,scene_fn770,scene_half_757,1.0);
shared_glowAlongF_473(scene_p_756,scene_A_679,(scene_A_679.v_R - 2.0),Math.max(0.0,(((scene_k_761 * 1.2) * scene_A_679.v_span) - 0.3)),scene_U_759,14.0,scene_C_668[i32(5.0)],scene_fn788,scene_half_757,0.25);}
function scene_fn770(scene_u_771:f64=NaN,scene_r_772:f64=NaN,scene_out_773:PaintValue=changetype<PaintValue>(0),scene_a_774:f64=NaN):f64{let scene_v_776:f64=(scene_u_771 / scene_U_759);let scene_w_778:f64=(scene_W_681 * pow(sin((Math.PI * pow(scene_v_776,1.7))),0.55));
if((scene_w_778 < f64(0.5)))return NaN;
let scene_q_780:f64=(((scene_A_679.v_R - scene_r_772)) / scene_w_778);
if(($logical3448=(scene_q_780 < f64(0.0)),$logical3448?true:(scene_q_780 > f64(1.0))))return NaN;
let scene_n_782:f64=rand(Math.floor((scene_u_771 * 40.0)),Math.floor(scene_r_772),7.0);
if(($logical3449=(scene_k_761 > f64(0.0)),$logical3449?(((scene_u_771 / scene_A_679.v_span)) < f64(((scene_k_761 * 1.2) - (scene_n_782 * 0.2)))):false))return NaN;
let scene_ci_784:f64=((scene_q_780 < f64(0.08))?7.0:((scene_q_780 < f64(0.16))?6.0:((scene_q_780 < f64(0.25))?5.0:((scene_q_780 < f64(0.4))?4.0:((scene_q_780 < f64(0.62))?3.0:2.0)))));
(scene_out_773.c = scene_ramp_763[i32((($logical3450=(scene_t_685 > f64(scene_T1_650)),$logical3450?(scene_q_780 < f64(0.2)):false)?(scene_ci_784 - 1.0):scene_ci_784))]);
(scene_out_773.a = Math.min(1.0,(scene_v_776 / 0.25)));
return NaN;}
function scene_fn788(scene_u_789:f64=NaN):f64{return (0.3 * ((scene_u_789 / scene_U_759)));
return NaN;}
function scene_fn793(scene_p_794:Writer=changetype<Writer>(0),scene_back_795:bool=false):void{{const $items3451=scene_wisps_683;for(let $i3452:i32=0;$i3452<$items3451.length;$i3452++){let scene_w_797:Record2377=$items3451[$i3452];{if((scene_w_797.v_far != scene_back_795))continue;
let scene_life_799:f64=(1.0 - (scene_w_797.v_max / scene_w_797.v_life));
{let scene_i_801:f64=1.0;for(;(scene_i_801 < f64(scene_w_797.v_pts.length));scene_i_801++){let scene_f_803:f64=(scene_i_801 / scene_w_797.v_pts.length);
scene_p_794.line(scene_w_797.v_pts[i32((scene_i_801 - 1.0))][i32(0.0)],scene_w_797.v_pts[i32((scene_i_801 - 1.0))][i32(1.0)],scene_w_797.v_pts[i32(scene_i_801)][i32(0.0)],scene_w_797.v_pts[i32(scene_i_801)][i32(1.0)],((scene_f_803 > f64(0.75))?scene_C_668[i32(6.0)]:((scene_f_803 > f64(0.4))?scene_C_668[i32(5.0)]:scene_C_668[i32(3.0)])),(scene_life_799 * ((0.3 + (0.7 * scene_f_803)))));}}
if((scene_life_799 > f64(0.5)))scene_p_794.glow(scene_w_797.v_x,scene_w_797.v_y,5.0,scene_C_668[i32(5.0)],(0.25 * scene_life_799));}}}}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record820=$object3453(1.0,2.0,4.0);
let support_B_312:Record832=$object3454(0.0,1.0,2.0);
let shared_swing_475:((a0:Record519)=>Record519)=shared_fn479;
let scene_WIND_640:f64=0.08;let scene_SWEEP_642:f64=0.34;let scene_HANG_644:f64=0.14;let scene_TEAR_646:f64=0.55;
let scene_T0_648:f64=scene_WIND_640;let scene_T1_650:f64=(scene_WIND_640 + scene_SWEEP_642);let scene_T2_652:f64=(scene_T1_650 + scene_HANG_644);let scene_T3_654:f64=(scene_T2_652 + scene_TEAR_646);
let scene_head_656:((a0:f64)=>f64)=scene_fn660;
function $array3419(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3421(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3422(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record519):Record519{const r=new Record519();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_span))r.v_span=a8.v_span;return r;}
function $object3426(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1792{const r=new Record1792();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3432(a0:Rng,a1:((a0:f64)=>f64),a2:f64):Record2304{const r=new Record2304();r.v_rng=a0;r.v_ground=a1;r.v_haze=a2;return r;}
function $object3433(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record519{const r=new Record519();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_k=a4;r.v_rot=a5;r.v_a0=a6;r.v_dir=a7;r.v_span=a8;return r;}
function $object3434(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void),a3:((a0:Writer,a1:f64)=>void),a4:((a0:Writer,a1:bool)=>void)):Record704{const r=new Record704();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;r.v_blade=a3;r.v_threads=a4;return r;}
function $object3435(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<Array<f64>>,a8:bool):Record2377{const r=new Record2377();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_life=a4;r.v_max=a5;r.v_seed=a6;r.v_pts=a7;r.v_far=a8;return r;}
function $object3441(a0:Record519,a1:f64):Record519{const r=new Record519();if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_span))r.v_span=a0.v_span;r.v_R=a1;return r;}
function $object3453(a0:f64,a1:f64,a2:f64):Record820{const r=new Record820();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3454(a0:f64,a1:f64,a2:f64):Record832{const r=new Record832();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3456(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record877,a12:f64,a13:f64):Record877{const r=new Record877();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3464(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3466():Record842{const r=new Record842();return r;}
let savedFx:Record704=changetype<Record704>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record804();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_638(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
