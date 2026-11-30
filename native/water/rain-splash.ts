// Native port of water/rain-splash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record348{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record1242{v_length:f64=NaN;}
class Record1449{v_x:f64=NaN;v_R:f64=NaN;v_z:f64=NaN;v_a:f64=NaN;v_k:f64=NaN;v_t0:f64=NaN;v_H:f64=NaN;v_J:f64=NaN;v_spin:f64=NaN;v_i:f64=NaN;}
class Record715{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
let $logical2963:f64=NaN;
let $logical2966:bool=false;
let $logical2967:bool=false;
let $logical2968:bool=false;
let $logical2969:bool=false;
let $logical2970:bool=false;
let $logical2971:bool=false;
let $logical2972:bool=false;
let $logical2977:bool=false;
let $logical2980:bool=false;
let $logical2981:bool=false;
let $logical2990:bool=false;
let $logical2995:bool=false;
let $logical2998:bool=false;
let $logical2999:bool=false;
let $logical3001:bool=false;
let $logical3006:bool=false;
let scene_C_637:Array<f64>=changetype<Array<f64>>(0);
let scene_p_633:Writer=changetype<Writer>(0);
let scene_C_590:Array<f64>=changetype<Array<f64>>(0);
let scene_z_544:f64=NaN;
let scene_t_512:f64=NaN;
let scene_S_431:f64=NaN;
let shared_C_323:Array<f64>=changetype<Array<f64>>(0);
let shared_s_322:f64=NaN;
function shared_bead_304(shared_p_317:Writer=changetype<Writer>(0),shared_x_318:f64=NaN,shared_y_319:f64=NaN,shared_vx_320:f64=NaN,shared_vy_321:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_324:f64=1.0):void{shared_s_322=$arg5;shared_C_323=$arg6;let shared_sp_326:f64=($logical2963=hypot(shared_vx_320,shared_vy_321),truth($logical2963)?$logical2963:1.0);let shared_ux_328:f64=(shared_vx_320 / shared_sp_326);let shared_uy_330:f64=(shared_vy_321 / shared_sp_326);let shared_tail_332:f64=Math.min(5.0,(shared_sp_326 * 0.011));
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
function shared_ring_306(shared_p_352:Writer=changetype<Writer>(0),shared_cx_353:f64=NaN,shared_cy_354:f64=NaN,shared_r_355:f64=NaN,shared_sy_356:f64=NaN,shared_k_357:f64=NaN,shared_C_358:Array<f64>=changetype<Array<f64>>(0),$arg7:Record348=$object2964()):void{const $bind2965:Record348=$arg7;let shared_n_360:f64=(isNaN($bind2965.v_n)?2.0:$bind2965.v_n);let shared_gap_362:f64=(isNaN($bind2965.v_gap)?3.0:$bind2965.v_gap);let shared_half_364:f64=(isNaN($bind2965.v_half)?0.0:$bind2965.v_half);let shared_hot_366:bool=$bind2965.v_hot;let shared_glint_368:f64=(isNaN($bind2965.v_glint)?0.0:$bind2965.v_glint);let shared_seed_370:f64=(isNaN($bind2965.v_seed)?0.0:$bind2965.v_seed);let shared_wob_372:f64=(isNaN($bind2965.v_wob)?0.0:$bind2965.v_wob);if(($logical2966=(shared_k_357 <= f64(0.02)),$logical2966?true:(shared_r_355 < f64(0.5))))return;
{let shared_j_374:f64=0.0;for(;(shared_j_374 < f64(shared_n_360));shared_j_374++){let shared_rr_376:f64=(shared_r_355 - (shared_j_374 * shared_gap_362));
if((shared_rr_376 < f64(0.6)))break;
let shared_kj_378:f64=(shared_k_357 * ((1.0 - (shared_j_374 * 0.42))));let shared_m_380:f64=Math.max(6.0,Math.ceil(((shared_rr_376 * TAU) * 1.3)));let shared_need_382:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_378 * 1.25))));
{let shared_i_384:f64=0.0;for(;(shared_i_384 < f64(shared_m_380));shared_i_384++){let shared_a_386:f64=(((shared_i_384 / shared_m_380)) * TAU);let shared_s_388:f64=sin(shared_a_386);let shared_near_390:bool=(shared_s_388 > f64(0.0));
if(($logical2969=(($logical2967=(shared_half_364 > f64(0.0)),$logical2967?!(shared_near_390):false)),$logical2969?true:(($logical2968=(shared_half_364 < f64(0.0)),$logical2968?shared_near_390:false))))continue;
if((((noise((((shared_a_386 * 4.7) + (shared_seed_370 * 13.1)) + (shared_j_374 * 5.3)),shared_seed_370) * 0.65) + (noise(((shared_a_386 * 11.3) + (shared_seed_370 * 7.7)),(shared_seed_370 + 3.0)) * 0.35)) < f64(shared_need_382)))continue;
let shared_lit_392:f64=((shared_kj_378 * ((shared_near_390?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_386)))));
let shared_c_394:f64=(($logical2971=($logical2970=shared_hot_366,$logical2970?shared_near_390:false),$logical2971?(shared_j_374 == 0.0):false)?WHITE:shared_C_358[i32(((shared_lit_392 > f64(0.7))?6.0:((shared_lit_392 > f64(0.38))?5.0:4.0)))]);let shared_ra_396:f64=(truth(shared_wob_372)?(shared_rr_376 + (shared_wob_372 * noise((((shared_a_386 * 2.6) + (shared_seed_370 * 1.9)) + shared_j_374),(shared_seed_370 + 11.0)))):shared_rr_376);
let shared_x_398:f64=(shared_cx_353 + (cos(shared_a_386) * shared_ra_396));let shared_y_400:f64=(shared_cy_354 + ((shared_s_388 * shared_ra_396) * shared_sy_356));
shared_p_352.dot(shared_x_398,shared_y_400,shared_c_394);
if((shared_j_374 == 0.0))shared_p_352.light(shared_x_398,shared_y_400,shared_C_358[i32(4.0)],(0.3 * shared_lit_392));}}}}
if(($logical2972=(shared_glint_368 > f64(0.0)),$logical2972?(shared_half_364 >= f64(0.0)):false)){let shared_x_402:f64=(shared_cx_353 + (cos(2.05) * shared_r_355));let shared_y_404:f64=(shared_cy_354 + ((sin(2.05) * shared_r_355) * shared_sy_356));
shared_p_352.px(shared_x_402,shared_y_404,WHITE);
shared_p_352.glow(shared_x_402,shared_y_404,(3.0 + (shared_glint_368 * 2.0)),shared_C_358[i32(5.0)],(0.35 * shared_glint_368));}}
function scene_drops_406($arg0:f64=NaN):Array<Record1449>{scene_S_431=$arg0;return $from2975(scene_N_424,scene_fn436);
return changetype<Array<Record1449>>(0);}
function scene_fn436(scene___437:f64=NaN,scene_i_438:f64=NaN):Record1449{return ($object2976((((rand(scene_i_438,scene_S_431) - 0.5)) * 120.0),(((rand(scene_i_438,(scene_S_431 + 1.0)) - 0.5)) * 50.0),(((((scene_i_438 + (0.25 * rand(scene_i_438,(scene_S_431 + 2.0))))) / scene_N_424)) * scene_D_416),(10.0 + (4.0 * rand(scene_i_438,(scene_S_431 + 3.0)))),(7.0 + (4.0 * rand(scene_i_438,(scene_S_431 + 4.0)))),(rand(scene_i_438,(scene_S_431 + 5.0)) * TAU),scene_i_438));
return changetype<Record1449>(0);}
function scene_fn445(scene_t_446:f64=NaN,scene_t0_447:f64=NaN):f64{return (((((((scene_t_446 - scene_t0_447)) % scene_D_416)) + scene_D_416)) % scene_D_416);
return NaN;}
function scene_fn453(scene_a_454:f64=NaN):f64{return (3.0 + (34.0 * pow((scene_a_454 / 1.8),0.7)));
return NaN;}
function scene_fn460(scene_a_461:f64=NaN):f64{return (((scene_a_461 < f64(1.8))?((1.3 * pow((1.0 - (scene_a_461 / 1.8)),1.3)) * Math.min(1.0,(scene_a_461 / 0.06))):0.0));
return NaN;}
function scene_fn468(scene_a_469:f64=NaN,scene_H_470:f64=NaN):f64{return ((scene_H_470 * pow(sin((Math.PI * clamp((scene_a_469 / 0.3)))),0.8)) * (((scene_a_469 < f64(0.3))?1.0:0.0)));
return NaN;}
function scene_fn476(scene_a_477:f64=NaN):f64{return (1.5 + (4.5 * Math.sqrt(clamp((scene_a_477 / 0.3)))));
return NaN;}
function scene_fn484(scene_a_485:f64=NaN,scene_J_486:f64=NaN):f64{return ((($logical2977=(scene_a_485 > f64(0.26)),$logical2977?(scene_a_485 < f64(0.56)):false)?(scene_J_486 * sin((((Math.PI * ((scene_a_485 - 0.26)))) / 0.3))):0.0));
return NaN;}
function scene_field_408(scene_x_493:f64=NaN,scene_z_494:f64=NaN,scene_list_495:Array<Record1449>=changetype<Array<Record1449>>(0)):f64{let scene_h_497:f64=0.0;
{const $items2978=scene_list_495;for(let $i2979:i32=0;$i2979<$items2978.length;$i2979++){let scene_q_499:Record1449=$items2978[$i2979];{let scene_dx_501:f64=(scene_x_493 - scene_q_499.v_x);
if(($logical2980=(scene_dx_501 > f64((scene_q_499.v_R + 10.0))),$logical2980?true:(scene_dx_501 < f64((-(scene_q_499.v_R) - 10.0)))))continue;
let scene_d_503:f64=(hypot(scene_dx_501,(scene_z_494 - scene_q_499.v_z)) - scene_q_499.v_R);let scene_w_505:f64=(3.6 + (scene_q_499.v_a * 3.0));
if(($logical2981=(scene_d_503 > f64((2.0 * scene_w_505))),$logical2981?true:(scene_d_503 < f64((-(3.0) * scene_w_505)))))continue;
(scene_h_497 += ((scene_q_499.v_k * cos((scene_d_503 * 1.1))) * exp(-((pow(((scene_d_503 / scene_w_505)),2.0))))));}}}
return scene_h_497;
return NaN;}
function scene_drawBack_410(scene_p_511:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_513:Record715=changetype<Record715>(0)):void{scene_t_512=$arg1;let scene_C_515:Array<f64>=fit(scene_o_513.v_palette,8.0);let scene_S_517:f64=scene_o_513.v_seed;let scene_ry_519:f64=(scene_RX_420 * scene_SY_418);let scene_ph_521:f64=(scene_t_512 / scene_D_416);
let scene_list_523:Array<Record1449>=$array2985($array2987($array2988(scene_drops_406(scene_S_517),scene_fn527),scene_fn532),scene_fn537);
{let scene_Y_540:f64=Math.floor(-(scene_ry_519));for(;(scene_Y_540 < f64(scene_ry_519));scene_Y_540++){let scene_y_542:f64=(scene_Y_540 + 0.5);scene_z_544=(scene_y_542 / scene_SY_418);let scene_act_546:Array<Record1449>=$array2989(scene_list_523,scene_fn550);let scene_far_553:f64=(((scene_y_542 + scene_ry_519)) / ((2.0 * scene_ry_519)));
let scene_dashW_555:f64=(((1.5 + (scene_far_553 * 4.0))) * ((0.35 + (0.65 * ((0.5 + (0.5 * sin((((scene_Y_540 * 1.73) + ((scene_ph_521 * TAU) * 3.0)) + (sin((scene_Y_540 * 0.61)) * 3.0))))))))));
let scene_hPrev_557:f64=0.0;
{let scene_X_559:f64=-(88.0);for(;(scene_X_559 < f64(88.0));scene_X_559++){let scene_x_561:f64=(scene_X_559 + 0.5);let scene_d_563:f64=(pow(((scene_x_561 / scene_RX_420)),2.0) + pow(((scene_y_542 / scene_ry_519)),2.0));
if((scene_d_563 > f64(1.0)))continue;
let scene_edge_565:f64=Math.min(1.0,(((1.0 - scene_d_563)) * 6.0));
scene_p_511.blend(scene_x_561,scene_y_542,scene_C_515[i32(0.0)],(((0.62 + (0.2 * scene_far_553))) * scene_edge_565));
if((scene_far_553 < f64(0.45)))scene_p_511.blend(scene_x_561,scene_y_542,scene_C_515[i32(2.0)],((0.3 * ((1.0 - (scene_far_553 / 0.45)))) * scene_edge_565));
let scene_h_567:f64=(truth(scene_act_546.length)?scene_field_408(scene_x_561,scene_z_544,scene_act_546):0.0);let scene_hx_569:f64=(scene_h_567 - scene_hPrev_557);
(scene_hPrev_557 = scene_h_567);
if((scene_h_567 > f64(0.24)))scene_p_511.blend(scene_x_561,scene_y_542,((scene_h_567 > f64(0.75))?scene_C_515[i32(5.0)]:scene_C_515[i32(4.0)]),(Math.min(0.95,(((scene_h_567 - 0.24)) * 2.2)) * scene_edge_565));else if((scene_h_567 < f64(-(0.4))))scene_p_511.blend(scene_x_561,scene_y_542,scene_C_515[i32(0.0)],(Math.min(0.85,(((-(scene_h_567) - 0.4)) * 1.8)) * scene_edge_565));
if(($logical2990=(scene_x_561 < f64((scene_LAMP_426 - 14.0))),$logical2990?true:(scene_x_561 > f64((scene_LAMP_426 + 14.0)))))continue;
let scene_lx_571:f64=Math.abs((((scene_x_561 - scene_LAMP_426) - (scene_hx_569 * 9.0)) - (sin(((scene_y_542 * 0.8) + ((scene_ph_521 * TAU) * 2.0))) * 1.4)));
if((scene_lx_571 < f64(scene_dashW_555))){let scene_k_573:f64=(((1.0 - (scene_lx_571 / scene_dashW_555))) * scene_edge_565);
scene_p_511.px(scene_X_559,scene_Y_540,((scene_k_573 > f64(0.72))?WHITE:((scene_k_573 > f64(0.35))?scene_C_515[i32(6.0)]:scene_C_515[i32(5.0)])));
scene_p_511.light(scene_x_561,scene_y_542,scene_C_515[i32(5.0)],(0.2 * scene_k_573));}}}}}
{let scene_X_575:f64=-(82.0);for(;(scene_X_575 < f64(82.0));scene_X_575++){let scene_x_577:f64=(scene_X_575 + 0.5);let scene_y_579:f64=(-(Math.sqrt(Math.max(0.0,(1.0 - pow(((scene_x_577 / scene_RX_420)),2.0))))) * scene_ry_519);
scene_p_511.px(scene_X_575,(scene_y_579 + 0.5),((Math.abs((scene_x_577 - scene_LAMP_426)) < f64(10.0))?scene_C_515[i32(6.0)]:scene_C_515[i32(3.0)]));}}
{const $items2991=scene_drops_406(scene_S_517);for(let $i2992:i32=0;$i2992<$items2991.length;$i2992++){let scene_q_581:Record1449=$items2991[$i2992];scene_crown_412(scene_p_511,scene_C_515,scene_q_581,scene_ageOf_440(scene_t_512,scene_q_581.v_t0),true);}}}
function scene_fn527(scene_q_528:Record1449=changetype<Record1449>(0),$arg1:f64=NaN,$arg2:Array<Record1449>=changetype<Array<Record1449>>(0)):Record1449{return ($object2993(scene_q_528,scene_ageOf_440(scene_t_512,scene_q_528.v_t0)));
return changetype<Record1449>(0);}
function scene_fn532(scene_q_533:Record1449=changetype<Record1449>(0),$arg1:f64=NaN,$arg2:Array<Record1449>=changetype<Array<Record1449>>(0)):bool{return (scene_q_533.v_a < f64(1.8));
return false;}
function scene_fn537(scene_q_538:Record1449=changetype<Record1449>(0),$arg1:f64=NaN,$arg2:Array<Record1449>=changetype<Array<Record1449>>(0)):Record1449{return ($object2994(scene_q_538,scene_ringR_449(scene_q_538.v_a),scene_ringK_456(scene_q_538.v_a)));
return changetype<Record1449>(0);}
function scene_fn550(scene_q_551:Record1449=changetype<Record1449>(0),$arg1:f64=NaN,$arg2:Array<Record1449>=changetype<Array<Record1449>>(0)):bool{return (Math.abs((scene_z_544 - scene_q_551.v_z)) <= f64((scene_q_551.v_R + 12.0)));
return false;}
function scene_crown_412(scene_p_589:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_q_591:Record1449=changetype<Record1449>(0),scene_a_592:f64=NaN,scene_back_593:bool=false):void{scene_C_590=$arg1;let scene_h_595:f64=scene_crownH_463(scene_a_592,scene_q_591.v_H);
if((scene_h_595 < f64(1.0)))return;
let scene_r0_597:f64=scene_crownR_472(scene_a_592);let scene_cy_599:f64=(scene_q_591.v_z * scene_SY_418);
{let scene_f_601:f64=0.0;for(;(scene_f_601 < f64(10.0));scene_f_601++){let scene_ang_603:f64=(scene_q_591.v_spin + (((scene_f_601 / 10.0)) * TAU));let scene_s_605:f64=sin(scene_ang_603);
if(((scene_s_605 < f64(0.0)) != scene_back_593))continue;
let scene_tip_607:f64=(scene_h_595 * ((0.75 + (0.25 * rand(scene_q_591.v_i,scene_f_601,7.0)))));let scene_lean_609:f64=(0.35 * scene_tip_607);let scene_x0_611:f64=(scene_q_591.v_x + (cos(scene_ang_603) * scene_r0_597));let scene_y0_613:f64=(scene_cy_599 + ((scene_s_605 * scene_r0_597) * scene_SY_418));
let scene_x1_615:f64=(scene_q_591.v_x + (cos(scene_ang_603) * ((scene_r0_597 + scene_lean_609))));let scene_y1_617:f64=((scene_cy_599 + ((scene_s_605 * ((scene_r0_597 + scene_lean_609))) * scene_SY_418)) - scene_tip_607);
scene_p_589.lineFn(scene_x0_611,scene_y0_613,scene_x1_615,scene_y1_617,(scene_back_593?scene_fn621:scene_fn626));
if(($logical2995=(scene_a_592 > f64(0.08)),$logical2995?(scene_a_592 < f64(0.17)):false))scene_p_589.px(scene_x1_615,(scene_y1_617 - 1.0),(scene_back_593?scene_C_590[i32(5.0)]:WHITE));}}
if(!(scene_back_593))scene_p_589.glow(scene_q_591.v_x,(scene_cy_599 - (scene_h_595 * 0.6)),(6.0 + (scene_h_595 * 0.6)),scene_C_590[i32(5.0)],(0.3 * ((scene_h_595 / scene_q_591.v_H))));}
function scene_fn621(scene_u_622:f64=NaN):f64{return (((scene_u_622 > f64(0.7))?scene_C_590[i32(5.0)]:scene_C_590[i32(3.0)]));
return NaN;}
function scene_fn626(scene_u_627:f64=NaN):f64{return (((scene_u_627 > f64(0.75))?WHITE:((scene_u_627 > f64(0.35))?scene_C_590[i32(6.0)]:scene_C_590[i32(5.0)])));
return NaN;}
function scene_draw_414($arg0:Writer=changetype<Writer>(0),scene_t_634:f64=NaN,scene_o_635:Record715=changetype<Record715>(0)):void{scene_p_633=$arg0;scene_C_637=fit(scene_o_635.v_palette,8.0);let scene_S_639:f64=scene_o_635.v_seed;
{const $items2996=scene_drops_406(scene_S_639);for(let $i2997:i32=0;$i2997<$items2996.length;$i2997++){let scene_q_641:Record1449=$items2996[$i2997];{let scene_a_643:f64=scene_ageOf_440(scene_t_634,scene_q_641.v_t0);let scene_cy_645:f64=(scene_q_641.v_z * scene_SY_418);
let scene_pre_647:f64=(scene_D_416 - scene_a_643);
if(($logical2998=(scene_pre_647 < f64(0.14)),$logical2998?(((scene_cy_645 - (scene_pre_647 * 520.0)) - 10.0) > f64(-(48.0))):false)){let scene_y_649:f64=(scene_cy_645 - (scene_pre_647 * 520.0));
scene_p_633.line(scene_q_641.v_x,(scene_y_649 - 10.0),scene_q_641.v_x,(scene_y_649 - 4.0),scene_C_637[i32(4.0)]);
scene_p_633.line(scene_q_641.v_x,(scene_y_649 - 4.0),scene_q_641.v_x,scene_y_649,scene_C_637[i32(6.0)]);}
if((scene_a_643 < f64(0.05))){scene_p_633.px(scene_q_641.v_x,scene_cy_645,WHITE);
scene_p_633.glow(scene_q_641.v_x,(scene_cy_645 - 2.0),12.0,scene_C_637[i32(5.0)],(0.5 * ((1.0 - (scene_a_643 / 0.05)))));}
scene_crown_412(scene_p_633,scene_C_637,scene_q_641,scene_a_643,false);
if(($logical2999=(scene_a_643 > f64(0.16)),$logical2999?(scene_a_643 < f64(0.8)):false)){let scene_f_651:f64=0.0;for(;(scene_f_651 < f64(10.0));(scene_f_651 += 2.0)){let scene_ang_653:f64=(scene_q_641.v_spin + (((scene_f_651 / 10.0)) * TAU));let scene_tip_655:f64=(scene_crownH_463(0.16,scene_q_641.v_H) * ((0.75 + (0.25 * rand(scene_q_641.v_i,scene_f_651,7.0)))));let scene_r0_657:f64=(scene_crownR_472(0.16) + (scene_tip_655 * 0.35));
let scene_v_659:f64=(22.0 + (18.0 * rand(scene_q_641.v_i,scene_f_651,8.0)));let scene_vh_661:f64=(40.0 + (30.0 * rand(scene_q_641.v_i,scene_f_651,9.0)));let scene_tt_663:f64=(scene_a_643 - 0.16);let scene_hh_665:f64=((scene_tip_655 + (scene_vh_661 * scene_tt_663)) - (((0.5 * scene_G_422) * scene_tt_663) * scene_tt_663));
let scene_bx_667:f64=(scene_q_641.v_x + (cos(scene_ang_653) * ((scene_r0_657 + (scene_v_659 * scene_tt_663)))));let scene_bz_669:f64=(scene_q_641.v_z + (sin(scene_ang_653) * ((scene_r0_657 + (scene_v_659 * scene_tt_663)))));let scene_by_671:f64=(scene_bz_669 * scene_SY_418);
if((scene_hh_665 > f64(0.0)))shared_bead_304(scene_p_633,scene_bx_667,(scene_by_671 - scene_hh_665),(cos(scene_ang_653) * scene_v_659),(-(((scene_vh_661 - (scene_G_422 * scene_tt_663)))) + ((sin(scene_ang_653) * scene_v_659) * scene_SY_418)),((rand(scene_q_641.v_i,scene_f_651,10.0) < f64(0.4))?2.0:1.0),scene_C_637,1.0);else {let scene_land_673:f64=(((scene_vh_661 + Math.sqrt(((scene_vh_661 * scene_vh_661) + ((2.0 * scene_G_422) * scene_tip_655))))) / scene_G_422);let scene_since_675:f64=(scene_tt_663 - scene_land_673);
if((scene_since_675 < f64(0.05)))scene_p_633.px(scene_bx_667,scene_by_671,WHITE);
if((scene_since_675 < f64(0.35)))shared_ring_306(scene_p_633,scene_bx_667,scene_by_671,(1.0 + (scene_since_675 * 12.0)),scene_SY_418,(1.0 - (scene_since_675 / 0.35)),scene_C_637,$object3000(1.0,1.0,((scene_q_641.v_i * 10.0) + scene_f_651)));}}}
let scene_jh_677:f64=scene_jetH_479(scene_a_643,scene_q_641.v_J);
if((scene_jh_677 > f64(0.8))){scene_p_633.lineFn(scene_q_641.v_x,(scene_cy_645 - 1.0),scene_q_641.v_x,(scene_cy_645 - scene_jh_677),scene_fn681);
scene_p_633.px((scene_q_641.v_x + 1.0),(scene_cy_645 - 1.0),scene_C_637[i32(5.0)]);
if((scene_a_643 < f64(0.41)))scene_p_633.circle(scene_q_641.v_x,((scene_cy_645 - scene_jh_677) - 0.5),1.2,scene_C_637[i32(6.0)]);
scene_p_633.glow(scene_q_641.v_x,(scene_cy_645 - (scene_jh_677 * 0.6)),6.0,scene_C_637[i32(5.0)],0.3);}
let scene_ba_684:f64=(scene_a_643 - 0.41);let scene_bh_686:f64=(((scene_q_641.v_J + 1.0) + (24.0 * scene_ba_684)) - (((0.5 * scene_G_422) * scene_ba_684) * scene_ba_684));
if(($logical3001=(scene_ba_684 > f64(0.0)),$logical3001?(scene_bh_686 > f64(0.0)):false)){scene_p_633.circle(scene_q_641.v_x,(scene_cy_645 - scene_bh_686),1.1,scene_C_637[i32(6.0)]);
scene_p_633.px(scene_q_641.v_x,((scene_cy_645 - scene_bh_686) - 1.0),WHITE);}}}}
{const $items3002=scene_drops_406(scene_S_639);for(let $i3003:i32=0;$i3003<$items3002.length;$i3003++){let scene_q_688:Record1449=$items3002[$i3003];{let scene_a_690:f64=scene_ageOf_440(scene_t_634,scene_q_688.v_t0);
if((scene_a_690 < f64(1.8)))shared_ring_306(scene_p_633,scene_q_688.v_x,(scene_q_688.v_z * scene_SY_418),scene_ringR_449(scene_a_690),scene_SY_418,(0.75 * scene_ringK_456(scene_a_690)),scene_C_637,$object3004(1.0,1.0,(scene_a_690 < f64(0.1)),scene_q_688.v_i,(0.5 + scene_a_690)));}}}
$cycle3005(scene_t_634,scene_D_416,16.0,(scene_S_639 + 20.0),0.5,scene_fn696);
scene_p_633.glow(scene_LAMP_426,-(6.0),30.0,scene_C_637[i32(4.0)],0.16);}
function scene_fn681(scene_u_682:f64=NaN):f64{return (((scene_u_682 > f64(0.6))?WHITE:scene_C_637[i32(6.0)]));
return NaN;}
function scene_fn696(scene_age_697:f64=NaN,scene_life_698:f64=NaN,scene_r_699:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_701:f64=scene_r_699.range(-(80.0),80.0);let scene_z_703:f64=scene_r_699.range(-(26.0),26.0);let scene_y_705:f64=(scene_z_703 * scene_SY_418);let scene_s_707:f64=(scene_age_697 - 0.1);
if((scene_s_707 < f64(0.0))){let scene_yy_709:f64=(scene_y_705 - (((0.1 - scene_age_697)) * 600.0));
if(((scene_yy_709 - 6.0) < f64(-(48.0))))return;
scene_p_633.lineFn(scene_x_701,(scene_yy_709 - 6.0),scene_x_701,scene_yy_709,scene_fn713);}else if(($logical3006=(scene_s_707 < f64(0.4)),$logical3006?((pow(((scene_x_701 / scene_RX_420)),2.0) + pow(((scene_y_705 / ((scene_RX_420 * scene_SY_418)))),2.0)) < f64(0.9)):false)){if((scene_s_707 < f64(0.04)))scene_p_633.px(scene_x_701,scene_y_705,scene_C_637[i32(6.0)]);
shared_ring_306(scene_p_633,scene_x_701,scene_y_705,(1.0 + (scene_s_707 * 9.0)),scene_SY_418,(0.8 * ((1.0 - (scene_s_707 / 0.4)))),scene_C_637,$object3007(1.0,1.0,40.0));}}
function scene_fn713(scene_u_714:f64=NaN):f64{return (((scene_u_714 > f64(0.6))?scene_C_637[i32(5.0)]:scene_C_637[i32(3.0)]));
return NaN;}
let scene_D_416:f64=2.4;let scene_SY_418:f64=0.3;let scene_RX_420:f64=92.0;let scene_G_422:f64=640.0;let scene_N_424:f64=8.0;let scene_LAMP_426:f64=34.0;
let scene_ageOf_440:((a0:f64,a1:f64)=>f64)=scene_fn445;
let scene_ringR_449:((a0:f64)=>f64)=scene_fn453;
let scene_ringK_456:((a0:f64)=>f64)=scene_fn460;
let scene_crownH_463:((a0:f64,a1:f64)=>f64)=scene_fn468;
let scene_crownR_472:((a0:f64)=>f64)=scene_fn476;
let scene_jetH_479:((a0:f64,a1:f64)=>f64)=scene_fn484;
function $object2964():Record348{const r=new Record348();return r;}
function $object2973(a0:f64):Record1242{const r=new Record1242();r.v_length=a0;return r;}
function $from2975(n:f64,cb:((a0:f64,a1:f64)=>Record1449)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object2976(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record1449{const r=new Record1449();r.v_x=a0;r.v_z=a1;r.v_t0=a2;r.v_H=a3;r.v_J=a4;r.v_spin=a5;r.v_i=a6;return r;}
function $array2982(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>Record1449)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array2983(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>bool)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array2984(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>Record1449)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array2985(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>Record1449)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array2986(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>Record1449)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array2987(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>bool)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array2988(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>Record1449)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array2989(a:Array<Record1449>,cb:((a0:Record1449,a1:f64,a2:Array<Record1449>)=>bool)):Array<Record1449>{const out=new Array<Record1449>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object2993(a0:Record1449,a1:f64):Record1449{const r=new Record1449();if(!isNaN(a0.v_x))r.v_x=a0.v_x;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_z))r.v_z=a0.v_z;if(!isNaN(a0.v_a))r.v_a=a0.v_a;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(!isNaN(a0.v_H))r.v_H=a0.v_H;if(!isNaN(a0.v_J))r.v_J=a0.v_J;if(!isNaN(a0.v_spin))r.v_spin=a0.v_spin;if(!isNaN(a0.v_i))r.v_i=a0.v_i;r.v_a=a1;return r;}
function $object2994(a0:Record1449,a1:f64,a2:f64):Record1449{const r=new Record1449();if(!isNaN(a0.v_x))r.v_x=a0.v_x;if(!isNaN(a0.v_R))r.v_R=a0.v_R;if(!isNaN(a0.v_z))r.v_z=a0.v_z;if(!isNaN(a0.v_a))r.v_a=a0.v_a;if(!isNaN(a0.v_k))r.v_k=a0.v_k;if(!isNaN(a0.v_t0))r.v_t0=a0.v_t0;if(!isNaN(a0.v_H))r.v_H=a0.v_H;if(!isNaN(a0.v_J))r.v_J=a0.v_J;if(!isNaN(a0.v_spin))r.v_spin=a0.v_spin;if(!isNaN(a0.v_i))r.v_i=a0.v_i;r.v_R=a1;r.v_k=a2;return r;}
function $object3000(a0:f64,a1:f64,a2:f64):Record348{const r=new Record348();r.v_n=a0;r.v_half=a1;r.v_seed=a2;return r;}
function $object3004(a0:f64,a1:f64,a2:bool,a3:f64,a4:f64):Record348{const r=new Record348();r.v_n=a0;r.v_half=a1;r.v_hot=a2;r.v_seed=a3;r.v_wob=a4;return r;}
function $cycle3005(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object3007(a0:f64,a1:f64,a2:f64):Record348{const r=new Record348();r.v_n=a0;r.v_half=a1;r.v_seed=a2;return r;}

export function drawNative(time:f64):void{const o=new Record715();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];scene_drawBack_410(canvas,time%2.4,o);scene_draw_414(canvas,time%2.4,o);}
