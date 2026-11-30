// Native port of water/water-orb; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record348{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record1230{v_length:f64=NaN;}
class Record1285{v_x:f64=NaN;v_y:f64=NaN;v_z:f64=NaN;v_i:f64=NaN;}
class Record610{v_palette:Array<f64>=changetype<Array<f64>>(0);v_radius:f64=NaN;v_seed:f64=NaN;}
let $logical2288:f64=NaN;
let $logical2291:bool=false;
let $logical2292:bool=false;
let $logical2293:bool=false;
let $logical2294:bool=false;
let $logical2295:bool=false;
let $logical2296:bool=false;
let $logical2297:bool=false;
let $logical2309:bool=false;
let $logical2310:bool=false;
let $logical2312:bool=false;
let $logical2313:bool=false;
let scene_cy_515:f64=NaN;
let scene_cx_513:f64=NaN;
let scene_R_510:f64=NaN;
let scene_ph_508:f64=NaN;
let scene_C_506:Array<f64>=changetype<Array<f64>>(0);
let scene_p_502:Writer=changetype<Writer>(0);
let scene_cx_481:f64=NaN;
let scene_C_474:Array<f64>=changetype<Array<f64>>(0);
let scene_R_447:f64=NaN;
let scene_ph_446:f64=NaN;
let shared_C_323:Array<f64>=changetype<Array<f64>>(0);
let shared_s_322:f64=NaN;
function shared_bead_304(shared_p_317:Writer=changetype<Writer>(0),shared_x_318:f64=NaN,shared_y_319:f64=NaN,shared_vx_320:f64=NaN,shared_vy_321:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_324:f64=1.0):void{shared_s_322=$arg5;shared_C_323=$arg6;let shared_sp_326:f64=($logical2288=hypot(shared_vx_320,shared_vy_321),truth($logical2288)?$logical2288:1.0);let shared_ux_328:f64=(shared_vx_320 / shared_sp_326);let shared_uy_330:f64=(shared_vy_321 / shared_sp_326);let shared_tail_332:f64=Math.min(5.0,(shared_sp_326 * 0.011));
if((shared_tail_332 >= f64(1.0)))shared_p_317.lineFn((shared_x_318 - (shared_ux_328 * ((shared_tail_332 + 1.0)))),(shared_y_319 - (shared_uy_330 * ((shared_tail_332 + 1.0)))),(shared_x_318 - (shared_ux_328 * 1.2)),(shared_y_319 - (shared_uy_330 * 1.2)),shared_fn336,shared_a_324);
if((shared_s_322 >= f64(3.0))){shared_p_317.circle(shared_x_318,shared_y_319,1.75,shared_C_323[i32(4.0)],shared_a_324);
shared_p_317.circle((shared_x_318 - 0.25),(shared_y_319 - 0.25),1.15,shared_C_323[i32(6.0)],shared_a_324);
shared_p_317.dot((shared_x_318 - 0.7),(shared_y_319 - 0.7),WHITE,shared_a_324);}else if((shared_s_322 >= f64(2.0))){let shared_X_339:f64=Math.floor(shared_x_318);let shared_Y_341:f64=Math.floor(shared_y_319);
shared_p_317.dot(shared_X_339,shared_Y_341,WHITE,shared_a_324);
shared_p_317.dot((shared_X_339 + 1.0),shared_Y_341,shared_C_323[i32(6.0)],shared_a_324);
shared_p_317.dot(shared_X_339,(shared_Y_341 + 1.0),shared_C_323[i32(5.0)],shared_a_324);
shared_p_317.dot((shared_X_339 + 1.0),(shared_Y_341 + 1.0),shared_C_323[i32(4.0)],shared_a_324);}else shared_p_317.dot(shared_x_318,shared_y_319,((shared_sp_326 > f64(160.0))?shared_C_323[i32(6.0)]:shared_C_323[i32(5.0)]),shared_a_324);}
function shared_fn336(shared_u_337:f64=NaN):f64{return (((shared_u_337 < f64(0.45))?shared_C_323[i32(3.0)]:((shared_s_322 > f64(1.0))?shared_C_323[i32(5.0)]:shared_C_323[i32(4.0)])));
return NaN;}
function shared_ring_306(shared_p_352:Writer=changetype<Writer>(0),shared_cx_353:f64=NaN,shared_cy_354:f64=NaN,shared_r_355:f64=NaN,shared_sy_356:f64=NaN,shared_k_357:f64=NaN,shared_C_358:Array<f64>=changetype<Array<f64>>(0),$arg7:Record348=$object2289()):void{const $bind2290:Record348=$arg7;let shared_n_360:f64=(isNaN($bind2290.v_n)?2.0:$bind2290.v_n);let shared_gap_362:f64=(isNaN($bind2290.v_gap)?3.0:$bind2290.v_gap);let shared_half_364:f64=(isNaN($bind2290.v_half)?0.0:$bind2290.v_half);let shared_hot_366:bool=$bind2290.v_hot;let shared_glint_368:f64=(isNaN($bind2290.v_glint)?0.0:$bind2290.v_glint);let shared_seed_370:f64=(isNaN($bind2290.v_seed)?0.0:$bind2290.v_seed);let shared_wob_372:f64=(isNaN($bind2290.v_wob)?0.0:$bind2290.v_wob);if(($logical2291=(shared_k_357 <= f64(0.02)),$logical2291?true:(shared_r_355 < f64(0.5))))return;
{let shared_j_374:f64=0.0;for(;(shared_j_374 < f64(shared_n_360));shared_j_374++){let shared_rr_376:f64=(shared_r_355 - (shared_j_374 * shared_gap_362));
if((shared_rr_376 < f64(0.6)))break;
let shared_kj_378:f64=(shared_k_357 * ((1.0 - (shared_j_374 * 0.42))));let shared_m_380:f64=Math.max(6.0,Math.ceil(((shared_rr_376 * TAU) * 1.3)));let shared_need_382:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_378 * 1.25))));
{let shared_i_384:f64=0.0;for(;(shared_i_384 < f64(shared_m_380));shared_i_384++){let shared_a_386:f64=(((shared_i_384 / shared_m_380)) * TAU);let shared_s_388:f64=sin(shared_a_386);let shared_near_390:bool=(shared_s_388 > f64(0.0));
if(($logical2294=(($logical2292=(shared_half_364 > f64(0.0)),$logical2292?!(shared_near_390):false)),$logical2294?true:(($logical2293=(shared_half_364 < f64(0.0)),$logical2293?shared_near_390:false))))continue;
if((((noise((((shared_a_386 * 4.7) + (shared_seed_370 * 13.1)) + (shared_j_374 * 5.3)),shared_seed_370) * 0.65) + (noise(((shared_a_386 * 11.3) + (shared_seed_370 * 7.7)),(shared_seed_370 + 3.0)) * 0.35)) < f64(shared_need_382)))continue;
let shared_lit_392:f64=((shared_kj_378 * ((shared_near_390?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_386)))));
let shared_c_394:f64=(($logical2296=($logical2295=shared_hot_366,$logical2295?shared_near_390:false),$logical2296?(shared_j_374 == 0.0):false)?WHITE:shared_C_358[i32(((shared_lit_392 > f64(0.7))?6.0:((shared_lit_392 > f64(0.38))?5.0:4.0)))]);let shared_ra_396:f64=(truth(shared_wob_372)?(shared_rr_376 + (shared_wob_372 * noise((((shared_a_386 * 2.6) + (shared_seed_370 * 1.9)) + shared_j_374),(shared_seed_370 + 11.0)))):shared_rr_376);
let shared_x_398:f64=(shared_cx_353 + (cos(shared_a_386) * shared_ra_396));let shared_y_400:f64=(shared_cy_354 + ((shared_s_388 * shared_ra_396) * shared_sy_356));
shared_p_352.dot(shared_x_398,shared_y_400,shared_c_394);
if((shared_j_374 == 0.0))shared_p_352.light(shared_x_398,shared_y_400,shared_C_358[i32(4.0)],(0.3 * shared_lit_392));}}}}
if(($logical2297=(shared_glint_368 > f64(0.0)),$logical2297?(shared_half_364 >= f64(0.0)):false)){let shared_x_402:f64=(shared_cx_353 + (cos(2.05) * shared_r_355));let shared_y_404:f64=(shared_cy_354 + ((sin(2.05) * shared_r_355) * shared_sy_356));
shared_p_352.px(shared_x_402,shared_y_404,WHITE);
shared_p_352.glow(shared_x_402,shared_y_404,(3.0 + (shared_glint_368 * 2.0)),shared_C_358[i32(5.0)],(0.35 * shared_glint_368));}}
function scene_fn426(scene_ph_427:f64=NaN):Array<f64>{return [0.0,(-(52.0) + (sin((scene_ph_427 * TAU)) * 2.0))];
return changetype<Array<f64>>(0);}
function scene_fn435(scene_a_436:f64=NaN,scene_R_437:f64=NaN,scene_ph_438:f64=NaN):f64{let scene_sag_440:f64=(((pow(Math.max(0.0,sin(scene_a_436)),6.0) * 2.2) * smooth(0.1,scene_LET_420,(((((scene_ph_438 * scene_D_412)) % scene_DRIP_418)) / scene_DRIP_418))) * ((((((((scene_ph_438 * scene_D_412)) % scene_DRIP_418)) / scene_DRIP_418) < f64(scene_LET_420))?1.0:0.0)));
return (((scene_R_437 + (sin(((scene_a_436 * 3.0) + ((scene_ph_438 * TAU) * 2.0))) * 0.6)) + (sin(((scene_a_436 * 5.0) - ((scene_ph_438 * TAU) * 3.0))) * 0.35)) + scene_sag_440);
return NaN;}
function scene_motes_406($arg0:f64=NaN,$arg1:f64=NaN):Array<Record1285>{scene_ph_446=$arg0;scene_R_447=$arg1;return $from2300(7.0,scene_fn452);
return changetype<Array<Record1285>>(0);}
function scene_fn452(scene___453:f64=NaN,scene_i_454:f64=NaN):Record1285{let scene_a_456:f64=((((scene_i_454 / 7.0)) * TAU) + ((scene_ph_446 * TAU) * ((truth((scene_i_454 % 2.0))?1.0:-(1.0)))));let scene_r_458:f64=((scene_R_447 + 5.0) + (((scene_i_454 % 3.0)) * 3.0));let scene_tilt_460:f64=(((scene_i_454 - 3.0)) * 0.22);let scene_x_462:f64=(cos(scene_a_456) * scene_r_458);let scene_z_464:f64=sin(scene_a_456);
return $object2301((scene_x_462 * cos(scene_tilt_460)),((scene_x_462 * sin(scene_tilt_460)) + ((scene_z_464 * scene_r_458) * 0.28)),scene_z_464,scene_i_454);
return changetype<Record1285>(0);}
function scene_drawBack_408(scene_p_470:Writer=changetype<Writer>(0),scene_t_471:f64=NaN,scene_o_472:Record610=changetype<Record610>(0)):void{scene_C_474=fit(scene_o_472.v_palette,8.0);let scene_ph_476:f64=(scene_t_471 / scene_D_412);let scene_R_478:f64=scene_o_472.v_radius;const $bind2302:Array<f64>=scene_center_422(scene_ph_476);scene_cx_481=$bind2302[0];let scene_cy_483:f64=$bind2302[1];
scene_p_470.glow(scene_cx_481,0.0,22.0,scene_C_474[i32(5.0)],0.32);
scene_p_470.shade((scene_cx_481 - 9.0),-(2.0),(scene_cx_481 + 9.0),2.0,scene_fn489);
{const $items2303=scene_motes_406(scene_ph_476,scene_R_478);for(let $i2304:i32=0;$i2304<$items2303.length;$i2304++){let scene_m_496:Record1285=$items2303[$i2304];if((scene_m_496.v_z < f64(0.0)))scene_p_470.px((scene_cx_481 + scene_m_496.v_x),(scene_cy_483 + scene_m_496.v_y),scene_C_474[i32(4.0)]);}}
scene_p_470.glow(scene_cx_481,scene_cy_483,(scene_R_478 * 3.2),scene_C_474[i32(4.0)],(0.3 + (0.05 * sin(((scene_ph_476 * TAU) * 2.0)))));}
function scene_fn489(scene_x_490:f64=NaN,scene_y_491:f64=NaN,scene_out_492:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_494:f64=((pow(((scene_x_490 - scene_cx_481)),2.0) / 64.0) + (pow(((scene_y_491 * 2.5)),2.0) / 9.0));
if((scene_d_494 > f64(1.0)))return NaN;
(scene_out_492.c = ((scene_d_494 < f64(0.25))?WHITE:((scene_d_494 < f64(0.6))?scene_C_474[i32(6.0)]:scene_C_474[i32(5.0)])));
(scene_out_492.a = (1.2 - scene_d_494));
return NaN;}
function scene_draw_410($arg0:Writer=changetype<Writer>(0),scene_t_503:f64=NaN,scene_o_504:Record610=changetype<Record610>(0)):void{scene_p_502=$arg0;scene_C_506=fit(scene_o_504.v_palette,8.0);scene_ph_508=(scene_t_503 / scene_D_412);scene_R_510=scene_o_504.v_radius;const $bind2305:Array<f64>=scene_center_422(scene_ph_508);scene_cx_513=$bind2305[0];scene_cy_515=$bind2305[1];let scene_T_517:f64=(scene_ph_508 * TAU);
scene_p_502.shade(((scene_cx_513 - scene_R_510) - 4.0),((scene_cy_515 - scene_R_510) - 4.0),((scene_cx_513 + scene_R_510) + 4.0),((scene_cy_515 + scene_R_510) + 6.0),scene_fn523);
{let scene_k_544:f64=0.0;for(;(scene_k_544 < f64(3.0));scene_k_544++){let scene_rr_546:f64=(scene_R_510 * ((0.38 + (0.2 * scene_k_544))));let scene_tilt_548:f64=(-(0.5) + (scene_k_544 * 0.35));let scene_spin_550:f64=((scene_T_517 * ((truth((scene_k_544 % 2.0))?-(2.0):3.0))) + (scene_k_544 * 2.0));
{let scene_s_552:f64=0.0;for(;(scene_s_552 < f64(1.0));(scene_s_552 += 0.012)){let scene_a_554:f64=(scene_spin_550 + (scene_s_552 * TAU));let scene_x_556:f64=(cos(scene_a_554) * scene_rr_546);let scene_z_558:f64=sin(scene_a_554);let scene_y_560:f64=(((scene_x_556 * sin(scene_tilt_548)) * 0.6) + ((scene_z_558 * scene_rr_546) * 0.62));let scene_dash_562:f64=((((scene_s_552 * 3.0) + (scene_k_544 * 0.3))) % 1.0);
if((scene_dash_562 > f64(0.62)))continue;
scene_p_502.px((scene_cx_513 + (scene_x_556 * cos(scene_tilt_548))),(scene_cy_515 + scene_y_560),((scene_z_558 > f64(0.0))?(((scene_dash_562 < f64(0.1))?WHITE:((scene_dash_562 < f64(0.4))?scene_C_506[i32(6.0)]:scene_C_506[i32(5.0)]))):scene_C_506[i32(3.0)]));}}}}
$cycle2306(scene_t_503,scene_D_412,8.0,scene_o_504.v_seed,scene_fn566,scene_fn573);
scene_p_502.arcColor(scene_cx_513,scene_cy_515,(scene_R_510 * 0.74),1.8,(Math.PI * 1.12),(Math.PI * 1.4),scene_fn587);
scene_p_502.px((scene_cx_513 - (scene_R_510 * 0.45)),(scene_cy_515 - (scene_R_510 * 0.62)),WHITE);
scene_p_502.px((scene_cx_513 + (scene_R_510 * 0.48)),(scene_cy_515 + (scene_R_510 * 0.5)),scene_C_506[i32(6.0)]);
scene_p_502.px(((scene_cx_513 + (scene_R_510 * 0.48)) + 1.0),(scene_cy_515 + (scene_R_510 * 0.5)),scene_C_506[i32(5.0)]);
{const $items2307=scene_motes_406(scene_ph_508,scene_R_510);for(let $i2308:i32=0;$i2308<$items2307.length;$i2308++){let scene_m_591:Record1285=$items2307[$i2308];if((scene_m_591.v_z >= f64(0.0))){scene_p_502.px((scene_cx_513 + scene_m_591.v_x),(scene_cy_515 + scene_m_591.v_y),WHITE);
scene_p_502.px(((scene_cx_513 + scene_m_591.v_x) - ((truth((scene_m_591.v_i % 2.0))?-(1.0):1.0))),(scene_cy_515 + scene_m_591.v_y),scene_C_506[i32(5.0)]);
scene_p_502.glow((scene_cx_513 + scene_m_591.v_x),(scene_cy_515 + scene_m_591.v_y),4.0,scene_C_506[i32(5.0)],0.35);}}}
let scene_dt_593:f64=(((scene_t_503 % scene_DRIP_418)) / scene_DRIP_418);let scene_fall_595:f64=(((scene_t_503 % scene_DRIP_418)) - (scene_DRIP_418 * scene_LET_420));let scene_y0_597:f64=((scene_cy_515 + scene_R_510) + 3.0);let scene_land_599:f64=Math.sqrt((((2.0 * -(scene_y0_597))) / scene_G_416));
if(($logical2309=(scene_fall_595 < f64(0.0)),$logical2309?(scene_dt_593 > f64(0.2)):false)){let scene_s_601:f64=smooth(0.2,scene_LET_420,scene_dt_593);
scene_p_502.circle(scene_cx_513,(((scene_cy_515 + scene_R_510) + 1.0) + (scene_s_601 * 1.5)),(0.8 + (scene_s_601 * 1.2)),scene_C_506[i32(5.0)]);
scene_p_502.px((scene_cx_513 - 0.5),((scene_cy_515 + scene_R_510) + (scene_s_601 * 1.5)),scene_C_506[i32(6.0)]);}else if(($logical2310=(scene_fall_595 >= f64(0.0)),$logical2310?(scene_fall_595 < f64(scene_land_599)):false))shared_bead_304(scene_p_502,scene_cx_513,(scene_y0_597 + (((0.5 * scene_G_416) * scene_fall_595) * scene_fall_595)),0.0,(scene_G_416 * scene_fall_595),2.0,scene_C_506,1.0);else if((scene_fall_595 >= f64(scene_land_599))){let scene_since_603:f64=(scene_fall_595 - scene_land_599);
if((scene_since_603 < f64(0.08)))scene_p_502.px(scene_cx_513,0.0,WHITE);
shared_ring_306(scene_p_502,scene_cx_513,0.0,(1.5 + (scene_since_603 * 18.0)),scene_SY_414,(1.1 * ((1.0 - (scene_since_603 / 0.4)))),scene_C_506,$object2311(1.0,1.0,3.0,(scene_since_603 < f64(0.05))));}
let scene_fx_605:f64=(scene_cx_513 + (scene_R_510 * 0.36));let scene_fy_607:f64=(scene_cy_515 + (scene_R_510 * 0.4));let scene_pulse_609:f64=(0.8 + (0.2 * sin((scene_T_517 * 4.0))));
scene_p_502.circle(scene_fx_605,scene_fy_607,1.6,scene_C_506[i32(6.0)]);
scene_p_502.px(scene_fx_605,scene_fy_607,WHITE);
scene_p_502.glow(scene_fx_605,scene_fy_607,9.0,scene_C_506[i32(5.0)],(0.45 * scene_pulse_609));
scene_p_502.glow(scene_cx_513,scene_cy_515,(scene_R_510 * 1.4),scene_C_506[i32(5.0)],0.22);
scene_p_502.glow((scene_cx_513 - (scene_R_510 * 0.4)),(scene_cy_515 - (scene_R_510 * 0.5)),6.0,WHITE,0.25);}
function scene_fn523(scene_x_524:f64=NaN,scene_y_525:f64=NaN,scene_out_526:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_528:f64=(scene_x_524 - scene_cx_513);let scene_dy_530:f64=(scene_y_525 - scene_cy_515);let scene_d_532:f64=hypot(scene_dx_528,scene_dy_530);let scene_a_534:f64=atan2(scene_dy_530,scene_dx_528);let scene_r_536:f64=scene_skin_429(scene_a_534,scene_R_510,scene_ph_508);
if((scene_d_532 > f64(scene_r_536)))return NaN;
let scene_q_538:f64=(scene_d_532 / scene_r_536);let scene_lit_540:f64=((((-(scene_dx_528) - scene_dy_530)) / Math.SQRT2) / Math.max(0.5,scene_d_532));
if((scene_q_538 > f64(0.9))){(scene_out_526.c = ((scene_lit_540 > f64(0.35))?WHITE:((scene_lit_540 > f64(-(0.2)))?scene_C_506[i32(5.0)]:scene_C_506[i32(3.0)])));
return NaN;}
let scene_gather_542:f64=(Math.max(0.0,((((scene_dx_528 + scene_dy_530)) / Math.SQRT2) / scene_r_536)) * scene_q_538);
scene_p_502.blend(scene_x_524,scene_y_525,((scene_gather_542 > f64(0.45))?scene_C_506[i32(4.0)]:((scene_gather_542 > f64(0.25))?scene_C_506[i32(3.0)]:((scene_q_538 > f64(0.7))?scene_C_506[i32(2.0)]:scene_C_506[i32(1.0)]))),((scene_gather_542 > f64(0.25))?0.7:(0.35 + (0.3 * scene_q_538))));
return NaN;}
function scene_fn566(scene_g_567:Rng=changetype<Rng>(0)):f64{return scene_g_567.range(1.0,1.8);
return NaN;}
function scene_fn573(scene_age_574:f64=NaN,scene_life_575:f64=NaN,scene_r_576:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_578:f64=(scene_age_574 / scene_life_575);let scene_x_580:f64=((scene_r_576.range(-(0.5),0.5) * scene_R_510) + (sin(((scene_age_574 * 4.0) + scene_r_576.range(0.0,TAU))) * 1.5));let scene_y_582:f64=((scene_R_510 * 0.6) - ((scene_k_578 * scene_R_510) * 1.2));
if((hypot(scene_x_580,scene_y_582) > f64((scene_R_510 * 0.8))))return;
scene_p_502.px((scene_cx_513 + scene_x_580),(scene_cy_515 + scene_y_582),((scene_k_578 < f64(0.8))?scene_C_506[i32(6.0)]:WHITE));
if((scene_r_576.next() < f64(0.35)))scene_p_502.px(((scene_cx_513 + scene_x_580) + 1.0),(scene_cy_515 + scene_y_582),scene_C_506[i32(5.0)]);}
function scene_fn587(scene_u_588:f64=NaN,scene_v_589:f64=NaN):f64{return ((($logical2313=($logical2312=(scene_u_588 > f64(0.25)),$logical2312?(scene_u_588 < f64(0.75)):false),$logical2313?(scene_v_589 > f64(0.4)):false)?WHITE:scene_C_506[i32(6.0)]));
return NaN;}
let scene_D_412:f64=3.0;let scene_SY_414:f64=0.3;let scene_G_416:f64=700.0;let scene_DRIP_418:f64=1.5;let scene_LET_420:f64=0.5;
let scene_center_422:((a0:f64)=>Array<f64>)=scene_fn426;
let scene_skin_429:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn435;
function $object2289():Record348{const r=new Record348();return r;}
function $object2298(a0:f64):Record1230{const r=new Record1230();r.v_length=a0;return r;}
function $from2300(n:f64,cb:((a0:f64,a1:f64)=>Record1285)):Array<Record1285>{const out=new Array<Record1285>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object2301(a0:f64,a1:f64,a2:f64,a3:f64):Record1285{const r=new Record1285();r.v_x=a0;r.v_y=a1;r.v_z=a2;r.v_i=a3;return r;}
function $cycle2306(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object2311(a0:f64,a1:f64,a2:f64,a3:bool):Record348{const r=new Record348();r.v_n=a0;r.v_half=a1;r.v_seed=a2;r.v_hot=a3;return r;}

export function drawNative(time:f64):void{const o=new Record610();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_radius=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_408(canvas,time%3,o);scene_draw_410(canvas,time%3,o);}
