// Native port of transitions/slash-wipe; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record976{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);}
class Record2489{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record781{v_mx:f64=NaN;v_my:f64=NaN;v_s:f64=NaN;v_spin:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record2939{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record782{v_rot:f64=NaN;v_dx:f64=NaN;v_dy:f64=NaN;v_sep:f64=NaN;}
class support_Class314{v_list:Array<Record1054>=changetype<Array<Record1054>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record1019=$object4734()){(this.v_list = []);
(this.v_ground = ($nullish4735=support_opts_320.v_ground,($nullish4735==null?(support_fn323):$nullish4735)));}
add(support_b_330:Record1054=changetype<Record1054>(0)):void{let support_life_332:f64=($nullish4723=support_b_330.v_life,(isNaN($nullish4723)?1.0:$nullish4723));
this.v_list.push($object4724(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record1054=this.v_list[i32(support_i_344)];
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
if(($logical4727=($logical4726=(support_b_346.v_g <= f64(0.0)),$logical4726?true:(support_b_346.v_y < f64(support_floor_348))),$logical4727?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical4728=(support_b_346.v_bounce > f64(0.0)),$logical4728?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items4729=this.v_list;for(let $i4730:i32=0;$i4730<$items4729.length;$i4730++){let support_b_358:Record1054=$items4729[$i4730];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array4732((($nullish4733=support_b_358.v_ramp,($nullish4733==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish4733))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record997{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1009{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1054{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1019{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4678:bool=false;
let $logical4680:bool=false;
let $logical4689:bool=false;
let $logical4695:bool=false;
let $logical4696:bool=false;
let $logical4697:bool=false;
let $logical4704:bool=false;
let $logical4705:bool=false;
let $logical4706:bool=false;
let $logical4707:bool=false;
let $logical4708:bool=false;
let $logical4709:bool=false;
let $logical4710:bool=false;
let $logical4714:bool=false;
let $logical4715:bool=false;
let $logical4716:bool=false;
let $logical4717:bool=false;
let $logical4718:bool=false;
let $logical4719:bool=false;
let $logical4720:bool=false;
let $nullish4723:f64=NaN;
let $logical4726:bool=false;
let $logical4727:bool=false;
let $logical4728:bool=false;
let $nullish4731:Array<f64>=changetype<Array<f64>>(0);
let $nullish4733:Array<f64>=changetype<Array<f64>>(0);
let $nullish4735:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_deep_918:f64=NaN;
let scene_rim_916:Array<f64>=changetype<Array<f64>>(0);
let scene_my_914:f64=NaN;
let scene_mx_912:f64=NaN;
let scene_a_904:Array<f64>=changetype<Array<f64>>(0);
let scene_pl_895:Record782=changetype<Record782>(0);
let scene_hf_893:Record781=changetype<Record781>(0);
let scene_heat_891:f64=NaN;
let scene_p0_863:Writer=changetype<Writer>(0);
let scene_moved_780:((a0:Record781,a1:Record782,a2:Array<f64>)=>Array<f64>)=changetype<((a0:Record781,a1:Record782,a2:Array<f64>)=>Array<f64>)>(0);
let scene_placeOf_765:((a0:Record781)=>Record782)=changetype<((a0:Record781)=>Record782)>(0);
let scene_end_763:f64=NaN;
let scene_split_761:bool=false;
let scene_tipped_759:bool=false;
let scene_entered_757:bool=false;
let scene_acc_755:f64=NaN;
let scene_t_753:f64=NaN;
let scene_halves_735:Array<Record781>=changetype<Array<Record781>>(0);
let scene_LC_733:f64=NaN;
let scene_B_731:Array<f64>=changetype<Array<f64>>(0);
let scene_A_729:Array<f64>=changetype<Array<f64>>(0);
let scene_area_707:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_cy_705:f64=NaN;
let scene_cx_703:f64=NaN;
let scene_ny_701:f64=NaN;
let scene_nx_699:f64=NaN;
let scene_uy_697:f64=NaN;
let scene_ux_695:f64=NaN;
let scene_lights_691:Lights=changetype<Lights>(0);
let scene_ps_689:Particles=changetype<Particles>(0);
let scene_n_687:f64=NaN;
let scene_R_685:Rng=changetype<Rng>(0);
let scene_ink_683:f64=NaN;
let scene_C_681:Array<f64>=changetype<Array<f64>>(0);
let shared_ny_597:f64=NaN;
let shared_nx_596:f64=NaN;
let shared_cy_595:f64=NaN;
let shared_cx_594:f64=NaN;
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array4677(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical4678=(support_r_434 <= f64(0.0)),$logical4678?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array4679(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn478(shared_p_479:Writer=changetype<Writer>(0)):bool{return ($logical4680=(shared_p_479.sn == 0.0),$logical4680?(shared_p_479.cs == 1.0):false);
return false;}
function shared_fn484(shared_p_485:Writer=changetype<Writer>(0)):f64{return (((shared_p_485.fx > f64(0.0))?Math.floor((shared_p_485.tx + 0.5)):Math.floor((shared_p_485.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_494:Writer=changetype<Writer>(0),shared_x_495:f64=NaN,shared_y_496:f64=NaN,shared_w_497:f64=NaN,shared_h_498:f64=NaN,shared_c_499:f64=NaN):void{if(!(shared_unrotated_475(shared_p_494)))return shared_p_494.rect(shared_x_495,shared_y_496,shared_w_497,shared_h_498,shared_c_499);
let shared_X0_501:f64=round(shared_x_495);let shared_X1_503:f64=round((shared_x_495 + shared_w_497));let shared_Y0_505:f64=round(shared_y_496);let shared_Y1_507:f64=round((shared_y_496 + shared_h_498));let shared_fx_509:f64=shared_p_494.fx;let shared_b_511:f64=shared_col0_481(shared_p_494);
{let shared_yy_513:f64=shared_Y0_505;for(;(shared_yy_513 < f64(shared_Y1_507));shared_yy_513++){let shared_sy_515:f64=Math.floor(((shared_p_494.ty + shared_yy_513) + 0.5));
{let shared_xx_517:f64=shared_X0_501;for(;(shared_xx_517 < f64(shared_X1_503));shared_xx_517++)shared_p_494.put((shared_b_511 + (shared_fx_509 * shared_xx_517)),shared_sy_515,shared_c_499,1.0);}}}}
function shared_fillConvexF_467(shared_p_524:Writer=changetype<Writer>(0),shared_pts_525:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_c_526:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),shared_a_527:f64=1.0):void{let shared_y0_529:f64=Infinity;let shared_y1_531:f64=-(Infinity);
{const $items4681=shared_pts_525;for(let $i4682:i32=0;$i4682<$items4681.length;$i4682++){const $bind4683:Array<f64>=$items4681[$i4682];let shared_y_534:f64=$bind4683[1];(((shared_y0_529 = Math.min(shared_y0_529,shared_y_534))) , ((shared_y1_531 = Math.max(shared_y1_531,shared_y_534))));}}
let shared_r0_536:f64=Math.max(0.0,Math.ceil((shared_y0_529 - 0.5)));let shared_r1_538:f64=Math.min((shared_H_473 - 1.0),Math.floor((shared_y1_531 - 0.5)));let shared_n_540:f64=shared_pts_525.length;let shared_fc_542:bool=true;
{let shared_y_544:f64=shared_r0_536;for(;(shared_y_544 <= f64(shared_r1_538));shared_y_544++){let shared_yc_546:f64=(shared_y_544 + 0.5);
let shared_xl_548:f64=Infinity;let shared_xr_550:f64=-(Infinity);
{let shared_i_552:f64=0.0;let shared_j_554:f64=(shared_n_540 - 1.0);for(;(shared_i_552 < f64(shared_n_540));(shared_j_554 = shared_i_552++)){const $bind4684:Array<f64>=shared_pts_525[i32(shared_i_552)];let shared_xi_557:f64=$bind4684[0];let shared_yi_559:f64=$bind4684[1];const $bind4685:Array<f64>=shared_pts_525[i32(shared_j_554)];let shared_xj_562:f64=$bind4685[0];let shared_yj_564:f64=$bind4685[1];
if(((shared_yi_559 > f64(shared_yc_546)) == (shared_yj_564 > f64(shared_yc_546))))continue;
let shared_x_566:f64=(shared_xi_557 + (((((shared_yc_546 - shared_yi_559)) * ((shared_xj_562 - shared_xi_557)))) / ((shared_yj_564 - shared_yi_559))));
if((shared_x_566 < f64(shared_xl_548)))(shared_xl_548 = shared_x_566);
if((shared_x_566 > f64(shared_xr_550)))(shared_xr_550 = shared_x_566);}}
let shared_c0_568:f64=Math.max(0.0,Math.ceil((shared_xl_548 - 0.5)));let shared_c1_570:f64=Math.min((shared_W_471 - 1.0),Math.floor((shared_xr_550 - 0.5)));
if(shared_unrotated_475(shared_p_524)){let shared_fx_572:f64=shared_p_524.fx;let shared_b_574:f64=shared_col0_481(shared_p_524);let shared_sy_576:f64=Math.floor((shared_p_524.ty + shared_yc_546));
{let shared_x_578:f64=shared_c0_568;for(;(shared_x_578 <= f64(shared_c1_570));shared_x_578++){let shared_col_580:f64=shared_c_526((shared_x_578 + 0.5),shared_yc_546);
if(truth(shared_col_580))shared_p_524.put((shared_b_574 + (shared_fx_572 * shared_x_578)),shared_sy_576,shared_col_580,shared_a_527);}}}else {let shared_x_582:f64=shared_c0_568;for(;(shared_x_582 <= f64(shared_c1_570));shared_x_582++){let shared_col_584:f64=shared_c_526((shared_x_582 + 0.5),shared_yc_546);
if(truth(shared_col_584))shared_p_524.dot(shared_x_582,shared_y_544,shared_col_584,shared_a_527);}}}}}
function shared_halfPlane_469(shared_pts_593:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN):Array<Array<f64>>{shared_cx_594=$arg1;shared_cy_595=$arg2;shared_nx_596=$arg3;shared_ny_597=$arg4;let shared_out_599:Array<Array<f64>>=[];let shared_side_601:((a0:Array<f64>)=>f64)=shared_fn605;
{let shared_i_611:f64=0.0;for(;(shared_i_611 < f64(shared_pts_593.length));shared_i_611++){let shared_a_613:Array<f64>=shared_pts_593[i32(shared_i_611)];let shared_b_615:Array<f64>=shared_pts_593[i32((((shared_i_611 + 1.0)) % shared_pts_593.length))];let shared_sa_617:f64=shared_side_601(shared_a_613);let shared_sb_619:f64=shared_side_601(shared_b_615);
if((shared_sa_617 >= f64(0.0)))shared_out_599.push(shared_a_613);
if(((shared_sa_617 >= f64(0.0)) != (shared_sb_619 >= f64(0.0)))){let shared_k_621:f64=(shared_sa_617 / ((shared_sa_617 - shared_sb_619)));
shared_out_599.push([(shared_a_613[i32(0.0)] + (((shared_b_615[i32(0.0)] - shared_a_613[i32(0.0)])) * shared_k_621)),(shared_a_613[i32(1.0)] + (((shared_b_615[i32(1.0)] - shared_a_613[i32(1.0)])) * shared_k_621))]);}}}
return shared_out_599;
return changetype<Array<Array<f64>>>(0);}
function shared_fn605($arg0:Array<f64>=changetype<Array<f64>>(0)):f64{const $bind4688:Array<f64>=$arg0;let shared_x_607:f64=$bind4688[0];let shared_y_609:f64=$bind4688[1];return ((((shared_x_607 - shared_cx_594)) * shared_nx_596) + (((shared_y_609 - shared_cy_595)) * shared_ny_597));
return NaN;}
function scene_fn657(scene_t_658:f64=NaN):f64{return (scene_E0_637 + (((scene_E1_639 - scene_E0_637)) * ease_outCubic(clamp((((scene_t_658 - scene_T0_633)) / scene_SWEEP_635)))));
return NaN;}
function scene_fn664(scene_t_665:f64=NaN):f64{return ((($logical4689=(scene_t_665 < f64(scene_T0_633)),$logical4689?true:(scene_t_665 > f64((scene_T0_633 + scene_SWEEP_635))))?0.0:((((((scene_E1_639 - scene_E0_637)) * 3.0) * pow(((1.0 - (((scene_t_665 - scene_T0_633)) / scene_SWEEP_635))),2.0))) / scene_SWEEP_635)));
return NaN;}
function scene_fn672(scene_e_673:f64=NaN,scene_y_674:f64=NaN):f64{return (scene_e_673 + ((((shared_H_473 / 2.0) - scene_y_674)) * scene_SL_627));
return NaN;}
function scene_create_623(scene_o_679:Record976=changetype<Record976>(0)):Record2939{scene_C_681=fit(scene_o_679.v_palette,8.0);scene_ink_683=hex(scene_o_679.v_color);scene_R_685=new Rng(scene_o_679.v_seed);scene_n_687=scene_C_681.length;
scene_ps_689=new Particles(scene_R_685,null,scene_o_679.v_sparks,0);scene_lights_691=new Lights();
let scene_th_693:f64=scene_R_685.range(0.42,0.56);scene_ux_695=cos(scene_th_693);scene_uy_697=sin(scene_th_693);scene_nx_699=scene_uy_697;scene_ny_701=-(scene_ux_695);
scene_cx_703=((shared_W_471 / 2.0) + scene_R_685.range(-(24.0),24.0));scene_cy_705=((shared_H_473 / 2.0) + scene_R_685.range(-(10.0),10.0));
scene_area_707=[[-(24.0),-(24.0)],[(shared_W_471 + 24.0),-(24.0)],[(shared_W_471 + 24.0),(shared_H_473 + 24.0)],[-(24.0),(shared_H_473 + 24.0)]];
let scene_ends_709:Array<Array<f64>>=$array4691([-(1.0),1.0],scene_fn713);
const $bind4692:Array<Array<f64>>=scene_ends_709;scene_A_729=$bind4692[0];scene_B_731=$bind4692[1];scene_LC_733=hypot((scene_B_731[i32(0.0)] - scene_A_729[i32(0.0)]),(scene_B_731[i32(1.0)] - scene_A_729[i32(1.0)]));
scene_halves_735=$array4693([1.0,-(1.0)],scene_fn739);
scene_t_753=0.0;scene_acc_755=0.0;scene_entered_757=false;scene_tipped_759=false;scene_split_761=false;
scene_end_763=(scene_D_625 - 0.05);
scene_placeOf_765=scene_fn769;
scene_moved_780=scene_fn786;
return $object4694(scene_fn804,scene_fn862);
return changetype<Record2939>(0);}
function scene_fn713(scene_s_714:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{let scene_lo_716:f64=0.0;let scene_hi_718:f64=400.0;
{let scene_k_720:f64=0.0;for(;(scene_k_720 < f64(30.0));scene_k_720++){let scene_m_722:f64=(((scene_lo_716 + scene_hi_718)) / 2.0);let scene_x_724:f64=(scene_cx_703 + ((scene_s_714 * scene_ux_695) * scene_m_722));let scene_y_726:f64=(scene_cy_705 + ((scene_s_714 * scene_uy_697) * scene_m_722));
if(($logical4697=($logical4696=($logical4695=(scene_x_724 >= f64(0.0)),$logical4695?(scene_x_724 <= f64(shared_W_471)):false),$logical4696?(scene_y_726 >= f64(0.0)):false),$logical4697?(scene_y_726 <= f64(shared_H_473)):false))(scene_lo_716 = scene_m_722);else (scene_hi_718 = scene_m_722);}}
return [(scene_cx_703 + ((scene_s_714 * scene_ux_695) * scene_lo_716)),(scene_cy_705 + ((scene_s_714 * scene_uy_697) * scene_lo_716))];
return changetype<Array<f64>>(0);}
function scene_fn739(scene_s_740:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record781{let scene_pts_742:Array<Array<f64>>=shared_halfPlane_469(scene_area_707,scene_cx_703,scene_cy_705,(scene_s_740 * scene_nx_699),(scene_s_740 * scene_ny_701));
let scene_mx_744:f64=0.0;let scene_my_746:f64=0.0;
{const $items4698=scene_pts_742;for(let $i4699:i32=0;$i4699<$items4698.length;$i4699++){const $bind4700:Array<f64>=$items4698[$i4699];let scene_x_749:f64=$bind4700[0];let scene_y_751:f64=$bind4700[1];(((scene_mx_744 += (scene_x_749 / scene_pts_742.length))) , ((scene_my_746 += (scene_y_751 / scene_pts_742.length))));}}
return $object4701(scene_s_740,scene_pts_742,scene_mx_744,scene_my_746,(scene_s_740 * scene_R_685.range(0.5,0.9)));
return changetype<Record781>(0);}
function scene_fn769(scene_hf_770:Record781=changetype<Record781>(0)):Record782{let scene_slip_772:f64=((5.0 * ease_outCubic(clamp((((scene_t_753 - scene_SLIP_649)) / 0.12)))) * (((scene_hf_770.v_s > f64(0.0))?1.0:-(0.4))));let scene_u_774:f64=Math.max(0.0,(scene_t_753 - scene_SPLIT_651));
let scene_sep_776:f64=((30.0 * scene_u_774) + (((0.5 * 1500.0) * scene_u_774) * scene_u_774));let scene_rot_778:f64=((scene_hf_770.v_spin * scene_u_774) * scene_u_774);
return $object4702(((scene_ux_695 * scene_slip_772) + ((scene_hf_770.v_s * scene_nx_699) * scene_sep_776)),((scene_uy_697 * scene_slip_772) + ((scene_hf_770.v_s * scene_ny_701) * scene_sep_776)),scene_rot_778,scene_sep_776);
return changetype<Record782>(0);}
function scene_fn786(scene_hf_787:Record781=changetype<Record781>(0),scene_pl_788:Record782=changetype<Record782>(0),$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{const $bind4703:Array<f64>=$arg2;let scene_x_790:f64=$bind4703[0];let scene_y_792:f64=$bind4703[1];let scene_c_794:f64=cos(scene_pl_788.v_rot);let scene_s_796:f64=sin(scene_pl_788.v_rot);let scene_lx_798:f64=(scene_x_790 - scene_hf_787.v_mx);let scene_ly_800:f64=(scene_y_792 - scene_hf_787.v_my);
return [(((scene_hf_787.v_mx + (scene_lx_798 * scene_c_794)) - (scene_ly_800 * scene_s_796)) + scene_pl_788.v_dx),(((scene_hf_787.v_my + (scene_lx_798 * scene_s_796)) + (scene_ly_800 * scene_c_794)) + scene_pl_788.v_dy)];
return changetype<Array<f64>>(0);}
function scene_fn804(scene_dt_805:f64=NaN):void{(scene_t_753 += scene_dt_805);
let scene_sp_807:f64=scene_speedAt_660(scene_t_753);let scene_e_809:f64=scene_edgeAt_653(scene_t_753);
if(($logical4704=!(scene_entered_757),$logical4704?(scene_t_753 >= f64(scene_T0_633)):false)){(scene_entered_757 = true);
scene_lights_691.add(4.0,4.0,60.0,scene_C_681[i32(5.0)],0.6,0.25);}
{(scene_acc_755 += ((scene_sp_807 * scene_dt_805) * 0.035))for(;(scene_acc_755 > f64(1.0));scene_acc_755--){let scene_y_811:f64=scene_R_685.range(4.0,(shared_H_473 - 4.0));let scene_x_813:f64=(scene_xAt_667(scene_e_809,scene_y_811) - 1.0);let scene_a0_815:f64=(Math.PI + scene_R_685.range(-(0.1),0.6));let scene_n_817:f64=scene_R_685.int(5.0,10.0);
if(($logical4705=(scene_x_813 < f64(0.0)),$logical4705?true:(scene_x_813 >= f64(shared_W_471))))continue;
{let scene_i_819:f64=0.0;for(;(scene_i_819 < f64(scene_n_817));scene_i_819++){let scene_a_821:f64=(scene_a0_815 + scene_R_685.range(-(0.75),0.75));let scene_v_823:f64=(scene_R_685.range(0.2,1.0) * ((140.0 + (0.22 * scene_sp_807))));
scene_ps_689.spawn(0.0,scene_x_813,(scene_y_811 + scene_R_685.range(-(2.0),2.0)),(cos(scene_a_821) * scene_v_823),(sin(scene_a_821) * scene_v_823),scene_R_685.range(0.15,0.4));
if(scene_R_685.chance(0.4))scene_ps_689.spawn(1.0,scene_x_813,scene_y_811,((cos(scene_a_821) * scene_v_823) * 0.45),(((sin(scene_a_821) * scene_v_823) * 0.45) - 20.0),scene_R_685.range(0.2,0.5),(scene_R_685.chance(0.5)?scene_C_681[i32(6.0)]:scene_C_681[i32(5.0)]),0.7);}}
scene_lights_691.add(scene_x_813,scene_y_811,scene_R_685.range(30.0,46.0),scene_C_681[i32(5.0)],0.35,0.14);}}
if(($logical4706=!(scene_tipped_759),$logical4706?(scene_t_753 >= f64((scene_CUT_641 + scene_CSW_643))):false)){(scene_tipped_759 = true);
{let scene_i_825:f64=0.0;for(;(scene_i_825 < f64(12.0));scene_i_825++){let scene_a_827:f64=(atan2(scene_uy_697,scene_ux_695) + scene_R_685.range(-(0.5),0.5));let scene_v_829:f64=scene_R_685.range(150.0,400.0);
scene_ps_689.spawn(0.0,(scene_B_731[i32(0.0)] - (scene_ux_695 * 2.0)),(scene_B_731[i32(1.0)] - (scene_uy_697 * 2.0)),(cos(scene_a_827) * scene_v_829),(sin(scene_a_827) * scene_v_829),scene_R_685.range(0.12,0.35));}}
{let scene_i_831:f64=0.0;for(;(scene_i_831 < f64(18.0));scene_i_831++){let scene_k_833:f64=scene_R_685.range(0.1,1.0);let scene_x_835:f64=(scene_A_729[i32(0.0)] + (((scene_B_731[i32(0.0)] - scene_A_729[i32(0.0)])) * scene_k_833));let scene_y_837:f64=(scene_A_729[i32(1.0)] + (((scene_B_731[i32(1.0)] - scene_A_729[i32(1.0)])) * scene_k_833));let scene_s_839:f64=scene_R_685.sign();let scene_v_841:f64=scene_R_685.range(30.0,100.0);
scene_ps_689.spawn(1.0,scene_x_835,scene_y_837,(((scene_s_839 * scene_nx_699) * scene_v_841) + (scene_ux_695 * 20.0)),(((scene_s_839 * scene_ny_701) * scene_v_841) - 10.0),scene_R_685.range(0.25,0.55),(scene_R_685.chance(0.5)?scene_C_681[i32(5.0)]:scene_C_681[i32(4.0)]),0.6);}}
{let scene_i_843:f64=0.0;for(;(scene_i_843 < f64(5.0));scene_i_843++)scene_lights_691.add((scene_A_729[i32(0.0)] + ((((scene_B_731[i32(0.0)] - scene_A_729[i32(0.0)])) * ((scene_i_843 + 0.5))) / 5.0)),(scene_A_729[i32(1.0)] + ((((scene_B_731[i32(1.0)] - scene_A_729[i32(1.0)])) * ((scene_i_843 + 0.5))) / 5.0)),46.0,scene_C_681[i32(5.0)],0.45,0.3);}}
if(($logical4707=!(scene_split_761),$logical4707?(scene_t_753 >= f64(scene_SPLIT_651)):false)){(scene_split_761 = true);
{let scene_i_845:f64=0.0;for(;(scene_i_845 < f64(46.0));scene_i_845++){let scene_k_847:f64=scene_R_685.range(0.0,1.0);let scene_x_849:f64=(scene_A_729[i32(0.0)] + (((scene_B_731[i32(0.0)] - scene_A_729[i32(0.0)])) * scene_k_847));let scene_y_851:f64=(scene_A_729[i32(1.0)] + (((scene_B_731[i32(1.0)] - scene_A_729[i32(1.0)])) * scene_k_847));let scene_s_853:f64=scene_R_685.sign();let scene_v_855:f64=scene_R_685.range(80.0,320.0);
let scene_a_857:f64=(atan2((scene_s_853 * scene_ny_701),(scene_s_853 * scene_nx_699)) + scene_R_685.range(-(0.7),0.7));
scene_ps_689.spawn(0.0,scene_x_849,scene_y_851,(cos(scene_a_857) * scene_v_855),(sin(scene_a_857) * scene_v_855),Math.min(scene_R_685.range(0.15,0.45),(scene_end_763 - scene_t_753)));}}
{let scene_i_859:f64=0.0;for(;(scene_i_859 < f64(6.0));scene_i_859++)scene_lights_691.add((scene_A_729[i32(0.0)] + ((((scene_B_731[i32(0.0)] - scene_A_729[i32(0.0)])) * ((scene_i_859 + 0.5))) / 6.0)),(scene_A_729[i32(1.0)] + ((((scene_B_731[i32(1.0)] - scene_A_729[i32(1.0)])) * ((scene_i_859 + 0.5))) / 6.0)),56.0,scene_C_681[i32(5.0)],0.5,0.35);}}
scene_ps_689.update(scene_dt_805);
scene_lights_691.update(scene_dt_805);}
function scene_fn862($arg0:Writer=changetype<Writer>(0)):void{scene_p0_863=$arg0;let scene_p_865:Writer=clipTo(scene_p0_863);
if(($logical4708=(scene_t_753 < f64((((scene_CUT_641 + scene_CSW_643) + scene_CHOLD_645) + 0.02))),$logical4708?true:(scene_t_753 < f64(scene_SLIP_649)))){let scene_e_867:f64=scene_edgeAt_653(scene_t_753);let scene_sp_869:f64=scene_speedAt_660(scene_t_753);let scene_Ls_871:f64=clamp((scene_sp_869 * 0.0065),1.5,8.0);let scene_echo_873:f64=(clamp((scene_sp_869 / 900.0)) * 0.6);
{let scene_y_875:f64=0.0;for(;(scene_y_875 < f64(shared_H_473));scene_y_875++){let scene_xe_877:f64=scene_xAt_667(scene_e_867,(scene_y_875 + 0.5));let scene_ia_879:f64=clamp(Math.floor((scene_xe_877 - (((scene_Ls_871 + 10.0)) / scene_CS_629))),0.0,shared_W_471);let scene_ib_881:f64=clamp(Math.ceil((scene_xe_877 + (scene_HALO_631 / scene_CS_629))),0.0,shared_W_471);
if((scene_ia_879 > f64(0.0)))shared_rect_465(scene_p0_863,0.0,scene_y_875,scene_ia_879,1.0,scene_ink_683);
{let scene_x_883:f64=scene_ia_879;for(;(scene_x_883 < f64(scene_ib_881));scene_x_883++){let scene_d_885:f64=(((scene_xe_877 - ((scene_x_883 + 0.5)))) * scene_CS_629);
if((scene_d_885 < f64(0.0))){let scene_u_887:f64=(1.0 + (scene_d_885 / scene_HALO_631));
scene_p0_863.light(scene_x_883,scene_y_875,scene_C_681[i32(5.0)],((0.32 * scene_u_887) * scene_u_887));
if((scene_d_885 > f64(-(4.0))))scene_p0_863.light(scene_x_883,scene_y_875,WHITE,(0.3 * pow(((1.0 + (scene_d_885 / 4.0))),2.0)));
continue;}
if((scene_d_885 < f64(1.0)))scene_p0_863.px(scene_x_883,scene_y_875,WHITE);else if((scene_d_885 < f64(2.0)))scene_p0_863.px(scene_x_883,scene_y_875,scene_C_681[i32(6.0)]);else {let scene_q_889:f64=(((scene_d_885 - 2.0)) / scene_Ls_871);
scene_p0_863.px(scene_x_883,scene_y_875,((scene_q_889 < f64(0.3))?scene_C_681[i32(5.0)]:((scene_q_889 < f64(0.55))?scene_C_681[i32(4.0)]:((scene_q_889 < f64(0.8))?scene_C_681[i32(3.0)]:((scene_q_889 < f64(1.0))?scene_C_681[i32(2.0)]:scene_ink_683)))));
if(($logical4710=($logical4709=(scene_echo_873 > f64(0.0)),$logical4709?(Math.abs(((scene_d_885 - scene_Ls_871) - 7.0)) < f64(0.5)):false),$logical4710?((((scene_x_883 + scene_y_875)) % 3.0) == 0.0):false))scene_p0_863.dot(scene_x_883,scene_y_875,scene_C_681[i32(4.0)],scene_echo_873);}
if((scene_d_885 < f64((scene_Ls_871 + 2.0))))scene_p0_863.light(scene_x_883,scene_y_875,scene_C_681[i32(5.0)],(0.3 * ((1.0 - (scene_d_885 / ((scene_Ls_871 + 2.0)))))));}}}}}
if((scene_t_753 >= f64(scene_SLIP_649))){scene_heat_891=(1.0 - clamp(((((scene_t_753 - scene_CUT_641) - 0.05)) / 0.5)));
{const $items4711=scene_halves_735;for(let $i4712:i32=0;$i4712<$items4711.length;$i4712++){scene_hf_893=$items4711[$i4712];{scene_pl_895=scene_placeOf_765(scene_hf_893);let scene_pts_897:Array<Array<f64>>=$array4713(scene_hf_893.v_pts,scene_fn901);scene_a_904=scene_moved_780(scene_hf_893,scene_pl_895,scene_A_729);let scene_b_906:Array<f64>=scene_moved_780(scene_hf_893,scene_pl_895,scene_B_731);
let scene_c_908:f64=cos(scene_pl_895.v_rot);let scene_sn_910:f64=sin(scene_pl_895.v_rot);scene_mx_912=(scene_hf_893.v_s * (((scene_nx_699 * scene_c_908) - (scene_ny_701 * scene_sn_910))));scene_my_914=(scene_hf_893.v_s * (((scene_nx_699 * scene_sn_910) + (scene_ny_701 * scene_c_908))));
scene_rim_916=[((scene_heat_891 > f64(0.55))?WHITE:((scene_heat_891 > f64(0.25))?scene_C_681[i32(6.0)]:scene_C_681[i32(5.0)])),((scene_heat_891 > f64(0.4))?scene_C_681[i32(6.0)]:scene_C_681[i32(4.0)]),((scene_heat_891 > f64(0.3))?scene_C_681[i32(5.0)]:scene_C_681[i32(3.0)]),((scene_heat_891 > f64(0.3))?scene_C_681[i32(4.0)]:scene_ink_683)];
scene_deep_918=clamp((1.0 + (scene_pl_895.v_sep * 0.5)),1.0,4.0);
shared_fillConvexF_467(scene_p0_863,scene_pts_897,scene_fn923,1.0);
if((scene_heat_891 > f64(0.0))){let scene_i_929:f64=0.0;for(;(scene_i_929 < f64(8.0));scene_i_929++){let scene_k_931:f64=(((scene_i_929 + 0.5)) / 8.0);
scene_p_865.glow((scene_a_904[i32(0.0)] + (((scene_b_906[i32(0.0)] - scene_a_904[i32(0.0)])) * scene_k_931)),(scene_a_904[i32(1.0)] + (((scene_b_906[i32(1.0)] - scene_a_904[i32(1.0)])) * scene_k_931)),(12.0 + (scene_pl_895.v_sep * 0.15)),scene_C_681[i32(5.0)],(0.3 * scene_heat_891));}}}}}}
let scene_u_933:f64=(scene_t_753 - scene_CUT_641);
if(($logical4714=(scene_u_933 >= f64(0.0)),$logical4714?(scene_u_933 < f64((((scene_CSW_643 + scene_CHOLD_645) + scene_CTRAIL_647) + 0.25))):false)){let scene_head_935:f64=(scene_LC_733 * ease_outExpo(clamp((scene_u_933 / scene_CSW_643))));let scene_tail_937:f64=(scene_LC_733 * smooth((scene_CSW_643 + scene_CHOLD_645),((scene_CSW_643 + scene_CHOLD_645) + scene_CTRAIL_647),scene_u_933));let scene_age_939:f64=clamp((scene_u_933 / (((scene_CSW_643 + scene_CHOLD_645) + scene_CTRAIL_647))));
let scene_Wc_941:f64=(3.6 * ((1.0 - (((scene_tail_937 / scene_LC_733)) * 0.55))));let scene_span_943:f64=(scene_head_935 - scene_tail_937);let scene_sn_945:f64=Math.abs(scene_nx_699);
if(($logical4716=($logical4715=(scene_span_943 > f64(1.0)),$logical4715?(scene_tail_937 < f64((scene_LC_733 - 1.0))):false),$logical4716?(scene_t_753 < f64(scene_SPLIT_651)):false)){let scene_y_947:f64=0.0;for(;(scene_y_947 < f64(shared_H_473));scene_y_947++){let scene_x0_949:f64=(scene_A_729[i32(0.0)] + ((((((scene_y_947 + 0.5) - scene_A_729[i32(1.0)])) * scene_ux_695)) / scene_uy_697));let scene_hw_951:f64=(((scene_Wc_941 + 1.0)) / scene_sn_945);
{let scene_x_953:f64=Math.max(0.0,Math.floor((scene_x0_949 - scene_hw_951)));for(;(scene_x_953 < f64(Math.min(shared_W_471,Math.ceil((scene_x0_949 + scene_hw_951)))));scene_x_953++){let scene_px_955:f64=((scene_x_953 + 0.5) - scene_A_729[i32(0.0)]);let scene_py_957:f64=((scene_y_947 + 0.5) - scene_A_729[i32(1.0)]);let scene_s_959:f64=((scene_px_955 * scene_ux_695) + (scene_py_957 * scene_uy_697));let scene_v_961:f64=(((scene_s_959 - scene_tail_937)) / scene_span_943);
if(($logical4717=(scene_v_961 < f64(0.0)),$logical4717?true:(scene_v_961 > f64(1.0))))continue;
let scene_w_963:f64=(scene_Wc_941 * pow(sin((Math.PI * pow(scene_v_961,2.2))),0.6));
if((scene_w_963 < f64(0.35)))continue;
let scene_q_965:f64=(Math.abs(((scene_px_955 * scene_nx_699) + (scene_py_957 * scene_ny_701))) / scene_w_963);
if((scene_q_965 > f64(1.0)))continue;
let scene_ci_967:f64=(($logical4718=(scene_q_965 < f64(0.34)),$logical4718?(scene_age_939 < f64(0.5)):false)?0.0:round((((((scene_q_965 * ((scene_n_687 - 1.0))) * 0.75) + (scene_age_939 * 2.4)) - (scene_v_961 * 0.8)) + 0.4)));
scene_p0_863.dot(scene_x_953,scene_y_947,scene_C_681[i32(((scene_n_687 - 1.0) - clamp(scene_ci_967,0.0,(scene_n_687 - 1.0))))],Math.min(1.0,(scene_v_961 / 0.4)));
if((scene_q_965 < f64(0.5)))scene_p0_863.light(scene_x_953,scene_y_947,scene_C_681[i32(5.0)],(0.4 * ((1.0 - scene_age_939))));}}}}
if(($logical4719=(scene_tail_937 > f64(2.0)),$logical4719?(scene_t_753 < f64(scene_SPLIT_651)):false)){let scene_s_969:f64=0.0;for(;(scene_s_969 < f64(scene_tail_937));(scene_s_969 += 1.6))scene_p_865.dot((scene_A_729[i32(0.0)] + (scene_ux_695 * scene_s_969)),(scene_A_729[i32(1.0)] + (scene_uy_697 * scene_s_969)),scene_C_681[i32(5.0)],(0.7 * ((0.4 + (((0.6 * scene_s_969)) / scene_LC_733)))));}
if((scene_u_933 < f64(0.3))){let scene_hx_971:f64=(scene_A_729[i32(0.0)] + (scene_ux_695 * scene_head_935));let scene_hy_973:f64=(scene_A_729[i32(1.0)] + (scene_uy_697 * scene_head_935));
scene_p_865.glow(scene_hx_971,scene_hy_973,46.0,scene_C_681[i32(4.0)],(0.55 * ((1.0 - (scene_u_933 / 0.3)))));}
let scene_g_975:f64=(scene_u_933 - (scene_CSW_643 * 0.6));
if(($logical4720=(scene_g_975 > f64(0.0)),$logical4720?(scene_g_975 < f64(0.24)):false))sparkle(scene_p_865,(scene_B_731[i32(0.0)] - (scene_ux_695 * 3.0)),(scene_B_731[i32(1.0)] - (scene_uy_697 * 3.0)),((11.0 * ease_outBack(Math.min(1.0,(scene_g_975 / 0.05)))) * ((1.0 - (scene_g_975 / 0.24)))),scene_C_681[i32(6.0)],scene_C_681[i32(4.0)],0.7);}
scene_ps_689.draw();
scene_lights_691.draw();}
function scene_fn901(scene_q_902:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>{return scene_moved_780(scene_hf_893,scene_pl_895,scene_q_902);
return changetype<Array<f64>>(0);}
function scene_fn923(scene_x_924:f64=NaN,scene_y_925:f64=NaN):f64{let scene_d_927:f64=((((scene_x_924 - scene_a_904[i32(0.0)])) * scene_mx_912) + (((scene_y_925 - scene_a_904[i32(1.0)])) * scene_my_914));
if((scene_d_927 < f64(scene_deep_918))){if((scene_d_927 < f64(2.0)))scene_p0_863.light(scene_x_924,scene_y_925,scene_C_681[i32(5.0)],((0.4 * scene_heat_891) * ((1.0 - (scene_d_927 / 2.0)))));
return scene_rim_916[i32(Math.max(0.0,Math.floor(scene_d_927)))];}
return scene_ink_683;
return NaN;}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record997=$object4721(1.0,2.0,4.0);
let support_B_312:Record1009=$object4722(0.0,1.0,2.0);
let shared_W_471:f64=320.0;let shared_H_473:f64=180.0;
let shared_unrotated_475:((a0:Writer)=>bool)=shared_fn478;
let shared_col0_481:((a0:Writer)=>f64)=shared_fn484;
let scene_D_625:f64=1.7;let scene_SL_627:f64=0.55;let scene_CS_629:f64=(1.0 / hypot(1.0,scene_SL_627));let scene_HALO_631:f64=18.0;
let scene_T0_633:f64=0.06;let scene_SWEEP_635:f64=0.62;let scene_E0_637:f64=((-(((shared_H_473 / 2.0))) * scene_SL_627) - 4.0);let scene_E1_639:f64=((shared_W_471 + (((shared_H_473 / 2.0)) * scene_SL_627)) + 24.0);
let scene_CUT_641:f64=0.84;let scene_CSW_643:f64=0.07;let scene_CHOLD_645:f64=0.05;let scene_CTRAIL_647:f64=0.12;let scene_SLIP_649:f64=(scene_CUT_641 + 0.12);let scene_SPLIT_651:f64=(((scene_CUT_641 + scene_CSW_643) + scene_CHOLD_645) + scene_CTRAIL_647);
let scene_edgeAt_653:((a0:f64)=>f64)=scene_fn657;
let scene_speedAt_660:((a0:f64)=>f64)=scene_fn664;
let scene_xAt_667:((a0:f64,a1:f64)=>f64)=scene_fn672;
function $array4677(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array4679(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4690(a0:Rng,a1:Array<f64>):Record2489{const r=new Record2489();r.v_rng=a0;r.v_sparks=a1;return r;}
function $array4691(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array4693(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record781)):Array<Record781>{const out=new Array<Record781>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4694(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2939{const r=new Record2939();r.v_update=a0;r.v_draw=a1;return r;}
function $object4701(a0:f64,a1:Array<Array<f64>>,a2:f64,a3:f64,a4:f64):Record781{const r=new Record781();r.v_s=a0;r.v_pts=a1;r.v_mx=a2;r.v_my=a3;r.v_spin=a4;return r;}
function $object4702(a0:f64,a1:f64,a2:f64,a3:f64):Record782{const r=new Record782();r.v_dx=a0;r.v_dy=a1;r.v_rot=a2;r.v_sep=a3;return r;}
function $array4713(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4721(a0:f64,a1:f64,a2:f64):Record997{const r=new Record997();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4722(a0:f64,a1:f64,a2:f64):Record1009{const r=new Record1009();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4724(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1054,a12:f64,a13:f64):Record1054{const r=new Record1054();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array4732(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4734():Record1019{const r=new Record1019();return r;}
let savedFx:Record2939=changetype<Record2939>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record976();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];o.v_sparks=[PARAM[25],PARAM[26],PARAM[27],PARAM[28]];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_623(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
