// Native port of water/water-jet; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record485{v_palette:Array<f64>=changetype<Array<f64>>(0);v_length:f64=NaN;v_seed:f64=NaN;}
let $logical1595:f64=NaN;
let $logical1596:bool=false;
let $logical1599:bool=false;
let $logical1600:bool=false;
let $logical1601:bool=false;
let $logical1602:bool=false;
let scene_a_477:f64=NaN;
let scene_L_379:f64=NaN;
let scene_C_375:Array<f64>=changetype<Array<f64>>(0);
let scene_p_371:Writer=changetype<Writer>(0);
let shared_C_321:Array<f64>=changetype<Array<f64>>(0);
let shared_s_320:f64=NaN;
function shared_bead_304(shared_p_315:Writer=changetype<Writer>(0),shared_x_316:f64=NaN,shared_y_317:f64=NaN,shared_vx_318:f64=NaN,shared_vy_319:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_322:f64=1.0):void{shared_s_320=$arg5;shared_C_321=$arg6;let shared_sp_324:f64=($logical1595=hypot(shared_vx_318,shared_vy_319),truth($logical1595)?$logical1595:1.0);let shared_ux_326:f64=(shared_vx_318 / shared_sp_324);let shared_uy_328:f64=(shared_vy_319 / shared_sp_324);let shared_tail_330:f64=Math.min(5.0,(shared_sp_324 * 0.011));
if((shared_tail_330 >= f64(1.0)))shared_p_315.lineFn((shared_x_316 - (shared_ux_326 * ((shared_tail_330 + 1.0)))),(shared_y_317 - (shared_uy_328 * ((shared_tail_330 + 1.0)))),(shared_x_316 - (shared_ux_326 * 1.2)),(shared_y_317 - (shared_uy_328 * 1.2)),shared_fn334,shared_a_322);
if((shared_s_320 >= f64(3.0))){shared_p_315.circle(shared_x_316,shared_y_317,1.75,shared_C_321[i32(4.0)],shared_a_322);
shared_p_315.circle((shared_x_316 - 0.25),(shared_y_317 - 0.25),1.15,shared_C_321[i32(6.0)],shared_a_322);
shared_p_315.dot((shared_x_316 - 0.7),(shared_y_317 - 0.7),WHITE,shared_a_322);}else if((shared_s_320 >= f64(2.0))){let shared_X_337:f64=Math.floor(shared_x_316);let shared_Y_339:f64=Math.floor(shared_y_317);
shared_p_315.dot(shared_X_337,shared_Y_339,WHITE,shared_a_322);
shared_p_315.dot((shared_X_337 + 1.0),shared_Y_339,shared_C_321[i32(6.0)],shared_a_322);
shared_p_315.dot(shared_X_337,(shared_Y_339 + 1.0),shared_C_321[i32(5.0)],shared_a_322);
shared_p_315.dot((shared_X_337 + 1.0),(shared_Y_339 + 1.0),shared_C_321[i32(4.0)],shared_a_322);}else shared_p_315.dot(shared_x_316,shared_y_317,((shared_sp_324 > f64(160.0))?shared_C_321[i32(6.0)]:shared_C_321[i32(5.0)]),shared_a_322);}
function shared_fn334(shared_u_335:f64=NaN):f64{return (((shared_u_335 < f64(0.45))?shared_C_321[i32(3.0)]:((shared_s_320 > f64(1.0))?shared_C_321[i32(5.0)]:shared_C_321[i32(4.0)])));
return NaN;}
function scene_fn354(scene_x_355:f64=NaN,scene_L_356:f64=NaN):f64{return (pow(((scene_x_355 / scene_L_356)),2.0) * 9.0);
return NaN;}
function scene_fn363(scene_x_364:f64=NaN,scene_L_365:f64=NaN):f64{return (2.6 + (5.4 * pow((scene_x_364 / scene_L_365),1.1)));
return NaN;}
function scene_draw_341($arg0:Writer=changetype<Writer>(0),scene_t_372:f64=NaN,scene_o_373:Record485=changetype<Record485>(0)):void{scene_p_371=$arg0;scene_C_375=fit(scene_o_373.v_palette,8.0);let scene_ph_377:f64=(scene_t_372 / scene_D_343);scene_L_379=scene_o_373.v_length;let scene_S_381:f64=scene_o_373.v_seed;let scene_T_383:f64=(scene_ph_377 * TAU);
{let scene_X_385:f64=0.0;for(;(scene_X_385 <= f64((scene_L_379 + 3.0)));scene_X_385++){let scene_x_387:f64=(scene_X_385 + 0.5);let scene_u_389:f64=(scene_x_387 / scene_L_379);
if((scene_u_389 > f64(1.0)))break;
let scene_yc_391:f64=scene_drop_349(scene_x_387,scene_L_379);let scene_rough_393:f64=smooth(0.25,1.0,scene_u_389);let scene_sd_395:f64=(((((((((scene_x_387 - ((scene_ph_377 * scene_SPEED_347) * 2.0))) % 130.0)) + 130.0)) % 130.0)) - 65.0);
let scene_w0_397:f64=(scene_thick_358(scene_x_387,scene_L_379) + ((exp((-(((scene_sd_395 * scene_sd_395))) / 90.0)) * 1.4) * ((1.0 - (scene_u_389 * 0.5)))));
let scene_up_399:f64=(scene_w0_397 + ((tileNoise(((scene_x_387 * 0.18) - (scene_ph_377 * 30.0)),9.0,30.0,0.0,(scene_S_381 + 1.0)) * 2.2) * scene_rough_393));let scene_dn_401:f64=(scene_w0_397 + ((tileNoise(((scene_x_387 * 0.18) - (scene_ph_377 * 30.0)),3.0,30.0,0.0,(scene_S_381 + 1.0)) * 2.2) * scene_rough_393));
{let scene_Y_403:f64=Math.floor((scene_yc_391 - scene_up_399));for(;(scene_Y_403 <= f64(Math.ceil((scene_yc_391 + scene_dn_401))));scene_Y_403++){let scene_y_405:f64=(scene_Y_403 + 0.5);let scene_q_407:f64=(((scene_y_405 - scene_yc_391)) / Math.max(0.8,((scene_y_405 < f64(scene_yc_391))?scene_up_399:scene_dn_401)));let scene_aq_409:f64=Math.abs(scene_q_407);
if((scene_aq_409 > f64(1.0)))continue;
if(($logical1596=(scene_u_389 > f64(0.55)),$logical1596?(tileNoise(((scene_x_387 * 0.12) - (scene_ph_377 * 25.0)),(((scene_y_405 - scene_yc_391)) * 0.25),25.0,0.0,(scene_S_381 + 2.0)) < f64((-(0.9) + (1.6 * smooth(0.55,1.0,scene_u_389))))):false))continue;
let scene_streak_411:f64=tileNoise(((scene_x_387 * 0.06) - (scene_ph_377 * 40.0)),(Math.floor(((scene_y_405 - scene_yc_391) + 20.0)) * 1.7),40.0,0.0,scene_S_381);
let scene_lvl_413:f64=((scene_aq_409 < f64(0.2))?0.0:((scene_aq_409 < f64(0.48))?1.0:((scene_aq_409 < f64(0.78))?2.0:3.0)));
if((scene_streak_411 > f64(0.35)))(scene_lvl_413 = Math.max(0.0,(scene_lvl_413 - 1.0)));
if((scene_q_407 > f64(0.4)))(scene_lvl_413 = Math.min(3.0,(scene_lvl_413 + 1.0)));
scene_p_371.px(scene_X_385,scene_Y_403,[WHITE,scene_C_375[i32(6.0)],scene_C_375[i32(5.0)],scene_C_375[i32(4.0)]][i32(scene_lvl_413)]);
if((scene_lvl_413 == 0.0))scene_p_371.light(scene_x_387,scene_y_405,scene_C_375[i32(5.0)],0.12);}}}}
let scene_fl_415:f64=(0.85 + (0.15 * sin((scene_T_383 * 6.0))));
scene_p_371.circle(0.0,0.0,(4.4 * scene_fl_415),scene_C_375[i32(5.0)]);
scene_p_371.circle(0.0,0.0,(3.4 * scene_fl_415),scene_C_375[i32(6.0)]);
scene_p_371.circle(0.0,0.0,(2.2 * scene_fl_415),WHITE);
{let scene_a_417:f64=0.0;for(;(scene_a_417 < f64(TAU));(scene_a_417 += 0.35))scene_p_371.dot(((cos((scene_a_417 + (scene_T_383 * 2.0))) * 5.2) * scene_fl_415),((sin((scene_a_417 + (scene_T_383 * 2.0))) * 5.2) * scene_fl_415),scene_C_375[i32(5.0)],0.6);}
scene_p_371.glow(0.0,0.0,24.0,scene_C_375[i32(5.0)],(0.6 * scene_fl_415));
scene_p_371.glow(0.0,0.0,8.0,WHITE,(0.4 * scene_fl_415));
{let scene_k_419:f64=0.0;for(;(scene_k_419 < f64(6.0));scene_k_419++){let scene_x_421:f64=((scene_L_379 * 0.82) + (((((scene_k_419 * 13.0) + (scene_ph_377 * scene_SPEED_347))) % 78.0)));let scene_y_423:f64=((scene_drop_349(Math.min(scene_x_421,scene_L_379),scene_L_379) + (((scene_x_421 > f64(scene_L_379))?(pow(((((scene_x_421 - scene_L_379)) / 60.0)),2.0) * 10.0):0.0))) + (sin((scene_k_419 * 2.1)) * 1.5));
if((scene_x_421 < f64((scene_L_379 + 34.0))))shared_bead_304(scene_p_371,scene_x_421,scene_y_423,scene_SPEED_347,40.0,(((scene_k_419 % 3.0) == 0.0)?3.0:2.0),scene_C_375,1.0);}}
$cycle1597(scene_t_372,scene_D_343,70.0,(scene_S_381 + 3.0),scene_fn427,scene_fn434);
$cycle1598(scene_t_372,scene_D_343,12.0,(scene_S_381 + 4.0),scene_fn457,scene_fn464);
{let scene_x_484:f64=0.0;for(;(scene_x_484 < f64(scene_L_379));(scene_x_484 += 10.0))scene_p_371.glow(scene_x_484,scene_drop_349(scene_x_484,scene_L_379),(14.0 + (scene_x_484 * 0.1)),scene_C_375[i32(4.0)],(0.26 * ((1.0 - (((scene_x_484 / scene_L_379)) * 0.5)))));}
scene_p_371.glow((scene_L_379 * 0.9),scene_drop_349((scene_L_379 * 0.9),scene_L_379),26.0,scene_C_375[i32(5.0)],0.22);}
function scene_fn427(scene_g_428:Rng=changetype<Rng>(0)):f64{return scene_g_428.range(0.2,0.42);
return NaN;}
function scene_fn434(scene_age_435:f64=NaN,scene_life_436:f64=NaN,scene_r_437:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_f_439:f64=Math.sqrt(scene_r_437.next());let scene_x0_441:f64=(scene_L_379 * ((0.3 + (0.7 * scene_f_439))));let scene_y0_443:f64=(scene_drop_349(scene_x0_441,scene_L_379) + (scene_r_437.range(-(1.0),1.0) * scene_thick_358(scene_x0_441,scene_L_379)));
let scene_vx_445:f64=(scene_r_437.range(150.0,270.0) * ((0.55 + (0.45 * scene_f_439))));let scene_vy_447:f64=(((scene_r_437.range(-(1.0),1.0) * 110.0) * scene_f_439) + scene_r_437.range(-(10.0),20.0));
let scene_x_449:f64=(scene_x0_441 + (scene_vx_445 * scene_age_435));let scene_y_451:f64=((scene_y0_443 + (scene_vy_447 * scene_age_435)) + (((0.5 * scene_G_345) * scene_age_435) * scene_age_435));let scene_k_453:f64=(scene_age_435 / scene_life_436);
if(($logical1602=($logical1600=($logical1599=(scene_x_449 > f64((scene_L_379 + 50.0))),$logical1599?true:(scene_y_451 > f64(40.0))),$logical1600?true:(scene_y_451 < f64(-(28.0)))),$logical1602?true:(($logical1601=(scene_k_453 > f64(0.75)),$logical1601?(scene_r_437.next() < f64((((scene_k_453 - 0.75)) * 4.0))):false))))return;
if((scene_r_437.next() < f64(0.45)))scene_p_371.px(scene_x_449,scene_y_451,((scene_k_453 < f64(0.5))?WHITE:scene_C_375[i32(6.0)]));else shared_bead_304(scene_p_371,scene_x_449,scene_y_451,scene_vx_445,(scene_vy_447 + (scene_G_345 * scene_age_435)),((scene_r_437.next() < f64(0.2))?2.0:1.0),scene_C_375,1.0);}
function scene_fn457(scene_g_458:Rng=changetype<Rng>(0)):f64{return scene_g_458.range(0.7,1.0);
return NaN;}
function scene_fn464(scene_age_465:f64=NaN,scene_life_466:f64=NaN,scene_r_467:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_469:f64=(scene_age_465 / scene_life_466);let scene_x_471:f64=((scene_L_379 * scene_r_467.range(0.7,1.0)) + (scene_age_465 * scene_r_467.range(20.0,45.0)));let scene_y_473:f64=((scene_drop_349(Math.min(scene_x_471,scene_L_379),scene_L_379) + scene_r_467.range(-(5.0),5.0)) + (scene_age_465 * scene_r_467.range(4.0,14.0)));
let scene_rad_475:f64=(scene_r_467.range(3.0,5.0) + (scene_k_469 * scene_r_467.range(5.0,9.0)));scene_a_477=((scene_r_467.range(0.1,0.18) * Math.min(1.0,(scene_k_469 / 0.15))) * pow((1.0 - scene_k_469),1.5));
scene_p_371.discAlpha(scene_x_471,scene_y_473,scene_rad_475,scene_C_375[i32(6.0)],scene_fn481);}
function scene_fn481(scene_d_482:f64=NaN,$arg1:f64=NaN):f64{return (scene_a_477 * ((1.0 - (scene_d_482 * scene_d_482))));
return NaN;}
let scene_D_343:f64=1.0;let scene_G_345:f64=520.0;let scene_SPEED_347:f64=260.0;
let scene_drop_349:((a0:f64,a1:f64)=>f64)=scene_fn354;
let scene_thick_358:((a0:f64,a1:f64)=>f64)=scene_fn363;
function $cycle1597(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle1598(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}

export function drawNative(time:f64):void{const o=new Record485();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_length=PARAM[6];o.v_seed=PARAM[1];scene_draw_341(canvas,time%1,o);}
