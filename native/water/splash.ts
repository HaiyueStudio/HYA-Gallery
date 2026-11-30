// Native port of water/splash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record410{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record1038{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:bool=false;v_seed:f64=NaN;}
class Record2806{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2819{v_sy:f64=NaN;}
class Record2836{v_length:f64=NaN;}
class Record2842{v_a:f64=NaN;v_L:f64=NaN;}
class Record2964{v_x:f64=NaN;v_z:f64=NaN;v_h:f64=NaN;v_vx:f64=NaN;v_vz:f64=NaN;v_vh:f64=NaN;v_s:f64=NaN;v_small:bool=false;v_life:f64=NaN;v_delay:f64=NaN;v_max:f64=NaN;}
class Record2868{v_sy:f64=NaN;v_g:f64=NaN;v_onLand:((a0:Record2964)=>void)|null=null;v_drag:f64=NaN;}
class Record3829{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1905{v_delay:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;v_gap:f64=NaN;v_hot:f64=NaN;v_glint:f64=NaN;}
class Record2911{v_x:f64=NaN;v_y:f64=NaN;v_s:f64=NaN;v_age:f64=NaN;}
class Record3122{v_r:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_c:f64=NaN;v_a:f64=NaN;}
class Record4673{v_x:f64=NaN;v_z:f64=NaN;v_t0:f64=NaN;v_r:f64=NaN;v_popped:bool=false;}
class Record753{v_sy:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_onLand:((a0:Record2964)=>void)|null=null;v_list:Array<Record2964>=changetype<Array<Record2964>>(0);constructor($arg0:Record2868=$object5528()){const $bind5529:Record2868=$arg0;let shared_sy_356:f64=(isNaN($bind5529.v_sy)?0.22:$bind5529.v_sy);let shared_g_358:f64=(isNaN($bind5529.v_g)?820.0:$bind5529.v_g);let shared_drag_360:f64=(isNaN($bind5529.v_drag)?0.35:$bind5529.v_drag);let shared_onLand_362:((a0:Record2964)=>void)|null=($bind5529.v_onLand==null?null:$bind5529.v_onLand);(this.v_sy = shared_sy_356);
(this.v_g = shared_g_358);
(this.v_drag = shared_drag_360);
(this.v_onLand = shared_onLand_362);
(this.v_list = []);}
add(shared_d_369:Record2964=changetype<Record2964>(0)):void{let shared_life_371:f64=($nullish5518=shared_d_369.v_life,(isNaN($nullish5518)?4.0:$nullish5518));
this.v_list.push($object5519(0.0,0.0,0.0,0.0,0.0,0.0,1.0,0.0,shared_d_369,shared_life_371,shared_life_371));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_381:f64=NaN):void{let shared_k_383:f64=(this.v_drag * shared_dt_381);
{let shared_i_385:f64=(this.v_list.length - 1.0);for(;(shared_i_385 >= f64(0.0));shared_i_385--){let shared_d_387:Record2964=this.v_list[i32(shared_i_385)];
if((shared_d_387.v_delay > f64(0.0))){(shared_d_387.v_delay -= shared_dt_381);
continue;}
if((((shared_d_387.v_life -= shared_dt_381)) <= f64(0.0))){this.v_list.splice(i32(shared_i_385),i32(1.0));
continue;}
(shared_d_387.v_vh -= (this.v_g * shared_dt_381));
(shared_d_387.v_vx -= (shared_d_387.v_vx * shared_k_383));
(shared_d_387.v_vz -= (shared_d_387.v_vz * shared_k_383));
(shared_d_387.v_vh -= ((shared_d_387.v_vh * shared_k_383) * 0.5));
(shared_d_387.v_x += (shared_d_387.v_vx * shared_dt_381));
(shared_d_387.v_z += (shared_d_387.v_vz * shared_dt_381));
(shared_d_387.v_h += (shared_d_387.v_vh * shared_dt_381));
if(($logical5521=(shared_d_387.v_h <= f64(0.0)),$logical5521?(shared_d_387.v_vh < f64(0.0)):false)){(shared_d_387.v_h = 0.0);
this.v_list.splice(i32(shared_i_385),i32(1.0));
(this.v_onLand!=null?this.v_onLand!(shared_d_387):noop());}}}}
draw(shared_p_395:Writer=changetype<Writer>(0),shared_C_396:Array<f64>=changetype<Array<f64>>(0),shared_layer_397:string=""):void{{const $items5522=this.v_list;for(let $i5523:i32=0;$i5523<$items5522.length;$i5523++){let shared_d_399:Record2964=$items5522[$i5523];{if(($logical5527=($logical5525=(shared_d_399.v_delay > f64(0.0)),$logical5525?true:(($logical5524=(shared_layer_397 == "back"),$logical5524?(shared_d_399.v_z >= f64(0.0)):false))),$logical5527?true:(($logical5526=(shared_layer_397 == "front"),$logical5526?(shared_d_399.v_z < f64(0.0)):false))))continue;
let shared_x_401:f64=shared_d_399.v_x;let shared_y_403:f64=((shared_d_399.v_z * this.v_sy) - shared_d_399.v_h);
shared_bead_304(shared_p_395,shared_x_401,shared_y_403,shared_d_399.v_vx,((shared_d_399.v_vz * this.v_sy) - shared_d_399.v_vh),shared_d_399.v_s,shared_C_396,Math.min(1.0,(shared_d_399.v_life / 0.2)));
shared_p_395.glow(shared_x_401,shared_y_403,(2.5 + shared_d_399.v_s),shared_C_396[i32(5.0)],(0.1 + (0.05 * shared_d_399.v_s)));}}}}}
class shared_Class468{v_sy:f64=NaN;v_list:Array<Record1910>=changetype<Array<Record1910>>(0);v_seq:f64=NaN;constructor($arg0:Record2819=$object5543()){const $bind5544:Record2819=$arg0;let shared_sy_475:f64=(isNaN($bind5544.v_sy)?0.22:$bind5544.v_sy);(this.v_sy = shared_sy_475);
(this.v_list = []);}
add(shared_x_487:f64=NaN,shared_z_488:f64=NaN,shared_r0_489:f64=NaN,shared_r1_490:f64=NaN,shared_life_491:f64=NaN,shared_o_492:Record1905=$object5530()):void{this.v_list.push($object5531(shared_x_487,shared_z_488,shared_r0_489,shared_r1_490,shared_life_491,-((($nullish5532=shared_o_492.v_delay,(isNaN($nullish5532)?0.0:$nullish5532)))),($nullish5533=shared_o_492.v_k,(isNaN($nullish5533)?1.0:$nullish5533)),($nullish5534=shared_o_492.v_n,(isNaN($nullish5534)?2.0:$nullish5534)),($nullish5535=shared_o_492.v_gap,(isNaN($nullish5535)?3.0:$nullish5535)),($nullish5536=shared_o_492.v_hot,(isNaN($nullish5536)?0.1:$nullish5536)),($nullish5537=shared_o_492.v_glint,(isNaN($nullish5537)?0.0:$nullish5537)),((this.v_seq = ((($nullish5538=this.v_seq,(isNaN($nullish5538)?0.0:$nullish5538))) + 1.0)))));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_502:f64=NaN):void{{let shared_i_504:f64=(this.v_list.length - 1.0);for(;(shared_i_504 >= f64(0.0));shared_i_504--)if((((this.v_list[i32(shared_i_504)].v_age += shared_dt_502)) >= f64(this.v_list[i32(shared_i_504)].v_life)))this.v_list.splice(i32(shared_i_504),i32(1.0));}}
draw(shared_p_512:Writer=changetype<Writer>(0),shared_C_513:Array<f64>=changetype<Array<f64>>(0),shared_half_514:f64=0.0):void{{const $items5540=this.v_list;for(let $i5541:i32=0;$i5541<$items5540.length;$i5541++){let shared_q_516:Record1910=$items5540[$i5541];{if((shared_q_516.v_age < f64(0.0)))continue;
let shared_u_518:f64=(shared_q_516.v_age / shared_q_516.v_life);let shared_r_520:f64=(shared_q_516.v_r0 + (((shared_q_516.v_r1 - shared_q_516.v_r0)) * ((1.0 - pow((1.0 - shared_u_518),2.6)))));let shared_k_522:f64=(shared_q_516.v_k * pow((1.0 - shared_u_518),1.7));
shared_ring_306(shared_p_512,shared_q_516.v_x,(shared_q_516.v_z * this.v_sy),shared_r_520,this.v_sy,shared_k_522,shared_C_513,$object5542(shared_q_516.v_n,(shared_q_516.v_gap * ((0.55 + (0.6 * shared_u_518)))),shared_half_514,(shared_q_516.v_age < f64(shared_q_516.v_hot)),(shared_q_516.v_glint * shared_k_522),shared_q_516.v_seed));}}}}}
class shared_Class573{v_list:Array<Record2295>=changetype<Array<Record2295>>(0);constructor(){(this.v_list = []);}
add(shared_x_593:f64=NaN,shared_y_594:f64=NaN,shared_vx_595:f64=NaN,shared_vy_596:f64=NaN,shared_r0_597:f64=NaN,shared_r1_598:f64=NaN,shared_life_599:f64=NaN,shared_c_600:f64=NaN,shared_a_601:f64=0.25,shared_delay_602:f64=0.0):void{this.v_list.push($object5545(shared_x_593,shared_y_594,shared_vx_595,shared_vy_596,shared_r0_597,shared_r1_598,shared_life_599,shared_life_599,hex(shared_c_600),shared_a_601,shared_delay_602));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_612:f64=NaN):void{{let shared_i_614:f64=(this.v_list.length - 1.0);for(;(shared_i_614 >= f64(0.0));shared_i_614--){let shared_m_616:Record2295=this.v_list[i32(shared_i_614)];
if((shared_m_616.v_delay > f64(0.0))){(shared_m_616.v_delay -= shared_dt_612);
continue;}
if((((shared_m_616.v_life -= shared_dt_612)) <= f64(0.0))){this.v_list.splice(i32(shared_i_614),i32(1.0));
continue;}
(shared_m_616.v_vx -= ((shared_m_616.v_vx * 2.4) * shared_dt_612));
(shared_m_616.v_vy -= (((shared_m_616.v_vy * 2.4) * shared_dt_612) + (7.0 * shared_dt_612)));
(shared_m_616.v_x += (shared_m_616.v_vx * shared_dt_612));
(shared_m_616.v_y += (shared_m_616.v_vy * shared_dt_612));}}}
draw(shared_p_623:Writer=changetype<Writer>(0),shared_haze_624:f64=NaN):void{{const $items5547=this.v_list;for(let $i5548:i32=0;$i5548<$items5547.length;$i5548++){let shared_m_626:Record2295=$items5547[$i5548];{if((shared_m_626.v_delay > f64(0.0)))continue;
let shared_age_628:f64=(1.0 - (shared_m_626.v_life / shared_m_626.v_max));let shared_r_630:f64=(shared_m_626.v_r0 + (((shared_m_626.v_r1 - shared_m_626.v_r0)) * ((1.0 - pow((1.0 - shared_age_628),2.2)))));
shared_a_632=((shared_m_626.v_a * Math.min(1.0,(shared_age_628 / 0.12))) * pow((1.0 - shared_age_628),1.4));
if((shared_a_632 < f64(0.01)))continue;
shared_p_623.discAlpha(shared_m_626.v_x,shared_m_626.v_y,shared_r_630,shared_m_626.v_c,shared_fn636);
shared_p_623.discAlpha((shared_m_626.v_x - (shared_r_630 * 0.2)),(shared_m_626.v_y - (shared_r_630 * 0.32)),(shared_r_630 * 0.55),WHITE,shared_fn641);
if(truth(shared_haze_624))shared_p_623.glow(shared_m_626.v_x,shared_m_626.v_y,(shared_r_630 * 1.5),shared_haze_624,((((0.16 * shared_a_632)) / shared_m_626.v_a) * Math.min(1.0,(shared_m_626.v_a * 3.0))));}}}}}
class Record1910{v_x:f64=NaN;v_z:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;v_gap:f64=NaN;v_hot:f64=NaN;v_glint:f64=NaN;v_seed:f64=NaN;}
class Record2295{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_c:f64=NaN;v_a:f64=NaN;v_delay:f64=NaN;}
let $logical5443:f64=NaN;
let $logical5446:bool=false;
let $logical5447:bool=false;
let $logical5448:bool=false;
let $logical5449:bool=false;
let $logical5450:bool=false;
let $logical5451:bool=false;
let $logical5452:bool=false;
let $logical5453:bool=false;
let $logical5466:bool=false;
let $logical5469:bool=false;
let $logical5471:bool=false;
let $logical5472:bool=false;
let $logical5473:bool=false;
let $logical5474:bool=false;
let $logical5480:bool=false;
let $logical5481:bool=false;
let $logical5482:bool=false;
let $logical5483:bool=false;
let $logical5486:bool=false;
let $logical5493:bool=false;
let $logical5494:bool=false;
let $logical5506:bool=false;
let $logical5511:bool=false;
let $logical5516:bool=false;
let $logical5517:bool=false;
let $nullish5518:f64=NaN;
let $logical5521:bool=false;
let $logical5524:bool=false;
let $logical5525:bool=false;
let $logical5526:bool=false;
let $logical5527:bool=false;
let $nullish5532:f64=NaN;
let $nullish5533:f64=NaN;
let $nullish5534:f64=NaN;
let $nullish5535:f64=NaN;
let $nullish5536:f64=NaN;
let $nullish5537:f64=NaN;
let $nullish5538:f64=NaN;
let scene_top_894:f64=NaN;
let scene_h_892:f64=NaN;
let scene_cells_807:Map<f64,Record3122|null>=changetype<Map<f64,Record3122|null>>(0);
let scene_scallop_780:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_once_771:((a0:string,a1:f64)=>Set<string>)=changetype<((a0:string,a1:f64)=>Set<string>)>(0);
let scene_done_769:Set<string>=changetype<Set<string>>(0);
let scene_t_767:f64=NaN;
let scene_drops_754:Record753=changetype<Record753>(0);
let scene_spikes_745:Array<Record2842>=changetype<Array<Record2842>>(0);
let scene_bubbles_743:Array<Record4673>=changetype<Array<Record4673>>(0);
let scene_plinks_741:Array<Record2911>=changetype<Array<Record2911>>(0);
let scene_rings_739:shared_Class468=changetype<shared_Class468>(0);
let scene_lights_737:Lights=changetype<Lights>(0);
let scene_mist_735:shared_Class573=changetype<shared_Class573>(0);
let scene_ps_733:Particles=changetype<Particles>(0);
let scene_phi_731:f64=NaN;
let scene_ST_729:Array<f64>=changetype<Array<f64>>(0);
let scene_R_727:Rng=changetype<Rng>(0);
let scene_C_725:Array<f64>=changetype<Array<f64>>(0);
let scene_o_723:Record1038=changetype<Record1038>(0);
let shared_ST_654:Array<f64>=changetype<Array<f64>>(0);
let shared_r_653:f64=NaN;
let shared_y_652:f64=NaN;
let shared_x_651:f64=NaN;
let shared_a_632:f64=NaN;
let shared_sy_544:f64=NaN;
let shared_seed_542:f64=NaN;
let shared_t_541:f64=NaN;
let shared_C_540:Array<f64>=changetype<Array<f64>>(0);
let shared_k_539:f64=NaN;
let shared_ry_538:f64=NaN;
let shared_rx_537:f64=NaN;
let shared_cy_536:f64=NaN;
let shared_cx_535:f64=NaN;
let shared_C_329:Array<f64>=changetype<Array<f64>>(0);
let shared_s_328:f64=NaN;
function shared_bead_304(shared_p_323:Writer=changetype<Writer>(0),shared_x_324:f64=NaN,shared_y_325:f64=NaN,shared_vx_326:f64=NaN,shared_vy_327:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_330:f64=1.0):void{shared_s_328=$arg5;shared_C_329=$arg6;let shared_sp_332:f64=($logical5443=hypot(shared_vx_326,shared_vy_327),truth($logical5443)?$logical5443:1.0);let shared_ux_334:f64=(shared_vx_326 / shared_sp_332);let shared_uy_336:f64=(shared_vy_327 / shared_sp_332);let shared_tail_338:f64=Math.min(5.0,(shared_sp_332 * 0.011));
if((shared_tail_338 >= f64(1.0)))shared_p_323.lineFn((shared_x_324 - (shared_ux_334 * ((shared_tail_338 + 1.0)))),(shared_y_325 - (shared_uy_336 * ((shared_tail_338 + 1.0)))),(shared_x_324 - (shared_ux_334 * 1.2)),(shared_y_325 - (shared_uy_336 * 1.2)),shared_fn342,shared_a_330);
if((shared_s_328 >= f64(3.0))){shared_p_323.circle(shared_x_324,shared_y_325,1.75,shared_C_329[i32(4.0)],shared_a_330);
shared_p_323.circle((shared_x_324 - 0.25),(shared_y_325 - 0.25),1.15,shared_C_329[i32(6.0)],shared_a_330);
shared_p_323.dot((shared_x_324 - 0.7),(shared_y_325 - 0.7),WHITE,shared_a_330);}else if((shared_s_328 >= f64(2.0))){let shared_X_345:f64=Math.floor(shared_x_324);let shared_Y_347:f64=Math.floor(shared_y_325);
shared_p_323.dot(shared_X_345,shared_Y_347,WHITE,shared_a_330);
shared_p_323.dot((shared_X_345 + 1.0),shared_Y_347,shared_C_329[i32(6.0)],shared_a_330);
shared_p_323.dot(shared_X_345,(shared_Y_347 + 1.0),shared_C_329[i32(5.0)],shared_a_330);
shared_p_323.dot((shared_X_345 + 1.0),(shared_Y_347 + 1.0),shared_C_329[i32(4.0)],shared_a_330);}else shared_p_323.dot(shared_x_324,shared_y_325,((shared_sp_332 > f64(160.0))?shared_C_329[i32(6.0)]:shared_C_329[i32(5.0)]),shared_a_330);}
function shared_fn342(shared_u_343:f64=NaN):f64{return (((shared_u_343 < f64(0.45))?shared_C_329[i32(3.0)]:((shared_s_328 > f64(1.0))?shared_C_329[i32(5.0)]:shared_C_329[i32(4.0)])));
return NaN;}
function shared_ring_306(shared_p_414:Writer=changetype<Writer>(0),shared_cx_415:f64=NaN,shared_cy_416:f64=NaN,shared_r_417:f64=NaN,shared_sy_418:f64=NaN,shared_k_419:f64=NaN,shared_C_420:Array<f64>=changetype<Array<f64>>(0),$arg7:Record410=$object5444()):void{const $bind5445:Record410=$arg7;let shared_n_422:f64=(isNaN($bind5445.v_n)?2.0:$bind5445.v_n);let shared_gap_424:f64=(isNaN($bind5445.v_gap)?3.0:$bind5445.v_gap);let shared_half_426:f64=(isNaN($bind5445.v_half)?0.0:$bind5445.v_half);let shared_hot_428:bool=$bind5445.v_hot;let shared_glint_430:f64=(isNaN($bind5445.v_glint)?0.0:$bind5445.v_glint);let shared_seed_432:f64=(isNaN($bind5445.v_seed)?0.0:$bind5445.v_seed);let shared_wob_434:f64=(isNaN($bind5445.v_wob)?0.0:$bind5445.v_wob);if(($logical5446=(shared_k_419 <= f64(0.02)),$logical5446?true:(shared_r_417 < f64(0.5))))return;
{let shared_j_436:f64=0.0;for(;(shared_j_436 < f64(shared_n_422));shared_j_436++){let shared_rr_438:f64=(shared_r_417 - (shared_j_436 * shared_gap_424));
if((shared_rr_438 < f64(0.6)))break;
let shared_kj_440:f64=(shared_k_419 * ((1.0 - (shared_j_436 * 0.42))));let shared_m_442:f64=Math.max(6.0,Math.ceil(((shared_rr_438 * TAU) * 1.3)));let shared_need_444:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_440 * 1.25))));
{let shared_i_446:f64=0.0;for(;(shared_i_446 < f64(shared_m_442));shared_i_446++){let shared_a_448:f64=(((shared_i_446 / shared_m_442)) * TAU);let shared_s_450:f64=sin(shared_a_448);let shared_near_452:bool=(shared_s_450 > f64(0.0));
if(($logical5449=(($logical5447=(shared_half_426 > f64(0.0)),$logical5447?!(shared_near_452):false)),$logical5449?true:(($logical5448=(shared_half_426 < f64(0.0)),$logical5448?shared_near_452:false))))continue;
if((((noise((((shared_a_448 * 4.7) + (shared_seed_432 * 13.1)) + (shared_j_436 * 5.3)),shared_seed_432) * 0.65) + (noise(((shared_a_448 * 11.3) + (shared_seed_432 * 7.7)),(shared_seed_432 + 3.0)) * 0.35)) < f64(shared_need_444)))continue;
let shared_lit_454:f64=((shared_kj_440 * ((shared_near_452?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_448)))));
let shared_c_456:f64=(($logical5451=($logical5450=shared_hot_428,$logical5450?shared_near_452:false),$logical5451?(shared_j_436 == 0.0):false)?WHITE:shared_C_420[i32(((shared_lit_454 > f64(0.7))?6.0:((shared_lit_454 > f64(0.38))?5.0:4.0)))]);let shared_ra_458:f64=(truth(shared_wob_434)?(shared_rr_438 + (shared_wob_434 * noise((((shared_a_448 * 2.6) + (shared_seed_432 * 1.9)) + shared_j_436),(shared_seed_432 + 11.0)))):shared_rr_438);
let shared_x_460:f64=(shared_cx_415 + (cos(shared_a_448) * shared_ra_458));let shared_y_462:f64=(shared_cy_416 + ((shared_s_450 * shared_ra_458) * shared_sy_418));
shared_p_414.dot(shared_x_460,shared_y_462,shared_c_456);
if((shared_j_436 == 0.0))shared_p_414.light(shared_x_460,shared_y_462,shared_C_420[i32(4.0)],(0.3 * shared_lit_454));}}}}
if(($logical5452=(shared_glint_430 > f64(0.0)),$logical5452?(shared_half_426 >= f64(0.0)):false)){let shared_x_464:f64=(shared_cx_415 + (cos(2.05) * shared_r_417));let shared_y_466:f64=(shared_cy_416 + ((sin(2.05) * shared_r_417) * shared_sy_418));
shared_p_414.px(shared_x_464,shared_y_466,WHITE);
shared_p_414.glow(shared_x_464,shared_y_466,(3.0 + (shared_glint_430 * 2.0)),shared_C_420[i32(5.0)],(0.35 * shared_glint_430));}}
function shared_lace_308(shared_p_534:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),$arg7:f64=NaN,$arg8:f64=0.0):void{shared_cx_535=$arg1;shared_cy_536=$arg2;shared_rx_537=$arg3;shared_ry_538=$arg4;shared_k_539=$arg5;shared_C_540=$arg6;shared_t_541=$arg7;shared_seed_542=$arg8;if(($logical5453=(shared_k_539 <= f64(0.01)),$logical5453?true:(shared_rx_537 < f64(1.0))))return;
shared_sy_544=(shared_ry_538 / shared_rx_537);
shared_p_534.shade((shared_cx_535 - shared_rx_537),(shared_cy_536 - shared_ry_538),(shared_cx_535 + shared_rx_537),(shared_cy_536 + shared_ry_538),shared_fn550);}
function shared_fn550(shared_x_551:f64=NaN,shared_y_552:f64=NaN,shared_o_553:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_555:f64=(((shared_x_551 - shared_cx_535)) / shared_rx_537);let shared_dy_557:f64=(((shared_y_552 - shared_cy_536)) / shared_ry_538);let shared_d_559:f64=((shared_dx_555 * shared_dx_555) + (shared_dy_557 * shared_dy_557));
if((shared_d_559 > f64(1.0)))return NaN;
let shared_u_561:f64=(((shared_x_551 - shared_cx_535)) * 0.36);let shared_v_563:f64=(((((shared_y_552 - shared_cy_536)) / shared_sy_544)) * 0.36);
let shared_n_565:f64=noise2((shared_u_561 + (shared_seed_542 * 7.13)),(shared_v_563 - (shared_t_541 * 0.35)),shared_seed_542);let shared_m_567:f64=noise2(((shared_u_561 * 2.2) - (shared_t_541 * 0.3)),((shared_v_563 * 2.2) + (shared_seed_542 * 3.1)),(shared_seed_542 + 9.0));
let shared_net_569:f64=((1.0 - (Math.abs(shared_n_565) * 4.6)) + (shared_m_567 * 0.3));let shared_need_571:f64=(1.02 - (shared_k_539 * ((1.15 - (shared_d_559 * 0.9)))));
if((shared_net_569 < f64(shared_need_571)))return NaN;
(shared_o_553.c = ((shared_net_569 > f64((shared_need_571 + 0.4)))?WHITE:shared_C_540[i32(6.0)]));
return NaN;}
function shared_fn636(shared_d_637:f64=NaN,$arg1:f64=NaN):f64{return ((shared_a_632 * ((1.0 - (shared_d_637 * shared_d_637)))) * ((1.0 - (shared_d_637 * 0.5))));
return NaN;}
function shared_fn641(shared_d_642:f64=NaN,$arg1:f64=NaN):f64{return (((shared_a_632 * 0.25) * ((1.0 - shared_d_642))) * ((1.0 - shared_d_642)));
return NaN;}
function shared_pebble_310(shared_p_650:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Array<f64>=changetype<Array<f64>>(0)):void{shared_x_651=$arg1;shared_y_652=$arg2;shared_r_653=$arg3;shared_ST_654=$arg4;shared_p_650.shade(((shared_x_651 - shared_r_653) - 1.0),((shared_y_652 - shared_r_653) - 1.0),((shared_x_651 + shared_r_653) + 1.0),((shared_y_652 + shared_r_653) + 1.0),shared_fn660);}
function shared_fn660(shared_px_661:f64=NaN,shared_py_662:f64=NaN,shared_o_663:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_665:f64=(shared_px_661 - shared_x_651);let shared_dy_667:f64=(shared_py_662 - shared_y_652);let shared_d_669:f64=hypot((shared_dx_665 * 1.1),shared_dy_667);
if((shared_d_669 > f64((shared_r_653 + 0.8))))return NaN;
let shared_lit_671:f64=(((shared_dx_665 + shared_dy_667)) / Math.max(0.5,shared_r_653));
(shared_o_663.c = ((shared_d_669 > f64(shared_r_653))?shared_ST_654[i32(0.0)]:((shared_lit_671 < f64(-(0.7)))?shared_ST_654[i32(5.0)]:((shared_lit_671 < f64(0.2))?shared_ST_654[i32(4.0)]:((shared_lit_671 < f64(0.8))?shared_ST_654[i32(3.0)]:shared_ST_654[i32(2.0)])))));
return NaN;}
function shared_fn676():Array<f64>{return $array5454(shared_ROCK_312,hex);
return changetype<Array<f64>>(0);}
function scene_fn696(scene_u_697:f64=NaN):f64{return ((19.0 * ease_outCubic(clamp((scene_u_697 / 0.09)))) * ((1.0 - ease_inQuad(clamp((((scene_u_697 - 0.12)) / 0.3))))));
return NaN;}
function scene_fn703(scene_u_704:f64=NaN):f64{return (3.0 + (7.5 * ease_outCubic(clamp((scene_u_704 / 0.45)))));
return NaN;}
function scene_fn710(scene_u_711:f64=NaN):f64{return ((scene_foot_699(scene_u_711) + (scene_height_692(scene_u_711) * 0.42)) + (3.0 * ease_outCubic(clamp((scene_u_711 / 0.25)))));
return NaN;}
function scene_fn717(scene_u_718:f64=NaN):f64{return (26.0 * ((ease_outCubic(clamp((scene_u_718 / 0.12))) - ease_inQuad(clamp((((scene_u_718 - 0.15)) / 0.28))))));
return NaN;}
function scene_create_678($arg0:Record1038=changetype<Record1038>(0)):Record3829{scene_o_723=$arg0;scene_C_725=fit(scene_o_723.v_palette,8.0);scene_R_727=new Rng(scene_o_723.v_seed);scene_ST_729=shared_rock_673();scene_phi_731=scene_R_727.range(0.0,TAU);
scene_ps_733=new Particles(scene_R_727,null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0);scene_mist_735=new shared_Class573();scene_lights_737=new Lights();scene_rings_739=new shared_Class468($object5456(scene_SY_680));
scene_plinks_741=[];scene_bubbles_743=[];scene_spikes_745=$from5459(scene_FINGERS_686,scene_fn750);
scene_drops_754=new Record753($object5460(scene_SY_680,scene_G_684,scene_fn758));
scene_t_767=0.0;
scene_done_769=new Set<string>();scene_once_771=scene_fn776;
scene_scallop_780=scene_fn785;
scene_crown_789
scene_jet_884
return $object5461(scene_fn920,scene_fn985,scene_fn1000);
return changetype<Record3829>(0);}
function scene_fn750(scene___751:f64=NaN,scene_k_752:f64=NaN):Record2842{return ($object5462(((((((scene_k_752 * TAU)) / scene_FINGERS_686) + scene_phi_731)) % TAU),scene_R_727.range(0.2,0.36)));
return changetype<Record2842>(0);}
function scene_fn758(scene_d_759:Record2964=changetype<Record2964>(0)):void{scene_rings_739.add(scene_d_759.v_x,scene_d_759.v_z,0.6,(2.0 + (scene_d_759.v_s * 1.8)),(0.34 + (scene_d_759.v_s * 0.1)),$object5463(1.0,0.95,0.06));
scene_plinks_741.push($object5464(scene_d_759.v_x,(scene_d_759.v_z * scene_SY_680),scene_d_759.v_s,0.0));
if(($logical5466=(scene_d_759.v_s > f64(1.0)),$logical5466?!(scene_d_759.v_small):false)){let scene_i_761:f64=0.0;for(;(scene_i_761 < f64(scene_d_759.v_s));scene_i_761++){let scene_a_763:f64=scene_R_727.range(0.0,TAU);let scene_v_765:f64=scene_R_727.range(10.0,34.0);
scene_drops_754.add($object5467(scene_d_759.v_x,scene_d_759.v_z,0.5,(cos(scene_a_763) * scene_v_765),(sin(scene_a_763) * scene_v_765),scene_R_727.range(55.0,110.0),1.0,true,1.0));}}}
function scene_fn776(scene_key_777:string="",scene_at_778:f64=NaN):Set<string>{return ($logical5471=($logical5469=!(scene_done_769.has(scene_key_777)),$logical5469?(scene_t_767 >= f64(scene_at_778)):false),$logical5471?scene_done_769.add(scene_key_777):changetype<Set<string>>(0));
return changetype<Set<string>>(0);}
function scene_fn785(scene_a_786:f64=NaN,scene_h_787:f64=NaN):f64{return (scene_h_787 * ((0.86 + (0.14 * noise((((cos(scene_a_786) * 2.2) + (sin(scene_a_786) * 1.3)) + (scene_phi_731 * 3.0)),scene_o_723.v_seed)))));
return NaN;}
function scene_crown_789(scene_p_794:Writer=changetype<Writer>(0),scene_back_795:bool=false):void{let scene_u_797:f64=(scene_t_767 - scene_HIT_682);let scene_h_799:f64=scene_height_692(scene_u_797);
if(($logical5472=(scene_u_797 < f64(0.0)),$logical5472?true:(scene_h_799 < f64(0.7))))return;
let scene_r0_801:f64=scene_foot_699(scene_u_797);let scene_rt_803:f64=scene_lip_706(scene_u_797);let scene_white_805:bool=(scene_u_797 < f64(0.045));
scene_cells_807=new Map<f64,Record3122|null>();
let scene_put_809:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)=scene_fn817;
let scene_n_832:f64=Math.ceil(((scene_rt_803 * TAU) * 1.6));
{let scene_i_834:f64=0.0;for(;(scene_i_834 < f64(scene_n_832));scene_i_834++){let scene_a_836:f64=(((scene_i_834 / scene_n_832)) * TAU);let scene_s_838:f64=sin(scene_a_836);let scene_c_840:f64=cos(scene_a_836);
if(((scene_s_838 < f64(0.0)) != scene_back_795))continue;
let scene_lane_842:f64=Math.floor((((((scene_a_836 + scene_phi_731)) * scene_rt_803)) / 2.2));let scene_streak_844:bool=(rand(scene_lane_842,31.0) < f64(0.3));let scene_H_846:f64=scene_scallop_780(scene_a_836,scene_h_799);
let scene_keep_848:f64=(1.0 - clamp(((((scene_u_797 - 0.13) - (0.14 * rand(scene_lane_842,7.0)))) / 0.1)));let scene_steps_850:f64=(Math.ceil((scene_H_846 * 1.4)) + 2.0);
{let scene_k_852:f64=0.0;for(;(scene_k_852 <= f64((scene_steps_850 * scene_keep_848)));scene_k_852++){let scene_v_854:f64=(scene_k_852 / scene_steps_850);let scene_r_856:f64=(scene_r0_801 + (((scene_rt_803 - scene_r0_801)) * pow(scene_v_854,2.2)));let scene_x_858:f64=(scene_c_840 * scene_r_856);let scene_y_860:f64=(((scene_s_838 * scene_r_856) * scene_SY_680) - (scene_H_846 * scene_v_854));
if(scene_white_805)scene_put_809(scene_x_858,scene_y_860,WHITE,1.0,3.0);else if(scene_back_795)scene_put_809(scene_x_858,scene_y_860,((scene_v_854 > f64(0.72))?((scene_streak_844?scene_C_725[i32(5.0)]:scene_C_725[i32(4.0)])):(scene_streak_844?scene_C_725[i32(3.0)]:scene_C_725[i32(2.0)])),1.0,1.0);else if((Math.abs(scene_c_840) > f64(0.9)))scene_put_809(scene_x_858,scene_y_860,((scene_c_840 < f64(0.0))?(((Math.abs(scene_c_840) > f64(0.97))?WHITE:scene_C_725[i32(6.0)])):scene_C_725[i32(4.0)]),1.0,2.0);else if((scene_v_854 < f64(0.1)))scene_put_809(scene_x_858,scene_y_860,((scene_v_854 < f64(0.05))?WHITE:scene_C_725[i32(6.0)]),1.0,2.0);else if(scene_streak_844)scene_put_809(scene_x_858,scene_y_860,((scene_c_840 < f64(-(0.2)))?scene_C_725[i32(6.0)]:scene_C_725[i32(5.0)]),1.0,1.0);else scene_put_809(scene_x_858,scene_y_860,((scene_c_840 < f64(0.0))?scene_C_725[i32(5.0)]:scene_C_725[i32(4.0)]),0.22,0.0);}}
if(($logical5473=!(scene_white_805),$logical5473?(scene_keep_848 >= f64(1.0)):false)){let scene_x_862:f64=(scene_c_840 * scene_rt_803);let scene_y_864:f64=(((scene_s_838 * scene_rt_803) * scene_SY_680) - scene_H_846);
scene_put_809(scene_x_862,scene_y_864,(scene_back_795?scene_C_725[i32(5.0)]:((scene_c_840 < f64(0.45))?WHITE:scene_C_725[i32(6.0)])),1.0,3.0);
if(($logical5474=!(scene_back_795),$logical5474?(scene_c_840 < f64(0.2)):false))scene_put_809(scene_x_862,(scene_y_864 + 1.0),scene_C_725[i32(6.0)],1.0,2.0);}}}
{const $items5475=scene_cells_807.values();for(let $i5476:i32=0;$i5476<$items5475.length;$i5476++){let scene_q_866:Record3122|null=$items5475[$i5476];{if((scene_q_866!.v_r == 0.0))scene_p_794.blend(scene_q_866!.v_x,scene_q_866!.v_y,scene_q_866!.v_c,scene_q_866!.v_a);else scene_p_794.px(scene_q_866!.v_x,scene_q_866!.v_y,scene_q_866!.v_c);}}}
let scene_reach_868:f64=(1.0 - smooth(scene_TEAR_690,(scene_TEAR_690 + 0.1),scene_u_797));
{const $items5478=scene_spikes_745;for(let $i5479:i32=0;$i5479<$items5478.length;$i5479++){let scene_f_870:Record2842=$items5478[$i5479];{if(($logical5480=((sin(scene_f_870.v_a) < f64(0.0)) != scene_back_795),$logical5480?true:(scene_reach_868 <= f64(0.0))))continue;
let scene_H_872:f64=scene_scallop_780(scene_f_870.v_a,scene_h_799);let scene_L_874:f64=((scene_h_799 * scene_f_870.v_L) * scene_reach_868);let scene_x0_876:f64=(cos(scene_f_870.v_a) * scene_rt_803);let scene_y0_878:f64=(((sin(scene_f_870.v_a) * scene_rt_803) * scene_SY_680) - scene_H_872);let scene_x1_880:f64=(scene_x0_876 + ((cos(scene_f_870.v_a) * scene_L_874) * 0.45));let scene_y1_882:f64=(scene_y0_878 - scene_L_874);
if((scene_L_874 >= f64(1.0)))scene_p_794.line(scene_x0_876,scene_y0_878,scene_x1_880,scene_y1_882,(scene_white_805?WHITE:(scene_back_795?scene_C_725[i32(4.0)]:scene_C_725[i32(6.0)])));
if(($logical5481=(scene_u_797 > f64(0.04)),$logical5481?(scene_u_797 < f64(scene_TEAR_690)):false))shared_bead_304(scene_p_794,(scene_x1_880 - ((scene_back_795?0.0:0.5))),(scene_y1_882 - 1.0),0.0,-(1.0),(scene_back_795?1.0:2.0),scene_C_725,1.0);
if(($logical5482=!(scene_back_795),$logical5482?(sin(scene_f_870.v_a) > f64(0.3)):false))scene_p_794.glow(scene_x0_876,scene_y0_878,6.0,scene_C_725[i32(5.0)],(0.22 * scene_reach_868));}}}}
function scene_fn817(scene_x_818:f64=NaN,scene_y_819:f64=NaN,scene_c_820:f64=NaN,scene_a_821:f64=NaN,scene_rank_822:f64=NaN):void{let scene_X_824:f64=Math.floor(scene_x_818);let scene_Y_826:f64=Math.floor(scene_y_819);let scene_key_828:f64=(((((scene_Y_826 + 4096.0)) * 8192.0) + scene_X_824) + 4096.0);let scene_cur_830:Record3122|null=(scene_cells_807.has(scene_key_828)?scene_cells_807.get(scene_key_828):null);
if(($logical5483=!((scene_cur_830!=null)),$logical5483?true:(scene_rank_822 > f64(scene_cur_830!.v_r))))scene_cells_807.set(scene_key_828,$object5484(scene_X_824,scene_Y_826,scene_c_820,scene_a_821,scene_rank_822));}
function scene_jet_884(scene_p_888:Writer=changetype<Writer>(0)):void{let scene_u_890:f64=((scene_t_767 - scene_HIT_682) - scene_JET_688);scene_h_892=scene_jetH_713(scene_u_890);
if(($logical5486=(scene_u_890 < f64(0.0)),$logical5486?true:(scene_h_892 < f64(0.8))))return;
scene_top_894=-(scene_h_892);
scene_p_888.ellipseColor(0.0,0.0,5.0,2.4,scene_fn899);
scene_p_888.shade(-(3.0),(scene_top_894 - 2.0),3.0,0.0,scene_fn907);
if((scene_u_890 < f64(0.12))){scene_p_888.circle(0.0,(scene_top_894 - 1.0),1.7,scene_C_725[i32(5.0)]);
scene_p_888.circle(-(0.3),(scene_top_894 - 1.3),1.1,scene_C_725[i32(6.0)]);
scene_p_888.px(-(1.0),(scene_top_894 - 2.0),WHITE);}
scene_p_888.glowLine(0.0,-(1.0),0.0,scene_top_894,7.0,scene_C_725[i32(5.0)],0.3);}
function scene_fn899(scene_d_900:f64=NaN,scene_a_901:f64=NaN):f64{return (((sin(scene_a_901) > f64(0.0))?0.0:((scene_d_900 < f64(0.5))?WHITE:((cos(scene_a_901) < f64(0.0))?scene_C_725[i32(6.0)]:scene_C_725[i32(5.0)]))));
return NaN;}
function scene_fn907(scene_x_908:f64=NaN,scene_y_909:f64=NaN,scene_out_910:PaintValue=changetype<PaintValue>(0)):f64{let scene_v_912:f64=clamp((((scene_y_909 - scene_top_894)) / scene_h_892));let scene_w_914:f64=(1.15 + (((1.5 * scene_v_912) * scene_v_912) * scene_v_912));let scene_q_916:f64=(scene_x_908 / scene_w_914);
if((Math.abs(scene_q_916) > f64(1.0)))return NaN;
(scene_out_910.c = ((scene_q_916 < f64(-(0.5)))?scene_C_725[i32(6.0)]:((scene_q_916 < f64(0.3))?WHITE:((scene_q_916 < f64(0.72))?scene_C_725[i32(5.0)]:scene_C_725[i32(4.0)]))));
return NaN;}
function scene_fn920(scene_dt_921:f64=NaN):void{(scene_t_767 += scene_dt_921);
if((scene_once_771("hit",scene_HIT_682)!=null)){scene_lights_737.add(0.0,-(6.0),52.0,scene_C_725[i32(5.0)],0.6,0.45);
scene_lights_737.add(0.0,-(4.0),16.0,WHITE,0.5,0.08);
scene_rings_739.add(0.0,0.0,8.0,56.0,2.0,$object5487(2.0,3.4,1.35,0.16,1.0));
scene_rings_739.add(0.0,0.0,5.0,38.0,1.7,$object5488(1.0,0.9,0.14));
{let scene_i_923:f64=0.0;for(;(scene_i_923 < f64(20.0));scene_i_923++){let scene_a_925:f64=scene_R_727.range(0.0,TAU);let scene_v_927:f64=scene_R_727.range(50.0,125.0);
scene_drops_754.add($object5489((cos(scene_a_925) * 3.0),(sin(scene_a_925) * 3.0),scene_R_727.range(1.0,6.0),(cos(scene_a_925) * scene_v_927),(sin(scene_a_925) * scene_v_927),scene_R_727.range(160.0,270.0),(scene_R_727.chance(0.25)?2.0:1.0),scene_R_727.range(0.0,0.04)));}}
{let scene_i_929:f64=0.0;for(;(scene_i_929 < f64(9.0));scene_i_929++){let scene_s_931:f64=(truth((scene_i_929 % 2.0))?1.0:-(1.0));let scene_x_933:f64=(scene_s_931 * scene_R_727.range(4.0,12.0));
scene_mist_735.add(scene_x_933,-(scene_R_727.range(1.0,7.0)),(scene_s_931 * scene_R_727.range(25.0,70.0)),-(scene_R_727.range(4.0,16.0)),scene_R_727.range(2.5,4.0),scene_R_727.range(7.0,11.0),scene_R_727.range(0.9,1.5),(scene_R_727.chance(0.5)?scene_C_725[i32(6.0)]:scene_C_725[i32(5.0)]),scene_R_727.range(0.3,0.42),scene_R_727.range(0.0,0.1));}}}
if((scene_once_771("spray",(scene_HIT_682 + 0.04))!=null)){{let scene_i_935:f64=0.0;for(;(scene_i_935 < f64(20.0));scene_i_935++){let scene_a_937:f64=scene_R_727.range(0.0,TAU);
scene_ps_733.spawn(3.0,(cos(scene_a_937) * 9.0),(((sin(scene_a_937) * 9.0) * scene_SY_680) - scene_R_727.range(6.0,15.0)),(cos(scene_a_937) * scene_R_727.range(25.0,90.0)),-(scene_R_727.range(30.0,100.0)),scene_R_727.range(0.7,1.3),(scene_R_727.chance(0.5)?WHITE:scene_C_725[i32(6.0)]),scene_R_727.range(0.6,1.5));}}
{let scene_i_939:f64=0.0;for(;(scene_i_939 < f64(5.0));scene_i_939++)scene_ps_733.spawn(6.0,scene_R_727.range(-(13.0),13.0),-(scene_R_727.range(6.0,20.0)),0.0,-(4.0),scene_R_727.range(0.25,0.55),scene_C_725[i32(6.0)],scene_R_727.range(1.0,2.4),scene_R_727.range(0.0,0.15));}}
if((scene_once_771("tear",(scene_HIT_682 + scene_TEAR_690))!=null)){let scene_h_941:f64=scene_height_692(scene_TEAR_690);let scene_rt_943:f64=scene_lip_706(scene_TEAR_690);
{const $items5490=scene_spikes_745;for(let $i5491:i32=0;$i5491<$items5490.length;$i5491++){let scene_f_945:Record2842=$items5490[$i5491];{let scene_a_947:f64=(scene_f_945.v_a + scene_R_727.range(-(0.08),0.08));let scene_v_949:f64=scene_R_727.range(32.0,88.0);let scene_L_951:f64=(scene_h_941 * scene_f_945.v_L);
scene_drops_754.add($object5492((cos(scene_f_945.v_a) * ((scene_rt_943 + (scene_L_951 * 0.45)))),(sin(scene_f_945.v_a) * scene_rt_943),((scene_h_941 + scene_L_951) + 1.0),(cos(scene_a_947) * scene_v_949),(sin(scene_a_947) * scene_v_949),scene_R_727.range(90.0,190.0),(scene_R_727.chance(0.3)?3.0:2.0)));}}}}
let scene_u_953:f64=(scene_t_767 - scene_HIT_682);
if(($logical5494=($logical5493=(scene_u_953 > f64(0.13)),$logical5493?(scene_u_953 < f64(0.3)):false),$logical5494?scene_R_727.chance(0.3):false)){let scene_a_955:f64=scene_R_727.range(0.0,TAU);let scene_rt_957:f64=scene_lip_706(scene_u_953);let scene_v_959:f64=scene_R_727.range(15.0,45.0);
scene_drops_754.add($object5495((cos(scene_a_955) * scene_rt_957),(sin(scene_a_955) * scene_rt_957),(scene_scallop_780(scene_a_955,scene_height_692(scene_u_953)) * scene_R_727.range(0.6,1.0)),(cos(scene_a_955) * scene_v_959),(sin(scene_a_955) * scene_v_959),scene_R_727.range(-(10.0),45.0),(scene_R_727.chance(0.3)?2.0:1.0)));}
if((scene_once_771("fall",(scene_HIT_682 + 0.3))!=null)){{let scene_i_961:f64=0.0;for(;(scene_i_961 < f64(8.0));scene_i_961++){let scene_a_963:f64=scene_R_727.range(0.0,TAU);let scene_r_965:f64=scene_lip_706(0.3);let scene_v_967:f64=scene_R_727.range(15.0,40.0);
scene_drops_754.add($object5496((cos(scene_a_963) * scene_r_965),(sin(scene_a_963) * scene_r_965),scene_R_727.range(3.0,7.0),(cos(scene_a_963) * scene_v_967),(sin(scene_a_963) * scene_v_967),scene_R_727.range(30.0,80.0),(scene_R_727.chance(0.4)?2.0:1.0)));}}}
if((scene_once_771("bead",((scene_HIT_682 + scene_JET_688) + 0.12))!=null)){scene_drops_754.add($object5497(0.0,0.2,(scene_jetH_713(0.12) + 1.0),scene_R_727.range(-(6.0),6.0),0.0,55.0,3.0));
{let scene_i_969:f64=0.0;for(;(scene_i_969 < f64(3.0));scene_i_969++)scene_mist_735.add(scene_R_727.range(-(3.0),3.0),(-(scene_jetH_713(0.12)) + scene_R_727.range(2.0,8.0)),scene_R_727.range(-(14.0),14.0),-(scene_R_727.range(4.0,12.0)),2.0,scene_R_727.range(4.0,6.0),scene_R_727.range(0.6,1.0),scene_C_725[i32(6.0)],0.3,0.0);}}
if((scene_once_771("slump",((scene_HIT_682 + scene_JET_688) + 0.38))!=null)){scene_rings_739.add(0.0,0.0,3.0,30.0,1.5,$object5498(2.0,2.6,0.9));
{let scene_i_971:f64=0.0;for(;(scene_i_971 < f64(4.0));scene_i_971++)scene_mist_735.add(scene_R_727.range(-(6.0),6.0),-(scene_R_727.range(1.0,4.0)),scene_R_727.range(-(30.0),30.0),-(scene_R_727.range(3.0,10.0)),2.5,scene_R_727.range(6.0,9.0),scene_R_727.range(0.8,1.2),scene_C_725[i32(5.0)],0.28,0.0);}}
{const $items5499=[[0.0,0.95],[1.0,1.2],[2.0,1.5]];for(let $i5500:i32=0;$i5500<$items5499.length;$i5500++){const $bind5501:Array<f64>=$items5499[$i5500];let scene_i_974:f64=$bind5501[0];let scene_at_976:f64=$bind5501[1];if((scene_once_771(("glug"+jsString(scene_i_974)),(scene_HIT_682 + scene_at_976))!=null))scene_bubbles_743.push($object5502(scene_R_727.range(-(5.0),5.0),scene_R_727.range(-(6.0),6.0),scene_t_767,scene_R_727.range(1.3,2.3),false));}}
{const $items5504=scene_bubbles_743;for(let $i5505:i32=0;$i5505<$items5504.length;$i5505++){let scene_b_978:Record4673=$items5504[$i5505];if(($logical5506=!(scene_b_978.v_popped),$logical5506?((scene_t_767 - scene_b_978.v_t0) > f64(0.2)):false)){(scene_b_978.v_popped = true);
scene_rings_739.add(scene_b_978.v_x,scene_b_978.v_z,1.0,7.0,0.6,$object5507(1.0,0.9));
scene_plinks_741.push($object5508(scene_b_978.v_x,(scene_b_978.v_z * scene_SY_680),1.0,0.0));
{let scene_i_980:f64=0.0;for(;(scene_i_980 < f64(2.0));scene_i_980++)scene_drops_754.add($object5510(scene_b_978.v_x,scene_b_978.v_z,1.0,scene_R_727.range(-(20.0),20.0),scene_R_727.range(-(10.0),10.0),scene_R_727.range(50.0,90.0),1.0,true,1.0));}}}}
{let scene_i_982:f64=(scene_plinks_741.length - 1.0);for(;(scene_i_982 >= f64(0.0));scene_i_982--)if((((scene_plinks_741[i32(scene_i_982)].v_age += scene_dt_921)) > f64(0.14)))scene_plinks_741.splice(i32(scene_i_982),i32(1.0));}
scene_drops_754.update(scene_dt_921);
scene_rings_739.update(scene_dt_921);
scene_mist_735.update(scene_dt_921);
scene_ps_733.update(scene_dt_921);
scene_lights_737.update(scene_dt_921);}
function scene_fn985(scene_p_986:Writer=changetype<Writer>(0)):void{let scene_u_988:f64=(scene_t_767 - scene_HIT_682);
if(($logical5511=(scene_u_988 > f64(0.0)),$logical5511?(scene_u_988 < f64(0.26)):false)){let scene_r_990:f64=((scene_foot_699(scene_u_988) * 0.85) * ((1.0 - smooth(0.12,0.26,scene_u_988))));
scene_p_986.ellipseColor(0.0,0.0,scene_r_990,((scene_r_990 * scene_SY_680) + 0.6),scene_fn995);}
scene_rings_739.draw(scene_p_986,scene_C_725,-(1.0));
scene_crown_789(scene_p_986,true);
scene_drops_754.draw(scene_p_986,scene_C_725,"back");}
function scene_fn995(scene_d_996:f64=NaN,scene_a_997:f64=NaN):f64{return (((sin(scene_a_997) < f64(0.0))?scene_C_725[i32(1.0)]:scene_C_725[i32(2.0)]));
return NaN;}
function scene_fn1000(scene_p_1001:Writer=changetype<Writer>(0)):void{let scene_u_1003:f64=(scene_t_767 - scene_HIT_682);
scene_rings_739.draw(scene_p_1001,scene_C_725,1.0);
if((scene_u_1003 > f64(0.2))){let scene_rx_1005:f64=(4.0 + (11.0 * ease_outCubic(clamp((((scene_u_1003 - 0.2)) / 0.7)))));let scene_k_1007:f64=((smooth(0.2,0.32,scene_u_1003) * ((1.0 - smooth(0.5,2.0,scene_u_1003)))) * 0.9);
shared_lace_308(scene_p_1001,0.0,0.0,scene_rx_1005,((scene_rx_1005 * scene_SY_680) + 0.5),scene_k_1007,scene_C_725,scene_t_767,scene_o_723.v_seed);}
scene_crown_789(scene_p_1001,false);
scene_jet_884(scene_p_1001);
{const $items5512=scene_bubbles_743;for(let $i5513:i32=0;$i5513<$items5512.length;$i5513++){let scene_b_1009:Record4673=$items5512[$i5513];{let scene_g_1011:f64=(((scene_t_767 - scene_b_1009.v_t0)) / 0.2);
if((scene_g_1011 > f64(1.0)))continue;
let scene_r_1013:f64=(scene_b_1009.v_r * ease_outBack(scene_g_1011));let scene_x_1015:f64=scene_b_1009.v_x;let scene_y_1017:f64=(scene_b_1009.v_z * scene_SY_680);
{let scene_a_1019:f64=Math.PI;for(;(scene_a_1019 <= f64((TAU + 0.01)));(scene_a_1019 += (0.5 / Math.max(1.0,scene_r_1013))))scene_p_1001.dot((scene_x_1015 + (cos(scene_a_1019) * scene_r_1013)),(scene_y_1017 + (sin(scene_a_1019) * scene_r_1013)),scene_C_725[i32(6.0)]);}
scene_p_1001.px((scene_x_1015 - (scene_r_1013 * 0.4)),(scene_y_1017 - (scene_r_1013 * 0.6)),WHITE);
scene_p_1001.glow(scene_x_1015,(scene_y_1017 - 1.0),4.0,scene_C_725[i32(5.0)],0.25);}}}
{const $items5514=scene_plinks_741;for(let $i5515:i32=0;$i5515<$items5514.length;$i5515++){let scene_q_1021:Record2911=$items5514[$i5515];{let scene_k_1023:f64=(scene_q_1021.v_age / 0.14);
if((scene_k_1023 < f64(0.5)))scene_p_1001.px(scene_q_1021.v_x,scene_q_1021.v_y,WHITE);
if((scene_q_1021.v_s > f64(1.0)))scene_p_1001.line(scene_q_1021.v_x,(scene_q_1021.v_y - 1.0),scene_q_1021.v_x,((scene_q_1021.v_y - 1.0) - (3.0 * ((1.0 - scene_k_1023)))),((scene_k_1023 < f64(0.4))?WHITE:scene_C_725[i32(6.0)]));
scene_p_1001.glow(scene_q_1021.v_x,scene_q_1021.v_y,4.0,scene_C_725[i32(5.0)],(0.3 * ((1.0 - scene_k_1023))));}}}
scene_drops_754.draw(scene_p_1001,scene_C_725,"front");
if(($logical5516=(scene_u_1003 >= f64(0.0)),$logical5516?(scene_u_1003 < f64(0.07)):false)){scene_p_1001.ellipseColor(0.0,0.0,10.0,2.4,scene_fn1027);
sparkle(scene_p_1001,0.0,-(3.0),(5.0 * ((1.0 - (scene_u_1003 / 0.07)))),scene_C_725[i32(6.0)],scene_C_725[i32(5.0)],0.5);}
if(($logical5517=scene_o_723.v_stone,$logical5517?(scene_t_767 < f64(scene_HIT_682)):false)){let scene_v_1030:f64=(scene_t_767 / scene_HIT_682);let scene_y_1032:f64=(-(70.0) + (70.0 * (((0.4 * scene_v_1030) + ((0.6 * scene_v_1030) * scene_v_1030)))));
scene_p_1001.lineAlpha(0.0,(scene_y_1032 - 12.0),0.0,(scene_y_1032 - 3.0),scene_ST_729[i32(4.0)],scene_fn1036);
shared_pebble_310(scene_p_1001,0.0,scene_y_1032,2.6,scene_ST_729);}
scene_mist_735.draw(scene_p_1001,scene_C_725[i32(5.0)]);
scene_ps_733.draw();
scene_lights_737.draw();
if((scene_u_1003 > f64(0.0))){scene_p_1001.glow(0.0,-(2.0),34.0,scene_C_725[i32(4.0)],(0.2 * ((1.0 - smooth(0.0,1.6,scene_u_1003)))));
scene_p_1001.glow(0.0,2.0,64.0,scene_C_725[i32(3.0)],(0.16 * ((1.0 - smooth(0.1,2.1,scene_u_1003)))));}}
function scene_fn1027(scene_d_1028:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1028 < f64(0.6))?WHITE:scene_C_725[i32(6.0)]));
return NaN;}
function scene_fn1036(scene_w_1037:f64=NaN):f64{return (scene_w_1037 * 0.8);
return NaN;}
let shared_ROCK_312:Array<f64>=[4279833108.0,4281016098.0,4282331188.0,4283974986.0,4285816677.0,4288185482.0];
let shared_rock_673:(()=>Array<f64>)=shared_fn676;
let scene_SY_680:f64=0.22;let scene_HIT_682:f64=0.16;let scene_G_684:f64=820.0;let scene_FINGERS_686:f64=12.0;let scene_JET_688:f64=0.3;let scene_TEAR_690:f64=0.11;
let scene_height_692:((a0:f64)=>f64)=scene_fn696;
let scene_foot_699:((a0:f64)=>f64)=scene_fn703;
let scene_lip_706:((a0:f64)=>f64)=scene_fn710;
let scene_jetH_713:((a0:f64)=>f64)=scene_fn717;
function $object5444():Record410{const r=new Record410();return r;}
function $array5454(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5455(a0:Rng):Record2806{const r=new Record2806();r.v_rng=a0;return r;}
function $object5456(a0:f64):Record2819{const r=new Record2819();r.v_sy=a0;return r;}
function $object5457(a0:f64):Record2836{const r=new Record2836();r.v_length=a0;return r;}
function $from5459(n:f64,cb:((a0:f64,a1:f64)=>Record2842)):Array<Record2842>{const out=new Array<Record2842>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5460(a0:f64,a1:f64,a2:((a0:Record2964)=>void)|null):Record2868{const r=new Record2868();r.v_sy=a0;r.v_g=a1;r.v_onLand=a2;return r;}
function $object5461(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3829{const r=new Record3829();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5462(a0:f64,a1:f64):Record2842{const r=new Record2842();r.v_a=a0;r.v_L=a1;return r;}
function $object5463(a0:f64,a1:f64,a2:f64):Record1905{const r=new Record1905();r.v_n=a0;r.v_k=a1;r.v_hot=a2;return r;}
function $object5464(a0:f64,a1:f64,a2:f64,a3:f64):Record2911{const r=new Record2911();r.v_x=a0;r.v_y=a1;r.v_s=a2;r.v_age=a3;return r;}
function $object5467(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:bool,a8:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_small=a7;r.v_life=a8;return r;}
function $object5484(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3122|null{const r=new Record3122();r.v_x=a0;r.v_y=a1;r.v_c=a2;r.v_a=a3;r.v_r=a4;return r;}
function $object5487(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1905{const r=new Record1905();r.v_n=a0;r.v_gap=a1;r.v_k=a2;r.v_hot=a3;r.v_glint=a4;return r;}
function $object5488(a0:f64,a1:f64,a2:f64):Record1905{const r=new Record1905();r.v_n=a0;r.v_k=a1;r.v_delay=a2;return r;}
function $object5489(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;return r;}
function $object5492(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object5495(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object5496(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object5497(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object5498(a0:f64,a1:f64,a2:f64):Record1905{const r=new Record1905();r.v_n=a0;r.v_gap=a1;r.v_k=a2;return r;}
function $object5502(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool):Record4673{const r=new Record4673();r.v_x=a0;r.v_z=a1;r.v_t0=a2;r.v_r=a3;r.v_popped=a4;return r;}
function $object5507(a0:f64,a1:f64):Record1905{const r=new Record1905();r.v_n=a0;r.v_k=a1;return r;}
function $object5508(a0:f64,a1:f64,a2:f64,a3:f64):Record2911{const r=new Record2911();r.v_x=a0;r.v_y=a1;r.v_s=a2;r.v_age=a3;return r;}
function $object5510(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:bool,a8:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_small=a7;r.v_life=a8;return r;}
function $object5519(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record2964,a9:f64,a10:f64):Record2964{const r=new Record2964();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;if(!isNaN(a8.v_x))r.v_x=a8.v_x;if(!isNaN(a8.v_z))r.v_z=a8.v_z;if(!isNaN(a8.v_h))r.v_h=a8.v_h;if(!isNaN(a8.v_vx))r.v_vx=a8.v_vx;if(!isNaN(a8.v_vz))r.v_vz=a8.v_vz;if(!isNaN(a8.v_vh))r.v_vh=a8.v_vh;if(!isNaN(a8.v_s))r.v_s=a8.v_s;if(true)r.v_small=a8.v_small;if(!isNaN(a8.v_life))r.v_life=a8.v_life;if(!isNaN(a8.v_delay))r.v_delay=a8.v_delay;if(!isNaN(a8.v_max))r.v_max=a8.v_max;r.v_life=a9;r.v_max=a10;return r;}
function $object5528():Record2868{const r=new Record2868();return r;}
function $object5530():Record1905{const r=new Record1905();return r;}
function $object5531(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1910{const r=new Record1910();r.v_x=a0;r.v_z=a1;r.v_r0=a2;r.v_r1=a3;r.v_life=a4;r.v_age=a5;r.v_k=a6;r.v_n=a7;r.v_gap=a8;r.v_hot=a9;r.v_glint=a10;r.v_seed=a11;return r;}
function $object5542(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64,a5:f64):Record410{const r=new Record410();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_glint=a4;r.v_seed=a5;return r;}
function $object5543():Record2819{const r=new Record2819();return r;}
function $object5545(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record2295{const r=new Record2295();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_max=a7;r.v_c=a8;r.v_a=a9;r.v_delay=a10;return r;}
let savedFx:Record3829=changetype<Record3829>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1038();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_stone=PARAM[6]!=0;o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_678(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
