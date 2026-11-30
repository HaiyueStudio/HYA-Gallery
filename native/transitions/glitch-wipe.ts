// Native port of transitions/glitch-wipe; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record553{v_off:f64=NaN;v_i:f64=NaN;v_y:f64=NaN;v_h:f64=NaN;v_dir:f64=NaN;v_t0:f64=NaN;v_t1:f64=NaN;v_o0:f64=NaN;v_o1:f64=NaN;}
class Record666{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_split:f64=NaN;}
class support_Class314{v_list:Array<Record743>=changetype<Array<Record743>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record708=$object3028()){(this.v_list = []);
(this.v_ground = ($nullish3029=support_opts_320.v_ground,($nullish3029==null?(support_fn323):$nullish3029)));}
add(support_b_330:Record743=changetype<Record743>(0)):void{let support_life_332:f64=($nullish3017=support_b_330.v_life,(isNaN($nullish3017)?1.0:$nullish3017));
this.v_list.push($object3018(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record743=this.v_list[i32(support_i_344)];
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
if(($logical3021=($logical3020=(support_b_346.v_g <= f64(0.0)),$logical3020?true:(support_b_346.v_y < f64(support_floor_348))),$logical3021?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical3022=(support_b_346.v_bounce > f64(0.0)),$logical3022?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items3023=this.v_list;for(let $i3024:i32=0;$i3024<$items3023.length;$i3024++){let support_b_358:Record743=$items3023[$i3024];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array3026((($nullish3027=support_b_358.v_ramp,($nullish3027==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish3027))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record686{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record698{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record743{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record708{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical2996:bool=false;
let $logical2998:bool=false;
let $logical3003:bool=false;
let $logical3006:bool=false;
let $logical3007:bool=false;
let $logical3008:bool=false;
let $logical3009:bool=false;
let $logical3010:bool=false;
let $logical3011:bool=false;
let $logical3012:bool=false;
let $logical3013:bool=false;
let $logical3014:bool=false;
let $nullish3017:f64=NaN;
let $logical3020:bool=false;
let $logical3021:bool=false;
let $logical3022:bool=false;
let $nullish3025:Array<f64>=changetype<Array<f64>>(0);
let $nullish3027:Array<f64>=changetype<Array<f64>>(0);
let $nullish3029:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array2995(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical2996=(support_r_434 <= f64(0.0)),$logical2996?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array2997(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn474(shared_p_475:Writer=changetype<Writer>(0)):bool{return ($logical2998=(shared_p_475.sn == 0.0),$logical2998?(shared_p_475.cs == 1.0):false);
return false;}
function shared_fn480(shared_p_481:Writer=changetype<Writer>(0)):f64{return (((shared_p_481.fx > f64(0.0))?Math.floor((shared_p_481.tx + 0.5)):Math.floor((shared_p_481.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_490:Writer=changetype<Writer>(0),shared_x_491:f64=NaN,shared_y_492:f64=NaN,shared_w_493:f64=NaN,shared_h_494:f64=NaN,shared_c_495:f64=NaN):void{if(!(shared_unrotated_471(shared_p_490)))return shared_p_490.rect(shared_x_491,shared_y_492,shared_w_493,shared_h_494,shared_c_495);
let shared_X0_497:f64=round(shared_x_491);let shared_X1_499:f64=round((shared_x_491 + shared_w_493));let shared_Y0_501:f64=round(shared_y_492);let shared_Y1_503:f64=round((shared_y_492 + shared_h_494));let shared_fx_505:f64=shared_p_490.fx;let shared_b_507:f64=shared_col0_477(shared_p_490);
{let shared_yy_509:f64=shared_Y0_501;for(;(shared_yy_509 < f64(shared_Y1_503));shared_yy_509++){let shared_sy_511:f64=Math.floor(((shared_p_490.ty + shared_yy_509) + 0.5));
{let shared_xx_513:f64=shared_X0_497;for(;(shared_xx_513 < f64(shared_X1_499));shared_xx_513++)shared_p_490.put((shared_b_507 + (shared_fx_505 * shared_xx_513)),shared_sy_511,shared_c_495,1.0);}}}}
function scene_bands_515(scene_seed_536:f64=NaN):Array<Record553>|null{if(scene_cache_531.has(scene_seed_536))return (scene_cache_531.has(scene_seed_536)?scene_cache_531.get(scene_seed_536):null);
let scene_out_538:Array<Record553>|null=[];
{let scene_y_540:f64=0.0;let scene_i_542:f64=0.0;for(;(scene_y_540 < f64(shared_H_469));scene_i_542++){let scene_r_544:f64=rand(scene_i_542,scene_seed_536);let scene_h_546:f64=Math.min((shared_H_469 - scene_y_540),((scene_r_544 < f64(0.4))?(5.0 + Math.floor((rand(scene_i_542,(scene_seed_536 + 1.0)) * 6.0))):((scene_r_544 < f64(0.85))?(10.0 + Math.floor((rand(scene_i_542,(scene_seed_536 + 1.0)) * 10.0))):(20.0 + Math.floor((rand(scene_i_542,(scene_seed_536 + 1.0)) * 12.0))))));
let scene_a_548:f64=clamp(((0.5 + (0.55 * noise((scene_y_540 / 40.0),(scene_seed_536 + 9.0)))) + (((rand(scene_i_542,(scene_seed_536 + 2.0)) - 0.5)) * 0.25)));let scene_b_550:f64=clamp(((0.5 + (0.55 * noise((scene_y_540 / 40.0),(scene_seed_536 + 19.0)))) + (((rand(scene_i_542,(scene_seed_536 + 3.0)) - 0.5)) * 0.25)));
let scene_span_552:f64=(0.32 + (rand(scene_i_542,(scene_seed_536 + 6.0)) * 0.12));
scene_out_538!.push($object3000(scene_i_542,scene_y_540,scene_h_546,((rand(scene_i_542,(scene_seed_536 + 4.0)) < f64(0.82))?1.0:-(1.0)),rand(scene_i_542,(scene_seed_536 + 5.0)),(scene_IN0_523 + (scene_a_548 * (((scene_IN1_525 - scene_IN0_523) - scene_span_552)))),((scene_IN0_523 + (scene_a_548 * (((scene_IN1_525 - scene_IN0_523) - scene_span_552)))) + scene_span_552),(scene_OUT0_527 + (scene_b_550 * (((scene_OUT1_529 - scene_OUT0_527) - scene_span_552)))),((scene_OUT0_527 + (scene_b_550 * (((scene_OUT1_529 - scene_OUT0_527) - scene_span_552)))) + scene_span_552)));
(scene_y_540 += scene_h_546);}}
scene_cache_531.set(scene_seed_536,scene_out_538);
return scene_out_538;
return null;}
function scene_tear_517(scene_b_561:Record553=changetype<Record553>(0),scene_t_562:f64=NaN,scene_t0_563:f64=NaN,scene_t1_564:f64=NaN,scene_salt_565:f64=NaN):f64{if((scene_t_562 <= f64(scene_t0_563)))return 0.0;
if((scene_t_562 >= f64(scene_t1_564)))return 1.0;
let scene_n_567:f64=Math.floor((((scene_t_562 + (scene_b_561.v_off * scene_TICK_521))) / scene_TICK_521));
while(($logical3003=(scene_n_567 > f64(0.0)),$logical3003?(rand(scene_n_567,scene_b_561.v_i,scene_salt_565) < f64(0.22)):false))scene_n_567--;
let scene_tq_569:f64=((scene_n_567 * scene_TICK_521) - (scene_b_561.v_off * scene_TICK_521));let scene_u_571:f64=clamp((((scene_tq_569 - scene_t0_563)) / ((scene_t1_564 - scene_t0_563))));
return clamp((ease_inOutQuad(scene_u_571) + ((((rand(scene_n_567,scene_b_561.v_i,(scene_salt_565 + 1.0)) - 0.6)) * 0.12) * sin((Math.PI * scene_u_571)))));
return NaN;}
function scene_draw_519(scene_p0_577:Writer=changetype<Writer>(0),scene_t_578:f64=NaN,scene_o_579:Record666=changetype<Record666>(0)):void{let scene_C_581:Array<f64>=fit(scene_o_579.v_palette,8.0);let scene_ink_583:f64=hex(scene_o_579.v_color);let scene_RED_585:f64=hex(scene_o_579.v_split);let scene_p_587:Writer=clipTo(scene_p0_577);let scene_B_589:Array<Record553>|null=scene_bands_515(scene_o_579.v_seed);let scene_fr_591:f64=Math.floor((scene_t_578 / scene_TICK_521));
let scene_out_593:bool=(scene_t_578 >= f64(scene_OUT0_527));
{const $items3004=scene_B_589!;for(let $i3005:i32=0;$i3005<$items3004.length;$i3005++){let scene_b_595:Record553=$items3004[$i3005];{let scene_k_597:f64=(scene_out_593?scene_tear_517(scene_b_595,scene_t_578,scene_b_595.v_o0,scene_b_595.v_o1,7.0):scene_tear_517(scene_b_595,scene_t_578,scene_b_595.v_t0,scene_b_595.v_t1,3.0));
if(($logical3008=(($logical3006=!(scene_out_593),$logical3006?(scene_k_597 <= f64(0.0)):false)),$logical3008?true:(($logical3007=scene_out_593,$logical3007?(scene_k_597 >= f64(1.0)):false))))continue;
let scene_moving_599:bool=($logical3009=(scene_k_597 > f64(0.0)),$logical3009?(scene_k_597 < f64(1.0)):false);let scene_slip_601:f64=(($logical3010=scene_moving_599,$logical3010?(rand(scene_fr_591,scene_b_595.v_i,11.0) < f64(0.12)):false)?round((((rand(scene_fr_591,scene_b_595.v_i,12.0) - 0.5)) * 18.0)):0.0);
let scene_fwd_603:f64=scene_b_595.v_dir;let scene_e_605:f64=((((scene_b_595.v_dir > f64(0.0))?(scene_k_597 * shared_W_467):(shared_W_467 - (scene_k_597 * shared_W_467)))) + scene_slip_601);
{let scene_y_607:f64=scene_b_595.v_y;for(;(scene_y_607 < f64((scene_b_595.v_y + scene_b_595.v_h)));scene_y_607++){let scene_jag_609:f64=(scene_moving_599?round(((((rand(scene_fr_591,scene_y_607,14.0) - 0.5)) * 6.0) + (((rand(f64(i32(scene_fr_591)>>i32(1.0)),scene_b_595.v_i,15.0) - 0.5)) * 6.0))):0.0);let scene_ex_611:f64=clamp(round((scene_e_605 + scene_jag_609)),0.0,shared_W_467);
let scene_behind_613:bool=(((scene_fwd_603 > f64(0.0))) != scene_out_593);
if(scene_behind_613)($logical3011=(scene_ex_611 > f64(0.0)),$logical3011?shared_rect_465(scene_p0_577,0.0,scene_y_607,scene_ex_611,1.0,scene_ink_583):$logical3011);else ($logical3012=(scene_ex_611 < f64(shared_W_467)),$logical3012?shared_rect_465(scene_p0_577,scene_ex_611,scene_y_607,(shared_W_467 - scene_ex_611),1.0,scene_ink_583):$logical3012);
if(!(scene_moving_599))continue;
let scene_e1_615:f64=(scene_behind_613?(scene_ex_611 - 1.0):scene_ex_611);let scene_side_617:f64=(scene_behind_613?1.0:-(1.0));let scene_sp_619:f64=(2.0 + ((((scene_b_595.v_i + scene_fr_591)) % 3.0)));
scene_p_587.px(scene_e1_615,scene_y_607,WHITE);
(scene_p_587.px((scene_e1_615 + (scene_side_617 * scene_sp_619)),scene_y_607,scene_RED_585) , scene_p_587.px((scene_e1_615 + (scene_side_617 * ((scene_sp_619 + 1.0)))),scene_y_607,scene_RED_585));
(scene_p_587.px((scene_e1_615 - (scene_side_617 * ((scene_sp_619 + 1.0)))),scene_y_607,scene_C_581[i32(5.0)]) , scene_p_587.px((scene_e1_615 - (scene_side_617 * ((scene_sp_619 + 2.0)))),scene_y_607,scene_C_581[i32(4.0)]));
scene_p_587.light(scene_e1_615,scene_y_607,WHITE,0.45);
(scene_p_587.light((scene_e1_615 + (scene_side_617 * ((scene_sp_619 + 1.0)))),scene_y_607,scene_RED_585,0.5) , scene_p_587.light((scene_e1_615 + (scene_side_617 * ((scene_sp_619 + 3.0)))),scene_y_607,scene_RED_585,0.22));
(scene_p_587.light((scene_e1_615 - (scene_side_617 * ((scene_sp_619 + 1.0)))),scene_y_607,scene_C_581[i32(5.0)],0.45) , scene_p_587.light((scene_e1_615 - (scene_side_617 * ((scene_sp_619 + 3.0)))),scene_y_607,scene_C_581[i32(5.0)],0.22));}}
if(!(scene_moving_599))continue;
let scene_ex_621:f64=clamp(round(scene_e_605),0.0,shared_W_467);let scene_open_623:f64=(((((scene_fwd_603 > f64(0.0))) != scene_out_593))?1.0:-(1.0));
scene_p_587.glow(scene_ex_621,(scene_b_595.v_y + (scene_b_595.v_h / 2.0)),((scene_b_595.v_h * 0.7) + 7.0),(truth((f64(i32(scene_b_595.v_i)&i32(1.0))))?scene_RED_585:scene_C_581[i32(5.0)]),0.28);
{let scene_s_625:f64=0.0;for(;(scene_s_625 < f64(scene_b_595.v_h));scene_s_625++){if((rand(scene_fr_591,scene_b_595.v_i,(100.0 + scene_s_625)) > f64(0.55)))continue;
let scene_x_627:f64=(scene_ex_621 + (scene_open_623 * round(((pow(rand(scene_fr_591,scene_b_595.v_i,(200.0 + scene_s_625)),2.0) * 22.0) - 4.0))));let scene_y_629:f64=(scene_b_595.v_y + Math.floor((rand(scene_fr_591,scene_b_595.v_i,(300.0 + scene_s_625)) * scene_b_595.v_h)));
scene_p_587.px(scene_x_627,scene_y_629,[WHITE,scene_C_581[i32(6.0)],scene_C_581[i32(5.0)],scene_RED_585][i32(Math.floor((rand(scene_fr_591,scene_b_595.v_i,(400.0 + scene_s_625)) * 4.0)))]);}}
{let scene_s_631:f64=0.0;for(;(scene_s_631 < f64(4.0));scene_s_631++){if((rand(scene_fr_591,scene_b_595.v_i,(20.0 + scene_s_631)) > f64(0.5)))continue;
let scene_len_633:f64=(2.0 + Math.floor((pow(rand(scene_fr_591,scene_b_595.v_i,(30.0 + scene_s_631)),2.0) * 60.0)));let scene_ahead_635:bool=(rand(scene_fr_591,scene_b_595.v_i,(40.0 + scene_s_631)) < f64(0.6));
let scene_d_637:f64=(Math.floor((pow(rand(scene_fr_591,scene_b_595.v_i,(50.0 + scene_s_631)),1.5) * 70.0)) + 4.0);let scene_y_639:f64=(scene_b_595.v_y + Math.floor((rand(scene_fr_591,scene_b_595.v_i,(60.0 + scene_s_631)) * scene_b_595.v_h)));
let scene_x_641:f64=(scene_ahead_635?(((scene_open_623 > f64(0.0))?(scene_ex_621 + scene_d_637):((scene_ex_621 - scene_d_637) - scene_len_633))):((scene_open_623 > f64(0.0))?((scene_ex_621 - scene_d_637) - scene_len_633):(scene_ex_621 + scene_d_637)));let scene_c_643:f64=[WHITE,scene_C_581[i32(6.0)],scene_C_581[i32(5.0)],scene_RED_585][i32(Math.floor((rand(scene_fr_591,scene_b_595.v_i,(70.0 + scene_s_631)) * 4.0)))];
scene_p_587.rect(scene_x_641,scene_y_639,scene_len_633,1.0,scene_c_643);
{let scene_q_645:f64=0.0;for(;(scene_q_645 < f64(scene_len_633));(scene_q_645 += 3.0))scene_p_587.light((scene_x_641 + scene_q_645),scene_y_639,scene_c_643,0.35);}}}
if(($logical3013=(scene_b_595.v_h >= f64(8.0)),$logical3013?(rand(scene_fr_591,scene_b_595.v_i,80.0) < f64(0.35)):false)){let scene_bw_647:f64=(6.0 + Math.floor((rand(scene_fr_591,scene_b_595.v_i,81.0) * 10.0)));let scene_bh_649:f64=(3.0 + Math.floor((rand(scene_fr_591,scene_b_595.v_i,82.0) * Math.min(6.0,(scene_b_595.v_h - 3.0)))));let scene_x_651:f64=((scene_ex_621 + (scene_open_623 * Math.floor(((rand(scene_fr_591,scene_b_595.v_i,83.0) * 24.0) - 4.0)))) - (((scene_open_623 < f64(0.0))?scene_bw_647:0.0)));
let scene_y_653:f64=(scene_b_595.v_y + Math.floor((rand(scene_fr_591,scene_b_595.v_i,84.0) * ((scene_b_595.v_h - scene_bh_649)))));let scene_c_655:f64=((rand(scene_fr_591,scene_b_595.v_i,85.0) < f64(0.5))?scene_C_581[i32(5.0)]:scene_RED_585);
(((scene_p_587.rect(scene_x_651,scene_y_653,scene_bw_647,1.0,scene_c_655) , scene_p_587.rect(scene_x_651,((scene_y_653 + scene_bh_649) - 1.0),scene_bw_647,1.0,scene_c_655)) , scene_p_587.rect(scene_x_651,scene_y_653,1.0,scene_bh_649,scene_c_655)) , scene_p_587.rect(((scene_x_651 + scene_bw_647) - 1.0),scene_y_653,1.0,scene_bh_649,scene_c_655));
{let scene_q_657:f64=0.0;for(;(scene_q_657 < f64(scene_bw_647));(scene_q_657 += 2.0))scene_p_587.light((scene_x_651 + scene_q_657),scene_y_653,scene_c_655,0.25);}}}}}
if(($logical3014=(scene_t_578 > f64(scene_IN1_525)),$logical3014?(scene_t_578 < f64((scene_OUT0_527 + 0.05))):false)){let scene_s_659:f64=0.0;for(;(scene_s_659 < f64(3.0));scene_s_659++){if((rand(scene_fr_591,scene_s_659,90.0) > f64(0.4)))continue;
let scene_y_661:f64=Math.floor((rand(scene_fr_591,scene_s_659,91.0) * shared_H_469));let scene_x_663:f64=Math.floor((rand(scene_fr_591,scene_s_659,92.0) * shared_W_467));let scene_len_665:f64=(3.0 + Math.floor((pow(rand(scene_fr_591,scene_s_659,93.0),2.0) * 40.0)));
scene_p_587.rect(scene_x_663,scene_y_661,scene_len_665,1.0,((scene_s_659 == 0.0)?scene_C_581[i32(4.0)]:((scene_s_659 == 1.0)?scene_C_581[i32(3.0)]:scene_RED_585)));}}}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record686=$object3015(1.0,2.0,4.0);
let support_B_312:Record698=$object3016(0.0,1.0,2.0);
let shared_W_467:f64=320.0;let shared_H_469:f64=180.0;
let shared_unrotated_471:((a0:Writer)=>bool)=shared_fn474;
let shared_col0_477:((a0:Writer)=>f64)=shared_fn480;
let scene_TICK_521:f64=(1.0 / 18.0);let scene_IN0_523:f64=0.03;let scene_IN1_525:f64=0.78;let scene_OUT0_527:f64=0.98;let scene_OUT1_529:f64=1.66;
let scene_cache_531:Map<f64,Array<Record553>|null>=new Map<f64,Array<Record553>|null>();
function $array2995(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array2997(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3000(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record553{const r=new Record553();r.v_i=a0;r.v_y=a1;r.v_h=a2;r.v_dir=a3;r.v_off=a4;r.v_t0=a5;r.v_t1=a6;r.v_o0=a7;r.v_o1=a8;return r;}
function $object3015(a0:f64,a1:f64,a2:f64):Record686{const r=new Record686();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3016(a0:f64,a1:f64,a2:f64):Record698{const r=new Record698();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3018(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record743,a12:f64,a13:f64):Record743{const r=new Record743();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array3026(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3028():Record708{const r=new Record708();return r;}

export function drawNative(time:f64):void{const o=new Record666();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24]];o.v_split=PARAM[25];scene_draw_519(canvas,Math.min(time,1.8),o);}
