// Native port of water/whirlpool; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record446{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
let $logical1268:bool=false;
let $logical1269:bool=false;
let $logical1270:bool=false;
let scene_ry_353:f64=NaN;
let scene_ph_351:f64=NaN;
let scene_C_349:Array<f64>=changetype<Array<f64>>(0);
let scene_p_345:Writer=changetype<Writer>(0);
function scene_foam_304(scene_rho_323:f64=NaN,scene_th_324:f64=NaN,scene_ph_325:f64=NaN):f64{let scene_s_327:f64=Math.log(Math.max(scene_rho_323,0.02));let scene_a_329:f64=((scene_th_324 + (scene_K_314 * scene_s_327)) + (scene_ph_325 * TAU));let scene_b_331:f64=((scene_th_324 + ((scene_K_314 * 1.35) * scene_s_327)) + ((scene_ph_325 * TAU) * 2.0));
let scene_one_333:f64=pow((0.5 + (0.5 * cos(((7.0 * scene_a_329) + (0.9 * sin(((3.0 * scene_a_329) + (scene_s_327 * 4.0)))))))),26.0);
let scene_two_335:f64=(pow((0.5 + (0.5 * cos(((11.0 * scene_b_331) + 1.3)))),34.0) * 0.7);
let scene_three_337:f64=((pow((0.5 + (0.5 * cos((17.0 * (((scene_th_324 + ((scene_K_314 * 0.8) * scene_s_327)) + ((scene_ph_325 * TAU) * 3.0))))))),30.0) * 0.8) * Math.max(0.0,(1.0 - (((scene_rho_323 - scene_EYE_316)) * 2.2))));
let scene_dash_339:f64=(0.55 + (0.45 * sin((((scene_s_327 * 22.0) - ((scene_ph_325 * TAU) * 4.0)) + (scene_a_329 * 2.0)))));
return ((((scene_one_333 + scene_two_335) + scene_three_337)) * scene_dash_339);
return NaN;}
function scene_draw_306($arg0:Writer=changetype<Writer>(0),scene_t_346:f64=NaN,scene_o_347:Record446=changetype<Record446>(0)):void{scene_p_345=$arg0;scene_C_349=fit(scene_o_347.v_palette,8.0);scene_ph_351=(scene_t_346 / scene_D_308);scene_ry_353=(scene_R_310 * scene_SY_312);
scene_p_345.shade(-(scene_R_310),-(scene_ry_353),scene_R_310,scene_ry_353,scene_fn359);
$cycle1266(scene_t_346,scene_D_308,30.0,scene_o_347.v_seed,scene_fn386,scene_fn393);
$cycle1267(scene_t_346,scene_D_308,8.0,(scene_o_347.v_seed + 3.0),scene_fn420,scene_fn427);
scene_p_345.glow(0.0,0.0,(scene_R_310 * 0.9),scene_C_349[i32(4.0)],0.2);
scene_p_345.glow(0.0,0.0,(((scene_R_310 * scene_EYE_316) * 1.6) + 6.0),scene_C_349[i32(5.0)],0.28);
scene_p_345.glow(0.0,((-(scene_ry_353) * scene_EYE_316) * 0.8),14.0,scene_C_349[i32(5.0)],0.32);}
function scene_fn359(scene_x_360:f64=NaN,scene_y_361:f64=NaN,scene_out_362:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_364:f64=(scene_x_360 / scene_R_310);let scene_dy_366:f64=(scene_y_361 / scene_ry_353);let scene_rho_368:f64=hypot(scene_dx_364,scene_dy_366);
if((scene_rho_368 > f64(1.0)))return NaN;
let scene_th_370:f64=atan2(scene_dy_366,scene_dx_364);
if((scene_rho_368 < f64(scene_EYE_316))){let scene_far_372:f64=(-(scene_dy_366) / scene_rho_368);
let scene_wall_374:f64=((((scene_rho_368 / scene_EYE_316) - 0.35)) / 0.65);
if((scene_far_372 > f64(0.0)))(scene_out_362.c = ((scene_wall_374 > f64(0.8))?(((scene_far_372 > f64(0.6))?scene_C_349[i32(5.0)]:scene_C_349[i32(4.0)])):((scene_wall_374 > f64(0.45))?scene_C_349[i32(3.0)]:((scene_wall_374 > f64(0.15))?scene_C_349[i32(2.0)]:scene_C_349[i32(0.0)]))));else (scene_out_362.c = (($logical1268=(scene_wall_374 > f64(0.85)),$logical1268?(scene_far_372 > f64(-(0.5))):false)?scene_C_349[i32(2.0)]:scene_C_349[i32(0.0)]));
return NaN;}
let scene_k_376:f64=(((scene_rho_368 - scene_EYE_316)) / ((1.0 - scene_EYE_316)));let scene_fade_378:f64=(1.0 - smooth(0.62,1.0,scene_k_376));
scene_p_345.blend(scene_x_360,scene_y_361,((scene_k_376 < f64(0.25))?scene_C_349[i32(0.0)]:scene_C_349[i32(1.0)]),(((0.75 - (0.25 * scene_k_376))) * ((1.0 - smooth(0.8,1.0,scene_k_376)))));
if(($logical1269=(scene_k_376 > f64(0.3)),$logical1269?(scene_k_376 < f64(0.8)):false))scene_p_345.blend(scene_x_360,scene_y_361,scene_C_349[i32(2.0)],(0.18 * sin(((Math.PI * ((scene_k_376 - 0.3))) / 0.5))));
if((scene_k_376 < f64(0.035))){let scene_g_380:f64=(0.5 + (0.5 * cos(((scene_th_370 * 9.0) - ((scene_ph_351 * TAU) * 6.0)))));
(scene_out_362.c = ((scene_g_380 > f64(0.7))?WHITE:((scene_g_380 > f64(0.3))?scene_C_349[i32(6.0)]:scene_C_349[i32(4.0)])));
return NaN;}
let scene_I_382:f64=(((scene_foam_304(scene_rho_368,scene_th_370,scene_ph_351) * scene_fade_378) * Math.min(1.0,(((scene_k_376 - 0.08)) * 4.0))) * ((0.45 + (0.55 * sin((Math.PI * Math.min(1.0,(scene_k_376 * 1.25))))))));
if((scene_I_382 > f64(0.12))){(scene_out_362.c = ((scene_I_382 > f64(0.75))?WHITE:((scene_I_382 > f64(0.45))?scene_C_349[i32(6.0)]:((scene_I_382 > f64(0.25))?scene_C_349[i32(5.0)]:scene_C_349[i32(4.0)]))));
if((scene_I_382 > f64(0.25)))(((scene_out_362.l = scene_C_349[i32(5.0)])) , ((scene_out_362.k = (0.08 + (0.14 * Math.min(1.0,scene_I_382))))));}
return NaN;}
function scene_fn386(scene_g_387:Rng=changetype<Rng>(0)):f64{return scene_g_387.range(1.2,2.2);
return NaN;}
function scene_fn393(scene_age_394:f64=NaN,scene_life_395:f64=NaN,scene_r_396:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_398:f64=(scene_age_394 / scene_life_395);let scene_rho_400:f64=(0.8 - ((0.62 * scene_u_398) * scene_u_398));let scene_a0_402:f64=scene_r_396.range(0.0,TAU);let scene_th_404:f64=(scene_a0_402 - (scene_K_314 * Math.log(scene_rho_400)));
let scene_ang_406:f64=(scene_th_404 - (scene_age_394 * ((1.5 + (2.2 / scene_rho_400)))));let scene_x_408:f64=((cos(scene_ang_406) * scene_rho_400) * scene_R_310);let scene_y_410:f64=((sin(scene_ang_406) * scene_rho_400) * scene_ry_353);
let scene_ang2_412:f64=(scene_ang_406 + (0.12 / scene_rho_400));let scene_x2_414:f64=((cos(scene_ang2_412) * scene_rho_400) * scene_R_310);let scene_y2_416:f64=((sin(scene_ang2_412) * scene_rho_400) * scene_ry_353);
if(($logical1270=(scene_u_398 > f64(0.85)),$logical1270?(scene_r_396.next() < f64((((scene_u_398 - 0.85)) * 6.0))):false))return;
scene_p_345.line(scene_x2_414,scene_y2_416,scene_x_408,scene_y_410,((scene_u_398 < f64(0.2))?scene_C_349[i32(5.0)]:((scene_u_398 < f64(0.6))?WHITE:scene_C_349[i32(6.0)])));}
function scene_fn420(scene_g_421:Rng=changetype<Rng>(0)):f64{return scene_g_421.range(0.25,0.45);
return NaN;}
function scene_fn427(scene_age_428:f64=NaN,scene_life_429:f64=NaN,scene_r_430:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_rho_432:f64=scene_r_430.range(0.35,0.8);let scene_th_434:f64=(scene_r_430.range(0.0,TAU) - (scene_age_428 * 2.5));let scene_k_436:f64=sin((((Math.PI * scene_age_428)) / scene_life_429));
let scene_x_438:f64=((cos(scene_th_434) * scene_rho_432) * scene_R_310);let scene_y_440:f64=((sin(scene_th_434) * scene_rho_432) * scene_ry_353);
if((scene_foam_304(scene_rho_432,scene_th_434,scene_ph_351) < f64(0.35)))return;
scene_p_345.px(scene_x_438,scene_y_440,WHITE);
if((scene_k_436 > f64(0.55))){const $items1271=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i1272:i32=0;$i1272<$items1271.length;$i1272++){const $bind1273:Array<f64>=$items1271[$i1272];let scene_dx_443:f64=$bind1273[0];let scene_dy_445:f64=$bind1273[1];scene_p_345.px((scene_x_438 + scene_dx_443),(scene_y_440 + scene_dy_445),scene_C_349[i32(6.0)]);}}
scene_p_345.glow(scene_x_438,scene_y_440,5.0,scene_C_349[i32(5.0)],(0.4 * scene_k_436));}
let scene_D_308:f64=3.0;let scene_R_310:f64=60.0;let scene_SY_312:f64=0.6;let scene_K_314:f64=2.4;let scene_EYE_316:f64=0.16;
function $cycle1266(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle1267(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}

export function drawNative(time:f64):void{const o=new Record446();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];scene_draw_306(canvas,time%3,o);}
