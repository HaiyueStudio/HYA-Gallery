// Native port of water/ripples; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record311{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record542{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
let $logical1596:bool=false;
let $logical1597:bool=false;
let $logical1598:bool=false;
let $logical1599:bool=false;
let $logical1600:bool=false;
let $logical1601:bool=false;
let $logical1602:bool=false;
let $logical1608:bool=false;
let $logical1614:bool=false;
let $logical1618:bool=false;
let $nullish1620:Array<f64>=changetype<Array<f64>>(0);
let $logical1622:bool=false;
let scene_C_498:Array<f64>=changetype<Array<f64>>(0);
let scene_t_495:f64=NaN;
let scene_p_494:Writer=changetype<Writer>(0);
function shared_ring_304(shared_p_315:Writer=changetype<Writer>(0),shared_cx_316:f64=NaN,shared_cy_317:f64=NaN,shared_r_318:f64=NaN,shared_sy_319:f64=NaN,shared_k_320:f64=NaN,shared_C_321:Array<f64>=changetype<Array<f64>>(0),$arg7:Record311=$object1594()):void{const $bind1595:Record311=$arg7;let shared_n_323:f64=(isNaN($bind1595.v_n)?2.0:$bind1595.v_n);let shared_gap_325:f64=(isNaN($bind1595.v_gap)?3.0:$bind1595.v_gap);let shared_half_327:f64=(isNaN($bind1595.v_half)?0.0:$bind1595.v_half);let shared_hot_329:bool=$bind1595.v_hot;let shared_glint_331:f64=(isNaN($bind1595.v_glint)?0.0:$bind1595.v_glint);let shared_seed_333:f64=(isNaN($bind1595.v_seed)?0.0:$bind1595.v_seed);let shared_wob_335:f64=(isNaN($bind1595.v_wob)?0.0:$bind1595.v_wob);if(($logical1596=(shared_k_320 <= f64(0.02)),$logical1596?true:(shared_r_318 < f64(0.5))))return;
{let shared_j_337:f64=0.0;for(;(shared_j_337 < f64(shared_n_323));shared_j_337++){let shared_rr_339:f64=(shared_r_318 - (shared_j_337 * shared_gap_325));
if((shared_rr_339 < f64(0.6)))break;
let shared_kj_341:f64=(shared_k_320 * ((1.0 - (shared_j_337 * 0.42))));let shared_m_343:f64=Math.max(6.0,Math.ceil(((shared_rr_339 * TAU) * 1.3)));let shared_need_345:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_341 * 1.25))));
{let shared_i_347:f64=0.0;for(;(shared_i_347 < f64(shared_m_343));shared_i_347++){let shared_a_349:f64=(((shared_i_347 / shared_m_343)) * TAU);let shared_s_351:f64=sin(shared_a_349);let shared_near_353:bool=(shared_s_351 > f64(0.0));
if(($logical1599=(($logical1597=(shared_half_327 > f64(0.0)),$logical1597?!(shared_near_353):false)),$logical1599?true:(($logical1598=(shared_half_327 < f64(0.0)),$logical1598?shared_near_353:false))))continue;
if((((noise((((shared_a_349 * 4.7) + (shared_seed_333 * 13.1)) + (shared_j_337 * 5.3)),shared_seed_333) * 0.65) + (noise(((shared_a_349 * 11.3) + (shared_seed_333 * 7.7)),(shared_seed_333 + 3.0)) * 0.35)) < f64(shared_need_345)))continue;
let shared_lit_355:f64=((shared_kj_341 * ((shared_near_353?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_349)))));
let shared_c_357:f64=(($logical1601=($logical1600=shared_hot_329,$logical1600?shared_near_353:false),$logical1601?(shared_j_337 == 0.0):false)?WHITE:shared_C_321[i32(((shared_lit_355 > f64(0.7))?6.0:((shared_lit_355 > f64(0.38))?5.0:4.0)))]);let shared_ra_359:f64=(truth(shared_wob_335)?(shared_rr_339 + (shared_wob_335 * noise((((shared_a_349 * 2.6) + (shared_seed_333 * 1.9)) + shared_j_337),(shared_seed_333 + 11.0)))):shared_rr_339);
let shared_x_361:f64=(shared_cx_316 + (cos(shared_a_349) * shared_ra_359));let shared_y_363:f64=(shared_cy_317 + ((shared_s_351 * shared_ra_359) * shared_sy_319));
shared_p_315.dot(shared_x_361,shared_y_363,shared_c_357);
if((shared_j_337 == 0.0))shared_p_315.light(shared_x_361,shared_y_363,shared_C_321[i32(4.0)],(0.3 * shared_lit_355));}}}}
if(($logical1602=(shared_glint_331 > f64(0.0)),$logical1602?(shared_half_327 >= f64(0.0)):false)){let shared_x_365:f64=(shared_cx_316 + (cos(2.05) * shared_r_318));let shared_y_367:f64=(shared_cy_317 + ((sin(2.05) * shared_r_318) * shared_sy_319));
shared_p_315.px(shared_x_365,shared_y_367,WHITE);
shared_p_315.glow(shared_x_365,shared_y_367,(3.0 + (shared_glint_331 * 2.0)),shared_C_321[i32(5.0)],(0.35 * shared_glint_331));}}
function scene_fn395(scene_a_396:f64=NaN):f64{return (2.0 + (((scene_RMAX_387 - 2.0)) * ease_outCubic((scene_a_396 / scene_LIFE_385))));
return NaN;}
function scene_fn402(scene_a_403:f64=NaN):f64{return (pow((1.0 - (scene_a_403 / scene_LIFE_385)),1.5) * Math.min(1.0,(scene_a_403 / 0.08)));
return NaN;}
function scene_alive_369(scene_t_408:f64=NaN):Array<Array<f64>>{let scene_out_410:Array<Array<f64>>=[];
{let scene_k_412:f64=0.0;for(;((scene_k_412 * scene_EVERY_383) < f64(scene_LIFE_385));scene_k_412++){let scene_a_414:f64=(((((((scene_t_408 - (scene_k_412 * scene_EVERY_383))) % scene_D_379)) + scene_D_379)) % scene_D_379);
if((scene_a_414 < f64(scene_LIFE_385)))scene_out_410.push([scene_a_414,round(((((((((scene_t_408 - scene_a_414)) % scene_D_379)) + scene_D_379)) % scene_D_379) / scene_EVERY_383))]);}}
return scene_out_410;
return changetype<Array<Array<f64>>>(0);}
function scene_surface_371(scene_p_420:Writer=changetype<Writer>(0),scene_C_421:Array<f64>=changetype<Array<f64>>(0),scene_t_422:f64=NaN):void{let scene_rs_424:Array<Array<f64>>=$array1604(scene_alive_369(scene_t_422),scene_fn428);
{let scene_Y_432:f64=Math.floor((-(scene_PATCH_389) * scene_SY_381));for(;(scene_Y_432 < f64((scene_PATCH_389 * scene_SY_381)));scene_Y_432++){let scene_X_434:f64=-(scene_PATCH_389);for(;(scene_X_434 < f64(scene_PATCH_389));scene_X_434++){let scene_x_436:f64=(scene_X_434 + 0.5);let scene_y_438:f64=(scene_Y_432 + 0.5);let scene_z_440:f64=(scene_y_438 / scene_SY_381);let scene_r_442:f64=hypot(scene_x_436,scene_z_440);let scene_e_444:f64=(scene_r_442 / scene_PATCH_389);
if((scene_e_444 > f64(1.0)))continue;
let scene_edge_446:f64=(1.0 - smooth(0.6,1.0,scene_e_444));
scene_p_420.blend(scene_x_436,scene_y_438,scene_C_421[i32(1.0)],(0.55 * scene_edge_446));
let scene_slope_448:f64=0.0;
{const $items1605=scene_rs_424;for(let $i1606:i32=0;$i1606<$items1605.length;$i1606++){const $bind1607:Array<f64>=$items1605[$i1606];let scene_R_451:f64=$bind1607[0];let scene_k_453:f64=$bind1607[1];let scene_w_455:f64=$bind1607[2];{let scene_d_457:f64=(scene_r_442 - scene_R_451);
if(($logical1608=(scene_d_457 > f64((2.2 * scene_w_455))),$logical1608?true:(scene_d_457 < f64((-(2.2) * scene_w_455)))))continue;
(scene_slope_448 += (((scene_k_453 * exp(-((pow(((scene_d_457 / scene_w_455)),2.0))))) * -(sin((scene_d_457 * 1.15)))) * 1.15));}}}
if((scene_slope_448 == 0.0))continue;
let scene_face_459:f64=(scene_slope_448 * ((-((((scene_x_436 * -(0.55)) + (scene_z_440 * -(0.84))))) / Math.max(1.0,scene_r_442))));
if((scene_face_459 > f64(0.18)))scene_p_420.blend(scene_x_436,scene_y_438,((scene_face_459 > f64(0.6))?scene_C_421[i32(5.0)]:scene_C_421[i32(4.0)]),(Math.min(0.9,(((scene_face_459 - 0.18)) * 2.2)) * scene_edge_446));else if((scene_face_459 < f64(-(0.25))))scene_p_420.blend(scene_x_436,scene_y_438,scene_C_421[i32(0.0)],(Math.min(0.8,(((-(scene_face_459) - 0.25)) * 2.0)) * scene_edge_446));}}}}
function scene_fn428($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>{const $bind1609:Array<f64>=$arg0;let scene_a_430:f64=$bind1609[0];return [scene_radius_391(scene_a_430),scene_power_398(scene_a_430),(3.0 + (scene_a_430 * 2.2))];
return changetype<Array<f64>>(0);}
function scene_rings_373(scene_p_466:Writer=changetype<Writer>(0),scene_C_467:Array<f64>=changetype<Array<f64>>(0),scene_t_468:f64=NaN,scene_half_469:f64=NaN):void{{const $items1610=scene_alive_369(scene_t_468);for(let $i1611:i32=0;$i1611<$items1610.length;$i1611++){const $bind1612:Array<f64>=$items1610[$i1611];let scene_a_472:f64=$bind1612[0];let scene_i_474:f64=$bind1612[1];{let scene_R_476:f64=scene_radius_391(scene_a_472);let scene_k_478:f64=scene_power_398(scene_a_472);
shared_ring_304(scene_p_466,0.0,0.0,scene_R_476,scene_SY_381,(0.85 * scene_k_478),scene_C_467,$object1613(2.0,(3.0 + (scene_a_472 * 1.4)),scene_half_469,(scene_a_472 < f64(0.14)),(($logical1614=(scene_half_469 > f64(0.0)),$logical1614?(scene_a_472 > f64(0.1)):false)?scene_k_478:0.0),(scene_i_474 + 1.0),(0.4 + (scene_a_472 * 1.1))));}}}}
function scene_drawBack_375(scene_p_484:Writer=changetype<Writer>(0),scene_t_485:f64=NaN,scene_o_486:Record542=changetype<Record542>(0)):void{let scene_C_488:Array<f64>=fit(scene_o_486.v_palette,8.0);
scene_surface_371(scene_p_484,scene_C_488,scene_t_485);
scene_rings_373(scene_p_484,scene_C_488,scene_t_485,-(1.0));}
function scene_draw_377($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_496:Record542=changetype<Record542>(0)):void{scene_p_494=$arg0;scene_t_495=$arg1;scene_C_498=fit(scene_o_496.v_palette,8.0);let scene_S_500:f64=scene_o_496.v_seed;
scene_rings_373(scene_p_494,scene_C_498,scene_t_495,1.0);
{const $items1615=scene_alive_369(scene_t_495);for(let $i1616:i32=0;$i1616<$items1615.length;$i1616++){const $bind1617:Array<f64>=$items1615[$i1616];let scene_a_503:f64=$bind1617[0];{if((scene_a_503 < f64(0.08))){scene_p_494.px(0.0,0.0,WHITE);
scene_p_494.px(-(1.0),0.0,scene_C_498[i32(6.0)]);
scene_p_494.px(1.0,0.0,scene_C_498[i32(6.0)]);
scene_p_494.glow(0.0,0.0,8.0,scene_C_498[i32(5.0)],(0.5 * ((1.0 - (scene_a_503 / 0.08)))));}
let scene_b_505:f64=(scene_a_503 - 0.04);let scene_h_507:f64=((90.0 * scene_b_505) - (((0.5 * 700.0) * scene_b_505) * scene_b_505));
if(($logical1618=(scene_b_505 > f64(0.0)),$logical1618?(scene_h_507 > f64(0.0)):false)){scene_p_494.px(0.0,-(scene_h_507),WHITE);
scene_p_494.px(0.0,(-(scene_h_507) + 1.0),scene_C_498[i32(5.0)]);}}}}
$cycle1619(scene_t_495,scene_D_379,10.0,(scene_S_500 + 5.0),scene_fn511,scene_fn518);
scene_p_494.glow(0.0,0.0,40.0,scene_C_498[i32(4.0)],0.14);
scene_p_494.glow(0.0,0.0,14.0,scene_C_498[i32(5.0)],0.12);}
function scene_fn511(scene_g_512:Rng=changetype<Rng>(0)):f64{return scene_g_512.range(0.25,0.45);
return NaN;}
function scene_fn518(scene_age_519:f64=NaN,scene_life_520:f64=NaN,scene_r_521:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_all_523:Array<Array<f64>>=scene_alive_369(scene_t_495);const $bind1621:Array<f64>=($nullish1620=scene_all_523[i32(Math.floor((scene_r_521.next() * scene_all_523.length)))],($nullish1620==null?[0.0]:$nullish1620));let scene_a_526:f64=$bind1621[0];
let scene_ang_528:f64=scene_r_521.range(0.3,(Math.PI - 0.3));let scene_R_530:f64=scene_radius_391(scene_a_526);let scene_k_532:f64=(sin((((Math.PI * scene_age_519)) / scene_life_520)) * scene_power_398(scene_a_526));
if(($logical1622=(scene_k_532 < f64(0.15)),$logical1622?true:(scene_R_530 < f64(6.0))))return;
let scene_x_534:f64=(cos(scene_ang_528) * scene_R_530);let scene_y_536:f64=((sin(scene_ang_528) * scene_R_530) * scene_SY_381);
scene_p_494.px(scene_x_534,scene_y_536,WHITE);
if((scene_k_532 > f64(0.5))){const $items1623=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i1624:i32=0;$i1624<$items1623.length;$i1624++){const $bind1625:Array<f64>=$items1623[$i1624];let scene_dx_539:f64=$bind1625[0];let scene_dy_541:f64=$bind1625[1];scene_p_494.px((scene_x_534 + scene_dx_539),(scene_y_536 + scene_dy_541),scene_C_498[i32(6.0)]);}}
scene_p_494.glow(scene_x_534,scene_y_536,5.0,scene_C_498[i32(5.0)],(0.4 * scene_k_532));}
let scene_D_379:f64=2.0;let scene_SY_381:f64=0.26;let scene_EVERY_383:f64=0.5;let scene_LIFE_385:f64=2.0;let scene_RMAX_387:f64=60.0;let scene_PATCH_389:f64=64.0;
let scene_radius_391:((a0:f64)=>f64)=scene_fn395;
let scene_power_398:((a0:f64)=>f64)=scene_fn402;
function $object1594():Record311{const r=new Record311();return r;}
function $array1604(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object1613(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64,a5:f64,a6:f64):Record311{const r=new Record311();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_glint=a4;r.v_seed=a5;r.v_wob=a6;return r;}
function $cycle1619(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}

export function drawNative(time:f64):void{const o=new Record542();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];scene_drawBack_375(canvas,time%2,o);scene_draw_377(canvas,time%2,o);}
