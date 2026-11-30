// Native port of melee/whip-crack; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record1592{v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record720{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_length:f64=NaN;v_seed:f64=NaN;}
class Record1866{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2178{v_a:f64=NaN;v_r:f64=NaN;v_v:f64=NaN;v_arc:f64=NaN;}
class Record2232{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record2261{v_p:Array<f64>=changetype<Array<f64>>(0);v_t:f64=NaN;}
class support_Class314{v_list:Array<Record798>=changetype<Array<Record798>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record763=$object3289()){(this.v_list = []);
(this.v_ground = ($nullish3290=support_opts_320.v_ground,($nullish3290==null?(support_fn323):$nullish3290)));}
add(support_b_330:Record798=changetype<Record798>(0)):void{let support_life_332:f64=($nullish3278=support_b_330.v_life,(isNaN($nullish3278)?1.0:$nullish3278));
this.v_list.push($object3279(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record798=this.v_list[i32(support_i_344)];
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
if(($logical3282=($logical3281=(support_b_346.v_g <= f64(0.0)),$logical3281?true:(support_b_346.v_y < f64(support_floor_348))),$logical3282?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3283=(support_b_346.v_bounce > f64(0.0)),$logical3283?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3284=this.v_list;for(let $i3285:i32=0;$i3285<$items3284.length;$i3285++){let support_b_358:Record798=$items3284[$i3285];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3287((($nullish3288=support_b_358.v_ramp,($nullish3288==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3288))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record741{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record753{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record798{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record763{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3243:bool=false;
let $logical3249:bool=false;
let $logical3257:bool=false;
let $logical3260:bool=false;
let $logical3266:bool=false;
let $logical3267:bool=false;
let $logical3268:bool=false;
let $logical3269:bool=false;
let $logical3270:bool=false;
let $logical3271:bool=false;
let $logical3272:bool=false;
let $logical3275:bool=false;
let $nullish3278:f64=NaN;
let $logical3281:bool=false;
let $logical3282:bool=false;
let $logical3283:bool=false;
let $nullish3286:Array<f64>=changetype<Array<f64>>(0);
let $nullish3288:Array<f64>=changetype<Array<f64>>(0);
let $nullish3290:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_tipTrail_627:Array<Record2261>=changetype<Array<Record2261>>(0);
let scene_cracked_625:bool=false;
let scene_t_623:f64=NaN;
let scene_slivers_616:Array<Record2178>=changetype<Array<Record2178>>(0);
let scene_spikes_607:Array<Record1592>=changetype<Array<Record1592>>(0);
let scene_shape_582:((a0:f64)=>Array<Array<f64>>)=changetype<((a0:f64)=>Array<Array<f64>>)>(0);
let scene_lam_575:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_TIP_573:Array<f64>=changetype<Array<f64>>(0);
let scene_HY_571:f64=NaN;
let scene_HX_569:f64=NaN;
let scene_L_567:f64=NaN;
let scene_lights_565:Lights=changetype<Lights>(0);
let scene_ps_560:Particles=changetype<Particles>(0);
let scene_Rg_558:Rng=changetype<Rng>(0);
let scene_C_556:Array<f64>=changetype<Array<f64>>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array3242(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical3243=(support_r_434 <= f64(0.0)),$logical3243?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array3244(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_star_465(shared_p_480:Writer=changetype<Writer>(0),shared_x_481:f64=NaN,shared_y_482:f64=NaN,shared_spikes_483:Array<Record1592>=changetype<Array<Record1592>>(0),shared_sc_484:f64=NaN,shared_th_485:f64=NaN,shared_core_486:f64=NaN,shared_body_487:f64=NaN,shared_inner_488:f64=NaN,shared_rim_489:f64=NaN):void{{const $items3245=[0.0,1.0,2.0];for(let $i3246:i32=0;$i3246<$items3245.length;$i3246++){let shared_pass_491:f64=$items3245[$i3246];{const $items3247=shared_spikes_483;for(let $i3248:i32=0;$i3248<$items3247.length;$i3248++){let shared_s_493:Record1592=$items3247[$i3248];{let shared_c_495:f64=cos(shared_s_493.v_a);let shared_sn_497:f64=sin(shared_s_493.v_a);let shared_L_499:f64=(shared_s_493.v_len * shared_sc_484);
{let shared_d_501:f64=0.0;for(;(shared_d_501 <= f64(shared_L_499));(shared_d_501 += 0.5)){let shared_hw0_503:f64=(((shared_s_493.v_w * shared_th_485) * ((1.0 - (shared_d_501 / shared_L_499)))) * Math.min(1.0,(0.5 + (shared_d_501 / 3.0))));let shared_hw_505:f64=((shared_pass_491 == 0.0)?(shared_hw0_503 + 0.8):((shared_pass_491 == 1.0)?shared_hw0_503:(shared_hw0_503 * 0.45)));
if(($logical3249=(shared_pass_491 == 2.0),$logical3249?(shared_d_501 > f64((shared_L_499 * 0.55))):false))break;
{let shared_o_507:f64=-(shared_hw_505);for(;(shared_o_507 <= f64(shared_hw_505));(shared_o_507 += 0.5))shared_p_480.px(((shared_x_481 + (shared_c_495 * shared_d_501)) - (shared_sn_497 * shared_o_507)),((shared_y_482 + (shared_sn_497 * shared_d_501)) + (shared_c_495 * shared_o_507)),((shared_pass_491 == 0.0)?shared_rim_489:((shared_pass_491 == 1.0)?(((shared_d_501 < f64((shared_L_499 * 0.35)))?shared_inner_488:shared_body_487)):shared_core_486)));}}}}}}}}
let shared_r_509:f64=((2.4 * shared_sc_484) * Math.sqrt(shared_th_485));
shared_p_480.circle(shared_x_481,shared_y_482,(shared_r_509 + 0.8),shared_inner_488);
shared_p_480.circle(shared_x_481,shared_y_482,shared_r_509,shared_core_486);}
function shared_sliver_467(shared_p_520:Writer=changetype<Writer>(0),shared_x_521:f64=NaN,shared_y_522:f64=NaN,shared_a_523:f64=NaN,shared_r_524:f64=NaN,shared_arc_525:f64=NaN,shared_c_526:f64=NaN,shared_k_527:f64=NaN):void{let shared_n_529:f64=Math.ceil(((shared_r_524 * shared_arc_525) * 2.2));
{let shared_j_531:f64=0.0;for(;(shared_j_531 <= f64(shared_n_529));shared_j_531++){let shared_u_533:f64=((shared_j_531 / shared_n_529) - 0.5);let shared_th_535:f64=(shared_a_523 + (shared_u_533 * shared_arc_525));let shared_w_537:f64=(1.4 * ((1.0 - (Math.abs(shared_u_533) * 2.0))));
{let shared_o_539:f64=(-(shared_w_537) * 0.5);for(;(shared_o_539 <= f64(((shared_w_537 * 0.5) + 0.01)));(shared_o_539 += 0.5))shared_p_520.dot((shared_x_521 + (cos(shared_th_535) * ((shared_r_524 + shared_o_539)))),(shared_y_522 + (sin(shared_th_535) * ((shared_r_524 + shared_o_539)))),shared_c_526,shared_k_527);}}}}
function scene_create_541(scene_o_554:Record720=changetype<Record720>(0)):Record2232{scene_C_556=fit(scene_o_554.v_palette,7.0);scene_Rg_558=new Rng(scene_o_554.v_seed);scene_ps_560=new Particles(scene_Rg_558,scene_fn563,scene_o_554.v_sparks,0);scene_lights_565=new Lights();
scene_L_567=scene_o_554.v_length;scene_HX_569=11.0;scene_HY_571=-(21.0);scene_TIP_573=[(scene_HX_569 + scene_L_567),(scene_HY_571 - 1.0)];
scene_lam_575=scene_fn579;
scene_shape_582=scene_fn586;
scene_spikes_607=$array3251([0.0,0.8,1.6,2.4,3.14,3.9,4.7,5.5],scene_fn612);
scene_slivers_616=$array3252([-(1.2),-(0.3),0.5,1.3],scene_fn620);
scene_t_623=0.0;scene_cracked_625=false;
scene_tipTrail_627=[];
return $object3253(scene_fn631,scene_fn649);
return changetype<Record2232>(0);}
function scene_fn563($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn579(scene_t_580:f64=NaN):f64{return (scene_L_567 * ((0.34 + (0.66 * ease_inQuad(clamp((((scene_t_580 - scene_ROLL0_543)) / scene_ROLL_545)))))));
return NaN;}
function scene_fn586(scene_t_587:f64=NaN):Array<Array<f64>>{let scene_l_589:f64=scene_lam_575(scene_t_587);let scene_r_591:f64=(6.5 - (3.5 * ((scene_l_589 / scene_L_567))));let scene_pts_593:Array<Array<f64>>=[];
let scene_recoil_595:f64=smooth((scene_CRACK_547 + 0.04),((scene_CRACK_547 + 0.04) + scene_RECOIL_549),scene_t_587);let scene_len_597:f64=(scene_L_567 * ((1.0 - (scene_recoil_595 * 0.85))));
{let scene_s_599:f64=0.0;for(;(scene_s_599 <= f64(scene_len_597));(scene_s_599 += 1.0)){let scene_x_601:f64=NaN;let scene_y_603:f64=NaN;
if((scene_s_599 <= f64(scene_l_589)))(((scene_x_601 = (scene_HX_569 + scene_s_599))) , ((scene_y_603 = (scene_HY_571 - ((sin((((Math.PI * scene_s_599)) / Math.max(scene_l_589,1.0))) * 2.5) * ((1.0 - (scene_l_589 / scene_L_567))))))));else if((scene_s_599 <= f64((scene_l_589 + (Math.PI * scene_r_591))))){let scene_th_605:f64=(((scene_s_599 - scene_l_589)) / scene_r_591);
(((scene_x_601 = ((scene_HX_569 + scene_l_589) + (sin(scene_th_605) * scene_r_591)))) , ((scene_y_603 = ((scene_HY_571 + scene_r_591) - (cos(scene_th_605) * scene_r_591)))));}else (((scene_x_601 = ((scene_HX_569 + scene_l_589) - (((scene_s_599 - scene_l_589) - (Math.PI * scene_r_591)))))) , ((scene_y_603 = (scene_HY_571 + (2.0 * scene_r_591)))));
if((scene_recoil_595 > f64(0.0)))(scene_y_603 += ((sin((((Math.PI * scene_s_599)) / scene_L_567)) * 6.0) * scene_recoil_595));
scene_pts_593.push([scene_x_601,scene_y_603]);}}
return scene_pts_593;
return changetype<Array<Array<f64>>>(0);}
function scene_fn612(scene_a_613:f64=NaN,scene_i_614:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record1592{return ($object3255((scene_a_613 + scene_Rg_558.range(-(0.15),0.15)),((((scene_i_614 == 0.0)?13.0:(truth((scene_i_614 % 2.0))?6.0:9.0))) + scene_Rg_558.range(0.0,3.0)),(1.4 + scene_Rg_558.range(0.0,0.5))));
return changetype<Record1592>(0);}
function scene_fn620(scene_a_621:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record2178{return ($object3256((scene_a_621 + scene_Rg_558.range(-(0.2),0.2)),scene_Rg_558.range(4.0,6.0),scene_Rg_558.range(80.0,120.0),scene_Rg_558.range(0.4,0.7)));
return changetype<Record2178>(0);}
function scene_fn631(scene_dt_632:f64=NaN):void{(scene_t_623 += scene_dt_632);
if(($logical3257=(scene_t_623 > f64((scene_CRACK_547 - 0.05))),$logical3257?(scene_t_623 < f64((scene_CRACK_547 + 0.01))):false)){let scene_pts_634:Array<Array<f64>>=scene_shape_582(scene_t_623);
scene_tipTrail_627.push($object3258(scene_pts_634[i32((scene_pts_634.length - 1.0))],scene_t_623));}
{let scene_i_636:f64=(scene_tipTrail_627.length - 1.0);for(;(scene_i_636 >= f64(0.0));scene_i_636--)if(((scene_t_623 - scene_tipTrail_627[i32(scene_i_636)].v_t) > f64(0.06)))scene_tipTrail_627.splice(i32(scene_i_636),i32(1.0));}
if(($logical3260=!(scene_cracked_625),$logical3260?(scene_t_623 >= f64(scene_CRACK_547)):false)){(scene_cracked_625 = true);
scene_lights_565.add(scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],46.0,scene_C_556[i32(4.0)],0.6,0.3);
scene_lights_565.add(scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],14.0,WHITE,0.8,0.07);
{let scene_i_638:f64=0.0;for(;(scene_i_638 < f64(16.0));scene_i_638++){let scene_a_640:f64=scene_Rg_558.range(-(1.3),1.2);let scene_sp_642:f64=scene_Rg_558.range(130.0,300.0);
scene_ps_560.spawn(0.0,scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],(cos(scene_a_640) * scene_sp_642),((sin(scene_a_640) * scene_sp_642) - 40.0),scene_Rg_558.range(0.12,0.36));}}
{let scene_i_644:f64=0.0;for(;(scene_i_644 < f64(3.0));scene_i_644++)scene_ps_560.spawn(8.0,(scene_TIP_573[i32(0.0)] + scene_Rg_558.range(-(2.0),3.0)),(scene_TIP_573[i32(1.0)] + scene_Rg_558.range(-(2.0),2.0)),scene_Rg_558.range(10.0,40.0),-(scene_Rg_558.range(6.0,18.0)),scene_Rg_558.range(0.5,0.8),scene_C_556[i32(2.0)],scene_Rg_558.range(2.5,4.0),scene_Rg_558.range(0.02,0.06));}
{let scene_i_646:f64=0.0;for(;(scene_i_646 < f64(4.0));scene_i_646++)scene_ps_560.spawn(6.0,(scene_TIP_573[i32(0.0)] + scene_Rg_558.range(-(8.0),10.0)),(scene_TIP_573[i32(1.0)] + scene_Rg_558.range(-(8.0),8.0)),0.0,-(3.0),scene_Rg_558.range(0.2,0.4),(scene_Rg_558.chance(0.5)?scene_C_556[i32(5.0)]:WHITE),scene_Rg_558.range(0.8,1.8),scene_Rg_558.range(0.05,0.2));}}
scene_ps_560.update(scene_dt_632);
scene_lights_565.update(scene_dt_632);}
function scene_fn649(scene_p_650:Writer=changetype<Writer>(0)):void{let scene_end_652:f64=((scene_CRACK_547 + 0.04) + scene_RECOIL_549);
if((scene_t_623 < f64(scene_end_652))){let scene_fade_654:f64=(1.0 - smooth((scene_end_652 - 0.06),scene_end_652,scene_t_623));
if((scene_t_623 < f64(scene_CRACK_547))){const $items3261=[[0.03,scene_C_556[i32(1.0)],0.5],[0.015,scene_C_556[i32(2.0)],0.7]];for(let $i3262:i32=0;$i3262<$items3261.length;$i3262++){const $bind3263:Array<f64>=$items3261[$i3262];let scene_lag_657:f64=$bind3263[0];let scene_c_659:f64=$bind3263[1];let scene_a_661:f64=$bind3263[2];{let scene_old_663:Array<Array<f64>>=scene_shape_582(Math.max(0.0,(scene_t_623 - scene_lag_657)));
{let scene_i_665:f64=1.0;for(;(scene_i_665 < f64(scene_old_663.length));(scene_i_665 += 2.0))scene_p_650.dot(scene_old_663[i32(scene_i_665)][i32(0.0)],scene_old_663[i32(scene_i_665)][i32(1.0)],scene_c_659,scene_a_661);}}}}
let scene_pts_667:Array<Array<f64>>=scene_shape_582(scene_t_623);let scene_n_669:f64=scene_pts_667.length;let scene_l_671:f64=scene_lam_575(scene_t_623);let scene_r_673:f64=(6.5 - (3.5 * ((scene_l_671 / scene_L_567))));
{let scene_i_675:f64=1.0;for(;(scene_i_675 < f64(scene_n_669));scene_i_675++){const $bind3264:Array<f64>=scene_pts_667[i32((scene_i_675 - 1.0))];let scene_x0_678:f64=$bind3264[0];let scene_y0_680:f64=$bind3264[1];const $bind3265:Array<f64>=scene_pts_667[i32(scene_i_675)];let scene_x1_683:f64=$bind3265[0];let scene_y1_685:f64=$bind3265[1];let scene_u_687:f64=(scene_i_675 / scene_n_669);let scene_s_689:f64=scene_i_675;
let scene_inLoop_691:bool=($logical3267=($logical3266=(scene_t_623 < f64(scene_CRACK_547)),$logical3266?(scene_s_689 > f64(scene_l_671)):false),$logical3267?(scene_s_689 < f64((scene_l_671 + (Math.PI * scene_r_673)))):false);let scene_lead_693:bool=($logical3268=scene_inLoop_691,$logical3268?(Math.abs(((scene_s_689 - scene_l_671) - (((Math.PI * scene_r_673)) / 2.0))) < f64((scene_r_673 * 0.9))):false);
scene_p_650.line(scene_x0_678,scene_y0_680,scene_x1_683,scene_y1_685,(scene_lead_693?WHITE:(scene_inLoop_691?scene_C_556[i32(5.0)]:((scene_u_687 < f64(0.5))?scene_C_556[i32(4.0)]:scene_C_556[i32(3.0)]))),scene_fade_654);
if((scene_u_687 < f64(0.4)))scene_p_650.line(scene_x0_678,(scene_y0_680 + 1.0),scene_x1_683,(scene_y1_685 + 1.0),scene_C_556[i32(2.0)],scene_fade_654);}}
if((scene_t_623 < f64(scene_CRACK_547))){let scene_l_695:f64=scene_lam_575(scene_t_623);let scene_r_697:f64=(6.5 - (3.5 * ((scene_l_695 / scene_L_567))));
scene_p_650.glow(((scene_HX_569 + scene_l_695) + scene_r_697),(scene_HY_571 + scene_r_697),12.0,scene_C_556[i32(4.0)],0.4);}}
{let scene_i_699:f64=1.0;for(;(scene_i_699 < f64(scene_tipTrail_627.length));scene_i_699++){let scene_k_701:f64=(1.0 - (((scene_t_623 - scene_tipTrail_627[i32(scene_i_699)].v_t)) / 0.06));
scene_p_650.line(scene_tipTrail_627[i32((scene_i_699 - 1.0))].v_p[i32(0.0)],scene_tipTrail_627[i32((scene_i_699 - 1.0))].v_p[i32(1.0)],scene_tipTrail_627[i32(scene_i_699)].v_p[i32(0.0)],scene_tipTrail_627[i32(scene_i_699)].v_p[i32(1.0)],((scene_k_701 > f64(0.6))?WHITE:scene_C_556[i32(5.0)]),scene_k_701);}}
let scene_q_703:f64=(scene_t_623 - scene_CRACK_547);
if(($logical3269=(scene_q_703 >= f64(0.0)),$logical3269?(scene_q_703 < f64(0.035)):false))shared_star_465(scene_p_650,scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],scene_spikes_607,1.0,1.0,WHITE,scene_C_556[i32(5.0)],scene_C_556[i32(6.0)],scene_C_556[i32(4.0)]);else if(($logical3270=(scene_q_703 >= f64(0.035)),$logical3270?(scene_q_703 < f64(0.07)):false))shared_star_465(scene_p_650,scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],scene_spikes_607,1.3,0.5,scene_C_556[i32(6.0)],scene_C_556[i32(5.0)],scene_C_556[i32(5.0)],scene_C_556[i32(3.0)]);
if(($logical3271=(scene_q_703 >= f64(0.02)),$logical3271?(scene_q_703 < f64(0.2)):false)){let scene_k_705:f64=(((scene_q_703 - 0.02)) / 0.18);let scene_r_707:f64=(4.0 + (16.0 * ease_outCubic(scene_k_705)));let scene_th_709:f64=Math.max(1.0,(2.2 * ((1.0 - scene_k_705))));let scene_col_711:f64=((scene_k_705 < f64(0.25))?WHITE:((scene_k_705 < f64(0.5))?scene_C_556[i32(5.0)]:((scene_k_705 < f64(0.75))?scene_C_556[i32(4.0)]:scene_C_556[i32(3.0)])));
{let scene_a_713:f64=0.0;for(;(scene_a_713 < f64(TAU));(scene_a_713 += (0.6 / scene_r_707))){let scene_o_715:f64=0.0;for(;(scene_o_715 < f64(scene_th_709));(scene_o_715 += 0.5))scene_p_650.dot((scene_TIP_573[i32(0.0)] + (cos(scene_a_713) * ((scene_r_707 - scene_o_715)))),(scene_TIP_573[i32(1.0)] + ((sin(scene_a_713) * ((scene_r_707 - scene_o_715))) * 0.8)),scene_col_711,(1.15 - scene_k_705));}}
scene_p_650.glow(scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],(scene_r_707 + 6.0),scene_C_556[i32(4.0)],(0.25 * ((1.0 - scene_k_705))));}
if(($logical3272=(scene_q_703 >= f64(0.04)),$logical3272?(scene_q_703 < f64(0.16)):false)){let scene_k_717:f64=(((scene_q_703 - 0.04)) / 0.12);
{const $items3273=scene_slivers_616;for(let $i3274:i32=0;$i3274<$items3273.length;$i3274++){let scene_s_719:Record2178=$items3273[$i3274];shared_sliver_467(scene_p_650,scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],scene_s_719.v_a,(scene_s_719.v_r + (scene_s_719.v_v * ((scene_q_703 - 0.04)))),(scene_s_719.v_arc * ((1.0 - (0.4 * scene_k_717)))),((scene_k_717 < f64(0.4))?scene_C_556[i32(6.0)]:scene_C_556[i32(5.0)]),(1.0 - scene_k_717));}}}
if(($logical3275=(scene_q_703 >= f64(0.0)),$logical3275?(scene_q_703 < f64(0.15)):false))scene_p_650.glow(scene_TIP_573[i32(0.0)],scene_TIP_573[i32(1.0)],26.0,scene_C_556[i32(5.0)],(0.7 * exp((-(scene_q_703) / 0.04))));
scene_ps_560.draw();
scene_lights_565.draw();}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record741=$object3276(1.0,2.0,4.0);
let support_B_312:Record753=$object3277(0.0,1.0,2.0);
let scene_ROLL0_543:f64=0.02;let scene_ROLL_545:f64=0.19;let scene_CRACK_547:f64=(scene_ROLL0_543 + scene_ROLL_545);
let scene_RECOIL_549:f64=0.16;
function $array3242(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array3244(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3250(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record1866{const r=new Record1866();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $array3251(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record1592)):Array<Record1592>{const out=new Array<Record1592>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array3252(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record2178)):Array<Record2178>{const out=new Array<Record2178>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object3253(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record2232{const r=new Record2232();r.v_update=a0;r.v_draw=a1;return r;}
function $object3255(a0:f64,a1:f64,a2:f64):Record1592{const r=new Record1592();r.v_a=a0;r.v_len=a1;r.v_w=a2;return r;}
function $object3256(a0:f64,a1:f64,a2:f64,a3:f64):Record2178{const r=new Record2178();r.v_a=a0;r.v_r=a1;r.v_v=a2;r.v_arc=a3;return r;}
function $object3258(a0:Array<f64>,a1:f64):Record2261{const r=new Record2261();r.v_p=a0;r.v_t=a1;return r;}
function $object3276(a0:f64,a1:f64,a2:f64):Record741{const r=new Record741();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3277(a0:f64,a1:f64,a2:f64):Record753{const r=new Record753();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3279(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record798,a12:f64,a13:f64):Record798{const r=new Record798();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3287(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3289():Record763{const r=new Record763();return r;}
let savedFx:Record2232=changetype<Record2232>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record720();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22]];o.v_sparks=[PARAM[23],PARAM[24],PARAM[25],PARAM[26]];o.v_length=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_541(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
