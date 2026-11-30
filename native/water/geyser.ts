// Native port of water/geyser; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record408{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record1040{v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record2707{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2720{v_sy:f64=NaN;}
class Record2921{v_x:f64=NaN;v_z:f64=NaN;v_h:f64=NaN;v_vx:f64=NaN;v_vz:f64=NaN;v_vh:f64=NaN;v_s:f64=NaN;v_small:bool=false;v_life:f64=NaN;v_delay:f64=NaN;v_max:f64=NaN;}
class Record2807{v_sy:f64=NaN;v_g:f64=NaN;v_onLand:((a0:Record2921)=>void)|null=null;v_drag:f64=NaN;}
class Record3790{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1894{v_delay:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;v_gap:f64=NaN;v_hot:f64=NaN;v_glint:f64=NaN;}
class Record2869{v_x:f64=NaN;v_y:f64=NaN;v_s:f64=NaN;v_age:f64=NaN;}
class Record3854{v_x:f64=NaN;v_y:f64=NaN;v_age:f64=NaN;v_r:f64=NaN;}
class Record712{v_sy:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_onLand:((a0:Record2921)=>void)|null=null;v_list:Array<Record2921>=changetype<Array<Record2921>>(0);constructor($arg0:Record2807=$object6084()){const $bind6085:Record2807=$arg0;let shared_sy_354:f64=(isNaN($bind6085.v_sy)?0.22:$bind6085.v_sy);let shared_g_356:f64=(isNaN($bind6085.v_g)?820.0:$bind6085.v_g);let shared_drag_358:f64=(isNaN($bind6085.v_drag)?0.35:$bind6085.v_drag);let shared_onLand_360:((a0:Record2921)=>void)|null=($bind6085.v_onLand==null?null:$bind6085.v_onLand);(this.v_sy = shared_sy_354);
(this.v_g = shared_g_356);
(this.v_drag = shared_drag_358);
(this.v_onLand = shared_onLand_360);
(this.v_list = []);}
add(shared_d_367:Record2921=changetype<Record2921>(0)):void{let shared_life_369:f64=($nullish6074=shared_d_367.v_life,(isNaN($nullish6074)?4.0:$nullish6074));
this.v_list.push($object6075(0.0,0.0,0.0,0.0,0.0,0.0,1.0,0.0,shared_d_367,shared_life_369,shared_life_369));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_379:f64=NaN):void{let shared_k_381:f64=(this.v_drag * shared_dt_379);
{let shared_i_383:f64=(this.v_list.length - 1.0);for(;(shared_i_383 >= f64(0.0));shared_i_383--){let shared_d_385:Record2921=this.v_list[i32(shared_i_383)];
if((shared_d_385.v_delay > f64(0.0))){(shared_d_385.v_delay -= shared_dt_379);
continue;}
if((((shared_d_385.v_life -= shared_dt_379)) <= f64(0.0))){this.v_list.splice(i32(shared_i_383),i32(1.0));
continue;}
(shared_d_385.v_vh -= (this.v_g * shared_dt_379));
(shared_d_385.v_vx -= (shared_d_385.v_vx * shared_k_381));
(shared_d_385.v_vz -= (shared_d_385.v_vz * shared_k_381));
(shared_d_385.v_vh -= ((shared_d_385.v_vh * shared_k_381) * 0.5));
(shared_d_385.v_x += (shared_d_385.v_vx * shared_dt_379));
(shared_d_385.v_z += (shared_d_385.v_vz * shared_dt_379));
(shared_d_385.v_h += (shared_d_385.v_vh * shared_dt_379));
if(($logical6077=(shared_d_385.v_h <= f64(0.0)),$logical6077?(shared_d_385.v_vh < f64(0.0)):false)){(shared_d_385.v_h = 0.0);
this.v_list.splice(i32(shared_i_383),i32(1.0));
(this.v_onLand!=null?this.v_onLand!(shared_d_385):noop());}}}}
draw(shared_p_393:Writer=changetype<Writer>(0),shared_C_394:Array<f64>=changetype<Array<f64>>(0),shared_layer_395:string=""):void{{const $items6078=this.v_list;for(let $i6079:i32=0;$i6079<$items6078.length;$i6079++){let shared_d_397:Record2921=$items6078[$i6079];{if(($logical6083=($logical6081=(shared_d_397.v_delay > f64(0.0)),$logical6081?true:(($logical6080=(shared_layer_395 == "back"),$logical6080?(shared_d_397.v_z >= f64(0.0)):false))),$logical6083?true:(($logical6082=(shared_layer_395 == "front"),$logical6082?(shared_d_397.v_z < f64(0.0)):false))))continue;
let shared_x_399:f64=shared_d_397.v_x;let shared_y_401:f64=((shared_d_397.v_z * this.v_sy) - shared_d_397.v_h);
shared_bead_304(shared_p_393,shared_x_399,shared_y_401,shared_d_397.v_vx,((shared_d_397.v_vz * this.v_sy) - shared_d_397.v_vh),shared_d_397.v_s,shared_C_394,Math.min(1.0,(shared_d_397.v_life / 0.2)));
shared_p_393.glow(shared_x_399,shared_y_401,(2.5 + shared_d_397.v_s),shared_C_394[i32(5.0)],(0.1 + (0.05 * shared_d_397.v_s)));}}}}}
class shared_Class466{v_sy:f64=NaN;v_list:Array<Record1899>=changetype<Array<Record1899>>(0);v_seq:f64=NaN;constructor($arg0:Record2720=$object6099()){const $bind6100:Record2720=$arg0;let shared_sy_473:f64=(isNaN($bind6100.v_sy)?0.22:$bind6100.v_sy);(this.v_sy = shared_sy_473);
(this.v_list = []);}
add(shared_x_485:f64=NaN,shared_z_486:f64=NaN,shared_r0_487:f64=NaN,shared_r1_488:f64=NaN,shared_life_489:f64=NaN,shared_o_490:Record1894=$object6086()):void{this.v_list.push($object6087(shared_x_485,shared_z_486,shared_r0_487,shared_r1_488,shared_life_489,-((($nullish6088=shared_o_490.v_delay,(isNaN($nullish6088)?0.0:$nullish6088)))),($nullish6089=shared_o_490.v_k,(isNaN($nullish6089)?1.0:$nullish6089)),($nullish6090=shared_o_490.v_n,(isNaN($nullish6090)?2.0:$nullish6090)),($nullish6091=shared_o_490.v_gap,(isNaN($nullish6091)?3.0:$nullish6091)),($nullish6092=shared_o_490.v_hot,(isNaN($nullish6092)?0.1:$nullish6092)),($nullish6093=shared_o_490.v_glint,(isNaN($nullish6093)?0.0:$nullish6093)),((this.v_seq = ((($nullish6094=this.v_seq,(isNaN($nullish6094)?0.0:$nullish6094))) + 1.0)))));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_500:f64=NaN):void{{let shared_i_502:f64=(this.v_list.length - 1.0);for(;(shared_i_502 >= f64(0.0));shared_i_502--)if((((this.v_list[i32(shared_i_502)].v_age += shared_dt_500)) >= f64(this.v_list[i32(shared_i_502)].v_life)))this.v_list.splice(i32(shared_i_502),i32(1.0));}}
draw(shared_p_510:Writer=changetype<Writer>(0),shared_C_511:Array<f64>=changetype<Array<f64>>(0),shared_half_512:f64=0.0):void{{const $items6096=this.v_list;for(let $i6097:i32=0;$i6097<$items6096.length;$i6097++){let shared_q_514:Record1899=$items6096[$i6097];{if((shared_q_514.v_age < f64(0.0)))continue;
let shared_u_516:f64=(shared_q_514.v_age / shared_q_514.v_life);let shared_r_518:f64=(shared_q_514.v_r0 + (((shared_q_514.v_r1 - shared_q_514.v_r0)) * ((1.0 - pow((1.0 - shared_u_516),2.6)))));let shared_k_520:f64=(shared_q_514.v_k * pow((1.0 - shared_u_516),1.7));
shared_ring_306(shared_p_510,shared_q_514.v_x,(shared_q_514.v_z * this.v_sy),shared_r_518,this.v_sy,shared_k_520,shared_C_511,$object6098(shared_q_514.v_n,(shared_q_514.v_gap * ((0.55 + (0.6 * shared_u_516)))),shared_half_512,(shared_q_514.v_age < f64(shared_q_514.v_hot)),(shared_q_514.v_glint * shared_k_520),shared_q_514.v_seed));}}}}}
class shared_Class571{v_list:Array<Record2284>=changetype<Array<Record2284>>(0);constructor(){(this.v_list = []);}
add(shared_x_591:f64=NaN,shared_y_592:f64=NaN,shared_vx_593:f64=NaN,shared_vy_594:f64=NaN,shared_r0_595:f64=NaN,shared_r1_596:f64=NaN,shared_life_597:f64=NaN,shared_c_598:f64=NaN,shared_a_599:f64=0.25,shared_delay_600:f64=0.0):void{this.v_list.push($object6101(shared_x_591,shared_y_592,shared_vx_593,shared_vy_594,shared_r0_595,shared_r1_596,shared_life_597,shared_life_597,hex(shared_c_598),shared_a_599,shared_delay_600));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_610:f64=NaN):void{{let shared_i_612:f64=(this.v_list.length - 1.0);for(;(shared_i_612 >= f64(0.0));shared_i_612--){let shared_m_614:Record2284=this.v_list[i32(shared_i_612)];
if((shared_m_614.v_delay > f64(0.0))){(shared_m_614.v_delay -= shared_dt_610);
continue;}
if((((shared_m_614.v_life -= shared_dt_610)) <= f64(0.0))){this.v_list.splice(i32(shared_i_612),i32(1.0));
continue;}
(shared_m_614.v_vx -= ((shared_m_614.v_vx * 2.4) * shared_dt_610));
(shared_m_614.v_vy -= (((shared_m_614.v_vy * 2.4) * shared_dt_610) + (7.0 * shared_dt_610)));
(shared_m_614.v_x += (shared_m_614.v_vx * shared_dt_610));
(shared_m_614.v_y += (shared_m_614.v_vy * shared_dt_610));}}}
draw(shared_p_621:Writer=changetype<Writer>(0),shared_haze_622:f64=NaN):void{{const $items6103=this.v_list;for(let $i6104:i32=0;$i6104<$items6103.length;$i6104++){let shared_m_624:Record2284=$items6103[$i6104];{if((shared_m_624.v_delay > f64(0.0)))continue;
let shared_age_626:f64=(1.0 - (shared_m_624.v_life / shared_m_624.v_max));let shared_r_628:f64=(shared_m_624.v_r0 + (((shared_m_624.v_r1 - shared_m_624.v_r0)) * ((1.0 - pow((1.0 - shared_age_626),2.2)))));
shared_a_630=((shared_m_624.v_a * Math.min(1.0,(shared_age_626 / 0.12))) * pow((1.0 - shared_age_626),1.4));
if((shared_a_630 < f64(0.01)))continue;
shared_p_621.discAlpha(shared_m_624.v_x,shared_m_624.v_y,shared_r_628,shared_m_624.v_c,shared_fn634);
shared_p_621.discAlpha((shared_m_624.v_x - (shared_r_628 * 0.2)),(shared_m_624.v_y - (shared_r_628 * 0.32)),(shared_r_628 * 0.55),WHITE,shared_fn639);
if(truth(shared_haze_622))shared_p_621.glow(shared_m_624.v_x,shared_m_624.v_y,(shared_r_628 * 1.5),shared_haze_622,((((0.16 * shared_a_630)) / shared_m_624.v_a) * Math.min(1.0,(shared_m_624.v_a * 3.0))));}}}}}
class Record1899{v_x:f64=NaN;v_z:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;v_gap:f64=NaN;v_hot:f64=NaN;v_glint:f64=NaN;v_seed:f64=NaN;}
class Record2284{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_c:f64=NaN;v_a:f64=NaN;v_delay:f64=NaN;}
let $logical6012:f64=NaN;
let $logical6015:bool=false;
let $logical6016:bool=false;
let $logical6017:bool=false;
let $logical6018:bool=false;
let $logical6019:bool=false;
let $logical6020:bool=false;
let $logical6021:bool=false;
let $logical6022:bool=false;
let $logical6030:bool=false;
let $logical6032:bool=false;
let $logical6037:bool=false;
let $logical6039:bool=false;
let $logical6040:bool=false;
let $logical6041:bool=false;
let $logical6046:bool=false;
let $logical6056:bool=false;
let $logical6058:bool=false;
let $logical6059:bool=false;
let $logical6060:bool=false;
let $logical6062:bool=false;
let $logical6063:bool=false;
let $logical6064:bool=false;
let $logical6072:bool=false;
let $logical6073:bool=false;
let $nullish6074:f64=NaN;
let $logical6077:bool=false;
let $logical6080:bool=false;
let $logical6081:bool=false;
let $logical6082:bool=false;
let $logical6083:bool=false;
let $nullish6088:f64=NaN;
let $nullish6089:f64=NaN;
let $nullish6090:f64=NaN;
let $nullish6091:f64=NaN;
let $nullish6092:f64=NaN;
let $nullish6093:f64=NaN;
let $nullish6094:f64=NaN;
let scene_hd_977:f64=NaN;
let scene_rd_975:f64=NaN;
let scene_sp_998:f64=NaN;
let scene_pk_940:f64=NaN;
let scene_pr_938:f64=NaN;
let scene_p_936:Writer=changetype<Writer>(0);
let scene_tau_786:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_thin_784:f64=NaN;
let scene_H_783:f64=NaN;
let scene_emit_767:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_once_758:((a0:string,a1:f64)=>Set<string>)=changetype<((a0:string,a1:f64)=>Set<string>)>(0);
let scene_done_756:Set<string>=changetype<Set<string>>(0);
let scene_spurt_742:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_head_735:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_top_728:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_drops_713:Record712=changetype<Record712>(0);
let scene_poolK_706:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_poolR_699:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_697:f64=NaN;
let scene_V0_695:f64=NaN;
let scene_pops_693:Array<Record3854>=changetype<Array<Record3854>>(0);
let scene_plinks_691:Array<Record2869>=changetype<Array<Record2869>>(0);
let scene_rings_689:shared_Class466=changetype<shared_Class466>(0);
let scene_lights_687:Lights=changetype<Lights>(0);
let scene_mist_685:shared_Class571=changetype<shared_Class571>(0);
let scene_ps_683:Particles=changetype<Particles>(0);
let scene_S_681:f64=NaN;
let scene_HMAX_679:f64=NaN;
let scene_R_677:Rng=changetype<Rng>(0);
let scene_C_675:Array<f64>=changetype<Array<f64>>(0);
let shared_a_630:f64=NaN;
let shared_sy_542:f64=NaN;
let shared_seed_540:f64=NaN;
let shared_t_539:f64=NaN;
let shared_C_538:Array<f64>=changetype<Array<f64>>(0);
let shared_k_537:f64=NaN;
let shared_ry_536:f64=NaN;
let shared_rx_535:f64=NaN;
let shared_cy_534:f64=NaN;
let shared_cx_533:f64=NaN;
let shared_C_327:Array<f64>=changetype<Array<f64>>(0);
let shared_s_326:f64=NaN;
function shared_bead_304(shared_p_321:Writer=changetype<Writer>(0),shared_x_322:f64=NaN,shared_y_323:f64=NaN,shared_vx_324:f64=NaN,shared_vy_325:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_328:f64=1.0):void{shared_s_326=$arg5;shared_C_327=$arg6;let shared_sp_330:f64=($logical6012=hypot(shared_vx_324,shared_vy_325),truth($logical6012)?$logical6012:1.0);let shared_ux_332:f64=(shared_vx_324 / shared_sp_330);let shared_uy_334:f64=(shared_vy_325 / shared_sp_330);let shared_tail_336:f64=Math.min(5.0,(shared_sp_330 * 0.011));
if((shared_tail_336 >= f64(1.0)))shared_p_321.lineFn((shared_x_322 - (shared_ux_332 * ((shared_tail_336 + 1.0)))),(shared_y_323 - (shared_uy_334 * ((shared_tail_336 + 1.0)))),(shared_x_322 - (shared_ux_332 * 1.2)),(shared_y_323 - (shared_uy_334 * 1.2)),shared_fn340,shared_a_328);
if((shared_s_326 >= f64(3.0))){shared_p_321.circle(shared_x_322,shared_y_323,1.75,shared_C_327[i32(4.0)],shared_a_328);
shared_p_321.circle((shared_x_322 - 0.25),(shared_y_323 - 0.25),1.15,shared_C_327[i32(6.0)],shared_a_328);
shared_p_321.dot((shared_x_322 - 0.7),(shared_y_323 - 0.7),WHITE,shared_a_328);}else if((shared_s_326 >= f64(2.0))){let shared_X_343:f64=Math.floor(shared_x_322);let shared_Y_345:f64=Math.floor(shared_y_323);
shared_p_321.dot(shared_X_343,shared_Y_345,WHITE,shared_a_328);
shared_p_321.dot((shared_X_343 + 1.0),shared_Y_345,shared_C_327[i32(6.0)],shared_a_328);
shared_p_321.dot(shared_X_343,(shared_Y_345 + 1.0),shared_C_327[i32(5.0)],shared_a_328);
shared_p_321.dot((shared_X_343 + 1.0),(shared_Y_345 + 1.0),shared_C_327[i32(4.0)],shared_a_328);}else shared_p_321.dot(shared_x_322,shared_y_323,((shared_sp_330 > f64(160.0))?shared_C_327[i32(6.0)]:shared_C_327[i32(5.0)]),shared_a_328);}
function shared_fn340(shared_u_341:f64=NaN):f64{return (((shared_u_341 < f64(0.45))?shared_C_327[i32(3.0)]:((shared_s_326 > f64(1.0))?shared_C_327[i32(5.0)]:shared_C_327[i32(4.0)])));
return NaN;}
function shared_ring_306(shared_p_412:Writer=changetype<Writer>(0),shared_cx_413:f64=NaN,shared_cy_414:f64=NaN,shared_r_415:f64=NaN,shared_sy_416:f64=NaN,shared_k_417:f64=NaN,shared_C_418:Array<f64>=changetype<Array<f64>>(0),$arg7:Record408=$object6013()):void{const $bind6014:Record408=$arg7;let shared_n_420:f64=(isNaN($bind6014.v_n)?2.0:$bind6014.v_n);let shared_gap_422:f64=(isNaN($bind6014.v_gap)?3.0:$bind6014.v_gap);let shared_half_424:f64=(isNaN($bind6014.v_half)?0.0:$bind6014.v_half);let shared_hot_426:bool=$bind6014.v_hot;let shared_glint_428:f64=(isNaN($bind6014.v_glint)?0.0:$bind6014.v_glint);let shared_seed_430:f64=(isNaN($bind6014.v_seed)?0.0:$bind6014.v_seed);let shared_wob_432:f64=(isNaN($bind6014.v_wob)?0.0:$bind6014.v_wob);if(($logical6015=(shared_k_417 <= f64(0.02)),$logical6015?true:(shared_r_415 < f64(0.5))))return;
{let shared_j_434:f64=0.0;for(;(shared_j_434 < f64(shared_n_420));shared_j_434++){let shared_rr_436:f64=(shared_r_415 - (shared_j_434 * shared_gap_422));
if((shared_rr_436 < f64(0.6)))break;
let shared_kj_438:f64=(shared_k_417 * ((1.0 - (shared_j_434 * 0.42))));let shared_m_440:f64=Math.max(6.0,Math.ceil(((shared_rr_436 * TAU) * 1.3)));let shared_need_442:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_438 * 1.25))));
{let shared_i_444:f64=0.0;for(;(shared_i_444 < f64(shared_m_440));shared_i_444++){let shared_a_446:f64=(((shared_i_444 / shared_m_440)) * TAU);let shared_s_448:f64=sin(shared_a_446);let shared_near_450:bool=(shared_s_448 > f64(0.0));
if(($logical6018=(($logical6016=(shared_half_424 > f64(0.0)),$logical6016?!(shared_near_450):false)),$logical6018?true:(($logical6017=(shared_half_424 < f64(0.0)),$logical6017?shared_near_450:false))))continue;
if((((noise((((shared_a_446 * 4.7) + (shared_seed_430 * 13.1)) + (shared_j_434 * 5.3)),shared_seed_430) * 0.65) + (noise(((shared_a_446 * 11.3) + (shared_seed_430 * 7.7)),(shared_seed_430 + 3.0)) * 0.35)) < f64(shared_need_442)))continue;
let shared_lit_452:f64=((shared_kj_438 * ((shared_near_450?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_446)))));
let shared_c_454:f64=(($logical6020=($logical6019=shared_hot_426,$logical6019?shared_near_450:false),$logical6020?(shared_j_434 == 0.0):false)?WHITE:shared_C_418[i32(((shared_lit_452 > f64(0.7))?6.0:((shared_lit_452 > f64(0.38))?5.0:4.0)))]);let shared_ra_456:f64=(truth(shared_wob_432)?(shared_rr_436 + (shared_wob_432 * noise((((shared_a_446 * 2.6) + (shared_seed_430 * 1.9)) + shared_j_434),(shared_seed_430 + 11.0)))):shared_rr_436);
let shared_x_458:f64=(shared_cx_413 + (cos(shared_a_446) * shared_ra_456));let shared_y_460:f64=(shared_cy_414 + ((shared_s_448 * shared_ra_456) * shared_sy_416));
shared_p_412.dot(shared_x_458,shared_y_460,shared_c_454);
if((shared_j_434 == 0.0))shared_p_412.light(shared_x_458,shared_y_460,shared_C_418[i32(4.0)],(0.3 * shared_lit_452));}}}}
if(($logical6021=(shared_glint_428 > f64(0.0)),$logical6021?(shared_half_424 >= f64(0.0)):false)){let shared_x_462:f64=(shared_cx_413 + (cos(2.05) * shared_r_415));let shared_y_464:f64=(shared_cy_414 + ((sin(2.05) * shared_r_415) * shared_sy_416));
shared_p_412.px(shared_x_462,shared_y_464,WHITE);
shared_p_412.glow(shared_x_462,shared_y_464,(3.0 + (shared_glint_428 * 2.0)),shared_C_418[i32(5.0)],(0.35 * shared_glint_428));}}
function shared_lace_308(shared_p_532:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),$arg7:f64=NaN,$arg8:f64=0.0):void{shared_cx_533=$arg1;shared_cy_534=$arg2;shared_rx_535=$arg3;shared_ry_536=$arg4;shared_k_537=$arg5;shared_C_538=$arg6;shared_t_539=$arg7;shared_seed_540=$arg8;if(($logical6022=(shared_k_537 <= f64(0.01)),$logical6022?true:(shared_rx_535 < f64(1.0))))return;
shared_sy_542=(shared_ry_536 / shared_rx_535);
shared_p_532.shade((shared_cx_533 - shared_rx_535),(shared_cy_534 - shared_ry_536),(shared_cx_533 + shared_rx_535),(shared_cy_534 + shared_ry_536),shared_fn548);}
function shared_fn548(shared_x_549:f64=NaN,shared_y_550:f64=NaN,shared_o_551:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_553:f64=(((shared_x_549 - shared_cx_533)) / shared_rx_535);let shared_dy_555:f64=(((shared_y_550 - shared_cy_534)) / shared_ry_536);let shared_d_557:f64=((shared_dx_553 * shared_dx_553) + (shared_dy_555 * shared_dy_555));
if((shared_d_557 > f64(1.0)))return NaN;
let shared_u_559:f64=(((shared_x_549 - shared_cx_533)) * 0.36);let shared_v_561:f64=(((((shared_y_550 - shared_cy_534)) / shared_sy_542)) * 0.36);
let shared_n_563:f64=noise2((shared_u_559 + (shared_seed_540 * 7.13)),(shared_v_561 - (shared_t_539 * 0.35)),shared_seed_540);let shared_m_565:f64=noise2(((shared_u_559 * 2.2) - (shared_t_539 * 0.3)),((shared_v_561 * 2.2) + (shared_seed_540 * 3.1)),(shared_seed_540 + 9.0));
let shared_net_567:f64=((1.0 - (Math.abs(shared_n_563) * 4.6)) + (shared_m_565 * 0.3));let shared_need_569:f64=(1.02 - (shared_k_537 * ((1.15 - (shared_d_557 * 0.9)))));
if((shared_net_567 < f64(shared_need_569)))return NaN;
(shared_o_551.c = ((shared_net_567 > f64((shared_need_569 + 0.4)))?WHITE:shared_C_538[i32(6.0)]));
return NaN;}
function shared_fn634(shared_d_635:f64=NaN,$arg1:f64=NaN):f64{return ((shared_a_630 * ((1.0 - (shared_d_635 * shared_d_635)))) * ((1.0 - (shared_d_635 * 0.5))));
return NaN;}
function shared_fn639(shared_d_640:f64=NaN,$arg1:f64=NaN):f64{return (((shared_a_630 * 0.25) * ((1.0 - shared_d_640))) * ((1.0 - shared_d_640)));
return NaN;}
function shared_billow_310(shared_p_649:Writer=changetype<Writer>(0),shared_x_650:f64=NaN,shared_y_651:f64=NaN,shared_r_652:f64=NaN,shared_C_653:Array<f64>=changetype<Array<f64>>(0),shared_a_654:f64=1.0):void{if((shared_r_652 < f64(0.9)))return shared_p_649.dot(shared_x_650,shared_y_651,shared_C_653[i32(6.0)],shared_a_654);
shared_p_649.circle((shared_x_650 + (shared_r_652 * 0.12)),(shared_y_651 + (shared_r_652 * 0.2)),shared_r_652,shared_C_653[i32(4.0)],shared_a_654);
shared_p_649.circle(shared_x_650,shared_y_651,(shared_r_652 * 0.84),shared_C_653[i32(6.0)],shared_a_654);
if((shared_r_652 > f64(1.6)))shared_p_649.circle((shared_x_650 - (shared_r_652 * 0.3)),(shared_y_651 - (shared_r_652 * 0.32)),(shared_r_652 * 0.46),WHITE,shared_a_654);}
function scene_create_656(scene_o_673:Record1040=changetype<Record1040>(0)):Record3790{scene_C_675=fit(scene_o_673.v_palette,8.0);scene_R_677=new Rng(scene_o_673.v_seed);scene_HMAX_679=scene_o_673.v_height;scene_S_681=scene_o_673.v_seed;
scene_ps_683=new Particles(scene_R_677,null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0);scene_mist_685=new shared_Class571();scene_lights_687=new Lights();scene_rings_689=new shared_Class466($object6024(scene_SY_658));
scene_plinks_691=[];scene_pops_693=[];
scene_V0_695=Math.sqrt(((2.0 * scene_G_660) * scene_HMAX_679));
scene_t_697=0.0;
scene_poolR_699=scene_fn703;
scene_poolK_706=scene_fn710;
scene_drops_713=new Record712($object6025(scene_SY_658,scene_G_660,scene_fn717));
scene_top_728=scene_fn732;
scene_head_735=scene_fn739;
scene_spurt_742=scene_fn746;
scene_done_756=new Set<string>();scene_once_758=scene_fn763;
scene_emit_767=scene_fn772;
scene_column_776
scene_foamHead_824
return $object6026(scene_fn872,scene_fn935,scene_fn958);
return changetype<Record3790>(0);}
function scene_fn703(scene_tt_704:f64=NaN):f64{return ((((12.0 + (7.0 * smooth(0.0,1.0,scene_tt_704))) + (15.0 * ease_outCubic(clamp((((scene_tt_704 - scene_ERUPT_662)) / 1.2)))))) * ((1.0 - (0.25 * smooth(scene_GONE_666,4.6,scene_tt_704)))));
return NaN;}
function scene_fn710(scene_tt_711:f64=NaN):f64{return (smooth(0.0,0.2,scene_tt_711) * ((1.0 - smooth(4.0,4.85,scene_tt_711))));
return NaN;}
function scene_fn717(scene_d_718:Record2921=changetype<Record2921>(0)):void{let scene_inPool_720:bool=(hypot(scene_d_718.v_x,scene_d_718.v_z) < f64(scene_poolR_699(scene_t_697)));
scene_rings_689.add(scene_d_718.v_x,scene_d_718.v_z,0.6,(((scene_inPool_720?2.5:1.5)) + (scene_d_718.v_s * 1.6)),(0.32 + (scene_d_718.v_s * 0.1)),$object6027(1.0,(scene_inPool_720?0.95:0.7),0.05));
scene_plinks_691.push($object6028(scene_d_718.v_x,(scene_d_718.v_z * scene_SY_658),scene_d_718.v_s,0.0));
if(($logical6030=(scene_d_718.v_s > f64(1.0)),$logical6030?!(scene_d_718.v_small):false)){let scene_i_722:f64=0.0;for(;(scene_i_722 < f64(2.0));scene_i_722++){let scene_a_724:f64=scene_R_677.range(0.0,TAU);let scene_v_726:f64=scene_R_677.range(8.0,28.0);
scene_drops_713.add($object6031(scene_d_718.v_x,scene_d_718.v_z,0.5,(cos(scene_a_724) * scene_v_726),(sin(scene_a_724) * scene_v_726),scene_R_677.range(45.0,95.0),1.0,true,1.0));}}}
function scene_fn732(scene_tt_733:f64=NaN):f64{if(($logical6032=(scene_tt_733 < f64(scene_ERUPT_662)),$logical6032?true:(scene_tt_733 > f64(scene_GONE_666))))return 0.0;
return (((scene_HMAX_679 * ease_outCubic(clamp((((scene_tt_733 - scene_ERUPT_662)) / 0.3)))) * ((0.93 + (0.07 * noise((scene_tt_733 * 2.2),scene_S_681))))) * ((1.0 - ease_inQuad(clamp((((scene_tt_733 - scene_FALL_664)) / ((scene_GONE_666 - scene_FALL_664))))))));
return NaN;}
function scene_fn739(scene_tt_740:f64=NaN):f64{return (smooth((scene_ERUPT_662 + 0.08),(scene_ERUPT_662 + 0.3),scene_tt_740) * ((1.0 - smooth((scene_FALL_664 + 0.1),(scene_FALL_664 + 0.45),scene_tt_740))));
return NaN;}
function scene_fn746(scene_tt_747:f64=NaN):f64{let scene_h_749:f64=0.0;
{const $items6033=scene_SPURTS_668;for(let $i6034:i32=0;$i6034<$items6033.length;$i6034++){const $bind6035:Array<f64>=$items6033[$i6034];let scene_s0_752:f64=$bind6035[0];let scene_hs_754:f64=$bind6035[1];(scene_h_749 = Math.max(scene_h_749,(scene_hs_754 * sin((Math.PI * clamp((((scene_tt_747 - scene_s0_752)) / 0.2)))))));}}
return scene_h_749;
return NaN;}
function scene_fn763(scene_key_764:string="",scene_at_765:f64=NaN):Set<string>{return ($logical6039=($logical6037=!(scene_done_756.has(scene_key_764)),$logical6037?(scene_t_697 >= f64(scene_at_765)):false),$logical6039?scene_done_756.add(scene_key_764):changetype<Set<string>>(0));
return changetype<Set<string>>(0);}
function scene_fn772(scene_rate_773:f64=NaN,scene_dt_774:f64=NaN):bool{return scene_R_677.chance(Math.min(1.0,(scene_rate_773 * scene_dt_774)));
return false;}
function scene_column_776(scene_p_782:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN):void{scene_H_783=$arg1;scene_thin_784=$arg2;if((scene_H_783 < f64(1.0)))return;
scene_tau_786=scene_fn790;
scene_p_782.shade(-(22.0),(-(scene_H_783) - 2.0),22.0,0.0,scene_fn797);
scene_p_782.glowLine(0.0,0.0,0.0,-(scene_H_783),(16.0 + (8.0 * scene_thin_784)),scene_C_675[i32(5.0)],(0.12 * scene_thin_784));}
function scene_fn790(scene_h_791:f64=NaN):f64{return (((scene_V0_695 - Math.sqrt(Math.max(0.0,((scene_V0_695 * scene_V0_695) - ((2.0 * scene_G_660) * Math.min(scene_h_791,(scene_HMAX_679 * 0.96)))))))) / scene_G_660);
return NaN;}
function scene_fn797(scene_x_798:f64=NaN,scene_y_799:f64=NaN,scene_out_800:PaintValue=changetype<PaintValue>(0)):f64{let scene_h_802:f64=-(scene_y_799);let scene_v_804:f64=(scene_h_802 / scene_H_783);let scene_sway_806:f64=((noise(((scene_t_697 * 1.6) + (scene_h_802 * 0.025)),(scene_S_681 + 5.0)) * 2.5) * scene_v_804);
let scene_rag_808:f64=(noise2(((scene_h_802 * 0.2) - (scene_t_697 * 11.0)),((scene_x_798 < f64(scene_sway_806))?3.0:7.0),(scene_S_681 + 6.0)) * ((0.5 + (1.8 * scene_v_804))));
let scene_w_810:f64=((((3.6 + (7.5 * pow(scene_v_804,1.8)))) * scene_thin_784) + scene_rag_808);let scene_q_812:f64=(((scene_x_798 - scene_sway_806)) / Math.max(1.0,scene_w_810));let scene_aq_814:f64=Math.abs(scene_q_812);
if((scene_aq_814 > f64(1.0)))return NaN;
let scene_X_816:f64=Math.floor(scene_x_798);let scene_streak_818:f64=noise2(((scene_X_816 * 1.618) + 0.3),(((scene_tau_786(scene_h_802) - scene_t_697)) * 14.0),scene_S_681);let scene_body_820:f64=noise2((Math.floor((((scene_x_798 + 40.0)) / 2.0)) * 2.3),(((scene_tau_786(scene_h_802) - scene_t_697)) * 5.0),(scene_S_681 + 1.0));
let scene_lvl_822:f64=((scene_aq_814 < f64(0.42))?0.0:((scene_aq_814 < f64(0.7))?1.0:((scene_aq_814 < f64(0.9))?2.0:3.0)));
if((scene_q_812 > f64(0.38)))scene_lvl_822++;
if((scene_streak_818 > f64(0.28)))scene_lvl_822--;
if((scene_body_820 < f64(-(0.4))))scene_lvl_822++;
(scene_out_800.c = [WHITE,scene_C_675[i32(6.0)],scene_C_675[i32(5.0)],scene_C_675[i32(4.0)],scene_C_675[i32(3.0)]][i32(clamp(scene_lvl_822,0.0,4.0))]);
return NaN;}
function scene_foamHead_824(scene_p_831:Writer=changetype<Writer>(0),scene_H_832:f64=NaN,scene_k_833:f64=NaN,scene_back_834:bool=false):void{if(($logical6040=(scene_k_833 <= f64(0.01)),$logical6040?true:(scene_H_832 < f64(4.0))))return;
if(scene_back_834){{let scene_i_836:f64=0.0;for(;(scene_i_836 < f64(16.0));scene_i_836++){let scene_side_838:f64=(truth((scene_i_836 % 2.0))?1.0:-(1.0));let scene_x0_840:f64=((scene_side_838 * ((5.0 + (9.0 * rand(scene_i_836,(scene_S_681 + 20.0)))))) * scene_k_833);let scene_len_842:f64=(((14.0 + (26.0 * rand(scene_i_836,(scene_S_681 + 21.0))))) * scene_k_833);let scene_speed_844:f64=(70.0 + (50.0 * rand(scene_i_836,(scene_S_681 + 22.0))));
{let scene_j_846:f64=0.0;for(;(scene_j_846 < f64(3.0));scene_j_846++){let scene_f_848:f64=((((((scene_t_697 * scene_speed_844) / scene_len_842) + (scene_j_846 / 3.0)) + rand(scene_i_836,(scene_S_681 + 23.0)))) % 1.0);let scene_y0_850:f64=((-(scene_H_832) + 2.0) + (scene_f_848 * scene_len_842));let scene_x_852:f64=(scene_x0_840 + (((scene_side_838 * scene_f_848) * scene_f_848) * 6.0));let scene_L_854:f64=(1.0 + (((4.0 * scene_f_848) * ((1.0 - scene_f_848))) * 2.0));
if((scene_f_848 < f64(0.85)))scene_p_831.line(scene_x_852,scene_y0_850,(scene_x_852 + (scene_side_838 * 0.6)),(scene_y0_850 + scene_L_854),((scene_f_848 < f64(0.4))?scene_C_675[i32(6.0)]:((scene_f_848 < f64(0.7))?scene_C_675[i32(5.0)]:scene_C_675[i32(4.0)])));}}}}}
{let scene_i_856:f64=0.0;for(;(scene_i_856 < f64(12.0));scene_i_856++){let scene_a_858:f64=((((scene_i_856 / 12.0)) * TAU) + (scene_t_697 * ((truth((scene_i_856 % 2.0))?1.3:-(1.1)))));let scene_z_860:f64=sin(scene_a_858);
if(((scene_z_860 < f64(0.0)) != scene_back_834))continue;
let scene_rho_862:f64=(((3.0 + (7.0 * rand(scene_i_856,scene_S_681)))) * scene_k_833);let scene_x_864:f64=(((cos(scene_a_858) * scene_rho_862) * 1.25) + (noise(((scene_t_697 * 3.0) + scene_i_856),(scene_S_681 + 8.0)) * 2.5));
let scene_y_866:f64=((((-(scene_H_832) + ((scene_z_860 * scene_rho_862) * 0.45)) + (((scene_rho_862 / 10.0)) * 4.0)) - (4.0 * ((1.0 - (scene_rho_862 / ((10.0 * scene_k_833))))))) + (noise((((scene_t_697 * 3.0) + scene_i_856) + 50.0),(scene_S_681 + 9.0)) * 2.5));let scene_r_868:f64=((((2.0 + (2.6 * rand(scene_i_856,(scene_S_681 + 2.0)))) + (0.7 * sin(((scene_t_697 * 7.0) + scene_i_856))))) * scene_k_833);
if(scene_back_834)shared_billow_310(scene_p_831,scene_x_864,scene_y_866,scene_r_868,[scene_C_675[i32(0.0)],scene_C_675[i32(1.0)],scene_C_675[i32(2.0)],scene_C_675[i32(3.0)],scene_C_675[i32(3.0)],scene_C_675[i32(4.0)],scene_C_675[i32(5.0)],scene_C_675[i32(5.0)]],1.0);else {scene_p_831.circle((scene_x_864 + (scene_r_868 * 0.15)),(scene_y_866 + (scene_r_868 * 0.25)),scene_r_868,scene_C_675[i32(4.0)]);
scene_p_831.circle(scene_x_864,scene_y_866,(scene_r_868 * 0.82),((scene_rho_862 > f64((6.0 * scene_k_833)))?scene_C_675[i32(5.0)]:scene_C_675[i32(6.0)]));
scene_p_831.circle((scene_x_864 - (scene_r_868 * 0.25)),(scene_y_866 - (scene_r_868 * 0.3)),(scene_r_868 * 0.5),WHITE);}}}
if(!(scene_back_834))scene_p_831.glow(0.0,(-(scene_H_832) - 2.0),38.0,scene_C_675[i32(5.0)],(0.34 * scene_k_833));}
function scene_fn872(scene_dt_873:f64=NaN):void{(scene_t_697 += scene_dt_873);
let scene_H_875:f64=scene_top_728(scene_t_697);let scene_hk_877:f64=scene_head_735(scene_t_697);let scene_k_879:f64=(scene_t_697 / scene_ERUPT_662);
if(($logical6041=(scene_t_697 < f64(scene_ERUPT_662)),$logical6041?scene_emit_767((1.5 + ((9.0 * scene_k_879) * scene_k_879)),scene_dt_873):false)){let scene_a_881:f64=scene_R_677.range(0.0,TAU);let scene_r_883:f64=scene_R_677.range(0.0,7.0);let scene_x_885:f64=(cos(scene_a_881) * scene_r_883);let scene_z_887:f64=(sin(scene_a_881) * scene_r_883);
scene_pops_693.push($object6042(scene_x_885,((scene_z_887 * scene_SY_658) - scene_R_677.range(1.0,3.0)),0.0,scene_R_677.range(1.0,2.0)));
scene_rings_689.add(scene_x_885,scene_z_887,1.0,scene_R_677.range(5.0,9.0),0.55,$object6044(1.0,0.85));
{let scene_i_889:f64=0.0;for(;(scene_i_889 < f64(scene_R_677.int(1.0,3.0)));scene_i_889++)scene_drops_713.add($object6045(scene_x_885,scene_z_887,2.0,scene_R_677.range(-(25.0),25.0),scene_R_677.range(-(15.0),15.0),scene_R_677.range(50.0,120.0),1.0,true,1.0));}}
if(($logical6046=(scene_t_697 < f64(scene_ERUPT_662)),$logical6046?scene_emit_767((3.0 + (7.0 * scene_k_879)),scene_dt_873):false))scene_mist_685.add(scene_R_677.range(-(8.0),8.0),-(scene_R_677.range(1.0,5.0)),scene_R_677.range(-(10.0),10.0),-(scene_R_677.range(6.0,18.0)),2.0,scene_R_677.range(5.0,9.0),scene_R_677.range(0.9,1.5),scene_C_675[i32(6.0)],0.22,0.0);
{const $items6047=scene_SPURTS_668;for(let $i6048:i32=0;$i6048<$items6047.length;$i6048++){const $bind6049:Array<f64>=$items6047[$i6048];let scene_s0_892:f64=$bind6049[0];let scene_hs_894:f64=$bind6049[1];if((scene_once_758(("spurt"+jsString(scene_s0_892)),(scene_s0_892 + 0.08))!=null)){let scene_i_896:f64=0.0;for(;(scene_i_896 < f64((3.0 + round((scene_hs_894 / 4.0)))));scene_i_896++){let scene_a_898:f64=scene_R_677.range(0.0,TAU);let scene_v_900:f64=scene_R_677.range(10.0,40.0);
scene_drops_713.add($object6050(0.0,0.0,(scene_hs_894 * 0.8),(cos(scene_a_898) * scene_v_900),(sin(scene_a_898) * scene_v_900),scene_R_677.range(20.0,90.0),(scene_R_677.chance(0.3)?2.0:1.0)));}}}}
if((scene_once_758("erupt",scene_ERUPT_662)!=null)){scene_lights_687.add(0.0,-(26.0),64.0,scene_C_675[i32(5.0)],0.85,0.6);
scene_lights_687.add(0.0,-(4.0),28.0,WHITE,0.75,0.1);
scene_rings_689.add(0.0,0.0,6.0,40.0,1.2,$object6051(2.0,3.0,1.2,0.12,1.0));
{let scene_i_902:f64=0.0;for(;(scene_i_902 < f64(44.0));scene_i_902++){let scene_a_904:f64=scene_R_677.range(0.0,TAU);let scene_v_906:f64=scene_R_677.range(30.0,120.0);
scene_drops_713.add($object6052((cos(scene_a_904) * 3.0),(sin(scene_a_904) * 3.0),scene_R_677.range(2.0,10.0),(cos(scene_a_904) * scene_v_906),(sin(scene_a_904) * scene_v_906),scene_R_677.range(180.0,400.0),(scene_R_677.chance(0.15)?3.0:(scene_R_677.chance(0.35)?2.0:1.0)),scene_R_677.range(0.0,0.12)));}}
{let scene_i_908:f64=0.0;for(;(scene_i_908 < f64(12.0));scene_i_908++){let scene_s_910:f64=(truth((scene_i_908 % 2.0))?1.0:-(1.0));
scene_mist_685.add((scene_s_910 * scene_R_677.range(3.0,9.0)),-(scene_R_677.range(1.0,6.0)),(scene_s_910 * scene_R_677.range(30.0,80.0)),-(scene_R_677.range(4.0,18.0)),3.0,scene_R_677.range(9.0,14.0),scene_R_677.range(1.2,1.9),(scene_R_677.chance(0.5)?scene_C_675[i32(6.0)]:WHITE),0.3,scene_R_677.range(0.0,0.15));}}
{let scene_i_912:f64=0.0;for(;(scene_i_912 < f64(14.0));scene_i_912++)scene_ps_683.spawn(6.0,scene_R_677.range(-(16.0),16.0),-(scene_R_677.range(8.0,80.0)),scene_R_677.range(-(10.0),10.0),-(6.0),scene_R_677.range(0.3,0.7),(scene_R_677.chance(0.5)?WHITE:scene_C_675[i32(6.0)]),scene_R_677.range(1.0,2.6),scene_R_677.range(0.05,0.5));}}
if((scene_hk_877 > f64(0.0))){if(scene_emit_767((60.0 * scene_hk_877),scene_dt_873)){let scene_a_914:f64=scene_R_677.range(0.0,TAU);let scene_v_916:f64=scene_R_677.range(10.0,60.0);
scene_drops_713.add($object6053(scene_R_677.range(-(9.0),9.0),scene_R_677.range(-(4.0),4.0),(scene_H_875 + scene_R_677.range(-(8.0),3.0)),(cos(scene_a_914) * scene_v_916),(sin(scene_a_914) * scene_v_916),scene_R_677.range(-(40.0),60.0),(scene_R_677.chance(0.08)?3.0:(scene_R_677.chance(0.3)?2.0:1.0))));}
if(scene_emit_767((9.0 * scene_hk_877),scene_dt_873))scene_mist_685.add(scene_R_677.range(-(8.0),8.0),(-(scene_H_875) + scene_R_677.range(-(6.0),2.0)),scene_R_677.range(-(34.0),34.0),-(scene_R_677.range(14.0,34.0)),3.0,scene_R_677.range(8.0,13.0),scene_R_677.range(0.9,1.4),(scene_R_677.chance(0.6)?scene_C_675[i32(6.0)]:WHITE),0.2,0.0);
if(scene_emit_767((5.0 * scene_hk_877),scene_dt_873))scene_mist_685.add((scene_R_677.sign() * scene_R_677.range(3.0,9.0)),-(scene_R_677.range(1.0,6.0)),(scene_R_677.sign() * scene_R_677.range(20.0,50.0)),-(scene_R_677.range(2.0,10.0)),3.0,scene_R_677.range(8.0,12.0),scene_R_677.range(1.0,1.6),scene_C_675[i32(6.0)],0.22,0.0);
if(scene_emit_767((40.0 * scene_hk_877),scene_dt_873)){let scene_s_918:f64=scene_R_677.sign();let scene_hh_920:f64=scene_R_677.range(8.0,(scene_H_875 * 0.95));
scene_ps_683.spawn(3.0,(scene_s_918 * ((3.0 + (6.0 * pow((scene_hh_920 / scene_H_875),1.8))))),-(scene_hh_920),(scene_s_918 * scene_R_677.range(10.0,45.0)),scene_R_677.range(-(20.0),10.0),scene_R_677.range(0.6,1.2),(scene_R_677.chance(0.5)?WHITE:scene_C_675[i32(6.0)]),scene_R_677.range(0.6,1.3));}
if(scene_emit_767((4.0 * scene_hk_877),scene_dt_873))scene_rings_689.add(scene_R_677.range(-(2.0),2.0),scene_R_677.range(-(2.0),2.0),4.0,(scene_poolR_699(scene_t_697) * scene_R_677.range(0.7,1.0)),0.9,$object6054(1.0,0.8));
if(scene_emit_767((7.0 * scene_hk_877),scene_dt_873))scene_ps_683.spawn(6.0,scene_R_677.range(-(14.0),14.0),-(scene_R_677.range(10.0,(scene_H_875 + 8.0))),scene_R_677.range(-(6.0),6.0),-(4.0),scene_R_677.range(0.25,0.55),(scene_R_677.chance(0.4)?WHITE:scene_C_675[i32(6.0)]),scene_R_677.range(0.8,2.2),0.0);}
if((scene_once_758("collapse",(scene_FALL_664 + 0.12))!=null)){{let scene_i_922:f64=0.0;for(;(scene_i_922 < f64(40.0));scene_i_922++){let scene_a_924:f64=scene_R_677.range(0.0,TAU);let scene_v_926:f64=scene_R_677.range(15.0,80.0);
scene_drops_713.add($object6055(scene_R_677.range(-(6.0),6.0),scene_R_677.range(-(3.0),3.0),(scene_top_728(scene_t_697) + scene_R_677.range(-(8.0),4.0)),(cos(scene_a_924) * scene_v_926),(sin(scene_a_924) * scene_v_926),scene_R_677.range(-(40.0),60.0),(scene_R_677.chance(0.12)?3.0:(scene_R_677.chance(0.35)?2.0:1.0)),scene_R_677.range(0.0,0.25)));}}
{let scene_i_928:f64=0.0;for(;(scene_i_928 < f64(6.0));scene_i_928++)scene_mist_685.add(scene_R_677.range(-(8.0),8.0),(-(scene_top_728(scene_t_697)) + scene_R_677.range(-(6.0),6.0)),scene_R_677.range(-(34.0),34.0),-(scene_R_677.range(10.0,26.0)),4.0,scene_R_677.range(9.0,13.0),scene_R_677.range(0.8,1.2),scene_C_675[i32(6.0)],0.18,0.0);}}
{let scene_i_930:f64=(scene_pops_693.length - 1.0);for(;(scene_i_930 >= f64(0.0));scene_i_930--)if((((scene_pops_693[i32(scene_i_930)].v_age += scene_dt_873)) > f64(0.12)))scene_pops_693.splice(i32(scene_i_930),i32(1.0));}
{let scene_i_932:f64=(scene_plinks_691.length - 1.0);for(;(scene_i_932 >= f64(0.0));scene_i_932--)if((((scene_plinks_691[i32(scene_i_932)].v_age += scene_dt_873)) > f64(0.14)))scene_plinks_691.splice(i32(scene_i_932),i32(1.0));}
scene_drops_713.update(scene_dt_873);
scene_rings_689.update(scene_dt_873);
scene_mist_685.update(scene_dt_873);
scene_ps_683.update(scene_dt_873);
scene_lights_687.update(scene_dt_873);}
function scene_fn935($arg0:Writer=changetype<Writer>(0)):void{scene_p_936=$arg0;scene_pr_938=scene_poolR_699(scene_t_697);scene_pk_940=scene_poolK_706(scene_t_697);
if((scene_pk_940 > f64(0.0)))scene_p_936.each(-(scene_pr_938),(-(scene_pr_938) * scene_SY_658),scene_pr_938,(scene_pr_938 * scene_SY_658),scene_fn947);
scene_rings_689.draw(scene_p_936,scene_C_675,-(1.0));
let scene_u_955:f64=(((scene_t_697 - scene_ERUPT_662)) / 0.4);
if(($logical6056=(scene_u_955 > f64(0.0)),$logical6056?(scene_u_955 < f64(1.0)):false))shared_ring_306(scene_p_936,0.0,0.5,(6.0 + (42.0 * ease_outCubic(scene_u_955))),scene_SY_658,(1.5 * ((1.0 - scene_u_955))),scene_C_675,$object6057(3.0,(1.6 + (2.0 * scene_u_955)),-(1.0),(scene_u_955 < f64(0.3)),9.0));
scene_foamHead_824(scene_p_936,scene_top_728(scene_t_697),scene_head_735(scene_t_697),true);
scene_drops_713.draw(scene_p_936,scene_C_675,"back");}
function scene_fn947(scene_x_948:f64=NaN,scene_y_949:f64=NaN,scene_sx_950:f64=NaN,scene_sy_951:f64=NaN):void{let scene_d_953:f64=(pow(((scene_x_948 / scene_pr_938)),2.0) + pow(((scene_y_949 / ((scene_pr_938 * scene_SY_658)))),2.0));
if((scene_d_953 > f64(1.0)))return;
scene_p_936.blendPx(scene_sx_950,scene_sy_951,((scene_d_953 < f64(0.15))?scene_C_675[i32(2.0)]:scene_C_675[i32(1.0)]),((0.6 * scene_pk_940) * Math.min(1.0,(((1.0 - scene_d_953)) * 4.0))));
if(($logical6059=($logical6058=(scene_y_949 < f64(0.0)),$logical6058?(scene_d_953 > f64(0.78)):false),$logical6059?(scene_d_953 < f64(0.95)):false))scene_p_936.blendPx(scene_sx_950,scene_sy_951,scene_C_675[i32(4.0)],(0.7 * scene_pk_940));}
function scene_fn958(scene_p_959:Writer=changetype<Writer>(0)):void{let scene_H_961:f64=scene_top_728(scene_t_697);let scene_hk_963:f64=scene_head_735(scene_t_697);let scene_k_965:f64=clamp((scene_t_697 / scene_ERUPT_662));let scene_thin_967:f64=(smooth(scene_ERUPT_662,(scene_ERUPT_662 + 0.12),scene_t_697) * ((1.0 - (0.55 * smooth(scene_FALL_664,scene_GONE_666,scene_t_697)))));
scene_rings_689.draw(scene_p_959,scene_C_675,1.0);
let scene_u_969:f64=(((scene_t_697 - scene_ERUPT_662)) / 0.4);
if(($logical6060=(scene_u_969 > f64(0.0)),$logical6060?(scene_u_969 < f64(1.0)):false))shared_ring_306(scene_p_959,0.0,0.5,(6.0 + (42.0 * ease_outCubic(scene_u_969))),scene_SY_658,(1.5 * ((1.0 - scene_u_969))),scene_C_675,$object6061(3.0,(1.6 + (2.0 * scene_u_969)),1.0,(scene_u_969 < f64(0.3)),9.0));
let scene_fk_971:f64=(smooth(scene_ERUPT_662,(scene_ERUPT_662 + 0.3),scene_t_697) * ((1.0 - smooth((scene_GONE_666 - 0.3),4.4,scene_t_697))));
if((scene_fk_971 > f64(0.0)))shared_lace_308(scene_p_959,0.0,0.0,(8.0 + (10.0 * scene_fk_971)),((((8.0 + (10.0 * scene_fk_971))) * scene_SY_658) + 0.5),scene_fk_971,scene_C_675,scene_t_697,scene_S_681);
if((scene_t_697 < f64((scene_ERUPT_662 + 0.05)))){let scene_beat_973:f64=pow(Math.max(0.0,sin((scene_t_697 * ((8.0 + ((18.0 * scene_k_965) * scene_k_965)))))),3.0);scene_rd_975=((4.0 + (3.5 * scene_k_965)) + (1.5 * scene_beat_973));scene_hd_977=((1.5 + (3.0 * scene_k_965)) + (3.0 * scene_beat_973));
scene_p_959.shade((-(scene_rd_975) - 1.0),(-(scene_hd_977) - 1.0),(scene_rd_975 + 1.0),0.5,scene_fn983);
scene_p_959.px((-(scene_rd_975) * 0.35),(-(scene_hd_977) * 0.6),WHITE);
scene_p_959.glow(0.0,-(5.0),((16.0 + (16.0 * scene_k_965)) + (8.0 * scene_beat_973)),scene_C_675[i32(5.0)],((0.06 + (0.12 * scene_k_965)) + (0.12 * scene_beat_973)));}
scene_sp_998=scene_spurt_742(scene_t_697);
if(($logical6062=(scene_sp_998 > f64(1.0)),$logical6062?(scene_H_961 < f64(1.0)):false)){scene_p_959.shade(-(2.0),(-(scene_sp_998) - 1.0),2.0,0.0,scene_fn1004);
scene_p_959.circle(0.0,-(scene_sp_998),1.3,scene_C_675[i32(6.0)]);
scene_p_959.px(0.0,(-(scene_sp_998) - 1.0),WHITE);
scene_p_959.glowLine(0.0,0.0,0.0,-(scene_sp_998),8.0,scene_C_675[i32(5.0)],0.3);}
scene_column_776(scene_p_959,scene_H_961,scene_thin_967);
if(($logical6064=(scene_hk_963 > f64(0.0)),$logical6064?true:(($logical6063=(scene_H_961 > f64(1.0)),$logical6063?(scene_t_697 < f64(scene_GONE_666)):false)))){let scene_i_1011:f64=0.0;for(;(scene_i_1011 < f64(7.0));scene_i_1011++){let scene_a_1013:f64=((((scene_i_1011 / 7.0)) * TAU) + (scene_t_697 * 2.1));let scene_r_1015:f64=(4.0 + (2.0 * sin(((scene_t_697 * 5.0) + (scene_i_1011 * 1.7)))));let scene_x_1017:f64=((cos(scene_a_1013) * scene_r_1015) * 1.3);let scene_y_1019:f64=(((sin(scene_a_1013) * scene_r_1015) * scene_SY_658) - 2.0);
shared_billow_310(scene_p_959,scene_x_1017,scene_y_1019,(((1.6 + (1.2 * rand(scene_i_1011,(scene_S_681 + 4.0))))) * Math.max(scene_hk_963,(scene_thin_967 * 0.6))),scene_C_675,1.0);}}
scene_foamHead_824(scene_p_959,scene_H_961,scene_hk_963,false);
{const $items6065=scene_pops_693;for(let $i6066:i32=0;$i6066<$items6065.length;$i6066++){let scene_q_1021:Record3854=$items6065[$i6066];{let scene_g_1023:f64=(scene_q_1021.v_age / 0.12);
{const $items6067=[[1.0,0.0],[-(1.0),0.0],[0.7,-(0.7)],[-(0.7),-(0.7)],[0.0,-(1.0)]];for(let $i6068:i32=0;$i6068<$items6067.length;$i6068++){const $bind6069:Array<f64>=$items6067[$i6068];let scene_dx_1026:f64=$bind6069[0];let scene_dy_1028:f64=$bind6069[1];scene_p_959.dot((scene_q_1021.v_x + (scene_dx_1026 * ((scene_q_1021.v_r + (3.0 * scene_g_1023))))),(scene_q_1021.v_y + (scene_dy_1028 * ((scene_q_1021.v_r + (3.0 * scene_g_1023))))),scene_C_675[i32(6.0)],(1.0 - scene_g_1023));}}}}}
{const $items6070=scene_plinks_691;for(let $i6071:i32=0;$i6071<$items6070.length;$i6071++){let scene_q_1030:Record2869=$items6070[$i6071];{let scene_g_1032:f64=(scene_q_1030.v_age / 0.14);
if((scene_g_1032 < f64(0.5)))scene_p_959.px(scene_q_1030.v_x,scene_q_1030.v_y,WHITE);
if((scene_q_1030.v_s > f64(1.0)))scene_p_959.line(scene_q_1030.v_x,(scene_q_1030.v_y - 1.0),scene_q_1030.v_x,((scene_q_1030.v_y - 1.0) - (3.0 * ((1.0 - scene_g_1032)))),((scene_g_1032 < f64(0.4))?WHITE:scene_C_675[i32(6.0)]));
scene_p_959.glow(scene_q_1030.v_x,scene_q_1030.v_y,4.0,scene_C_675[i32(5.0)],(0.25 * ((1.0 - scene_g_1032))));}}}
scene_drops_713.draw(scene_p_959,scene_C_675,"front");
let scene_f_1034:f64=(((scene_t_697 - scene_ERUPT_662)) / 0.07);
if(($logical6072=(scene_f_1034 >= f64(0.0)),$logical6072?(scene_f_1034 < f64(1.0)):false)){scene_p_959.circle(0.0,-(4.0),(7.0 * ((1.0 - (scene_f_1034 * 0.4)))),WHITE);
scene_p_959.ellipseColor(0.0,0.0,12.0,2.6,scene_fn1038);}
scene_ps_683.draw();
scene_mist_685.draw(scene_p_959,scene_C_675[i32(5.0)]);
scene_lights_687.draw();
if((scene_H_961 > f64(1.0)))scene_p_959.glowLine(0.0,0.0,0.0,-(scene_H_961),26.0,scene_C_675[i32(4.0)],(0.2 * scene_thin_967));
scene_p_959.glow(0.0,-(2.0),46.0,scene_C_675[i32(4.0)],(0.24 * Math.max(scene_hk_963,((0.3 * scene_k_965) * (((scene_t_697 < f64(scene_ERUPT_662))?1.0:0.0))))));
scene_p_959.glow(0.0,2.0,60.0,scene_C_675[i32(3.0)],(0.12 * scene_poolK_706(scene_t_697)));}
function scene_fn983(scene_x_984:f64=NaN,scene_y_985:f64=NaN,scene_out_986:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_988:f64=(scene_x_984 / scene_rd_975);let scene_dy_990:f64=(scene_y_985 / scene_hd_977);let scene_d_992:f64=((scene_dx_988 * scene_dx_988) + (scene_dy_990 * scene_dy_990));
if(($logical6073=(scene_d_992 > f64(1.0)),$logical6073?true:(scene_y_985 > f64(0.5))))return NaN;
let scene_lit_994:f64=((-(scene_dx_988) * 0.7) - (scene_dy_990 * 0.7));let scene_rim_996:bool=(scene_d_992 > f64(0.68));
(scene_out_986.c = (scene_rim_996?(((scene_lit_994 > f64(0.3))?WHITE:((scene_lit_994 > f64(-(0.15)))?scene_C_675[i32(6.0)]:scene_C_675[i32(4.0)]))):((scene_lit_994 > f64(0.55))?scene_C_675[i32(6.0)]:((scene_lit_994 > f64(0.12))?scene_C_675[i32(5.0)]:((scene_lit_994 > f64(-(0.3)))?scene_C_675[i32(4.0)]:scene_C_675[i32(3.0)])))));
return NaN;}
function scene_fn1004(scene_x_1005:f64=NaN,scene_y_1006:f64=NaN,scene_out_1007:PaintValue=changetype<PaintValue>(0)):f64{let scene_q_1009:f64=(scene_x_1005 / ((1.0 + (0.8 * ((1.0 + (scene_y_1006 / scene_sp_998)))))));
if((Math.abs(scene_q_1009) > f64(1.0)))return NaN;
(scene_out_1007.c = ((scene_q_1009 < f64(-(0.3)))?scene_C_675[i32(6.0)]:((scene_q_1009 < f64(0.35))?WHITE:scene_C_675[i32(5.0)])));
return NaN;}
function scene_fn1038(scene_d_1039:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1039 < f64(0.6))?WHITE:scene_C_675[i32(6.0)]));
return NaN;}
let scene_SY_658:f64=0.22;let scene_G_660:f64=820.0;let scene_ERUPT_662:f64=1.15;let scene_FALL_664:f64=2.6;let scene_GONE_666:f64=3.3;
let scene_SPURTS_668:Array<Array<f64>>=[[0.46,7.0],[0.72,12.0],[0.92,9.0],[1.04,15.0],[(scene_GONE_666 + 0.15),15.0],[(scene_GONE_666 + 0.55),8.0]];
function $object6013():Record408{const r=new Record408();return r;}
function $object6023(a0:Rng):Record2707{const r=new Record2707();r.v_rng=a0;return r;}
function $object6024(a0:f64):Record2720{const r=new Record2720();r.v_sy=a0;return r;}
function $object6025(a0:f64,a1:f64,a2:((a0:Record2921)=>void)|null):Record2807{const r=new Record2807();r.v_sy=a0;r.v_g=a1;r.v_onLand=a2;return r;}
function $object6026(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3790{const r=new Record3790();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object6027(a0:f64,a1:f64,a2:f64):Record1894{const r=new Record1894();r.v_n=a0;r.v_k=a1;r.v_hot=a2;return r;}
function $object6028(a0:f64,a1:f64,a2:f64,a3:f64):Record2869{const r=new Record2869();r.v_x=a0;r.v_y=a1;r.v_s=a2;r.v_age=a3;return r;}
function $object6031(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:bool,a8:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_small=a7;r.v_life=a8;return r;}
function $object6042(a0:f64,a1:f64,a2:f64,a3:f64):Record3854{const r=new Record3854();r.v_x=a0;r.v_y=a1;r.v_age=a2;r.v_r=a3;return r;}
function $object6044(a0:f64,a1:f64):Record1894{const r=new Record1894();r.v_n=a0;r.v_k=a1;return r;}
function $object6045(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:bool,a8:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_small=a7;r.v_life=a8;return r;}
function $object6050(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object6051(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1894{const r=new Record1894();r.v_n=a0;r.v_gap=a1;r.v_k=a2;r.v_hot=a3;r.v_glint=a4;return r;}
function $object6052(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;return r;}
function $object6053(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object6054(a0:f64,a1:f64):Record1894{const r=new Record1894();r.v_n=a0;r.v_k=a1;return r;}
function $object6055(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;return r;}
function $object6057(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record408{const r=new Record408();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_seed=a4;return r;}
function $object6061(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record408{const r=new Record408();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_seed=a4;return r;}
function $object6075(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record2921,a9:f64,a10:f64):Record2921{const r=new Record2921();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;if(!isNaN(a8.v_x))r.v_x=a8.v_x;if(!isNaN(a8.v_z))r.v_z=a8.v_z;if(!isNaN(a8.v_h))r.v_h=a8.v_h;if(!isNaN(a8.v_vx))r.v_vx=a8.v_vx;if(!isNaN(a8.v_vz))r.v_vz=a8.v_vz;if(!isNaN(a8.v_vh))r.v_vh=a8.v_vh;if(!isNaN(a8.v_s))r.v_s=a8.v_s;if(true)r.v_small=a8.v_small;if(!isNaN(a8.v_life))r.v_life=a8.v_life;if(!isNaN(a8.v_delay))r.v_delay=a8.v_delay;if(!isNaN(a8.v_max))r.v_max=a8.v_max;r.v_life=a9;r.v_max=a10;return r;}
function $object6084():Record2807{const r=new Record2807();return r;}
function $object6086():Record1894{const r=new Record1894();return r;}
function $object6087(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1899{const r=new Record1899();r.v_x=a0;r.v_z=a1;r.v_r0=a2;r.v_r1=a3;r.v_life=a4;r.v_age=a5;r.v_k=a6;r.v_n=a7;r.v_gap=a8;r.v_hot=a9;r.v_glint=a10;r.v_seed=a11;return r;}
function $object6098(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64,a5:f64):Record408{const r=new Record408();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_glint=a4;r.v_seed=a5;return r;}
function $object6099():Record2720{const r=new Record2720();return r;}
function $object6101(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record2284{const r=new Record2284();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_max=a7;r.v_c=a8;r.v_a=a9;r.v_delay=a10;return r;}
let savedFx:Record3790=changetype<Record3790>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1040();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_656(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
