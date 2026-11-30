// Native port of melee/heavy-cleave; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record3506{v_a0:f64=NaN;v_dir:f64=NaN;v_sy:f64=NaN;v_k:f64=NaN;v_R:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;}
class Record671{v_light:f64=NaN;v_shade:f64=NaN;v_body:f64=NaN;v_dust:f64=NaN;v_dark:f64=NaN;}
class Record670{v_s:f64=NaN;v_life:f64=NaN;v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_max:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_dusted:bool=false;}
class Record2986{v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_at:f64=NaN;v_fork:bool=false;}
class Record3023{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record1111{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record3422{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3448{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3620{v_a:f64=NaN;v_r:f64=NaN;v_v:f64=NaN;v_arc:f64=NaN;}
class Record3934{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record670>=changetype<Array<Record670>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record3448=$object5709()){(this.v_list = []);
(this.v_ground = ($nullish5710=support_opts_320.v_ground,($nullish5710==null?(support_fn323):$nullish5710)));}
add(support_b_330:Record670=changetype<Record670>(0)):void{let support_life_332:f64=($nullish5698=support_b_330.v_life,(isNaN($nullish5698)?1.0:$nullish5698));
this.v_list.push($object5699(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record670=this.v_list[i32(support_i_344)];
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
if(($logical5702=($logical5701=(support_b_346.v_g <= f64(0.0)),$logical5701?true:(support_b_346.v_y < f64(support_floor_348))),$logical5702?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical5703=(support_b_346.v_bounce > f64(0.0)),$logical5703?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items5704=this.v_list;for(let $i5705:i32=0;$i5705<$items5704.length;$i5705++){let support_b_358:Record670=$items5704[$i5705];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array5707((($nullish5708=support_b_358.v_ramp,($nullish5708==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish5708))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record1129{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1141{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5627:bool=false;
let $logical5631:bool=false;
let $logical5632:f64=NaN;
let $logical5633:f64=NaN;
let $logical5635:f64=NaN;
let $logical5638:bool=false;
let $logical5640:bool=false;
let $logical5641:bool=false;
let $logical5651:bool=false;
let $logical5652:bool=false;
let $logical5658:bool=false;
let $logical5665:bool=false;
let $logical5667:bool=false;
let $logical5668:bool=false;
let $logical5669:bool=false;
let $logical5670:bool=false;
let $logical5671:bool=false;
let $logical5672:bool=false;
let $logical5673:bool=false;
let $logical5675:bool=false;
let $logical5677:bool=false;
let $logical5678:bool=false;
let $logical5681:bool=false;
let $logical5684:bool=false;
let $logical5685:bool=false;
let $logical5687:bool=false;
let $logical5688:bool=false;
let $logical5689:bool=false;
let $logical5692:bool=false;
let $logical5695:bool=false;
let $nullish5698:f64=NaN;
let $logical5701:bool=false;
let $logical5702:bool=false;
let $logical5703:bool=false;
let $nullish5706:Array<f64>=changetype<Array<f64>>(0);
let $nullish5708:Array<f64>=changetype<Array<f64>>(0);
let $nullish5710:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_c_1062:Record2986=changetype<Record2986>(0);
let scene_fade_1060:f64=NaN;
let scene_heat_1058:f64=NaN;
let scene_th_1092:f64=NaN;
let scene_p_1052:Writer=changetype<Writer>(0);
let scene_shrink_949:f64=NaN;
let scene_gone_947:f64=NaN;
let scene_T_945:f64=NaN;
let scene_U_943:f64=NaN;
let scene_tt_941:f64=NaN;
let scene_rim_939:bool=false;
let scene_w0_937:f64=NaN;
let scene_s_936:Record3506=changetype<Record3506>(0);
let scene_arc_927:((a0:Writer,a1:Record3506,a2:f64,a3:f64,a4:bool)=>void)=changetype<((a0:Writer,a1:Record3506,a2:f64,a3:f64,a4:bool)=>void)>(0);
let scene_hit_925:bool=false;
let scene_t_923:f64=NaN;
let scene_shards_916:Array<Record3620>=changetype<Array<Record3620>>(0);
let scene_spikes_907:Array<Record3023>=changetype<Array<Record3023>>(0);
let scene_lines_905:Array<Record2986>=changetype<Array<Record2986>>(0);
let scene_GLINT_903:Array<f64>=changetype<Array<f64>>(0);
let scene_X_901:f64=NaN;
let scene_WE_898:f64=NaN;
let scene_W_896:f64=NaN;
let scene_E_894:Record3506=changetype<Record3506>(0);
let scene_U1_892:f64=NaN;
let scene_A_890:Record3506=changetype<Record3506>(0);
let scene_lights_888:Lights=changetype<Lights>(0);
let scene_bits_886:support_Class314=changetype<support_Class314>(0);
let scene_ps_884:Particles=changetype<Particles>(0);
let scene_st_877:Record671=changetype<Record671>(0);
let scene_R_875:Rng=changetype<Rng>(0);
let scene_n_873:f64=NaN;
let scene_C_871:Array<f64>=changetype<Array<f64>>(0);
let shared_ly_685:f64=NaN;
let shared_lx_683:f64=NaN;
let shared_fade_681:f64=NaN;
let shared_r_679:f64=NaN;
let shared_st_677:Record671=changetype<Record671>(0);
let shared_b_676:Record670=changetype<Record670>(0);
let shared_rIn_574:f64=NaN;
let shared_pad_560:f64=NaN;
let shared_half_559:f64=NaN;
let shared_fn_558:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_556:f64=NaN;
let shared_u0_555:f64=NaN;
let shared_s_554:Record3506=changetype<Record3506>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array5626(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical5627=(support_r_434 <= f64(0.0)),$logical5627?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array5628(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn491(shared_o_492:Record3506=changetype<Record3506>(0)):Record3506{return ($object5629(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_492));
return changetype<Record3506>(0);}
function shared_onSwing_465(shared_s_499:Record3506=changetype<Record3506>(0),shared_r_500:f64=NaN,shared_u_501:f64=NaN):Array<f64>{let shared_a_503:f64=(shared_s_499.v_a0 + (shared_s_499.v_dir * shared_u_501));let shared_lx_505:f64=(cos(shared_a_503) * shared_r_500);let shared_ly_507:f64=(((sin(shared_a_503) * shared_r_500) * shared_s_499.v_sy) - (shared_s_499.v_k * ((shared_s_499.v_R - shared_r_500))));let shared_c_509:f64=cos(shared_s_499.v_rot);let shared_n_511:f64=sin(shared_s_499.v_rot);
return [((shared_s_499.v_cx + (shared_lx_505 * shared_c_509)) - (shared_ly_507 * shared_n_511)),((shared_s_499.v_cy + (shared_lx_505 * shared_n_511)) + (shared_ly_507 * shared_c_509))];
return changetype<Array<f64>>(0);}
function shared_plane_467(shared_s_518:Record3506=changetype<Record3506>(0),shared_x_519:f64=NaN,shared_y_520:f64=NaN):Array<f64>{let shared_c_522:f64=cos(shared_s_518.v_rot);let shared_n_524:f64=sin(shared_s_518.v_rot);let shared_dx_526:f64=(shared_x_519 - shared_s_518.v_cx);let shared_dy_528:f64=(shared_y_520 - shared_s_518.v_cy);let shared_lx_530:f64=((shared_dx_526 * shared_c_522) + (shared_dy_528 * shared_n_524));let shared_ly_532:f64=((-(shared_dx_526) * shared_n_524) + (shared_dy_528 * shared_c_522));
if(!(truth(shared_s_518.v_k)))return [hypot(shared_lx_530,(shared_ly_532 / shared_s_518.v_sy)),atan2((shared_ly_532 / shared_s_518.v_sy),shared_lx_530)];
let shared_m_534:f64=(shared_ly_532 + (shared_s_518.v_k * shared_s_518.v_R));let shared_A_536:f64=((shared_s_518.v_sy * shared_s_518.v_sy) - (shared_s_518.v_k * shared_s_518.v_k));let shared_B_538:f64=((2.0 * shared_m_534) * shared_s_518.v_k);let shared_Cc_540:f64=((((shared_lx_530 * shared_lx_530) * shared_s_518.v_sy) * shared_s_518.v_sy) + (shared_m_534 * shared_m_534));
let shared_r_542:f64=(((-(shared_B_538) + Math.sqrt(((shared_B_538 * shared_B_538) + ((4.0 * shared_A_536) * shared_Cc_540))))) / ((2.0 * shared_A_536)));
return [shared_r_542,atan2((((shared_m_534 - (shared_s_518.v_k * shared_r_542))) / shared_s_518.v_sy),shared_lx_530)];
return changetype<Array<f64>>(0);}
function shared_smear_469(shared_p_553:Writer=changetype<Writer>(0),$arg1:Record3506=changetype<Record3506>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_557:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_554=$arg1;shared_u0_555=$arg2;shared_u1_556=$arg3;shared_fn_558=$arg5;shared_half_559=$arg6;shared_pad_560=$arg7;if(((shared_u1_556 - shared_u0_555) < f64(0.005)))return;
let shared_c_562:f64=cos(shared_s_554.v_rot);let shared_n_564:f64=sin(shared_s_554.v_rot);let shared_A_566:f64=((shared_s_554.v_R + shared_pad_560) + 1.0);let shared_Bn_568:f64=((shared_A_566 * shared_s_554.v_sy) + (shared_s_554.v_k * ((shared_wMax_557 + 2.0))));
let shared_hx_570:f64=(hypot((shared_A_566 * shared_c_562),(shared_Bn_568 * shared_n_564)) + 1.0);let shared_hy_572:f64=(hypot((shared_A_566 * shared_n_564),(shared_Bn_568 * shared_c_562)) + 1.0);shared_rIn_574=((shared_s_554.v_R - shared_wMax_557) - 1.0);
let shared_over_576:f64=(((Math.abs(shared_n_564) * shared_A_566) + (shared_s_554.v_k * ((shared_wMax_557 + 2.0)))) + 2.0);let shared_y0_578:f64=((shared_half_559 > f64(0.0))?(shared_s_554.v_cy - shared_over_576):(shared_s_554.v_cy - shared_hy_572));let shared_y1_580:f64=((shared_half_559 < f64(0.0))?(shared_s_554.v_cy + shared_over_576):(shared_s_554.v_cy + shared_hy_572));
shared_p_553.shade((shared_s_554.v_cx - shared_hx_570),shared_y0_578,(shared_s_554.v_cx + shared_hx_570),shared_y1_580,shared_fn586);}
function shared_fn586(shared_x_587:f64=NaN,shared_y_588:f64=NaN,shared_out_589:PaintValue=changetype<PaintValue>(0)):f64{const $bind5630:Array<f64>=shared_plane_467(shared_s_554,shared_x_587,shared_y_588);let shared_r_592:f64=$bind5630[0];let shared_a_594:f64=$bind5630[1];
if(($logical5631=(shared_r_592 > f64((shared_s_554.v_R + shared_pad_560))),$logical5631?true:(shared_r_592 < f64(shared_rIn_574))))return NaN;
if(($logical5632=shared_half_559,truth($logical5632)?((((sin(shared_a_594) < f64(0.0))?-(1.0):1.0)) != shared_half_559):false))return NaN;
let shared_u_596:f64=(((shared_s_554.v_dir * ((shared_a_594 - shared_s_554.v_a0)))) % TAU);
if((shared_u_596 < f64(0.0)))(shared_u_596 += TAU);
while((shared_u_596 < f64(shared_u0_555)))(shared_u_596 += TAU);
if((shared_u_596 > f64(shared_u1_556)))return NaN;
return shared_fn_558(shared_u_596,shared_r_592,shared_out_589,shared_a_594);
return NaN;}
function shared_traceF_471(shared_p_608:Writer=changetype<Writer>(0),shared_s_609:Record3506=changetype<Record3506>(0),shared_r_610:f64=NaN,shared_u0_611:f64=NaN,shared_u1_612:f64=NaN,shared_c_613:f64=NaN,shared_a_614:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_615:f64=0.0,shared_step_616:f64=0.6):void{let shared_du_618:f64=(shared_step_616 / Math.max(4.0,shared_r_610));
{let shared_u_620:f64=shared_u0_611;for(;(shared_u_620 <= f64(shared_u1_612));(shared_u_620 += shared_du_618)){let shared_g_622:f64=(shared_s_609.v_a0 + (shared_s_609.v_dir * shared_u_620));
if(($logical5633=shared_half_615,truth($logical5633)?((((sin(shared_g_622) < f64(0.0))?-(1.0):1.0)) != shared_half_615):false))continue;
const $bind5634:Array<f64>=shared_onSwing_465(shared_s_609,shared_r_610,shared_u_620);let shared_x_625:f64=$bind5634[0];let shared_y_627:f64=$bind5634[1];let shared_k_629:f64=shared_a_614(shared_u_620);
if((shared_k_629 > f64(0.0)))shared_p_608.dot(shared_x_625,shared_y_627,shared_c_613,shared_k_629);}}}
function shared_glowAlongF_473(shared_p_642:Writer=changetype<Writer>(0),shared_s_643:Record3506=changetype<Record3506>(0),shared_r_644:f64=NaN,shared_u0_645:f64=NaN,shared_u1_646:f64=NaN,shared_rad_647:f64=NaN,shared_c_648:f64=NaN,shared_k_649:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_650:f64=0.0,shared_step_651:f64=0.35):void{{let shared_u_653:f64=shared_u0_645;for(;(shared_u_653 <= f64(shared_u1_646));(shared_u_653 += shared_step_651)){let shared_g_655:f64=(shared_s_643.v_a0 + (shared_s_643.v_dir * shared_u_653));
if(($logical5635=shared_half_650,truth($logical5635)?((((sin(shared_g_655) < f64(0.0))?-(1.0):1.0)) != shared_half_650):false))continue;
const $bind5636:Array<f64>=shared_onSwing_465(shared_s_643,shared_r_644,shared_u_653);let shared_x_658:f64=$bind5636[0];let shared_y_660:f64=$bind5636[1];let shared_kk_662:f64=shared_k_649(shared_u_653);
if((shared_kk_662 > f64(0.004)))shared_p_642.glow(shared_x_658,shared_y_660,shared_rad_647,shared_c_648,shared_kk_662);}}}
function shared_stone_475(shared_c_667:f64=NaN):Record671{(shared_c_667 = hex(shared_c_667));
return $object5637(mix(scale(shared_c_667,1.35),WHITE,0.08),shared_c_667,scale(shared_c_667,0.64),mix(scale(shared_c_667,1.2),rgb(150.0,140.0,150.0),0.3),scale(shared_c_667,0.42));
return changetype<Record671>(0);}
function shared_rock_477(shared_p_675:Writer=changetype<Writer>(0),$arg1:Record670=changetype<Record670>(0),$arg2:Record671=changetype<Record671>(0)):void{shared_b_676=$arg1;shared_st_677=$arg2;shared_r_679=(0.6 + (shared_b_676.v_s * 0.75));shared_fade_681=Math.min(1.0,(shared_b_676.v_life / 0.5));shared_lx_683=((cos(shared_b_676.v_a) * shared_r_679) * 0.4);shared_ly_685=((sin(shared_b_676.v_a) * shared_r_679) * 0.4);
shared_p_675.shade(((shared_b_676.v_x - shared_r_679) - 1.0),((shared_b_676.v_y - shared_r_679) - 1.0),((shared_b_676.v_x + shared_r_679) + 1.0),((shared_b_676.v_y + shared_r_679) + 1.0),shared_fn691);}
function shared_fn691(shared_x_692:f64=NaN,shared_y_693:f64=NaN,shared_out_694:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_696:f64=(shared_x_692 - shared_b_676.v_x);let shared_dy_698:f64=(shared_y_693 - shared_b_676.v_y);let shared_d_700:f64=hypot((shared_dx_696 * 1.15),shared_dy_698);
if((shared_d_700 > f64((shared_r_679 + 0.9))))return NaN;
let shared_lit_702:f64=((shared_dx_696 * shared_lx_683) + (shared_dy_698 * shared_ly_685));
(shared_out_694.c = ((shared_d_700 > f64(shared_r_679))?shared_OUTLINE_669:((shared_lit_702 < f64(-(0.4)))?shared_st_677.v_light:((shared_lit_702 > f64(0.6))?shared_st_677.v_shade:shared_st_677.v_body))));
(shared_out_694.a = shared_fade_681);
return NaN;}
function shared_cracks_479(shared_R_712:Rng=changetype<Rng>(0),shared_x0_713:f64=NaN,shared_n_714:f64=NaN,shared_reach_715:f64=NaN,shared_depth_716:f64=7.0,shared_bias_717:f64=0.3):Array<Record2986>{let shared_out_719:Array<Record2986>=[];
{let shared_i_721:f64=0.0;for(;(shared_i_721 < f64(shared_n_714));shared_i_721++){let shared_side_723:f64=(shared_R_712.chance((0.5 + (shared_bias_717 * 0.5)))?1.0:-(1.0));let shared_L_725:f64=((shared_reach_715 * shared_R_712.range(0.45,1.0)) * (((shared_i_721 < f64(2.0))?1.0:0.7)));let shared_pts_727:Array<Array<f64>>=[[(shared_x0_713 + (shared_side_723 * shared_R_712.range(0.0,1.5))),0.0]];
let shared_x_729:f64=shared_pts_727[i32(0.0)][i32(0.0)];let shared_y_731:f64=0.0;
while(($logical5638=(Math.abs((shared_x_729 - shared_x0_713)) < f64(shared_L_725)),$logical5638?(shared_y_731 < f64(shared_depth_716)):false)){(shared_x_729 += (shared_side_723 * shared_R_712.range(1.5,3.5)));
(shared_y_731 = Math.min(shared_depth_716,Math.max(0.0,(shared_y_731 + (shared_R_712.range(-(0.6),1.6) * (((Math.abs((shared_x_729 - shared_x0_713)) > f64(3.0))?1.0:0.3)))))));
shared_pts_727.push([round(shared_x_729),round(shared_y_731)]);
if(($logical5641=($logical5640=shared_R_712.chance(0.18),$logical5640?(shared_pts_727.length > f64(3.0)):false),$logical5641?(shared_y_731 < f64((shared_depth_716 - 2.0))):false)){let shared_f_733:Array<Array<f64>>=[[round(shared_x_729),round(shared_y_731)]];
let shared_fx_735:f64=shared_x_729;let shared_fy_737:f64=shared_y_731;
{let shared_j_739:f64=shared_R_712.int(1.0,3.0);for(;(shared_j_739 > f64(0.0));shared_j_739--)((((shared_fx_735 += (shared_side_723 * shared_R_712.range(1.0,3.0)))) , ((shared_fy_737 += shared_R_712.range(0.8,2.0)))) , shared_f_733.push([round(shared_fx_735),round(Math.min((shared_depth_716 + 1.0),shared_fy_737))]));}
shared_out_719.push($object5643(shared_f_733,(Math.abs((shared_x_729 - shared_x0_713)) / shared_reach_715),true));}}
shared_out_719.push($object5645(shared_pts_727,0.0,false));}}
return shared_out_719;
return changetype<Array<Record2986>>(0);}
function shared_star_481(shared_p_752:Writer=changetype<Writer>(0),shared_x_753:f64=NaN,shared_y_754:f64=NaN,shared_spikes_755:Array<Record3023>=changetype<Array<Record3023>>(0),shared_sc_756:f64=NaN,shared_th_757:f64=NaN,shared_core_758:f64=NaN,shared_body_759:f64=NaN,shared_inner_760:f64=NaN,shared_rim_761:f64=NaN):void{{const $items5647=[0.0,1.0,2.0];for(let $i5648:i32=0;$i5648<$items5647.length;$i5648++){let shared_pass_763:f64=$items5647[$i5648];{const $items5649=shared_spikes_755;for(let $i5650:i32=0;$i5650<$items5649.length;$i5650++){let shared_s_765:Record3023=$items5649[$i5650];{let shared_c_767:f64=cos(shared_s_765.v_a);let shared_sn_769:f64=sin(shared_s_765.v_a);let shared_L_771:f64=(shared_s_765.v_len * shared_sc_756);
{let shared_d_773:f64=0.0;for(;(shared_d_773 <= f64(shared_L_771));(shared_d_773 += 0.5)){let shared_hw0_775:f64=(((shared_s_765.v_w * shared_th_757) * ((1.0 - (shared_d_773 / shared_L_771)))) * Math.min(1.0,(0.5 + (shared_d_773 / 3.0))));let shared_hw_777:f64=((shared_pass_763 == 0.0)?(shared_hw0_775 + 0.8):((shared_pass_763 == 1.0)?shared_hw0_775:(shared_hw0_775 * 0.45)));
if(($logical5651=(shared_pass_763 == 2.0),$logical5651?(shared_d_773 > f64((shared_L_771 * 0.55))):false))break;
{let shared_o_779:f64=-(shared_hw_777);for(;(shared_o_779 <= f64(shared_hw_777));(shared_o_779 += 0.5))shared_p_752.px(((shared_x_753 + (shared_c_767 * shared_d_773)) - (shared_sn_769 * shared_o_779)),((shared_y_754 + (shared_sn_769 * shared_d_773)) + (shared_c_767 * shared_o_779)),((shared_pass_763 == 0.0)?shared_rim_761:((shared_pass_763 == 1.0)?(((shared_d_773 < f64((shared_L_771 * 0.35)))?shared_inner_760:shared_body_759)):shared_core_758)));}}}}}}}}
let shared_r_781:f64=((2.4 * shared_sc_756) * Math.sqrt(shared_th_757));
shared_p_752.circle(shared_x_753,shared_y_754,(shared_r_781 + 0.8),shared_inner_760);
shared_p_752.circle(shared_x_753,shared_y_754,shared_r_781,shared_core_758);}
function shared_sliver_483(shared_p_792:Writer=changetype<Writer>(0),shared_x_793:f64=NaN,shared_y_794:f64=NaN,shared_a_795:f64=NaN,shared_r_796:f64=NaN,shared_arc_797:f64=NaN,shared_c_798:f64=NaN,shared_k_799:f64=NaN):void{let shared_n_801:f64=Math.ceil(((shared_r_796 * shared_arc_797) * 2.2));
{let shared_j_803:f64=0.0;for(;(shared_j_803 <= f64(shared_n_801));shared_j_803++){let shared_u_805:f64=((shared_j_803 / shared_n_801) - 0.5);let shared_th_807:f64=(shared_a_795 + (shared_u_805 * shared_arc_797));let shared_w_809:f64=(1.4 * ((1.0 - (Math.abs(shared_u_805) * 2.0))));
{let shared_o_811:f64=(-(shared_w_809) * 0.5);for(;(shared_o_811 <= f64(((shared_w_809 * 0.5) + 0.01)));(shared_o_811 += 0.5))shared_p_792.dot((shared_x_793 + (cos(shared_th_807) * ((shared_r_796 + shared_o_811)))),(shared_y_794 + (sin(shared_th_807) * ((shared_r_796 + shared_o_811)))),shared_c_798,shared_k_799);}}}}
function shared_along_485(shared_pts_818:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_len_819:f64=NaN,shared_fn_820:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)>(0)):void{let shared_d_822:f64=0.0;
{let shared_i_824:f64=1.0;for(;($logical5652=(shared_i_824 < f64(shared_pts_818.length)),$logical5652?(shared_d_822 < f64(shared_len_819)):false);shared_i_824++){const $bind5653:Array<f64>=shared_pts_818[i32((shared_i_824 - 1.0))];let shared_x0_827:f64=$bind5653[0];let shared_y0_829:f64=$bind5653[1];const $bind5654:Array<f64>=shared_pts_818[i32(shared_i_824)];let shared_x1_832:f64=$bind5654[0];let shared_y1_834:f64=$bind5654[1];let shared_l_836:f64=hypot((shared_x1_832 - shared_x0_827),(shared_y1_834 - shared_y0_829));let shared_f_838:f64=Math.min(1.0,(((shared_len_819 - shared_d_822)) / shared_l_836));
shared_fn_820(shared_x0_827,shared_y0_829,(shared_x0_827 + (((shared_x1_832 - shared_x0_827)) * shared_f_838)),(shared_y0_829 + (((shared_y1_834 - shared_y0_829)) * shared_f_838)),shared_d_822);
(shared_d_822 += shared_l_836);}}}
function scene_fn856(scene_t_857:f64=NaN):f64{return ease_inQuad(clamp((((scene_t_857 - scene_RAISE_842)) / scene_SWING_844)));
return NaN;}
function scene_fn863(scene_f_864:f64=NaN):f64{return (scene_RAISE_842 + (scene_SWING_844 * Math.sqrt(clamp(scene_f_864))));
return NaN;}
function scene_create_840(scene_o_869:Record1111=changetype<Record1111>(0)):Record3934{scene_C_871=fit(scene_o_869.v_palette,8.0);scene_n_873=scene_C_871.length;scene_R_875=new Rng(scene_o_869.v_seed);scene_st_877=shared_stone_475(scene_o_869.v_stone);let scene_floor_879:((a0:f64)=>f64)=scene_fn882;
scene_ps_884=new Particles(scene_R_875,scene_floor_879,[scene_C_871[i32(6.0)],scene_C_871[i32(5.0)],scene_C_871[i32(4.0)],scene_C_871[i32(3.0)]],0);scene_bits_886=new support_Class314($object5656(scene_floor_879));scene_lights_888=new Lights();
scene_A_890=shared_swing_487($object5657(3.0,-(22.0),37.0,0.88,0.32,-(2.45),1.0));
scene_U1_892=0.0;
while(($logical5658=(shared_onSwing_465(scene_A_890,scene_A_890.v_R,scene_U1_892)[i32(1.0)] < f64(-(0.5))),$logical5658?(scene_U1_892 < f64(4.0)):false))(scene_U1_892 += 0.005);
scene_E_894=$object5659(scene_A_890,(scene_A_890.v_R * 0.76));scene_W_896=16.0;scene_WE_898=5.0;
const $bind5660:Array<f64>=shared_onSwing_465(scene_A_890,(scene_A_890.v_R - 2.0),scene_U1_892);scene_X_901=$bind5660[0];scene_GLINT_903=shared_onSwing_465(scene_A_890,(scene_A_890.v_R - 3.0),0.0);
scene_lines_905=shared_cracks_479(scene_R_875,scene_X_901,4.0,40.0,7.0,0.4);
scene_spikes_907=$array5661([-(Math.PI),-(2.7),-(2.15),-(1.62),-(1.05),-(0.45),0.0],scene_fn912);
scene_shards_916=$array5662([-(2.5),-(1.9),-(1.2),-(0.6)],scene_fn920);
scene_t_923=0.0;scene_hit_925=false;
scene_arc_927=scene_fn934;
return $object5663(scene_fn977,scene_fn1028,scene_fn1051);
return changetype<Record3934>(0);}
function scene_fn882($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn912(scene_a_913:f64=NaN,scene_i_914:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record3023{return ($object5664((scene_a_913 + scene_R_875.range(-(0.08),0.08)),(((($logical5665=(scene_i_914 == 0.0),$logical5665?true:(scene_i_914 == 6.0))?20.0:((scene_i_914 == 3.0)?15.0:9.0))) + scene_R_875.range(0.0,4.0)),(1.6 + scene_R_875.range(0.0,0.6))));
return changetype<Record3023>(0);}
function scene_fn920(scene_a_921:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record3620{return ($object5666((scene_a_921 + scene_R_875.range(-(0.15),0.15)),(8.0 + scene_R_875.range(0.0,3.0)),scene_R_875.range(80.0,130.0),scene_R_875.range(0.35,0.6)));
return changetype<Record3620>(0);}
function scene_fn934(scene_p_935:Writer=changetype<Writer>(0),$arg1:Record3506=changetype<Record3506>(0),$arg2:f64=NaN,scene_lag_938:f64=NaN,$arg4:bool=false):void{scene_s_936=$arg1;scene_w0_937=$arg2;scene_rim_939=$arg4;scene_tt_941=(scene_t_923 - scene_lag_938);scene_U_943=(scene_U1_892 * scene_head_852(scene_tt_941));scene_T_945=(scene_U1_892 * smooth((scene_HIT_846 + scene_HOLD_848),((scene_HIT_846 + scene_HOLD_848) + scene_TRAIL_850),scene_tt_941));
if(($logical5667=(scene_U_943 < f64(0.02)),$logical5667?true:(scene_T_945 >= f64((scene_U_943 - 0.02)))))return;
scene_gone_947=smooth((scene_HIT_846 + scene_HOLD_848),((scene_HIT_846 + scene_HOLD_848) + scene_TRAIL_850),scene_tt_941);scene_shrink_949=(1.0 - (0.75 * scene_gone_947));
shared_smear_469(scene_p_935,scene_s_936,scene_T_945,scene_U_943,scene_w0_937,scene_fn955,0.0,1.0);
if(scene_rim_939)shared_glowAlongF_473(scene_p_935,scene_s_936,(scene_s_936.v_R - (scene_w0_937 * 0.4)),scene_T_945,scene_U_943,(7.0 + (scene_w0_937 * 0.5)),scene_C_871[i32(4.0)],scene_fn972,0.0,0.35);}
function scene_fn955(scene_u_956:f64=NaN,scene_r_957:f64=NaN,scene_out_958:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let scene_age_960:f64=Math.max(0.0,(scene_tt_941 - scene_passedAt_859((scene_u_956 / scene_U1_892))));let scene_v_962:f64=(((scene_u_956 - scene_T_945)) / ((scene_U_943 - scene_T_945)));
let scene_w_964:f64=((scene_w0_937 * scene_shrink_949) * pow(sin((Math.PI * pow(scene_v_962,2.2))),0.6));
if((scene_w_964 < f64(0.4)))return NaN;
let scene_q_966:f64=(((scene_s_936.v_R - scene_r_957)) / scene_w_964);
if(($logical5668=(scene_q_966 < f64(0.0)),$logical5668?true:(scene_q_966 > f64(1.0))))return NaN;
let scene_ci_968:f64=(($logical5670=($logical5669=scene_rim_939,$logical5669?(scene_q_966 < f64(0.22)):false),$logical5670?(scene_age_960 < f64(0.12)):false)?0.0:round(((((((scene_q_966 * ((scene_n_873 - 1.0))) * 0.62) + (scene_age_960 * 7.0)) + (Math.max(0.0,(scene_tt_941 - scene_HIT_846)) * 10.0)) - (scene_v_962 * 0.8)) + ((scene_rim_939?0.7:1.7)))));
(scene_out_958.c = scene_C_871[i32(((scene_n_873 - 1.0) - clamp(scene_ci_968,0.0,(scene_n_873 - 1.0))))]);
(scene_out_958.a = (Math.min(1.0,(scene_v_962 / 0.35)) * ((1.2 - scene_gone_947))));
return NaN;}
function scene_fn972(scene_u_973:f64=NaN):f64{return ((0.26 * exp((-(Math.max(0.0,(scene_tt_941 - scene_passedAt_859((scene_u_973 / scene_U1_892))))) / 0.2))) * ((((scene_u_973 - scene_T_945)) / ((scene_U_943 - scene_T_945)))));
return NaN;}
function scene_fn977(scene_dt_978:f64=NaN):void{(scene_t_923 += scene_dt_978);
if(($logical5671=(scene_t_923 < f64((scene_RAISE_842 - 0.04))),$logical5671?scene_R_875.chance(0.35):false)){let scene_a_980:f64=scene_R_875.range(0.0,TAU);let scene_D_982:f64=scene_R_875.range(14.0,26.0);let scene_T_984:f64=scene_R_875.range(0.14,0.2);let scene_v_986:f64=(((scene_D_982 * 3.0)) / ((exp((3.0 * scene_T_984)) - 1.0)));
scene_ps_884.spawn(2.0,(scene_GLINT_903[i32(0.0)] + (cos(scene_a_980) * scene_D_982)),(scene_GLINT_903[i32(1.0)] + (sin(scene_a_980) * scene_D_982)),(-(cos(scene_a_980)) * scene_v_986),(-(sin(scene_a_980)) * scene_v_986),scene_T_984,(scene_R_875.chance(0.5)?scene_C_871[i32(5.0)]:scene_C_871[i32(4.0)]));}
if(($logical5673=($logical5672=(scene_t_923 > f64(scene_RAISE_842)),$logical5672?(scene_t_923 < f64(scene_HIT_846)):false),$logical5673?scene_R_875.chance(0.7):false)){let scene_u_988:f64=((scene_U1_892 * scene_head_852(scene_t_923)) * scene_R_875.range(0.6,1.0));const $bind5674:Array<f64>=shared_onSwing_465(scene_A_890,(scene_A_890.v_R - scene_R_875.range(0.0,6.0)),scene_u_988);let scene_x_991:f64=$bind5674[0];let scene_y_993:f64=$bind5674[1];
scene_ps_884.spawn(7.0,scene_x_991,scene_y_993,scene_R_875.range(-(20.0),20.0),scene_R_875.range(-(40.0),-(10.0)),scene_R_875.range(0.5,1.1),scene_C_871[i32(4.0)],scene_R_875.range(1.0,2.0));}
if(($logical5675=!(scene_hit_925),$logical5675?(scene_t_923 >= f64(scene_HIT_846)):false)){(scene_hit_925 = true);
scene_lights_888.add(scene_X_901,-(6.0),26.0,WHITE,0.9,0.1);
scene_lights_888.add(scene_X_901,-(12.0),64.0,scene_C_871[i32(4.0)],0.5,0.8);
{let scene_i_995:f64=0.0;for(;(scene_i_995 < f64(26.0));scene_i_995++){let scene_a_997:f64=((-(Math.PI) / 2.0) + scene_R_875.range(-(1.2),1.35));let scene_sp_999:f64=scene_R_875.range(140.0,360.0);
scene_ps_884.spawn(0.0,scene_X_901,-(1.0),(cos(scene_a_997) * scene_sp_999),((sin(scene_a_997) * scene_sp_999) - 40.0),scene_R_875.range(0.15,0.5));}}
{let scene_i_1001:f64=0.0;for(;(scene_i_1001 < f64(20.0));scene_i_1001++){let scene_s_1003:f64=(truth((scene_i_1001 % 2.0))?-(1.0):1.0);
scene_ps_884.spawn(8.0,(scene_X_901 + (scene_s_1003 * scene_R_875.range(0.0,8.0))),-(scene_R_875.range(2.0,6.0)),(scene_s_1003 * scene_R_875.range(45.0,135.0)),-(scene_R_875.range(2.0,12.0)),scene_R_875.range(1.0,1.45),scene_st_877.v_dust,scene_R_875.range(5.0,8.5),scene_R_875.range(0.0,0.07),support_PF_310.v_BIG);}}
{let scene_i_1005:f64=0.0;for(;(scene_i_1005 < f64(4.0));scene_i_1005++)scene_ps_884.spawn(8.0,(scene_X_901 + scene_R_875.range(-(4.0),4.0)),-(scene_R_875.range(3.0,8.0)),scene_R_875.range(-(15.0),15.0),-(scene_R_875.range(40.0,90.0)),scene_R_875.range(1.0,1.45),scene_st_877.v_dust,scene_R_875.range(4.0,6.5),scene_R_875.range(0.02,0.1),support_PF_310.v_BIG);}
{let scene_i_1007:f64=0.0;for(;(scene_i_1007 < f64(8.0));scene_i_1007++)scene_ps_884.spawn(5.0,(scene_X_901 + scene_R_875.range(-(4.0),4.0)),-(scene_R_875.range(1.0,4.0)),scene_R_875.range(-(60.0),60.0),-(scene_R_875.range(8.0,30.0)),scene_R_875.range(0.35,0.7),scene_st_877.v_dust,scene_R_875.range(2.0,3.5));}
{let scene_i_1009:f64=0.0;for(;(scene_i_1009 < f64(44.0));scene_i_1009++){let scene_a_1011:f64=((-(Math.PI) / 2.0) + scene_R_875.range(-(0.7),1.0));let scene_sp_1013:f64=scene_R_875.range(60.0,230.0);
scene_ps_884.spawn(11.0,(scene_X_901 + scene_R_875.range(-(3.0),3.0)),-(1.0),(cos(scene_a_1011) * scene_sp_1013),(sin(scene_a_1011) * scene_sp_1013),scene_R_875.range(1.0,1.5),[scene_st_877.v_light,scene_st_877.v_body,scene_st_877.v_body,scene_st_877.v_shade][i32(Math.floor(scene_R_875.next()*[scene_st_877.v_light,scene_st_877.v_body,scene_st_877.v_body,scene_st_877.v_shade].length))],(scene_R_875.chance(0.35)?2.0:1.0));}}
{let scene_i_1015:f64=0.0;for(;(scene_i_1015 < f64(6.0));scene_i_1015++)scene_bits_886.add($object5676(support_B_312.v_CHUNK,(scene_X_901 + scene_R_875.range(-(3.0),3.0)),-(2.0),scene_R_875.range(-(50.0),110.0),-(scene_R_875.range(120.0,260.0)),1.0,0.4,0.3,scene_R_875.range(1.15,1.5),scene_R_875.range(0.0,TAU),scene_R_875.range(-(14.0),14.0),scene_R_875.int(1.0,2.0)));}
{let scene_i_1017:f64=0.0;for(;(scene_i_1017 < f64(16.0));scene_i_1017++)scene_ps_884.spawn(7.0,(scene_X_901 + scene_R_875.range(-(8.0),8.0)),-(scene_R_875.range(1.0,6.0)),scene_R_875.range(-(50.0),60.0),-(scene_R_875.range(30.0,110.0)),scene_R_875.range(0.7,1.5),scene_C_871[i32(4.0)],scene_R_875.range(1.0,2.0));}}
if(($logical5678=($logical5677=scene_hit_925,$logical5677?(scene_t_923 < f64((scene_HIT_846 + 0.6))):false),$logical5678?scene_R_875.chance(0.12):false)){let scene_c_1019:Record2986=scene_lines_905[i32(Math.floor(scene_R_875.next()*scene_lines_905.length))];let scene_pt_1021:Array<f64>=scene_c_1019.v_pts[i32(Math.floor(scene_R_875.next()*scene_c_1019.v_pts.length))];
scene_ps_884.spawn(7.0,scene_pt_1021[i32(0.0)],(scene_pt_1021[i32(1.0)] - 1.0),scene_R_875.range(-(12.0),12.0),-(scene_R_875.range(20.0,50.0)),scene_R_875.range(0.5,0.9),scene_C_871[i32(4.0)],1.0);}
scene_bits_886.update(scene_dt_978);
{const $items5679=scene_bits_886.v_list;for(let $i5680:i32=0;$i5680<$items5679.length;$i5680++){let scene_b_1023:Record670=$items5679[$i5680];if(($logical5681=scene_b_1023.v_rest,$logical5681?!(scene_b_1023.v_dusted):false)){(scene_b_1023.v_dusted = true);
{let scene_i_1025:f64=0.0;for(;(scene_i_1025 < f64(2.0));scene_i_1025++)scene_ps_884.spawn(5.0,(scene_b_1023.v_x + scene_R_875.range(-(1.5),1.5)),-(0.5),(scene_R_875.sign() * scene_R_875.range(8.0,30.0)),-(scene_R_875.range(2.0,12.0)),scene_R_875.range(0.3,0.6),scene_st_877.v_dust,scene_R_875.range(1.3,2.4));}}}}
scene_ps_884.update(scene_dt_978);
scene_lights_888.update(scene_dt_978);}
function scene_fn1028(scene_p_1029:Writer=changetype<Writer>(0)):void{let scene_q_1031:f64=(scene_t_923 - scene_HIT_846);
if((scene_q_1031 >= f64(0.0))){let scene_fade_1033:f64=(1.0 - smooth(1.0,1.5,scene_q_1031));
{let scene_y_1035:f64=0.0;for(;(scene_y_1035 <= f64(2.0));scene_y_1035++){let scene_x_1037:f64=-(9.0);for(;(scene_x_1037 <= f64(9.0));scene_x_1037++){let scene_d_1039:f64=hypot((((scene_x_1037 + 0.5)) / 9.0),(((scene_y_1035 + 0.5)) / 3.5));
if((scene_d_1039 > f64(1.0)))continue;
let scene_T_1041:f64=((pow(clamp((1.0 - (scene_q_1031 / 0.8))),1.4) * ((1.2 - scene_d_1039))) - (rand(scene_x_1037,scene_y_1035,3.0) * 0.3));
if((scene_T_1041 > f64(0.08)))scene_p_1029.dot((scene_X_901 + scene_x_1037),scene_y_1035,scene_C_871[i32(clamp(round((scene_T_1041 * 9.0)),1.0,7.0))],scene_fade_1033);else scene_p_1029.dot((scene_X_901 + scene_x_1037),scene_y_1035,((scene_d_1039 < f64(0.5))?scene_st_877.v_dark:scene_st_877.v_shade),((((scene_d_1039 < f64((0.9 - (rand(scene_x_1037,scene_y_1035,9.0) * 0.3))))?1.0:(1.0 - scene_d_1039))) * scene_fade_1033));}}}
let scene_k_1043:f64=(scene_q_1031 / 0.45);
if((scene_k_1043 < f64(1.0)))support_band_306(scene_p_1029,scene_X_901,0.5,(6.0 + (46.0 * ease_outCubic(scene_k_1043))),0.16,Math.max(1.0,(3.0 * ((1.0 - scene_k_1043)))),(1.15 - scene_k_1043),[scene_st_877.v_body,scene_st_877.v_light,scene_C_871[i32(4.0)],scene_C_871[i32(6.0)]],scene_fn1047,false);}
scene_ps_884.draw(1);}
function scene_fn1047(scene_g_1048:f64=NaN):bool{return (sin(scene_g_1048) < f64(0.0));
return false;}
function scene_fn1051($arg0:Writer=changetype<Writer>(0)):void{scene_p_1052=$arg0;let scene_q_1054:f64=(scene_t_923 - scene_HIT_846);
if((scene_t_923 < f64((scene_RAISE_842 + 0.03)))){let scene_g_1056:f64=((ease_outBack(clamp((scene_t_923 / 0.1))) * ((1.0 + (0.15 * sin((scene_t_923 * 60.0)))))) * (((scene_t_923 > f64(scene_RAISE_842))?(1.0 - (((scene_t_923 - scene_RAISE_842)) / 0.03)):1.0)));
sparkle(scene_p_1052,scene_GLINT_903[i32(0.0)],scene_GLINT_903[i32(1.0)],(1.0 + (7.0 * scene_g_1056)),scene_C_871[i32(6.0)],scene_C_871[i32(4.0)],0.5);
scene_p_1052.glow(scene_GLINT_903[i32(0.0)],scene_GLINT_903[i32(1.0)],22.0,scene_C_871[i32(4.0)],(0.3 * scene_g_1056));}
if((scene_q_1054 >= f64(0.0))){scene_heat_1058=pow(clamp((1.0 - (scene_q_1054 / 1.2))),1.2);scene_fade_1060=(1.0 - smooth(1.15,1.5,scene_q_1054));
{const $items5682=scene_lines_905;for(let $i5683:i32=0;$i5683<$items5682.length;$i5683++){scene_c_1062=$items5682[$i5683];{let scene_reach_1064:f64=((40.0 * ease_outCubic(clamp((((scene_q_1054 - (scene_c_1062.v_at * 0.1))) / 0.13)))) * ((scene_c_1062.v_fork?0.3:1.0)));
if((scene_reach_1064 <= f64(0.0)))continue;
shared_along_485(scene_c_1062.v_pts,scene_reach_1064,scene_fn1072);}}}
if((scene_heat_1058 > f64(0.0)))scene_p_1052.glow(scene_X_901,-(2.0),34.0,scene_C_871[i32(4.0)],((0.32 * scene_heat_1058) * scene_fade_1060));
let scene_k_1083:f64=(scene_q_1054 / 0.45);
if((scene_k_1083 < f64(1.0)))support_band_306(scene_p_1052,scene_X_901,0.5,(6.0 + (46.0 * ease_outCubic(scene_k_1083))),0.16,Math.max(1.0,(3.0 * ((1.0 - scene_k_1083)))),(1.15 - scene_k_1083),[scene_st_877.v_body,scene_st_877.v_light,scene_C_871[i32(4.0)],scene_C_871[i32(6.0)]],scene_fn1087,false);}
scene_arc_927(scene_p_1052,scene_E_894,scene_WE_898,0.02,false);
scene_arc_927(scene_p_1052,scene_A_890,scene_W_896,0.0,true);
let scene_tail_1090:f64=(scene_U1_892 * smooth((scene_HIT_846 + scene_HOLD_848),((scene_HIT_846 + scene_HOLD_848) + scene_TRAIL_850),scene_t_923));scene_th_1092=(0.8 * ((1.0 - clamp(((((scene_t_923 - scene_HIT_846) - scene_HOLD_848)) / ((scene_TRAIL_850 + 0.25)))))));
if(($logical5684=(scene_tail_1090 > f64(0.02)),$logical5684?(scene_th_1092 > f64(0.0)):false))shared_traceF_471(scene_p_1052,scene_A_890,(scene_A_890.v_R - 0.5),0.0,scene_tail_1090,scene_C_871[i32(3.0)],scene_fn1096,0.0,0.6);
if(($logical5685=(scene_t_923 > f64(scene_RAISE_842)),$logical5685?(scene_t_923 < f64((scene_HIT_846 + 0.05))):false)){const $bind5686:Array<f64>=shared_onSwing_465(scene_A_890,(scene_A_890.v_R - 5.0),(scene_U1_892 * scene_head_852(scene_t_923)));let scene_x_1100:f64=$bind5686[0];let scene_y_1102:f64=$bind5686[1];
scene_p_1052.glow(scene_x_1100,scene_y_1102,40.0,scene_C_871[i32(4.0)],0.5);}
if(($logical5687=(scene_q_1054 >= f64(0.0)),$logical5687?(scene_q_1054 < f64(0.035)):false))shared_star_481(scene_p_1052,scene_X_901,-(1.0),scene_spikes_907,1.0,1.0,WHITE,scene_C_871[i32(6.0)],scene_C_871[i32(7.0)],scene_C_871[i32(5.0)]);else if(($logical5688=(scene_q_1054 >= f64(0.035)),$logical5688?(scene_q_1054 < f64(0.07)):false))shared_star_481(scene_p_1052,scene_X_901,-(1.0),scene_spikes_907,1.25,0.55,scene_C_871[i32(7.0)],scene_C_871[i32(6.0)],scene_C_871[i32(6.0)],scene_C_871[i32(4.0)]);
if(($logical5689=(scene_q_1054 >= f64(0.05)),$logical5689?(scene_q_1054 < f64(0.16)):false)){let scene_k_1104:f64=(((scene_q_1054 - 0.05)) / 0.11);
{const $items5690=scene_shards_916;for(let $i5691:i32=0;$i5691<$items5690.length;$i5691++){let scene_s_1106:Record3620=$items5690[$i5691];shared_sliver_483(scene_p_1052,scene_X_901,-(1.0),scene_s_1106.v_a,(scene_s_1106.v_r + (scene_s_1106.v_v * ((scene_q_1054 - 0.05)))),(scene_s_1106.v_arc * ((1.0 - (0.4 * scene_k_1104)))),((scene_k_1104 < f64(0.4))?scene_C_871[i32(6.0)]:((scene_k_1104 < f64(0.7))?scene_C_871[i32(5.0)]:scene_C_871[i32(4.0)])),(1.0 - scene_k_1104));}}}
if(($logical5692=(scene_q_1054 >= f64(0.0)),$logical5692?(scene_q_1054 < f64(0.2)):false)){let scene_pop_1108:f64=exp((-(scene_q_1054) / 0.05));
scene_p_1052.glow(scene_X_901,-(6.0),30.0,scene_C_871[i32(5.0)],(0.8 * scene_pop_1108));
scene_p_1052.glow(scene_X_901,-(2.0),10.0,WHITE,(0.7 * scene_pop_1108));}
{const $items5693=scene_bits_886.v_list;for(let $i5694:i32=0;$i5694<$items5693.length;$i5694++){let scene_b_1110:Record670=$items5693[$i5694];shared_rock_477(scene_p_1052,scene_b_1110,scene_st_877);}}
scene_ps_884.draw(0);
scene_lights_888.draw();}
function scene_fn1072(scene_x0_1073:f64=NaN,scene_y0_1074:f64=NaN,scene_x1_1075:f64=NaN,scene_y1_1076:f64=NaN,scene_d_1077:f64=NaN):void{let scene_h_1079:f64=((scene_heat_1058 * ((1.0 - (scene_d_1077 / 46.0)))) - ((scene_c_1062.v_fork?0.12:0.0)));let scene_col_1081:f64=((scene_h_1079 > f64(0.72))?WHITE:((scene_h_1079 > f64(0.08))?scene_C_871[i32(clamp(round((scene_h_1079 * 8.0)),1.0,6.0))]:scene_st_877.v_dark));
if((scene_y1_1076 > f64(0.5)))scene_p_1052.line((scene_x0_1073 + 1.0),scene_y0_1074,(scene_x1_1075 + 1.0),scene_y1_1076,scene_st_877.v_dark,scene_fade_1060);
scene_p_1052.line(scene_x0_1073,scene_y0_1074,scene_x1_1075,scene_y1_1076,scene_col_1081,scene_fade_1060);
if(($logical5695=(scene_h_1079 > f64(0.25)),$logical5695?(((f64(i32(scene_d_1077)|i32(0.0))) % 6.0) < f64(2.0)):false))scene_p_1052.glow(scene_x1_1075,scene_y1_1076,6.0,scene_C_871[i32(4.0)],((0.2 * scene_h_1079) * scene_fade_1060));}
function scene_fn1087(scene_g_1088:f64=NaN):bool{return (sin(scene_g_1088) >= f64(0.0));
return false;}
function scene_fn1096(scene_u_1097:f64=NaN):f64{return (scene_th_1092 * ((0.4 + ((0.6 * scene_u_1097) / scene_U1_892))));
return NaN;}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record1129=$object5696(1.0,2.0,4.0);
let support_B_312:Record1141=$object5697(0.0,1.0,2.0);
let shared_swing_487:((a0:Record3506)=>Record3506)=shared_fn491;
let shared_OUTLINE_669:f64=hex(4280423450.0);
let scene_RAISE_842:f64=0.2;
let scene_SWING_844:f64=0.135;
let scene_HIT_846:f64=(scene_RAISE_842 + scene_SWING_844);
let scene_HOLD_848:f64=0.05;let scene_TRAIL_850:f64=0.22;
let scene_head_852:((a0:f64)=>f64)=scene_fn856;
let scene_passedAt_859:((a0:f64)=>f64)=scene_fn863;
function $array5626(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5628(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5629(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record3506):Record3506{const r=new Record3506();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;return r;}
function $object5637(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record671{const r=new Record671();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_dark=a4;return r;}
function $object5643(a0:Array<Array<f64>>,a1:f64,a2:bool):Record2986{const r=new Record2986();r.v_pts=a0;r.v_at=a1;r.v_fork=a2;return r;}
function $object5645(a0:Array<Array<f64>>,a1:f64,a2:bool):Record2986{const r=new Record2986();r.v_pts=a0;r.v_at=a1;r.v_fork=a2;return r;}
function $object5655(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3422{const r=new Record3422();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object5656(a0:((a0:f64)=>f64)):Record3448{const r=new Record3448();r.v_ground=a0;return r;}
function $object5657(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record3506{const r=new Record3506();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;return r;}
function $object5659(a0:Record3506,a1:f64):Record3506{const r=new Record3506();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;r.v_R=a1;return r;}
function $array5661(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record3023)):Array<Record3023>{const out=new Array<Record3023>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5662(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record3620)):Array<Record3620>{const out=new Array<Record3620>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5663(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3934{const r=new Record3934();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5664(a0:f64,a1:f64,a2:f64):Record3023{const r=new Record3023();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object5666(a0:f64,a1:f64,a2:f64,a3:f64):Record3620{const r=new Record3620();r.v_a=a0;r.v_r=a1;r.v_v=a2;r.v_arc=a3;return r;}
function $object5676(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record670{const r=new Record670();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $object5696(a0:f64,a1:f64,a2:f64):Record1129{const r=new Record1129();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5697(a0:f64,a1:f64,a2:f64):Record1141{const r=new Record1141();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5699(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record670,a12:f64,a13:f64):Record670{const r=new Record670();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;if(true)r.v_dusted=a11.v_dusted;r.v_life=a12;r.v_max=a13;return r;}
function $array5707(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5709():Record3448{const r=new Record3448();return r;}
let savedFx:Record3934=changetype<Record3934>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1111();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_stone=PARAM[24];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_840(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
