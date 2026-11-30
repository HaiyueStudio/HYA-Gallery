// Native port of transitions/burn-away; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record2105{v_x:f64=NaN;v_y:f64=NaN;v_d:f64=NaN;}
class Record939{v_color:f64=NaN;v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);}
class Record2769{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2802{v_in:Array<f64>=changetype<Array<f64>>(0);v_out:Array<f64>=changetype<Array<f64>>(0);}
class Record3506{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class314{v_list:Array<Record1014>=changetype<Array<Record1014>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_320:Record979=$object5240()){(this.v_list = []);
(this.v_ground = ($nullish5241=support_opts_320.v_ground,($nullish5241==null?(support_fn323):$nullish5241)));}
add(support_b_330:Record1014=changetype<Record1014>(0)):void{let support_life_332:f64=($nullish5229=support_b_330.v_life,(isNaN($nullish5229)?1.0:$nullish5229));
this.v_list.push($object5230(support_B_312.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_330,support_life_332,support_life_332));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_342:f64=NaN):void{{let support_i_344:f64=(this.v_list.length - 1.0);for(;(support_i_344 >= f64(0.0));support_i_344--){let support_b_346:Record1014=this.v_list[i32(support_i_344)];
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
if(($logical5233=($logical5232=(support_b_346.v_g <= f64(0.0)),$logical5232?true:(support_b_346.v_y < f64(support_floor_348))),$logical5233?true:(support_sp_350 <= f64(0.0))))continue;
(support_b_346.v_y = (support_floor_348 - 0.01));
if((support_b_346.v_kind == support_B_312.v_DRIP))(support_b_346.v_life = 0.0);else if(($logical5234=(support_b_346.v_bounce > f64(0.0)),$logical5234?(support_sp_350 > f64(70.0)):false))((((support_b_346.v_vy = (-(support_sp_350) * support_b_346.v_bounce))) , ((support_b_346.v_vx *= 0.7))) , ((support_b_346.v_va *= 0.6)));else (((support_b_346.v_rest = true)) , ((support_b_346.v_vx = (support_b_346.v_vy = 0.0))));}}}
draw(support_p_356:Writer=changetype<Writer>(0)):void{{const $items5235=this.v_list;for(let $i5236:i32=0;$i5236<$items5235.length;$i5236++){let support_b_358:Record1014=$items5235[$i5236];{let support_a_360:f64=Math.min(1.0,(support_b_358.v_life / 0.4));let support_ca_362:f64=cos(support_b_358.v_a);let support_sa_364:f64=sin(support_b_358.v_a);
if((support_b_358.v_kind == support_B_312.v_SHARD)){{let support_d_366:f64=(-(support_b_358.v_s) / 2.0);for(;(support_d_366 <= f64((support_b_358.v_s / 2.0)));(support_d_366 += 0.5))support_p_356.dot((support_b_358.v_x + (support_ca_362 * support_d_366)),(support_b_358.v_y + (support_sa_364 * support_d_366)),((support_d_366 > f64(((support_b_358.v_s / 2.0) - 0.6)))?WHITE:hex(support_b_358.v_c)),support_a_360);}}else if((support_b_358.v_kind == support_B_312.v_DRIP)){support_p_356.dot(support_b_358.v_x,support_b_358.v_y,hex(support_b_358.v_c),support_a_360);
support_p_356.dot(support_b_358.v_x,(support_b_358.v_y - 1.0),hex(support_b_358.v_c),(support_a_360 * 0.5));}else {let support_R_368:Array<f64>=$array5238((($nullish5239=support_b_358.v_ramp,($nullish5239==null?[4281344028.0,4284893754.0,4289234542.0,4292657320.0,4294963944.0]:$nullish5239))),hex);let support_n_370:f64=support_R_368.length;
let support_x_372:f64=round(support_b_358.v_x);let support_y_374:f64=round(support_b_358.v_y);let support_r_376:f64=(Math.ceil(support_b_358.v_s) + 1.0);
{let support_py_378:f64=-(support_r_376);for(;(support_py_378 <= f64(support_r_376));support_py_378++){let support_px_380:f64=-(support_r_376);for(;(support_px_380 <= f64(support_r_376));support_px_380++){let support_u_382:f64=((((support_px_380 + 0.5)) * support_ca_362) + (((support_py_378 + 0.5)) * support_sa_364));let support_v_384:f64=((-(((support_px_380 + 0.5))) * support_sa_364) + (((support_py_378 + 0.5)) * support_ca_362));
let support_d_386:f64=((Math.abs(support_u_382) / support_b_358.v_s) + (Math.abs(support_v_384) / ((support_b_358.v_s * 0.62))));
if((support_d_386 > f64(1.3)))continue;
support_p_356.dot((support_x_372 + support_px_380),(support_y_374 + support_py_378),((support_d_386 > f64(1.0))?support_R_368[i32(0.0)]:((support_v_384 < f64(0.0))?(((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 1.0))]:support_R_368[i32((support_n_370 - 2.0))])):((support_u_382 < f64(0.0))?support_R_368[i32((support_n_370 - 3.0))]:support_R_368[i32(Math.max(1.0,(support_n_370 - 4.0)))]))),support_a_360);}}}}}}}}}
class Record957{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record969{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1014{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record979{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5185:bool=false;
let $logical5187:bool=false;
let $logical5200:bool=false;
let $logical5203:bool=false;
let $logical5204:bool=false;
let $logical5205:bool=false;
let $logical5206:bool=false;
let $logical5207:bool=false;
let $logical5208:bool=false;
let $logical5209:bool=false;
let $logical5210:bool=false;
let $logical5211:bool=false;
let $logical5212:bool=false;
let $logical5213:bool=false;
let $logical5214:bool=false;
let $logical5215:bool=false;
let $logical5216:bool=false;
let $logical5220:bool=false;
let $logical5222:bool=false;
let $logical5223:bool=false;
let $logical5224:bool=false;
let $logical5225:bool=false;
let $logical5226:f64=NaN;
let $nullish5229:f64=NaN;
let $logical5232:bool=false;
let $logical5233:bool=false;
let $logical5234:bool=false;
let $nullish5237:Array<f64>=changetype<Array<f64>>(0);
let $nullish5239:Array<f64>=changetype<Array<f64>>(0);
let $nullish5241:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_sk_874:f64=NaN;
let scene_SR_872:f64=NaN;
let scene_px_864:PixelWriter=changetype<PixelWriter>(0);
let scene_fade_858:f64=NaN;
let scene_g_856:Float32Array=changetype<Float32Array>(0);
let scene_f_854:Float32Array=changetype<Float32Array>(0);
let scene_k_850:f64=NaN;
let scene_inPhase_848:bool=false;
let scene_drawSmoke_770:((a0:Writer,a1:Writer)=>void)=changetype<((a0:Writer,a1:Writer)=>void)>(0);
let scene_DIM_768:f64=NaN;
let scene_LIT_766:f64=NaN;
let scene_shed_720:((a0:f64,a1:bool)=>void)=changetype<((a0:f64,a1:bool)=>void)>(0);
let scene_RATE_718:Record2802=changetype<Record2802>(0);
let scene_popped_716:bool=false;
let scene_closed_714:bool=false;
let scene_pout_712:f64=NaN;
let scene_pin_710:f64=NaN;
let scene_t_708:f64=NaN;
let scene_line_706:Array<f64>=changetype<Array<f64>>(0);
let scene_lights_704:Lights=changetype<Lights>(0);
let scene_ash_702:Particles=changetype<Particles>(0);
let scene_ps_700:Particles=changetype<Particles>(0);
let scene_kOut_693:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_kIn_686:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_TW_684:Uint8Array=changetype<Uint8Array>(0);
let scene_HV_682:Float32Array=changetype<Float32Array>(0);
let scene_FL_680:Float32Array=changetype<Float32Array>(0);
let scene_vein_668:Float32Array=changetype<Float32Array>(0);
let scene_jit_666:Float32Array=changetype<Float32Array>(0);
let scene_fleck_664:Float32Array=changetype<Float32Array>(0);
let scene_ph_662:Uint8Array=changetype<Uint8Array>(0);
let scene_heat_660:Float32Array=changetype<Float32Array>(0);
let scene_B_658:ScalarField=changetype<ScalarField>(0);
let scene_A_656:ScalarField=changetype<ScalarField>(0);
let scene_SMOKE_654:f64=NaN;
let scene_WARM_652:f64=NaN;
let scene_SCORCH_650:f64=NaN;
let scene_CHAR_648:f64=NaN;
let scene_seed_646:f64=NaN;
let scene_R_644:Rng=changetype<Rng>(0);
let scene_ink_642:f64=NaN;
let scene_F_640:Array<f64>=changetype<Array<f64>>(0);
let scene_sats_574:Array<Record2105>=changetype<Array<Record2105>>(0);
let scene_oy_572:f64=NaN;
let scene_ox_570:f64=NaN;
let scene_R_568:Rng=changetype<Rng>(0);
let scene_seed_566:f64=NaN;
let scene_seed_548:f64=NaN;
function support_fn323($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_304(support_p_395:Writer=changetype<Writer>(0),support_x_396:f64=NaN,support_y_397:f64=NaN,support_L_398:f64=NaN,support_k_399:f64=NaN,support_ramp_400:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_398 < f64(1.0)))return;
let support_R_402:Array<f64>=$array5184(support_ramp_400,hex);let support_n_404:f64=support_R_402.length;
{let support_i_406:f64=0.0;for(;(support_i_406 < f64(8.0));support_i_406++){let support_an_408:f64=(((support_i_406 * Math.PI)) / 4.0);let support_len_410:f64=(((support_i_406 % 4.0) == 0.0)?support_L_398:(((support_i_406 % 2.0) == 0.0)?(support_L_398 * 0.6):(support_L_398 * 0.3)));let support_ca_412:f64=cos(support_an_408);let support_sa_414:f64=sin(support_an_408);
{let support_d_416:f64=0.0;for(;(support_d_416 <= f64(support_len_410));(support_d_416 += 0.5)){let support_u_418:f64=(support_d_416 / support_len_410);
support_p_395.dot((support_x_396 + (support_ca_412 * support_d_416)),(support_y_397 + (support_sa_414 * support_d_416)),((support_u_418 < f64(0.35))?WHITE:((support_u_418 < f64(0.7))?support_R_402[i32((support_n_404 - 2.0))]:support_R_402[i32((support_n_404 - 3.0))])),((support_u_418 < f64(0.6))?1.0:(((support_k_399 * 1.5) * ((1.0 - support_u_418))) + 0.2)));}}}}}
function support_band_306(support_p_431:Writer=changetype<Writer>(0),support_cx_432:f64=NaN,support_cy_433:f64=NaN,support_r_434:f64=NaN,support_sy_435:f64=NaN,support_th_436:f64=NaN,support_k_437:f64=NaN,support_ramp_438:Array<f64>=changetype<Array<f64>>(0),support_keep_439:((a0:f64)=>bool)=support_fn442,support_hot_443:bool=false):void{if(($logical5185=(support_r_434 <= f64(0.0)),$logical5185?true:(support_k_437 <= f64(0.0))))return;
let support_R_445:Array<f64>=$array5186(support_ramp_438,hex);let support_n_447:f64=support_R_445.length;
{let support_j_449:f64=0.0;let support_m_451:f64=Math.ceil(((support_r_434 * TAU) * 1.2));for(;(support_j_449 < f64(support_m_451));support_j_449++){let support_ang_453:f64=(((support_j_449 / support_m_451)) * TAU);let support_ca_455:f64=cos(support_ang_453);let support_sa_457:f64=sin(support_ang_453);
if(!(support_keep_439(support_ang_453)))continue;
{let support_o_459:f64=support_th_436;for(;(support_o_459 >= f64(0.0));(support_o_459 -= 0.5)){let support_u_461:f64=(support_o_459 / support_th_436);let support_c_463:f64=((support_u_461 < f64(0.15))?((support_hot_443?WHITE:support_R_445[i32((support_n_447 - 1.0))])):((support_u_461 < f64(0.4))?support_R_445[i32((support_n_447 - 2.0))]:((support_u_461 < f64(0.7))?support_R_445[i32((support_n_447 - 3.0))]:support_R_445[i32((support_n_447 - 4.0))])));
support_p_431.dot((support_cx_432 + (support_ca_455 * ((support_r_434 - support_o_459)))),(support_cy_433 + ((support_sa_457 * ((support_r_434 - support_o_459))) * support_sy_435)),support_c_463,(support_k_437 * (((support_u_461 < f64(0.4))?1.2:(1.15 - support_u_461)))));}}}}}
function support_fn442($arg0:f64=NaN):bool{return true;
return false;}
function shared_fn474(shared_p_475:Writer=changetype<Writer>(0)):bool{return ($logical5187=(shared_p_475.sn == 0.0),$logical5187?(shared_p_475.cs == 1.0):false);
return false;}
function shared_fn480(shared_p_481:Writer=changetype<Writer>(0)):f64{return (((shared_p_481.fx > f64(0.0))?Math.floor((shared_p_481.tx + 0.5)):Math.floor((shared_p_481.tx - 0.5))));
return NaN;}
function shared_rect_465(shared_p_490:Writer=changetype<Writer>(0),shared_x_491:f64=NaN,shared_y_492:f64=NaN,shared_w_493:f64=NaN,shared_h_494:f64=NaN,shared_c_495:f64=NaN):void{if(!(shared_unrotated_471(shared_p_490)))return shared_p_490.rect(shared_x_491,shared_y_492,shared_w_493,shared_h_494,shared_c_495);
let shared_X0_497:f64=round(shared_x_491);let shared_X1_499:f64=round((shared_x_491 + shared_w_493));let shared_Y0_501:f64=round(shared_y_492);let shared_Y1_503:f64=round((shared_y_492 + shared_h_494));let shared_fx_505:f64=shared_p_490.fx;let shared_b_507:f64=shared_col0_477(shared_p_490);
{let shared_yy_509:f64=shared_Y0_501;for(;(shared_yy_509 < f64(shared_Y1_503));shared_yy_509++){let shared_sy_511:f64=Math.floor(((shared_p_490.ty + shared_yy_509) + 0.5));
{let shared_xx_513:f64=shared_X0_497;for(;(shared_xx_513 < f64(shared_X1_499));shared_xx_513++)shared_p_490.put((shared_b_507 + (shared_fx_505 * shared_xx_513)),shared_sy_511,shared_c_495,1.0);}}}}
function scene_inField_515($arg0:f64=NaN):ScalarField{scene_seed_548=$arg0;return field(scene_fn553);
return changetype<ScalarField>(0);}
function scene_fn553(scene_x_554:f64=NaN,scene_y_555:f64=NaN):f64{let scene_ux_557:f64=(((scene_x_554 - (shared_W_467 / 2.0))) / ((shared_W_467 / 2.0)));let scene_uy_559:f64=(((scene_y_555 - (shared_H_469 / 2.0))) / ((shared_H_469 / 2.0)));let scene_m_561:f64=pow((pow(scene_ux_557,4.0) + pow(scene_uy_559,4.0)),0.25);
return ((((((1.0 - scene_m_561)) * scene_SC_535) + (14.0 * fbm((scene_x_554 / 44.0),(scene_y_555 / 44.0),scene_seed_548,3.0))) + (2.4 * fbm((scene_x_554 / 7.0),(scene_y_555 / 7.0),(scene_seed_548 + 9.0),2.0))) + (7.0 * ((0.5 - (scene_y_555 / shared_H_469)))));
return NaN;}
function scene_outField_517($arg0:f64=NaN):ScalarField{scene_seed_566=$arg0;scene_R_568=new Rng(((scene_seed_566 * 31.0) + 5.0));scene_ox_570=((shared_W_467 / 2.0) + scene_R_568.range(-(26.0),26.0));scene_oy_572=((shared_H_469 / 2.0) + scene_R_568.range(-(14.0),6.0));
scene_sats_574=$array5188([-(1.0),1.0],scene_fn578);
let scene_f_581:ScalarField=field(scene_fn586);
(scene_f_581.ox = scene_ox_570);
(scene_f_581.oy = scene_oy_572);
return scene_f_581;
return changetype<ScalarField>(0);}
function scene_fn578(scene_s_579:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record2105{return ($object5189((scene_ox_570 + (scene_s_579 * scene_R_568.range(70.0,110.0))),(scene_oy_572 + scene_R_568.range(-(40.0),40.0)),scene_R_568.range(30.0,44.0)));
return changetype<Record2105>(0);}
function scene_fn586(scene_x_587:f64=NaN,scene_y_588:f64=NaN):f64{let scene_v_590:f64=(hypot((((scene_x_587 - scene_ox_570)) / ((shared_W_467 / 2.0))),(((scene_y_588 - scene_oy_572)) / ((shared_H_469 / 2.0)))) * scene_SC_535);
{const $items5190=scene_sats_574;for(let $i5191:i32=0;$i5191<$items5190.length;$i5191++){let scene_s_592:Record2105=$items5190[$i5191];(scene_v_590 = Math.min(scene_v_590,(scene_s_592.v_d + ((hypot((((scene_x_587 - scene_s_592.v_x)) / ((shared_W_467 / 2.0))),(((scene_y_588 - scene_s_592.v_y)) / ((shared_H_469 / 2.0)))) * scene_SC_535) * 1.15))));}}
return ((scene_v_590 + (13.0 * fbm((scene_x_587 / 40.0),(scene_y_588 / 40.0),(scene_seed_566 + 21.0),3.0))) + (2.4 * fbm((scene_x_587 / 7.0),(scene_y_588 / 7.0),(scene_seed_566 + 33.0),2.0)));
return NaN;}
function scene_tongue_519(scene_p_604:Writer=changetype<Writer>(0),scene_F_605:Array<f64>=changetype<Array<f64>>(0),scene_x_606:f64=NaN,scene_y_607:f64=NaN,scene_h_608:f64=NaN,scene_w_609:f64=NaN,scene_sway_610:f64=NaN,scene_t_611:f64=NaN,scene_n_612:f64=NaN):void{{const $items5192=scene_LAYERS_543;for(let $i5193:i32=0;$i5193<$items5192.length;$i5193++){const $bind5194:Array<f64>=$items5192[$i5193];let scene_lw_615:f64=$bind5194[0];let scene_lh_617:f64=$bind5194[1];let scene_ri_619:f64=$bind5194[2];{let scene_Ht_621:f64=(scene_h_608 * scene_lh_617);let scene_col_623:f64=scene_F_605[i32(scene_ri_619)];
{let scene_r_625:f64=0.0;for(;(scene_r_625 <= f64(scene_Ht_621));scene_r_625++){let scene_u_627:f64=(scene_r_625 / Math.max(1.0,scene_Ht_621));let scene_half_629:f64=((((scene_w_609 * scene_lw_615) * pow((1.0 - scene_u_627),0.85)) * Math.min(1.0,(((scene_r_625 + 1.5)) / 3.5))) + (noise(((scene_t_611 * 9.0) + (scene_r_625 * 0.45)),scene_n_612) * 0.5));
if((scene_half_629 < f64(0.3)))continue;
let scene_cx_631:f64=((scene_x_606 + (((scene_sway_610 * scene_u_627) * scene_u_627) * scene_lh_617)) + ((noise(((scene_t_611 * 4.0) + (scene_r_625 * 0.2)),(scene_n_612 + 7.0)) * scene_u_627) * 1.1));
{let scene_px_633:f64=round((scene_cx_631 - scene_half_629));for(;(scene_px_633 <= f64(round((scene_cx_631 + scene_half_629))));scene_px_633++)scene_p_604.px(scene_px_633,round((scene_y_607 - scene_r_625)),scene_col_623);}}}}}}}
function scene_create_521(scene_o_638:Record939=changetype<Record939>(0)):Record3506{scene_F_640=fit(scene_o_638.v_palette,9.0);scene_ink_642=hex(scene_o_638.v_color);scene_R_644=new Rng(scene_o_638.v_seed);scene_seed_646=(scene_o_638.v_seed * 13.0);
scene_CHAR_648=mix(scene_ink_642,scene_F_640[i32(0.0)],0.45);scene_SCORCH_650=mix(scene_ink_642,hex(4279640634.0),0.6);scene_WARM_652=mix(scene_F_640[i32(4.0)],scene_F_640[i32(5.0)],0.4);
scene_SMOKE_654=mix(hex(4285952650.0),scene_F_640[i32(2.0)],0.2);
scene_A_656=scene_inField_515(scene_seed_646);scene_B_658=scene_outField_517((scene_seed_646 + 1.0));
scene_heat_660=new Float32Array(i32((shared_W_467 * shared_H_469)));scene_ph_662=new Uint8Array(i32((shared_W_467 * shared_H_469)));scene_fleck_664=new Float32Array(i32((shared_W_467 * shared_H_469)));scene_jit_666=new Float32Array(i32((shared_W_467 * shared_H_469)));scene_vein_668=new Float32Array(i32((shared_W_467 * shared_H_469)));
{let scene_i_670:f64=0.0;for(;(scene_i_670 < f64((shared_W_467 * shared_H_469)));scene_i_670++){let scene_x_672:f64=(scene_i_670 % shared_W_467);let scene_y_674:f64=f64(i32(((scene_i_670 / shared_W_467)))|i32(0.0));
scene_heat_660[i32(scene_i_670)]=f32((0.5 + (0.5 * noise2((scene_x_672 / 13.0),(scene_y_674 / 13.0),(scene_seed_646 + 41.0)))));
scene_ph_662[i32(scene_i_670)]=u8(Math.min(63.0,Math.floor((((0.5 + (0.5 * noise2((scene_x_672 / 23.0),(scene_y_674 / 23.0),(scene_seed_646 + 43.0))))) * 64.0))));
scene_fleck_664[i32(scene_i_670)]=f32(((rand(scene_x_672,scene_y_674,(scene_seed_646 + 45.0)) < f64(0.04))?(9.0 + (22.0 * rand(scene_x_672,scene_y_674,(scene_seed_646 + 47.0)))):0.0));
scene_jit_666[i32(scene_i_670)]=f32((((rand(scene_x_672,scene_y_674,(scene_seed_646 + 49.0)) - 0.5)) * 1.5));
let scene_rx_676:f64=((scene_x_672 * 0.8) + (scene_y_674 * 0.6));let scene_ry_678:f64=((scene_y_674 * 0.8) - (scene_x_672 * 0.6));
scene_vein_668[i32(scene_i_670)]=f32(Math.min(Math.abs(noise2((scene_rx_676 / 11.0),(scene_ry_678 / 9.0),(scene_seed_646 + 61.0))),(Math.abs(noise2((scene_ry_678 / 5.5),(scene_rx_676 / 5.0),(scene_seed_646 + 63.0))) * 1.5)));}}
scene_FL_680=new Float32Array(i32(64.0));scene_HV_682=new Float32Array(i32(64.0));scene_TW_684=new Uint8Array(i32(64.0));
scene_kIn_686=scene_fn690;
scene_kOut_693=scene_fn697;
scene_ps_700=new Particles(scene_R_644,null,[scene_F_640[i32(7.0)],scene_F_640[i32(6.0)],scene_F_640[i32(4.0)],scene_F_640[i32(2.0)]],0);
scene_ash_702=new Particles(scene_R_644,null,scene_ASH_541,0);
scene_lights_704=new Lights();
scene_line_706=[];
scene_t_708=0.0;scene_pin_710=0.0;scene_pout_712=0.0;scene_closed_714=false;scene_popped_716=false;
scene_RATE_718=$object5197([0.006,0.0014,0.0006,0.0024,0.0012,0.0004],[0.006,0.0005,0.0004,0.0012,0.0004,0.0004]);
scene_shed_720=scene_fn725;
scene_LIT_766=mix(hex(4285952650.0),scene_F_640[i32(3.0)],0.25);scene_DIM_768=hex(SMOKE_RAMP[i32(3.0)]);
scene_drawSmoke_770=scene_fn773;
return $object5198(scene_fn807,scene_fn843);
return changetype<Record3506>(0);}
function scene_fn690(scene_t_691:f64=NaN):f64{return ((scene_A_656.lo - 8.0) + ((((scene_A_656.hi - scene_A_656.lo) + 8.0)) * pow((Math.max(0.0,scene_t_691) / scene_CLOSE_525),1.25)));
return NaN;}
function scene_fn697(scene_t_698:f64=NaN):f64{return ((scene_t_698 < f64(scene_POP_531))?((scene_B_658.lo - 24.0) + (24.0 * ease_inQuad(clamp((((scene_t_698 - scene_SMOULDER_529)) / ((scene_POP_531 - scene_SMOULDER_529))))))):(scene_B_658.lo + ((((scene_B_658.hi - scene_B_658.lo) + 16.0)) * ease_outQuad(clamp((((scene_t_698 - scene_POP_531)) / ((scene_OPEN_533 - scene_POP_531))))))));
return NaN;}
function scene_fn725(scene_i_726:f64=NaN,scene_inA_727:bool=false):void{const $bind5199:Array<f64>=(scene_inA_727?scene_RATE_718.v_in:scene_RATE_718.v_out);let scene_fl_730:f64=$bind5199[0];let scene_em_732:f64=$bind5199[1];let scene_sm_734:f64=$bind5199[2];let scene_sh_736:f64=$bind5199[3];let scene_as_738:f64=$bind5199[4];let scene_li_740:f64=$bind5199[5];let scene_x_742:f64=(((scene_i_726 % shared_W_467)) + 0.5);let scene_y_744:f64=((f64(i32(((scene_i_726 / shared_W_467)))|i32(0.0))) + 0.5);let scene_end_746:f64=(scene_inA_727?(scene_POP_531 + 0.1):(scene_D_523 - 0.05));
let scene_r_748:f64=scene_R_644.next();
if((((scene_r_748 -= scene_fl_730)) < f64(0.0))){let scene_life_750:f64=lifeLeft(scene_R_644.range(0.18,0.4),scene_t_708,scene_end_746);
if((scene_life_750 > f64(0.08)))scene_ps_700.spawn(9.0,scene_x_742,(scene_y_744 - 3.0),scene_R_644.range(-(8.0),8.0),-(scene_R_644.range(25.0,50.0)),scene_life_750,0.0,scene_R_644.range(0.8,1.7));}else if((((scene_r_748 -= scene_em_732)) < f64(0.0))){let scene_life_752:f64=lifeLeft((scene_inA_727?scene_R_644.range(0.6,1.3):scene_R_644.range(0.5,1.0)),scene_t_708,scene_end_746);
if((scene_life_752 > f64(0.2)))scene_ps_700.spawn(7.0,scene_x_742,(scene_y_744 - 2.0),scene_R_644.range(-(30.0),30.0),-(scene_R_644.range(40.0,100.0)),scene_life_752,0.0,(scene_R_644.chance(0.25)?2.0:1.0));}else if((((scene_r_748 -= (scene_sm_734 + (scene_sh_736 * pow(scene_heat_660[i32(scene_i_726)],2.0))))) < f64(0.0))){let scene_n_754:f64=scene_R_644.int(4.0,6.0);let scene_vx_756:f64=scene_R_644.range(-(6.0),6.0);let scene_up_758:bool=(((scene_inA_727?scene_A_656:scene_B_658)).ny[i32(scene_i_726)] < f64(-(0.25)));
{let scene_j_760:f64=0.0;for(;(scene_j_760 < f64(scene_n_754));scene_j_760++){let scene_life_762:f64=lifeLeft((scene_up_758?scene_R_644.range(0.8,1.3):scene_R_644.range(0.35,0.65)),(scene_t_708 + (scene_j_760 * 0.05)),scene_end_746);
if((scene_life_762 > f64(0.4)))scene_ps_700.spawn(8.0,(scene_x_742 + scene_R_644.range(-(3.5),3.5)),((scene_y_744 - 4.0) - (scene_j_760 * 1.2)),(scene_vx_756 + scene_R_644.range(-(3.0),3.0)),-(scene_R_644.range(18.0,34.0)),scene_life_762,scene_SMOKE_654,scene_R_644.range(2.8,4.8),(scene_j_760 * 0.05));}}}else if((((scene_r_748 -= scene_as_738)) < f64(0.0))){let scene_life_764:f64=lifeLeft(scene_R_644.range(0.9,1.6),scene_t_708,scene_end_746);
if((scene_life_764 > f64(0.3)))scene_ash_702.spawn(7.0,scene_x_742,(scene_y_744 - 2.0),scene_R_644.range(-(18.0),18.0),-(scene_R_644.range(25.0,60.0)),scene_life_764);}else if((((scene_r_748 -= scene_li_740)) < f64(0.0)))scene_lights_704.add(scene_x_742,(scene_y_744 - 4.0),scene_R_644.range(20.0,32.0),scene_WARM_652,scene_R_644.range(0.14,0.26),scene_R_644.range(0.18,0.4));}
function scene_fn773(scene_p_774:Writer=changetype<Writer>(0),scene_p0_775:Writer=changetype<Writer>(0)):void{let scene_inPhase_777:bool=(scene_t_708 < f64(scene_COVER_527));let scene_open_779:bool=($logical5200=(scene_t_708 >= f64(scene_SMOULDER_529)),$logical5200?(scene_t_708 < f64((scene_OPEN_533 + 0.25))):false);let scene_k_781:f64=(scene_inPhase_777?scene_kIn_686(scene_t_708):scene_kOut_693(scene_t_708));let scene_f_783:Float32Array=(scene_inPhase_777?scene_A_656.f:scene_B_658.f);
{const $items5201=scene_ps_700.list;for(let $i5202:i32=0;$i5202<$items5201.length;$i5202++){let scene_q_785:Particle=$items5201[$i5202];{if(($logical5203=(scene_q_785.k != 8.0),$logical5203?true:(scene_q_785.delay > f64(0.0))))continue;
let scene_kk_787:f64=(scene_q_785.life / scene_q_785.max);let scene_age_789:f64=(1.0 - scene_kk_787);let scene_r_791:f64=(scene_q_785.size * (((0.65 + (Math.min(1.0,(scene_age_789 * 2.5)) * 0.45)) + (scene_age_789 * 0.4))));
let scene_i_793:f64=((clamp(Math.floor(scene_q_785.y),0.0,(shared_H_469 - 1.0)) * shared_W_467) + clamp(Math.floor(scene_q_785.x),0.0,(shared_W_467 - 1.0)));
let scene_e_795:f64=(($logical5204=scene_inPhase_777,$logical5204?true:scene_open_779)?((scene_inPhase_777?(scene_k_781 - scene_f_783[i32(scene_i_793)]):(scene_f_783[i32(scene_i_793)] - scene_k_781))):99.0);let scene_lit_797:f64=clamp((1.0 - (Math.abs(scene_e_795) / 30.0)));
let scene_a_799:f64=(((Math.min(1.0,(scene_age_789 * 12.0)) * Math.min(1.0,(scene_kk_787 * 2.4))) * 0.58) * (((scene_e_795 > f64(0.0))?(0.05 + (0.95 * scene_lit_797)):(scene_inPhase_777?1.0:(0.2 + (0.8 * scene_lit_797))))));
if((scene_a_799 < f64(0.04)))continue;
let scene_c_801:f64=mix(mix(scene_DIM_768,scene_LIT_766,scene_lit_797),SMOKE_RAMP[i32(2.0)],(scene_age_789 * 0.5));let scene_d_803:Writer=(($logical5207=($logical5206=($logical5205=((scene_q_785.x - scene_r_791) > f64(0.0)),$logical5205?((scene_q_785.y - scene_r_791) > f64(0.0)):false),$logical5206?((scene_q_785.x + scene_r_791) < f64((shared_W_467 - 1.0))):false),$logical5207?((scene_q_785.y + scene_r_791) < f64((shared_H_469 - 1.0))):false)?scene_p0_775:scene_p_774);
scene_d_803.disc(scene_q_785.x,scene_q_785.y,scene_r_791,scene_c_801,(scene_a_799 * 0.45));
scene_d_803.disc((scene_q_785.x + (scene_r_791 * 0.05)),(scene_q_785.y + (scene_r_791 * 0.06)),(scene_r_791 * 0.74),scene_c_801,(scene_a_799 * 0.62));
if((scene_age_789 < f64(0.5)))scene_d_803.disc((scene_q_785.x - (scene_r_791 * 0.22)),(scene_q_785.y - (scene_r_791 * 0.3)),(scene_r_791 * 0.5),mix(scene_c_801,WHITE,0.15),((scene_a_799 * 0.4) * ((1.0 - (scene_age_789 * 2.0)))));}}}}
function scene_fn807(scene_dt_808:f64=NaN):void{(scene_t_708 += scene_dt_808);
if((scene_t_708 < f64(scene_COVER_527))){let scene_k_810:f64=scene_kIn_686(scene_t_708);
while(($logical5208=(scene_pin_710 < f64(scene_A_656.order.length)),$logical5208?(scene_A_656.f[i32(scene_A_656.order[i32(scene_pin_710)])] <= f64(scene_k_810)):false))scene_shed_720(scene_A_656.order[i32(scene_pin_710++)],true);
if(($logical5209=!(scene_closed_714),$logical5209?(scene_t_708 >= f64(scene_CLOSE_525)):false)){(scene_closed_714 = true);
let scene_i_812:f64=scene_A_656.order[i32((scene_A_656.order.length - 1.0))];let scene_x_814:f64=(scene_i_812 % shared_W_467);let scene_y_816:f64=f64(i32(((scene_i_812 / shared_W_467)))|i32(0.0));
scene_lights_704.add(scene_x_814,scene_y_816,64.0,scene_WARM_652,0.5,0.4);
{let scene_j_818:f64=0.0;for(;(scene_j_818 < f64(12.0));scene_j_818++)scene_ps_700.spawn(7.0,(scene_x_814 + scene_R_644.range(-(6.0),6.0)),(scene_y_816 + scene_R_644.range(-(3.0),3.0)),scene_R_644.range(-(50.0),50.0),-(scene_R_644.range(40.0,120.0)),scene_R_644.range(0.5,0.75),0.0,(scene_R_644.chance(0.3)?2.0:1.0));}
{let scene_j_820:f64=0.0;for(;(scene_j_820 < f64(5.0));scene_j_820++)scene_ps_700.spawn(8.0,(scene_x_814 + scene_R_644.range(-(8.0),8.0)),(scene_y_816 + scene_R_644.range(-(4.0),2.0)),scene_R_644.range(-(10.0),10.0),-(scene_R_644.range(12.0,28.0)),scene_R_644.range(1.1,1.6),scene_SMOKE_654,scene_R_644.range(3.5,5.5),scene_R_644.range(0.0,0.15));}}}
if(($logical5211=($logical5210=(scene_t_708 >= f64(scene_SMOULDER_529)),$logical5210?(scene_t_708 < f64(scene_POP_531)):false),$logical5211?scene_R_644.chance(0.1):false)){let scene_i_822:f64=scene_B_658.order[i32(scene_R_644.int(0.0,400.0))];let scene_x_824:f64=(((scene_i_822 % shared_W_467)) + 0.5);let scene_y_826:f64=((f64(i32(((scene_i_822 / shared_W_467)))|i32(0.0))) + 0.5);
if(scene_R_644.chance(0.6))scene_ps_700.spawn(8.0,scene_x_824,scene_y_826,scene_R_644.range(-(4.0),4.0),-(scene_R_644.range(8.0,16.0)),lifeLeft(scene_R_644.range(0.9,1.4),scene_t_708,(scene_D_523 - 0.05)),scene_SMOKE_654,scene_R_644.range(2.0,3.5));else scene_ps_700.spawn(7.0,scene_x_824,scene_y_826,scene_R_644.range(-(12.0),12.0),-(scene_R_644.range(15.0,40.0)),scene_R_644.range(0.4,0.8));}
if(($logical5212=!(scene_popped_716),$logical5212?(scene_t_708 >= f64(scene_POP_531)):false)){(scene_popped_716 = true);
scene_lights_704.add(scene_B_658.ox,scene_B_658.oy,90.0,scene_WARM_652,0.6,0.45);
scene_lights_704.add(scene_B_658.ox,scene_B_658.oy,34.0,scene_F_640[i32(7.0)],0.7,0.12);
{let scene_j_828:f64=0.0;for(;(scene_j_828 < f64(12.0));scene_j_828++){let scene_a_830:f64=scene_R_644.range(0.0,TAU);let scene_sp_832:f64=scene_R_644.range(50.0,150.0);
scene_ps_700.spawn(7.0,(scene_B_658.ox + (cos(scene_a_830) * 3.0)),(scene_B_658.oy + (sin(scene_a_830) * 2.0)),(cos(scene_a_830) * scene_sp_832),(((sin(scene_a_830) * scene_sp_832) * 0.7) - 40.0),scene_R_644.range(0.4,0.9),0.0,(scene_R_644.chance(0.3)?2.0:1.0));}}
{let scene_j_834:f64=0.0;for(;(scene_j_834 < f64(10.0));scene_j_834++){let scene_a_836:f64=scene_R_644.range(0.0,TAU);let scene_sp_838:f64=scene_R_644.range(120.0,260.0);
scene_ps_700.spawn(0.0,scene_B_658.ox,scene_B_658.oy,(cos(scene_a_836) * scene_sp_838),((sin(scene_a_836) * scene_sp_838) - 50.0),scene_R_644.range(0.15,0.35));}}}
if(($logical5213=(scene_t_708 >= f64(scene_POP_531)),$logical5213?(scene_t_708 < f64((scene_OPEN_533 + 0.2))):false)){let scene_k_840:f64=scene_kOut_693(scene_t_708);
while(($logical5214=(scene_pout_712 < f64(scene_B_658.order.length)),$logical5214?(scene_B_658.f[i32(scene_B_658.order[i32(scene_pout_712)])] <= f64(scene_k_840)):false))scene_shed_720(scene_B_658.order[i32(scene_pout_712++)],false);}
scene_ps_700.update(scene_dt_808);
scene_ash_702.update(scene_dt_808);
scene_lights_704.update(scene_dt_808);}
function scene_fn843(scene_p0_844:Writer=changetype<Writer>(0)):void{let scene_p_846:Writer=clipTo(scene_p0_844);
(scene_line_706.length=i32(0.0));
if(($logical5215=(scene_t_708 >= f64(scene_COVER_527)),$logical5215?(scene_t_708 < f64(scene_SMOULDER_529)):false))shared_rect_465(scene_p0_844,0.0,0.0,shared_W_467,shared_H_469,scene_ink_642);else if((scene_t_708 < f64((scene_OPEN_533 + 0.25)))){scene_inPhase_848=(scene_t_708 < f64(scene_COVER_527));scene_k_850=(scene_inPhase_848?scene_kIn_686(scene_t_708):scene_kOut_693(scene_t_708));let scene_Fd_852:ScalarField=(scene_inPhase_848?scene_A_656:scene_B_658);scene_f_854=scene_Fd_852.f;scene_g_856=scene_Fd_852.g;
scene_fade_858=(scene_inPhase_848?(1.0 - smooth((scene_COVER_527 - 0.15),scene_COVER_527,scene_t_708)):1.0);
{let scene_j_860:f64=0.0;for(;(scene_j_860 < f64(64.0));scene_j_860++){let scene_q_862:f64=(scene_j_860 / 63.0);
scene_FL_680[i32(scene_j_860)]=f32((0.75 + (0.25 * sin(((scene_t_708 * 7.0) + (scene_q_862 * 9.0))))));
scene_HV_682[i32(scene_j_860)]=f32((0.3 * sin(((scene_t_708 * 5.5) + (scene_q_862 * 11.0)))));
scene_TW_684[i32(scene_j_860)]=u8(((sin(((scene_t_708 * 13.0) + (scene_q_862 * 40.0))) > f64(-(0.5)))?1.0:0.0));}}
scene_px_864=pixels(scene_p0_844);let scene_ord_866:Uint32Array=scene_Fd_852.order;let scene_N_868:f64=scene_ord_866.length;
let scene_su_870:f64=clamp((((scene_t_708 - scene_SMOULDER_529)) / ((scene_POP_531 - scene_SMOULDER_529))));scene_SR_872=(5.0 + (17.0 * scene_su_870));
scene_sk_874=(($logical5216=scene_inPhase_848,$logical5216?true:(scene_t_708 < f64(scene_SMOULDER_529)))?0.0:((scene_t_708 < f64(scene_POP_531))?(0.3 + (0.7 * scene_su_870)):(1.0 - (((scene_t_708 - scene_POP_531)) / 0.3))));
let scene_shadeAt_876:((a0:f64)=>void)=scene_fn880;
let scene_lo_903:f64=scene_Fd_852.below((scene_k_850 - ((scene_inPhase_848?33.0:scene_POOL_539))));let scene_hi_905:f64=scene_Fd_852.below(Math.max((scene_k_850 + ((scene_inPhase_848?scene_POOL_539:33.0))),((scene_sk_874 > f64(0.0))?(scene_B_658.lo + scene_SR_872):-(1000000000.0))));
const $bind5217:Array<f64>=(scene_inPhase_848?[0.0,scene_lo_903,scene_lo_903,scene_hi_905]:[scene_hi_905,scene_N_868,scene_lo_903,scene_hi_905]);let scene_c0_908:f64=$bind5217[0];let scene_c1_910:f64=$bind5217[1];let scene_a0_912:f64=$bind5217[2];let scene_a1_914:f64=$bind5217[3];
{let scene_j_916:f64=scene_c0_908;for(;(scene_j_916 < f64(scene_c1_910));scene_j_916++){let scene_i_918:f64=scene_ord_866[i32(scene_j_916)];
if(truth(scene_fleck_664[i32(scene_i_918)]))scene_shadeAt_876(scene_i_918);else (scene_px_864.at(scene_i_918) , scene_px_864.put(scene_ink_642));}}
{let scene_j_920:f64=scene_a0_912;for(;(scene_j_920 < f64(scene_a1_914));scene_j_920++)scene_shadeAt_876(scene_ord_866[i32(scene_j_920)]);}
{const $items5218=scene_line_706;for(let $i5219:i32=0;$i5219<$items5218.length;$i5219++){let scene_i_922:f64=$items5218[$i5219];{let scene_x_924:f64=(scene_i_922 % shared_W_467);let scene_y_926:f64=f64(i32(((scene_i_922 / shared_W_467)))|i32(0.0));let scene_dn_928:f64=(scene_inPhase_848?-(scene_Fd_852.ny[i32(scene_i_922)]):scene_Fd_852.ny[i32(scene_i_922)]);let scene_h0_930:f64=rand(scene_x_924,f64(i32(scene_y_926)>>i32(3.0)),(scene_seed_646 + 51.0));
if((scene_h0_930 > f64((0.12 + (0.6 * Math.max(0.0,scene_dn_928))))))continue;
let scene_n_932:f64=((((scene_x_924 * 7.0) + ((f64(i32(scene_y_926)>>i32(4.0))) * 131.0))) % 977.0);let scene_hv_934:f64=scene_heat_660[i32(scene_i_922)];
let scene_leap_936:f64=(1.0 + (Math.max(0.0,(noise(((scene_t_708 * 2.6) + (scene_n_932 * 3.1)),(scene_n_932 + 70.0)) - 0.5)) * 1.8));
let scene_h_938:f64=(((((((5.0 + (7.0 * rand(scene_x_924,1.0,(scene_seed_646 + 53.0))))) * ((0.6 + (0.4 * noise(((scene_t_708 * 3.3) + (scene_n_932 * 1.7)),scene_n_932))))) * ((0.6 + (0.6 * scene_hv_934)))) * scene_leap_936) * scene_fade_858) * (((scene_dn_928 > f64(0.0))?(0.65 + (0.5 * scene_dn_928)):0.5)));
if((scene_h_938 >= f64(1.5)))scene_tongue_519(scene_p_846,scene_F_640,(scene_x_924 + 0.5),(scene_y_926 + 1.0),scene_h_938,(((1.1 + (0.7 * scene_hv_934))) * ((0.8 + (scene_h_938 / 16.0)))),(noise(((scene_t_708 * 2.2) + scene_n_932),(scene_n_932 + 40.0)) * 1.5),scene_t_708,scene_n_932);}}}}
scene_drawSmoke_770(scene_p_846,scene_p0_844);
scene_ash_702.draw(0);
scene_ps_700.draw(0);
scene_lights_704.draw();}
function scene_fn880(scene_i_881:f64=NaN):void{let scene_e_883:f64=(scene_inPhase_848?(scene_k_850 - scene_f_854[i32(scene_i_881)]):(scene_f_854[i32(scene_i_881)] - scene_k_850));let scene_s_885:f64=(scene_e_883 * scene_g_856[i32(scene_i_881)]);
scene_px_864.at(scene_i_881);
if((scene_e_883 < f64(0.0))){if(($logical5220=scene_inPhase_848,$logical5220?(scene_s_885 > f64(-(2.5))):false))scene_px_864.blend(scene_SCORCH_650,(0.5 * ((1.0 + (scene_s_885 / 2.5)))));
let scene_u_887:f64=Math.max(0.0,(1.0 + (scene_e_883 / scene_HALO_537)));let scene_v_889:f64=(1.0 + (scene_e_883 / scene_POOL_539));
scene_px_864.add(scene_WARM_652,(((((0.3 * scene_u_887) * scene_u_887) + ((0.12 * scene_v_889) * scene_v_889))) * scene_FL_680[i32(scene_ph_662[i32(scene_i_881)])]));
return;}
let scene_hv_891:f64=clamp((scene_heat_660[i32(scene_i_881)] + scene_HV_682[i32(scene_ph_662[i32(scene_i_881)])]));let scene_th_893:f64=(0.6 + (0.6 * scene_hv_891));let scene_u_895:f64=(scene_s_885 / scene_th_893);
if((scene_u_895 < f64(6.4))){if((scene_u_895 < f64(0.9)))scene_line_706.push(scene_i_881);
scene_px_864.put(((scene_u_895 < f64(0.9))?(((scene_hv_891 > f64(0.6))?scene_F_640[i32(8.0)]:scene_F_640[i32(7.0)])):((scene_u_895 < f64(1.7))?scene_F_640[i32(6.0)]:((scene_u_895 < f64(2.4))?scene_F_640[i32(5.0)]:((scene_u_895 < f64(3.1))?scene_F_640[i32(4.0)]:((scene_u_895 < f64(3.8))?scene_F_640[i32(3.0)]:((scene_u_895 < f64(4.6))?scene_F_640[i32(2.0)]:((scene_u_895 < f64(5.5))?scene_F_640[i32(1.0)]:scene_F_640[i32(0.0)]))))))));
if((scene_u_895 < f64(4.6)))scene_px_864.add(scene_WARM_652,((0.45 * ((1.0 - (scene_u_895 / 4.6)))) * ((0.7 + (0.3 * scene_hv_891)))));
return;}
if(($logical5222=(scene_sk_874 > f64(0.0)),$logical5222?(scene_f_854[i32(scene_i_881)] < f64((scene_B_658.lo + scene_SR_872))):false)){let scene_hm_897:f64=((((1.0 - (((scene_f_854[i32(scene_i_881)] - scene_B_658.lo)) / scene_SR_872))) * scene_sk_874) * ((0.7 + (0.6 * scene_hv_891))));
if((scene_vein_668[i32(scene_i_881)] < f64((0.04 + (0.08 * scene_hm_897))))){scene_px_864.put(((scene_hm_897 > f64(0.95))?scene_F_640[i32(6.0)]:((scene_hm_897 > f64(0.75))?scene_F_640[i32(5.0)]:((scene_hm_897 > f64(0.55))?scene_F_640[i32(4.0)]:((scene_hm_897 > f64(0.38))?scene_F_640[i32(3.0)]:((scene_hm_897 > f64(0.22))?scene_F_640[i32(2.0)]:scene_F_640[i32(1.0)]))))));
scene_px_864.add(scene_WARM_652,(0.4 * scene_hm_897));
return;}
scene_px_864.add(scene_WARM_652,((0.2 * scene_hm_897) * scene_hm_897));}
let scene_L_899:f64=(scene_fleck_664[i32(scene_i_881)] * ((0.8 + (0.4 * scene_hv_891))));
if(($logical5223=(scene_L_899 > f64(0.0)),$logical5223?(scene_s_885 < f64(scene_L_899)):false)){let scene_v_901:f64=(((scene_s_885 - (6.4 * scene_th_893))) / Math.max(1.0,(scene_L_899 - (6.4 * scene_th_893))));
if(($logical5226=($logical5224=(scene_v_901 < f64(1.0)),$logical5224?scene_TW_684[i32(f64(i32(((scene_ph_662[i32(scene_i_881)] * 5.0)))&i32(63.0)))]:0.0),truth($logical5226)?!((($logical5225=(scene_fade_858 < f64(1.0)),$logical5225?(scene_fade_858 <= f64(((scene_jit_666[i32(scene_i_881)] / 1.5) + 0.5))):false))):false)){scene_px_864.put(((scene_v_901 < f64(0.3))?scene_F_640[i32(4.0)]:((scene_v_901 < f64(0.55))?scene_F_640[i32(3.0)]:((scene_v_901 < f64(0.8))?scene_F_640[i32(2.0)]:scene_F_640[i32(1.0)]))));
scene_px_864.add(scene_WARM_652,(0.3 * ((1.0 - scene_v_901))));
return;}}
if((scene_e_883 < f64(22.0)))scene_px_864.add(scene_WARM_652,(0.2 * pow(((1.0 - (scene_e_883 / 22.0))),2.0)));
scene_px_864.put((((scene_u_895 - 6.4) < f64(((1.6 * scene_th_893) + scene_jit_666[i32(scene_i_881)])))?scene_CHAR_648:scene_ink_642));}
let support_GRAVITY_308:f64=950.0;
let support_PF_310:Record957=$object5227(1.0,2.0,4.0);
let support_B_312:Record969=$object5228(0.0,1.0,2.0);
let shared_W_467:f64=320.0;let shared_H_469:f64=180.0;
let shared_unrotated_471:((a0:Writer)=>bool)=shared_fn474;
let shared_col0_477:((a0:Writer)=>f64)=shared_fn480;
let scene_D_523:f64=3.0;let scene_CLOSE_525:f64=1.18;let scene_COVER_527:f64=1.35;let scene_SMOULDER_529:f64=1.5;let scene_POP_531:f64=1.8;let scene_OPEN_533:f64=2.62;let scene_SC_535:f64=90.0;let scene_HALO_537:f64=24.0;let scene_POOL_539:f64=48.0;
let scene_ASH_541:Array<f64>=[4289436835.0,4286870651.0,4284765788.0,4283121219.0];
let scene_LAYERS_543:Array<Array<f64>>=[[1.0,1.0,2.0],[0.76,0.86,4.0],[0.54,0.68,6.0],[0.3,0.42,8.0]];
function $array5184(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5186(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5188(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record2105)):Array<Record2105>{const out=new Array<Record2105>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5189(a0:f64,a1:f64,a2:f64):Record2105{const r=new Record2105();r.v_x=a0;r.v_y=a1;r.v_d=a2;return r;}
function $object5195(a0:Rng,a1:Array<f64>):Record2769{const r=new Record2769();r.v_rng=a0;r.v_sparks=a1;return r;}
function $object5196(a0:Rng,a1:Array<f64>):Record2769{const r=new Record2769();r.v_rng=a0;r.v_sparks=a1;return r;}
function $object5197(a0:Array<f64>,a1:Array<f64>):Record2802{const r=new Record2802();r.v_in=a0;r.v_out=a1;return r;}
function $object5198(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3506{const r=new Record3506();r.v_update=a0;r.v_draw=a1;return r;}
function $object5227(a0:f64,a1:f64,a2:f64):Record957{const r=new Record957();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5228(a0:f64,a1:f64,a2:f64):Record969{const r=new Record969();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5230(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1014,a12:f64,a13:f64):Record1014{const r=new Record1014();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;if(!isNaN(a11.v_kind))r.v_kind=a11.v_kind;if(!isNaN(a11.v_vx))r.v_vx=a11.v_vx;if(!isNaN(a11.v_vy))r.v_vy=a11.v_vy;if(!isNaN(a11.v_a))r.v_a=a11.v_a;if(!isNaN(a11.v_va))r.v_va=a11.v_va;if(!isNaN(a11.v_s))r.v_s=a11.v_s;if(!isNaN(a11.v_c))r.v_c=a11.v_c;if(!isNaN(a11.v_g))r.v_g=a11.v_g;if(!isNaN(a11.v_drag))r.v_drag=a11.v_drag;if(!isNaN(a11.v_bounce))r.v_bounce=a11.v_bounce;if(true)r.v_rest=a11.v_rest;if(!isNaN(a11.v_life))r.v_life=a11.v_life;if(!isNaN(a11.v_max))r.v_max=a11.v_max;if(!isNaN(a11.v_x))r.v_x=a11.v_x;if(!isNaN(a11.v_y))r.v_y=a11.v_y;if(a11.v_ramp!=null)r.v_ramp=a11.v_ramp;r.v_life=a12;r.v_max=a13;return r;}
function $array5238(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5240():Record979{const r=new Record979();return r;}
let savedFx:Record3506=changetype<Record3506>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record939();o.v_color=PARAM[16];o.v_seed=PARAM[1];o.v_palette=[PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23],PARAM[24],PARAM[25]];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_521(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
