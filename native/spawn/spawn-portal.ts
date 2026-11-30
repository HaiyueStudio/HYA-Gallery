// Native port of spawn/spawn-portal; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1755{v_length:f64=NaN;}
class Record2675{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1266{v_palette:Array<f64>=changetype<Array<f64>>(0);v_width:f64=NaN;v_seed:f64=NaN;}
class Record3784{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3812{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record4192{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3850{v_a:f64=NaN;v_r:f64=NaN;v_w:f64=NaN;v_in:f64=NaN;v_c:f64=NaN;}
class Record4370{v_t0:f64=NaN;v_life:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_th:f64=NaN;v_hot:bool=false;has_v_hot:bool=false;}
class Record4629{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_tr:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_acc:f64=NaN;v_ph:f64=NaN;}
class Record1889{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class616{v_list:Array<Record1889|null>=changetype<Array<Record1889|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record3812=$object6950()){(this.v_list = []);
(this.v_ground = ($nullish6951=support_opts_622.v_ground,($nullish6951==null?(support_fn625):$nullish6951)));}
add(support_b_632:Record1889|null=null):void{let support_life_634:f64=($nullish6933=support_b_632!.v_life,(isNaN($nullish6933)?1.0:$nullish6933));
this.v_list.push($object6934(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1889|null=$get6936(this.v_list,support_i_646);
if((((support_b_648!.v_life -= support_dt_644)) <= f64(0.0))){this.v_list.splice(i32(support_i_646),i32(1.0));
continue;}
if(support_b_648!.v_rest)continue;
(support_b_648!.v_vy += (f64((f64(support_GRAVITY_610) * f64(support_b_648!.v_g))) * f64(support_dt_644)));
(support_b_648!.v_vx -= (f64((f64(support_b_648!.v_vx) * f64(support_b_648!.v_drag))) * f64(support_dt_644)));
(support_b_648!.v_vy -= (f64((f64(support_b_648!.v_vy) * f64(support_b_648!.v_drag))) * f64(support_dt_644)));
(support_b_648!.v_x += (f64(support_b_648!.v_vx) * f64(support_dt_644)));
(support_b_648!.v_y += (f64(support_b_648!.v_vy) * f64(support_dt_644)));
(support_b_648!.v_a += (f64(support_b_648!.v_va) * f64(support_dt_644)));
let support_floor_650:f64=this.v_ground(support_b_648!.v_x);let support_sp_652:f64=support_b_648!.v_vy;
if(($logical6938=($logical6937=(support_b_648!.v_g <= f64(0.0)),$logical6937?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6938?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6939=(support_b_648!.v_bounce > f64(0.0)),$logical6939?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6940=this.v_list;for(let $i6941:i32=0;$i6941<$items6940.length;$i6941++){let support_b_660:Record1889|null=$items6940[$i6941];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6943(((($nullish6944=support_b_660!.v_ramp,($nullish6944==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6944))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6945(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6946(support_R_670,(f64(support_n_672) - f64(1.0))):$get6947(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6948(support_R_670,(f64(support_n_672) - f64(3.0))):$get6949(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1832{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1844{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical6726:bool=false;
let $logical6735:f64=NaN;
let $logical6736:f64=NaN;
let $logical6755:bool=false;
let $nullish6763:f64=NaN;
let $nullish6764:f64=NaN;
let $logical6765:bool=false;
let $logical6766:bool=false;
let $logical6767:bool=false;
let $logical6768:bool=false;
let $logical6770:bool=false;
let $logical6772:bool=false;
let $logical6773:bool=false;
let $logical6778:bool=false;
let $logical6782:bool=false;
let $logical6787:bool=false;
let $logical6829:bool=false;
let $logical6831:bool=false;
let $logical6832:bool=false;
let $logical6833:bool=false;
let $logical6834:bool=false;
let $logical6837:bool=false;
let $logical6838:bool=false;
let $logical6839:bool=false;
let $logical6840:bool=false;
let $logical6861:bool=false;
let $logical6862:bool=false;
let $logical6863:bool=false;
let $logical6864:bool=false;
let $logical6882:bool=false;
let $logical6886:bool=false;
let $logical6887:bool=false;
let $logical6895:bool=false;
let $logical6899:bool=false;
let $logical6903:bool=false;
let $logical6906:bool=false;
let $logical6908:bool=false;
let $logical6928:bool=false;
let $logical6929:bool=false;
let $nullish6933:f64=NaN;
let $logical6937:bool=false;
let $logical6938:bool=false;
let $logical6939:bool=false;
let $nullish6942:Array<f64>=changetype<Array<f64>>(0);
let $nullish6944:Array<f64>=changetype<Array<f64>>(0);
let $nullish6951:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_near_1258:bool=false;
let scene_w0_1190:f64=NaN;
let scene_bot_1188:f64=NaN;
let scene_top_1186:f64=NaN;
let scene_once_1075:((a0:string,a1:f64)=>Map<string,bool>)=changetype<((a0:string,a1:f64)=>Map<string,bool>)>(0);
let scene_sparks_1058:((a0:f64,a1:f64,a2:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64)=>void)>(0);
let scene_puff_1041:((a0:f64,a1:bool,a2:f64)=>void)=changetype<((a0:f64,a1:bool,a2:f64)=>void)>(0);
let scene_pull_1022:(()=>void)=changetype<(()=>void)>(0);
let scene_addSwirl_1015:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_1013:f64=NaN;
let scene_done_1011:Map<string,bool>=changetype<Map<string,bool>>(0);
let scene_rings_1009:Array<Record4370|null>=changetype<Array<Record4370|null>>(0);
let scene_wisps_1007:Array<Record4629|null>=changetype<Array<Record4629|null>>(0);
let scene_swirl_1005:Array<Record3850|null>=changetype<Array<Record3850|null>>(0);
let scene_lights_1003:Lights=changetype<Lights>(0);
let scene_rocks_1001:support_Class616=changetype<support_Class616>(0);
let scene_ps_999:Particles=changetype<Particles>(0);
let scene_SM_997:Array<f64>=changetype<Array<f64>>(0);
let scene_R_990:Rng=changetype<Rng>(0);
let scene_RX_988:f64=NaN;
let scene_C_986:Array<f64>=changetype<Array<f64>>(0);
let scene_ry_902:f64=NaN;
let scene_spin_898:f64=NaN;
let scene_rx_897:f64=NaN;
let scene_C_896:Array<f64>=changetype<Array<f64>>(0);
let support_n_787:f64=NaN;
let support_R_785:Array<f64>=changetype<Array<f64>>(0);
let support_lean_781:f64=NaN;
let support_w_780:f64=NaN;
let support_h_779:f64=NaN;
let support_base_778:f64=NaN;
let support_x_777:f64=NaN;
let shape_rot_580:f64=NaN;
let shape_n_579:f64=NaN;
let shape_r_578:f64=NaN;
let shape_cy_577:f64=NaN;
let shape_cx_576:f64=NaN;
function numbers_fn367(numbers_a_368:f64=NaN,numbers_b_369:f64=NaN,numbers_x_370:f64=NaN):f64{return (((numbers_b_369 == numbers_a_368)?0.0:(f64(((f64(numbers_x_370) - f64(numbers_a_368)))) / f64(((f64(numbers_b_369) - f64(numbers_a_368)))))));
return NaN;}
function numbers_fn380(numbers_x_381:f64=NaN,numbers_a0_382:f64=NaN,numbers_a1_383:f64=NaN,numbers_b0_384:f64=NaN,numbers_b1_385:f64=NaN):f64{return lerp(numbers_b0_384,numbers_b1_385,numbers_invLerp_361(numbers_a0_382,numbers_a1_383,numbers_x_381));
return NaN;}
function numbers_fn391(numbers_x_392:f64=NaN):f64{return (f64(numbers_x_392) - f64(Math.floor(numbers_x_392)));
return NaN;}
function numbers_fn400(numbers_t_401:f64=NaN,numbers_t0_402:f64=NaN,numbers_t1_403:f64=NaN):f64{return clamp((f64(((f64(numbers_t_401) - f64(numbers_t0_402)))) / f64(((f64(numbers_t1_403) - f64(numbers_t0_402))))));
return NaN;}
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6726=(numbers_t_412 <= f64(numbers_t0_413)),$logical6726?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6727((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6728()):Array<Array<f64>|null>{const $bind6729:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6729.v_jag)?0.22:$bind6729.v_jag);let shape_depth_482:f64=(isNaN($bind6729.v_depth)?5.0:$bind6729.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6730(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6732:Array<f64>|null=$get6731(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6732![0];let shape_ay_495:f64=$bind6732![1];const $bind6734:Array<f64>|null=$get6733(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6734![0];let shape_by_500:f64=$bind6734![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6738(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6735=shape_L_506,truth($logical6735)?$logical6735:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6736=shape_L_506,truth($logical6736)?$logical6736:1.0)))))) * f64(shape_off_508))))],$get6737(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6739()):Array<Array<Array<f64>|null>>{const $bind6740:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6740.v_count)?3.0:$bind6740.v_count);let shape_len_520:f64=(isNaN($bind6740.v_len)?20.0:$bind6740.v_len);let shape_jag_522:f64=(isNaN($bind6740.v_jag)?0.3:$bind6740.v_jag);let shape_spread_524:f64=(isNaN($bind6740.v_spread)?0.9:$bind6740.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6742:Array<f64>|null=$get6741(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6742![0];let shape_y_535:f64=$bind6742![1];const $bind6744:Array<f64>|null=$get6743(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6744![0];let shape_py_540:f64=$bind6744![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6745(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6750(shape_n_579,shape_fn585);
return changetype<Array<Array<f64>>>(0);}
function shape_fn585(shape___586:f64=NaN,shape_i_587:f64=NaN):Array<f64>{return [(f64(shape_cx_576) + f64((f64(cos((f64(shape_rot_580) + f64((f64(((f64(shape_i_587) * f64(TAU)))) / f64(shape_n_579)))))) * f64(shape_r_578)))),(f64(shape_cy_577) + f64((f64(sin((f64(shape_rot_580) + f64((f64(((f64(shape_i_587) * f64(TAU)))) / f64(shape_n_579)))))) * f64(shape_r_578))))];
return changetype<Array<f64>>(0);}
function shape_trail_464(shape_pos_595:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shape_t_596:f64=NaN,shape_n_597:f64=NaN,shape_dt_598:f64=NaN):Array<f64>{let shape_out_600:Array<f64>=[];
{let shape_i_602:f64=0.0;for(;(shape_i_602 < f64(shape_n_597));shape_i_602++)shape_out_600.push(shape_pos_595(Math.max(0.0,(f64(shape_t_596) - f64((f64(shape_i_602) * f64(shape_dt_598)))))));}
return shape_out_600;
return changetype<Array<f64>>(0);}
function support_fn625($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_604(support_p_697:Writer=changetype<Writer>(0),support_x_698:f64=NaN,support_y_699:f64=NaN,support_L_700:f64=NaN,support_k_701:f64=NaN,support_ramp_702:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_700 < f64(1.0)))return;
let support_R_704:Array<f64>=$array6752((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6753(support_R_704,(f64(support_n_706) - f64(2.0))):$get6754(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6755=(support_r_736 <= f64(0.0)),$logical6755?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6756((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6757(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6758(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6759(support_R_747,(f64(support_n_749) - f64(3.0))):$get6760(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2675=$object6761()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6762((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6763=support_opts_783.v_a,(isNaN($nullish6763)?1.0:$nullish6763));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6764=support_opts_783.v_glint,(isNaN($nullish6764)?-(1.0):$nullish6764));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6768=($logical6766=($logical6765=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6765?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6766?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6768?true:(($logical6767=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6767?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6769(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6770=(support_glint_802 >= f64(0.0)),$logical6770?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6771(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6773=($logical6772=(support_u_813 >= f64(0.0)),$logical6772?(support_u_813 <= f64(1.0)):false),$logical6773?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_radius_833(scene_t_867:f64=NaN,scene_RX_868:f64=NaN):f64{if((scene_t_867 < f64(scene_OPEN_843)))return (f64(scene_RX_868) * f64(ease_outBack(clamp((f64(scene_t_867) / f64(scene_OPEN_843))),2.2)));
if((scene_t_867 < f64(scene_SHUT_849)))return (f64(scene_RX_868) * f64(((f64((f64(1.0) + f64((f64(0.035) * f64(sin((f64(scene_t_867) * f64(9.0)))))))) + f64((f64(0.1) * f64(exp((f64(-((pow(((f64((f64(scene_t_867) - f64(scene_BURST_847))) - f64(0.05))),2.0)))) / f64(0.006))))))))));
let scene_k_870:f64=clamp((f64(((f64(scene_t_867) - f64(scene_SHUT_849)))) / f64(((f64(scene_POP_851) - f64(scene_SHUT_849))))));
return (f64(scene_RX_868) * f64((((scene_k_870 < f64(0.35))?(f64(1.0) + f64((f64(0.1) * f64(sin((f64((f64(((f64(scene_k_870) / f64(0.35)))) * f64(Math.PI))) * f64(0.5))))))):(f64(1.1) * f64(((f64(1.0) - f64(pow((f64(((f64(scene_k_870) - f64(0.35)))) / f64(0.65)),1.6))))))))));
return NaN;}
function scene_fn876(scene_t_877:f64=NaN):f64{return (f64((f64((f64(scene_t_877) * f64(2.4))) + f64((f64(1.5) * f64(smooth((f64(scene_BURST_847) - f64(0.1)),(f64(scene_BURST_847) + f64(0.3)),scene_t_877)))))) + f64((f64(10.0) * f64(pow(clamp((f64(((f64(scene_t_877) - f64(scene_SHUT_849)))) / f64(((f64(scene_POP_851) - f64(scene_SHUT_849)))))),2.2)))));
return NaN;}
function scene_fn884(scene_th_885:f64=NaN,scene_spin_886:f64=NaN):f64{return (f64((f64(1.0) + f64((f64(0.05) * f64(noise((f64((f64(scene_th_885) * f64(3.0))) + f64((f64(scene_spin_886) * f64(0.6)))),5.0)))))) + f64((f64(0.035) * f64(noise((f64((f64(scene_th_885) * f64(8.0))) - f64((f64(scene_spin_886) * f64(1.3)))),9.0)))));
return NaN;}
function scene_hole_835(scene_p_895:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,scene_heat_899:f64=NaN,scene_wind_900:f64=2.3):void{scene_C_896=$arg1;scene_rx_897=$arg2;scene_spin_898=$arg3;if((scene_rx_897 < f64(1.0)))return;
scene_ry_902=(f64(scene_rx_897) * f64(scene_SY_853));
scene_p_895.shade((f64(-(scene_rx_897)) - f64(2.0)),(f64(-(scene_ry_902)) - f64(2.0)),(f64(scene_rx_897) + f64(2.0)),(f64(scene_ry_902) + f64(2.0)),scene_fn908);
let scene_n_925:f64=Math.max(40.0,round((f64(scene_rx_897) * f64(5.0))));
{let scene_i_927:f64=0.0;for(;(scene_i_927 < f64(3.0));scene_i_927++){let scene_j_929:f64=0.0;for(;(scene_j_929 <= f64(scene_n_925));scene_j_929++){let scene_q_931:f64=(f64(0.14) + f64((f64(0.82) * f64(((f64(scene_j_929) / f64(scene_n_925)))))));let scene_th_933:f64=(f64((f64(scene_spin_898) + f64((f64(((f64(scene_i_927) * f64(TAU)))) / f64(3.0))))) - f64((f64(scene_wind_900) * f64(Math.log(scene_q_931)))));let scene_lip_935:f64=scene_lipAt_879(scene_th_933,scene_spin_898);
let scene_x_937:f64=(f64((f64((f64(cos(scene_th_933)) * f64(scene_q_931))) * f64(scene_lip_935))) * f64(scene_rx_897));let scene_y_939:f64=(f64((f64((f64(sin(scene_th_933)) * f64(scene_q_931))) * f64(scene_lip_935))) * f64(scene_ry_902));
let scene_c_941:f64=((scene_q_931 > f64(0.8))?(((scene_heat_899 > f64(1.1))?WHITE:$get6774(scene_C_896,6.0))):((scene_q_931 > f64(0.55))?$get6775(scene_C_896,5.0):((scene_q_931 > f64(0.32))?$get6776(scene_C_896,4.0):$get6777(scene_C_896,3.0))));
scene_p_895.dot(scene_x_937,scene_y_939,scene_c_941,((scene_q_931 > f64(0.3))?1.0:(f64(scene_q_931) / f64(0.3))));
if(($logical6778=(scene_q_931 > f64(0.4)),$logical6778?((f64(scene_j_929) % f64(2.0)) == 0.0):false)){let scene_t2_943:f64=(f64(scene_th_933) - f64(0.32));let scene_x2_945:f64=(f64((f64((f64((f64(cos(scene_t2_943)) * f64(scene_q_931))) * f64(0.94))) * f64(scene_lip_935))) * f64(scene_rx_897));let scene_y2_947:f64=(f64((f64((f64((f64(sin(scene_t2_943)) * f64(scene_q_931))) * f64(0.94))) * f64(scene_lip_935))) * f64(scene_ry_902));
scene_p_895.dot(scene_x2_945,scene_y2_947,((scene_q_931 > f64(0.7))?$get6779(scene_C_896,4.0):$get6780(scene_C_896,3.0)),0.85);}}}}
scene_p_895.glow(0.0,0.0,(f64(scene_rx_897) * f64(0.45)),$get6781(scene_C_896,3.0),(f64(0.35) * f64(scene_heat_899)));}
function scene_fn908(scene_x_909:f64=NaN,scene_y_910:f64=NaN,scene_out_911:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_913:f64=(f64(scene_x_909) / f64(scene_rx_897));let scene_v_915:f64=(f64(scene_y_910) / f64(scene_ry_902));let scene_q_917:f64=hypot(scene_u_913,scene_v_915);let scene_th_919:f64=atan2(scene_v_915,scene_u_913);let scene_lip_921:f64=scene_lipAt_879(scene_th_919,scene_spin_898);
if((scene_q_917 > f64(scene_lip_921)))return NaN;
let scene_w_923:f64=(f64(scene_q_917) / f64(scene_lip_921));
(scene_out_911.c = (($logical6782=(scene_v_915 < f64(0.0)),$logical6782?(scene_w_923 > f64(0.72)):false)?(((scene_w_923 > f64(0.86))?$get6783(scene_C_896,2.0):$get6784(scene_C_896,1.0))):((scene_w_923 > f64(0.55))?$get6785(scene_C_896,0.0):scene_VOID_855)));
return NaN;}
function scene_lip_837(scene_p_956:Writer=changetype<Writer>(0),scene_C_957:Array<f64>=changetype<Array<f64>>(0),scene_rx_958:f64=NaN,scene_spin_959:f64=NaN,scene_heat_960:f64=NaN,scene_near_961:bool=false):void{if((scene_rx_958 < f64(1.0)))return;
let scene_ry_963:f64=(f64(scene_rx_958) * f64(scene_SY_853));let scene_n_965:f64=Math.ceil((f64(scene_rx_958) * f64(7.0)));
{let scene_j_967:f64=0.0;for(;(scene_j_967 < f64(scene_n_965));scene_j_967++){let scene_th_969:f64=(f64(((f64(scene_j_967) / f64(scene_n_965)))) * f64(TAU));let scene_s_971:f64=sin(scene_th_969);
if((((scene_s_971 >= f64(0.0))) != scene_near_961))continue;
let scene_l_973:f64=scene_lipAt_879(scene_th_969,scene_spin_959);let scene_x_975:f64=(f64((f64(cos(scene_th_969)) * f64(scene_rx_958))) * f64(scene_l_973));let scene_y_977:f64=(f64((f64(scene_s_971) * f64(scene_ry_963))) * f64(scene_l_973));let scene_f_979:f64=noise((f64((f64(scene_th_969) * f64(9.0))) + f64((f64(scene_spin_959) * f64(3.0)))),13.0);
scene_p_956.dot((f64(cos(scene_th_969)) * f64(((f64((f64(scene_rx_958) * f64(scene_l_973))) + f64(1.2))))),(f64(scene_s_971) * f64(((f64((f64(scene_ry_963) * f64(scene_l_973))) + f64(1.0))))),$get6786(scene_C_957,1.0));
scene_p_956.dot(scene_x_975,scene_y_977,(scene_near_961?((($logical6787=(scene_f_979 > f64(-(0.3))),$logical6787?true:(scene_heat_960 > f64(1.1)))?WHITE:$get6788(scene_C_957,6.0))):((scene_f_979 > f64(0.2))?$get6789(scene_C_957,6.0):$get6790(scene_C_957,5.0))));
if(((f64(scene_j_967) % f64(6.0)) == 0.0))scene_p_956.glow(scene_x_975,scene_y_977,7.0,$get6791(scene_C_957,5.0),(f64(((scene_near_961?0.3:0.2))) * f64(Math.min(1.4,scene_heat_960))));}}}
function scene_create_839(scene_o_984:Record1266=changetype<Record1266>(0)):Record4192{scene_C_986=fit(scene_o_984.v_palette,8.0);scene_RX_988=scene_o_984.v_width;scene_R_990=new Rng(scene_o_984.v_seed);let scene_floor_992:((a0:f64)=>f64)=scene_fn995;
scene_SM_997=[mix($get6792(scene_C_986,4.0),scene_FUME_857,0.4),mix($get6793(scene_C_986,3.0),scene_FUME_857,0.3),mix($get6794(scene_C_986,5.0),scene_FUME_857,0.55)];
scene_ps_999=new Particles(scene_R_990,scene_floor_992,[$get6800(scene_C_986,7.0),$get6801(scene_C_986,6.0),$get6802(scene_C_986,5.0),$get6803(scene_C_986,3.0)],0);
scene_rocks_1001=new support_Class616($object6804(scene_floor_992));scene_lights_1003=new Lights();
scene_swirl_1005=[];scene_wisps_1007=[];scene_rings_1009=[];
scene_done_1011=new Map<string,bool>();
scene_t_1013=0.0;
scene_addSwirl_1015=scene_fn1019;
scene_pull_1022=scene_fn1025;
scene_puff_1041=scene_fn1047;
scene_sparks_1058=scene_fn1064;
scene_once_1075=scene_fn1080;
return $object6805(scene_fn1086,scene_fn1150,scene_fn1171);
scene_drawSwirl_1227
return changetype<Record4192>(0);}
function scene_fn995($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1019(scene_r0_1020:f64=NaN):f64{return scene_swirl_1005.push($object6806(scene_R_990.range(0.0,TAU),scene_r0_1020,scene_R_990.range(2.2,4.0),scene_R_990.range(0.3,0.7),[WHITE,$get6810(scene_C_986,6.0),$get6811(scene_C_986,6.0),$get6812(scene_C_986,5.0)][i32(Math.floor(scene_R_990.next()*[WHITE,$get6813(scene_C_986,6.0),$get6814(scene_C_986,6.0),$get6815(scene_C_986,5.0)].length))]));
return NaN;}
function scene_fn1025():void{let scene_a_1027:f64=scene_R_990.range((f64(Math.PI) * f64(1.03)),(f64(Math.PI) * f64(1.97)));let scene_D_1029:f64=scene_R_990.range(40.0,86.0);let scene_T_1031:f64=scene_R_990.range(0.24,0.42);
let scene_x_1033:f64=(f64((f64(cos(scene_a_1027)) * f64(scene_D_1029))) * f64(1.08));let scene_y_1035:f64=(f64((f64(sin(scene_a_1027)) * f64(scene_D_1029))) * f64(0.85));let scene_l_1037:f64=hypot(scene_x_1033,scene_y_1035);let scene_v_1039:f64=(f64(((f64(0.6) * f64(scene_l_1037)))) / f64(((f64(1.0) - f64(exp((f64(-(0.6)) * f64(scene_T_1031))))))));
scene_ps_999.spawn(1.0,scene_x_1033,scene_y_1035,(f64(((f64(-(scene_x_1033)) / f64(scene_l_1037)))) * f64(scene_v_1039)),(f64(((f64(-(scene_y_1035)) / f64(scene_l_1037)))) * f64(scene_v_1039)),scene_T_1031,[WHITE,$get6821(scene_C_986,6.0),$get6822(scene_C_986,5.0),$get6823(scene_C_986,5.0),$get6824(scene_C_986,4.0)][i32(Math.floor(scene_R_990.next()*[WHITE,$get6825(scene_C_986,6.0),$get6826(scene_C_986,5.0),$get6827(scene_C_986,5.0),$get6828(scene_C_986,4.0)].length))],scene_R_990.range(1.0,1.7));}
function scene_fn1047(scene_n_1048:f64=NaN,scene_big_1049:bool=false,scene_sp_1050:f64=NaN):void{{let scene_i_1052:f64=0.0;for(;(scene_i_1052 < f64(scene_n_1048));scene_i_1052++){let scene_a_1054:f64=scene_R_990.range(0.0,TAU);let scene_d_1056:f64=(f64(scene_R_990.range(0.0,0.55)) * f64(scene_RX_988));
scene_ps_999.spawn(8.0,(f64(cos(scene_a_1054)) * f64(scene_d_1056)),(f64((f64((f64(sin(scene_a_1054)) * f64(scene_d_1056))) * f64(scene_SY_853))) - f64(2.0)),(f64((f64(scene_R_990.range(-(1.0),1.0)) * f64(scene_sp_1050))) * f64(0.6)),(f64(-(scene_R_990.range(0.4,1.0))) * f64(scene_sp_1050)),(f64(scene_R_990.range(1.2,2.2)) * f64(((scene_big_1049?1.15:0.8)))),scene_SM_997[i32(Math.floor(scene_R_990.next()*scene_SM_997.length))],(f64(scene_R_990.range(2.8,4.6)) * f64(((scene_big_1049?1.15:0.9)))),(scene_big_1049?scene_R_990.range(0.0,0.3):scene_R_990.range(0.0,0.1)),(scene_big_1049?support_PF_612.v_BIG:0.0));}}}
function scene_fn1064(scene_n_1065:f64=NaN,scene_up_1066:f64=NaN,scene_spread_1067:f64=NaN):void{{let scene_i_1069:f64=0.0;for(;(scene_i_1069 < f64(scene_n_1065));scene_i_1069++){let scene_a_1071:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_990.range(-(scene_spread_1067),scene_spread_1067)));let scene_sp_1073:f64=(f64(scene_R_990.range(0.5,1.0)) * f64(scene_up_1066));
scene_ps_999.spawn(0.0,(f64(scene_R_990.range(-(0.5),0.5)) * f64(scene_RX_988)),-(1.0),(f64(cos(scene_a_1071)) * f64(scene_sp_1073)),(f64(sin(scene_a_1071)) * f64(scene_sp_1073)),scene_R_990.range(0.35,0.8));}}}
function scene_fn1080(scene_k_1081:string="",scene_at_1082:f64=NaN):Map<string,bool>{return ($logical6831=($logical6829=!((scene_done_1011.has(scene_k_1081)?scene_done_1011.get(scene_k_1081):false)),$logical6829?(scene_t_1013 >= f64(scene_at_1082)):false),$logical6831?scene_done_1011.set(scene_k_1081,true):changetype<Map<string,bool>>(0));
return changetype<Map<string,bool>>(0);}
function scene_fn1086(scene_dt_1087:f64=NaN):void{(scene_t_1013 += scene_dt_1087);
let scene_shutting_1089:bool=($logical6832=(scene_t_1013 > f64(scene_SHUT_849)),$logical6832?(scene_t_1013 < f64(scene_POP_851)):false);
if(($logical6834=(($logical6833=(scene_t_1013 < f64((f64(scene_OPEN_843) + f64(0.15)))),$logical6833?true:scene_shutting_1089)),$logical6834?scene_R_990.chance(0.55):false)){let scene_s_1091:f64=scene_R_990.sign();let scene_D_1093:f64=scene_R_990.range((f64(scene_RX_988) * f64(1.3)),(f64(scene_RX_988) * f64(2.4)));let scene_T_1095:f64=scene_R_990.range(0.18,0.3);let scene_v_1097:f64=(f64(((f64(scene_D_1093) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1095)))) - f64(1.0)))));
scene_ps_999.spawn(2.0,(f64(scene_s_1091) * f64(scene_D_1093)),-(scene_R_990.range(0.0,3.0)),(f64(-(scene_s_1091)) * f64(scene_v_1097)),scene_R_990.range(-(2.0),2.0),scene_T_1095,(scene_R_990.chance(0.5)?$get6835(scene_C_986,6.0):$get6836(scene_C_986,5.0)));}
if(($logical6838=($logical6837=(scene_t_1013 > f64(0.1)),$logical6837?(scene_t_1013 < f64((f64(scene_POP_851) - f64(0.1)))):false),$logical6838?scene_R_990.chance((scene_shutting_1089?0.85:((scene_t_1013 < f64(scene_BURST_847))?0.55:0.1))):false))scene_pull_1022();
if(($logical6840=($logical6839=(scene_t_1013 < f64(scene_POP_851)),$logical6839?(scene_t_1013 > f64(0.12)):false),$logical6840?scene_R_990.chance((scene_shutting_1089?0.5:0.25)):false))scene_addSwirl_1015(scene_R_990.range(1.1,1.5));
if((scene_once_1075("open",(f64(scene_OPEN_843) * f64(0.7)))!=null)){scene_lights_1003.add(0.0,-(8.0),50.0,$get6841(scene_C_986,4.0),0.75,0.45);
scene_rings_1009.push($object6842(scene_t_1013,0.42,(f64(scene_RX_988) * f64(0.8)),(f64(scene_RX_988) * f64(1.9)),2.5,true));
{let scene_i_1099:f64=0.0;for(;(scene_i_1099 < f64(8.0));scene_i_1099++)scene_ps_999.spawn(5.0,(f64((f64(scene_R_990.sign()) * f64(scene_R_990.range(0.7,1.1)))) * f64(scene_RX_988)),-(1.0),(f64(scene_R_990.sign()) * f64(scene_R_990.range(10.0,45.0))),-(scene_R_990.range(4.0,14.0)),scene_R_990.range(0.4,0.7),scene_DUST_861,scene_R_990.range(1.5,3.0));}}
if((scene_once_1075("b0",$get6844(scene_BELCH_845,0.0))!=null))((scene_puff_1041(6.0,false,34.0) , scene_sparks_1058(8.0,210.0,0.55)) , scene_lights_1003.add(0.0,-(6.0),44.0,$get6845(scene_C_986,4.0),0.6,0.3));
if((scene_once_1075("b1",$get6846(scene_BELCH_845,1.0))!=null))((scene_puff_1041(8.0,false,40.0) , scene_sparks_1058(12.0,240.0,0.6)) , scene_lights_1003.add(0.0,-(6.0),48.0,$get6847(scene_C_986,4.0),0.65,0.3));
if((scene_once_1075("burst",scene_BURST_847)!=null)){scene_lights_1003.add(0.0,-(26.0),74.0,$get6848(scene_C_986,4.0),1.0,0.75);
scene_lights_1003.add(0.0,-(10.0),40.0,WHITE,0.85,0.14);
$push6851(scene_rings_1009,$object6849(scene_t_1013,0.55,(f64(scene_RX_988) * f64(1.0)),(f64(scene_RX_988) * f64(2.5)),3.5,true),$object6850((f64(scene_t_1013) + f64(0.06)),0.45,(f64(scene_RX_988) * f64(0.8)),(f64(scene_RX_988) * f64(1.8)),2.0,false));
scene_puff_1041(18.0,true,70.0);
scene_sparks_1058(34.0,400.0,0.8);
{let scene_i_1101:f64=0.0;for(;(scene_i_1101 < f64(5.0));scene_i_1101++){let scene_a_1103:f64=(f64((f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(scene_i_1101) - f64(2.0)))) * f64(0.27))))) + f64(scene_R_990.range(-(0.08),0.08)));let scene_sp_1105:f64=scene_R_990.range(185.0,235.0);
scene_wisps_1007.push($object6852(scene_R_990.range(-(4.0),4.0),-(2.0),(f64(cos(scene_a_1103)) * f64(scene_sp_1105)),(f64(sin(scene_a_1103)) * f64(scene_sp_1105)),scene_R_990.range(0.75,1.0),1.0,[],0.0,scene_R_990.range(0.0,TAU)));}}
{let scene_i_1107:f64=0.0;for(;(scene_i_1107 < f64(12.0));scene_i_1107++)scene_rocks_1001.add($object6854(support_B_614.v_CHUNK,(f64((f64(scene_R_990.sign()) * f64(scene_R_990.range(0.75,1.05)))) * f64(scene_RX_988)),-(1.0),scene_R_990.range(-(100.0),100.0),-(scene_R_990.range(150.0,280.0)),1.0,0.4,0.3,scene_R_990.range(1.3,1.9),scene_R_990.range(0.0,TAU),scene_R_990.range(-(14.0),14.0),scene_R_990.range(1.0,2.4),scene_STONE_859));}
{let scene_i_1109:f64=0.0;for(;(scene_i_1109 < f64(14.0));scene_i_1109++)scene_ps_999.spawn(6.0,(f64(scene_R_990.range(-(0.8),0.8)) * f64(scene_RX_988)),-(scene_R_990.range(4.0,34.0)),scene_R_990.range(-(30.0),30.0),-(scene_R_990.range(10.0,60.0)),scene_R_990.range(0.5,1.1),[WHITE,$get6857(scene_C_986,6.0),$get6858(scene_C_986,5.0)][i32(Math.floor(scene_R_990.next()*[WHITE,$get6859(scene_C_986,6.0),$get6860(scene_C_986,5.0)].length))],scene_R_990.range(0.8,2.0));}}
if(($logical6862=($logical6861=(scene_t_1013 > f64(scene_OPEN_843)),$logical6861?(scene_t_1013 < f64(scene_SHUT_849)):false),$logical6862?scene_R_990.chance(0.16):false))scene_puff_1041(1.0,false,22.0);
if(($logical6864=($logical6863=(scene_t_1013 > f64(scene_OPEN_843)),$logical6863?(scene_t_1013 < f64((f64(scene_SHUT_849) + f64(0.1)))):false),$logical6864?scene_R_990.chance(0.06):false))scene_sparks_1058(1.0,160.0,0.4);
if((scene_once_1075("pop",scene_POP_851)!=null)){scene_lights_1003.add(0.0,-(4.0),50.0,$get6865(scene_C_986,4.0),0.95,0.5);
scene_lights_1003.add(0.0,-(2.0),28.0,WHITE,0.9,0.12);
scene_rings_1009.push($object6866(scene_t_1013,0.35,2.0,(f64(scene_RX_988) * f64(1.9)),2.5,true));
{let scene_i_1111:f64=0.0;for(;(scene_i_1111 < f64(18.0));scene_i_1111++){let scene_a_1113:f64=scene_R_990.range(-(Math.PI),0.0);let scene_sp_1115:f64=scene_R_990.range(90.0,270.0);
scene_ps_999.spawn(0.0,0.0,-(1.0),(f64(cos(scene_a_1113)) * f64(scene_sp_1115)),(f64((f64(sin(scene_a_1113)) * f64(scene_sp_1115))) * f64(0.8)),scene_R_990.range(0.25,0.6));}}
{let scene_i_1117:f64=0.0;for(;(scene_i_1117 < f64(9.0));scene_i_1117++){let scene_a_1119:f64=scene_R_990.range(0.0,TAU);let scene_sp_1121:f64=scene_R_990.range(30.0,95.0);
scene_ps_999.spawn(6.0,0.0,-(2.0),(f64(cos(scene_a_1119)) * f64(scene_sp_1121)),(f64((f64((f64(sin(scene_a_1119)) * f64(scene_sp_1121))) * f64(0.5))) - f64(20.0)),scene_R_990.range(0.4,0.9),[WHITE,$get6869(scene_C_986,6.0)][i32(Math.floor(scene_R_990.next()*[WHITE,$get6870(scene_C_986,6.0)].length))],scene_R_990.range(0.8,1.8));}}
{let scene_i_1123:f64=0.0;for(;(scene_i_1123 < f64(6.0));scene_i_1123++)scene_ps_999.spawn(8.0,scene_R_990.range(-(6.0),6.0),-(scene_R_990.range(1.0,4.0)),scene_R_990.range(-(34.0),34.0),-(scene_R_990.range(10.0,30.0)),scene_R_990.range(0.8,1.3),$get6871(scene_SM_997,2.0),scene_R_990.range(2.5,4.5));}
{let scene_i_1125:f64=0.0;for(;(scene_i_1125 < f64(14.0));scene_i_1125++)scene_ps_999.spawn(6.0,(f64((f64(scene_R_990.range(-(1.0),1.0)) * f64(scene_RX_988))) * f64(0.9)),-(scene_R_990.range(0.5,2.0)),scene_R_990.range(-(4.0),4.0),-(scene_R_990.range(0.0,4.0)),scene_R_990.range(0.6,1.4),[$get6875(scene_C_986,6.0),$get6876(scene_C_986,5.0),$get6877(scene_C_986,5.0)][i32(Math.floor(scene_R_990.next()*[$get6878(scene_C_986,6.0),$get6879(scene_C_986,5.0),$get6880(scene_C_986,5.0)].length))],scene_R_990.range(0.4,0.9),scene_R_990.range(0.0,0.25));}}
{let scene_i_1127:f64=(f64(scene_swirl_1005.length) - f64(1.0));for(;(scene_i_1127 >= f64(0.0));scene_i_1127--){let scene_s_1129:Record3850|null=$get6881(scene_swirl_1005,scene_i_1127);let scene_k_1131:f64=(scene_shutting_1089?2.4:1.0);
(scene_s_1129!.v_a += (f64((f64((f64(scene_s_1129!.v_w) * f64(scene_k_1131))) * f64(scene_dt_1087))) * f64(((f64(1.4) / f64(Math.max(0.3,scene_s_1129!.v_r)))))));
(scene_s_1129!.v_r -= (f64((f64(scene_s_1129!.v_in) * f64(scene_k_1131))) * f64(scene_dt_1087)));
if(($logical6882=(scene_s_1129!.v_r < f64(0.25)),$logical6882?true:(scene_t_1013 > f64(scene_POP_851))))scene_swirl_1005.splice(i32(scene_i_1127),i32(1.0));}}
{let scene_i_1133:f64=(f64(scene_wisps_1007.length) - f64(1.0));for(;(scene_i_1133 >= f64(0.0));scene_i_1133--){let scene_w_1135:Record4629|null=$get6883(scene_wisps_1007,scene_i_1133);
scene_w_1135!.v_tr.unshift([scene_w_1135!.v_x,scene_w_1135!.v_y]);
if((scene_w_1135!.v_tr.length > f64(12.0)))scene_w_1135!.v_tr.pop();
if(($logical6887=(((scene_w_1135!.v_life -= scene_dt_1087)) <= f64(0.0)),$logical6887?true:(($logical6886=(scene_w_1135!.v_vy > f64(0.0)),$logical6886?(scene_w_1135!.v_y > f64(-(2.0))):false)))){{let scene_j_1137:f64=0.0;for(;(scene_j_1137 < f64(8.0));scene_j_1137++){let scene_a_1139:f64=scene_R_990.range(0.0,TAU);let scene_sp_1141:f64=scene_R_990.range(30.0,120.0);
scene_ps_999.spawn(0.0,scene_w_1135!.v_x,scene_w_1135!.v_y,(f64((f64(cos(scene_a_1139)) * f64(scene_sp_1141))) + f64((f64(scene_w_1135!.v_vx) * f64(0.2)))),(f64((f64(sin(scene_a_1139)) * f64(scene_sp_1141))) + f64((f64(scene_w_1135!.v_vy) * f64(0.2)))),scene_R_990.range(0.2,0.5));}}
scene_ps_999.spawn(6.0,scene_w_1135!.v_x,scene_w_1135!.v_y,0.0,-(6.0),0.45,WHITE,2.4);
scene_lights_1003.add(scene_w_1135!.v_x,scene_w_1135!.v_y,24.0,$get6888(scene_C_986,5.0),0.65,0.25);
scene_wisps_1007.splice(i32(scene_i_1133),i32(1.0));
continue;}
(scene_w_1135!.v_vy += (f64(360.0) * f64(scene_dt_1087)));
(scene_w_1135!.v_vx += (f64((f64(sin((f64((f64(((f64(scene_w_1135!.v_max) - f64(scene_w_1135!.v_life)))) * f64(16.0))) + f64(scene_w_1135!.v_ph)))) * f64(160.0))) * f64(scene_dt_1087)));
(scene_w_1135!.v_vx -= (f64((f64(scene_w_1135!.v_vx) * f64(1.1))) * f64(scene_dt_1087)));
(scene_w_1135!.v_vy -= (f64((f64(scene_w_1135!.v_vy) * f64(1.1))) * f64(scene_dt_1087)));
(scene_w_1135!.v_x += (f64(scene_w_1135!.v_vx) * f64(scene_dt_1087)));
(scene_w_1135!.v_y += (f64(scene_w_1135!.v_vy) * f64(scene_dt_1087)));
{(scene_w_1135!.v_acc += scene_dt_1087)for(;(scene_w_1135!.v_acc > f64(0.03));(scene_w_1135!.v_acc -= 0.03))scene_ps_999.spawn(8.0,scene_w_1135!.v_x,scene_w_1135!.v_y,(f64(scene_w_1135!.v_vx) * f64(0.05)),(f64((f64(scene_w_1135!.v_vy) * f64(0.05))) - f64(4.0)),scene_R_990.range(0.6,1.0),$get6889(scene_SM_997,0.0),scene_R_990.range(1.5,2.4));}
if(scene_R_990.chance(0.3))scene_ps_999.spawn(1.0,scene_w_1135!.v_x,scene_w_1135!.v_y,(f64((f64(-(scene_w_1135!.v_vx)) * f64(0.2))) + f64(scene_R_990.range(-(15.0),15.0))),(f64((f64(-(scene_w_1135!.v_vy)) * f64(0.2))) + f64(scene_R_990.range(-(15.0),15.0))),scene_R_990.range(0.2,0.4),$get6890(scene_C_986,6.0),0.6);}}
{let scene_i_1143:f64=(f64(scene_rings_1009.length) - f64(1.0));for(;(scene_i_1143 >= f64(0.0));scene_i_1143--)if(((f64(scene_t_1013) - f64($get6891(scene_rings_1009,scene_i_1143)!.v_t0)) > f64($get6892(scene_rings_1009,scene_i_1143)!.v_life)))scene_rings_1009.splice(i32(scene_i_1143),i32(1.0));}
scene_rocks_1001.update(scene_dt_1087);
{const $items6893=scene_rocks_1001.v_list;for(let $i6894:i32=0;$i6894<$items6893.length;$i6894++){let scene_b_1145:Record1889|null=$items6893[$i6894];if(($logical6895=scene_b_1145!.v_rest,$logical6895?!(scene_b_1145!.v_dusted):false)){(scene_b_1145!.v_dusted = true);
{let scene_i_1147:f64=0.0;for(;(scene_i_1147 < f64(2.0));scene_i_1147++)scene_ps_999.spawn(5.0,(f64(scene_b_1145!.v_x) + f64(scene_R_990.range(-(1.5),1.5))),-(0.5),(f64(scene_R_990.sign()) * f64(scene_R_990.range(6.0,30.0))),-(scene_R_990.range(2.0,12.0)),scene_R_990.range(0.3,0.6),scene_DUST_861,scene_R_990.range(1.2,2.4));}}}}
scene_ps_999.update(scene_dt_1087);
scene_lights_1003.update(scene_dt_1087);}
function scene_fn1150(scene_p_1151:Writer=changetype<Writer>(0)):void{let scene_rx_1153:f64=scene_radius_833(scene_t_1013,scene_RX_988);let scene_spin_1155:f64=scene_spinAt_872(scene_t_1013);let scene_heat_1157:f64=(f64((f64(0.85) + f64((f64(0.15) * f64(sin((f64(scene_t_1013) * f64(7.0)))))))) + f64((f64(0.6) * f64(exp((f64(-((pow(((f64(scene_t_1013) - f64(scene_BURST_847))),2.0)))) / f64(0.01)))))));
if((scene_t_1013 < f64(scene_POP_851))){scene_p_1151.glow(0.0,-(4.0),(f64((f64(scene_rx_1153) * f64(1.8))) + f64(10.0)),$get6896(scene_C_986,4.0),(f64(0.32) * f64(clamp((f64(scene_rx_1153) / f64(scene_RX_988))))));
scene_p_1151.glowLine(0.0,-(2.0),0.0,-(44.0),(f64((f64(scene_rx_1153) * f64(0.7))) + f64(6.0)),$get6897(scene_C_986,4.0),(f64(0.16) * f64(clamp((f64(scene_rx_1153) / f64(scene_RX_988))))));}
if((scene_t_1013 < f64((f64(scene_OPEN_843) * f64(0.6))))){let scene_k_1159:f64=(f64(scene_t_1013) / f64(((f64(scene_OPEN_843) * f64(0.6)))));let scene_L_1161:f64=(f64((f64(scene_RX_988) * f64(1.1))) * f64(ease_outCubic(scene_k_1159)));
scene_p_1151.lineFn(-(scene_L_1161),0.0,scene_L_1161,0.0,scene_fn1165);
scene_p_1151.glowLine(-(scene_L_1161),0.0,scene_L_1161,0.0,7.0,$get6898(scene_C_986,5.0),0.6);}
if(($logical6899=(scene_t_1013 > f64((f64(scene_OPEN_843) * f64(0.35)))),$logical6899?(scene_t_1013 < f64(scene_POP_851)):false)){scene_hole_835(scene_p_1151,scene_C_986,scene_rx_1153,scene_spin_1155,(f64(scene_heat_1157) + f64((f64(0.4) * f64(smooth(scene_SHUT_849,scene_POP_851,scene_t_1013))))),(f64(2.3) + f64((f64(2.6) * f64(smooth(scene_SHUT_849,(f64(scene_POP_851) - f64(0.05)),scene_t_1013))))));
scene_lip_837(scene_p_1151,scene_C_986,scene_rx_1153,scene_spin_1155,scene_heat_1157,false);}
{const $items6900=scene_rings_1009;for(let $i6901:i32=0;$i6901<$items6900.length;$i6901++){let scene_r_1168:Record4370|null=$items6900[$i6901];scene_ring_841(scene_p_1151,scene_C_986,scene_r_1168,scene_t_1013,false);}}
scene_drawSwirl_1227(scene_p_1151,false);
scene_ps_999.draw(1);}
function scene_fn1165(scene_u_1166:f64=NaN):f64{return (((Math.abs((f64(scene_u_1166) - f64(0.5))) < f64(0.3))?WHITE:$get6902(scene_C_986,6.0)));
return NaN;}
function scene_fn1171(scene_p_1172:Writer=changetype<Writer>(0)):void{let scene_rx_1174:f64=scene_radius_833(scene_t_1013,scene_RX_988);let scene_spin_1176:f64=scene_spinAt_872(scene_t_1013);let scene_heat_1178:f64=(f64((f64(0.85) + f64((f64(0.15) * f64(sin((f64(scene_t_1013) * f64(7.0)))))))) + f64((f64(0.6) * f64(exp((f64(-((pow(((f64(scene_t_1013) - f64(scene_BURST_847))),2.0)))) / f64(0.01)))))));
if(($logical6903=(scene_t_1013 > f64((f64(scene_OPEN_843) * f64(0.35)))),$logical6903?(scene_t_1013 < f64(scene_POP_851)):false))scene_lip_837(scene_p_1172,scene_C_986,scene_rx_1174,scene_spin_1176,scene_heat_1178,true);
{const $items6904=scene_rings_1009;for(let $i6905:i32=0;$i6905<$items6904.length;$i6905++){let scene_r_1180:Record4370|null=$items6904[$i6905];scene_ring_841(scene_p_1172,scene_C_986,scene_r_1180,scene_t_1013,true);}}
scene_drawSwirl_1227(scene_p_1172,true);
let scene_b_1182:f64=(f64(scene_t_1013) - f64(scene_BURST_847));
if(($logical6906=(scene_b_1182 > f64(0.0)),$logical6906?(scene_b_1182 < f64(0.45)):false)){let scene_k_1184:f64=(f64(scene_b_1182) / f64(0.45));scene_top_1186=(f64(-(84.0)) * f64(ease_outExpo(clamp((f64(scene_b_1182) / f64(0.14))))));scene_bot_1188=(f64(-(1.0)) - f64((f64(60.0) * f64(ease_inQuad(scene_k_1184)))));scene_w0_1190=(f64((f64(scene_RX_988) * f64(0.55))) * f64(((f64(1.0) - f64((f64(scene_k_1184) * f64(0.8)))))));
scene_p_1172.shade((f64(-(scene_w0_1190)) - f64(1.0)),scene_top_1186,(f64(scene_w0_1190) + f64(1.0)),scene_bot_1188,scene_fn1196);
scene_p_1172.glowLine(0.0,scene_bot_1188,0.0,scene_top_1186,(f64(scene_w0_1190) + f64(12.0)),$get6907(scene_C_986,5.0),(f64(0.55) * f64(((f64(1.0) - f64(scene_k_1184))))));
if((scene_b_1182 < f64(0.14)))support_flare_604(scene_p_1172,0.0,-(4.0),(f64(36.0) * f64(((f64(1.0) - f64((f64(scene_b_1182) / f64(0.14))))))),(f64(1.0) - f64((f64(scene_b_1182) / f64(0.14)))),scene_C_986);}
let scene_q_1207:f64=(f64(scene_t_1013) - f64(scene_POP_851));
if(($logical6908=(scene_q_1207 > f64(-(0.08))),$logical6908?(scene_q_1207 < f64(0.25)):false))sparkle(scene_p_1172,0.0,-(1.0),round((f64((((scene_q_1207 < f64(0.0))?4.0:12.0))) * f64(((f64(1.0) - f64(clamp((f64(scene_q_1207) / f64(0.25))))))))),WHITE,$get6909(scene_C_986,5.0),(f64(0.7) * f64(((f64(1.0) - f64(clamp((f64(scene_q_1207) / f64(0.25)))))))));
scene_rocks_1001.draw(scene_p_1172);
{const $items6910=scene_wisps_1007;for(let $i6911:i32=0;$i6911<$items6910.length;$i6911++){let scene_w_1209:Record4629|null=$items6910[$i6911];{let scene_k_1211:f64=(f64(scene_w_1209!.v_life) / f64(scene_w_1209!.v_max));
{let scene_i_1213:f64=1.0;for(;(scene_i_1213 < f64(scene_w_1209!.v_tr.length));scene_i_1213++){const $bind6913:Array<f64>|null=$get6912(scene_w_1209!.v_tr,(f64(scene_i_1213) - f64(1.0)));let scene_x0_1216:f64=$bind6913![0];let scene_y0_1218:f64=$bind6913![1];const $bind6915:Array<f64>|null=$get6914(scene_w_1209!.v_tr,scene_i_1213);let scene_x1_1221:f64=$bind6915![0];let scene_y1_1223:f64=$bind6915![1];let scene_u_1225:f64=(f64(scene_i_1213) / f64(scene_w_1209!.v_tr.length));
scene_p_1172.line(scene_x0_1216,scene_y0_1218,scene_x1_1221,scene_y1_1223,((scene_u_1225 < f64(0.25))?WHITE:((scene_u_1225 < f64(0.55))?$get6916(scene_C_986,6.0):$get6917(scene_C_986,4.0))),(f64(1.15) - f64(scene_u_1225)));
if((scene_u_1225 < f64(0.35)))scene_p_1172.line((f64(scene_x0_1216) + f64(1.0)),scene_y0_1218,(f64(scene_x1_1221) + f64(1.0)),scene_y1_1223,$get6918(scene_C_986,5.0),1.0);}}
scene_p_1172.circle(scene_w_1209!.v_x,scene_w_1209!.v_y,2.0,$get6919(scene_C_986,5.0));
scene_p_1172.circle(scene_w_1209!.v_x,scene_w_1209!.v_y,1.2,$get6920(scene_C_986,6.0));
scene_p_1172.px(scene_w_1209!.v_x,scene_w_1209!.v_y,WHITE);
scene_p_1172.glow(scene_w_1209!.v_x,scene_w_1209!.v_y,12.0,$get6921(scene_C_986,5.0),(f64((f64(0.5) * f64(scene_k_1211))) + f64(0.2)));}}}
scene_ps_999.draw(0);
scene_lights_1003.draw();}
function scene_fn1196(scene_x_1197:f64=NaN,scene_y_1198:f64=NaN,scene_out_1199:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1201:f64=(f64(((f64(scene_y_1198) - f64(scene_bot_1188)))) / f64(((f64(scene_top_1186) - f64(scene_bot_1188)))));let scene_half_1203:f64=(f64((f64(scene_w0_1190) * f64(pow((f64(1.0) - f64(scene_u_1201)),0.8)))) * f64(((f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(scene_y_1198) * f64(0.7))) + f64((f64(scene_t_1013) * f64(40.0))))))))))));
let scene_d_1205:f64=(f64(Math.abs(scene_x_1197)) / f64(Math.max(0.5,scene_half_1203)));
if((scene_d_1205 > f64(1.0)))return NaN;
(scene_out_1199.c = ((scene_d_1205 < f64(0.35))?WHITE:((scene_d_1205 < f64(0.7))?$get6922(scene_C_986,6.0):$get6923(scene_C_986,5.0))));
return NaN;}
function scene_drawSwirl_1227(scene_p_1232:Writer=changetype<Writer>(0),scene_near_1233:bool=false):void{let scene_rx_1235:f64=scene_radius_833(scene_t_1013,scene_RX_988);
{const $items6924=scene_swirl_1005;for(let $i6925:i32=0;$i6925<$items6924.length;$i6925++){let scene_s_1237:Record3850|null=$items6924[$i6925];{{let scene_j_1239:f64=0.0;for(;(scene_j_1239 < f64(3.0));scene_j_1239++){let scene_a_1241:f64=(f64(scene_s_1237!.v_a) - f64((f64((f64(scene_j_1239) * f64(0.08))) * f64(((f64(1.4) / f64(Math.max(0.3,scene_s_1237!.v_r))))))));let scene_x_1243:f64=(f64((f64(cos(scene_a_1241)) * f64(scene_s_1237!.v_r))) * f64(scene_rx_1235));let scene_y_1245:f64=(f64((f64((f64(sin(scene_a_1241)) * f64(scene_s_1237!.v_r))) * f64(scene_rx_1235))) * f64(scene_SY_853));
if((((sin(scene_a_1241) >= f64(0.0))) != scene_near_1233))continue;
scene_p_1232.dot(scene_x_1243,(f64(scene_y_1245) - f64(0.5)),(truth(scene_j_1239)?$get6926(scene_C_986,5.0):scene_s_1237!.v_c),(truth(scene_j_1239)?(f64(0.9) - f64((f64(scene_j_1239) * f64(0.3)))):1.0));
if(!(truth(scene_j_1239)))scene_p_1232.glow(scene_x_1243,scene_y_1245,3.0,$get6927(scene_C_986,5.0),0.35);}}}}}}
function scene_ring_841(scene_p_1254:Writer=changetype<Writer>(0),scene_C_1255:Array<f64>=changetype<Array<f64>>(0),scene_r_1256:Record4370|null=null,scene_t_1257:f64=NaN,$arg4:bool=false):void{scene_near_1258=$arg4;let scene_k_1260:f64=(f64(((f64(scene_t_1257) - f64(scene_r_1256!.v_t0)))) / f64(scene_r_1256!.v_life));
if(($logical6928=(scene_k_1260 < f64(0.0)),$logical6928?true:(scene_k_1260 >= f64(1.0))))return;
support_band_606(scene_p_1254,0.0,0.0,(f64(scene_r_1256!.v_r0) + f64((f64(((f64(scene_r_1256!.v_r1) - f64(scene_r_1256!.v_r0)))) * f64(ease_outCubic(scene_k_1260))))),(f64(scene_SY_853) * f64(0.62)),Math.max(1.0,(f64(scene_r_1256!.v_th) * f64(((f64(1.0) - f64(scene_k_1260)))))),(f64(1.15) - f64(scene_k_1260)),scene_C_1255,scene_fn1264,($logical6929=scene_r_1256!.v_hot,$logical6929?(scene_k_1260 < f64(0.15)):false));}
function scene_fn1264(scene_g_1265:f64=NaN):bool{return (((sin(scene_g_1265) >= f64(0.0))) == scene_near_1258);
return false;}
let numbers_invLerp_361:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn367;
let numbers_remap_372:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=numbers_fn380;
let numbers_fract_387:((a0:f64)=>f64)=numbers_fn391;
let numbers_seg_394:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn400;
let numbers_bump_405:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn411;
let numbers_pingpong_416:((a0:f64)=>f64)=numbers_fn420;
let numbers_dist_423:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn430;
let numbers_angleTo_436:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn443;
let color_ramp_449:((a0:Array<f64>)=>Array<f64>)=color_fn453;
let support_GRAVITY_610:f64=950.0;
let support_PF_612:Record1832=$object6930(1.0,2.0,4.0);
let support_B_614:Record1844=$object6931(0.0,1.0,2.0);
let scene_OPEN_843:f64=0.3;let scene_BELCH_845:Array<f64>=[0.52,0.76];let scene_BURST_847:f64=1.0;let scene_SHUT_849:f64=1.9;let scene_POP_851:f64=2.22;let scene_SY_853:f64=0.34;
let scene_VOID_855:f64=hex(-16055546.0);let scene_FUME_857:f64=hex(-12177350.0);let scene_STONE_859:Array<f64>=$array6932(([-14412774.0,-13031893.0,-10272182.0,-7838612.0,-4943462.0])!,hex);let scene_DUST_861:f64=hex(-9416614.0);
let scene_spinAt_872:((a0:f64)=>f64)=scene_fn876;
let scene_lipAt_879:((a0:f64,a1:f64)=>f64)=scene_fn884;
function $array6727(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6728():Record470{const r=new Record470();return r;}
function $get6730(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6731(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6733(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6737(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6738(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6739():Record511{const r=new Record511();return r;}
function $get6741(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6743(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6745(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6748(a0:f64):Record1755{const r=new Record1755();r.v_length=a0;return r;}
function $from6750(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6752(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6756(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6758(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6759(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6760(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6761():Record2675{const r=new Record2675();return r;}
function $array6762(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6780(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6791(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6792(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6793(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6796(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6798(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6795(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3784{const r=new Record3784();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get6800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6804(a0:((a0:f64)=>f64)):Record3812{const r=new Record3812();r.v_ground=a0;return r;}
function $object6805(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4192{const r=new Record4192();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get6807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6808(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6813(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6815(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6806(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3850|null{const r=new Record3850();r.v_a=a0;r.v_r=a1;r.v_w=a2;r.v_in=a3;r.v_c=a4;return r;}
function $get6817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6836(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6842(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record4370|null{const r=new Record4370();r.v_t0=a0;r.v_life=a1;r.v_r0=a2;r.v_r1=a3;r.v_th=a4;r.v_hot=a5;r.has_v_hot=true;return r;}
function $get6844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6849(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record4370|null{const r=new Record4370();r.v_t0=a0;r.v_life=a1;r.v_r0=a2;r.v_r1=a3;r.v_th=a4;r.v_hot=a5;r.has_v_hot=true;return r;}
function $object6850(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record4370|null{const r=new Record4370();r.v_t0=a0;r.v_life=a1;r.v_r0=a2;r.v_r1=a3;r.v_th=a4;r.v_hot=a5;r.has_v_hot=true;return r;}
function $push6851(a:Array<Record4370|null>,v0:Record4370|null,v1:Record4370|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6852(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:Array<Array<f64>|null>,a7:f64,a8:f64):Record4629|null{const r=new Record4629();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_life=a4;r.v_max=a5;r.v_tr=a6;r.v_acc=a7;r.v_ph=a8;return r;}
function $object6854(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record1889|null{const r=new Record1889();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_ramp=a12;return r;}
function $get6855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6857(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6860(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6865(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6866(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record4370|null{const r=new Record4370();r.v_t0=a0;r.v_life=a1;r.v_r0=a2;r.v_r1=a3;r.v_th=a4;r.v_hot=a5;r.has_v_hot=true;return r;}
function $get6868(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6869(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6870(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6871(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6874(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6875(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6876(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6877(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6880(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6881(a:Array<Record3850|null>,i:f64):Record3850|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6883(a:Array<Record4629|null>,i:f64):Record4629|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6891(a:Array<Record4370|null>,i:f64):Record4370|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6892(a:Array<Record4370|null>,i:f64):Record4370|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6898(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6912(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6914(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6918(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6922(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6923(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6930(a0:f64,a1:f64,a2:f64):Record1832{const r=new Record1832();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6931(a0:f64,a1:f64,a2:f64):Record1844{const r=new Record1844();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array6932(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6934(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1889|null,a12:f64,a13:f64):Record1889|null{const r=new Record1889();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get6936(a:Array<Record1889|null>,i:f64):Record1889|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6943(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6945(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6946(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6947(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6949(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6950():Record3812{const r=new Record3812();return r;}
let savedFx:Record4192=changetype<Record4192>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1266();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_width=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_839(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
