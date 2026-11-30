// Native port of water/bubbles; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record1113{v_x:f64=NaN;v_y:f64=NaN;v_r:f64=NaN;v_q:f64=NaN;v_i:f64=NaN;v_age:f64=NaN;v_vy:f64=NaN;}
class Record558{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
let $logical2100:bool=false;
let $logical2102:bool=false;
let $logical2103:bool=false;
let $logical2104:bool=false;
let scene_ph_511:f64=NaN;
let scene_C_509:Array<f64>=changetype<Array<f64>>(0);
let scene_p_505:Writer=changetype<Writer>(0);
let scene_rr_482:f64=NaN;
let scene_y_480:f64=NaN;
let scene_x_478:f64=NaN;
let scene_ST_475:Array<f64>=changetype<Array<f64>>(0);
let scene_fn_399:((a0:Record1113)=>void)=changetype<((a0:Record1113)=>void)>(0);
let scene_ry_371:f64=NaN;
let scene_rx_369:f64=NaN;
let scene_lit_363:f64=NaN;
let scene_r_361:f64=NaN;
let scene_y_360:f64=NaN;
let scene_x_359:f64=NaN;
let scene_C_358:Array<f64>=changetype<Array<f64>>(0);
let scene_p_357:Writer=changetype<Writer>(0);
function shared_fn309():Array<f64>{return $array2092(shared_ROCK_304,hex);
return changetype<Array<f64>>(0);}
function scene_fn330(scene_x_331:f64=NaN,scene_ph_332:f64=NaN):f64{return ((scene_TOP_321 + (sin(((scene_x_331 * 0.13) + ((scene_ph_332 * TAU) * 2.0))) * 1.1)) + (sin(((scene_x_331 * 0.051) - (scene_ph_332 * TAU))) * 1.3));
return NaN;}
function scene_fn340(scene_x_341:f64=NaN,scene_y_342:f64=NaN,scene_ph_343:f64=NaN):f64{let scene_u_345:f64=(scene_x_341 + (((scene_y_342 - scene_TOP_321)) * 0.32));let scene_s_347:f64=((sin(((scene_u_345 * 0.16) + (scene_ph_343 * TAU))) * 0.6) + (sin((((scene_u_345 * 0.07) - (scene_ph_343 * TAU)) + 1.0)) * 0.4));
return (Math.max(0.0,(scene_s_347 - 0.35)) / 0.65);
return NaN;}
function scene_bubble_311($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,scene_q_362:f64=NaN,$arg6:f64=NaN):void{scene_p_357=$arg0;scene_C_358=$arg1;scene_x_359=$arg2;scene_y_360=$arg3;scene_r_361=$arg4;scene_lit_363=$arg6;if((scene_r_361 < f64(0.9)))return scene_p_357.px(scene_x_359,scene_y_360,((scene_lit_363 > f64(0.3))?WHITE:((scene_r_361 < f64(0.7))?scene_C_358[i32(5.0)]:scene_C_358[i32(6.0)])));
if((scene_r_361 < f64(1.5))){let scene_X_365:f64=Math.floor(scene_x_359);let scene_Y_367:f64=Math.floor(scene_y_360);
scene_p_357.px(scene_X_365,scene_Y_367,WHITE);
scene_p_357.px((scene_X_365 + 1.0),scene_Y_367,scene_C_358[i32(6.0)]);
scene_p_357.px(scene_X_365,(scene_Y_367 + 1.0),scene_C_358[i32(5.0)]);
scene_p_357.px((scene_X_365 + 1.0),(scene_Y_367 + 1.0),scene_C_358[i32(4.0)]);
scene_p_357.glow((scene_x_359 + 0.5),(scene_y_360 + 0.5),3.0,scene_C_358[i32(5.0)],(0.12 + (0.2 * scene_lit_363)));
return;}
scene_rx_369=(scene_r_361 * ((1.0 + scene_q_362)));scene_ry_371=(scene_r_361 * ((1.0 - scene_q_362)));
scene_p_357.shade(((scene_x_359 - scene_rx_369) - 1.0),((scene_y_360 - scene_ry_371) - 1.0),((scene_x_359 + scene_rx_369) + 1.0),((scene_y_360 + scene_ry_371) + 1.0),scene_fn377);
scene_p_357.px(round((scene_x_359 - (scene_rx_369 * 0.45))),round((scene_y_360 - (scene_ry_371 * 0.45))),WHITE);
if((scene_r_361 >= f64(2.5)))scene_p_357.px((round((scene_x_359 - (scene_rx_369 * 0.45))) + 1.0),round((scene_y_360 - (scene_ry_371 * 0.45))),scene_C_358[i32(6.0)]);
if((scene_r_361 >= f64(2.0)))scene_p_357.px(round((scene_x_359 + (scene_rx_369 * 0.5))),round((scene_y_360 + (scene_ry_371 * 0.5))),scene_C_358[i32(6.0)]);
scene_p_357.glow(scene_x_359,scene_y_360,((scene_r_361 * 2.4) + 2.0),scene_C_358[i32(5.0)],(0.12 + (0.3 * scene_lit_363)));}
function scene_fn377(scene_px_378:f64=NaN,scene_py_379:f64=NaN,scene_out_380:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_382:f64=(((scene_px_378 - scene_x_359)) / scene_rx_369);let scene_dy_384:f64=(((scene_py_379 - scene_y_360)) / scene_ry_371);let scene_d_386:f64=(hypot(scene_dx_382,scene_dy_384) * scene_r_361);
if((scene_d_386 > f64((scene_r_361 + 0.5))))return NaN;
let scene_l_388:f64=((((-(scene_dx_382) - scene_dy_384)) / Math.SQRT2) / Math.max(0.01,(scene_d_386 / scene_r_361)));
if((scene_d_386 > f64((scene_r_361 - 0.6))))(scene_out_380.c = ((scene_l_388 > f64(0.45))?scene_C_358[i32(6.0)]:((scene_l_388 < f64(-(0.55)))?scene_C_358[i32(3.0)]:scene_C_358[i32(4.0)])));else scene_p_357.blend(scene_px_378,scene_py_379,scene_C_358[i32(5.0)],(0.16 + (0.2 * scene_lit_363)));
return NaN;}
function scene_each_313(scene_t_397:f64=NaN,scene_S_398:f64=NaN,$arg2:((a0:Record1113)=>void)=changetype<((a0:Record1113)=>void)>(0)):void{scene_fn_399=$arg2;$cycle2093(scene_t_397,scene_D_319,46.0,scene_S_398,scene_fn403,scene_fn411);}
function scene_fn403(scene_g_404:Rng=changetype<Rng>(0)):f64{return scene_g_404.range(2.2,3.4);
return NaN;}
function scene_fn411(scene_age_412:f64=NaN,scene_life_413:f64=NaN,scene_r_414:Rng=changetype<Rng>(0),scene_i_415:f64=NaN):void{let scene_m_417:f64=scene_MOUTHS_390[i32((scene_i_415 % 3.0))];let scene_r0_419:f64=((scene_r_414.next() < f64(0.7))?scene_r_414.range(0.5,1.4):scene_r_414.range(1.6,2.6));let scene_vy_421:f64=((30.0 + (9.0 * scene_r0_419)) + scene_r_414.range(-(4.0),4.0));
let scene_wf_423:f64=scene_r_414.range(3.0,6.0);let scene_wa_425:f64=(0.8 + (scene_r0_419 * 1.2));let scene_ph0_427:f64=scene_r_414.range(0.0,TAU);let scene_drift_429:f64=scene_r_414.range(-(4.0),4.0);
let scene_y_431:f64=(-(2.0) - (scene_vy_421 * scene_age_412));let scene_k_433:f64=clamp((-(scene_y_431) / -(scene_TOP_321)));let scene_x_435:f64=((scene_m_417 + (scene_drift_429 * scene_k_433)) + ((sin(((scene_age_412 * scene_wf_423) + scene_ph0_427)) * scene_wa_425) * scene_k_433));
scene_fn_399($object2094(scene_x_435,scene_y_431,(scene_r0_419 * ((1.0 + (0.45 * scene_k_433)))),((0.12 * sin((((scene_age_412 * scene_wf_423) * 2.0) + scene_ph0_427))) * Math.min(1.0,(scene_r0_419 / 2.0))),scene_i_415,scene_age_412,scene_vy_421));}
function scene_drawBack_315(scene_p_441:Writer=changetype<Writer>(0),scene_t_442:f64=NaN,scene_o_443:Record558=changetype<Record558>(0)):void{let scene_C_445:Array<f64>=fit(scene_o_443.v_palette,8.0);let scene_ph_447:f64=(scene_t_442 / scene_D_319);
{let scene_Y_449:f64=(scene_TOP_321 - 2.0);for(;(scene_Y_449 < f64(0.0));scene_Y_449++){let scene_X_451:f64=-(scene_HALF_323);for(;(scene_X_451 < f64(scene_HALF_323));scene_X_451++){let scene_x_453:f64=(scene_X_451 + 0.5);let scene_y_455:f64=(scene_Y_449 + 0.5);let scene_sy_457:f64=scene_surfaceY_325(scene_x_453,scene_ph_447);
if((scene_y_455 < f64(scene_sy_457)))continue;
let scene_e_459:f64=(1.0 - smooth((scene_HALF_323 - 14.0),scene_HALF_323,Math.abs(scene_x_453)));let scene_depth_461:f64=(((scene_y_455 - scene_TOP_321)) / -(scene_TOP_321));
scene_p_441.blend(scene_x_453,scene_y_455,scene_C_445[i32(1.0)],(((0.22 + (0.22 * scene_depth_461))) * scene_e_459));
let scene_s_463:f64=((scene_shaft_334(scene_x_453,scene_y_455,scene_ph_447) * ((1.0 - (scene_depth_461 * 0.7)))) * scene_e_459);
if((scene_s_463 > f64(0.05)))scene_p_441.light(scene_x_453,scene_y_455,scene_C_445[i32(4.0)],(0.2 * scene_s_463));}}}
{let scene_X_465:f64=-(scene_HALF_323);for(;(scene_X_465 < f64(scene_HALF_323));scene_X_465++){let scene_x_467:f64=(scene_X_465 + 0.5);let scene_e_469:f64=(1.0 - smooth((scene_HALF_323 - 14.0),scene_HALF_323,Math.abs(scene_x_467)));let scene_s_471:f64=scene_shaft_334(scene_x_467,-(2.0),scene_ph_447);
let scene_c_473:f64=Math.max(0.0,(1.0 - (Math.abs(sin(((scene_x_467 * 0.42) + (sin(((scene_x_467 * 0.11) + ((scene_ph_447 * TAU) * 2.0))) * 2.2)))) * 2.4)));
if((((scene_s_471 * scene_c_473) * scene_e_469) > f64(0.05))){scene_p_441.light(scene_x_467,-(1.0),scene_C_445[i32(5.0)],(((0.5 * scene_s_471) * scene_c_473) * scene_e_469));
scene_p_441.light(scene_x_467,-(2.0),scene_C_445[i32(4.0)],(((0.25 * scene_s_471) * scene_c_473) * scene_e_469));
scene_p_441.light(scene_x_467,0.0,scene_C_445[i32(4.0)],(((0.3 * scene_s_471) * scene_c_473) * scene_e_469));}}}
scene_ST_475=shared_rock_306();
{const $items2095=[[-(9.0),-(1.5),2.4],[-(4.0),-(1.0),1.8],[3.5,-(1.2),2.2],[9.0,-(1.4),2.6],[0.0,-(0.6),1.4],[-(12.5),-(0.8),1.6]];for(let $i2096:i32=0;$i2096<$items2095.length;$i2096++){const $bind2097:Array<f64>=$items2095[$i2096];scene_x_478=$bind2097[0];scene_y_480=$bind2097[1];scene_rr_482=$bind2097[2];scene_p_441.shade(((scene_x_478 - scene_rr_482) - 1.0),((scene_y_480 - scene_rr_482) - 1.0),((scene_x_478 + scene_rr_482) + 1.0),((scene_y_480 + scene_rr_482) + 1.0),scene_fn488);}}
{const $items2098=scene_MOUTHS_390;for(let $i2099:i32=0;$i2099<$items2098.length;$i2099++){let scene_m_499:f64=$items2098[$i2099];scene_p_441.px(scene_m_499,-(1.0),scene_ST_475[i32(0.0)]);}}}
function scene_fn488(scene_px_489:f64=NaN,scene_py_490:f64=NaN,scene_out_491:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_493:f64=(scene_px_489 - scene_x_478);let scene_dy_495:f64=(scene_py_490 - scene_y_480);let scene_d_497:f64=hypot((scene_dx_493 * 1.1),scene_dy_495);
if(($logical2100=(scene_d_497 > f64((scene_rr_482 + 0.7))),$logical2100?true:(scene_py_490 > f64(0.0))))return NaN;
(scene_out_491.c = ((scene_d_497 > f64(scene_rr_482))?scene_ST_475[i32(0.0)]:(((scene_dx_493 + scene_dy_495) < f64((-(scene_rr_482) * 0.6)))?scene_ST_475[i32(5.0)]:(((scene_dx_493 + scene_dy_495) < f64((scene_rr_482 * 0.3)))?scene_ST_475[i32(3.0)]:scene_ST_475[i32(2.0)]))));
return NaN;}
function scene_draw_317($arg0:Writer=changetype<Writer>(0),scene_t_506:f64=NaN,scene_o_507:Record558=changetype<Record558>(0)):void{scene_p_505=$arg0;scene_C_509=fit(scene_o_507.v_palette,8.0);scene_ph_511=(scene_t_506 / scene_D_319);let scene_S_513:f64=scene_o_507.v_seed;
$cycle2101(scene_t_506,scene_D_319,26.0,(scene_S_513 + 7.0),scene_D_319,scene_fn519);
scene_each_313(scene_t_506,scene_S_513,scene_fn534);
{let scene_X_549:f64=-(scene_HALF_323);for(;(scene_X_549 < f64(scene_HALF_323));scene_X_549++){let scene_x_551:f64=(scene_X_549 + 0.5);let scene_y_553:f64=scene_surfaceY_325(scene_x_551,scene_ph_511);let scene_e_555:f64=(1.0 - smooth((scene_HALF_323 - 12.0),scene_HALF_323,Math.abs(scene_x_551)));
let scene_glint_557:bool=((sin(((scene_x_551 * 0.37) - ((scene_ph_511 * TAU) * 3.0))) * sin(((scene_x_551 * 0.13) + (scene_ph_511 * TAU)))) > f64(0.55));
scene_p_505.dot(scene_X_549,scene_y_553,(scene_glint_557?WHITE:scene_C_509[i32(5.0)]),(scene_e_555 * 1.3));
scene_p_505.dot(scene_X_549,(scene_y_553 + 1.0),scene_C_509[i32(3.0)],(scene_e_555 * 1.3));
if(((f64(i32(scene_X_549)&i32(3.0))) == 0.0))scene_p_505.glow(scene_x_551,(scene_y_553 + 1.0),7.0,scene_C_509[i32(5.0)],(((scene_glint_557?0.22:0.1)) * scene_e_555));}}}
function scene_fn519(scene_age_520:f64=NaN,scene_life_521:f64=NaN,scene_r_522:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_524:f64=(scene_r_522.range((-(scene_HALF_323) + 6.0),(scene_HALF_323 - 6.0)) + (sin(((((scene_age_520 / scene_D_319)) * TAU) + scene_r_522.range(0.0,TAU))) * 3.0));let scene_y_526:f64=((scene_TOP_321 + 6.0) + ((((scene_r_522.range(0.0,86.0) + (scene_age_520 * 4.0))) % 86.0)));
let scene_s_528:f64=scene_shaft_334(scene_x_524,scene_y_526,scene_ph_511);let scene_tw_530:f64=sin((((((scene_age_520 / scene_D_319)) * TAU) * 3.0) + scene_r_522.range(0.0,TAU)));
if(($logical2102=(scene_tw_530 < f64(-(0.3))),$logical2102?(scene_s_528 < f64(0.2)):false))return;
scene_p_505.px(scene_x_524,scene_y_526,((scene_s_528 > f64(0.4))?WHITE:((scene_tw_530 > f64(0.6))?scene_C_509[i32(5.0)]:scene_C_509[i32(4.0)])));
if((scene_s_528 > f64(0.4)))scene_p_505.glow(scene_x_524,scene_y_526,3.0,scene_C_509[i32(5.0)],(0.25 * scene_s_528));}
function scene_fn534(scene_b_535:Record1113=changetype<Record1113>(0)):void{let scene_sy_537:f64=scene_surfaceY_325(scene_b_535.v_x,scene_ph_511);
if((scene_b_535.v_y > f64((scene_sy_537 + scene_b_535.v_r))))scene_bubble_311(scene_p_505,scene_C_509,scene_b_535.v_x,scene_b_535.v_y,scene_b_535.v_r,scene_b_535.v_q,scene_shaft_334(scene_b_535.v_x,scene_b_535.v_y,scene_ph_511));else {let scene_since_539:f64=((((scene_sy_537 + scene_b_535.v_r) - scene_b_535.v_y)) / scene_b_535.v_vy);
if(($logical2103=(scene_since_539 < f64(0.12)),$logical2103?(scene_b_535.v_r >= f64(1.4)):false)){{let scene_a_541:f64=Math.PI;for(;(scene_a_541 <= f64((TAU + 0.01)));(scene_a_541 += (0.4 / scene_b_535.v_r)))scene_p_505.px((scene_b_535.v_x + (cos(scene_a_541) * scene_b_535.v_r)),(scene_sy_537 + ((sin(scene_a_541) * scene_b_535.v_r) * 0.9)),scene_C_509[i32(6.0)]);}
scene_p_505.px((scene_b_535.v_x - (scene_b_535.v_r * 0.4)),(scene_sy_537 - (scene_b_535.v_r * 0.6)),WHITE);}else if((scene_since_539 < f64((((scene_b_535.v_r >= f64(1.4))?0.32:0.2))))){let scene_k_543:f64=clamp((((scene_since_539 - (((scene_b_535.v_r >= f64(1.4))?0.12:0.0)))) / 0.2));let scene_w_545:f64=Math.max(1.0,((scene_b_535.v_r + 1.0) + (scene_k_543 * 4.0)));
{let scene_a_547:f64=0.0;for(;(scene_a_547 < f64(Math.PI));(scene_a_547 += (0.5 / scene_w_545)))if((sin(scene_a_547) > f64(0.15)))scene_p_505.dot((scene_b_535.v_x + (cos(scene_a_547) * scene_w_545)),(scene_sy_537 + ((sin(scene_a_547) * scene_w_545) * 0.3)),((scene_k_543 < f64(0.4))?WHITE:scene_C_509[i32(5.0)]),(1.2 - scene_k_543));}
if(($logical2104=(scene_b_535.v_r >= f64(1.4)),$logical2104?(scene_k_543 < f64(0.6)):false)){scene_p_505.px((scene_b_535.v_x - 2.0),((scene_sy_537 - 2.0) - (scene_k_543 * 4.0)),scene_C_509[i32(6.0)]);
scene_p_505.px((scene_b_535.v_x + 2.0),((scene_sy_537 - 3.0) - (scene_k_543 * 5.0)),scene_C_509[i32(6.0)]);}}}}
let shared_ROCK_304:Array<f64>=[4279833108.0,4281016098.0,4282331188.0,4283974986.0,4285816677.0,4288185482.0];
let shared_rock_306:(()=>Array<f64>)=shared_fn309;
let scene_D_319:f64=4.0;let scene_TOP_321:f64=-(92.0);let scene_HALF_323:f64=48.0;
let scene_surfaceY_325:((a0:f64,a1:f64)=>f64)=scene_fn330;
let scene_shaft_334:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn340;
let scene_MOUTHS_390:Array<f64>=[-(5.0),1.0,6.0];
function $array2092(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $cycle2093(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object2094(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record1113{const r=new Record1113();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_q=a3;r.v_i=a4;r.v_age=a5;r.v_vy=a6;return r;}
function $cycle2101(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}

export function drawNative(time:f64):void{const o=new Record558();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];scene_drawBack_315(canvas,time%4,o);scene_draw_317(canvas,time%4,o);}
