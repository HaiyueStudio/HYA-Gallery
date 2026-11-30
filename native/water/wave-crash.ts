// Native port of water/wave-crash; MIT/Hugo Duprez. No stored frames.
import {PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../portable/runtime';
class Record406{v_n:f64=NaN;v_gap:f64=NaN;v_half:f64=NaN;v_hot:bool=false;v_glint:f64=NaN;v_seed:f64=NaN;v_wob:f64=NaN;}
class Record951{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2533{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2546{v_sy:f64=NaN;}
class Record669{v_x:f64=NaN;v_z:f64=NaN;v_s:f64=NaN;v_h:f64=NaN;v_vx:f64=NaN;v_vz:f64=NaN;v_vh:f64=NaN;v_delay:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;}
class Record2563{v_sy:f64=NaN;v_g:f64=NaN;v_onLand:((a0:Record669)=>void)|null=null;v_drag:f64=NaN;}
class Record3498{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1803{v_delay:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;v_gap:f64=NaN;v_hot:f64=NaN;v_glint:f64=NaN;}
class Record2606{v_x:f64=NaN;v_y:f64=NaN;v_age:f64=NaN;}
class Record2747{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_delay:f64=NaN;}
class Record3269{v_q:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_c:f64=NaN;}
class shared_Class345{v_sy:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_onLand:((a0:Record669)=>void)|null=null;v_list:Array<Record669>=changetype<Array<Record669>>(0);constructor($arg0:Record2563=$object4989()){const $bind4990:Record2563=$arg0;let shared_sy_352:f64=(isNaN($bind4990.v_sy)?0.22:$bind4990.v_sy);let shared_g_354:f64=(isNaN($bind4990.v_g)?820.0:$bind4990.v_g);let shared_drag_356:f64=(isNaN($bind4990.v_drag)?0.35:$bind4990.v_drag);let shared_onLand_358:((a0:Record669)=>void)|null=($bind4990.v_onLand==null?null:$bind4990.v_onLand);(this.v_sy = shared_sy_352);
(this.v_g = shared_g_354);
(this.v_drag = shared_drag_356);
(this.v_onLand = shared_onLand_358);
(this.v_list = []);}
add(shared_d_365:Record669=changetype<Record669>(0)):void{let shared_life_367:f64=($nullish4979=shared_d_365.v_life,(isNaN($nullish4979)?4.0:$nullish4979));
this.v_list.push($object4980(0.0,0.0,0.0,0.0,0.0,0.0,1.0,0.0,shared_d_365,shared_life_367,shared_life_367));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_377:f64=NaN):void{let shared_k_379:f64=(this.v_drag * shared_dt_377);
{let shared_i_381:f64=(this.v_list.length - 1.0);for(;(shared_i_381 >= f64(0.0));shared_i_381--){let shared_d_383:Record669=this.v_list[i32(shared_i_381)];
if((shared_d_383.v_delay > f64(0.0))){(shared_d_383.v_delay -= shared_dt_377);
continue;}
if((((shared_d_383.v_life -= shared_dt_377)) <= f64(0.0))){this.v_list.splice(i32(shared_i_381),i32(1.0));
continue;}
(shared_d_383.v_vh -= (this.v_g * shared_dt_377));
(shared_d_383.v_vx -= (shared_d_383.v_vx * shared_k_379));
(shared_d_383.v_vz -= (shared_d_383.v_vz * shared_k_379));
(shared_d_383.v_vh -= ((shared_d_383.v_vh * shared_k_379) * 0.5));
(shared_d_383.v_x += (shared_d_383.v_vx * shared_dt_377));
(shared_d_383.v_z += (shared_d_383.v_vz * shared_dt_377));
(shared_d_383.v_h += (shared_d_383.v_vh * shared_dt_377));
if(($logical4982=(shared_d_383.v_h <= f64(0.0)),$logical4982?(shared_d_383.v_vh < f64(0.0)):false)){(shared_d_383.v_h = 0.0);
this.v_list.splice(i32(shared_i_381),i32(1.0));
(this.v_onLand!=null?this.v_onLand!(shared_d_383):noop());}}}}
draw(shared_p_391:Writer=changetype<Writer>(0),shared_C_392:Array<f64>=changetype<Array<f64>>(0),shared_layer_393:string=""):void{{const $items4983=this.v_list;for(let $i4984:i32=0;$i4984<$items4983.length;$i4984++){let shared_d_395:Record669=$items4983[$i4984];{if(($logical4988=($logical4986=(shared_d_395.v_delay > f64(0.0)),$logical4986?true:(($logical4985=(shared_layer_393 == "back"),$logical4985?(shared_d_395.v_z >= f64(0.0)):false))),$logical4988?true:(($logical4987=(shared_layer_393 == "front"),$logical4987?(shared_d_395.v_z < f64(0.0)):false))))continue;
let shared_x_397:f64=shared_d_395.v_x;let shared_y_399:f64=((shared_d_395.v_z * this.v_sy) - shared_d_395.v_h);
shared_bead_304(shared_p_391,shared_x_397,shared_y_399,shared_d_395.v_vx,((shared_d_395.v_vz * this.v_sy) - shared_d_395.v_vh),shared_d_395.v_s,shared_C_392,Math.min(1.0,(shared_d_395.v_life / 0.2)));
shared_p_391.glow(shared_x_397,shared_y_399,(2.5 + shared_d_395.v_s),shared_C_392[i32(5.0)],(0.1 + (0.05 * shared_d_395.v_s)));}}}}}
class shared_Class464{v_sy:f64=NaN;v_list:Array<Record1808>=changetype<Array<Record1808>>(0);v_seq:f64=NaN;constructor($arg0:Record2546=$object5004()){const $bind5005:Record2546=$arg0;let shared_sy_471:f64=(isNaN($bind5005.v_sy)?0.22:$bind5005.v_sy);(this.v_sy = shared_sy_471);
(this.v_list = []);}
add(shared_x_483:f64=NaN,shared_z_484:f64=NaN,shared_r0_485:f64=NaN,shared_r1_486:f64=NaN,shared_life_487:f64=NaN,shared_o_488:Record1803=$object4991()):void{this.v_list.push($object4992(shared_x_483,shared_z_484,shared_r0_485,shared_r1_486,shared_life_487,-((($nullish4993=shared_o_488.v_delay,(isNaN($nullish4993)?0.0:$nullish4993)))),($nullish4994=shared_o_488.v_k,(isNaN($nullish4994)?1.0:$nullish4994)),($nullish4995=shared_o_488.v_n,(isNaN($nullish4995)?2.0:$nullish4995)),($nullish4996=shared_o_488.v_gap,(isNaN($nullish4996)?3.0:$nullish4996)),($nullish4997=shared_o_488.v_hot,(isNaN($nullish4997)?0.1:$nullish4997)),($nullish4998=shared_o_488.v_glint,(isNaN($nullish4998)?0.0:$nullish4998)),((this.v_seq = ((($nullish4999=this.v_seq,(isNaN($nullish4999)?0.0:$nullish4999))) + 1.0)))));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_498:f64=NaN):void{{let shared_i_500:f64=(this.v_list.length - 1.0);for(;(shared_i_500 >= f64(0.0));shared_i_500--)if((((this.v_list[i32(shared_i_500)].v_age += shared_dt_498)) >= f64(this.v_list[i32(shared_i_500)].v_life)))this.v_list.splice(i32(shared_i_500),i32(1.0));}}
draw(shared_p_508:Writer=changetype<Writer>(0),shared_C_509:Array<f64>=changetype<Array<f64>>(0),shared_half_510:f64=0.0):void{{const $items5001=this.v_list;for(let $i5002:i32=0;$i5002<$items5001.length;$i5002++){let shared_q_512:Record1808=$items5001[$i5002];{if((shared_q_512.v_age < f64(0.0)))continue;
let shared_u_514:f64=(shared_q_512.v_age / shared_q_512.v_life);let shared_r_516:f64=(shared_q_512.v_r0 + (((shared_q_512.v_r1 - shared_q_512.v_r0)) * ((1.0 - pow((1.0 - shared_u_514),2.6)))));let shared_k_518:f64=(shared_q_512.v_k * pow((1.0 - shared_u_514),1.7));
shared_ring_306(shared_p_508,shared_q_512.v_x,(shared_q_512.v_z * this.v_sy),shared_r_516,this.v_sy,shared_k_518,shared_C_509,$object5003(shared_q_512.v_n,(shared_q_512.v_gap * ((0.55 + (0.6 * shared_u_514)))),shared_half_510,(shared_q_512.v_age < f64(shared_q_512.v_hot)),(shared_q_512.v_glint * shared_k_518),shared_q_512.v_seed));}}}}}
class shared_Class520{v_list:Array<Record2028>=changetype<Array<Record2028>>(0);constructor(){(this.v_list = []);}
add(shared_x_540:f64=NaN,shared_y_541:f64=NaN,shared_vx_542:f64=NaN,shared_vy_543:f64=NaN,shared_r0_544:f64=NaN,shared_r1_545:f64=NaN,shared_life_546:f64=NaN,shared_c_547:f64=NaN,shared_a_548:f64=0.25,shared_delay_549:f64=0.0):void{this.v_list.push($object5006(shared_x_540,shared_y_541,shared_vx_542,shared_vy_543,shared_r0_544,shared_r1_545,shared_life_546,shared_life_546,hex(shared_c_547),shared_a_548,shared_delay_549));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_559:f64=NaN):void{{let shared_i_561:f64=(this.v_list.length - 1.0);for(;(shared_i_561 >= f64(0.0));shared_i_561--){let shared_m_563:Record2028=this.v_list[i32(shared_i_561)];
if((shared_m_563.v_delay > f64(0.0))){(shared_m_563.v_delay -= shared_dt_559);
continue;}
if((((shared_m_563.v_life -= shared_dt_559)) <= f64(0.0))){this.v_list.splice(i32(shared_i_561),i32(1.0));
continue;}
(shared_m_563.v_vx -= ((shared_m_563.v_vx * 2.4) * shared_dt_559));
(shared_m_563.v_vy -= (((shared_m_563.v_vy * 2.4) * shared_dt_559) + (7.0 * shared_dt_559)));
(shared_m_563.v_x += (shared_m_563.v_vx * shared_dt_559));
(shared_m_563.v_y += (shared_m_563.v_vy * shared_dt_559));}}}
draw(shared_p_570:Writer=changetype<Writer>(0),shared_haze_571:f64=NaN):void{{const $items5008=this.v_list;for(let $i5009:i32=0;$i5009<$items5008.length;$i5009++){let shared_m_573:Record2028=$items5008[$i5009];{if((shared_m_573.v_delay > f64(0.0)))continue;
let shared_age_575:f64=(1.0 - (shared_m_573.v_life / shared_m_573.v_max));let shared_r_577:f64=(shared_m_573.v_r0 + (((shared_m_573.v_r1 - shared_m_573.v_r0)) * ((1.0 - pow((1.0 - shared_age_575),2.2)))));
shared_a_579=((shared_m_573.v_a * Math.min(1.0,(shared_age_575 / 0.12))) * pow((1.0 - shared_age_575),1.4));
if((shared_a_579 < f64(0.01)))continue;
shared_p_570.discAlpha(shared_m_573.v_x,shared_m_573.v_y,shared_r_577,shared_m_573.v_c,shared_fn583);
shared_p_570.discAlpha((shared_m_573.v_x - (shared_r_577 * 0.2)),(shared_m_573.v_y - (shared_r_577 * 0.32)),(shared_r_577 * 0.55),WHITE,shared_fn588);
if(truth(shared_haze_571))shared_p_570.glow(shared_m_573.v_x,shared_m_573.v_y,(shared_r_577 * 1.5),shared_haze_571,((((0.16 * shared_a_579)) / shared_m_573.v_a) * Math.min(1.0,(shared_m_573.v_a * 3.0))));}}}}}
class Record1808{v_x:f64=NaN;v_z:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_k:f64=NaN;v_n:f64=NaN;v_gap:f64=NaN;v_hot:f64=NaN;v_glint:f64=NaN;v_seed:f64=NaN;}
class Record2028{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_c:f64=NaN;v_a:f64=NaN;v_delay:f64=NaN;}
let $logical4917:f64=NaN;
let $logical4920:bool=false;
let $logical4921:bool=false;
let $logical4922:bool=false;
let $logical4923:bool=false;
let $logical4924:bool=false;
let $logical4925:bool=false;
let $logical4926:bool=false;
let $logical4936:bool=false;
let $logical4937:bool=false;
let $logical4938:bool=false;
let $logical4939:bool=false;
let $logical4940:bool=false;
let $logical4941:bool=false;
let $logical4942:bool=false;
let $logical4943:bool=false;
let $logical4944:bool=false;
let $logical4945:bool=false;
let $logical4948:f64=NaN;
let $logical4949:bool=false;
let $logical4958:bool=false;
let $logical4959:bool=false;
let $logical4960:bool=false;
let $logical4961:bool=false;
let $logical4964:bool=false;
let $logical4969:bool=false;
let $logical4970:bool=false;
let $logical4971:bool=false;
let $logical4972:bool=false;
let $logical4977:bool=false;
let $nullish4979:f64=NaN;
let $logical4982:bool=false;
let $logical4985:bool=false;
let $logical4986:bool=false;
let $logical4987:bool=false;
let $logical4988:bool=false;
let $nullish4993:f64=NaN;
let $nullish4994:f64=NaN;
let $nullish4995:f64=NaN;
let $nullish4996:f64=NaN;
let $nullish4997:f64=NaN;
let $nullish4998:f64=NaN;
let $nullish4999:f64=NaN;
let scene_puff_709:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64)=>f64)>(0);
let scene_lip_694:((a0:f64,a1:f64)=>Array<f64>)=changetype<((a0:f64,a1:f64)=>Array<f64>)>(0);
let scene_height_679:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_crashed_677:bool=false;
let scene_t_675:f64=NaN;
let scene_drops_668:shared_Class345=changetype<shared_Class345>(0);
let scene_plinks_666:Array<Record2606>=changetype<Array<Record2606>>(0);
let scene_puffs_664:Array<Record2747>=changetype<Array<Record2747>>(0);
let scene_rings_662:shared_Class464=changetype<shared_Class464>(0);
let scene_lights_660:Lights=changetype<Lights>(0);
let scene_mist_658:shared_Class520=changetype<shared_Class520>(0);
let scene_ps_656:Particles=changetype<Particles>(0);
let scene_S_654:f64=NaN;
let scene_R_652:Rng=changetype<Rng>(0);
let scene_C_650:Array<f64>=changetype<Array<f64>>(0);
let shared_a_579:f64=NaN;
let shared_C_325:Array<f64>=changetype<Array<f64>>(0);
let shared_s_324:f64=NaN;
function shared_bead_304(shared_p_319:Writer=changetype<Writer>(0),shared_x_320:f64=NaN,shared_y_321:f64=NaN,shared_vx_322:f64=NaN,shared_vy_323:f64=NaN,$arg5:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),shared_a_326:f64=1.0):void{shared_s_324=$arg5;shared_C_325=$arg6;let shared_sp_328:f64=($logical4917=hypot(shared_vx_322,shared_vy_323),truth($logical4917)?$logical4917:1.0);let shared_ux_330:f64=(shared_vx_322 / shared_sp_328);let shared_uy_332:f64=(shared_vy_323 / shared_sp_328);let shared_tail_334:f64=Math.min(5.0,(shared_sp_328 * 0.011));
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
function shared_ring_306(shared_p_410:Writer=changetype<Writer>(0),shared_cx_411:f64=NaN,shared_cy_412:f64=NaN,shared_r_413:f64=NaN,shared_sy_414:f64=NaN,shared_k_415:f64=NaN,shared_C_416:Array<f64>=changetype<Array<f64>>(0),$arg7:Record406=$object4918()):void{const $bind4919:Record406=$arg7;let shared_n_418:f64=(isNaN($bind4919.v_n)?2.0:$bind4919.v_n);let shared_gap_420:f64=(isNaN($bind4919.v_gap)?3.0:$bind4919.v_gap);let shared_half_422:f64=(isNaN($bind4919.v_half)?0.0:$bind4919.v_half);let shared_hot_424:bool=$bind4919.v_hot;let shared_glint_426:f64=(isNaN($bind4919.v_glint)?0.0:$bind4919.v_glint);let shared_seed_428:f64=(isNaN($bind4919.v_seed)?0.0:$bind4919.v_seed);let shared_wob_430:f64=(isNaN($bind4919.v_wob)?0.0:$bind4919.v_wob);if(($logical4920=(shared_k_415 <= f64(0.02)),$logical4920?true:(shared_r_413 < f64(0.5))))return;
{let shared_j_432:f64=0.0;for(;(shared_j_432 < f64(shared_n_418));shared_j_432++){let shared_rr_434:f64=(shared_r_413 - (shared_j_432 * shared_gap_420));
if((shared_rr_434 < f64(0.6)))break;
let shared_kj_436:f64=(shared_k_415 * ((1.0 - (shared_j_432 * 0.42))));let shared_m_438:f64=Math.max(6.0,Math.ceil(((shared_rr_434 * TAU) * 1.3)));let shared_need_440:f64=(1.15 - (2.3 * Math.min(1.0,(shared_kj_436 * 1.25))));
{let shared_i_442:f64=0.0;for(;(shared_i_442 < f64(shared_m_438));shared_i_442++){let shared_a_444:f64=(((shared_i_442 / shared_m_438)) * TAU);let shared_s_446:f64=sin(shared_a_444);let shared_near_448:bool=(shared_s_446 > f64(0.0));
if(($logical4923=(($logical4921=(shared_half_422 > f64(0.0)),$logical4921?!(shared_near_448):false)),$logical4923?true:(($logical4922=(shared_half_422 < f64(0.0)),$logical4922?shared_near_448:false))))continue;
if((((noise((((shared_a_444 * 4.7) + (shared_seed_428 * 13.1)) + (shared_j_432 * 5.3)),shared_seed_428) * 0.65) + (noise(((shared_a_444 * 11.3) + (shared_seed_428 * 7.7)),(shared_seed_428 + 3.0)) * 0.35)) < f64(shared_need_440)))continue;
let shared_lit_450:f64=((shared_kj_436 * ((shared_near_448?1.0:0.7))) * ((0.88 - (0.12 * cos(shared_a_444)))));
let shared_c_452:f64=(($logical4925=($logical4924=shared_hot_424,$logical4924?shared_near_448:false),$logical4925?(shared_j_432 == 0.0):false)?WHITE:shared_C_416[i32(((shared_lit_450 > f64(0.7))?6.0:((shared_lit_450 > f64(0.38))?5.0:4.0)))]);let shared_ra_454:f64=(truth(shared_wob_430)?(shared_rr_434 + (shared_wob_430 * noise((((shared_a_444 * 2.6) + (shared_seed_428 * 1.9)) + shared_j_432),(shared_seed_428 + 11.0)))):shared_rr_434);
let shared_x_456:f64=(shared_cx_411 + (cos(shared_a_444) * shared_ra_454));let shared_y_458:f64=(shared_cy_412 + ((shared_s_446 * shared_ra_454) * shared_sy_414));
shared_p_410.dot(shared_x_456,shared_y_458,shared_c_452);
if((shared_j_432 == 0.0))shared_p_410.light(shared_x_456,shared_y_458,shared_C_416[i32(4.0)],(0.3 * shared_lit_450));}}}}
if(($logical4926=(shared_glint_426 > f64(0.0)),$logical4926?(shared_half_422 >= f64(0.0)):false)){let shared_x_460:f64=(shared_cx_411 + (cos(2.05) * shared_r_413));let shared_y_462:f64=(shared_cy_412 + ((sin(2.05) * shared_r_413) * shared_sy_414));
shared_p_410.px(shared_x_460,shared_y_462,WHITE);
shared_p_410.glow(shared_x_460,shared_y_462,(3.0 + (shared_glint_426 * 2.0)),shared_C_416[i32(5.0)],(0.35 * shared_glint_426));}}
function shared_fn583(shared_d_584:f64=NaN,$arg1:f64=NaN):f64{return ((shared_a_579 * ((1.0 - (shared_d_584 * shared_d_584)))) * ((1.0 - (shared_d_584 * 0.5))));
return NaN;}
function shared_fn588(shared_d_589:f64=NaN,$arg1:f64=NaN):f64{return (((shared_a_579 * 0.25) * ((1.0 - shared_d_589))) * ((1.0 - shared_d_589)));
return NaN;}
function shared_billow_308(shared_p_598:Writer=changetype<Writer>(0),shared_x_599:f64=NaN,shared_y_600:f64=NaN,shared_r_601:f64=NaN,shared_C_602:Array<f64>=changetype<Array<f64>>(0),shared_a_603:f64=1.0):void{if((shared_r_601 < f64(0.9)))return shared_p_598.dot(shared_x_599,shared_y_600,shared_C_602[i32(6.0)],shared_a_603);
shared_p_598.circle((shared_x_599 + (shared_r_601 * 0.12)),(shared_y_600 + (shared_r_601 * 0.2)),shared_r_601,shared_C_602[i32(4.0)],shared_a_603);
shared_p_598.circle(shared_x_599,shared_y_600,(shared_r_601 * 0.84),shared_C_602[i32(6.0)],shared_a_603);
if((shared_r_601 > f64(1.6)))shared_p_598.circle((shared_x_599 - (shared_r_601 * 0.3)),(shared_y_600 - (shared_r_601 * 0.32)),(shared_r_601 * 0.46),WHITE,shared_a_603);}
function scene_fn621(scene_t_622:f64=NaN):f64{return (((scene_t_622 < f64(scene_CRASH_611))?(-(80.0) + (72.0 * ease_inOutSine((scene_t_622 / scene_CRASH_611)))):(-(8.0) + (30.0 * ease_outCubic(clamp((((scene_t_622 - scene_CRASH_611)) / 1.4)))))));
return NaN;}
function scene_fn628(scene_t_629:f64=NaN):f64{return (((scene_t_629 < f64(scene_CRASH_611))?(5.0 + (33.0 * ease_inOutSine(clamp((scene_t_629 / ((scene_CRASH_611 * 0.92))))))):((38.0 * ((1.0 - ease_outCubic(clamp((((scene_t_629 - scene_CRASH_611)) / 0.45)))))) + (5.0 * ((1.0 - smooth(scene_CRASH_611,(scene_CRASH_611 + 1.6),scene_t_629)))))));
return NaN;}
function scene_fn635(scene_t_636:f64=NaN):f64{return (((scene_t_636 < f64(scene_CRASH_611))?(24.0 - (16.0 * smooth(0.3,scene_CRASH_611,scene_t_636))):(8.0 + (14.0 * smooth(scene_CRASH_611,(scene_CRASH_611 + 0.6),scene_t_636)))));
return NaN;}
function scene_fn642(scene_t_643:f64=NaN):f64{return clamp((((scene_t_643 - scene_LIP0_613)) / ((scene_CRASH_611 - scene_LIP0_613))));
return NaN;}
function scene_create_605(scene_o_648:Record951=changetype<Record951>(0)):Record3498{scene_C_650=fit(scene_o_648.v_palette,8.0);scene_R_652=new Rng(scene_o_648.v_seed);scene_S_654=scene_o_648.v_seed;
scene_ps_656=new Particles(scene_R_652,null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0);scene_mist_658=new shared_Class520();scene_lights_660=new Lights();scene_rings_662=new shared_Class464($object4928(scene_SY_607));scene_puffs_664=[];scene_plinks_666=[];
scene_drops_668=new shared_Class345($object4929(scene_SY_607,scene_G_609,scene_fn672));
scene_t_675=0.0;scene_crashed_677=false;
scene_height_679=scene_fn684;
scene_lip_694=scene_fn699;
scene_puff_709=scene_fn720;
scene_body_730
scene_curl_776
scene_sea_845
return $object4930(scene_fn865,scene_fn911,scene_fn917);
return changetype<Record3498>(0);}
function scene_fn672(scene_d_673:Record669=changetype<Record669>(0)):void{scene_rings_662.add(scene_d_673.v_x,scene_d_673.v_z,0.6,(2.0 + (scene_d_673.v_s * 1.8)),(0.3 + (scene_d_673.v_s * 0.1)),$object4931(1.0,0.9,0.05));
scene_plinks_666.push($object4932(scene_d_673.v_x,(scene_d_673.v_z * scene_SY_607),0.0));}
function scene_fn684(scene_x_685:f64=NaN,scene_tt_686:f64=NaN):f64{let scene_xc_688:f64=scene_crestX_617(scene_tt_686);let scene_A_690:f64=scene_crestH_624(scene_tt_686);let scene_dx_692:f64=(scene_x_685 - scene_xc_688);
return (scene_A_690 * exp(-((pow(((scene_dx_692 / (((scene_dx_692 < f64(0.0))?30.0:scene_faceW_631(scene_tt_686))))),2.0)))));
return NaN;}
function scene_fn699(scene_s_700:f64=NaN,scene_tt_701:f64=NaN):Array<f64>{let scene_k_703:f64=scene_lipK_638(scene_tt_701);let scene_xc_705:f64=scene_crestX_617(scene_tt_701);let scene_A_707:f64=scene_crestH_624(scene_tt_701);
return [((scene_xc_705 + 1.0) + ((scene_s_700 * 30.0) * pow(scene_k_703,0.8))),((-(scene_A_707) - (((4.0 * scene_s_700) * ((1.0 - scene_s_700))) * ((1.0 + (4.0 * scene_k_703))))) + ((((scene_s_700 * scene_s_700) * scene_A_707) * ease_inQuad(scene_k_703)) * 0.98)),(((11.0 - (8.5 * scene_s_700))) * ((0.5 + (0.5 * scene_k_703))))];
return changetype<Array<f64>>(0);}
function scene_fn720(scene_x_721:f64=NaN,scene_y_722:f64=NaN,scene_vx_723:f64=NaN,scene_vy_724:f64=NaN,scene_r0_725:f64=NaN,scene_r1_726:f64=NaN,scene_life_727:f64=NaN,scene_delay_728:f64=0.0):f64{return scene_puffs_664.push($object4934(scene_x_721,scene_y_722,scene_vx_723,scene_vy_724,scene_r0_725,scene_r1_726,scene_life_727,scene_life_727,scene_delay_728));
return NaN;}
function scene_body_730(scene_p_735:Writer=changetype<Writer>(0),scene_fade_736:f64=NaN):void{let scene_xc_738:f64=scene_crestX_617(scene_t_675);let scene_A_740:f64=scene_crestH_624(scene_t_675);
{let scene_X_742:f64=-(scene_EDGE_615);for(;(scene_X_742 < f64(scene_EDGE_615));scene_X_742++){let scene_x_744:f64=(scene_X_742 + 0.5);let scene_h_746:f64=scene_height_679(scene_x_744,scene_t_675);let scene_edge_748:f64=(1.0 - smooth((scene_EDGE_615 - 24.0),scene_EDGE_615,Math.abs(scene_x_744)));
if(($logical4936=(scene_h_746 < f64(0.6)),$logical4936?true:(scene_edge_748 <= f64(0.0))))continue;
let scene_face_750:bool=(scene_x_744 > f64(scene_xc_738));let scene_near_752:f64=exp(-((pow(((((scene_x_744 - scene_xc_738)) / 9.0)),2.0))));let scene_a_754:f64=((scene_fade_736 * scene_edge_748) * 1.4);
{let scene_Y_756:f64=Math.floor(-(scene_h_746));for(;(scene_Y_756 < f64(0.0));scene_Y_756++){let scene_y_758:f64=(scene_Y_756 + 0.5);let scene_u_760:f64=(((scene_y_758 + scene_h_746)) / scene_h_746);let scene_depth_762:f64=(scene_y_758 + scene_h_746);
let scene_c_764:f64=NaN;
if((scene_depth_762 < f64(1.0)))(scene_c_764 = (($logical4938=($logical4937=(scene_near_752 > f64(0.5)),$logical4937?(scene_A_740 > f64(14.0)):false),$logical4938?(noise(((scene_x_744 * 0.6) + (scene_t_675 * 9.0)),scene_S_654) > f64(-(0.35))):false)?WHITE:(scene_face_750?scene_C_650[i32(5.0)]:scene_C_650[i32(6.0)])));else if(($logical4940=($logical4939=(scene_depth_762 < f64(2.4)),$logical4939?(scene_near_752 > f64(0.35)):false),$logical4940?(scene_A_740 > f64(14.0)):false))(scene_c_764 = ((noise2((scene_x_744 * 0.5),((scene_y_758 * 0.5) + (scene_t_675 * 6.0)),(scene_S_654 + 1.0)) > f64(-(0.1)))?WHITE:scene_C_650[i32(6.0)]));else {let scene_win_766:f64=((scene_near_752 * ((1.0 - scene_u_760))) * 1.6);let scene_up_768:f64=noise2(((((scene_x_744 * 0.9) - (scene_y_758 * 0.35))) * 0.8),((scene_y_758 * 0.12) + (scene_t_675 * 5.0)),(scene_S_654 + 2.0));let scene_wind_770:f64=noise2(((scene_x_744 * 0.18) - (scene_t_675 * 2.0)),(scene_y_758 * 0.9),(scene_S_654 + 3.0));
let scene_fi_772:f64=(($logical4941=(scene_up_768 > f64(0.55)),$logical4941?(scene_u_760 < f64(0.85)):false)?6.0:((scene_win_766 > f64(0.8))?5.0:(($logical4942=(scene_win_766 > f64(0.45)),$logical4942?true:(scene_up_768 > f64(0.3)))?4.0:(($logical4943=(scene_win_766 > f64(0.2)),$logical4943?true:(scene_up_768 > f64(0.05)))?3.0:((scene_u_760 < f64(0.6))?2.0:1.0)))));
let scene_bi_774:f64=((scene_u_760 < f64(0.14))?4.0:((scene_wind_770 > f64(0.55))?4.0:(($logical4944=(scene_wind_770 > f64(0.25)),$logical4944?true:(scene_u_760 < f64(0.32)))?3.0:((scene_u_760 < f64(0.7))?2.0:1.0))));
(scene_c_764 = scene_C_650[i32(round((scene_bi_774 + (((scene_fi_772 - scene_bi_774)) * smooth((scene_xc_738 - 5.0),(scene_xc_738 + 5.0),scene_x_744)))))]);}
scene_p_735.dot(scene_X_742,scene_Y_756,scene_c_764,scene_a_754);}}}}}
function scene_curl_776(scene_p_780:Writer=changetype<Writer>(0)):void{let scene_k_782:f64=scene_lipK_638(scene_t_675);
if(($logical4945=(scene_k_782 <= f64(0.0)),$logical4945?true:(scene_t_675 >= f64(scene_CRASH_611))))return;
let scene_cells_784:Map<f64,Record3269|null>=new Map<f64,Record3269|null>();
{let scene_s_786:f64=0.0;for(;(scene_s_786 <= f64(1.0));(scene_s_786 += 0.012)){const $bind4946:Array<f64>=scene_lip_694(scene_s_786,scene_t_675);let scene_x_789:f64=$bind4946[0];let scene_y_791:f64=$bind4946[1];let scene_w_793:f64=$bind4946[2];const $bind4947:Array<f64>=scene_lip_694(Math.min(1.0,(scene_s_786 + 0.012)),scene_t_675);let scene_x2_796:f64=$bind4947[0];let scene_y2_798:f64=$bind4947[1];let scene_tx_800:f64=(scene_x2_796 - scene_x_789);let scene_ty_802:f64=(scene_y2_798 - scene_y_791);let scene_l_804:f64=($logical4948=hypot(scene_tx_800,scene_ty_802),truth($logical4948)?$logical4948:1.0);let scene_nx_806:f64=(scene_ty_802 / scene_l_804);let scene_ny_808:f64=(-(scene_tx_800) / scene_l_804);
{let scene_q_810:f64=0.0;for(;(scene_q_810 <= f64(1.0));(scene_q_810 += (0.5 / Math.max(1.0,scene_w_793)))){let scene_px_812:f64=(scene_x_789 + ((scene_nx_806 * ((scene_q_810 - 0.5))) * scene_w_793));let scene_py_814:f64=(scene_y_791 + ((scene_ny_808 * ((scene_q_810 - 0.5))) * scene_w_793));let scene_key_816:f64=((Math.floor(scene_py_814) * 1024.0) + Math.floor(scene_px_812));
let scene_c_818:f64=((scene_q_810 < f64(0.18))?WHITE:((scene_q_810 < f64(0.36))?(((scene_s_786 > f64(0.8))?WHITE:scene_C_650[i32(6.0)])):((scene_q_810 < f64(0.56))?scene_C_650[i32(5.0)]:((scene_q_810 < f64(0.76))?scene_C_650[i32(4.0)]:scene_C_650[i32(3.0)]))));
let scene_cur_820:Record3269|null=(scene_cells_784.has(scene_key_816)?scene_cells_784.get(scene_key_816):null);
if(($logical4949=!((scene_cur_820!=null)),$logical4949?true:(scene_q_810 < f64(scene_cur_820!.v_q))))scene_cells_784.set(scene_key_816,$object4950(scene_px_812,scene_py_814,scene_c_818,scene_q_810));}}}}
{const $items4952=scene_cells_784.values();for(let $i4953:i32=0;$i4953<$items4952.length;$i4953++){let scene_c_822:Record3269|null=$items4952[$i4953];scene_p_780.px(scene_c_822!.v_x,scene_c_822!.v_y,scene_c_822!.v_c);}}
{let scene_s_824:f64=0.0;for(;(scene_s_824 <= f64(1.0));(scene_s_824 += 0.125)){const $bind4955:Array<f64>=scene_lip_694(scene_s_824,scene_t_675);let scene_x_827:f64=$bind4955[0];let scene_y_829:f64=$bind4955[1];let scene_w_831:f64=$bind4955[2];
scene_p_780.glow(scene_x_827,scene_y_829,(6.0 + scene_w_831),scene_C_650[i32(5.0)],(0.24 * scene_k_782));}}
const $bind4956:Array<f64>=scene_lip_694(1.0,scene_t_675);let scene_tx_834:f64=$bind4956[0];let scene_ty_836:f64=$bind4956[1];let scene_g_838:f64=sin((Math.PI * clamp((((scene_k_782 - 0.55)) / 0.45))));
if((scene_g_838 > f64(0.05)))sparkle(scene_p_780,scene_tx_834,scene_ty_836,(6.0 * scene_g_838),scene_C_650[i32(6.0)],scene_C_650[i32(5.0)],(0.5 * scene_g_838));
const $bind4957:Array<f64>=scene_lip_694(0.6,scene_t_675);let scene_bx_841:f64=$bind4957[0];let scene_by_843:f64=$bind4957[1];
scene_p_780.glow((scene_bx_841 - 3.0),(scene_by_843 + 8.0),16.0,scene_C_650[i32(4.0)],(0.25 * scene_k_782));}
function scene_sea_845(scene_p_850:Writer=changetype<Writer>(0),scene_fade_851:f64=NaN):void{{let scene_X_853:f64=-(scene_EDGE_615);for(;(scene_X_853 < f64(scene_EDGE_615));scene_X_853++){let scene_x_855:f64=(scene_X_853 + 0.5);let scene_edge_857:f64=(1.0 - smooth((scene_EDGE_615 - 30.0),scene_EDGE_615,Math.abs(scene_x_855)));let scene_a_859:f64=(scene_fade_851 * scene_edge_857);
if((scene_a_859 <= f64(0.02)))continue;
let scene_g_861:f64=noise(((scene_x_855 * 0.3) - (scene_t_675 * 3.0)),(scene_S_654 + 4.0));
scene_p_850.dot(scene_X_853,0.0,((scene_g_861 > f64(0.55))?scene_C_650[i32(6.0)]:scene_C_650[i32(4.0)]),(scene_a_859 * 1.2));
scene_p_850.blend(scene_x_855,1.5,scene_C_650[i32(2.0)],(0.6 * scene_a_859));
scene_p_850.blend(scene_x_855,2.5,scene_C_650[i32(1.0)],(0.45 * scene_a_859));}}}
function scene_fn865(scene_dt_866:f64=NaN):void{(scene_t_675 += scene_dt_866);
let scene_k_868:f64=scene_lipK_638(scene_t_675);
if(($logical4959=($logical4958=(scene_t_675 < f64(scene_CRASH_611)),$logical4958?(scene_crestH_624(scene_t_675) > f64(14.0)):false),$logical4959?scene_R_652.chance(0.5):false)){let scene_xc_870:f64=scene_crestX_617(scene_t_675);let scene_A_872:f64=scene_crestH_624(scene_t_675);
scene_ps_656.spawn(3.0,(scene_xc_870 + scene_R_652.range(-(4.0),3.0)),(-(scene_A_872) - scene_R_652.range(0.0,2.0)),-(scene_R_652.range(20.0,60.0)),-(scene_R_652.range(10.0,40.0)),scene_R_652.range(0.5,0.9),(scene_R_652.chance(0.5)?WHITE:scene_C_650[i32(6.0)]),scene_R_652.range(0.6,1.3));}
if(($logical4961=($logical4960=(scene_k_868 > f64(0.3)),$logical4960?(scene_t_675 < f64(scene_CRASH_611)):false),$logical4961?scene_R_652.chance(0.35):false)){const $bind4962:Array<f64>=scene_lip_694(1.0,scene_t_675);let scene_x_875:f64=$bind4962[0];let scene_y_877:f64=$bind4962[1];
scene_drops_668.add($object4963(scene_x_875,scene_R_652.range(-(3.0),3.0),-(scene_y_877),scene_R_652.range(30.0,90.0),scene_R_652.range(-(10.0),10.0),scene_R_652.range(-(20.0),40.0),(scene_R_652.chance(0.3)?2.0:1.0)));}
if(($logical4964=!(scene_crashed_677),$logical4964?(scene_t_675 >= f64(scene_CRASH_611)):false)){(scene_crashed_677 = true);
const $bind4965:Array<f64>=scene_lip_694(1.0,(scene_CRASH_611 - 0.001));let scene_X0_880:f64=$bind4965[0];
scene_lights_660.add(scene_X0_880,-(20.0),56.0,scene_C_650[i32(5.0)],0.8,0.55);
scene_lights_660.add(scene_X0_880,-(4.0),22.0,WHITE,0.6,0.1);
{let scene_i_882:f64=0.0;for(;(scene_i_882 < f64(46.0));scene_i_882++){let scene_a_884:f64=(scene_R_652.range(-(0.9),0.6) * Math.PI);let scene_v_886:f64=scene_R_652.range(30.0,120.0);
scene_drops_668.add($object4966((scene_X0_880 + scene_R_652.range(-(6.0),6.0)),scene_R_652.range(-(4.0),4.0),scene_R_652.range(2.0,8.0),(((cos(scene_a_884) * scene_v_886) * 0.85) + 18.0),((sin(scene_a_884) * scene_v_886) * 0.5),scene_R_652.range(120.0,320.0),(scene_R_652.chance(0.15)?3.0:(scene_R_652.chance(0.35)?2.0:1.0)),scene_R_652.range(0.0,0.1)));}}
{let scene_i_888:f64=0.0;for(;(scene_i_888 < f64(14.0));scene_i_888++)scene_drops_668.add($object4967((scene_X0_880 + scene_R_652.range(-(3.0),3.0)),scene_R_652.range(-(2.0),2.0),scene_R_652.range(2.0,6.0),scene_R_652.range(-(15.0),25.0),scene_R_652.range(-(8.0),8.0),scene_R_652.range(220.0,300.0),(scene_R_652.chance(0.3)?2.0:1.0),scene_R_652.range(0.04,0.16)));}
{let scene_i_890:f64=0.0;for(;(scene_i_890 < f64(34.0));scene_i_890++)scene_puff_709((scene_X0_880 + scene_R_652.range(-(12.0),10.0)),-(scene_R_652.range(2.0,12.0)),scene_R_652.range(-(40.0),130.0),-(scene_R_652.range(30.0,150.0)),scene_R_652.range(1.0,2.0),scene_R_652.range(1.8,4.2),scene_R_652.range(0.4,0.95),scene_R_652.range(0.0,0.14));}
{let scene_i_892:f64=0.0;for(;(scene_i_892 < f64(34.0));scene_i_892++){let scene_a_894:f64=scene_R_652.range((-(Math.PI) * 0.95),(-(Math.PI) * 0.05));let scene_v_896:f64=scene_R_652.range(40.0,160.0);
scene_ps_656.spawn(3.0,(scene_X0_880 + scene_R_652.range(-(8.0),8.0)),-(scene_R_652.range(4.0,14.0)),((cos(scene_a_894) * scene_v_896) + 25.0),(sin(scene_a_894) * scene_v_896),scene_R_652.range(0.6,1.3),(scene_R_652.chance(0.5)?WHITE:scene_C_650[i32(6.0)]),scene_R_652.range(0.6,1.4),scene_R_652.range(0.0,0.1));}}
{let scene_i_898:f64=0.0;for(;(scene_i_898 < f64(12.0));scene_i_898++)scene_mist_658.add((scene_X0_880 + scene_R_652.range(-(10.0),14.0)),-(scene_R_652.range(3.0,16.0)),scene_R_652.range(-(20.0),70.0),-(scene_R_652.range(6.0,24.0)),3.0,scene_R_652.range(9.0,15.0),scene_R_652.range(1.1,1.7),(scene_R_652.chance(0.5)?scene_C_650[i32(6.0)]:WHITE),0.26,scene_R_652.range(0.0,0.2));}
{let scene_i_900:f64=0.0;for(;(scene_i_900 < f64(10.0));scene_i_900++)scene_ps_656.spawn(6.0,(scene_X0_880 + scene_R_652.range(-(20.0),24.0)),-(scene_R_652.range(6.0,40.0)),0.0,-(5.0),scene_R_652.range(0.3,0.6),scene_C_650[i32(6.0)],scene_R_652.range(1.0,2.4),scene_R_652.range(0.05,0.4));}
scene_rings_662.add(scene_X0_880,0.0,6.0,40.0,1.2,$object4968(2.0,3.0,1.1,0.12));}
if(($logical4970=($logical4969=scene_crashed_677,$logical4969?(scene_t_675 < f64((scene_CRASH_611 + 1.1))):false),$logical4970?scene_R_652.chance((0.45 * ((1.0 - (((scene_t_675 - scene_CRASH_611)) / 1.1))))):false)){let scene_x_902:f64=(scene_crestX_617(scene_t_675) + scene_R_652.range(-(6.0),14.0));
scene_puff_709(scene_x_902,-(scene_R_652.range(1.0,4.0)),scene_R_652.range(10.0,40.0),-(scene_R_652.range(10.0,40.0)),scene_R_652.range(0.9,1.8),scene_R_652.range(1.8,3.6),scene_R_652.range(0.4,0.8),0.0);}
if(($logical4972=($logical4971=scene_crashed_677,$logical4971?(scene_t_675 < f64((scene_CRASH_611 + 0.8))):false),$logical4972?scene_R_652.chance(0.12):false))scene_mist_658.add((scene_crestX_617(scene_t_675) + scene_R_652.range(-(8.0),8.0)),-(scene_R_652.range(2.0,6.0)),scene_R_652.range(10.0,40.0),-(scene_R_652.range(3.0,10.0)),3.0,scene_R_652.range(7.0,11.0),scene_R_652.range(0.8,1.1),scene_C_650[i32(6.0)],0.2,0.0);
{let scene_i_904:f64=(scene_puffs_664.length - 1.0);for(;(scene_i_904 >= f64(0.0));scene_i_904--){let scene_f_906:Record2747=scene_puffs_664[i32(scene_i_904)];
if((scene_f_906.v_delay > f64(0.0))){(scene_f_906.v_delay -= scene_dt_866);
continue;}
if((((scene_f_906.v_life -= scene_dt_866)) <= f64(0.0))){scene_puffs_664.splice(i32(scene_i_904),i32(1.0));
continue;}
(scene_f_906.v_vx -= ((scene_f_906.v_vx * 2.5) * scene_dt_866));
(scene_f_906.v_vy += (((160.0 - (scene_f_906.v_vy * 2.5))) * scene_dt_866));
(scene_f_906.v_x += (scene_f_906.v_vx * scene_dt_866));
(scene_f_906.v_y = Math.min((scene_f_906.v_y + (scene_f_906.v_vy * scene_dt_866)),-(1.0)));}}
{let scene_i_908:f64=(scene_plinks_666.length - 1.0);for(;(scene_i_908 >= f64(0.0));scene_i_908--)if((((scene_plinks_666[i32(scene_i_908)].v_age += scene_dt_866)) > f64(0.12)))scene_plinks_666.splice(i32(scene_i_908),i32(1.0));}
scene_drops_668.update(scene_dt_866);
scene_rings_662.update(scene_dt_866);
scene_mist_658.update(scene_dt_866);
scene_ps_656.update(scene_dt_866);
scene_lights_660.update(scene_dt_866);}
function scene_fn911(scene_p_912:Writer=changetype<Writer>(0)):void{let scene_fade_914:f64=(smooth(0.0,0.25,scene_t_675) * ((1.0 - smooth((3.2 - 0.7),(3.2 - 0.1),scene_t_675))));
scene_sea_845(scene_p_912,scene_fade_914);
scene_rings_662.draw(scene_p_912,scene_C_650,-(1.0));
scene_drops_668.draw(scene_p_912,scene_C_650,"back");}
function scene_fn917(scene_p_918:Writer=changetype<Writer>(0)):void{let scene_fade_920:f64=(smooth(0.0,0.25,scene_t_675) * ((1.0 - smooth((3.2 - 0.7),(3.2 - 0.1),scene_t_675))));
scene_body_730(scene_p_918,scene_fade_920);
scene_curl_776(scene_p_918);
scene_rings_662.draw(scene_p_918,scene_C_650,1.0);
if(scene_crashed_677){let scene_k_922:f64=(1.0 - smooth((scene_CRASH_611 + 0.4),(3.2 - 0.15),scene_t_675));let scene_x0_924:f64=-(20.0);let scene_x1_926:f64=(scene_crestX_617(scene_t_675) + 10.0);
{let scene_X_928:f64=Math.floor(scene_x0_924);for(;(scene_X_928 < f64(scene_x1_926));scene_X_928++){let scene_x_930:f64=(scene_X_928 + 0.5);let scene_n_932:f64=(1.0 - (Math.abs(noise2((scene_x_930 * 0.35),(scene_t_675 * 0.8),(scene_S_654 + 7.0))) * 4.0));
if((scene_n_932 > f64((1.15 - (scene_k_922 * 1.1)))))scene_p_918.px(scene_X_928,0.0,((scene_n_932 > f64((1.4 - scene_k_922)))?WHITE:scene_C_650[i32(6.0)]));
if((scene_n_932 > f64((1.4 - (scene_k_922 * 0.9)))))scene_p_918.px(scene_X_928,1.0,scene_C_650[i32(5.0)]);}}}
{const $items4973=scene_puffs_664;for(let $i4974:i32=0;$i4974<$items4973.length;$i4974++){let scene_f_934:Record2747=$items4973[$i4974];{if((scene_f_934.v_delay > f64(0.0)))continue;
let scene_g_936:f64=(1.0 - (scene_f_934.v_life / scene_f_934.v_max));let scene_r_938:f64=(((scene_f_934.v_r0 + (((scene_f_934.v_r1 - scene_f_934.v_r0)) * ease_outCubic(scene_g_936)))) * ((1.0 - smooth(0.7,1.0,scene_g_936))));
if((scene_r_938 > f64(0.6)))shared_billow_308(scene_p_918,scene_f_934.v_x,scene_f_934.v_y,scene_r_938,scene_C_650,1.0);}}}
{const $items4975=scene_plinks_666;for(let $i4976:i32=0;$i4976<$items4975.length;$i4976++){let scene_q_940:Record2606=$items4975[$i4976];{if((scene_q_940.v_age < f64(0.06)))scene_p_918.px(scene_q_940.v_x,scene_q_940.v_y,WHITE);
scene_p_918.glow(scene_q_940.v_x,scene_q_940.v_y,4.0,scene_C_650[i32(5.0)],(0.25 * ((1.0 - (scene_q_940.v_age / 0.12)))));}}}
scene_drops_668.draw(scene_p_918,scene_C_650,"front");
let scene_f_942:f64=(((scene_t_675 - scene_CRASH_611)) / 0.08);
if(($logical4977=(scene_f_942 >= f64(0.0)),$logical4977?(scene_f_942 < f64(1.0)):false)){const $bind4978:Array<f64>=scene_lip_694(1.0,(scene_CRASH_611 - 0.001));let scene_X0_945:f64=$bind4978[0];
scene_p_918.circle(scene_X0_945,-(3.0),(8.0 * ((1.0 - (scene_f_942 * 0.4)))),WHITE);
scene_p_918.ellipseColor(scene_X0_945,0.0,14.0,2.6,scene_fn949);}
scene_ps_656.draw();
scene_mist_658.draw(scene_p_918,scene_C_650[i32(5.0)]);
scene_lights_660.draw();
if((scene_t_675 < f64(scene_CRASH_611))){scene_p_918.glow((scene_crestX_617(scene_t_675) + 4.0),(-(scene_crestH_624(scene_t_675)) + 2.0),26.0,scene_C_650[i32(4.0)],(0.22 * smooth(0.2,scene_CRASH_611,scene_t_675)));
scene_p_918.glowLine((scene_crestX_617(scene_t_675) - 26.0),(-(scene_crestH_624(scene_t_675)) * 0.45),scene_crestX_617(scene_t_675),-(scene_crestH_624(scene_t_675)),10.0,scene_C_650[i32(5.0)],(0.14 * smooth(0.2,scene_CRASH_611,scene_t_675)));}else scene_p_918.glow(scene_crestX_617(scene_t_675),-(10.0),34.0,scene_C_650[i32(4.0)],(0.26 * ((1.0 - smooth(scene_CRASH_611,(3.2 - 0.3),scene_t_675)))));}
function scene_fn949(scene_d_950:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_950 < f64(0.6))?WHITE:scene_C_650[i32(6.0)]));
return NaN;}
let scene_SY_607:f64=0.22;let scene_G_609:f64=820.0;let scene_CRASH_611:f64=1.2;let scene_LIP0_613:f64=0.62;let scene_EDGE_615:f64=110.0;
let scene_crestX_617:((a0:f64)=>f64)=scene_fn621;
let scene_crestH_624:((a0:f64)=>f64)=scene_fn628;
let scene_faceW_631:((a0:f64)=>f64)=scene_fn635;
let scene_lipK_638:((a0:f64)=>f64)=scene_fn642;
function $object4918():Record406{const r=new Record406();return r;}
function $object4927(a0:Rng):Record2533{const r=new Record2533();r.v_rng=a0;return r;}
function $object4928(a0:f64):Record2546{const r=new Record2546();r.v_sy=a0;return r;}
function $object4929(a0:f64,a1:f64,a2:((a0:Record669)=>void)|null):Record2563{const r=new Record2563();r.v_sy=a0;r.v_g=a1;r.v_onLand=a2;return r;}
function $object4930(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3498{const r=new Record3498();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object4931(a0:f64,a1:f64,a2:f64):Record1803{const r=new Record1803();r.v_n=a0;r.v_k=a1;r.v_hot=a2;return r;}
function $object4932(a0:f64,a1:f64,a2:f64):Record2606{const r=new Record2606();r.v_x=a0;r.v_y=a1;r.v_age=a2;return r;}
function $object4934(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record2747{const r=new Record2747();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_max=a7;r.v_delay=a8;return r;}
function $object4950(a0:f64,a1:f64,a2:f64,a3:f64):Record3269|null{const r=new Record3269();r.v_x=a0;r.v_y=a1;r.v_c=a2;r.v_q=a3;return r;}
function $object4963(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record669{const r=new Record669();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;return r;}
function $object4966(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record669{const r=new Record669();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;return r;}
function $object4967(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record669{const r=new Record669();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;return r;}
function $object4968(a0:f64,a1:f64,a2:f64,a3:f64):Record1803{const r=new Record1803();r.v_n=a0;r.v_gap=a1;r.v_k=a2;r.v_hot=a3;return r;}
function $object4980(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Record669,a9:f64,a10:f64):Record669{const r=new Record669();r.v_x=a0;r.v_z=a1;r.v_h=a2;r.v_vx=a3;r.v_vz=a4;r.v_vh=a5;r.v_s=a6;r.v_delay=a7;if(!isNaN(a8.v_x))r.v_x=a8.v_x;if(!isNaN(a8.v_z))r.v_z=a8.v_z;if(!isNaN(a8.v_s))r.v_s=a8.v_s;if(!isNaN(a8.v_h))r.v_h=a8.v_h;if(!isNaN(a8.v_vx))r.v_vx=a8.v_vx;if(!isNaN(a8.v_vz))r.v_vz=a8.v_vz;if(!isNaN(a8.v_vh))r.v_vh=a8.v_vh;if(!isNaN(a8.v_delay))r.v_delay=a8.v_delay;if(!isNaN(a8.v_life))r.v_life=a8.v_life;if(!isNaN(a8.v_max))r.v_max=a8.v_max;r.v_life=a9;r.v_max=a10;return r;}
function $object4989():Record2563{const r=new Record2563();return r;}
function $object4991():Record1803{const r=new Record1803();return r;}
function $object4992(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1808{const r=new Record1808();r.v_x=a0;r.v_z=a1;r.v_r0=a2;r.v_r1=a3;r.v_life=a4;r.v_age=a5;r.v_k=a6;r.v_n=a7;r.v_gap=a8;r.v_hot=a9;r.v_glint=a10;r.v_seed=a11;return r;}
function $object5003(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64,a5:f64):Record406{const r=new Record406();r.v_n=a0;r.v_gap=a1;r.v_half=a2;r.v_hot=a3;r.v_glint=a4;r.v_seed=a5;return r;}
function $object5004():Record2546{const r=new Record2546();return r;}
function $object5006(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record2028{const r=new Record2028();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_max=a7;r.v_c=a8;r.v_a=a9;r.v_delay=a10;return r;}
let savedFx:Record3498=changetype<Record3498>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record951();o.v_palette=[PARAM[16],PARAM[17],PARAM[18],PARAM[19],PARAM[20],PARAM[21],PARAM[22],PARAM[23]];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_605(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
