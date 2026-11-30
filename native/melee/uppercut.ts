// Native port of melee/uppercut; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record487{v_a0:f64=NaN;v_dir:f64=NaN;v_sy:f64=NaN;v_k:f64=NaN;v_R:f64=NaN;v_rot:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;v_t0:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_sweep:f64=NaN;v_hold:f64=NaN;v_trail:f64=NaN;v_hot:f64=NaN;v_span:f64=NaN;v_W:f64=NaN;v_lens:f64=NaN;}
class Record1915{v_x:f64=NaN;v_y:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_a:f64=NaN;}
class Record2831{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record922{v_palette:Array<f64>=changetype<Array<f64>>(0);v_outline:f64=NaN;v_sparks:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3011{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3091{v_length:f64=NaN;}
class Record3144{v_length:f64=NaN;}
class Record3150{v_a:f64=NaN;v_r0:f64=NaN;v_L:f64=NaN;}
class Record3191{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record1000>=changetype<Array<Record1000>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record965=$object4043()){(this.v_list = []);
(this.v_ground = ($nullish4044=support_opts_320.v_ground,($nullish4044==null?(support_fn323):$nullish4044)));}
add(support_b_330:Record1000=changetype<Record1000>(0)):void{let support_life_332:f64=($nullish4032=support_b_330.v_life,(isNaN($nullish4032)?1.0:$nullish4032));
this.v_list.push($object4033(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record1000=this.v_list[i32(support_i_344)];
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
if(($logical4036=($logical4035=(support_b_346.v_g <= f64(0.0)),$logical4035?true:(support_b_346.v_y < f64(support_floor_348))),$logical4036?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical4037=(support_b_346.v_bounce > f64(0.0)),$logical4037?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items4038=this.v_list;for(let $i4039:i32=0;$i4039<$items4038.length;$i4039++){let support_b_358:Record1000=$items4038[$i4039];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array4041((($nullish4042=support_b_358.v_ramp,($nullish4042==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish4042))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record943{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record955{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1000{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record965{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3979:bool=false;
let $logical3984:f64=NaN;
let $logical3987:bool=false;
let $logical3988:f64=NaN;
let $logical3989:f64=NaN;
let $logical3991:f64=NaN;
let $nullish3993:f64=NaN;
let $logical3994:bool=false;
let $logical3995:bool=false;
let $logical3996:bool=false;
let $logical3997:bool=false;
let $logical3998:bool=false;
let $logical4004:bool=false;
let $logical4016:bool=false;
let $logical4017:bool=false;
let $logical4021:bool=false;
let $logical4023:bool=false;
let $logical4025:bool=false;
let $logical4026:bool=false;
let $nullish4032:f64=NaN;
let $logical4035:bool=false;
let $logical4036:bool=false;
let $logical4037:bool=false;
let $nullish4040:Array<f64>=changetype<Array<f64>>(0);
let $nullish4042:Array<f64>=changetype<Array<f64>>(0);
let $nullish4044:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_turn_892:f64=NaN;
let scene_kicked_839:bool=false;
let scene_hit_837:bool=false;
let scene_t_835:f64=NaN;
let scene_bursts_826:Array<Record3150>=changetype<Array<Record3150>>(0);
let scene_spikes_817:Array<Record2831>=changetype<Array<Record2831>>(0);
let scene_HIT_815:f64=NaN;
let scene_SY_813:f64=NaN;
let scene_SX_811:f64=NaN;
let scene_A_807:Record487=changetype<Record487>(0);
let scene_lights_805:Lights=changetype<Lights>(0);
let scene_ps_800:Particles=changetype<Particles>(0);
let scene_Rg_798:Rng=changetype<Rng>(0);
let scene_INK_796:f64=NaN;
let scene_C_794:Array<f64>=changetype<Array<f64>>(0);
let shared_th_731:f64=NaN;
let shared_W_707:f64=NaN;
let shared_T_705:f64=NaN;
let shared_U_703:f64=NaN;
let shared_age_701:f64=NaN;
let shared_hot_695:f64=NaN;
let shared_n_691:f64=NaN;
let shared_R_689:Array<f64>=changetype<Array<f64>>(0);
let shared_s_683:Record487=changetype<Record487>(0);
let shared_rIn_587:f64=NaN;
let shared_pad_573:f64=NaN;
let shared_half_572:f64=NaN;
let shared_fn_571:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0);
let shared_u1_569:f64=NaN;
let shared_u0_568:f64=NaN;
let shared_s_567:Record487=changetype<Record487>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3978(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3979=(support_r_434 <= f64(0.0)),$logical3979?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3980(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn485(shared_o_486:Record487=changetype<Record487>(0)):Record487{return ($object3981(0.0,0.0,30.0,1.0,0.0,0.0,1.0,0.0,shared_o_486));
return changetype<Record487>(0);}
function shared_onSwing_465(shared_s_493:Record487=changetype<Record487>(0),shared_r_494:f64=NaN,shared_u_495:f64=NaN):Array<f64>{let shared_a_497:f64=(shared_s_493.v_a0 + (shared_s_493.v_dir * shared_u_495));let shared_lx_499:f64=(cos(shared_a_497) * shared_r_494);let shared_ly_501:f64=(((sin(shared_a_497) * shared_r_494) * shared_s_493.v_sy) - (shared_s_493.v_k * ((shared_s_493.v_R - shared_r_494))));let shared_c_503:f64=cos(shared_s_493.v_rot);let shared_n_505:f64=sin(shared_s_493.v_rot);
return [((shared_s_493.v_cx + (shared_lx_499 * shared_c_503)) - (shared_ly_501 * shared_n_505)),((shared_s_493.v_cy + (shared_lx_499 * shared_n_505)) + (shared_ly_501 * shared_c_503))];
return changetype<Array<f64>>(0);}
function shared_travel_467(shared_s_511:Record487=changetype<Record487>(0),shared_u_512:f64=NaN):Record1915{const $bind3982:Array<f64>=shared_onSwing_465(shared_s_511,shared_s_511.v_R,shared_u_512);let shared_x0_515:f64=$bind3982[0];let shared_y0_517:f64=$bind3982[1];const $bind3983:Array<f64>=shared_onSwing_465(shared_s_511,shared_s_511.v_R,(shared_u_512 + 0.01));let shared_x1_520:f64=$bind3983[0];let shared_y1_522:f64=$bind3983[1];let shared_l_524:f64=($logical3984=hypot((shared_x1_520 - shared_x0_515),(shared_y1_522 - shared_y0_517)),truth($logical3984)?$logical3984:1.0);
return $object3985(shared_x0_515,shared_y0_517,(((shared_x1_520 - shared_x0_515)) / shared_l_524),(((shared_y1_522 - shared_y0_517)) / shared_l_524),(shared_s_511.v_a0 + (shared_s_511.v_dir * shared_u_512)));
return changetype<Record1915>(0);}
function shared_plane_469(shared_s_531:Record487=changetype<Record487>(0),shared_x_532:f64=NaN,shared_y_533:f64=NaN):Array<f64>{let shared_c_535:f64=cos(shared_s_531.v_rot);let shared_n_537:f64=sin(shared_s_531.v_rot);let shared_dx_539:f64=(shared_x_532 - shared_s_531.v_cx);let shared_dy_541:f64=(shared_y_533 - shared_s_531.v_cy);let shared_lx_543:f64=((shared_dx_539 * shared_c_535) + (shared_dy_541 * shared_n_537));let shared_ly_545:f64=((-(shared_dx_539) * shared_n_537) + (shared_dy_541 * shared_c_535));
if(!(truth(shared_s_531.v_k)))return [hypot(shared_lx_543,(shared_ly_545 / shared_s_531.v_sy)),atan2((shared_ly_545 / shared_s_531.v_sy),shared_lx_543)];
let shared_m_547:f64=(shared_ly_545 + (shared_s_531.v_k * shared_s_531.v_R));let shared_A_549:f64=((shared_s_531.v_sy * shared_s_531.v_sy) - (shared_s_531.v_k * shared_s_531.v_k));let shared_B_551:f64=((2.0 * shared_m_547) * shared_s_531.v_k);let shared_Cc_553:f64=((((shared_lx_543 * shared_lx_543) * shared_s_531.v_sy) * shared_s_531.v_sy) + (shared_m_547 * shared_m_547));
let shared_r_555:f64=(((-(shared_B_551) + Math.sqrt(((shared_B_551 * shared_B_551) + ((4.0 * shared_A_549) * shared_Cc_553))))) / ((2.0 * shared_A_549)));
return [shared_r_555,atan2((((shared_m_547 - (shared_s_531.v_k * shared_r_555))) / shared_s_531.v_sy),shared_lx_543)];
return changetype<Array<f64>>(0);}
function shared_smear_471(shared_p_566:Writer=changetype<Writer>(0),$arg1:Record487=changetype<Record487>(0),$arg2:f64=NaN,$arg3:f64=NaN,shared_wMax_570:f64=NaN,$arg5:((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:PaintValue,a3:f64)=>f64)>(0),$arg6:f64=0.0,$arg7:f64=1.0):void{shared_s_567=$arg1;shared_u0_568=$arg2;shared_u1_569=$arg3;shared_fn_571=$arg5;shared_half_572=$arg6;shared_pad_573=$arg7;if(((shared_u1_569 - shared_u0_568) < f64(0.005)))return;
let shared_c_575:f64=cos(shared_s_567.v_rot);let shared_n_577:f64=sin(shared_s_567.v_rot);let shared_A_579:f64=((shared_s_567.v_R + shared_pad_573) + 1.0);let shared_Bn_581:f64=((shared_A_579 * shared_s_567.v_sy) + (shared_s_567.v_k * ((shared_wMax_570 + 2.0))));
let shared_hx_583:f64=(hypot((shared_A_579 * shared_c_575),(shared_Bn_581 * shared_n_577)) + 1.0);let shared_hy_585:f64=(hypot((shared_A_579 * shared_n_577),(shared_Bn_581 * shared_c_575)) + 1.0);shared_rIn_587=((shared_s_567.v_R - shared_wMax_570) - 1.0);
let shared_over_589:f64=(((Math.abs(shared_n_577) * shared_A_579) + (shared_s_567.v_k * ((shared_wMax_570 + 2.0)))) + 2.0);let shared_y0_591:f64=((shared_half_572 > f64(0.0))?(shared_s_567.v_cy - shared_over_589):(shared_s_567.v_cy - shared_hy_585));let shared_y1_593:f64=((shared_half_572 < f64(0.0))?(shared_s_567.v_cy + shared_over_589):(shared_s_567.v_cy + shared_hy_585));
shared_p_566.shade((shared_s_567.v_cx - shared_hx_583),shared_y0_591,(shared_s_567.v_cx + shared_hx_583),shared_y1_593,shared_fn599);}
function shared_fn599(shared_x_600:f64=NaN,shared_y_601:f64=NaN,shared_out_602:PaintValue=changetype<PaintValue>(0)):f64{const $bind3986:Array<f64>=shared_plane_469(shared_s_567,shared_x_600,shared_y_601);let shared_r_605:f64=$bind3986[0];let shared_a_607:f64=$bind3986[1];
if(($logical3987=(shared_r_605 > f64((shared_s_567.v_R + shared_pad_573))),$logical3987?true:(shared_r_605 < f64(shared_rIn_587))))return NaN;
if(($logical3988=shared_half_572,truth($logical3988)?((((sin(shared_a_607) < f64(0.0))?-(1.0):1.0)) != shared_half_572):false))return NaN;
let shared_u_609:f64=(((shared_s_567.v_dir * ((shared_a_607 - shared_s_567.v_a0)))) % TAU);
if((shared_u_609 < f64(0.0)))(shared_u_609 += TAU);
while((shared_u_609 < f64(shared_u0_568)))(shared_u_609 += TAU);
if((shared_u_609 > f64(shared_u1_569)))return NaN;
return shared_fn_571(shared_u_609,shared_r_605,shared_out_602,shared_a_607);
return NaN;}
function shared_traceF_473(shared_p_621:Writer=changetype<Writer>(0),shared_s_622:Record487=changetype<Record487>(0),shared_r_623:f64=NaN,shared_u0_624:f64=NaN,shared_u1_625:f64=NaN,shared_c_626:f64=NaN,shared_a_627:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_628:f64=0.0,shared_step_629:f64=0.6):void{let shared_du_631:f64=(shared_step_629 / Math.max(4.0,shared_r_623));
{let shared_u_633:f64=shared_u0_624;for(;(shared_u_633 <= f64(shared_u1_625));(shared_u_633 += shared_du_631)){let shared_g_635:f64=(shared_s_622.v_a0 + (shared_s_622.v_dir * shared_u_633));
if(($logical3989=shared_half_628,truth($logical3989)?((((sin(shared_g_635) < f64(0.0))?-(1.0):1.0)) != shared_half_628):false))continue;
const $bind3990:Array<f64>=shared_onSwing_465(shared_s_622,shared_r_623,shared_u_633);let shared_x_638:f64=$bind3990[0];let shared_y_640:f64=$bind3990[1];let shared_k_642:f64=shared_a_627(shared_u_633);
if((shared_k_642 > f64(0.0)))shared_p_621.dot(shared_x_638,shared_y_640,shared_c_626,shared_k_642);}}}
function shared_glowAlongF_475(shared_p_655:Writer=changetype<Writer>(0),shared_s_656:Record487=changetype<Record487>(0),shared_r_657:f64=NaN,shared_u0_658:f64=NaN,shared_u1_659:f64=NaN,shared_rad_660:f64=NaN,shared_c_661:f64=NaN,shared_k_662:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_half_663:f64=0.0,shared_step_664:f64=0.35):void{{let shared_u_666:f64=shared_u0_658;for(;(shared_u_666 <= f64(shared_u1_659));(shared_u_666 += shared_step_664)){let shared_g_668:f64=(shared_s_656.v_a0 + (shared_s_656.v_dir * shared_u_666));
if(($logical3991=shared_half_663,truth($logical3991)?((((sin(shared_g_668) < f64(0.0))?-(1.0):1.0)) != shared_half_663):false))continue;
const $bind3992:Array<f64>=shared_onSwing_465(shared_s_656,shared_r_657,shared_u_666);let shared_x_671:f64=$bind3992[0];let shared_y_673:f64=$bind3992[1];let shared_kk_675:f64=shared_k_662(shared_u_666);
if((shared_kk_675 > f64(0.004)))shared_p_655.glow(shared_x_671,shared_y_673,shared_rad_660,shared_c_661,shared_kk_675);}}}
function shared_slash_477(shared_p_682:Writer=changetype<Writer>(0),$arg1:Record487=changetype<Record487>(0),shared_t_684:f64=NaN,shared_half_685:f64=0.0):void{shared_s_683=$arg1;let shared_u_687:f64=(shared_t_684 - shared_s_683.v_t0);
if((shared_u_687 < f64(0.0)))return;
shared_R_689=shared_s_683.v_ramp;shared_n_691=shared_R_689.length;let shared_life_693:f64=((shared_s_683.v_sweep + shared_s_683.v_hold) + shared_s_683.v_trail);shared_hot_695=($nullish3993=shared_s_683.v_hot,(isNaN($nullish3993)?0.0:$nullish3993));
let shared_head_697:f64=ease_outExpo(clamp((shared_u_687 / shared_s_683.v_sweep)));let shared_tail_699:f64=smooth((shared_s_683.v_sweep + shared_s_683.v_hold),shared_life_693,shared_u_687);shared_age_701=clamp((shared_u_687 / shared_life_693));
shared_U_703=(shared_s_683.v_span * shared_head_697);shared_T_705=(shared_s_683.v_span * shared_tail_699);shared_W_707=(shared_s_683.v_W * ((1.0 - (shared_tail_699 * 0.55))));
if(($logical3994=(shared_tail_699 < f64(1.0)),$logical3994?((shared_U_703 - shared_T_705) > f64(0.01)):false)){shared_smear_471(shared_p_682,shared_s_683,shared_T_705,shared_U_703,shared_W_707,shared_fn713,shared_half_685,1.0);
shared_glowAlongF_475(shared_p_682,shared_s_683,(shared_s_683.v_R - (shared_W_707 * 0.4)),shared_T_705,shared_U_703,(5.0 + shared_W_707),shared_R_689[i32((shared_n_691 - 3.0))],shared_fn728,shared_half_685,0.3);}
shared_th_731=(0.7 * ((1.0 - clamp(((((shared_u_687 - shared_s_683.v_sweep) - shared_s_683.v_hold)) / ((shared_s_683.v_trail + 0.2)))))));
if(($logical3995=(shared_tail_699 > f64(0.02)),$logical3995?(shared_th_731 > f64(0.0)):false))shared_traceF_473(shared_p_682,shared_s_683,(shared_s_683.v_R - 0.5),0.0,shared_T_705,shared_R_689[i32(2.0)],shared_fn735,shared_half_685,0.6);}
function shared_fn713(shared_uu_714:f64=NaN,shared_r_715:f64=NaN,shared_out_716:PaintValue=changetype<PaintValue>(0),$arg3:f64=NaN):f64{let shared_v_718:f64=(((shared_uu_714 - shared_T_705)) / ((shared_U_703 - shared_T_705)));let shared_w_720:f64=(shared_W_707 * pow(sin((Math.PI * pow(shared_v_718,(truth(shared_s_683.v_lens)?1.0:2.2)))),(truth(shared_s_683.v_lens)?0.75:0.6)));
if((shared_w_720 < f64(0.35)))return NaN;
let shared_q_722:f64=(((shared_s_683.v_R - shared_r_715)) / shared_w_720);
if(($logical3996=(shared_q_722 < f64(0.0)),$logical3996?true:(shared_q_722 > f64(1.0))))return NaN;
let shared_ci_724:f64=(($logical3998=(($logical3997=(shared_q_722 < f64(0.22)),$logical3997?(shared_age_701 < f64(0.5)):false)),$logical3998?true:(shared_q_722 < f64((shared_hot_695 * 0.7))))?0.0:round(((((((shared_q_722 * ((shared_n_691 - 1.0))) * 0.75) + (shared_age_701 * 2.4)) - (shared_v_718 * 0.8)) + 0.4) - (shared_hot_695 * 3.0))));
(shared_out_716.c = shared_R_689[i32(((shared_n_691 - 1.0) - clamp(shared_ci_724,0.0,(shared_n_691 - 1.0))))]);
(shared_out_716.a = Math.min(1.0,(shared_v_718 / ((truth(shared_s_683.v_lens)?0.1:0.4)))));
return NaN;}
function shared_fn728(shared_uu_729:f64=NaN):f64{return ((((0.22 + (shared_hot_695 * 0.3))) * ((1.0 - shared_age_701))) * ((((shared_uu_729 - shared_T_705)) / ((shared_U_703 - shared_T_705)))));
return NaN;}
function shared_fn735(shared_uu_736:f64=NaN):f64{return (shared_th_731 * ((0.4 + ((0.6 * shared_uu_736) / shared_s_683.v_span))));
return NaN;}
function shared_fn742(shared_s_743:Record487=changetype<Record487>(0)):Record1915{return shared_travel_467($object3999(shared_s_743,(shared_s_743.v_R - (shared_s_743.v_W * 0.3))),shared_s_743.v_span);
return changetype<Record1915>(0);}
function shared_star_479(shared_p_756:Writer=changetype<Writer>(0),shared_x_757:f64=NaN,shared_y_758:f64=NaN,shared_spikes_759:Array<Record2831>=changetype<Array<Record2831>>(0),shared_sc_760:f64=NaN,shared_th_761:f64=NaN,shared_core_762:f64=NaN,shared_body_763:f64=NaN,shared_inner_764:f64=NaN,shared_rim_765:f64=NaN):void{{const $items4000=[0.0,1.0,2.0];for(let $i4001:i32=0;$i4001<$items4000.length;$i4001++){let shared_pass_767:f64=$items4000[$i4001];{const $items4002=shared_spikes_759;for(let $i4003:i32=0;$i4003<$items4002.length;$i4003++){let shared_s_769:Record2831=$items4002[$i4003];{let shared_c_771:f64=cos(shared_s_769.v_a);let shared_sn_773:f64=sin(shared_s_769.v_a);let shared_L_775:f64=(shared_s_769.v_len * shared_sc_760);
{let shared_d_777:f64=0.0;for(;(shared_d_777 <= f64(shared_L_775));(shared_d_777 += 0.5)){let shared_hw0_779:f64=(((shared_s_769.v_w * shared_th_761) * ((1.0 - (shared_d_777 / shared_L_775)))) * Math.min(1.0,(0.5 + (shared_d_777 / 3.0))));let shared_hw_781:f64=((shared_pass_767 == 0.0)?(shared_hw0_779 + 0.8):((shared_pass_767 == 1.0)?shared_hw0_779:(shared_hw0_779 * 0.45)));
if(($logical4004=(shared_pass_767 == 2.0),$logical4004?(shared_d_777 > f64((shared_L_775 * 0.55))):false))break;
{let shared_o_783:f64=-(shared_hw_781);for(;(shared_o_783 <= f64(shared_hw_781));(shared_o_783 += 0.5))shared_p_756.px(((shared_x_757 + (shared_c_771 * shared_d_777)) - (shared_sn_773 * shared_o_783)),((shared_y_758 + (shared_sn_773 * shared_d_777)) + (shared_c_771 * shared_o_783)),((shared_pass_767 == 0.0)?shared_rim_765:((shared_pass_767 == 1.0)?(((shared_d_777 < f64((shared_L_775 * 0.35)))?shared_inner_764:shared_body_763)):shared_core_762)));}}}}}}}}
let shared_r_785:f64=((2.4 * shared_sc_760) * Math.sqrt(shared_th_761));
shared_p_756.circle(shared_x_757,shared_y_758,(shared_r_785 + 0.8),shared_inner_764);
shared_p_756.circle(shared_x_757,shared_y_758,shared_r_785,shared_core_762);}
function scene_create_787(scene_o_792:Record922=changetype<Record922>(0)):Record3191{scene_C_794=fit(scene_o_792.v_palette,7.0);scene_INK_796=hex(scene_o_792.v_outline);scene_Rg_798=new Rng(scene_o_792.v_seed);scene_ps_800=new Particles(scene_Rg_798,scene_fn803,scene_o_792.v_sparks,0);scene_lights_805=new Lights();
scene_A_807=shared_swing_481($object4006(8.0,-(25.0),27.0,1.0,0.0,1.08,-(1.0),2.5,13.0,0.02,0.07,0.05,0.22,scene_C_794));
let scene_top_809:Record1915=shared_slashEnd_738(scene_A_807);scene_SX_811=(scene_top_809.v_x + 3.0);scene_SY_813=(scene_top_809.v_y - 5.0);scene_HIT_815=(scene_A_807.v_t0 + (scene_A_807.v_sweep * 0.8));
scene_spikes_817=$from4009(10.0,scene_fn822);
scene_bursts_826=$from4012(8.0,scene_fn831);
scene_t_835=0.0;scene_hit_837=false;scene_kicked_839=false;
return $object4013(scene_fn843,scene_fn861);
return changetype<Record3191>(0);}
function scene_fn803($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn822(scene___823:f64=NaN,scene_i_824:f64=NaN):Record2831{return ($object4014((((((scene_i_824 / 10.0)) * TAU) + scene_Rg_798.range(-(0.12),0.12)) - (Math.PI / 2.0)),(((truth((scene_i_824 % 2.0))?7.0:13.0)) + scene_Rg_798.range(0.0,4.0)),(truth((scene_i_824 % 2.0))?2.2:3.0)));
return changetype<Record2831>(0);}
function scene_fn831(scene___832:f64=NaN,scene_i_833:f64=NaN):Record3150{return ($object4015((((((scene_i_833 / 8.0)) * TAU) + 0.2) + scene_Rg_798.range(-(0.15),0.15)),scene_Rg_798.range(15.0,18.0),scene_Rg_798.range(5.0,9.0)));
return changetype<Record3150>(0);}
function scene_fn843(scene_dt_844:f64=NaN):void{(scene_t_835 += scene_dt_844);
if(!(scene_kicked_839)){(scene_kicked_839 = true);
{let scene_i_846:f64=0.0;for(;(scene_i_846 < f64(4.0));scene_i_846++)scene_ps_800.spawn(5.0,(18.0 + scene_Rg_798.range(-(4.0),4.0)),-(1.0),scene_Rg_798.range(-(30.0),30.0),-(scene_Rg_798.range(5.0,20.0)),scene_Rg_798.range(0.3,0.55),4286603370.0,scene_Rg_798.range(1.5,2.6));}}
if(($logical4016=!(scene_hit_837),$logical4016?(scene_t_835 >= f64(scene_HIT_815)):false)){(scene_hit_837 = true);
scene_lights_805.add(scene_SX_811,scene_SY_813,56.0,scene_C_794[i32(4.0)],0.6,0.4);
scene_lights_805.add(scene_SX_811,scene_SY_813,18.0,WHITE,0.7,0.08);
{let scene_i_848:f64=0.0;for(;(scene_i_848 < f64(16.0));scene_i_848++){let scene_a_850:f64=((-(Math.PI) / 2.0) + scene_Rg_798.range(-(1.6),1.6));let scene_sp_852:f64=scene_Rg_798.range(120.0,320.0);
scene_ps_800.spawn(0.0,scene_SX_811,scene_SY_813,(cos(scene_a_850) * scene_sp_852),(sin(scene_a_850) * scene_sp_852),scene_Rg_798.range(0.15,0.45));}}
{let scene_i_854:f64=0.0;for(;(scene_i_854 < f64(6.0));scene_i_854++){let scene_a_856:f64=scene_Rg_798.range(0.0,TAU);let scene_d_858:f64=scene_Rg_798.range(14.0,24.0);
scene_ps_800.spawn(6.0,(scene_SX_811 + (cos(scene_a_856) * scene_d_858)),(scene_SY_813 + (sin(scene_a_856) * scene_d_858)),(cos(scene_a_856) * 20.0),((sin(scene_a_856) * 20.0) - 10.0),scene_Rg_798.range(0.25,0.5),(scene_Rg_798.chance(0.5)?scene_C_794[i32(5.0)]:WHITE),scene_Rg_798.range(1.4,2.6),scene_Rg_798.range(0.04,0.18));}}}
scene_ps_800.update(scene_dt_844);
scene_lights_805.update(scene_dt_844);}
function scene_fn861(scene_p_862:Writer=changetype<Writer>(0)):void{shared_slash_477(scene_p_862,scene_A_807,scene_t_835,0.0);
let scene_u_864:f64=(scene_t_835 - scene_A_807.v_t0);
if(($logical4017=(scene_u_864 > f64(0.0)),$logical4017?(scene_u_864 < f64(0.16)):false)){const $items4018=[[((scene_A_807.v_cx + scene_A_807.v_R) + 7.0),-(16.0),18.0],[((scene_A_807.v_cx + scene_A_807.v_R) + 11.0),-(30.0),12.0],[(scene_A_807.v_cx - 4.0),-(40.0),10.0]];for(let $i4019:i32=0;$i4019<$items4018.length;$i4019++){const $bind4020:Array<f64>=$items4018[$i4019];let scene_dx_867:f64=$bind4020[0];let scene_y0_869:f64=$bind4020[1];let scene_L_871:f64=$bind4020[2];{let scene_k_873:f64=(scene_u_864 / 0.16);let scene_y_875:f64=(scene_y0_869 - (30.0 * scene_k_873));
{let scene_d_877:f64=0.0;for(;(scene_d_877 < f64(scene_L_871));(scene_d_877 += 1.0))scene_p_862.dot(scene_dx_867,(scene_y_875 + scene_d_877),((scene_d_877 < f64(3.0))?WHITE:((scene_d_877 < f64((scene_L_871 * 0.5)))?scene_C_794[i32(5.0)]:scene_C_794[i32(3.0)])),(((1.0 - (scene_d_877 / scene_L_871))) * ((1.0 - scene_k_873))));}}}}
if(($logical4021=(scene_u_864 > f64(0.0)),$logical4021?(scene_u_864 < f64((scene_A_807.v_sweep + 0.06))):false)){const $bind4022:Array<f64>=shared_onSwing_465(scene_A_807,(scene_A_807.v_R - 5.0),(scene_A_807.v_span * ease_outExpo(clamp((scene_u_864 / scene_A_807.v_sweep)))));let scene_x_880:f64=$bind4022[0];let scene_y_882:f64=$bind4022[1];
scene_p_862.glow(scene_x_880,scene_y_882,34.0,scene_C_794[i32(3.0)],(0.45 * ((1.0 - (scene_u_864 / ((scene_A_807.v_sweep + 0.06)))))));}
let scene_q_884:f64=(scene_t_835 - scene_HIT_815);
if(($logical4023=(scene_q_884 >= f64(0.0)),$logical4023?(scene_q_884 < f64(0.36)):false)){let scene_pop_886:f64=ease_outBack(clamp((scene_q_884 / 0.05)),2.6);let scene_out_888:f64=(1.0 - smooth(0.16,0.36,scene_q_884));let scene_sc_890:f64=(scene_pop_886 * ((0.35 + (0.65 * scene_out_888))));scene_turn_892=(scene_q_884 * 1.2);
let scene_sp_894:Array<Record2831>=$array4024(scene_spikes_817,scene_fn898);
if((scene_sc_890 > f64(0.08))){shared_star_479(scene_p_862,scene_SX_811,scene_SY_813,scene_sp_894,(scene_sc_890 * 1.12),1.0,scene_INK_796,scene_INK_796,scene_INK_796,scene_INK_796);
shared_star_479(scene_p_862,scene_SX_811,scene_SY_813,scene_sp_894,scene_sc_890,1.0,((scene_q_884 < f64(0.05))?WHITE:scene_C_794[i32(6.0)]),scene_C_794[i32(4.0)],scene_C_794[i32(3.0)],scene_C_794[i32(2.0)]);}
scene_p_862.glow(scene_SX_811,scene_SY_813,30.0,scene_C_794[i32(4.0)],(0.45 * scene_out_888));}
if(($logical4025=(scene_q_884 >= f64(0.02)),$logical4025?(scene_q_884 < f64(0.24)):false)){let scene_k_901:f64=(((scene_q_884 - 0.02)) / 0.22);let scene_r_903:f64=(7.0 + (17.0 * ease_outCubic(scene_k_901)));let scene_th_905:f64=Math.max(1.0,(2.2 * ((1.0 - scene_k_901))));let scene_col_907:f64=((scene_k_901 < f64(0.25))?WHITE:((scene_k_901 < f64(0.5))?scene_C_794[i32(5.0)]:((scene_k_901 < f64(0.75))?scene_C_794[i32(4.0)]:scene_C_794[i32(3.0)])));
{let scene_a_909:f64=0.0;for(;(scene_a_909 < f64(TAU));(scene_a_909 += (0.6 / scene_r_903))){let scene_o_911:f64=0.0;for(;(scene_o_911 < f64(scene_th_905));(scene_o_911 += 0.5))scene_p_862.dot((scene_SX_811 + (cos(scene_a_909) * ((scene_r_903 - scene_o_911)))),(scene_SY_813 + (sin(scene_a_909) * ((scene_r_903 - scene_o_911)))),scene_col_907,(1.15 - scene_k_901));}}}
if(($logical4026=(scene_q_884 >= f64(0.02)),$logical4026?(scene_q_884 < f64(0.2)):false)){let scene_k_913:f64=(((scene_q_884 - 0.02)) / 0.18);
{const $items4027=scene_bursts_826;for(let $i4028:i32=0;$i4028<$items4027.length;$i4028++){let scene_b_915:Record3150=$items4027[$i4028];{let scene_r0_917:f64=(scene_b_915.v_r0 + (10.0 * ease_outCubic(scene_k_913)));let scene_ca_919:f64=cos(scene_b_915.v_a);let scene_sa_921:f64=sin(scene_b_915.v_a);
scene_p_862.line((scene_SX_811 + (scene_ca_919 * scene_r0_917)),(scene_SY_813 + (scene_sa_921 * scene_r0_917)),(scene_SX_811 + (scene_ca_919 * ((scene_r0_917 + (scene_b_915.v_L * ((1.0 - scene_k_913))))))),(scene_SY_813 + (scene_sa_921 * ((scene_r0_917 + (scene_b_915.v_L * ((1.0 - scene_k_913))))))),((scene_k_913 < f64(0.4))?WHITE:scene_C_794[i32(5.0)]),(1.1 - scene_k_913));}}}}
scene_ps_800.draw();
scene_lights_805.draw();}
function scene_fn898(scene_s_899:Record2831=changetype<Record2831>(0),$arg1:f64=NaN,$arg2:Array<Record2831>=changetype<Array<Record2831>>(0)):Record2831{return ($object4029(scene_s_899,(scene_s_899.v_a + scene_turn_892)));
return changetype<Record2831>(0);}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record943=$object4030(1.0,2.0,4.0);
let support_B_312:Record955=$object4031(0.0,1.0,2.0);
let shared_swing_481:((a0:Record487)=>Record487)=shared_fn485;
let shared_slashEnd_738:((a0:Record487)=>Record1915)=shared_fn742;
function $array3978(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3980(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3981(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record487):Record487{const r=new Record487();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_k=a7;if(!isNaN(a8.v_a0))r.v_a0=a8.v_a0;if(!isNaN(a8.v_dir))r.v_dir=a8.v_dir;if(!isNaN(a8.v_sy))r.v_sy=a8.v_sy;if(!isNaN(a8.v_k))r.v_k=a8.v_k;if(!isNaN(a8.v_R))r.v_R=a8.v_R;if(!isNaN(a8.v_rot))r.v_rot=a8.v_rot;if(!isNaN(a8.v_cx))r.v_cx=a8.v_cx;if(!isNaN(a8.v_cy))r.v_cy=a8.v_cy;if(!isNaN(a8.v_t0))r.v_t0=a8.v_t0;if(a8.v_ramp!=null)r.v_ramp=a8.v_ramp;if(!isNaN(a8.v_sweep))r.v_sweep=a8.v_sweep;if(!isNaN(a8.v_hold))r.v_hold=a8.v_hold;if(!isNaN(a8.v_trail))r.v_trail=a8.v_trail;if(!isNaN(a8.v_hot))r.v_hot=a8.v_hot;if(!isNaN(a8.v_span))r.v_span=a8.v_span;if(!isNaN(a8.v_W))r.v_W=a8.v_W;if(a8.v_lens!=null)r.v_lens=a8.v_lens;return r;}
function $object3985(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1915{const r=new Record1915();r.v_x=a0;r.v_y=a1;r.v_dx=a2;r.v_dy=a3;r.v_a=a4;return r;}
function $object3999(a0:Record487,a1:f64):Record487{const r=new Record487();if(!isNaN(a0.v_a0))r.v_a0=a0.v_a0;if(!isNaN(a0.v_dir))r.v_dir=a0.v_dir;if(!isNaN(a0.v_sy))r.v_sy=a0.v_sy;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_rot))r.v_rot=a0.v_rot;if(!isNaN(a0.v_cx))r.v_cx=a0.v_cx;if(!isNaN(a0.v_cy))r.v_cy=a0.v_cy;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(a0.v_ramp!=null)r.v_ramp=a0.v_ramp;if(!isNaN(a0.v_sweep))r.v_sweep=a0.v_sweep;if(!isNaN(a0.v_hold))r.v_hold=a0.v_hold;if(!isNaN(a0.v_trail))r.v_trail=a0.v_trail;if(!isNaN(a0.v_hot))r.v_hot=a0.v_hot;if(!isNaN(a0.v_span))r.v_span=a0.v_span;if(!isNaN(a0.v_W))r.v_W=a0.v_W;if(a0.v_lens!=null)r.v_lens=a0.v_lens;r.v_R=a1;return r;}
function $object4005(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3011{const r=new Record3011();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object4006(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:Array<f64>):Record487{const r=new Record487();r.v_cx=a0;r.v_cy=a1;r.v_R=a2;r.v_sy=a3;r.v_rot=a4;r.v_a0=a5;r.v_dir=a6;r.v_span=a7;r.v_W=a8;r.v_t0=a9;r.v_sweep=a10;r.v_hold=a11;r.v_trail=a12;r.v_ramp=a13;return r;}
function $object4007(a0:f64):Record3091{const r=new Record3091();r.v_length=a0;return r;}
function $from4009(n:f64,cb:((a0:f64,a1:f64)=>Record2831)):Array<Record2831>{const out=new Array<Record2831>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4010(a0:f64):Record3144{const r=new Record3144();r.v_length=a0;return r;}
function $from4012(n:f64,cb:((a0:f64,a1:f64)=>Record3150)):Array<Record3150>{const out=new Array<Record3150>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4013(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3191{const r=new Record3191();r.v_update=a0;r.v_draw=a1;return r;}
function $object4014(a0:f64,a1:f64,a2:f64):Record2831{const r=new Record2831();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object4015(a0:f64,a1:f64,a2:f64):Record3150{const r=new Record3150();r.v_a=a0;r.v_r0=a1;r.v_L=a2;return r;}
function $array4024(a:Array<Record2831>,cb:((a0:Record2831,a1:f64,a2:Array<Record2831>)=>Record2831)):Array<Record2831>{const out=new Array<Record2831>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4029(a0:Record2831,a1:f64):Record2831{const r=new Record2831();if(!isNaN(a0.v_a))r.v_a=a0.v_a;if(!isNaN(a0.v_len))r.v_len=a0.v_len;if(!isNaN(a0.v_w))r.v_w=a0.v_w;r.v_a=a1;return r;}
function $object4030(a0:f64,a1:f64,a2:f64):Record943{const r=new Record943();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4031(a0:f64,a1:f64,a2:f64):Record955{const r=new Record955();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4033(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1000,a12:f64,a13:f64):Record1000{const r=new Record1000();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array4041(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4043():Record965{const r=new Record965();return r;}
let savedFx:Record3191=changetype<Record3191>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record922();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_outline=PARAM[23];o.v_sparks=[PARAM[24],PARAM[25],PARAM[26],PARAM[27]];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_787(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
