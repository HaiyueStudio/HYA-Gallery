// Native port of melee/thrust; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record623{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_reach:f64=NaN;v_seed:f64=NaN;}
class Record1770{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record1805{v_off:f64=NaN;v_x0:f64=NaN;v_t0:f64=NaN;v_w:f64=NaN;v_hot:bool=false;v_len:f64=NaN;}
class Record1881{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1909{v_x:f64=NaN;v_y:f64=NaN;v_l:f64=NaN;v_v:f64=NaN;v_t:f64=NaN;}
class support_Class314{v_list:Array<Record701>=changetype<Array<Record701>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record666=$object2823()){(this.v_list = []);
(this.v_ground = ($nullish2824=support_opts_320.v_ground,($nullish2824==null?(support_fn323):$nullish2824)));}
add(support_b_330:Record701=changetype<Record701>(0)):void{let support_life_332:f64=($nullish2812=support_b_330.v_life,(isNaN($nullish2812)?1.0:$nullish2812));
this.v_list.push($object2813(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record701=this.v_list[i32(support_i_344)];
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
if(($logical2816=($logical2815=(support_b_346.v_g <= f64(0.0)),$logical2815?true:(support_b_346.v_y < f64(support_floor_348))),$logical2816?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical2817=(support_b_346.v_bounce > f64(0.0)),$logical2817?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items2818=this.v_list;for(let $i2819:i32=0;$i2819<$items2818.length;$i2819++){let support_b_358:Record701=$items2818[$i2819];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array2821((($nullish2822=support_b_358.v_ramp,($nullish2822==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish2822))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record644{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record656{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record701{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record666{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical2783:bool=false;
let $logical2788:bool=false;
let $logical2796:bool=false;
let $logical2801:bool=false;
let $logical2806:bool=false;
let $logical2807:bool=false;
let $logical2808:bool=false;
let $logical2809:bool=false;
let $nullish2812:f64=NaN;
let $logical2815:bool=false;
let $logical2816:bool=false;
let $logical2817:bool=false;
let $nullish2820:Array<f64>=changetype<Array<f64>>(0);
let $nullish2822:Array<f64>=changetype<Array<f64>>(0);
let $nullish2824:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_y0_591:f64=NaN;
let scene_s_585:Record1805=changetype<Record1805>(0);
let scene_struck_546:bool=false;
let scene_t_544:f64=NaN;
let scene_lines_542:Array<Record1909>=changetype<Array<Record1909>>(0);
let scene_streaks_535:Array<Record1805>=changetype<Array<Record1805>>(0);
let scene_TY_533:f64=NaN;
let scene_TX_531:f64=NaN;
let scene_HY_529:f64=NaN;
let scene_HX_527:f64=NaN;
let scene_lights_525:Lights=changetype<Lights>(0);
let scene_ps_520:Particles=changetype<Particles>(0);
let scene_Rg_518:Rng=changetype<Rng>(0);
let scene_C_516:Array<f64>=changetype<Array<f64>>(0);
let scene_o_514:Record623=changetype<Record623>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array2782(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical2783=(support_r_434 <= f64(0.0)),$logical2783?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array2784(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function scene_longStar_465(scene_p_482:Writer=changetype<Writer>(0),scene_x_483:f64=NaN,scene_y_484:f64=NaN,scene_L_485:f64=NaN,scene_k_486:f64=NaN,scene_C_487:Array<f64>=changetype<Array<f64>>(0)):void{if((scene_L_485 < f64(1.0)))return;
let scene_arms_489:Array<Array<f64>>=[[1.0,0.0,scene_L_485],[-(1.0),0.0,(scene_L_485 * 0.7)],[0.0,-(1.0),(scene_L_485 * 0.42)],[0.0,1.0,(scene_L_485 * 0.42)]];
{const $items2785=scene_arms_489;for(let $i2786:i32=0;$i2786<$items2785.length;$i2786++){const $bind2787:Array<f64>=$items2785[$i2786];let scene_dx_492:f64=$bind2787[0];let scene_dy_494:f64=$bind2787[1];let scene_len_496:f64=$bind2787[2];{let scene_d_498:f64=1.0;for(;(scene_d_498 <= f64(scene_len_496));(scene_d_498 += 0.5)){let scene_u_500:f64=(scene_d_498 / scene_len_496);let scene_c_502:f64=((scene_u_500 < f64(0.3))?WHITE:((scene_u_500 < f64(0.65))?scene_C_487[i32(5.0)]:scene_C_487[i32(4.0)]));
scene_p_482.dot((scene_x_483 + (scene_dx_492 * scene_d_498)),(scene_y_484 + (scene_dy_494 * scene_d_498)),scene_c_502,((scene_u_500 < f64(0.7))?1.0:(1.0 - (((scene_u_500 - 0.7)) / 0.35))));
if(($logical2788=(scene_u_500 < f64(0.25)),$logical2788?(scene_len_496 > f64(6.0)):false))((scene_p_482.dot(((scene_x_483 + (scene_dx_492 * scene_d_498)) - scene_dy_494),((scene_y_484 + (scene_dy_494 * scene_d_498)) + scene_dx_492),scene_C_487[i32(5.0)]) , scene_p_482.dot(((scene_x_483 + (scene_dx_492 * scene_d_498)) + scene_dy_494),((scene_y_484 + (scene_dy_494 * scene_d_498)) - scene_dx_492),scene_C_487[i32(5.0)])));}}}}
{const $items2789=[[1.0,1.0],[1.0,-(1.0)],[-(1.0),1.0],[-(1.0),-(1.0)]];for(let $i2790:i32=0;$i2790<$items2789.length;$i2790++){const $bind2791:Array<f64>=$items2789[$i2790];let scene_dx_505:f64=$bind2791[0];let scene_dy_507:f64=$bind2791[1];{let scene_d_509:f64=1.0;for(;(scene_d_509 <= f64(Math.min(3.0,(scene_L_485 * 0.14))));scene_d_509++)scene_p_482.px((scene_x_483 + (scene_dx_505 * scene_d_509)),(scene_y_484 + (scene_dy_507 * scene_d_509)),((scene_d_509 < f64(2.0))?scene_C_487[i32(5.0)]:scene_C_487[i32(4.0)]));}}}
scene_p_482.px(scene_x_483,scene_y_484,WHITE);
scene_p_482.glow(scene_x_483,scene_y_484,(6.0 + (scene_L_485 * 1.3)),scene_C_487[i32(4.0)],(0.35 * scene_k_486));
scene_p_482.glow(scene_x_483,scene_y_484,(3.0 + (scene_L_485 * 0.4)),WHITE,(0.3 * scene_k_486));}
function scene_create_467($arg0:Record623=changetype<Record623>(0)):Record1881{scene_o_514=$arg0;scene_C_516=fit(scene_o_514.v_palette,7.0);scene_Rg_518=new Rng(scene_o_514.v_seed);scene_ps_520=new Particles(scene_Rg_518,scene_fn523,scene_o_514.v_sparks,0);scene_lights_525=new Lights();
scene_HX_527=9.0;scene_HY_529=-(20.0);scene_TX_531=(scene_HX_527 + scene_o_514.v_reach);scene_TY_533=scene_HY_529;
scene_streaks_535=$array2793([-(7.0),-(4.0),-(2.0),0.0,2.0,4.0,7.0],scene_fn539);
scene_lines_542=[];
scene_t_544=0.0;scene_struck_546=false;
return $object2794(scene_fn550,scene_fn574);
return changetype<Record1881>(0);}
function scene_fn523($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn539(scene_off_540:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record1805{return ($object2795(scene_off_540,(((scene_HX_527 + 1.0) + scene_Rg_518.range(0.0,5.0)) + (Math.abs(scene_off_540) * 0.6)),(scene_Rg_518.range(0.0,0.02) + (Math.abs(scene_off_540) * 0.003)),((scene_off_540 == 0.0)?2.0:1.0),(scene_off_540 == 0.0),scene_Rg_518.range(0.75,1.0)));
return changetype<Record1805>(0);}
function scene_fn550(scene_dt_551:f64=NaN):void{(scene_t_544 += scene_dt_551);
if(($logical2796=(scene_t_544 < f64((scene_OUT_469 + 0.08))),$logical2796?scene_Rg_518.chance(0.5):false)){let scene_s_553:f64=scene_Rg_518.sign();
scene_lines_542.push($object2797((scene_HX_527 + scene_Rg_518.range(0.0,(scene_o_514.v_reach * 0.6))),(scene_HY_529 + (scene_s_553 * scene_Rg_518.range(7.0,17.0))),scene_Rg_518.range(18.0,42.0),scene_Rg_518.range(200.0,340.0),scene_t_544));}
{let scene_i_555:f64=(scene_lines_542.length - 1.0);for(;(scene_i_555 >= f64(0.0));scene_i_555--)if(((scene_t_544 - scene_lines_542[i32(scene_i_555)].v_t) > f64(0.24)))scene_lines_542.splice(i32(scene_i_555),i32(1.0));}
{const $items2799=scene_lines_542;for(let $i2800:i32=0;$i2800<$items2799.length;$i2800++){let scene_l_557:Record1909=$items2799[$i2800];(scene_l_557.v_x += (scene_l_557.v_v * scene_dt_551));}}
if(($logical2801=!(scene_struck_546),$logical2801?(scene_t_544 >= f64(scene_OUT_469)):false)){(scene_struck_546 = true);
scene_lights_525.add(scene_TX_531,scene_TY_533,44.0,scene_C_516[i32(4.0)],0.45,0.3);
scene_lights_525.add(scene_TX_531,scene_TY_533,14.0,WHITE,0.6,0.06);
{let scene_i_559:f64=0.0;for(;(scene_i_559 < f64(12.0));scene_i_559++){let scene_a_561:f64=scene_Rg_518.range(-(0.55),0.45);let scene_sp_563:f64=scene_Rg_518.range(150.0,330.0);
scene_ps_520.spawn(0.0,scene_TX_531,scene_TY_533,(cos(scene_a_561) * scene_sp_563),((sin(scene_a_561) * scene_sp_563) - 30.0),scene_Rg_518.range(0.12,0.35));}}
{let scene_i_565:f64=0.0;for(;(scene_i_565 < f64(10.0));scene_i_565++){let scene_a_567:f64=(scene_Rg_518.range(-(0.9),0.9) + ((scene_Rg_518.chance(0.3)?Math.PI:0.0)));let scene_sp_569:f64=scene_Rg_518.range(40.0,120.0);
scene_ps_520.spawn(1.0,(scene_TX_531 + scene_Rg_518.range(-(6.0),2.0)),(scene_TY_533 + scene_Rg_518.range(-(2.0),2.0)),(cos(scene_a_567) * scene_sp_569),(sin(scene_a_567) * scene_sp_569),scene_Rg_518.range(0.25,0.5),(scene_Rg_518.chance(0.5)?scene_C_516[i32(5.0)]:scene_C_516[i32(4.0)]),0.6);}}
{let scene_i_571:f64=0.0;for(;(scene_i_571 < f64(4.0));scene_i_571++)scene_ps_520.spawn(6.0,(scene_TX_531 + scene_Rg_518.range(-(10.0),8.0)),(scene_TY_533 + scene_Rg_518.range(-(9.0),9.0)),0.0,-(3.0),scene_Rg_518.range(0.2,0.4),(scene_Rg_518.chance(0.5)?scene_C_516[i32(5.0)]:WHITE),scene_Rg_518.range(1.0,2.0),scene_Rg_518.range(0.06,0.2));}}
scene_ps_520.update(scene_dt_551);
scene_lights_525.update(scene_dt_551);}
function scene_fn574(scene_p_575:Writer=changetype<Writer>(0)):void{if((scene_t_544 < f64(0.05)))sparkle(scene_p_575,(scene_HX_527 + 2.0),scene_HY_529,((5.0 * ((1.0 - (scene_t_544 / 0.05)))) + 1.0),scene_C_516[i32(5.0)],scene_C_516[i32(3.0)],0.4);
{const $items2802=scene_lines_542;for(let $i2803:i32=0;$i2803<$items2802.length;$i2803++){let scene_l_577:Record1909=$items2802[$i2803];{let scene_k_579:f64=(((scene_t_544 - scene_l_577.v_t)) / 0.24);
{let scene_d_581:f64=0.0;for(;(scene_d_581 < f64((scene_l_577.v_l * ((1.0 - (scene_k_579 * 0.6))))));scene_d_581++)scene_p_575.dot((scene_l_577.v_x - scene_d_581),scene_l_577.v_y,((scene_d_581 < f64(3.0))?WHITE:((scene_d_581 < f64((scene_l_577.v_l * 0.4)))?scene_C_516[i32(5.0)]:scene_C_516[i32(3.0)])),(((1.0 - (scene_d_581 / scene_l_577.v_l))) * ((1.0 - scene_k_579))));}}}}
let scene_pull_583:f64=smooth((scene_OUT_469 + scene_HOLD_471),((scene_OUT_469 + scene_HOLD_471) + scene_PULL_473),scene_t_544);
{const $items2804=scene_streaks_535;for(let $i2805:i32=0;$i2805<$items2804.length;$i2805++){scene_s_585=$items2804[$i2805];{let scene_u_587:f64=clamp((((scene_t_544 - scene_s_585.v_t0)) / scene_OUT_469));let scene_head_589:f64=ease_outExpo(scene_u_587);
if(($logical2806=(scene_u_587 <= f64(0.0)),$logical2806?true:(scene_pull_583 >= f64(1.0))))continue;
scene_y0_591=(scene_HY_529 + scene_s_585.v_off);let scene_end_593:f64=(scene_s_585.v_x0 + (((scene_TX_531 - scene_s_585.v_x0)) * scene_s_585.v_len));let scene_x1_595:f64=(scene_s_585.v_x0 + (((scene_end_593 - scene_s_585.v_x0)) * scene_head_589));let scene_xa_597:f64=(scene_s_585.v_x0 + (((scene_end_593 - scene_s_585.v_x0)) * Math.max(scene_pull_583,(((scene_head_589 * 0.35) * ((1.0 - scene_s_585.v_len))) * 3.0))));
let scene_yAt_599:((a0:f64)=>f64)=scene_fn603;
{let scene_x_606:f64=scene_xa_597;for(;(scene_x_606 <= f64(scene_x1_595));(scene_x_606 += 0.5)){let scene_v_608:f64=(((scene_x_606 - scene_xa_597)) / Math.max(1.0,(scene_x1_595 - scene_xa_597)));let scene_c_610:f64=((scene_v_608 > f64(0.88))?WHITE:(scene_s_585.v_hot?(((scene_v_608 > f64(0.35))?scene_C_516[i32(6.0)]:scene_C_516[i32(5.0)])):((scene_v_608 > f64(0.55))?scene_C_516[i32(5.0)]:((scene_v_608 > f64(0.25))?scene_C_516[i32(4.0)]:scene_C_516[i32(3.0)]))));
scene_p_575.dot(scene_x_606,scene_yAt_599(scene_x_606),scene_c_610,((scene_v_608 < f64(0.12))?(scene_v_608 / 0.12):1.0));
if(($logical2807=(scene_s_585.v_w > f64(1.0)),$logical2807?(scene_v_608 > f64(0.1)):false))scene_p_575.dot(scene_x_606,(scene_yAt_599(scene_x_606) + 1.0),((scene_v_608 > f64(0.6))?scene_C_516[i32(5.0)]:scene_C_516[i32(3.0)]),((scene_v_608 < f64(0.2))?(scene_v_608 / 0.2):1.0));}}}}}
if((scene_t_544 < f64(((scene_OUT_469 + scene_HOLD_471) + scene_PULL_473))))scene_p_575.glowLine((scene_HX_527 + (((scene_TX_531 - scene_HX_527)) * scene_pull_583)),scene_HY_529,(scene_HX_527 + (((scene_TX_531 - scene_HX_527)) * ease_outExpo(clamp((scene_t_544 / scene_OUT_469))))),scene_TY_533,6.0,scene_C_516[i32(4.0)],(0.22 * ((1.0 - scene_pull_583))));
let scene_q_612:f64=(scene_t_544 - scene_OUT_469);
if(($logical2808=(scene_q_612 >= f64(0.0)),$logical2808?(scene_q_612 < f64(0.4)):false)){let scene_g_614:f64=((ease_outBack(clamp((scene_q_612 / 0.04)),2.4) * ((1.0 - smooth(0.08,0.4,scene_q_612)))) * ((1.0 + (0.12 * sin((scene_q_612 * 70.0))))));
scene_longStar_465(scene_p_575,scene_TX_531,scene_TY_533,(24.0 * scene_g_614),(1.0 - (scene_q_612 / 0.4)),scene_C_516);}
if(($logical2809=(scene_q_612 >= f64(0.0)),$logical2809?(scene_q_612 < f64(0.2)):false)){let scene_k_616:f64=(scene_q_612 / 0.2);let scene_rx_618:f64=(2.0 + (7.0 * ease_outCubic(scene_k_616)));let scene_ry_620:f64=(4.0 + (12.0 * ease_outCubic(scene_k_616)));
{let scene_a_622:f64=0.0;for(;(scene_a_622 < f64(TAU));(scene_a_622 += 0.05))scene_p_575.dot((((scene_TX_531 + 4.0) + (10.0 * scene_k_616)) + (cos(scene_a_622) * scene_rx_618)),(scene_TY_533 + (sin(scene_a_622) * scene_ry_620)),((scene_k_616 < f64(0.3))?WHITE:scene_C_516[i32(5.0)]),(1.15 - scene_k_616));}}
scene_ps_520.draw();
scene_lights_525.draw();}
function scene_fn603(scene_x_604:f64=NaN):f64{return (scene_y0_591 + ((((scene_TY_533 - scene_y0_591)) * clamp((((scene_x_604 - scene_s_585.v_x0)) / ((scene_TX_531 - scene_s_585.v_x0))))) * 0.85));
return NaN;}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record644=$object2810(1.0,2.0,4.0);
let support_B_312:Record656=$object2811(0.0,1.0,2.0);
let scene_OUT_469:f64=0.07;
let scene_HOLD_471:f64=0.06;let scene_PULL_473:f64=0.2;
function $array2782(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array2784(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2792(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record1770{const r=new Record1770();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $array2793(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record1805)):Array<Record1805>{const out=new Array<Record1805>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object2794(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record1881{const r=new Record1881();r.v_update=a0;r.v_draw=a1;return r;}
function $object2795(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64):Record1805{const r=new Record1805();r.v_off=a0;r.v_x0=a1;r.v_t0=a2;r.v_w=a3;r.v_hot=a4;r.v_len=a5;return r;}
function $object2797(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1909{const r=new Record1909();r.v_x=a0;r.v_y=a1;r.v_l=a2;r.v_v=a3;r.v_t=a4;return r;}
function $object2810(a0:f64,a1:f64,a2:f64):Record644{const r=new Record644();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object2811(a0:f64,a1:f64,a2:f64):Record656{const r=new Record656();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object2813(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record701,a12:f64,a13:f64):Record701{const r=new Record701();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array2821(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object2823():Record666{const r=new Record666();return r;}
let savedFx:Record1881=changetype<Record1881>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record623();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_reach=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_467(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
