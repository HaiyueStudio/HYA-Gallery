// Native port of transitions/shatter-wipe; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record2449{v_t0:f64=NaN;v_v:f64=NaN;v_T:f64=NaN;}
class Record2571{v_length:f64=NaN;}
class Record819{v_t0:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;}
class Record1047{v_z:f64=NaN;v_broke:bool=false;v_gone:bool=false;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_lp:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_cx:f64=NaN;v_cy:f64=NaN;v_d:f64=NaN;v_r:f64=NaN;v_tb:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_phi:f64=NaN;v_vphi:f64=NaN;v_psi:f64=NaN;v_vz:f64=NaN;v_g:f64=NaN;v_edgeOn:bool=false;}
class Record3437{v_Ix:f64=NaN;v_Iy:f64=NaN;v_cracks:Array<Record819>=changetype<Array<Record819>>(0);v_cells:Array<Record1047>=changetype<Array<Record1047>>(0);}
class Record1156{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);}
class Record3477{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3686{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1231{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class314{v_list:Array<Record1231>=changetype<Array<Record1231>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record1196=$object5921()){(this.v_list = []);
(this.v_ground = ($nullish5922=support_opts_320.v_ground,($nullish5922==null?(support_fn323):$nullish5922)));}
add(support_b_330:Record1231=changetype<Record1231>(0)):void{let support_life_332:f64=($nullish5910=support_b_330.v_life,(isNaN($nullish5910)?1.0:$nullish5910));
this.v_list.push($object5911(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record1231=this.v_list[i32(support_i_344)];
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
if(($logical5914=($logical5913=(support_b_346.v_g <= f64(0.0)),$logical5913?true:(support_b_346.v_y < f64(support_floor_348))),$logical5914?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical5915=(support_b_346.v_bounce > f64(0.0)),$logical5915?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items5916=this.v_list;for(let $i5917:i32=0;$i5917<$items5916.length;$i5917++){let support_b_358:Record1231=$items5916[$i5917];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array5919((($nullish5920=support_b_358.v_ramp,($nullish5920==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish5920))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record1174{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1186{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1196{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5802:bool=false;
let $logical5804:bool=false;
let $callspread5824:Array<f64>=changetype<Array<f64>>(0);
let $callspread5825:Array<f64>=changetype<Array<f64>>(0);
let $logical5836:bool=false;
let $logical5837:bool=false;
let $logical5838:bool=false;
let $logical5844:f64=NaN;
let $logical5850:bool=false;
let $logical5851:bool=false;
let $logical5854:bool=false;
let $logical5855:bool=false;
let $logical5856:bool=false;
let $logical5865:bool=false;
let $logical5866:bool=false;
let $logical5867:bool=false;
let $logical5868:bool=false;
let $logical5869:bool=false;
let $logical5872:bool=false;
let $logical5873:f64=NaN;
let $logical5874:bool=false;
let $logical5875:bool=false;
let $logical5876:bool=false;
let $logical5883:bool=false;
let $logical5884:bool=false;
let $logical5885:bool=false;
let $logical5886:bool=false;
let $logical5887:bool=false;
let $logical5888:bool=false;
let $logical5891:bool=false;
let $logical5901:bool=false;
let $logical5905:bool=false;
let $logical5906:bool=false;
let $nullish5910:f64=NaN;
let $logical5913:bool=false;
let $logical5914:bool=false;
let $logical5915:bool=false;
let $nullish5918:Array<f64>=changetype<Array<f64>>(0);
let $nullish5920:Array<f64>=changetype<Array<f64>>(0);
let $nullish5922:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_k_1091:f64=NaN;
let scene_sa_1089:f64=NaN;
let scene_ca_1087:f64=NaN;
let scene_si_1085:f64=NaN;
let scene_ci_1083:f64=NaN;
let scene_cp_1079:f64=NaN;
let scene_s_1066:Record1047=changetype<Record1047>(0);
let scene_glint_942:((a0:f64,a1:f64,a2:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64)=>void)>(0);
let scene_splinters_913:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64)=>void)>(0);
let scene_end_911:f64=NaN;
let scene_burst_909:bool=false;
let scene_struck_907:bool=false;
let scene_bounce_905:f64=NaN;
let scene_t_903:f64=NaN;
let scene_lights_901:Lights=changetype<Lights>(0);
let scene_bits_899:support_Class314=changetype<support_Class314>(0);
let scene_ps_897:Particles=changetype<Particles>(0);
let scene_Iy_895:f64=NaN;
let scene_Ix_893:f64=NaN;
let scene_pat_890:Record3437=changetype<Record3437>(0);
let scene_R_888:Rng=changetype<Rng>(0);
let scene_ink_886:f64=NaN;
let scene_C_884:Array<f64>=changetype<Array<f64>>(0);
let scene_cy_862:f64=NaN;
let scene_cx_860:f64=NaN;
let scene_jb_832:f64=NaN;
let scene_j_830:f64=NaN;
let scene_ay_810:f64=NaN;
let scene_ax_808:f64=NaN;
let scene_start_805:f64=NaN;
let scene_i_786:f64=NaN;
let scene_i_723:f64=NaN;
let scene_v_707:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_a_664:f64=NaN;
let scene_reach_746:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0);
let scene_cracks_744:Array<Record819>=changetype<Array<Record819>>(0);
let scene_rad_702:Array<Array<Array<Array<f64>>|null>>=changetype<Array<Array<Array<Array<f64>>|null>>>(0);
let scene_jag_677:((a0:Array<f64>,a1:Array<f64>)=>Array<Array<f64>>|null)=changetype<((a0:Array<f64>,a1:Array<f64>)=>Array<Array<f64>>|null)>(0);
let scene_V_659:Array<Array<Array<f64>>>=changetype<Array<Array<Array<f64>>>>(0);
let scene_speed_654:Array<f64>=changetype<Array<f64>>(0);
let scene_RING_643:Array<f64>=changetype<Array<f64>>(0);
let scene_NR_641:f64=NaN;
let scene_Iy_639:f64=NaN;
let scene_Ix_637:f64=NaN;
let scene_R_635:Rng=changetype<Rng>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array5801(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical5802=(support_r_434 <= f64(0.0)),$logical5802?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array5803(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn476(shared_p_477:Writer=changetype<Writer>(0)):bool{return ($logical5804=(shared_p_477.sn == 0.0),$logical5804?(shared_p_477.cs == 1.0):false);
return false;}
function shared_fn482(shared_p_483:Writer=changetype<Writer>(0)):f64{return (((shared_p_483.fx > f64(0.0))?Math.floor((shared_p_483.tx + 0.5)):Math.floor((shared_p_483.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_492:Writer=changetype<Writer>(0),shared_x_493:f64=NaN,shared_y_494:f64=NaN,shared_w_495:f64=NaN,shared_h_496:f64=NaN,shared_c_497:f64=NaN):void{if(!(shared_unrotated_473(shared_p_492)))return shared_p_492.rect(shared_x_493,shared_y_494,shared_w_495,shared_h_496,shared_c_497);
let shared_X0_499:f64=round(shared_x_493);let shared_X1_501:f64=round((shared_x_493 + shared_w_495));let shared_Y0_503:f64=round(shared_y_494);let shared_Y1_505:f64=round((shared_y_494 + shared_h_496));let shared_fx_507:f64=shared_p_492.fx;let shared_b_509:f64=shared_col0_479(shared_p_492);
{let shared_yy_511:f64=shared_Y0_503;for(;(shared_yy_511 < f64(shared_Y1_505));shared_yy_511++){let shared_sy_513:f64=Math.floor(((shared_p_492.ty + shared_yy_511) + 0.5));
{let shared_xx_515:f64=shared_X0_499;for(;(shared_xx_515 < f64(shared_X1_501));shared_xx_515++)shared_p_492.put((shared_b_509 + (shared_fx_507 * shared_xx_515)),shared_sy_513,shared_c_497,1.0);}}}}
function shared_fillConvexN_467(shared_p_522:Writer=changetype<Writer>(0),shared_pts_523:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_c_524:f64=NaN,shared_a_525:f64=1.0):void{let shared_y0_527:f64=Infinity;let shared_y1_529:f64=-(Infinity);
{const $items5805=shared_pts_523;for(let $i5806:i32=0;$i5806<$items5805.length;$i5806++){const $bind5807:Array<f64>=$items5805[$i5806];let shared_y_532:f64=$bind5807[1];(((shared_y0_527 = Math.min(shared_y0_527,shared_y_532))) , ((shared_y1_529 = Math.max(shared_y1_529,shared_y_532))));}}
let shared_r0_534:f64=Math.max(0.0,Math.ceil((shared_y0_527 - 0.5)));let shared_r1_536:f64=Math.min((shared_H_471 - 1.0),Math.floor((shared_y1_529 - 0.5)));let shared_n_538:f64=shared_pts_523.length;let shared_fc_540:bool=false;
{let shared_y_542:f64=shared_r0_534;for(;(shared_y_542 <= f64(shared_r1_536));shared_y_542++){let shared_yc_544:f64=(shared_y_542 + 0.5);
let shared_xl_546:f64=Infinity;let shared_xr_548:f64=-(Infinity);
{let shared_i_550:f64=0.0;let shared_j_552:f64=(shared_n_538 - 1.0);for(;(shared_i_550 < f64(shared_n_538));(shared_j_552 = shared_i_550++)){const $bind5808:Array<f64>=shared_pts_523[i32(shared_i_550)];let shared_xi_555:f64=$bind5808[0];let shared_yi_557:f64=$bind5808[1];const $bind5809:Array<f64>=shared_pts_523[i32(shared_j_552)];let shared_xj_560:f64=$bind5809[0];let shared_yj_562:f64=$bind5809[1];
if(((shared_yi_557 > f64(shared_yc_544)) == (shared_yj_562 > f64(shared_yc_544))))continue;
let shared_x_564:f64=(shared_xi_555 + (((((shared_yc_544 - shared_yi_557)) * ((shared_xj_560 - shared_xi_555)))) / ((shared_yj_562 - shared_yi_557))));
if((shared_x_564 < f64(shared_xl_546)))(shared_xl_546 = shared_x_564);
if((shared_x_564 > f64(shared_xr_548)))(shared_xr_548 = shared_x_564);}}
let shared_c0_566:f64=Math.max(0.0,Math.ceil((shared_xl_546 - 0.5)));let shared_c1_568:f64=Math.min((shared_W_469 - 1.0),Math.floor((shared_xr_548 - 0.5)));
if(shared_unrotated_473(shared_p_522)){let shared_fx_570:f64=shared_p_522.fx;let shared_b_572:f64=shared_col0_479(shared_p_522);let shared_sy_574:f64=Math.floor((shared_p_522.ty + shared_yc_544));
{let shared_x_576:f64=shared_c0_566;for(;(shared_x_576 <= f64(shared_c1_568));shared_x_576++){let shared_col_578:f64=shared_c_524;
if(truth(shared_col_578))shared_p_522.put((shared_b_572 + (shared_fx_570 * shared_x_576)),shared_sy_574,shared_col_578,shared_a_525);}}}else {let shared_x_580:f64=shared_c0_566;for(;(shared_x_580 <= f64(shared_c1_568));shared_x_580++){let shared_col_582:f64=shared_c_524;
if(truth(shared_col_582))shared_p_522.dot(shared_x_580,shared_y_542,shared_col_582,shared_a_525);}}}}}
function scene_fn615():Array<Record2449>{let scene_out_617:Array<Record2449>=[];
let scene_t0_619:f64=scene_LAND_594;let scene_v_621:f64=((scene_GP_596 * scene_LAND_594) * scene_REST_598);
{let scene_k_623:f64=0.0;for(;(scene_k_623 < f64(3.0));scene_k_623++)((scene_out_617.push($object5810(scene_t0_619,scene_v_621,(((2.0 * scene_v_621)) / scene_GP_596))) , ((scene_t0_619 += (((2.0 * scene_v_621)) / scene_GP_596)))) , ((scene_v_621 *= scene_REST_598)));}
return scene_out_617;
return changetype<Array<Record2449>>(0);}
function scene_paneY_584(scene_t_628:f64=NaN):f64{if((scene_t_628 < f64(scene_LAND_594)))return (-(shared_H_471) + (((0.5 * scene_GP_596) * scene_t_628) * scene_t_628));
{const $items5812=scene_BOUNCES_612;for(let $i5813:i32=0;$i5813<$items5812.length;$i5813++){let scene_b_630:Record2449=$items5812[$i5813];if((scene_t_628 < f64((scene_b_630.v_t0 + scene_b_630.v_T))))return -((((scene_b_630.v_v * ((scene_t_628 - scene_b_630.v_t0))) - ((0.5 * scene_GP_596) * pow(((scene_t_628 - scene_b_630.v_t0)),2.0)))));}}
return 0.0;
return NaN;}
function scene_pattern_586($arg0:Rng=changetype<Rng>(0)):Record3437{scene_R_635=$arg0;scene_Ix_637=(shared_W_469 * scene_R_635.range(0.4,0.6));scene_Iy_639=(shared_H_471 * scene_R_635.range(0.36,0.54));scene_NR_641=13.0;scene_RING_643=[0.0,9.0,21.0,37.0,58.0,86.0,122.0,168.0,232.0];
let scene_ang_645:Array<f64>=$from5816(scene_NR_641,scene_fn650);scene_speed_654=$array5817(scene_ang_645,scene_fn657);
scene_V_659=$array5818(scene_ang_645,scene_fn663);
scene_jag_677=scene_fn682;
scene_rad_702=$array5819(scene_V_659,scene_fn706);
let scene_ring_716:Array<Array<Array<Array<f64>>|null>>=$array5820(scene_V_659,scene_fn721);
let scene_keep_732:Array<Array<bool>>=$array5821(scene_V_659,scene_fn735);
scene_cracks_744=[];scene_reach_746=scene_fn752;
let scene_trace_757:((a0:Array<Array<f64>>|null,a1:((a0:f64,a1:f64)=>f64))=>void)=scene_fn762;
{scene_i_786=0.0;for(;(scene_i_786 < f64(scene_NR_641));scene_i_786++){const $items5822=scene_rad_702[i32(scene_i_786)];for(let $i5823:i32=0;$i5823<$items5822.length;$i5823++){let scene_e_788:Array<Array<f64>>|null=$items5822[$i5823];scene_trace_757(scene_e_788,scene_fn793);}}}
{let scene_i_797:f64=0.0;for(;(scene_i_797 < f64(scene_NR_641));scene_i_797++){let scene_j_799:f64=1.0;for(;(scene_j_799 < f64((scene_RING_643.length - 1.0)));scene_j_799++){if(!(scene_keep_732[i32(scene_i_797)][i32(scene_j_799)]))continue;
let scene_i2_801:f64=(((scene_i_797 + 1.0)) % scene_NR_641);let scene_e_803:Array<Array<f64>>|null=scene_ring_716[i32(scene_i_797)][i32(scene_j_799)];scene_start_805=(Math.max(scene_reach_746(scene_i_797,($callspread5824=scene_V_659[i32(scene_i_797)][i32(scene_j_799)],$callspread5824[0]),$callspread5824[1]),scene_reach_746(scene_i2_801,($callspread5825=scene_V_659[i32(scene_i2_801)][i32(scene_j_799)],$callspread5825[0]),$callspread5825[1])) + scene_R_635.range(0.02,0.07));
const $bind5826:Array<f64>=scene_e_803![i32(0.0)];scene_ax_808=$bind5826[0];scene_ay_810=$bind5826[1];
scene_trace_757(scene_e_803,scene_fn815);}}}
$sort5827(scene_cracks_744,scene_fn822);
let scene_cells_826:Array<Record1047>=[];
{let scene_i_828:f64=0.0;for(;(scene_i_828 < f64(scene_NR_641));scene_i_828++){scene_j_830=0.0;scene_jb_832=NaN;for(;(scene_j_830 < f64((scene_RING_643.length - 1.0)));(scene_j_830 = (scene_jb_832 + 1.0))){{(scene_jb_832 = scene_j_830)for(;!(scene_keep_732[i32(scene_i_828)][i32((scene_jb_832 + 1.0))]);scene_jb_832++);}
let scene_i2_834:f64=(((scene_i_828 + 1.0)) % scene_NR_641);let scene_side_836:((a0:f64)=>Array<Array<f64>>)=scene_fn840;
let scene_pts_850:Array<Array<f64>>=$spread5828(scene_side_836(scene_i_828),scene_ring_716[i32(scene_i_828)][i32((scene_jb_832 + 1.0))]!.slice(i32(1.0)),scene_side_836(scene_i2_834).reverse().slice(i32(1.0)));
if(truth(scene_j_830))$variadic5830(scene_ring_716[i32(scene_i_828)][i32(scene_j_830)]!.slice()!.reverse()!.slice(i32(1.0),i32(-(1.0))),scene_pts_850);else scene_pts_850.pop();
let scene_x0_852:f64=Infinity;let scene_y0_854:f64=Infinity;let scene_x1_856:f64=-(Infinity);let scene_y1_858:f64=-(Infinity);scene_cx_860=0.0;scene_cy_862=0.0;
{const $items5833=scene_pts_850;for(let $i5834:i32=0;$i5834<$items5833.length;$i5834++){const $bind5835:Array<f64>=$items5833[$i5834];let scene_x_865:f64=$bind5835[0];let scene_y_867:f64=$bind5835[1];(((((((scene_x0_852 = Math.min(scene_x0_852,scene_x_865))) , ((scene_x1_856 = Math.max(scene_x1_856,scene_x_865)))) , ((scene_y0_854 = Math.min(scene_y0_854,scene_y_867)))) , ((scene_y1_858 = Math.max(scene_y1_858,scene_y_867)))) , ((scene_cx_860 += scene_x_865))) , ((scene_cy_862 += scene_y_867)));}}
if(($logical5838=($logical5837=($logical5836=(scene_x1_856 < f64(0.0)),$logical5836?true:(scene_y1_858 < f64(0.0))),$logical5837?true:(scene_x0_852 >= f64(shared_W_469))),$logical5838?true:(scene_y0_854 >= f64(shared_H_471))))continue;
(scene_cx_860 = (((clamp(scene_x0_852,0.0,shared_W_469) + clamp(scene_x1_856,0.0,shared_W_469))) / 2.0));
(scene_cy_862 = (((clamp(scene_y0_854,0.0,shared_H_471) + clamp(scene_y1_858,0.0,shared_H_471))) / 2.0));
let scene_d_869:f64=hypot((scene_cx_860 - scene_Ix_637),(scene_cy_862 - scene_Iy_639));
scene_cells_826.push($object5839(scene_pts_850,$array5840(scene_pts_850,scene_fn873),scene_cx_860,scene_cy_862,scene_d_869,(hypot((scene_x1_856 - scene_x0_852),(scene_y1_858 - scene_y0_854)) / 2.0),((scene_BREAK_602 + (scene_d_869 / scene_WAVE_604)) + scene_R_635.range(0.0,0.04))));}}}
return $object5842(scene_Ix_637,scene_Iy_639,scene_cracks_744,scene_cells_826);
return changetype<Record3437>(0);}
function scene_fn650(scene___651:f64=NaN,scene_i_652:f64=NaN):f64{return (((((scene_i_652 + scene_R_635.range(-(0.3),0.3))) / scene_NR_641)) * TAU);
return NaN;}
function scene_fn657($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return scene_R_635.range(800.0,1300.0);
return NaN;}
function scene_fn663($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<Array<f64>>{scene_a_664=$arg0;return $array5843(scene_RING_643,scene_fn669);
return changetype<Array<Array<f64>>>(0);}
function scene_fn669(scene_r_670:f64=NaN,scene_j_671:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{if(!(truth(scene_j_671)))return [scene_Ix_637,scene_Iy_639];
let scene_rr_673:f64=(scene_r_670 * scene_R_635.range(0.84,1.16));let scene_aa_675:f64=(scene_a_664 + scene_R_635.range(-(0.07),0.07));
return [(scene_Ix_637 + (cos(scene_aa_675) * scene_rr_673)),(scene_Iy_639 + (sin(scene_aa_675) * scene_rr_673))];
return changetype<Array<f64>>(0);}
function scene_fn682(scene_A_683:Array<f64>=changetype<Array<f64>>(0),scene_Bp_684:Array<f64>=changetype<Array<f64>>(0)):Array<Array<f64>>|null{let scene_dx_686:f64=(scene_Bp_684[i32(0.0)] - scene_A_683[i32(0.0)]);let scene_dy_688:f64=(scene_Bp_684[i32(1.0)] - scene_A_683[i32(1.0)]);let scene_L_690:f64=($logical5844=hypot(scene_dx_686,scene_dy_688),truth($logical5844)?$logical5844:1.0);let scene_n_692:f64=((scene_L_690 > f64(18.0))?2.0:1.0);let scene_out_694:Array<Array<f64>>|null=[scene_A_683];
{let scene_k_696:f64=1.0;for(;(scene_k_696 <= f64(scene_n_692));scene_k_696++){let scene_f_698:f64=((scene_k_696 / ((scene_n_692 + 1.0))) + scene_R_635.range(-(0.08),0.08));let scene_off_700:f64=(scene_R_635.range(-(1.0),1.0) * Math.min(3.0,(scene_L_690 * 0.07)));
scene_out_694!.push([((scene_A_683[i32(0.0)] + (scene_dx_686 * scene_f_698)) - (((scene_dy_688 / scene_L_690)) * scene_off_700)),((scene_A_683[i32(1.0)] + (scene_dy_688 * scene_f_698)) + (((scene_dx_686 / scene_L_690)) * scene_off_700))]);}}
scene_out_694!.push(scene_Bp_684);
return scene_out_694;
return null;}
function scene_fn706($arg0:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),$arg1:f64=NaN,$arg2:Array<Array<Array<f64>>>=changetype<Array<Array<Array<f64>>>>(0)):Array<Array<Array<f64>>|null>{scene_v_707=$arg0;return $array5847(scene_v_707.slice(i32(0.0),i32(-(1.0))),scene_fn712);
return changetype<Array<Array<Array<f64>>|null>>(0);}
function scene_fn712(scene_A_713:Array<f64>=changetype<Array<f64>>(0),scene_j_714:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<Array<f64>>|null{return scene_jag_677(scene_A_713,scene_v_707[i32((scene_j_714 + 1.0))]);
return null;}
function scene_fn721(scene_v_722:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),$arg1:f64=NaN,$arg2:Array<Array<Array<f64>>>=changetype<Array<Array<Array<f64>>>>(0)):Array<Array<Array<f64>>|null>{scene_i_723=$arg1;return $array5848(scene_v_722,scene_fn728);
return changetype<Array<Array<Array<f64>>|null>>(0);}
function scene_fn728(scene_A_729:Array<f64>=changetype<Array<f64>>(0),scene_j_730:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<Array<f64>>|null{return ((truth(scene_j_730)?scene_jag_677(scene_A_729,scene_V_659[i32((((scene_i_723 + 1.0)) % scene_NR_641))][i32(scene_j_730)]):null));
return null;}
function scene_fn735($arg0:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),$arg1:f64=NaN,$arg2:Array<Array<Array<f64>>>=changetype<Array<Array<Array<f64>>>>(0)):Array<bool>{return $array5849(scene_RING_643,scene_fn740);
return changetype<Array<bool>>(0);}
function scene_fn740(scene___741:f64=NaN,scene_j_742:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):bool{return ($logical5851=($logical5850=(scene_j_742 <= f64(2.0)),$logical5850?true:(scene_j_742 == (scene_RING_643.length - 1.0))),$logical5851?true:scene_R_635.chance((0.78 - (0.07 * scene_j_742))));
return false;}
function scene_fn752(scene_i_753:f64=NaN,scene_x_754:f64=NaN,scene_y_755:f64=NaN):f64{return (scene_CRACK_600 + (hypot((scene_x_754 - scene_Ix_637),(scene_y_755 - scene_Iy_639)) / scene_speed_654[i32(scene_i_753)]));
return NaN;}
function scene_fn762(scene_pts_763:Array<Array<f64>>|null=null,scene_when_764:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let scene_k_766:f64=1.0;for(;(scene_k_766 < f64(scene_pts_763!.length));scene_k_766++){const $bind5852:Array<f64>=scene_pts_763![i32((scene_k_766 - 1.0))];let scene_ax_769:f64=$bind5852[0];let scene_ay_771:f64=$bind5852[1];const $bind5853:Array<f64>=scene_pts_763![i32(scene_k_766)];let scene_bx_774:f64=$bind5853[0];let scene_by_776:f64=$bind5853[1];let scene_n_778:f64=Math.ceil((hypot((scene_bx_774 - scene_ax_769),(scene_by_776 - scene_ay_771)) * 2.0));
{let scene_s_780:f64=0.0;for(;(scene_s_780 < f64(scene_n_778));scene_s_780++){let scene_x_782:f64=(scene_ax_769 + (((((scene_bx_774 - scene_ax_769)) * scene_s_780)) / scene_n_778));let scene_y_784:f64=(scene_ay_771 + (((((scene_by_776 - scene_ay_771)) * scene_s_780)) / scene_n_778));
if(($logical5856=($logical5855=($logical5854=(scene_x_782 >= f64(0.0)),$logical5854?(scene_y_784 >= f64(0.0)):false),$logical5855?(scene_x_782 < f64(shared_W_469)):false),$logical5856?(scene_y_784 < f64(shared_H_471)):false))scene_cracks_744.push($object5857(Math.floor(scene_x_782),Math.floor(scene_y_784),scene_when_764(scene_x_782,scene_y_784)));}}}}}
function scene_fn793(scene_x_794:f64=NaN,scene_y_795:f64=NaN):f64{return scene_reach_746(scene_i_786,scene_x_794,scene_y_795);
return NaN;}
function scene_fn815(scene_x_816:f64=NaN,scene_y_817:f64=NaN):f64{return (scene_start_805 + (hypot((scene_x_816 - scene_ax_808),(scene_y_817 - scene_ay_810)) / 420.0));
return NaN;}
function scene_fn822(scene_a_823:Record819=changetype<Record819>(0),scene_b_824:Record819=changetype<Record819>(0)):f64{return (scene_a_823.v_t0 - scene_b_824.v_t0);
return NaN;}
function scene_fn840(scene_r_841:f64=NaN):Array<Array<f64>>{return $array5859(scene_rad_702[i32(scene_r_841)].slice(i32(scene_j_830),i32((scene_jb_832 + 1.0))),scene_fn846);
return changetype<Array<Array<f64>>>(0);}
function scene_fn846(scene_e_847:Array<Array<f64>>|null=null,scene_k_848:f64=NaN,$arg2:Array<Array<Array<f64>>|null>=changetype<Array<Array<Array<f64>>|null>>(0)):Array<Array<f64>>|null{return ((truth(scene_k_848)?scene_e_847!.slice(i32(1.0)):scene_e_847));
return null;}
function scene_fn873($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>{const $bind5860:Array<f64>=$arg0;let scene_x_875:f64=$bind5860[0];let scene_y_877:f64=$bind5860[1];return [(scene_x_875 - scene_cx_860),(scene_y_877 - scene_cy_862)];
return changetype<Array<f64>>(0);}
function scene_create_588(scene_o_882:Record1156=changetype<Record1156>(0)):Record3686{scene_C_884=fit(scene_o_882.v_palette,8.0);scene_ink_886=hex(scene_o_882.v_color);scene_R_888=new Rng(scene_o_882.v_seed);scene_pat_890=scene_pattern_586(scene_R_888);const $bind5861:Record3437=scene_pat_890;scene_Ix_893=$bind5861.v_Ix;scene_Iy_895=$bind5861.v_Iy;
scene_ps_897=new Particles(scene_R_888,null,[scene_C_884[i32(7.0)],scene_C_884[i32(6.0)],scene_C_884[i32(5.0)],scene_C_884[i32(4.0)]],scene_C_884[i32(5.0)]);
scene_bits_899=new support_Class314();scene_lights_901=new Lights();
scene_t_903=0.0;scene_bounce_905=-(1.0);scene_struck_907=false;scene_burst_909=false;
scene_end_911=(scene_D_592 - 0.05);
scene_splinters_913=scene_fn924;
scene_glint_942=scene_fn948;
return $object5863(scene_fn955,scene_fn989);
return changetype<Record3686>(0);}
function scene_fn924(scene_x_925:f64=NaN,scene_y_926:f64=NaN,scene_n_927:f64=NaN,scene_vx_928:f64=NaN,scene_vy_929:f64=NaN,scene_spread_930:f64=NaN,scene_sp0_931:f64=NaN,scene_sp1_932:f64=NaN):void{{let scene_i_934:f64=0.0;for(;(scene_i_934 < f64(scene_n_927));scene_i_934++){let scene_a_936:f64=(atan2(scene_vy_929,scene_vx_928) + scene_R_888.range(-(scene_spread_930),scene_spread_930));let scene_sp_938:f64=scene_R_888.range(scene_sp0_931,scene_sp1_932);let scene_life_940:f64=Math.min(scene_R_888.range(0.6,1.2),(scene_end_911 - scene_t_903));
if((scene_life_940 > f64(0.2)))scene_bits_899.add($object5864(support_B_312.v_SHARD,scene_x_925,scene_y_926,(cos(scene_a_936) * scene_sp_938),(sin(scene_a_936) * scene_sp_938),0.8,0.6,scene_life_940,scene_R_888.range(0.0,TAU),scene_R_888.range(-(20.0),20.0),scene_R_888.range(1.5,3.5),[scene_C_884[i32(7.0)],scene_C_884[i32(6.0)],scene_C_884[i32(5.0)]][i32(Math.floor(scene_R_888.next()*[scene_C_884[i32(7.0)],scene_C_884[i32(6.0)],scene_C_884[i32(5.0)]].length))]));}}}
function scene_fn948(scene_x_949:f64=NaN,scene_y_950:f64=NaN,scene_s_951:f64=scene_R_888.range(1.0,2.4)):void{return scene_ps_897.spawn(6.0,scene_x_949,scene_y_950,scene_R_888.range(-(8.0),8.0),scene_R_888.range(-(10.0),4.0),Math.min(scene_R_888.range(0.3,0.6),(scene_end_911 - scene_t_903)),(scene_R_888.chance(0.5)?WHITE:scene_C_884[i32(6.0)]),scene_s_951);}
function scene_fn955(scene_dt_956:f64=NaN):void{(scene_t_903 += scene_dt_956);
while(($logical5865=((scene_bounce_905 + 1.0) < f64(scene_BOUNCES_612.length)),$logical5865?(scene_t_903 >= f64(scene_BOUNCES_612[i32((scene_bounce_905 + 1.0))].v_t0)):false)){let scene_k_958:f64=(scene_BOUNCES_612[i32(++scene_bounce_905)].v_v / scene_BOUNCES_612[i32(0.0)].v_v);
if((scene_k_958 < f64(0.05)))continue;
{let scene_i_960:f64=0.0;for(;(scene_i_960 < f64(5.0));scene_i_960++)scene_lights_901.add(((shared_W_469 * ((scene_i_960 + 0.5))) / 5.0),(shared_H_471 - 2.0),70.0,scene_C_884[i32(5.0)],(0.5 * scene_k_958),0.35);}
{let scene_i_962:f64=0.0;for(;(scene_i_962 < f64(round((26.0 * scene_k_958))));scene_i_962++)scene_splinters_913(scene_R_888.range(4.0,(shared_W_469 - 4.0)),(shared_H_471 - 1.0),1.0,scene_R_888.range(-(0.4),0.4),-(1.0),0.5,(120.0 * scene_k_958),(330.0 * scene_k_958));}
{let scene_i_964:f64=0.0;for(;(scene_i_964 < f64(round((9.0 * scene_k_958))));scene_i_964++)scene_glint_942(scene_R_888.range(8.0,(shared_W_469 - 8.0)),(shared_H_471 - scene_R_888.range(2.0,10.0)),scene_R_888.range(1.0,2.4));}}
if(($logical5866=!(scene_struck_907),$logical5866?(scene_t_903 >= f64(scene_CRACK_600)):false)){(scene_struck_907 = true);
scene_lights_901.add(scene_Ix_893,scene_Iy_895,90.0,scene_C_884[i32(5.0)],0.8,0.35);
scene_lights_901.add(scene_Ix_893,scene_Iy_895,34.0,WHITE,0.9,0.1);
scene_splinters_913(scene_Ix_893,scene_Iy_895,16.0,0.0,-(1.0),Math.PI,60.0,240.0);
{let scene_i_966:f64=0.0;for(;(scene_i_966 < f64(5.0));scene_i_966++)scene_ps_897.spawn(4.0,scene_Ix_893,scene_Iy_895,scene_R_888.range(-(40.0),40.0),scene_R_888.range(-(40.0),30.0),scene_R_888.range(0.35,0.6),scene_C_884[i32(6.0)],scene_R_888.range(2.0,3.5));}}
if(($logical5868=($logical5867=(scene_t_903 > f64(scene_CRACK_600)),$logical5867?(scene_t_903 < f64(scene_BREAK_602)):false),$logical5868?scene_R_888.chance(0.12):false)){let scene_c_968:Record819=scene_pat_890.v_cracks[i32(scene_R_888.int(0.0,(scene_pat_890.v_cracks.length - 1.0)))];
if((scene_c_968.v_t0 < f64(scene_t_903)))scene_glint_942(scene_c_968.v_x,scene_c_968.v_y,scene_R_888.range(0.6,1.6));}
if(($logical5869=!(scene_burst_909),$logical5869?(scene_t_903 >= f64(scene_BREAK_602)):false)){(scene_burst_909 = true);
scene_lights_901.add(scene_Ix_893,scene_Iy_895,170.0,scene_C_884[i32(4.0)],0.55,0.5);
scene_lights_901.add(scene_Ix_893,scene_Iy_895,60.0,WHITE,0.8,0.14);
scene_splinters_913(scene_Ix_893,scene_Iy_895,46.0,0.0,-(1.0),Math.PI,90.0,340.0);
{let scene_i_970:f64=0.0;for(;(scene_i_970 < f64(14.0));scene_i_970++){let scene_a_972:f64=scene_R_888.range(0.0,TAU);let scene_sp_974:f64=scene_R_888.range(30.0,110.0);
scene_ps_897.spawn(4.0,(scene_Ix_893 + (cos(scene_a_972) * 4.0)),(scene_Iy_895 + (sin(scene_a_972) * 4.0)),(cos(scene_a_972) * scene_sp_974),(sin(scene_a_972) * scene_sp_974),scene_R_888.range(0.45,0.8),(scene_R_888.chance(0.6)?scene_C_884[i32(6.0)]:scene_C_884[i32(5.0)]),scene_R_888.range(3.0,6.0));}}}
{const $items5870=scene_pat_890.v_cells;for(let $i5871:i32=0;$i5871<$items5870.length;$i5871++){let scene_s_976:Record1047=$items5870[$i5871];{if(($logical5872=!(scene_s_976.v_broke),$logical5872?(scene_t_903 >= f64(scene_s_976.v_tb)):false)){(scene_s_976.v_broke = true);
let scene_dx_978:f64=(scene_s_976.v_cx - scene_Ix_893);let scene_dy_980:f64=(scene_s_976.v_cy - scene_Iy_895);let scene_d_982:f64=($logical5873=hypot(scene_dx_978,scene_dy_980),truth($logical5873)?$logical5873:1.0);let scene_sp_984:f64=(scene_R_888.range(40.0,130.0) * ((1.15 - Math.min(1.0,(scene_s_976.v_d / 260.0)))));
(scene_s_976.v_vx = ((((scene_dx_978 / scene_d_982)) * scene_sp_984) + scene_R_888.range(-(15.0),15.0)));
(scene_s_976.v_vy = (((((scene_dy_980 / scene_d_982)) * scene_sp_984) * 0.6) - scene_R_888.range(20.0,90.0)));
(scene_s_976.v_a = 0.0);
(scene_s_976.v_va = (scene_R_888.range(-(2.5),2.5) * ((1.0 + (20.0 / ((scene_s_976.v_r + 10.0)))))));
(scene_s_976.v_phi = 0.0);
(scene_s_976.v_vphi = (scene_R_888.sign() * scene_R_888.range(3.0,9.0)));
(scene_s_976.v_psi = scene_R_888.range(0.0,TAU));
(scene_s_976.v_z = 0.0);
(scene_s_976.v_vz = scene_R_888.range(0.25,0.7));
(scene_s_976.v_g = scene_R_888.range(0.85,1.1));
(scene_s_976.v_edgeOn = false);
scene_splinters_913(scene_s_976.v_cx,scene_s_976.v_cy,((scene_s_976.v_r > f64(24.0))?4.0:2.0),scene_s_976.v_vx,scene_s_976.v_vy,1.2,60.0,220.0);
if(scene_R_888.chance(0.15))scene_glint_942((scene_s_976.v_cx + scene_R_888.range(-(4.0),4.0)),(scene_s_976.v_cy + scene_R_888.range(-(4.0),4.0)),scene_R_888.range(1.0,2.4));}
if(($logical5874=!(scene_s_976.v_broke),$logical5874?true:scene_s_976.v_gone))continue;
(scene_s_976.v_vy += ((950.0 * scene_s_976.v_g) * scene_dt_956));
(scene_s_976.v_vx -= ((scene_s_976.v_vx * 0.3) * scene_dt_956));
(scene_s_976.v_cx += (scene_s_976.v_vx * scene_dt_956));
(scene_s_976.v_cy += (scene_s_976.v_vy * scene_dt_956));
(scene_s_976.v_a += (scene_s_976.v_va * scene_dt_956));
(scene_s_976.v_phi += (scene_s_976.v_vphi * scene_dt_956));
(scene_s_976.v_z += (scene_s_976.v_vz * scene_dt_956));
let scene_on_986:bool=(Math.abs(cos(scene_s_976.v_phi)) < f64(0.2));
if(($logical5876=($logical5875=scene_on_986,$logical5875?!(scene_s_976.v_edgeOn):false),$logical5876?(scene_t_903 < f64((scene_end_911 - 0.3))):false))scene_glint_942(scene_s_976.v_cx,scene_s_976.v_cy,scene_R_888.range(1.4,2.6));
(scene_s_976.v_edgeOn = scene_on_986);
if(((scene_s_976.v_cy - (scene_s_976.v_r / ((1.0 + scene_s_976.v_z)))) > f64((shared_H_471 + 2.0))))(scene_s_976.v_gone = true);}}}
scene_ps_897.update(scene_dt_956);
scene_bits_899.update(scene_dt_956);
scene_lights_901.update(scene_dt_956);}
function scene_fn989(scene_p0_990:Writer=changetype<Writer>(0)):void{let scene_p_992:Writer=clipTo(scene_p0_990);
if((scene_t_903 < f64(scene_BREAK_602))){let scene_yb_994:f64=(scene_paneY_584(scene_t_903) + shared_H_471);let scene_r1_996:f64=Math.min(shared_H_471,Math.floor(scene_yb_994));
if((scene_r1_996 > f64(0.0))){shared_rect_465(scene_p0_990,0.0,0.0,shared_W_469,scene_r1_996,scene_ink_886);
let scene_shine_998:f64=(1.0 - smooth(0.98,1.22,scene_t_903));let scene_y0_1000:f64=(scene_yb_994 - shared_H_471);
if((scene_shine_998 > f64(0.0))){{const $items5877=[[0.0,16.0,0.05],[22.0,3.0,0.1],[30.0,1.0,0.12]];for(let $i5878:i32=0;$i5878<$items5877.length;$i5878++){const $bind5879:Array<f64>=$items5877[$i5878];let scene_off_1003:f64=$bind5879[0];let scene_w_1005:f64=$bind5879[1];let scene_a_1007:f64=$bind5879[2];{let scene_y_1009:f64=0.0;for(;(scene_y_1009 < f64(scene_r1_996));scene_y_1009++){let scene_xc_1011:f64=(((shared_W_469 * 0.18) + scene_off_1003) + (((shared_H_471 - ((scene_y_1009 - scene_y0_1000)))) * 0.7));
{let scene_x_1013:f64=Math.max(0.0,Math.floor((scene_xc_1011 - (scene_w_1005 / 2.0))));for(;(scene_x_1013 < f64(Math.min(shared_W_469,Math.ceil((scene_xc_1011 + (scene_w_1005 / 2.0))))));scene_x_1013++)scene_p0_990.blend((scene_x_1013 + 0.5),(scene_y_1009 + 0.5),scene_C_884[i32(6.0)],(scene_a_1007 * scene_shine_998));}}}}}
let scene_st_1015:f64=((scene_shine_998 > f64(0.66))?0.0:((scene_shine_998 > f64(0.33))?1.0:2.0));
{const $items5880=[[1.0,scene_C_884[i32((6.0 - (scene_st_1015 * 2.0)))]],[2.0,scene_C_884[i32((4.0 - scene_st_1015))]],[3.0,scene_C_884[i32(Math.max(1.0,(2.0 - scene_st_1015)))]]];for(let $i5881:i32=0;$i5881<$items5880.length;$i5881++){const $bind5882:Array<f64>=$items5880[$i5881];let scene_dy_1018:f64=$bind5882[0];let scene_c_1020:f64=$bind5882[1];if(($logical5883=((scene_r1_996 - scene_dy_1018) >= f64(0.0)),$logical5883?((scene_r1_996 - scene_dy_1018) < f64(shared_H_471)):false))shared_rect_465(scene_p0_990,0.0,(scene_r1_996 - scene_dy_1018),shared_W_469,1.0,scene_c_1020);}}
let scene_gx_1022:f64=(((shared_W_469 * clamp((scene_t_903 / ((scene_LAND_594 + 0.25))))) * 1.2) - 20.0);
{let scene_x_1024:f64=0.0;for(;(scene_x_1024 < f64(shared_W_469));scene_x_1024++){let scene_k_1026:f64=Math.max(0.0,(1.0 - (Math.abs((scene_x_1024 - scene_gx_1022)) / 28.0)));
if(($logical5884=(scene_k_1026 > f64(0.0)),$logical5884?((scene_r1_996 - 1.0) < f64(shared_H_471)):false))(scene_p0_990.px(scene_x_1024,(scene_r1_996 - 1.0),((scene_k_1026 > f64(0.5))?WHITE:scene_C_884[i32(6.0)])) , scene_p0_990.light(scene_x_1024,(scene_r1_996 - 1.0),scene_C_884[i32(6.0)],(0.5 * scene_k_1026)));
{let scene_d_1028:f64=0.0;for(;($logical5885=(scene_d_1028 < f64(14.0)),$logical5885?((scene_r1_996 + scene_d_1028) < f64(shared_H_471)):false);scene_d_1028++)scene_p0_990.light(scene_x_1024,(scene_r1_996 + scene_d_1028),scene_C_884[i32(5.0)],(((0.3 * scene_shine_998) * pow(((1.0 - (scene_d_1028 / 14.0))),2.0)) * ((0.6 + (0.8 * scene_k_1026)))));}}}
if(($logical5888=($logical5887=($logical5886=(scene_t_903 < f64((scene_LAND_594 + 0.25))),$logical5886?(scene_gx_1022 > f64(0.0)):false),$logical5887?(scene_gx_1022 < f64(shared_W_469)):false),$logical5888?((scene_r1_996 - 1.0) < f64(shared_H_471)):false))sparkle(scene_p_992,scene_gx_1022,(scene_r1_996 - 1.0),6.0,scene_C_884[i32(6.0)],scene_C_884[i32(4.0)],0.5);}}
if((scene_t_903 >= f64(scene_CRACK_600))){{const $items5889=scene_pat_890.v_cracks;for(let $i5890:i32=0;$i5890<$items5889.length;$i5890++){let scene_c_1030:Record819=$items5889[$i5890];{if((scene_c_1030.v_t0 > f64(scene_t_903)))break;
let scene_age_1032:f64=(scene_t_903 - scene_c_1030.v_t0);
if(($logical5891=((scene_c_1030.v_x + 1.0) < f64(shared_W_469)),$logical5891?((scene_c_1030.v_y + 1.0) < f64(shared_H_471)):false))scene_p0_990.px((scene_c_1030.v_x + 1.0),(scene_c_1030.v_y + 1.0),scene_C_884[i32(1.0)]);
scene_p0_990.px(scene_c_1030.v_x,scene_c_1030.v_y,((scene_age_1032 < f64(0.04))?WHITE:((scene_age_1032 < f64(0.18))?scene_C_884[i32(6.0)]:scene_C_884[i32(5.0)])));
if((scene_age_1032 < f64(0.3)))scene_p0_990.light(scene_c_1030.v_x,scene_c_1030.v_y,scene_C_884[i32(5.0)],(0.55 * ((1.0 - (scene_age_1032 / 0.3)))));}}}
let scene_u_1034:f64=(((scene_t_903 - scene_CRACK_600)) / 0.22);
if((scene_u_1034 < f64(1.0))){support_flare_304(scene_p_992,scene_Ix_893,scene_Iy_895,(30.0 * pow((1.0 - scene_u_1034),1.5)),(1.0 - scene_u_1034),scene_C_884);
scene_p_992.glow(scene_Ix_893,scene_Iy_895,50.0,WHITE,(0.7 * ((1.0 - scene_u_1034))));}
let scene_w_1036:f64=(((scene_t_903 - ((scene_BREAK_602 - 0.07)))) / 0.07);
if((scene_w_1036 > f64(0.0))){const $items5892=scene_pat_890.v_cracks;for(let $i5893:i32=0;$i5893<$items5892.length;$i5893++){let scene_c_1038:Record819=$items5892[$i5893];(scene_p0_990.px(scene_c_1038.v_x,scene_c_1038.v_y,WHITE) , scene_p0_990.light(scene_c_1038.v_x,scene_c_1038.v_y,scene_C_884[i32(6.0)],(0.4 * scene_w_1036)));}}}}else {let scene_fall_1040:Array<Record1047>=$sort5895($array5896(scene_pat_890.v_cells,scene_fn1044),scene_fn1050);
{const $items5897=scene_pat_890.v_cells;for(let $i5898:i32=0;$i5898<$items5897.length;$i5898++){let scene_s_1054:Record1047=$items5897[$i5898];if(!(scene_s_1054.v_broke))scene_drawShard_590(scene_p_992,scene_p0_990,scene_s_1054,scene_C_884,scene_ink_886,true);}}
{const $items5899=scene_fall_1040;for(let $i5900:i32=0;$i5900<$items5899.length;$i5900++){let scene_s_1056:Record1047=$items5899[$i5900];scene_drawShard_590(scene_p_992,scene_p0_990,scene_s_1056,scene_C_884,scene_ink_886,false);}}}
scene_bits_899.draw(scene_p_992);
scene_ps_897.draw();
scene_lights_901.draw();}
function scene_fn1044(scene_s_1045:Record1047=changetype<Record1047>(0),$arg1:f64=NaN,$arg2:Array<Record1047>=changetype<Array<Record1047>>(0)):bool{return ($logical5901=scene_s_1045.v_broke,$logical5901?!(scene_s_1045.v_gone):false);
return false;}
function scene_fn1050(scene_a_1051:Record1047=changetype<Record1047>(0),scene_b_1052:Record1047=changetype<Record1047>(0)):f64{return (scene_b_1052.v_z - scene_a_1051.v_z);
return NaN;}
function scene_drawShard_590(scene_p_1064:Writer=changetype<Writer>(0),scene_p0_1065:Writer=changetype<Writer>(0),$arg2:Record1047=changetype<Record1047>(0),scene_C_1067:Array<f64>=changetype<Array<f64>>(0),scene_ink_1068:f64=NaN,scene_still_1069:bool=false):void{scene_s_1066=$arg2;let scene_pts_1071:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);let scene_face_1073:f64=scene_ink_1068;let scene_sliver_1075:bool=false;let scene_gl_1077:f64=0.0;
if(scene_still_1069)(scene_pts_1071 = scene_s_1066.v_pts);else {scene_cp_1079=cos(scene_s_1066.v_phi);let scene_sp_1081:f64=sin(scene_s_1066.v_phi);scene_ci_1083=cos(scene_s_1066.v_psi);scene_si_1085=sin(scene_s_1066.v_psi);scene_ca_1087=cos(scene_s_1066.v_a);scene_sa_1089=sin(scene_s_1066.v_a);scene_k_1091=(1.0 / ((1.0 + scene_s_1066.v_z)));
(scene_pts_1071 = $array5902(scene_s_1066.v_lp,scene_fn1095));
let scene_nx0_1109:f64=(scene_si_1085 * scene_sp_1081);let scene_ny0_1111:f64=(-(scene_ci_1083) * scene_sp_1081);let scene_nz_1113:f64=scene_cp_1079;let scene_nx_1115:f64=((scene_nx0_1109 * scene_ca_1087) - (scene_ny0_1111 * scene_sa_1089));let scene_ny_1117:f64=((scene_nx0_1109 * scene_sa_1089) + (scene_ny0_1111 * scene_ca_1087));
let scene_d_1119:f64=Math.abs((((scene_nx_1115 * scene_L3_610[i32(0.0)]) + (scene_ny_1117 * scene_L3_610[i32(1.0)])) + (scene_nz_1113 * scene_L3_610[i32(2.0)])));
(scene_gl_1077 = pow(scene_d_1119,6.0));
let scene_graze_1121:f64=pow(clamp((1.0 - (Math.abs(scene_cp_1079) / 0.3))),2.0);
(scene_face_1073 = mix(mix(scene_ink_1068,scene_C_1067[i32(2.0)],(0.12 + (0.4 * scene_gl_1077))),scene_C_1067[i32(3.0)],(0.55 * scene_graze_1121)));
(scene_sliver_1075 = (Math.abs(scene_cp_1079) < f64(0.2)));
if(((Math.abs(scene_cp_1079) * scene_s_1066.v_r) < f64(1.5)))(scene_face_1073 = scene_C_1067[i32(5.0)]);}
shared_fillConvexN_467(scene_p0_1065,scene_pts_1071,scene_face_1073,1.0);
let scene_a2_1123:f64=0.0;
{let scene_i_1125:f64=0.0;let scene_j_1127:f64=(scene_pts_1071.length - 1.0);for(;(scene_i_1125 < f64(scene_pts_1071.length));(scene_j_1127 = scene_i_1125++))(scene_a2_1123 += ((scene_pts_1071[i32(scene_j_1127)][i32(0.0)] * scene_pts_1071[i32(scene_i_1125)][i32(1.0)]) - (scene_pts_1071[i32(scene_i_1125)][i32(0.0)] * scene_pts_1071[i32(scene_j_1127)][i32(1.0)])));}
let scene_sg_1129:f64=((scene_a2_1123 > f64(0.0))?1.0:-(1.0));
{let scene_i_1131:f64=0.0;let scene_j_1133:f64=(scene_pts_1071.length - 1.0);for(;(scene_i_1131 < f64(scene_pts_1071.length));(scene_j_1133 = scene_i_1131++)){const $bind5903:Array<f64>=scene_pts_1071[i32(scene_j_1133)];let scene_ax_1136:f64=$bind5903[0];let scene_ay_1138:f64=$bind5903[1];const $bind5904:Array<f64>=scene_pts_1071[i32(scene_i_1131)];let scene_bx_1141:f64=$bind5904[0];let scene_by_1143:f64=$bind5904[1];let scene_dx_1145:f64=(scene_bx_1141 - scene_ax_1136);let scene_dy_1147:f64=(scene_by_1143 - scene_ay_1138);let scene_L_1149:f64=hypot(scene_dx_1145,scene_dy_1147);
if((scene_L_1149 < f64(0.5)))continue;
let scene_mx_1151:f64=(((scene_dy_1147 / scene_L_1149)) * scene_sg_1129);let scene_my_1153:f64=(((-(scene_dx_1145) / scene_L_1149)) * scene_sg_1129);let scene_el_1155:f64=((scene_mx_1151 * scene_LX_606) + (scene_my_1153 * scene_LY_608));
if(scene_still_1069){scene_p_1064.line(scene_ax_1136,scene_ay_1138,scene_bx_1141,scene_by_1143,((scene_el_1155 > f64(0.0))?scene_C_1067[i32(5.0)]:scene_C_1067[i32(4.0)]));
continue;}
if(($logical5905=(scene_el_1155 > f64(0.2)),$logical5905?true:scene_sliver_1075)){scene_p_1064.line((scene_ax_1136 - scene_mx_1151),(scene_ay_1138 - scene_my_1153),(scene_bx_1141 - scene_mx_1151),(scene_by_1143 - scene_my_1153),scene_C_1067[i32(4.0)]);
scene_p_1064.line(scene_ax_1136,scene_ay_1138,scene_bx_1141,scene_by_1143,(($logical5906=(scene_gl_1077 > f64(0.5)),$logical5906?true:scene_sliver_1075)?WHITE:scene_C_1067[i32(6.0)]));
scene_p_1064.glow((((scene_ax_1136 + scene_bx_1141)) / 2.0),(((scene_ay_1138 + scene_by_1143)) / 2.0),Math.min(12.0,(4.0 + (scene_L_1149 * 0.3))),scene_C_1067[i32(5.0)],(0.12 + (0.3 * scene_gl_1077)));}else scene_p_1064.line(scene_ax_1136,scene_ay_1138,scene_bx_1141,scene_by_1143,((scene_el_1155 > f64(-(0.3)))?scene_C_1067[i32(4.0)]:scene_C_1067[i32(2.0)]));}}}
function scene_fn1095($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>{const $bind5907:Array<f64>=$arg0;let scene_x_1097:f64=$bind5907[0];let scene_y_1099:f64=$bind5907[1];let scene_u_1101:f64=((scene_x_1097 * scene_ci_1083) + (scene_y_1099 * scene_si_1085));let scene_v_1103:f64=((((-(scene_x_1097) * scene_si_1085) + (scene_y_1099 * scene_ci_1083))) * scene_cp_1079);let scene_qx_1105:f64=((scene_u_1101 * scene_ci_1083) - (scene_v_1103 * scene_si_1085));let scene_qy_1107:f64=((scene_u_1101 * scene_si_1085) + (scene_v_1103 * scene_ci_1083));
return [(scene_s_1066.v_cx + ((((scene_qx_1105 * scene_ca_1087) - (scene_qy_1107 * scene_sa_1089))) * scene_k_1091)),(scene_s_1066.v_cy + ((((scene_qx_1105 * scene_sa_1089) + (scene_qy_1107 * scene_ca_1087))) * scene_k_1091))];
return changetype<Array<f64>>(0);}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record1174=$object5908(1.0,2.0,4.0);
let support_B_312:Record1186=$object5909(0.0,1.0,2.0);
let shared_W_469:f64=320.0;let shared_H_471:f64=180.0;
let shared_unrotated_473:((a0:Writer)=>bool)=shared_fn476;
let shared_col0_479:((a0:Writer)=>f64)=shared_fn482;
let scene_D_592:f64=2.8;let scene_LAND_594:f64=0.55;let scene_GP_596:f64=(((2.0 * shared_H_471)) / ((scene_LAND_594 * scene_LAND_594)));let scene_REST_598:f64=0.3;let scene_CRACK_600:f64=1.32;let scene_BREAK_602:f64=1.62;let scene_WAVE_604:f64=520.0;
let scene_LX_606:f64=-(0.6);let scene_LY_608:f64=-(0.8);
let scene_L3_610:Array<f64>=[-(0.42),-(0.56),0.71];
let scene_BOUNCES_612:Array<Record2449>=(scene_fn615)();
function $array5801(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5803(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5810(a0:f64,a1:f64,a2:f64):Record2449{const r=new Record2449();r.v_t0=a0;r.v_v=a1;r.v_T=a2;return r;}
function $object5814(a0:f64):Record2571{const r=new Record2571();r.v_length=a0;return r;}
function $from5816(n:f64,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5817(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5818(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<Array<f64>>)):Array<Array<Array<f64>>>{const out=new Array<Array<Array<f64>>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5819(a:Array<Array<Array<f64>>>,cb:((a0:Array<Array<f64>>,a1:f64,a2:Array<Array<Array<f64>>>)=>Array<Array<Array<f64>>|null>)):Array<Array<Array<Array<f64>>|null>>{const out=new Array<Array<Array<Array<f64>>|null>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5820(a:Array<Array<Array<f64>>>,cb:((a0:Array<Array<f64>>,a1:f64,a2:Array<Array<Array<f64>>>)=>Array<Array<Array<f64>>|null>)):Array<Array<Array<Array<f64>>|null>>{const out=new Array<Array<Array<Array<f64>>|null>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5821(a:Array<Array<Array<f64>>>,cb:((a0:Array<Array<f64>>,a1:f64,a2:Array<Array<Array<f64>>>)=>Array<bool>)):Array<Array<bool>>{const out=new Array<Array<bool>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $sort5827(a:Array<Record819>,cb:((a0:Record819,a1:Record819)=>f64)):Array<Record819>{const tmp=new Array<Record819>(a.length);for(let w:i32=1;w<a.length;w*=2)for(let lo:i32=0;lo<a.length;lo+=2*w){const mid=min(lo+w,a.length),hi=min(lo+2*w,a.length);let i=lo,j=mid,k=lo;while(i<mid||j<hi){if(j>=hi||(i<mid&&cb(a[i],a[j])<=0))tmp[k++]=a[i++];else tmp[k++]=a[j++];}for(let p=lo;p<hi;p++)a[p]=tmp[p];}return a;}
function $spread5828(a0:Array<Array<f64>>,a1:Array<Array<f64>>|null,a2:Array<Array<f64>>):Array<Array<f64>>{const r=new Array<Array<f64>>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);for(let i:i32=0;i<a1!.length;i++)r.push(a1![i]);for(let i:i32=0;i<a2.length;i++)r.push(a2[i]);return r;}
function $variadic5830(a:Array<Array<f64>>|null,r:Array<Array<f64>>):i32{for(let i:i32=0;i<a!.length;i++)r.push(a![i]);return r.length;}
function $array5840(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5839(a0:Array<Array<f64>>,a1:Array<Array<f64>>,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record1047{const r=new Record1047();r.v_pts=a0;r.v_lp=a1;r.v_cx=a2;r.v_cy=a3;r.v_d=a4;r.v_r=a5;r.v_tb=a6;return r;}
function $object5842(a0:f64,a1:f64,a2:Array<Record819>,a3:Array<Record1047>):Record3437{const r=new Record3437();r.v_Ix=a0;r.v_Iy=a1;r.v_cracks=a2;r.v_cells=a3;return r;}
function $array5843(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5847(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<Array<f64>>|null)):Array<Array<Array<f64>>|null>{const out=new Array<Array<Array<f64>>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5848(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<Array<f64>>|null)):Array<Array<Array<f64>>|null>{const out=new Array<Array<Array<f64>>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5849(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>bool)):Array<bool>{const out=new Array<bool>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5857(a0:f64,a1:f64,a2:f64):Record819{const r=new Record819();r.v_x=a0;r.v_y=a1;r.v_t0=a2;return r;}
function $array5859(a:Array<Array<Array<f64>>|null>,cb:((a0:Array<Array<f64>>|null,a1:f64,a2:Array<Array<Array<f64>>|null>)=>Array<Array<f64>>|null)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++){const b=cb(a[i],f64(i),a);for(let j:i32=0;j<b!.length;j++)out.push(b![j]);}return out;}
function $object5862(a0:Rng,a1:Array<f64>,a2:f64):Record3477{const r=new Record3477();r.v_rng=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object5863(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3686{const r=new Record3686();r.v_update=a0;r.v_draw=a1;return r;}
function $object5864(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1231{const r=new Record1231();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_life=a7;r.v_a=a8;r.v_va=a9;r.v_s=a10;r.v_c=a11;return r;}
function $array5894(a:Array<Record1047>,cb:((a0:Record1047,a1:f64,a2:Array<Record1047>)=>bool)):Array<Record1047>{const out=new Array<Record1047>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $sort5895(a:Array<Record1047>,cb:((a0:Record1047,a1:Record1047)=>f64)):Array<Record1047>{const tmp=new Array<Record1047>(a.length);for(let w:i32=1;w<a.length;w*=2)for(let lo:i32=0;lo<a.length;lo+=2*w){const mid=min(lo+w,a.length),hi=min(lo+2*w,a.length);let i=lo,j=mid,k=lo;while(i<mid||j<hi){if(j>=hi||(i<mid&&cb(a[i],a[j])<=0))tmp[k++]=a[i++];else tmp[k++]=a[j++];}for(let p=lo;p<hi;p++)a[p]=tmp[p];}return a;}
function $array5896(a:Array<Record1047>,cb:((a0:Record1047,a1:f64,a2:Array<Record1047>)=>bool)):Array<Record1047>{const out=new Array<Record1047>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array5902(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5908(a0:f64,a1:f64,a2:f64):Record1174{const r=new Record1174();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5909(a0:f64,a1:f64,a2:f64):Record1186{const r=new Record1186();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5911(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1231,a12:f64,a13:f64):Record1231{const r=new Record1231();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array5919(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5921():Record1196{const r=new Record1196();return r;}
let savedFx:Record3686=changetype<Record3686>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1156();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_588(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
