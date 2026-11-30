// Native port of water/drip; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record350{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record574{v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_source:bool=false;v_seed:f64=NaN;}
let $logical2320:f64=NaN;
let $logical2323:bool=false;
let $logical2324:bool=false;
let $logical2325:bool=false;
let $logical2326:bool=false;
let $logical2327:bool=false;
let $logical2328:bool=false;
let $logical2329:bool=false;
let $logical2331:bool=false;
let $logical2332:bool=false;
let $logical2333:bool=false;
let $logical2334:bool=false;
let $logical2335:bool=false;
let $logical2336:bool=false;
let $logical2339:bool=false;
let $logical2344:bool=false;
let $logical2345:bool=false;
let $logical2347:bool=false;
let $logical2348:bool=false;
let $logical2349:bool=false;
let scene_C_525:Array<f64>=changetype<Array<f64>>(0);
let scene_top_439:f64=NaN;
let scene_ST_437:Array<f64>=changetype<Array<f64>>(0);
let scene_H_435:f64=NaN;
let shared_C_325:Array<f64>=changetype<Array<f64>>(0);
let shared_s_324:f64=NaN;
function shared_bead_304(shared_p_319:Writer=changetype<Writer>(0),shared_x_320:f64=NaN,shared_y_321:f64=NaN,shared_vx_322:f64=NaN,shared_vy_323:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_326:f64=1.0):void{shared_s_324=$arg5;shared_C_325=$arg6;let shared_sp_328:f64=($logical2320=hypot(shared_vx_322,shared_vy_323),truth($logical2320)?$logical2320:1.0);let shared_ux_330:f64=(shared_vx_322 / shared_sp_328);let shared_uy_332:f64=(shared_vy_323 / shared_sp_328);let shared_tail_334:f64=Math.min(5.0,(shared_sp_328 * 0.011));
if((shared_tail_334 >= f64(1.0)))shared_p_319.lineFn((shared_x_320 - (shared_ux_330 * ((shared_tail_334 + 1.0)))),(shared_y_321 - (shared_uy_332 * ((shared_tail_334 + 1.0)))),(shared_x_320 - (shared_ux_330 * 1.2)),(shared_y_321 - (shared_uy_332 * 1.2)),shared_fn338,shared_a_326);
if((shared_s_324 >= f64(3.0))){shared_p_319.circle(shared_x_320,shared_y_321,1.75,shared_C_325[i32(4.0)],shared_a_326);
shared_p_319.circle((shared_x_320 - 0.25),(shared_y_321 - 0.25),1.15,shared_C_325[i32(6.0)],shared_a_326);
shared_p_319.dot((shared_x_320 - 0.7),(shared_y_321 - 0.7),WHITE,shared_a_326);}else if((shared_s_324 >= f64(2.0))){let shared_X_341:f64=Math.floor(shared_x_320);let shared_Y_343:f64=Math.floor(shared_y_321);
shared_p_319.dot(shared_X_341,shared_Y_343,WHITE,shared_a_326);
shared_p_319.dot((shared_X_341 + 1.0),shared_Y_343,shared_C_325[i32(6.0)],shared_a_326);
shared_p_319.dot(shared_X_341,(shared_Y_343 + 1.0),shared_C_325[i32(5.0)],shared_a_326);
shared_p_319.dot((shared_X_341 + 1.0),(shared_Y_343 + 1.0),shared_C_325[i32(4.0)],shared_a_326);}else shared_p_319.dot(shared_x_320,shared_y_321,((shared_sp_328 > f64(160.0))?shared_C_325[i32(6.0)]:shared_C_325[i32(5.0)]),shared_a_326);}
function shared_fn338(shared_u_339:f64=NaN):f64{return (((shared_u_339 < f64(0.45))?shared_C_325[i32(3.0)]:((shared_s_324 > f64(1.0))?shared_C_325[i32(5.0)]:shared_C_325[i32(4.0)])));
return NaN;}
function shared_ring_306(shared_p_354:Writer=changetype<Writer>(0),shared_cx_355:f64=NaN,shared_cy_356:f64=NaN,shared_r_357:f64=NaN,shared_sy_358:f64=NaN,shared_k_359:f64=NaN,shared_C_360:Array<f64>=changetype<Array<f64>>(0),$arg7:Record350=$object2321()):void{const $bind2322:Record350=$arg7;let shared_n_362:f64=(isNaN($bind2322.v_n)?2.0:$bind2322.v_n);let shared_gap_364:f64=(isNaN($bind2322.v_gap)?3.0:$bind2322.v_gap);let shared_half_366:f64=(isNaN($bind2322.v_half)?0.0:$bind2322.v_half);let shared_hot_368:bool=$bind2322.v_hot;let shared_glint_370:f64=(isNaN($bind2322.v_glint)?0.0:$bind2322.v_glint);let shared_seed_372:f64=(isNaN($bind2322.v_seed)?0.0:$bind2322.v_seed);let shared_wob_374:f64=(isNaN($bind2322.v_wob)?0.0:$bind2322.v_wob);if(($logical2323=(shared_k_359 <= f64(0.02)),$logical2323?true:(shared_r_357 < f64(0.5))))return;
{let shared_j_376:f64=0.0;for(;(shared_j_376 < f64(shared_n_362));shared_j_376++){let shared_rr_378:f64=(shared_r_357 - (shared_j_376 * shared_gap_364));
if((shared_rr_378 < f64(0.6)))break;
let shared_kj_380:f64=(shared_k_359 * ((1.0 - (shared_j_376 * 0.42))));let shared_m_382:f64=Math.max(6.0,Math.ceil(((shared_rr_378 * TAU) * 1.3)));let shared_need_384:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_380 * 1.25))));
{let shared_i_386:f64=0.0;for(;(shared_i_386 < f64(shared_m_382));shared_i_386++){let shared_a_388:f64=(((shared_i_386 / shared_m_382)) * TAU);let shared_s_390:f64=sin(shared_a_388);let shared_near_392:bool=(shared_s_390 > f64(0.0));
if(($logical2326=(($logical2324=(shared_half_366 > f64(0.0)),$logical2324?!(shared_near_392):false)),$logical2326?true:(($logical2325=(shared_half_366 < f64(0.0)),$logical2325?shared_near_392:false))))continue;
if((((noise((((shared_a_388 * 4.7) + (shared_seed_372 * 13.1)) + (shared_j_376 * 5.3)),shared_seed_372) * 0.65) + (noise(((shared_a_388 * 11.3) + (shared_seed_372 * 7.7)),(shared_seed_372 + 3.0)) * 0.35)) < f64(shared_need_384)))continue;
let shared_lit_394:f64=((shared_kj_380 * ((shared_near_392?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_388)))));
let shared_c_396:f64=(($logical2328=($logical2327=shared_hot_368,$logical2327?shared_near_392:false),$logical2328?(shared_j_376 == 0.0):false)?WHITE:shared_C_360[i32(((shared_lit_394 > f64(0.7))?6.0:((shared_lit_394 > f64(0.38))?5.0:4.0)))]);let shared_ra_398:f64=(truth(shared_wob_374)?(shared_rr_378 + (shared_wob_374 * noise((((shared_a_388 * 2.6) + (shared_seed_372 * 1.9)) + shared_j_376),(shared_seed_372 + 11.0)))):shared_rr_378);
let shared_x_400:f64=(shared_cx_355 + (cos(shared_a_388) * shared_ra_398));let shared_y_402:f64=(shared_cy_356 + ((shared_s_390 * shared_ra_398) * shared_sy_358));
shared_p_354.dot(shared_x_400,shared_y_402,shared_c_396);
if((shared_j_376 == 0.0))shared_p_354.light(shared_x_400,shared_y_402,shared_C_360[i32(4.0)],(0.3 * shared_lit_394));}}}}
if(($logical2329=(shared_glint_370 > f64(0.0)),$logical2329?(shared_half_366 >= f64(0.0)):false)){let shared_x_404:f64=(shared_cx_355 + (cos(2.05) * shared_r_357));let shared_y_406:f64=(shared_cy_356 + ((sin(2.05) * shared_r_357) * shared_sy_358));
shared_p_354.px(shared_x_404,shared_y_406,WHITE);
shared_p_354.glow(shared_x_404,shared_y_406,(3.0 + (shared_glint_370 * 2.0)),shared_C_360[i32(5.0)],(0.35 * shared_glint_370));}}
function shared_fn411():Array<f64>{return $array2330(shared_ROCK_308,hex);
return changetype<Array<f64>>(0);}
function scene_dripstone_413(scene_p_434:Writer=changetype<Writer>(0),$arg1:f64=NaN):void{scene_H_435=$arg1;scene_ST_437=shared_rock_408();scene_top_439=(-(scene_H_435) - 14.0);
scene_p_434.shade(-(24.0),scene_top_439,22.0,(-(scene_H_435) + 0.5),scene_fn445);
{let scene_y_464:f64=(-(scene_H_435) - 7.0);for(;(scene_y_464 < f64(-(scene_H_435)));scene_y_464++)scene_p_434.px(-(1.0),scene_y_464,((scene_y_464 > f64((-(scene_H_435) - 3.0)))?scene_C_WET_466[i32(1.0)]:scene_C_WET_466[i32(0.0)]));}
scene_p_434.px(-(1.0),(-(scene_H_435) - 2.0),WHITE);}
function scene_fn445(scene_x_446:f64=NaN,scene_y_447:f64=NaN,scene_out_448:PaintValue=changetype<PaintValue>(0)):f64{let scene_under_450:f64=((((scene_top_439 + 7.0) + (sin((scene_x_446 * 0.45)) * 1.2)) + (sin(((scene_x_446 * 1.3) + 1.0)) * 0.6)) - (Math.abs((scene_x_446 + 4.0)) * 0.12));let scene_cone_452:f64=(-(scene_H_435) - (Math.abs(scene_x_446) * 1.25));
let scene_bottom_454:f64=Math.max(scene_under_450,Math.min(scene_cone_452,-(scene_H_435)));let scene_span_456:f64=((scene_x_446 < f64(0.0))?24.0:22.0);
if(($logical2331=(scene_y_447 > f64(scene_bottom_454)),$logical2331?true:(Math.abs(scene_x_446) > f64((scene_span_456 - (Math.max(0.0,((scene_top_439 + 3.0) - scene_y_447)) * 4.0))))))return NaN;
let scene_rim_458:bool=($logical2332=(scene_y_447 > f64((scene_bottom_454 - 1.0))),$logical2332?true:(Math.abs(scene_x_446) > f64((scene_span_456 - 1.0))));let scene_lx_460:f64=(((scene_x_446 + 24.0)) / 46.0);let scene_v_462:f64=(((scene_y_447 - scene_top_439)) / 14.0);
(scene_out_448.c = (scene_rim_458?scene_ST_437[i32(0.0)]:((scene_v_462 < f64(0.25))?scene_ST_437[i32(1.0)]:(($logical2333=(scene_y_447 > f64(scene_under_450)),$logical2333?(Math.abs(scene_x_446) < f64(6.0)):false)?(((scene_x_446 < f64(0.0))?scene_ST_437[i32(4.0)]:scene_ST_437[i32(2.0)])):((scene_lx_460 < f64(0.3))?scene_ST_437[i32(4.0)]:((scene_lx_460 < f64(0.62))?scene_ST_437[i32(3.0)]:scene_ST_437[i32(2.0)]))))));
if(($logical2336=($logical2335=($logical2334=!(scene_rim_458),$logical2334?(Math.abs(((scene_x_446 - 9.0) - (((scene_y_447 - scene_top_439)) * 0.4))) < f64(0.5)):false),$logical2335?(scene_v_462 > f64(0.3)):false),$logical2336?(scene_v_462 < f64(0.7)):false))(scene_out_448.c = scene_ST_437[i32(0.0)]);
return NaN;}
function scene_puddle_415(scene_p_471:Writer=changetype<Writer>(0),scene_C_472:Array<f64>=changetype<Array<f64>>(0)):void{let scene_ry_474:f64=(scene_PRX_429 * scene_SY_423);
{let scene_Y_476:f64=Math.floor(-(scene_ry_474));for(;(scene_Y_476 < f64(scene_ry_474));scene_Y_476++){let scene_X_478:f64=-(scene_PRX_429);for(;(scene_X_478 < f64(scene_PRX_429));scene_X_478++){let scene_x_480:f64=(scene_X_478 + 0.5);let scene_y_482:f64=(scene_Y_476 + 0.5);let scene_d_484:f64=(pow(((scene_x_480 / scene_PRX_429)),2.0) + pow(((scene_y_482 / scene_ry_474)),2.0));
if((scene_d_484 > f64(1.0)))continue;
scene_p_471.blend(scene_x_480,scene_y_482,scene_C_472[i32(1.0)],(0.72 * Math.min(1.0,(((1.0 - scene_d_484)) * 5.0))));}}}
{let scene_X_486:f64=(-(scene_PRX_429) + 3.0);for(;(scene_X_486 < f64((scene_PRX_429 - 3.0)));scene_X_486++){let scene_x_488:f64=(scene_X_486 + 0.5);let scene_y_490:f64=(-(Math.sqrt((1.0 - pow(((scene_x_488 / scene_PRX_429)),2.0)))) * scene_ry_474);
scene_p_471.dot(scene_x_488,(scene_y_490 + 0.5),((Math.abs(scene_x_488) < f64((scene_PRX_429 * 0.5)))?scene_C_472[i32(4.0)]:scene_C_472[i32(3.0)]),0.95);}}}
function scene_drawBack_417(scene_p_496:Writer=changetype<Writer>(0),scene_t_497:f64=NaN,scene_o_498:Record574=changetype<Record574>(0)):void{let scene_C_500:Array<f64>=fit(scene_o_498.v_palette,8.0);
scene_puddle_415(scene_p_496,scene_C_500);
let scene_u_502:f64=(scene_t_497 - scene_landAt_506(scene_o_498.v_height));
if((scene_u_502 >= f64(0.0)))shared_ring_306(scene_p_496,0.0,0.0,(2.0 + (17.0 * ease_outCubic((scene_u_502 / 0.75)))),scene_SY_423,(1.1 * ((1.0 - (scene_u_502 / 0.75)))),scene_C_500,$object2337(2.0,2.5,-(1.0),1.0,0.4));
let scene_v_504:f64=(((scene_t_497 - scene_landAt_506(scene_o_498.v_height)) - scene_REBOUND_513) - scene_BACK_515);
if((scene_v_504 >= f64(0.0)))shared_ring_306(scene_p_496,0.0,0.0,(1.5 + (9.0 * ease_outCubic((scene_v_504 / 0.5)))),scene_SY_423,(0.9 * ((1.0 - (scene_v_504 / 0.5)))),scene_C_500,$object2338(1.0,-(1.0),2.0));}
function scene_fn510(scene_H_511:f64=NaN):f64{return (scene_LET_427 + Math.sqrt((((2.0 * scene_H_511)) / scene_G_425)));
return NaN;}
function scene_draw_419(scene_p_521:Writer=changetype<Writer>(0),scene_t_522:f64=NaN,scene_o_523:Record574=changetype<Record574>(0)):void{scene_C_525=fit(scene_o_523.v_palette,8.0);let scene_H_527:f64=scene_o_523.v_height;let scene_land_529:f64=scene_landAt_506(scene_H_527);
if(scene_o_523.v_source)scene_dripstone_413(scene_p_521,scene_H_527);
if((scene_t_522 < f64(scene_LET_427))){let scene_k_531:f64=(scene_t_522 / scene_LET_427);let scene_r_533:f64=(0.7 + (2.3 * ease_inQuad(scene_k_531)));let scene_wob_535:f64=((0.15 * sin((scene_t_522 * 26.0))) * scene_k_531);let scene_neck_537:f64=(smooth(0.82,1.0,scene_k_531) * 2.5);
let scene_cy_539:f64=((-(scene_H_527) + scene_r_533) + scene_neck_537);
if((scene_neck_537 > f64(0.2)))scene_p_521.line(0.0,-(scene_H_527),0.0,(scene_cy_539 - scene_r_533),scene_C_525[i32(5.0)]);
scene_p_521.ellipseColor(0.0,scene_cy_539,(scene_r_533 * ((1.0 - scene_wob_535))),((scene_r_533 * ((1.0 + scene_wob_535))) + (0.3 * scene_k_531)),scene_fn544);
if((scene_r_533 > f64(1.0)))scene_p_521.px((-(scene_r_533) * 0.4),(scene_cy_539 - (scene_r_533 * 0.45)),WHITE);
scene_p_521.glow(0.0,scene_cy_539,(4.0 + (scene_r_533 * 2.0)),scene_C_525[i32(5.0)],(0.14 + (0.14 * scene_k_531)));}else {let scene_s_548:f64=(((scene_t_522 - scene_LET_427)) / 0.15);
if((scene_s_548 < f64(1.0)))scene_p_521.ellipse(0.0,(-(scene_H_527) + 0.8),(1.2 * ((1.0 - (scene_s_548 * 0.6)))),(1.0 + (sin((scene_s_548 * Math.PI)) * 0.8)),scene_C_525[i32(4.0)]);}
let scene_f_550:f64=(scene_t_522 - scene_LET_427);
if(($logical2339=(scene_f_550 > f64(0.0)),$logical2339?(scene_t_522 < f64(scene_land_529)):false)){let scene_y_552:f64=((-(scene_H_527) + 3.0) + (((0.5 * scene_G_425) * scene_f_550) * scene_f_550));let scene_vy_554:f64=(scene_G_425 * scene_f_550);
shared_bead_304(scene_p_521,0.0,scene_y_552,0.0,scene_vy_554,3.0,scene_C_525,1.0);
scene_p_521.glow(0.0,scene_y_552,6.0,scene_C_525[i32(5.0)],0.2);}
let scene_u_556:f64=(scene_t_522 - scene_land_529);
if((scene_u_556 >= f64(0.0))){shared_ring_306(scene_p_521,0.0,0.0,(2.0 + (17.0 * ease_outCubic((scene_u_556 / 0.75)))),scene_SY_423,(1.1 * ((1.0 - (scene_u_556 / 0.75)))),scene_C_525,$object2340(2.0,2.5,1.0,(scene_u_556 < f64(0.08)),1.0,0.4,((scene_u_556 < f64(0.5))?(1.0 - (scene_u_556 * 2.0)):0.0)));
if((scene_u_556 < f64(0.06))){scene_p_521.px(0.0,0.0,WHITE);
scene_p_521.px(-(1.0),0.0,scene_C_525[i32(6.0)]);
scene_p_521.px(1.0,0.0,scene_C_525[i32(6.0)]);
scene_p_521.glow(0.0,-(1.0),10.0,scene_C_525[i32(5.0)],(0.5 * ((1.0 - (scene_u_556 / 0.06)))));}
{const $items2341=[[-(26.0),70.0],[24.0,64.0],[-(6.0),90.0]];for(let $i2342:i32=0;$i2342<$items2341.length;$i2342++){const $bind2343:Array<f64>=$items2341[$i2342];let scene_vx_559:f64=$bind2343[0];let scene_vh_561:f64=$bind2343[1];{let scene_h_563:f64=((scene_vh_561 * scene_u_556) - (((0.5 * scene_G_425) * scene_u_556) * scene_u_556));
if(($logical2344=(scene_h_563 > f64(0.0)),$logical2344?(scene_u_556 < f64(0.3)):false))scene_p_521.px((scene_vx_559 * scene_u_556),-(scene_h_563),((scene_u_556 < f64(0.1))?WHITE:scene_C_525[i32(6.0)]));}}}
let scene_r_565:f64=(scene_u_556 - scene_REBOUND_513);let scene_h_567:f64=((52.0 * scene_r_565) - (((((0.5 * scene_G_425) * 0.5) * scene_r_565) * scene_r_565) * 2.0));
if(($logical2345=(scene_r_565 > f64(0.0)),$logical2345?(scene_h_567 > f64(0.0)):false)){scene_p_521.line(0.0,-(1.0),0.0,(-(scene_h_567) + 1.0),scene_C_525[i32(5.0)]);
scene_p_521.circle(0.0,-(scene_h_567),1.1,scene_C_525[i32(6.0)]);
scene_p_521.px(0.0,(-(scene_h_567) - 1.0),WHITE);}
let scene_v_569:f64=((scene_u_556 - scene_REBOUND_513) - scene_BACK_515);
if((scene_v_569 >= f64(0.0)))shared_ring_306(scene_p_521,0.0,0.0,(1.5 + (9.0 * ease_outCubic((scene_v_569 / 0.5)))),scene_SY_423,(0.9 * ((1.0 - (scene_v_569 / 0.5)))),scene_C_525,$object2346(1.0,1.0,2.0,(scene_v_569 < f64(0.06))));
scene_p_521.glow(0.0,0.0,18.0,scene_C_525[i32(4.0)],(0.22 * ((1.0 - clamp((scene_u_556 / 0.6))))));}
let scene_sh_571:f64=((sin((scene_t_522 * 20.0)) > f64(0.0))?0.0:1.0);
scene_p_521.px((-(1.0) + scene_sh_571),2.0,scene_C_525[i32(4.0)]);
if(($logical2347=(scene_f_550 > f64(0.0)),$logical2347?(scene_t_522 < f64(scene_land_529)):false)){let scene_ry_573:f64=(2.0 + ((((0.5 * scene_G_425) * scene_f_550) * scene_f_550) * 0.04));
scene_p_521.px(scene_sh_571,Math.min(4.0,scene_ry_573),scene_C_525[i32(5.0)]);}
scene_p_521.glow(0.0,(-(scene_H_527) + 2.0),8.0,scene_C_525[i32(5.0)],0.16);
scene_p_521.glow(0.0,0.0,26.0,scene_C_525[i32(3.0)],0.14);}
function scene_fn544(scene_d_545:f64=NaN,scene_a_546:f64=NaN):f64{return (((scene_d_545 > f64(0.72))?((($logical2348=(cos(scene_a_546) < f64(0.0)),$logical2348?(sin(scene_a_546) < f64(0.3)):false)?scene_C_525[i32(5.0)]:scene_C_525[i32(3.0)])):(($logical2349=(scene_d_545 < f64(0.35)),$logical2349?(cos(scene_a_546) > f64(0.0)):false)?scene_C_525[i32(6.0)]:scene_C_525[i32(4.0)])));
return NaN;}
let shared_ROCK_308:Array<f64>=[4279833108.0,4281016098.0,4282331188.0,4283974986.0,4285816677.0,4288185482.0];
let shared_rock_408:(()=>Array<f64>)=shared_fn411;
let scene_D_421:f64=1.6;let scene_SY_423:f64=0.28;let scene_G_425:f64=760.0;let scene_LET_427:f64=0.78;let scene_PRX_429:f64=20.0;
let scene_C_WET_466:Array<f64>=[4286999133.0,4292261535.0];
let scene_landAt_506:((a0:f64)=>f64)=scene_fn510;
let scene_REBOUND_513:f64=0.06;let scene_BACK_515:f64=0.2;
function $object2321():Record350{const r=new Record350();return r;}
function $array2330(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2337(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record350{const r=new Record350();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_seed=a3;r.v_wob=a4;return r;}
function $object2338(a0:f64,a1:f64,a2:f64):Record350{const r=new Record350();r.v_n=a0;r.v_half=a1;r.v_seed=a2;return r;}
function $object2340(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64,a5:f64,a6:f64):Record350{const r=new Record350();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_seed=a4;r.v_wob=a5;r.v_glint=a6;return r;}
function $object2346(a0:f64,a1:f64,a2:f64,a3:bool):Record350{const r=new Record350();r.v_n=a0;r.v_half=a1;r.v_seed=a2;r.v_hot=a3;return r;}

export function drawNative(time:f64):void{const o=new Record574();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_height=PARAM[6];o.v_source=PARAM[7]!=0;o.v_seed=PARAM[1];scene_drawBack_417(canvas,time%1.6,o);scene_draw_419(canvas,time%1.6,o);}
