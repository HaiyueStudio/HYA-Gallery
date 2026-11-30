// Native port of water/waterfall; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record352{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record2507{v_id:Int8Array=changetype<Int8Array>(0);v_lit:Float32Array=changetype<Float32Array>(0);}
class Record1115{v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_width:f64=NaN;v_ledge:bool=false;v_seed:f64=NaN;}
let $logical5348:f64=NaN;
let $logical5351:bool=false;
let $logical5352:bool=false;
let $logical5353:bool=false;
let $logical5354:bool=false;
let $logical5355:bool=false;
let $logical5356:bool=false;
let $logical5357:bool=false;
let $logical5359:bool=false;
let $logical5360:bool=false;
let $logical5367:bool=false;
let $logical5368:bool=false;
let $logical5369:bool=false;
let $logical5370:bool=false;
let $logical5371:bool=false;
let $logical5372:bool=false;
let $logical5373:bool=false;
let $logical5374:bool=false;
let $logical5375:bool=false;
let $logical5376:bool=false;
let $logical5377:bool=false;
let $logical5378:bool=false;
let $logical5379:bool=false;
let $logical5380:bool=false;
let $logical5381:bool=false;
let $logical5382:bool=false;
let $logical5383:bool=false;
let $logical5386:bool=false;
let $logical5387:bool=false;
let $logical5388:bool=false;
let $logical5389:bool=false;
let $logical5397:bool=false;
let $logical5398:bool=false;
let $logical5401:bool=false;
let $logical5411:bool=false;
let $logical5415:bool=false;
let $logical5416:bool=false;
let scene_W_1050:f64=NaN;
let scene_H_1048:f64=NaN;
let scene_C_1044:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1040:Writer=changetype<Writer>(0);
let scene_a_1011:f64=NaN;
let scene_C_979:Array<f64>=changetype<Array<f64>>(0);
let scene_p_978:Writer=changetype<Writer>(0);
let scene_R_898:f64=NaN;
let scene_S_896:f64=NaN;
let scene_W_895:f64=NaN;
let scene_ph_894:f64=NaN;
let scene_C_892:Array<f64>=changetype<Array<f64>>(0);
let scene_p_891:Writer=changetype<Writer>(0);
let scene_S_817:f64=NaN;
let scene_W_816:f64=NaN;
let scene_ph_815:f64=NaN;
let scene_C_814:Array<f64>=changetype<Array<f64>>(0);
let scene_W_782:f64=NaN;
let scene_H_781:f64=NaN;
let scene_C_779:Array<f64>=changetype<Array<f64>>(0);
let scene_p_778:Writer=changetype<Writer>(0);
let scene_top_752:f64=NaN;
let scene_S_750:f64=NaN;
let scene_W_749:f64=NaN;
let scene_H_748:f64=NaN;
let scene_ph_747:f64=NaN;
let scene_C_746:Array<f64>=changetype<Array<f64>>(0);
let scene_id_660:Int8Array=changetype<Int8Array>(0);
let scene_hgt_653:f64=NaN;
let scene_w_651:f64=NaN;
let scene_ST_633:Array<f64>=changetype<Array<f64>>(0);
let scene_W_630:f64=NaN;
let scene_H_629:f64=NaN;
let scene_p_626:Writer=changetype<Writer>(0);
let scene_l_593:f64=NaN;
let scene_z_591:f64=NaN;
let scene_best_589:f64=NaN;
let scene_y_587:f64=NaN;
let scene_x_585:f64=NaN;
let scene_Lz_574:f64=NaN;
let scene_Ly_573:f64=NaN;
let scene_Lx_572:f64=NaN;
let scene_W_479:f64=NaN;
let scene_H_478:f64=NaN;
let scene_C_476:Array<f64>=changetype<Array<f64>>(0);
let scene_p_475:Writer=changetype<Writer>(0);
let shared_C_327:Array<f64>=changetype<Array<f64>>(0);
let shared_s_326:f64=NaN;
function shared_bead_304(shared_p_321:Writer=changetype<Writer>(0),shared_x_322:f64=NaN,shared_y_323:f64=NaN,shared_vx_324:f64=NaN,shared_vy_325:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_328:f64=1.0):void{shared_s_326=$arg5;shared_C_327=$arg6;let shared_sp_330:f64=($logical5348=hypot(shared_vx_324,shared_vy_325),truth($logical5348)?$logical5348:1.0);let shared_ux_332:f64=(shared_vx_324 / shared_sp_330);let shared_uy_334:f64=(shared_vy_325 / shared_sp_330);let shared_tail_336:f64=Math.min(5.0,(shared_sp_330 * 0.011));
if((shared_tail_336 >= f64(1.0)))shared_p_321.lineFn((shared_x_322 - (shared_ux_332 * ((shared_tail_336 + 1.0)))),(shared_y_323 - (shared_uy_334 * ((shared_tail_336 + 1.0)))),(shared_x_322 - (shared_ux_332 * 1.2)),(shared_y_323 - (shared_uy_334 * 1.2)),shared_fn340,shared_a_328);
if((shared_s_326 >= f64(3.0))){shared_p_321.circle(shared_x_322,shared_y_323,1.75,shared_C_327[i32(4.0)],shared_a_328);
shared_p_321.circle((shared_x_322 - 0.25),(shared_y_323 - 0.25),1.15,shared_C_327[i32(6.0)],shared_a_328);
shared_p_321.dot((shared_x_322 - 0.7),(shared_y_323 - 0.7),WHITE,shared_a_328);}else if((shared_s_326 >= f64(2.0))){let shared_X_343:f64=Math.floor(shared_x_322);let shared_Y_345:f64=Math.floor(shared_y_323);
shared_p_321.dot(shared_X_343,shared_Y_345,WHITE,shared_a_328);
shared_p_321.dot((shared_X_343 + 1.0),shared_Y_345,shared_C_327[i32(6.0)],shared_a_328);
shared_p_321.dot(shared_X_343,(shared_Y_345 + 1.0),shared_C_327[i32(5.0)],shared_a_328);
shared_p_321.dot((shared_X_343 + 1.0),(shared_Y_345 + 1.0),shared_C_327[i32(4.0)],shared_a_328);}else shared_p_321.dot(shared_x_322,shared_y_323,((shared_sp_330 > f64(160.0))?shared_C_327[i32(6.0)]:shared_C_327[i32(5.0)]),shared_a_328);}
function shared_fn340(shared_u_341:f64=NaN):f64{return (((shared_u_341 < f64(0.45))?shared_C_327[i32(3.0)]:((shared_s_326 > f64(1.0))?shared_C_327[i32(5.0)]:shared_C_327[i32(4.0)])));
return NaN;}
function shared_ring_306(shared_p_356:Writer=changetype<Writer>(0),shared_cx_357:f64=NaN,shared_cy_358:f64=NaN,shared_r_359:f64=NaN,shared_sy_360:f64=NaN,shared_k_361:f64=NaN,shared_C_362:Array<f64>=changetype<Array<f64>>(0),$arg7:Record352=$object5349()):void{const $bind5350:Record352=$arg7;let shared_n_364:f64=(isNaN($bind5350.v_n)?2.0:$bind5350.v_n);let shared_gap_366:f64=(isNaN($bind5350.v_gap)?3.0:$bind5350.v_gap);let shared_half_368:f64=(isNaN($bind5350.v_half)?0.0:$bind5350.v_half);let shared_hot_370:bool=$bind5350.v_hot;let shared_glint_372:f64=(isNaN($bind5350.v_glint)?0.0:$bind5350.v_glint);let shared_seed_374:f64=(isNaN($bind5350.v_seed)?0.0:$bind5350.v_seed);let shared_wob_376:f64=(isNaN($bind5350.v_wob)?0.0:$bind5350.v_wob);if(($logical5351=(shared_k_361 <= f64(0.02)),$logical5351?true:(shared_r_359 < f64(0.5))))return;
{let shared_j_378:f64=0.0;for(;(shared_j_378 < f64(shared_n_364));shared_j_378++){let shared_rr_380:f64=(shared_r_359 - (shared_j_378 * shared_gap_366));
if((shared_rr_380 < f64(0.6)))break;
let shared_kj_382:f64=(shared_k_361 * ((1.0 - (shared_j_378 * 0.42))));let shared_m_384:f64=Math.max(6.0,Math.ceil(((shared_rr_380 * TAU) * 1.3)));let shared_need_386:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_382 * 1.25))));
{let shared_i_388:f64=0.0;for(;(shared_i_388 < f64(shared_m_384));shared_i_388++){let shared_a_390:f64=(((shared_i_388 / shared_m_384)) * TAU);let shared_s_392:f64=sin(shared_a_390);let shared_near_394:bool=(shared_s_392 > f64(0.0));
if(($logical5354=(($logical5352=(shared_half_368 > f64(0.0)),$logical5352?!(shared_near_394):false)),$logical5354?true:(($logical5353=(shared_half_368 < f64(0.0)),$logical5353?shared_near_394:false))))continue;
if((((noise((((shared_a_390 * 4.7) + (shared_seed_374 * 13.1)) + (shared_j_378 * 5.3)),shared_seed_374) * 0.65) + (noise(((shared_a_390 * 11.3) + (shared_seed_374 * 7.7)),(shared_seed_374 + 3.0)) * 0.35)) < f64(shared_need_386)))continue;
let shared_lit_396:f64=((shared_kj_382 * ((shared_near_394?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_390)))));
let shared_c_398:f64=(($logical5356=($logical5355=shared_hot_370,$logical5355?shared_near_394:false),$logical5356?(shared_j_378 == 0.0):false)?WHITE:shared_C_362[i32(((shared_lit_396 > f64(0.7))?6.0:((shared_lit_396 > f64(0.38))?5.0:4.0)))]);let shared_ra_400:f64=(truth(shared_wob_376)?(shared_rr_380 + (shared_wob_376 * noise((((shared_a_390 * 2.6) + (shared_seed_374 * 1.9)) + shared_j_378),(shared_seed_374 + 11.0)))):shared_rr_380);
let shared_x_402:f64=(shared_cx_357 + (cos(shared_a_390) * shared_ra_400));let shared_y_404:f64=(shared_cy_358 + ((shared_s_392 * shared_ra_400) * shared_sy_360));
shared_p_356.dot(shared_x_402,shared_y_404,shared_c_398);
if((shared_j_378 == 0.0))shared_p_356.light(shared_x_402,shared_y_404,shared_C_362[i32(4.0)],(0.3 * shared_lit_396));}}}}
if(($logical5357=(shared_glint_372 > f64(0.0)),$logical5357?(shared_half_368 >= f64(0.0)):false)){let shared_x_406:f64=(shared_cx_357 + (cos(2.05) * shared_r_359));let shared_y_408:f64=(shared_cy_358 + ((sin(2.05) * shared_r_359) * shared_sy_360));
shared_p_356.px(shared_x_406,shared_y_408,WHITE);
shared_p_356.glow(shared_x_406,shared_y_408,(3.0 + (shared_glint_372 * 2.0)),shared_C_362[i32(5.0)],(0.35 * shared_glint_372));}}
function shared_billow_308(shared_p_417:Writer=changetype<Writer>(0),shared_x_418:f64=NaN,shared_y_419:f64=NaN,shared_r_420:f64=NaN,shared_C_421:Array<f64>=changetype<Array<f64>>(0),shared_a_422:f64=1.0):void{if((shared_r_420 < f64(0.9)))return shared_p_417.dot(shared_x_418,shared_y_419,shared_C_421[i32(6.0)],shared_a_422);
shared_p_417.circle((shared_x_418 + (shared_r_420 * 0.12)),(shared_y_419 + (shared_r_420 * 0.2)),shared_r_420,shared_C_421[i32(4.0)],shared_a_422);
shared_p_417.circle(shared_x_418,shared_y_419,(shared_r_420 * 0.84),shared_C_421[i32(6.0)],shared_a_422);
if((shared_r_420 > f64(1.6)))shared_p_417.circle((shared_x_418 - (shared_r_420 * 0.3)),(shared_y_419 - (shared_r_420 * 0.32)),(shared_r_420 * 0.46),WHITE,shared_a_422);}
function shared_fn427():Array<f64>{return $array5358(shared_ROCK_310,hex);
return changetype<Array<f64>>(0);}
function scene_fn463(scene_W_464:f64=NaN,scene_d_465:f64=NaN,scene_H_466:f64=NaN):f64{return (scene_W_464 + (3.2 * pow(clamp((scene_d_465 / scene_H_466)),1.6)));
return NaN;}
function scene_sheet_429($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_ph_477:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,scene_S_480:f64=NaN):void{scene_p_475=$arg0;scene_C_476=$arg1;scene_H_478=$arg3;scene_W_479=$arg4;{let scene_y_482:f64=(-(scene_H_478) + 2.0);for(;(scene_y_482 <= f64(-(1.0)));scene_y_482++){let scene_d_484:f64=((scene_y_482 + 0.5) + scene_H_478);let scene_v_486:f64=(scene_d_484 / scene_H_478);let scene_s_488:f64=Math.sqrt((scene_d_484 + 3.0));let scene_hw0_490:f64=scene_halfW_457(scene_W_479,scene_d_484,scene_H_478);let scene_split_492:f64=smooth(0.56,0.95,scene_v_486);let scene_glass_494:f64=(1.0 - smooth(4.0,24.0,scene_d_484));
let scene_wl_496:f64=(tileNoise(2.0,((scene_s_488 * 1.4) - (scene_ph_477 * 12.0)),0.0,12.0,(scene_S_480 + 2.0)) * ((0.4 + (1.8 * scene_v_486))));let scene_wr_498:f64=(tileNoise(11.0,((scene_s_488 * 1.4) - (scene_ph_477 * 12.0)),0.0,12.0,(scene_S_480 + 2.0)) * ((0.4 + (1.8 * scene_v_486))));
let scene_fan_500:f64=((scene_split_492 > f64(0.0))?(tileNoise(3.0,((scene_s_488 * 0.8) - (scene_ph_477 * 4.0)),0.0,4.0,(scene_S_480 + 61.0)) * 1.6):0.0);let scene_sd_502:f64=((scene_s_488 * 1.5) - (scene_ph_477 * 20.0));let scene_sb_504:f64=((scene_s_488 * 0.45) - (scene_ph_477 * 6.0));
{let scene_X_506:f64=(-(scene_W_479) - 8.0);for(;(scene_X_506 <= f64((scene_W_479 + 8.0)));scene_X_506++){let scene_x_508:f64=(scene_X_506 + 0.5);let scene_hw_510:f64=(scene_hw0_490 + (((scene_x_508 < f64(0.0))?scene_wl_496:scene_wr_498)));let scene_ax_512:f64=Math.abs(scene_x_508);
if((scene_ax_512 > f64(scene_hw_510)))continue;
let scene_e_514:f64=(scene_ax_512 / scene_hw_510);
let scene_edge_516:bool=false;
if((scene_split_492 > f64(0.0))){let scene_f_518:f64=(((((((((((scene_x_508 / ((1.0 + (0.22 * scene_split_492)))) + scene_fan_500) + 64.0)) / 5.4)) % 1.0)) + 1.0)) % 1.0);
if((scene_f_518 > f64((1.0 - (0.46 * scene_split_492)))))continue;
(scene_edge_516 = (scene_f_518 < f64(0.2)));}
let scene_dash_520:f64=tileNoise(((scene_X_506 * 1.618) + 0.31),scene_sd_502,0.0,20.0,scene_S_480);
if(($logical5360=($logical5359=(rand(scene_X_506,(scene_S_480 + 60.0)) < f64(0.48)),$logical5359?(scene_e_514 < f64(0.86)):false),$logical5360?!(scene_edge_516):false)){scene_p_475.blend(scene_x_508,(scene_y_482 + 0.5),((scene_dash_520 > f64(0.45))?scene_C_476[i32(4.0)]:((scene_glass_494 > f64(0.5))?scene_C_476[i32(3.0)]:scene_C_476[i32(2.0)])),((scene_dash_520 > f64(0.45))?0.7:(0.42 + (0.15 * scene_v_486))));
continue;}
let scene_broad_522:f64=tileNoise((Math.floor((((scene_x_508 + 40.0)) / 3.0)) * 2.7),scene_sb_504,0.0,6.0,(scene_S_480 + 1.0));
let scene_b_524:f64=((((((-(0.34) + (0.46 * scene_v_486)) + (0.3 * scene_broad_522)) - (scene_glass_494 * 0.5)) + ((0.35 * smooth(0.7,1.0,scene_e_514)) * (((scene_x_508 < f64(0.0))?1.0:0.3)))) - (((scene_x_508 > f64(0.0))?(0.12 * scene_e_514):0.0))) + ((scene_edge_516?0.3:0.0)));
if((scene_dash_520 > f64((0.2 - (0.22 * scene_v_486)))))(scene_b_524 += (0.36 + (0.7 * ((scene_dash_520 - 0.2)))));
if((scene_b_524 > f64(-(0.2))))scene_p_475.px(scene_X_506,scene_y_482,((scene_b_524 > f64(0.62))?WHITE:((scene_b_524 > f64(0.34))?scene_C_476[i32(6.0)]:((scene_b_524 > f64(0.08))?scene_C_476[i32(5.0)]:scene_C_476[i32(4.0)]))));else scene_p_475.blend(scene_x_508,(scene_y_482 + 0.5),scene_C_476[i32(3.0)],0.8);}}}}
$cycle5361((scene_ph_477 * scene_D_449),scene_D_449,16.0,(scene_S_480 + 30.0),0.4,scene_fn530);}
function scene_fn530(scene_age_531:f64=NaN,scene_life_532:f64=NaN,scene_r_533:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_side_535:f64=scene_r_533.sign();let scene_d0_537:f64=scene_r_533.range(14.0,(scene_H_478 * 0.7));let scene_d_539:f64=((scene_d0_537 + (50.0 * scene_age_531)) + ((260.0 * scene_age_531) * scene_age_531));let scene_k_541:f64=(scene_age_531 / scene_life_532);
if((scene_d_539 > f64((scene_H_478 - 6.0))))return;
let scene_x_543:f64=(scene_side_535 * (((scene_halfW_457(scene_W_479,scene_d_539,scene_H_478) + 1.5) + (scene_age_531 * scene_r_533.range(6.0,16.0)))));let scene_y_545:f64=(-(scene_H_478) + scene_d_539);let scene_len_547:f64=(2.0 + (6.0 * scene_k_541));
scene_p_475.lineFn(scene_x_543,(scene_y_545 - scene_len_547),scene_x_543,scene_y_545,scene_fn551,(1.0 - (scene_k_541 * 0.5)));}
function scene_fn551(scene_u_552:f64=NaN):f64{return (((scene_u_552 > f64(0.7))?scene_C_476[i32(6.0)]:scene_C_476[i32(4.0)]));
return NaN;}
function scene_rockMap_431(scene_lumps_567:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),scene_x0_568:f64=NaN,scene_y0_569:f64=NaN,scene_w_570:f64=NaN,scene_hgt_571:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN,$arg7:f64=NaN,scene_S_575:f64=NaN):Record2507|null{scene_Lx_572=$arg5;scene_Ly_573=$arg6;scene_Lz_574=$arg7;let scene_id_577:Int8Array=new Int8Array(i32((scene_w_570 * scene_hgt_571))).fill(i8(-(1.0)));let scene_lit_579:Float32Array=new Float32Array(i32((scene_w_570 * scene_hgt_571)));
{let scene_j_581:f64=0.0;for(;(scene_j_581 < f64(scene_hgt_571));scene_j_581++){let scene_i_583:f64=0.0;for(;(scene_i_583 < f64(scene_w_570));scene_i_583++){scene_x_585=((scene_x0_568 + scene_i_583) + 0.5);scene_y_587=((scene_y0_569 + scene_j_581) + 0.5);
scene_best_589=-(1.0);scene_z_591=-(1000000000.0);scene_l_593=0.0;
$array5362(scene_lumps_567,scene_fn598);
scene_id_577[i32(((scene_j_581 * scene_w_570) + scene_i_583))]=i8(scene_best_589);
scene_lit_579[i32(((scene_j_581 * scene_w_570) + scene_i_583))]=f32((scene_l_593 + (0.2 * tileNoise((scene_x_585 * 0.32),(scene_y_587 * 0.32),0.0,0.0,(scene_S_575 + 70.0)))));}}}
return $object5363(scene_id_577,scene_lit_579);
return null;}
function scene_fn598($arg0:Array<f64>=changetype<Array<f64>>(0),scene_k_607:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind5364:Array<f64>=$arg0;let scene_cx_600:f64=$bind5364[0];let scene_cy_602:f64=$bind5364[1];let scene_rx_604:f64=$bind5364[2];let scene_ry_606:f64=$bind5364[3];let scene_nx_609:f64=(((scene_x_585 - scene_cx_600)) / scene_rx_604);let scene_ny_611:f64=(((scene_y_587 - scene_cy_602)) / scene_ry_606);let scene_r2_613:f64=((scene_nx_609 * scene_nx_609) + (scene_ny_611 * scene_ny_611));
if((scene_r2_613 >= f64(1.0)))return;
let scene_nz_615:f64=Math.sqrt((1.0 - scene_r2_613));let scene_depth_617:f64=((scene_nz_615 * scene_ry_606) + (((scene_k_607 == 5.0)?-(6.0):((scene_k_607 == 2.0)?-(3.0):((scene_k_607 > f64(2.0))?-(1.0):0.0)))));
if((scene_depth_617 > f64(scene_z_591)))((((scene_z_591 = scene_depth_617)) , ((scene_best_589 = scene_k_607))) , ((scene_l_593 = (((scene_nx_609 * scene_Lx_572) + (scene_ny_611 * scene_Ly_573)) + (scene_nz_615 * scene_Lz_574)))));}
function scene_outcrop_433($arg0:Writer=changetype<Writer>(0),scene_C_627:Array<f64>=changetype<Array<f64>>(0),scene_ph_628:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,scene_S_631:f64=NaN):void{scene_p_626=$arg0;scene_H_629=$arg3;scene_W_630=$arg4;scene_ST_633=shared_rock_424();let scene_Lx_635:f64=-(0.55);let scene_Ly_637:f64=-(0.72);let scene_Lz_639:f64=0.42;
let scene_lumps_641:Array<Array<f64>>=[[(-(scene_W_630) - 11.0),(-(scene_H_629) - 4.0),13.0,10.0],[(scene_W_630 + 8.0),(-(scene_H_629) - 2.0),9.0,7.5],[0.0,(-(scene_H_629) + 3.5),(scene_W_630 + 3.0),4.2],[(-(scene_W_630) - 21.0),(-(scene_H_629) + 4.0),7.0,5.5],[(scene_W_630 + 15.0),(-(scene_H_629) + 4.5),5.0,4.0],[-(2.0),(-(scene_H_629) - 5.0),(scene_W_630 + 7.0),6.5]];
let scene_x0_643:f64=(-(scene_W_630) - 29.0);let scene_x1_645:f64=(scene_W_630 + 21.0);let scene_y0_647:f64=(-(scene_H_629) - 15.0);let scene_y1_649:f64=(-(scene_H_629) + 10.0);scene_w_651=((scene_x1_645 - scene_x0_643) + 1.0);scene_hgt_653=((scene_y1_649 - scene_y0_647) + 1.0);let scene_key_655:string=(""+jsString(scene_W_630)+"|"+jsString(scene_H_629)+"|"+jsString(scene_S_631)+"");
let scene_map_657:Record2507|null=(scene_ROCKS_554.has(scene_key_655)?scene_ROCKS_554.get(scene_key_655):null);
if(!((scene_map_657!=null)))scene_ROCKS_554.set(scene_key_655,((scene_map_657 = scene_rockMap_431(scene_lumps_641,scene_x0_643,scene_y0_647,scene_w_651,scene_hgt_653,scene_Lx_635,scene_Ly_637,scene_Lz_639,scene_S_631))));
const $bind5366:Record2507|null=scene_map_657;scene_id_660=$bind5366!.v_id;let scene_lit_662:Float32Array=$bind5366!.v_lit;
scene_p_626.each((-(scene_W_630) - 26.0),-(scene_H_629),(scene_W_630 + 18.0),(-(scene_H_629) + 20.0),scene_fn669);
let scene_at_677:((a0:f64,a1:f64)=>f64)=scene_fn682;
{let scene_j_686:f64=0.0;for(;(scene_j_686 < f64(scene_hgt_653));scene_j_686++){let scene_i_688:f64=0.0;for(;(scene_i_688 < f64(scene_w_651));scene_i_688++){let scene_k_690:f64=scene_id_660[i32(((scene_j_686 * scene_w_651) + scene_i_688))];let scene_x_692:f64=(scene_x0_643 + scene_i_688);let scene_y_694:f64=(scene_y0_647 + scene_j_686);
if(($logical5371=($logical5370=($logical5369=(($logical5368=($logical5367=(scene_k_690 == 2.0),$logical5367?true:(scene_k_690 == 5.0)),$logical5368?true:(scene_k_690 < f64(0.0)))),$logical5369?(scene_y_694 >= f64((-(scene_H_629) - 5.0))):false),$logical5370?(scene_y_694 < f64((-(scene_H_629) + 1.0))):false),$logical5371?(Math.abs((scene_x_692 + 0.5)) < f64((scene_W_630 + 1.5))):false))continue;
if((scene_k_690 < f64(0.0))){if(($logical5374=($logical5373=($logical5372=(scene_at_677((scene_i_688 - 1.0),scene_j_686) >= f64(0.0)),$logical5372?true:(scene_at_677((scene_i_688 + 1.0),scene_j_686) >= f64(0.0))),$logical5373?true:(scene_at_677(scene_i_688,(scene_j_686 - 1.0)) >= f64(0.0))),$logical5374?true:(scene_at_677(scene_i_688,(scene_j_686 + 1.0)) >= f64(0.0))))scene_p_626.px(scene_x_692,scene_y_694,scene_ST_633[i32(0.0)]);
continue;}
let scene_r_696:f64=scene_at_677((scene_i_688 + 1.0),scene_j_686);let scene_b_698:f64=scene_at_677(scene_i_688,(scene_j_686 + 1.0));
if(($logical5378=(($logical5376=($logical5375=(scene_r_696 >= f64(0.0)),$logical5375?(scene_r_696 != scene_k_690):false),$logical5376?(scene_r_696 < f64(scene_k_690)):false)),$logical5378?true:(($logical5377=(scene_b_698 >= f64(0.0)),$logical5377?(scene_b_698 != scene_k_690):false)))){scene_p_626.px(scene_x_692,scene_y_694,scene_ST_633[i32(1.0)]);
continue;}
let scene_l_700:f64=scene_lit_662[i32(((scene_j_686 * scene_w_651) + scene_i_688))];let scene_wet_702:bool=($logical5379=(Math.abs((scene_x_692 + 0.5)) < f64((scene_W_630 + 6.0))),$logical5379?(scene_y_694 > f64((-(scene_H_629) - 9.0))):false);
let scene_c_704:f64=((scene_l_700 > f64(0.9))?scene_ST_633[i32(5.0)]:((scene_l_700 > f64(0.64))?scene_ST_633[i32(4.0)]:((scene_l_700 > f64(0.3))?scene_ST_633[i32(3.0)]:((scene_l_700 > f64(-(0.05)))?scene_ST_633[i32(2.0)]:scene_ST_633[i32(1.0)]))));
if((scene_k_690 == 5.0))(scene_c_704 = ((scene_l_700 > f64(0.7))?scene_ST_633[i32(3.0)]:((scene_l_700 > f64(0.2))?scene_ST_633[i32(2.0)]:scene_ST_633[i32(1.0)])));
if(($logical5380=(scene_at_677(scene_i_688,(scene_j_686 - 1.0)) < f64(0.0)),$logical5380?(scene_l_700 > f64(0.25)):false))(scene_c_704 = scene_ST_633[i32(5.0)]);
if(scene_wet_702){(scene_c_704 = ((scene_l_700 > f64(0.9))?scene_ST_633[i32(4.0)]:((scene_l_700 > f64(0.64))?scene_ST_633[i32(3.0)]:((scene_l_700 > f64(0.3))?scene_ST_633[i32(2.0)]:scene_ST_633[i32(1.0)]))));
if(($logical5381=(scene_l_700 > f64(0.3)),$logical5381?(tileNoise((scene_x_692 * 0.9),((scene_y_694 * 0.6) - (scene_ph_628 * 8.0)),0.0,8.0,(scene_S_631 + 71.0)) > f64(0.42)):false))(scene_c_704 = ((scene_l_700 > f64(0.6))?scene_C_627[i32(6.0)]:scene_C_627[i32(4.0)]));}
scene_p_626.px(scene_x_692,scene_y_694,scene_c_704);}}}
{let scene_q_706:f64=0.0;for(;(scene_q_706 < f64(3.0));scene_q_706++){let scene_L_708:Array<f64>=scene_lumps_641[i32((scene_q_706 % 2.0))];let scene_cx_710:f64=Math.floor((scene_L_708[i32(0.0)] + ((((scene_q_706 == 2.0)?-(0.5):0.15)) * scene_L_708[i32(2.0)])));let scene_cy_712:f64=Math.floor((scene_L_708[i32(1.0)] + (scene_L_708[i32(3.0)] * (((scene_q_706 == 2.0)?0.1:-(0.25))))));
let scene_len_714:f64=(3.0 + Math.floor((rand(scene_q_706,(scene_S_631 + 74.0)) * 4.0)));let scene_dx_716:f64=((rand(scene_q_706,(scene_S_631 + 75.0)) < f64(0.5))?1.0:-(1.0));
{let scene_n_718:f64=0.0;for(;(scene_n_718 <= f64(scene_len_714));scene_n_718++){let scene_x_720:f64=(scene_cx_710 + (round((scene_n_718 * 0.6)) * scene_dx_716));let scene_y_722:f64=(scene_cy_712 + scene_n_718);let scene_i_724:f64=(scene_x_720 - scene_x0_643);let scene_j_726:f64=(scene_y_722 - scene_y0_647);
if(($logical5383=($logical5382=(scene_at_677(scene_i_724,scene_j_726) < f64(0.0)),$logical5382?true:(scene_at_677(scene_i_724,scene_j_726) > f64(1.0))),$logical5383?true:(scene_at_677(scene_i_724,(scene_j_726 + 1.0)) < f64(0.0))))break;
scene_p_626.px(scene_x_720,scene_y_722,((scene_n_718 == scene_len_714)?scene_ST_633[i32(1.0)]:scene_ST_633[i32(0.0)]));
if((scene_n_718 == 0.0))scene_p_626.px((scene_x_720 - scene_dx_716),(scene_y_722 - 1.0),scene_ST_633[i32(4.0)]);}}}}
{const $items5384=[(-(scene_W_630) - 3.0),(scene_W_630 + 3.0)];for(let $i5385:i32=0;$i5385<$items5384.length;$i5385++){let scene_sx_728:f64=$items5384[$i5385];{{let scene_y_730:f64=(-(scene_H_629) - 2.0);for(;(scene_y_730 < f64((-(scene_H_629) + 7.0)));scene_y_730++){let scene_g_732:f64=(((((((scene_y_730 * 0.35) - (scene_ph_628 * 6.0))) % 1.0) + 1.0)) % 1.0);let scene_i_734:f64=(Math.floor(scene_sx_728) - scene_x0_643);let scene_j_736:f64=(Math.floor(scene_y_730) - scene_y0_647);
if((scene_at_677(scene_i_734,scene_j_736) >= f64(0.0)))scene_p_626.px(scene_sx_728,scene_y_730,((scene_g_732 < f64(0.3))?scene_C_627[i32(6.0)]:scene_C_627[i32(3.0)]));}}}}}}
function scene_fn669(scene_x_670:f64=NaN,scene_y_671:f64=NaN,scene_sx_672:f64=NaN,scene_sy_673:f64=NaN):void{let scene_k_675:f64=(1.0 - hypot((((scene_x_670 + 4.0)) / ((scene_W_630 + 22.0))),(((scene_y_671 + scene_H_629)) / 20.0)));
if((scene_k_675 > f64(0.0)))scene_p_626.blendPx(scene_sx_672,scene_sy_673,scene_ST_633[i32(0.0)],(0.4 * Math.min(1.0,(scene_k_675 * 3.0))));}
function scene_fn682(scene_i_683:f64=NaN,scene_j_684:f64=NaN):f64{return ((($logical5388=($logical5387=($logical5386=(scene_i_683 < f64(0.0)),$logical5386?true:(scene_j_684 < f64(0.0))),$logical5387?true:(scene_i_683 >= f64(scene_w_651))),$logical5388?true:(scene_j_684 >= f64(scene_hgt_653)))?-(1.0):scene_id_660[i32(((scene_j_684 * scene_w_651) + scene_i_683))]));
return NaN;}
function scene_river_435(scene_p_745:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_C_746=$arg1;scene_ph_747=$arg2;scene_H_748=$arg3;scene_W_749=$arg4;scene_S_750=$arg5;scene_top_752=(-(scene_H_748) - 6.0);
scene_p_745.shade((-(scene_W_749) - 3.0),scene_top_752,(scene_W_749 + 3.0),-(scene_H_748),scene_fn758);}
function scene_fn758(scene_x_759:f64=NaN,scene_y_760:f64=NaN,scene_out_761:PaintValue=changetype<PaintValue>(0)):f64{let scene_back_763:f64=((scene_top_752 + 1.5) + (tileNoise((scene_x_759 * 0.3),4.0,0.0,0.0,(scene_S_750 + 62.0)) * 1.5));let scene_v_765:f64=(((scene_y_760 - scene_back_763)) / ((-(scene_H_748) - scene_back_763)));let scene_hw_767:f64=((scene_W_749 + 2.0) - (((1.0 - scene_v_765)) * 3.0));
if(($logical5389=(scene_y_760 < f64(scene_back_763)),$logical5389?true:(Math.abs(scene_x_759) > f64(scene_hw_767))))return NaN;
let scene_n_769:f64=tileNoise((scene_x_759 * 0.32),((((scene_y_760 - scene_top_752)) * 0.7) - (scene_ph_747 * 8.0)),0.0,8.0,(scene_S_750 + 3.0));
(scene_out_761.c = ((scene_n_769 > f64(0.66))?scene_C_746[i32(6.0)]:((scene_n_769 > f64(0.4))?scene_C_746[i32(5.0)]:((scene_v_765 < f64(0.5))?scene_C_746[i32(3.0)]:scene_C_746[i32(4.0)]))));
return NaN;}
function scene_curl_437($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_ph_780:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,scene_S_783:f64=NaN):void{scene_p_778=$arg0;scene_C_779=$arg1;scene_H_781=$arg3;scene_W_782=$arg4;{let scene_x_785:f64=-(scene_W_782);for(;(scene_x_785 <= f64(scene_W_782));scene_x_785++){let scene_g_787:f64=tileNoise((scene_x_785 * 0.45),(scene_ph_780 * 4.0),0.0,4.0,(scene_S_783 + 4.0));
scene_p_778.px(scene_x_785,(-(scene_H_781) - 1.0),scene_C_779[i32(4.0)]);
scene_p_778.px(scene_x_785,-(scene_H_781),WHITE);
scene_p_778.px(scene_x_785,(-(scene_H_781) + 1.0),((scene_g_787 > f64(0.2))?scene_C_779[i32(6.0)]:scene_C_779[i32(5.0)]));}}
scene_p_778.glowLine(-(scene_W_782),-(scene_H_781),scene_W_782,-(scene_H_781),6.0,scene_C_779[i32(6.0)],0.18);
scene_p_778.glow(0.0,-(scene_H_781),34.0,scene_C_779[i32(5.0)],0.2);
$cycle5390((scene_ph_780 * scene_D_449),scene_D_449,4.0,(scene_S_783 + 5.0),0.36,scene_fn793);}
function scene_fn793(scene_age_794:f64=NaN,scene_life_795:f64=NaN,scene_r_796:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_798:f64=sin((((Math.PI * scene_age_794)) / scene_life_795));let scene_x_800:f64=scene_r_796.range(-(scene_W_782),scene_W_782);
if((scene_k_798 > f64(0.5))){const $items5391=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i5392:i32=0;$i5392<$items5391.length;$i5392++){const $bind5393:Array<f64>=$items5391[$i5392];let scene_dx_803:f64=$bind5393[0];let scene_dy_805:f64=$bind5393[1];scene_p_778.px((scene_x_800 + scene_dx_803),(-(scene_H_781) + scene_dy_805),scene_C_779[i32(6.0)]);}}
scene_p_778.glow(scene_x_800,-(scene_H_781),6.0,scene_C_779[i32(5.0)],(0.4 * scene_k_798));}
function scene_pool_439(scene_p_813:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN):void{scene_C_814=$arg1;scene_ph_815=$arg2;scene_W_816=$arg3;scene_S_817=$arg4;const $bind5394:Array<f64>=scene_POOL_455;let scene_RX_820:f64=$bind5394[0];let scene_RY_822:f64=$bind5394[1];let scene_cy_824:f64=2.0;
let scene_T_826:f64=(scene_ph_815 * TAU);let scene_cols_828:Array<Array<f64>>=[];
{let scene_X_830:f64=-(scene_RX_820);for(;(scene_X_830 < f64(scene_RX_820));scene_X_830++){let scene_x_832:f64=(scene_X_830 + 0.5);
scene_cols_828.push([sin(((scene_x_832 * 0.11) - (scene_T_826 * 2.0))),((sin((scene_T_826 + (scene_x_832 * 0.05))) * 1.4) + (scene_x_832 * 0.13))]);}}
{let scene_Y_834:f64=Math.floor((scene_cy_824 - scene_RY_822));for(;(scene_Y_834 < f64((scene_cy_824 + scene_RY_822)));scene_Y_834++){let scene_y_836:f64=(scene_Y_834 + 0.5);let scene_dy_838:f64=(((scene_y_836 - scene_cy_824)) / scene_RY_822);let scene_sy_840:f64=sin(((scene_y_836 * 0.5) + scene_T_826));
{let scene_X_842:f64=-(scene_RX_820);for(;(scene_X_842 < f64(scene_RX_820));scene_X_842++){let scene_x_844:f64=(scene_X_842 + 0.5);let scene_dx_846:f64=(scene_x_844 / scene_RX_820);let scene_d_848:f64=((scene_dx_846 * scene_dx_846) + (scene_dy_838 * scene_dy_838));
if((scene_d_848 > f64(1.0)))continue;
scene_p_813.blend(scene_x_844,scene_y_836,((scene_d_848 < f64(0.12))?scene_C_814[i32(2.0)]:scene_C_814[i32(1.0)]),(0.62 * Math.min(1.0,(((1.0 - scene_d_848)) * 4.0))));
const $bind5396:Array<f64>=scene_cols_828[i32((scene_X_842 + scene_RX_820))];let scene_cx1_851:f64=$bind5396[0];let scene_cx2_853:f64=$bind5396[1];let scene_u_855:f64=((scene_x_844 * 0.2) + (1.8 * scene_sy_840));let scene_w_857:f64=((scene_y_836 * 0.55) + (1.8 * scene_cx1_851));
let scene_f_859:f64=(((Math.max(0.0,(1.0 - (Math.abs((sin(scene_u_855) + sin(scene_w_857))) * 2.6))) + (0.6 * Math.max(0.0,(1.0 - (Math.abs(sin((scene_cx2_853 + (scene_y_836 * 0.3)))) * 3.0)))))) * ((1.0 - scene_d_848)));
if((scene_f_859 > f64(0.5)))scene_p_813.light(scene_x_844,scene_y_836,scene_C_814[i32(5.0)],(0.18 * scene_f_859));}}}}
{let scene_i_861:f64=0.0;for(;(scene_i_861 < f64(7.0));scene_i_861++){let scene_a_863:f64=(Math.PI * ((1.12 + (0.76 * ((((scene_i_861 + 0.5)) / 7.0))))));let scene_x_865:f64=((cos(scene_a_863) * scene_RX_820) * 0.96);let scene_y_867:f64=(scene_cy_824 + ((sin(scene_a_863) * scene_RY_822) * 0.96));let scene_g_869:f64=sin((((scene_ph_815 * TAU) * 2.0) + (scene_i_861 * 2.4)));
if((scene_g_869 > f64(0.2)))scene_p_813.px(scene_x_865,scene_y_867,((scene_g_869 > f64(0.8))?scene_C_814[i32(6.0)]:scene_C_814[i32(4.0)]));}}
scene_p_813.shade((-(scene_W_816) - 3.0),3.0,(scene_W_816 + 3.0),10.0,scene_fn875);}
function scene_fn875(scene_x_876:f64=NaN,scene_y_877:f64=NaN,scene_out_878:PaintValue=changetype<PaintValue>(0)):f64{let scene_n_880:f64=tileNoise((scene_x_876 * 0.9),((((scene_y_877 - 3.0)) * 0.35) + (scene_ph_815 * 6.0)),0.0,6.0,(scene_S_817 + 6.0));let scene_k_882:f64=(1.0 - (((scene_y_877 - 3.0)) / 7.0));
if(($logical5397=(Math.abs(scene_x_876) > f64(((scene_W_816 + 2.0) - (((scene_y_877 - 3.0)) * 0.4)))),$logical5397?true:(scene_n_880 < f64((0.25 + (((1.0 - scene_k_882)) * 0.4))))))return NaN;
(scene_out_878.c = (($logical5398=(scene_n_880 > f64(0.6)),$logical5398?(scene_k_882 > f64(0.6)):false)?scene_C_814[i32(6.0)]:scene_C_814[i32(5.0)]));
return NaN;}
function scene_foam_441($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_893:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_p_891=$arg0;scene_C_892=$arg1;scene_ph_894=$arg3;scene_W_895=$arg4;scene_S_896=$arg5;scene_R_898=(scene_W_895 + 10.0);
scene_p_891.shade(-(scene_R_898),-(13.0),scene_R_898,3.0,scene_fn904);
$cycle5399(scene_t_893,scene_D_449,30.0,(scene_S_896 + 10.0),0.7,scene_fn925);
$cycle5400(scene_t_893,scene_D_449,18.0,(scene_S_896 + 11.0),1.0,scene_fn950);}
function scene_fn904(scene_x_905:f64=NaN,scene_y_906:f64=NaN,scene_out_907:PaintValue=changetype<PaintValue>(0)):f64{let scene_ax_909:f64=Math.abs(scene_x_905);let scene_lump_911:f64=((tileNoise((scene_x_905 * 0.22),(scene_ph_894 * 6.0),0.0,6.0,(scene_S_896 + 7.0)) * 3.0) + (tileNoise(((scene_x_905 * 0.55) + 9.0),(scene_ph_894 * 12.0),0.0,12.0,(scene_S_896 + 8.0)) * 1.5));
let scene_top_913:f64=((-(8.0) + scene_lump_911) + (pow((scene_ax_909 / scene_R_898),2.0) * 7.0));
if(($logical5401=(scene_ax_909 > f64((scene_R_898 - (Math.max(0.0,(-(scene_y_906) - 1.0)) * 0.6)))),$logical5401?true:(scene_y_906 < f64(scene_top_913))))return NaN;
let scene_n_915:f64=tileNoise((scene_x_905 * 0.5),((((scene_y_906 - scene_top_913)) * 0.5) - (scene_ph_894 * 10.0)),0.0,10.0,(scene_S_896 + 9.0));let scene_boil_917:f64=tileNoise(((scene_x_905 * 0.42) + 3.0),((scene_y_906 * 0.42) - (scene_ph_894 * 8.0)),0.0,8.0,(scene_S_896 + 12.0));let scene_u_919:f64=(scene_y_906 - scene_top_913);
if((scene_y_906 > f64(1.0)))(scene_out_907.c = ((scene_n_915 > f64(0.0))?scene_C_892[i32(5.0)]:scene_C_892[i32(4.0)]));else if((scene_u_919 < f64(1.2)))(scene_out_907.c = WHITE);else if((scene_boil_917 < f64(-(0.3))))(scene_out_907.c = ((scene_u_919 > f64(4.0))?scene_C_892[i32(4.0)]:scene_C_892[i32(5.0)]));else if((scene_boil_917 < f64(-(0.05))))(scene_out_907.c = scene_C_892[i32(6.0)]);else (scene_out_907.c = ((scene_n_915 > f64(-(0.2)))?WHITE:scene_C_892[i32(6.0)]));
return NaN;}
function scene_fn925(scene_age_926:f64=NaN,scene_life_927:f64=NaN,scene_r_928:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_930:f64=(scene_age_926 / scene_life_927);let scene_side_932:f64=scene_r_928.sign();let scene_x0_934:f64=(scene_r_928.range(-(scene_W_895),scene_W_895) * 0.9);let scene_sp_936:f64=scene_r_928.range(2.0,8.0);let scene_up_938:f64=scene_r_928.range(2.0,8.0);
let scene_x_940:f64=(scene_x0_934 + ((scene_side_932 * ease_outCubic(scene_k_930)) * scene_sp_936));let scene_y_942:f64=(-(scene_r_928.range(2.0,5.0)) - (ease_outCubic(scene_k_930) * scene_up_938));let scene_rad_944:f64=(scene_r_928.range(1.4,3.0) * pow(sin((Math.PI * scene_k_930)),0.7));
if((scene_rad_944 > f64(0.6)))shared_billow_308(scene_p_891,scene_x_940,scene_y_942,scene_rad_944,scene_C_892,1.0);}
function scene_fn950(scene_age_951:f64=NaN,scene_life_952:f64=NaN,scene_r_953:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_side_955:f64=scene_r_953.sign();let scene_x0_957:f64=(scene_side_955 * scene_r_953.range(2.0,(scene_W_895 + 4.0)));let scene_vx_959:f64=(scene_side_955 * scene_r_953.range(12.0,60.0));let scene_vy_961:f64=-(scene_r_953.range(70.0,150.0));let scene_z_963:f64=scene_r_953.range(-(3.0),9.0);let scene_s_965:f64=((scene_r_953.next() < f64(0.3))?2.0:1.0);
let scene_land_967:f64=(scene_z_963 * scene_SY_451);let scene_tl_969:f64=(((-(scene_vy_961) + Math.sqrt(((scene_vy_961 * scene_vy_961) + ((2.0 * scene_G_453) * ((scene_land_967 + 5.0))))))) / scene_G_453);
if((scene_age_951 < f64(scene_tl_969)))shared_bead_304(scene_p_891,(scene_x0_957 + (scene_vx_959 * scene_age_951)),((-(5.0) + (scene_vy_961 * scene_age_951)) + (((0.5 * scene_G_453) * scene_age_951) * scene_age_951)),scene_vx_959,(scene_vy_961 + (scene_G_453 * scene_age_951)),scene_s_965,scene_C_892,1.0);else if((scene_age_951 < f64((scene_tl_969 + 0.35))))shared_ring_306(scene_p_891,(scene_x0_957 + (scene_vx_959 * scene_tl_969)),scene_land_967,(1.0 + (((scene_age_951 - scene_tl_969)) * 12.0)),scene_SY_451,(1.0 - (((scene_age_951 - scene_tl_969)) / 0.35)),scene_C_892,$object5402(1.0));}
function scene_mist_443($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_980:f64=NaN,scene_S_981:f64=NaN,scene_n_982:f64=NaN,scene_seed_983:f64=NaN):void{scene_p_978=$arg0;scene_C_979=$arg1;$cycle5403(scene_t_980,scene_D_449,scene_n_982,(scene_S_981 + scene_seed_983),scene_fn987,scene_fn994);}
function scene_fn987(scene_g_988:Rng=changetype<Rng>(0)):f64{return scene_g_988.range(1.8,2.8);
return NaN;}
function scene_fn994(scene_age_995:f64=NaN,scene_life_996:f64=NaN,scene_r_997:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_999:f64=(scene_age_995 / scene_life_996);let scene_side_1001:f64=scene_r_997.sign();let scene_drift_1003:f64=ease_outCubic(scene_k_999);
let scene_x_1005:f64=(scene_side_1001 * ((scene_r_997.range(3.0,12.0) + (scene_drift_1003 * scene_r_997.range(24.0,48.0)))));let scene_y_1007:f64=(-(scene_r_997.range(2.0,7.0)) - (scene_k_999 * scene_r_997.range(3.0,12.0)));
let scene_rad_1009:f64=(scene_r_997.range(4.0,6.0) + (scene_k_999 * scene_r_997.range(5.0,9.0)));scene_a_1011=((scene_r_997.range(0.2,0.3) * Math.min(1.0,(scene_k_999 / 0.12))) * pow((1.0 - scene_k_999),1.7));
scene_p_978.discAlpha(scene_x_1005,scene_y_1007,scene_rad_1009,scene_C_979[i32(6.0)],scene_fn1015);
if((scene_a_1011 > f64(0.05)))scene_p_978.glow(scene_x_1005,scene_y_1007,(scene_rad_1009 * 1.2),scene_C_979[i32(4.0)],(0.35 * scene_a_1011));}
function scene_fn1015(scene_d_1016:f64=NaN,$arg1:f64=NaN):f64{return (scene_a_1011 * ((1.0 - (scene_d_1016 * scene_d_1016))));
return NaN;}
function scene_drawBack_445(scene_p_1022:Writer=changetype<Writer>(0),scene_t_1023:f64=NaN,scene_o_1024:Record1115=changetype<Record1115>(0)):void{let scene_C_1026:Array<f64>=fit(scene_o_1024.v_palette,8.0);let scene_ph_1028:f64=(scene_t_1023 / scene_D_449);let scene_W_1030:f64=scene_o_1024.v_width;
scene_pool_439(scene_p_1022,scene_C_1026,scene_ph_1028,scene_W_1030,scene_o_1024.v_seed);
{let scene_i_1032:f64=0.0;for(;(scene_i_1032 < f64(3.0));scene_i_1032++){let scene_f_1034:f64=(((scene_ph_1028 + (scene_i_1032 / 3.0))) % 1.0);
shared_ring_306(scene_p_1022,0.0,1.0,((scene_W_1030 + 6.0) + (scene_f_1034 * 38.0)),scene_SY_451,(0.95 * pow((1.0 - scene_f_1034),1.5)),scene_C_1026,$object5404(1.0,-(1.0),(scene_i_1032 + 1.0)));}}
scene_mist_443(scene_p_1022,scene_C_1026,scene_t_1023,scene_o_1024.v_seed,7.0,20.0);}
function scene_draw_447($arg0:Writer=changetype<Writer>(0),scene_t_1041:f64=NaN,scene_o_1042:Record1115=changetype<Record1115>(0)):void{scene_p_1040=$arg0;scene_C_1044=fit(scene_o_1042.v_palette,8.0);let scene_ph_1046:f64=(scene_t_1041 / scene_D_449);scene_H_1048=scene_o_1042.v_height;scene_W_1050=scene_o_1042.v_width;let scene_S_1052:f64=scene_o_1042.v_seed;let scene_T_1054:f64=(scene_ph_1046 * TAU);
{let scene_i_1056:f64=0.0;for(;(scene_i_1056 < f64(3.0));scene_i_1056++){let scene_f_1058:f64=(((scene_ph_1046 + (scene_i_1056 / 3.0))) % 1.0);
shared_ring_306(scene_p_1040,0.0,1.0,((scene_W_1050 + 6.0) + (scene_f_1058 * 38.0)),scene_SY_451,(0.95 * pow((1.0 - scene_f_1058),1.5)),scene_C_1044,$object5405(1.0,1.0,(scene_i_1056 + 1.0),((scene_f_1058 < f64(0.4))?(1.0 - (scene_f_1058 * 2.5)):0.0)));}}
scene_river_435(scene_p_1040,scene_C_1044,scene_ph_1046,scene_H_1048,scene_W_1050,scene_S_1052);
if(scene_o_1042.v_ledge)scene_outcrop_433(scene_p_1040,scene_C_1044,scene_ph_1046,scene_H_1048,scene_W_1050,scene_S_1052);
scene_sheet_429(scene_p_1040,scene_C_1044,scene_ph_1046,scene_H_1048,scene_W_1050,scene_S_1052);
scene_curl_437(scene_p_1040,scene_C_1044,scene_ph_1046,scene_H_1048,scene_W_1050,scene_S_1052);
scene_foam_441(scene_p_1040,scene_C_1044,scene_t_1041,scene_ph_1046,scene_W_1050,scene_S_1052);
scene_mist_443(scene_p_1040,scene_C_1044,scene_t_1041,scene_S_1052,5.0,21.0);
$cycle5406(scene_t_1041,scene_D_449,12.0,(scene_S_1052 + 50.0),scene_fn1062,scene_fn1069);
$cycle5407(scene_t_1041,scene_D_449,34.0,(scene_S_1052 + 51.0),scene_fn1096,scene_fn1103);
scene_p_1040.glowLine(0.0,(-(scene_H_1048) + 6.0),0.0,-(8.0),26.0,scene_C_1044[i32(4.0)],0.12);
scene_p_1040.glow(0.0,-(5.0),40.0,scene_C_1044[i32(5.0)],(0.32 + (0.05 * sin((scene_T_1054 * 2.0)))));
scene_p_1040.glow(0.0,4.0,50.0,scene_C_1044[i32(3.0)],0.14);}
function scene_fn1062(scene_g_1063:Rng=changetype<Rng>(0)):f64{return scene_g_1063.range(0.2,0.4);
return NaN;}
function scene_fn1069(scene_age_1070:f64=NaN,scene_life_1071:f64=NaN,scene_r_1072:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1074:f64=sin((((Math.PI * scene_age_1070)) / scene_life_1071));let scene_low_1076:bool=(scene_r_1072.next() < f64(0.45));let scene_d_1078:f64=(scene_low_1076?(scene_H_1048 - scene_r_1072.range(4.0,16.0)):scene_r_1072.range(12.0,(scene_H_1048 - 16.0)));
let scene_x_1080:f64=(scene_low_1076?scene_r_1072.range((-(scene_W_1050) - 10.0),(scene_W_1050 + 10.0)):(scene_r_1072.range(-(0.8),0.8) * scene_halfW_457(scene_W_1050,scene_d_1078,scene_H_1048)));let scene_y_1082:f64=((-(scene_H_1048) + scene_d_1078) - (((scene_age_1070 / scene_life_1071)) * ((scene_low_1076?6.0:-(10.0)))));
scene_p_1040.px(scene_x_1080,scene_y_1082,WHITE);
if((scene_k_1074 > f64(0.55))){const $items5408=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i5409:i32=0;$i5409<$items5408.length;$i5409++){const $bind5410:Array<f64>=$items5408[$i5409];let scene_dx_1085:f64=$bind5410[0];let scene_dy_1087:f64=$bind5410[1];scene_p_1040.px((scene_x_1080 + scene_dx_1085),(scene_y_1082 + scene_dy_1087),scene_C_1044[i32(6.0)]);}}
if(($logical5411=(scene_k_1074 > f64(0.85)),$logical5411?(scene_r_1072.next() < f64(0.5)):false)){const $items5412=[[2.0,0.0],[-(2.0),0.0],[0.0,2.0],[0.0,-(2.0)]];for(let $i5413:i32=0;$i5413<$items5412.length;$i5413++){const $bind5414:Array<f64>=$items5412[$i5413];let scene_dx_1090:f64=$bind5414[0];let scene_dy_1092:f64=$bind5414[1];scene_p_1040.px((scene_x_1080 + scene_dx_1090),(scene_y_1082 + scene_dy_1092),scene_C_1044[i32(5.0)]);}}
scene_p_1040.glow(scene_x_1080,scene_y_1082,5.0,scene_C_1044[i32(5.0)],(0.35 * scene_k_1074));}
function scene_fn1096(scene_g_1097:Rng=changetype<Rng>(0)):f64{return scene_g_1097.range(0.9,1.6);
return NaN;}
function scene_fn1103(scene_age_1104:f64=NaN,scene_life_1105:f64=NaN,scene_r_1106:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1108:f64=(scene_age_1104 / scene_life_1105);let scene_side_1110:f64=scene_r_1106.sign();let scene_x_1112:f64=((scene_side_1110 * ((scene_r_1106.range(0.0,(scene_W_1050 + 6.0)) + (scene_k_1108 * scene_r_1106.range(6.0,22.0))))) + (sin(((scene_age_1104 * 5.0) + scene_r_1106.range(0.0,TAU))) * 1.2));let scene_y_1114:f64=(-(scene_r_1106.range(3.0,10.0)) - (scene_k_1108 * scene_r_1106.range(10.0,34.0)));
if(($logical5415=(scene_k_1108 > f64(0.7)),$logical5415?(scene_r_1106.next() < f64((((scene_k_1108 - 0.7)) * 3.3))):false))return;
scene_p_1040.px(scene_x_1112,scene_y_1114,(($logical5416=(scene_k_1108 < f64(0.4)),$logical5416?(scene_r_1106.next() < f64(0.5)):false)?WHITE:scene_C_1044[i32(6.0)]));}
let shared_ROCK_310:Array<f64>=[4279833108.0,4281016098.0,4282331188.0,4283974986.0,4285816677.0,4288185482.0];
let shared_rock_424:(()=>Array<f64>)=shared_fn427;
let scene_D_449:f64=2.0;let scene_SY_451:f64=0.2;let scene_G_453:f64=760.0;let scene_POOL_455:Array<f64>=[56.0,11.0];
let scene_halfW_457:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn463;
let scene_ROCKS_554:Map<string,Record2507|null>=new Map<string,Record2507|null>();
function $object5349():Record352{const r=new Record352();return r;}
function $array5358(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $cycle5361(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $array5362(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $object5363(a0:Int8Array,a1:Float32Array):Record2507|null{const r=new Record2507();r.v_id=a0;r.v_lit=a1;return r;}
function $cycle5390(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle5399(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle5400(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object5402(a0:f64):Record352{const r=new Record352();r.v_n=a0;return r;}
function $cycle5403(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object5404(a0:f64,a1:f64,a2:f64):Record352{const r=new Record352();r.v_n=a0;r.v_half=a1;r.v_seed=a2;return r;}
function $object5405(a0:f64,a1:f64,a2:f64,a3:f64):Record352{const r=new Record352();r.v_n=a0;r.v_half=a1;r.v_seed=a2;r.v_glint=a3;return r;}
function $cycle5406(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle5407(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}

export function drawNative(time:f64):void{const o=new Record1115();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_height=PARAM[6];o.v_width=PARAM[7];o.v_ledge=PARAM[8]!=0;o.v_seed=PARAM[1];scene_drawBack_445(canvas,time%2,o);scene_draw_447(canvas,time%2,o);}
