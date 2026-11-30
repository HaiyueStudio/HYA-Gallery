// Native port of water/fountain; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record350{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record1323{v_length:f64=NaN;}
class Record466{v_vr:f64=NaN;v_vh:f64=NaN;v_ca:f64=NaN;v_sa:f64=NaN;v_a:f64=NaN;v_tl:f64=NaN;}
class Record758{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
let $logical3118:f64=NaN;
let $logical3121:bool=false;
let $logical3122:bool=false;
let $logical3123:bool=false;
let $logical3124:bool=false;
let $logical3125:bool=false;
let $logical3126:bool=false;
let $logical3127:bool=false;
let $logical3133:bool=false;
let $logical3134:bool=false;
let $logical3135:bool=false;
let $logical3136:bool=false;
let $logical3137:bool=false;
let $logical3138:bool=false;
let $logical3139:bool=false;
let $logical3140:bool=false;
let $logical3141:bool=false;
let $logical3142:bool=false;
let $logical3143:bool=false;
let $logical3144:bool=false;
let $logical3145:bool=false;
let $logical3149:Array<f64>|null=null;
let $logical3157:bool=false;
let $logical3164:bool=false;
let $logical3165:bool=false;
let scene_T_655:f64=NaN;
let scene_Q_653:Array<Record466>=changetype<Array<Record466>>(0);
let scene_ST_651:Array<f64>=changetype<Array<f64>>(0);
let scene_S_649:f64=NaN;
let scene_ph_647:f64=NaN;
let scene_C_645:Array<f64>=changetype<Array<f64>>(0);
let scene_p_641:Writer=changetype<Writer>(0);
let scene_ry_501:f64=NaN;
let scene_cy_499:f64=NaN;
let scene_half_497:f64=NaN;
let scene_ST_496:Array<f64>=changetype<Array<f64>>(0);
let scene_S_448:f64=NaN;
let shared_C_325:Array<f64>=changetype<Array<f64>>(0);
let shared_s_324:f64=NaN;
function shared_bead_304(shared_p_319:Writer=changetype<Writer>(0),shared_x_320:f64=NaN,shared_y_321:f64=NaN,shared_vx_322:f64=NaN,shared_vy_323:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_326:f64=1.0):void{shared_s_324=$arg5;shared_C_325=$arg6;let shared_sp_328:f64=($logical3118=hypot(shared_vx_322,shared_vy_323),truth($logical3118)?$logical3118:1.0);let shared_ux_330:f64=(shared_vx_322 / shared_sp_328);let shared_uy_332:f64=(shared_vy_323 / shared_sp_328);let shared_tail_334:f64=Math.min(5.0,(shared_sp_328 * 0.011));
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
function shared_ring_306(shared_p_354:Writer=changetype<Writer>(0),shared_cx_355:f64=NaN,shared_cy_356:f64=NaN,shared_r_357:f64=NaN,shared_sy_358:f64=NaN,shared_k_359:f64=NaN,shared_C_360:Array<f64>=changetype<Array<f64>>(0),$arg7:Record350=$object3119()):void{const $bind3120:Record350=$arg7;let shared_n_362:f64=(isNaN($bind3120.v_n)?2.0:$bind3120.v_n);let shared_gap_364:f64=(isNaN($bind3120.v_gap)?3.0:$bind3120.v_gap);let shared_half_366:f64=(isNaN($bind3120.v_half)?0.0:$bind3120.v_half);let shared_hot_368:bool=$bind3120.v_hot;let shared_glint_370:f64=(isNaN($bind3120.v_glint)?0.0:$bind3120.v_glint);let shared_seed_372:f64=(isNaN($bind3120.v_seed)?0.0:$bind3120.v_seed);let shared_wob_374:f64=(isNaN($bind3120.v_wob)?0.0:$bind3120.v_wob);if(($logical3121=(shared_k_359 <= f64(0.02)),$logical3121?true:(shared_r_357 < f64(0.5))))return;
{let shared_j_376:f64=0.0;for(;(shared_j_376 < f64(shared_n_362));shared_j_376++){let shared_rr_378:f64=(shared_r_357 - (shared_j_376 * shared_gap_364));
if((shared_rr_378 < f64(0.6)))break;
let shared_kj_380:f64=(shared_k_359 * ((1.0 - (shared_j_376 * 0.42))));let shared_m_382:f64=Math.max(6.0,Math.ceil(((shared_rr_378 * TAU) * 1.3)));let shared_need_384:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_380 * 1.25))));
{let shared_i_386:f64=0.0;for(;(shared_i_386 < f64(shared_m_382));shared_i_386++){let shared_a_388:f64=(((shared_i_386 / shared_m_382)) * TAU);let shared_s_390:f64=sin(shared_a_388);let shared_near_392:bool=(shared_s_390 > f64(0.0));
if(($logical3124=(($logical3122=(shared_half_366 > f64(0.0)),$logical3122?!(shared_near_392):false)),$logical3124?true:(($logical3123=(shared_half_366 < f64(0.0)),$logical3123?shared_near_392:false))))continue;
if((((noise((((shared_a_388 * 4.7) + (shared_seed_372 * 13.1)) + (shared_j_376 * 5.3)),shared_seed_372) * 0.65) + (noise(((shared_a_388 * 11.3) + (shared_seed_372 * 7.7)),(shared_seed_372 + 3.0)) * 0.35)) < f64(shared_need_384)))continue;
let shared_lit_394:f64=((shared_kj_380 * ((shared_near_392?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_388)))));
let shared_c_396:f64=(($logical3126=($logical3125=shared_hot_368,$logical3125?shared_near_392:false),$logical3126?(shared_j_376 == 0.0):false)?WHITE:shared_C_360[i32(((shared_lit_394 > f64(0.7))?6.0:((shared_lit_394 > f64(0.38))?5.0:4.0)))]);let shared_ra_398:f64=(truth(shared_wob_374)?(shared_rr_378 + (shared_wob_374 * noise((((shared_a_388 * 2.6) + (shared_seed_372 * 1.9)) + shared_j_376),(shared_seed_372 + 11.0)))):shared_rr_378);
let shared_x_400:f64=(shared_cx_355 + (cos(shared_a_388) * shared_ra_398));let shared_y_402:f64=(shared_cy_356 + ((shared_s_390 * shared_ra_398) * shared_sy_358));
shared_p_354.dot(shared_x_400,shared_y_402,shared_c_396);
if((shared_j_376 == 0.0))shared_p_354.light(shared_x_400,shared_y_402,shared_C_360[i32(4.0)],(0.3 * shared_lit_394));}}}}
if(($logical3127=(shared_glint_370 > f64(0.0)),$logical3127?(shared_half_366 >= f64(0.0)):false)){let shared_x_404:f64=(shared_cx_355 + (cos(2.05) * shared_r_357));let shared_y_406:f64=(shared_cy_356 + ((sin(2.05) * shared_r_357) * shared_sy_358));
shared_p_354.px(shared_x_404,shared_y_406,WHITE);
shared_p_354.glow(shared_x_404,shared_y_406,(3.0 + (shared_glint_370 * 2.0)),shared_C_360[i32(5.0)],(0.35 * shared_glint_370));}}
function shared_fn411():Array<f64>{return $array3128(shared_ROCK_308,hex);
return changetype<Array<f64>>(0);}
function scene_fn447($arg0:f64=NaN):Array<Record466>{scene_S_448=$arg0;return $from3131(scene_ARCS_437,scene_fn453);
return changetype<Array<Record466>>(0);}
function scene_fn453(scene___454:f64=NaN,scene_i_455:f64=NaN):Record466{let scene_a_457:f64=((((((scene_i_455 + 0.5)) / scene_ARCS_437)) * TAU) + (rand(scene_i_455,scene_S_448) * 0.25));let scene_vr_459:f64=(38.0 + (14.0 * rand(scene_i_455,(scene_S_448 + 1.0))));let scene_vh_461:f64=(30.0 + (26.0 * rand(scene_i_455,(scene_S_448 + 2.0))));
let scene_tl_463:f64=(((scene_vh_461 + Math.sqrt(((scene_vh_461 * scene_vh_461) + ((2.0 * scene_G_427) * ((scene_JET_435 - scene_LEVEL_441))))))) / scene_G_427);
return $object3132(scene_a_457,scene_vr_459,scene_vh_461,scene_tl_463,cos(scene_a_457),sin(scene_a_457));
return changetype<Record466>(0);}
function scene_fn470(scene_q_471:Record466=changetype<Record466>(0),scene_tau_472:f64=NaN):Array<f64>{let scene_r_474:f64=(scene_q_471.v_vr * scene_tau_472);let scene_h_476:f64=((scene_JET_435 + (scene_q_471.v_vh * scene_tau_472)) - (((0.5 * scene_G_427) * scene_tau_472) * scene_tau_472));
return [(scene_q_471.v_ca * scene_r_474),((scene_BY_439 + ((scene_q_471.v_sa * scene_r_474) * scene_SY_425)) - scene_h_476),scene_h_476];
return changetype<Array<f64>>(0);}
function scene_fn485(scene_x_486:f64=NaN,scene_y_487:f64=NaN,scene_rx_488:f64=NaN,scene_cy_489:f64=NaN):bool{return ((pow(((scene_x_486 / scene_rx_488)),2.0) + pow(((((scene_y_487 - scene_cy_489)) / ((scene_rx_488 * scene_SY_425)))),2.0)) <= f64(1.0));
return false;}
function scene_basin_413(scene_p_495:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN):void{scene_ST_496=$arg1;scene_half_497=$arg2;scene_cy_499=(scene_BY_439 - scene_RIM_429);scene_ry_501=(scene_RX_431 * scene_SY_425);
scene_p_495.shade((-(scene_RX_431) - 1.0),((scene_cy_499 - scene_ry_501) - 1.0),(scene_RX_431 + 1.0),1.0,scene_fn507);}
function scene_fn507(scene_x_508:f64=NaN,scene_y_509:f64=NaN,scene_out_510:PaintValue=changetype<PaintValue>(0)):f64{if(scene_inEll_478(scene_x_508,scene_y_509,scene_RX_431,scene_cy_499)){if(scene_inEll_478(scene_x_508,scene_y_509,scene_IN_433,scene_cy_499))return NaN;
let scene_near_512:bool=(scene_y_509 > f64(scene_cy_499));
if((scene_near_512 != (scene_half_497 > f64(0.0))))return NaN;
let scene_outer_514:bool=($logical3135=($logical3134=($logical3133=!(scene_inEll_478(scene_x_508,(scene_y_509 - 1.0),scene_RX_431,scene_cy_499)),$logical3133?true:!(scene_inEll_478(scene_x_508,(scene_y_509 + 1.0),scene_RX_431,scene_cy_499))),$logical3134?true:!(scene_inEll_478((scene_x_508 - 1.0),scene_y_509,scene_RX_431,scene_cy_499))),$logical3135?true:!(scene_inEll_478((scene_x_508 + 1.0),scene_y_509,scene_RX_431,scene_cy_499)));
let scene_inner_516:bool=($logical3138=($logical3137=($logical3136=scene_inEll_478(scene_x_508,(scene_y_509 - 1.0),scene_IN_433,scene_cy_499),$logical3136?true:scene_inEll_478(scene_x_508,(scene_y_509 + 1.0),scene_IN_433,scene_cy_499)),$logical3137?true:scene_inEll_478((scene_x_508 - 1.0),scene_y_509,scene_IN_433,scene_cy_499)),$logical3138?true:scene_inEll_478((scene_x_508 + 1.0),scene_y_509,scene_IN_433,scene_cy_499));
let scene_a_518:f64=atan2((((scene_y_509 - scene_cy_499)) / scene_ry_501),(scene_x_508 / scene_RX_431));let scene_lit_520:f64=((-(cos(scene_a_518)) * 0.65) - (sin(scene_a_518) * 0.45));
(scene_out_510.c = (scene_outer_514?scene_ST_496[i32(0.0)]:(scene_inner_516?(((scene_y_509 < f64(scene_cy_499))?scene_ST_496[i32(2.0)]:scene_ST_496[i32(1.0)])):((scene_lit_520 > f64(0.4))?scene_ST_496[i32(5.0)]:((scene_lit_520 > f64(-(0.05)))?scene_ST_496[i32(4.0)]:((scene_lit_520 > f64(-(0.45)))?scene_ST_496[i32(3.0)]:scene_ST_496[i32(2.0)]))))));
return NaN;}
if(($logical3139=(scene_half_497 < f64(0.0)),$logical3139?true:(Math.abs(scene_x_508) >= f64(scene_RX_431))))return NaN;
let scene_dx_522:f64=(scene_x_508 / scene_RX_431);let scene_top_524:f64=(scene_cy_499 + (Math.sqrt((1.0 - (scene_dx_522 * scene_dx_522))) * scene_ry_501));let scene_base_526:f64=(scene_top_524 + scene_RIM_429);
if(($logical3140=(scene_y_509 < f64(scene_top_524)),$logical3140?true:(scene_y_509 > f64(scene_base_526))))return NaN;
let scene_u_528:f64=((Math.asin(clamp(scene_dx_522)) * scene_RX_431) * 0.62);let scene_block_530:f64=(((((((((scene_u_528 + 40.0)) / 9.0)) % 1.0)) + 1.0)) % 1.0);let scene_row_532:f64=(scene_y_509 - scene_top_524);let scene_course_534:f64=((scene_row_532 > f64((scene_RIM_429 * 0.5)))?1.0:0.0);
let scene_joint_536:bool=((((((((((((scene_u_528 + 40.0) + (scene_course_534 * 4.5))) / 9.0)) % 1.0)) + 1.0)) % 1.0)) < f64(0.1));
(scene_out_510.c = (($logical3142=($logical3141=(scene_y_509 > f64((scene_base_526 - 1.0))),$logical3141?true:(Math.abs(scene_x_508) > f64((scene_RX_431 - 1.0)))),$logical3142?true:(scene_row_532 < f64(1.0)))?scene_ST_496[i32(0.0)]:(($logical3143=scene_joint_536,$logical3143?true:(Math.abs((scene_row_532 - (scene_RIM_429 * 0.5))) < f64(0.5)))?scene_ST_496[i32(1.0)]:((scene_dx_522 < f64(-(0.4)))?scene_ST_496[i32(4.0)]:((scene_dx_522 < f64(0.3))?scene_ST_496[i32(3.0)]:scene_ST_496[i32(2.0)])))));
if(($logical3145=($logical3144=(scene_row_532 >= f64(1.0)),$logical3144?(scene_row_532 < f64(2.0)):false),$logical3145?!(scene_joint_536):false))(scene_out_510.c = ((scene_dx_522 < f64(0.0))?scene_ST_496[i32(2.0)]:scene_ST_496[i32(1.0)]));
return NaN;}
function scene_pool_415(scene_p_542:Writer=changetype<Writer>(0),scene_C_543:Array<f64>=changetype<Array<f64>>(0),scene_ph_544:f64=NaN):void{let scene_rx_546:f64=scene_IN_433;let scene_ry_548:f64=(scene_rx_546 * scene_SY_425);let scene_cy_550:f64=(scene_BY_439 - scene_LEVEL_441);let scene_T_552:f64=(scene_ph_544 * TAU);
{let scene_Y_554:f64=Math.floor((scene_cy_550 - scene_ry_548));for(;(scene_Y_554 < f64((scene_cy_550 + scene_ry_548)));scene_Y_554++){let scene_X_556:f64=-(Math.ceil(scene_rx_546));for(;(scene_X_556 < f64(scene_rx_546));scene_X_556++){let scene_x_558:f64=(scene_X_556 + 0.5);let scene_y_560:f64=(scene_Y_554 + 0.5);let scene_dx_562:f64=(scene_x_558 / scene_rx_546);let scene_dy_564:f64=(((scene_y_560 - scene_cy_550)) / scene_ry_548);let scene_d_566:f64=((scene_dx_562 * scene_dx_562) + (scene_dy_564 * scene_dy_564));
if((scene_d_566 > f64(1.0)))continue;
scene_p_542.blend(scene_x_558,scene_y_560,((scene_dy_564 < f64(-(0.55)))?scene_C_543[i32(3.0)]:scene_C_543[i32(1.0)]),((scene_dy_564 < f64(-(0.55)))?0.8:0.85));
let scene_u_568:f64=((scene_x_558 * 0.25) + (1.6 * sin(((scene_y_560 * 0.6) + scene_T_552))));let scene_w_570:f64=((scene_y_560 * 0.7) + (1.6 * sin(((scene_x_558 * 0.14) - (scene_T_552 * 2.0)))));
let scene_f_572:f64=(Math.max(0.0,(1.0 - (Math.abs((sin(scene_u_568) + sin(scene_w_570))) * 2.6))) * ((1.0 - scene_d_566)));
if((scene_f_572 > f64(0.35)))scene_p_542.light(scene_x_558,scene_y_560,scene_C_543[i32(5.0)],(0.3 * scene_f_572));}}}}
function scene_drawBack_417(scene_p_578:Writer=changetype<Writer>(0),scene_t_579:f64=NaN,scene_o_580:Record758=changetype<Record758>(0)):void{let scene_C_582:Array<f64>=fit(scene_o_580.v_palette,8.0);let scene_ph_584:f64=(scene_t_579 / scene_D_423);let scene_S_586:f64=scene_o_580.v_seed;let scene_ST_588:Array<f64>=shared_rock_408();let scene_Q_590:Array<Record466>=scene_arcs_443(scene_S_586);
scene_basin_413(scene_p_578,scene_ST_588,-(1.0));
scene_pool_415(scene_p_578,scene_C_582,scene_ph_584);
{const $items3146=scene_Q_590;for(let $i3147:i32=0;$i3147<$items3146.length;$i3147++){let scene_q_592:Record466=$items3146[$i3147];if((scene_q_592.v_sa < f64(0.0)))scene_arc_419(scene_p_578,scene_C_582,scene_q_592,scene_ph_584,true);}}}
function scene_arc_419(scene_p_600:Writer=changetype<Writer>(0),scene_C_601:Array<f64>=changetype<Array<f64>>(0),scene_q_602:Record466=changetype<Record466>(0),scene_ph_603:f64=NaN,scene_back_604:bool=false):void{let scene_prev_606:Array<f64>|null=null;
{let scene_tau_608:f64=0.0;for(;(scene_tau_608 <= f64(scene_q_602.v_tl));(scene_tau_608 += 0.012)){const $bind3148:Array<f64>=scene_along_465(scene_q_602,scene_tau_608);let scene_x_611:f64=$bind3148[0];let scene_y_613:f64=$bind3148[1];let scene_u_615:f64=(scene_tau_608 / scene_q_602.v_tl);
if(($logical3149=scene_prev_606,(changetype<usize>($logical3149)!=0)?(scene_u_615 < f64(0.66)):false))scene_p_600.line(scene_prev_606![i32(0.0)],scene_prev_606![i32(1.0)],scene_x_611,scene_y_613,(scene_back_604?(((scene_u_615 < f64(0.25))?scene_C_601[i32(5.0)]:scene_C_601[i32(4.0)])):((scene_u_615 < f64(0.2))?WHITE:((scene_u_615 < f64(0.45))?scene_C_601[i32(6.0)]:scene_C_601[i32(5.0)]))));
(scene_prev_606 = [scene_x_611,scene_y_613]);}}
{let scene_k_617:f64=0.0;for(;(scene_k_617 < f64(6.0));scene_k_617++){let scene_u_619:f64=(((((((scene_ph_603 * 2.0) + (scene_k_617 / 6.0))) % 1.0)) * 0.42) + 0.58);let scene_tau_621:f64=(scene_u_619 * scene_q_602.v_tl);const $bind3150:Array<f64>=scene_along_465(scene_q_602,scene_tau_621);let scene_x_624:f64=$bind3150[0];let scene_y_626:f64=$bind3150[1];let scene_vy_628:f64=((((scene_q_602.v_vh - (scene_G_427 * scene_tau_621))) * -(1.0)) + ((scene_q_602.v_sa * scene_q_602.v_vr) * scene_SY_425));
shared_bead_304(scene_p_600,scene_x_624,scene_y_626,(scene_q_602.v_ca * scene_q_602.v_vr),scene_vy_628,(scene_back_604?1.0:(((scene_k_617 % 3.0) == 0.0)?2.0:1.0)),(scene_back_604?[scene_C_601[i32(0.0)],scene_C_601[i32(1.0)],scene_C_601[i32(2.0)],scene_C_601[i32(2.0)],scene_C_601[i32(3.0)],scene_C_601[i32(4.0)],scene_C_601[i32(5.0)],scene_C_601[i32(5.0)]]:scene_C_601),1.0);}}
let scene_g_630:f64=((((((scene_ph_603 * 4.0) + scene_q_602.v_a)) % 1.0)) * 0.6);const $bind3151:Array<f64>=scene_along_465(scene_q_602,(scene_g_630 * scene_q_602.v_tl));let scene_gx_633:f64=$bind3151[0];let scene_gy_635:f64=$bind3151[1];
scene_p_600.px(scene_gx_633,scene_gy_635,WHITE);
if(!(scene_back_604))scene_p_600.glow(scene_gx_633,scene_gy_635,3.0,scene_C_601[i32(5.0)],0.3);}
function scene_draw_421($arg0:Writer=changetype<Writer>(0),scene_t_642:f64=NaN,scene_o_643:Record758=changetype<Record758>(0)):void{scene_p_641=$arg0;scene_C_645=fit(scene_o_643.v_palette,8.0);scene_ph_647=(scene_t_642 / scene_D_423);scene_S_649=scene_o_643.v_seed;scene_ST_651=shared_rock_408();scene_Q_653=scene_arcs_443(scene_S_649);scene_T_655=(scene_ph_647 * TAU);
scene_p_641.shade(-(3.5),(scene_BY_439 - 16.0),3.5,((scene_BY_439 - scene_LEVEL_441) + 0.5),scene_fn661);
scene_p_641.shade(-(3.0),((scene_BY_439 - scene_JET_435) - 1.0),3.0,(scene_BY_439 - 16.0),scene_fn672);
scene_p_641.circle(0.0,((scene_BY_439 - scene_JET_435) - 1.0),2.4,scene_C_645[i32(6.0)]);
scene_p_641.circle(-(0.4),((scene_BY_439 - scene_JET_435) - 1.5),1.4,WHITE);
scene_p_641.glow(0.0,(scene_BY_439 - scene_JET_435),22.0,scene_C_645[i32(5.0)],(0.46 + (0.06 * sin((scene_T_655 * 4.0)))));
scene_p_641.glow(0.0,((scene_BY_439 - scene_JET_435) - 1.0),8.0,WHITE,0.3);
$cycle3152(scene_t_642,scene_D_423,10.0,(scene_S_649 + 30.0),scene_fn689,scene_fn696);
{let scene_i_715:f64=0.0;for(;(scene_i_715 < f64(4.0));scene_i_715++)scene_p_641.px((sin(((scene_T_655 * 3.0) + (scene_i_715 * 1.7))) * 2.5),((scene_BY_439 - 16.0) - ((scene_i_715 % 2.0))),(truth((scene_i_715 % 2.0))?scene_C_645[i32(6.0)]:WHITE));}
{const $items3153=scene_Q_653;for(let $i3154:i32=0;$i3154<$items3153.length;$i3154++){let scene_q_717:Record466=$items3153[$i3154];if((scene_q_717.v_sa >= f64(0.0)))scene_arc_419(scene_p_641,scene_C_645,scene_q_717,scene_ph_647,false);}}
$array3155(scene_Q_653,scene_fn722);
scene_basin_413(scene_p_641,scene_ST_651,1.0);
$cycle3156(scene_t_642,scene_D_423,16.0,(scene_S_649 + 20.0),scene_fn737,scene_fn744);
scene_p_641.glowLine(0.0,(scene_BY_439 - 16.0),0.0,(scene_BY_439 - scene_JET_435),10.0,scene_C_645[i32(5.0)],0.18);
scene_p_641.glow(0.0,((scene_BY_439 - scene_LEVEL_441) - 2.0),46.0,scene_C_645[i32(4.0)],(0.26 + (0.03 * sin((scene_T_655 * 2.0)))));
scene_p_641.glow(0.0,((scene_BY_439 - scene_LEVEL_441) - 20.0),30.0,scene_C_645[i32(5.0)],0.12);}
function scene_fn661(scene_x_662:f64=NaN,scene_y_663:f64=NaN,scene_out_664:PaintValue=changetype<PaintValue>(0)):f64{let scene_w_666:f64=((scene_y_663 < f64((scene_BY_439 - 14.0)))?3.4:2.2);
if((Math.abs(scene_x_662) > f64(scene_w_666)))return NaN;
(scene_out_664.c = (($logical3157=(Math.abs(scene_x_662) > f64((scene_w_666 - 0.8))),$logical3157?true:(scene_y_663 < f64((scene_BY_439 - 15.5))))?scene_ST_651[i32(0.0)]:((scene_x_662 < f64(-(0.6)))?scene_ST_651[i32(4.0)]:((scene_x_662 < f64(0.8))?scene_ST_651[i32(3.0)]:scene_ST_651[i32(2.0)]))));
return NaN;}
function scene_fn672(scene_x_673:f64=NaN,scene_y_674:f64=NaN,scene_out_675:PaintValue=changetype<PaintValue>(0)):f64{let scene_v_677:f64=((((scene_BY_439 - 16.0) - scene_y_674)) / ((scene_JET_435 - 16.0)));let scene_sway_679:f64=((sin(((scene_T_655 * 2.0) + (scene_v_677 * 5.0))) * 0.5) * scene_v_677);let scene_w_681:f64=((1.3 + (0.5 * scene_v_677)) + (0.3 * sin(((scene_T_655 * 3.0) + (scene_y_674 * 0.4)))));let scene_q_683:f64=(((scene_x_673 - scene_sway_679)) / scene_w_681);
if((Math.abs(scene_q_683) > f64(1.0)))return NaN;
let scene_n_685:f64=tileNoise((scene_x_673 * 0.9),((scene_y_674 * 0.15) + (scene_ph_647 * 16.0)),0.0,16.0,scene_S_649);
(scene_out_675.c = ((scene_q_683 < f64(-(0.4)))?scene_C_645[i32(6.0)]:((scene_q_683 < f64(0.35))?(((scene_n_685 > f64(-(0.3)))?WHITE:scene_C_645[i32(6.0)])):scene_C_645[i32(5.0)])));
return NaN;}
function scene_fn689(scene_g_690:Rng=changetype<Rng>(0)):f64{return scene_g_690.range(0.2,0.35);
return NaN;}
function scene_fn696(scene_age_697:f64=NaN,scene_life_698:f64=NaN,scene_r_699:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_q_701:Record466=scene_Q_653[i32(Math.floor((scene_r_699.next() * scene_ARCS_437)))];const $bind3158:Array<f64>=scene_along_465(scene_q_701,(scene_r_699.range(0.1,0.7) * scene_q_701.v_tl));let scene_x_704:f64=$bind3158[0];let scene_y_706:f64=$bind3158[1];let scene_k_708:f64=sin((((Math.PI * scene_age_697)) / scene_life_698));
if((scene_q_701.v_sa < f64(-(0.3))))return;
scene_p_641.px(scene_x_704,scene_y_706,WHITE);
if((scene_k_708 > f64(0.6))){const $items3159=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i3160:i32=0;$i3160<$items3159.length;$i3160++){const $bind3161:Array<f64>=$items3159[$i3160];let scene_dx_711:f64=$bind3161[0];let scene_dy_713:f64=$bind3161[1];scene_p_641.px((scene_x_704 + scene_dx_711),(scene_y_706 + scene_dy_713),scene_C_645[i32(6.0)]);}}
scene_p_641.glow(scene_x_704,scene_y_706,5.0,scene_C_645[i32(5.0)],(0.4 * scene_k_708));}
function scene_fn722(scene_q_723:Record466=changetype<Record466>(0),scene_i_724:f64=NaN,$arg2:Array<Record466>=changetype<Array<Record466>>(0)):void{let scene_f_726:f64=((((scene_ph_647 * 2.0) + rand(scene_i_724,(scene_S_649 + 9.0)))) % 1.0);const $bind3162:Array<f64>=scene_along_465(scene_q_723,scene_q_723.v_tl);let scene_x_729:f64=$bind3162[0];let scene_y_731:f64=$bind3162[1];
shared_ring_306(scene_p_641,scene_x_729,scene_y_731,(2.0 + (scene_f_726 * 8.0)),scene_SY_425,(0.8 * pow((1.0 - scene_f_726),1.3)),scene_C_645,$object3163(1.0,1.0,scene_i_724));
let scene_g_733:f64=((((scene_ph_647 * 6.0) + rand(scene_i_724,(scene_S_649 + 10.0)))) % 1.0);
if((scene_g_733 < f64(0.15)))scene_p_641.px(scene_x_729,(scene_y_731 - 1.0),WHITE);
if(($logical3164=(scene_g_733 < f64(0.3)),$logical3164?(scene_q_723.v_sa > f64(-(0.2))):false))scene_p_641.line(scene_x_729,(scene_y_731 - 1.0),(scene_x_729 + (((rand(scene_i_724,(scene_S_649 + 11.0)) - 0.5)) * 2.0)),((scene_y_731 - 1.0) - (3.0 * ((1.0 - (scene_g_733 / 0.3))))),scene_C_645[i32(6.0)]);
scene_p_641.glow(scene_x_729,scene_y_731,6.0,scene_C_645[i32(5.0)],(0.18 * ((1.0 - scene_g_733))));}
function scene_fn737(scene_g_738:Rng=changetype<Rng>(0)):f64{return scene_g_738.range(0.8,1.4);
return NaN;}
function scene_fn744(scene_age_745:f64=NaN,scene_life_746:f64=NaN,scene_r_747:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_749:f64=(scene_age_745 / scene_life_746);let scene_a_751:f64=scene_r_747.range(0.0,TAU);let scene_rr_753:f64=(scene_r_747.range(4.0,20.0) + (scene_k_749 * 6.0));let scene_x_755:f64=(cos(scene_a_751) * scene_rr_753);let scene_y_757:f64=(((scene_BY_439 - scene_JET_435) + scene_r_747.range(-(4.0),16.0)) + (scene_k_749 * 10.0));
if(($logical3165=(scene_k_749 > f64(0.75)),$logical3165?(scene_r_747.next() < f64((((scene_k_749 - 0.75)) * 4.0))):false))return;
scene_p_641.px(scene_x_755,scene_y_757,((scene_r_747.next() < f64(0.4))?WHITE:scene_C_645[i32(6.0)]));}
let shared_ROCK_308:Array<f64>=[4279833108.0,4281016098.0,4282331188.0,4283974986.0,4285816677.0,4288185482.0];
let shared_rock_408:(()=>Array<f64>)=shared_fn411;
let scene_D_423:f64=2.0;let scene_SY_425:f64=0.34;let scene_G_427:f64=600.0;let scene_RIM_429:f64=10.0;let scene_RX_431:f64=36.0;let scene_IN_433:f64=29.5;let scene_JET_435:f64=54.0;let scene_ARCS_437:f64=12.0;
let scene_BY_439:f64=(-(scene_RX_431) * scene_SY_425);let scene_LEVEL_441:f64=(scene_RIM_429 - 1.2);
let scene_arcs_443:((a0:f64)=>Array<Record466>)=scene_fn447;
let scene_along_465:((a0:Record466,a1:f64)=>Array<f64>)=scene_fn470;
let scene_inEll_478:((a0:f64,a1:f64,a2:f64,a3:f64)=>bool)=scene_fn485;
function $object3119():Record350{const r=new Record350();return r;}
function $array3128(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3129(a0:f64):Record1323{const r=new Record1323();r.v_length=a0;return r;}
function $from3131(n:f64,cb:((a0:f64,a1:f64)=>Record466)):Array<Record466>{const out=new Array<Record466>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object3132(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record466{const r=new Record466();r.v_a=a0;r.v_vr=a1;r.v_vh=a2;r.v_tl=a3;r.v_ca=a4;r.v_sa=a5;return r;}
function $cycle3152(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $array3155(a:Array<Record466>,cb:((a0:Record466,a1:f64,a2:Array<Record466>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $cycle3156(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object3163(a0:f64,a1:f64,a2:f64):Record350{const r=new Record350();r.v_n=a0;r.v_half=a1;r.v_seed=a2;return r;}

export function drawNative(time:f64):void{const o=new Record758();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];scene_drawBack_417(canvas,time%2,o);scene_draw_421(canvas,time%2,o);}
