// Native port of status/frozen; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1965{v_length:f64=NaN;}
class Record2885{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3647{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record3798{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_skin:f64=NaN;}
class Record5056{v_ferns:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_icicles:Array<Record4933>=changetype<Array<Record4933>>(0);v_snow:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_mouth:Array<f64>=changetype<Array<f64>>(0);}
class Record4933{v_x:f64=NaN;v_y:f64=NaN;v_len:f64=NaN;v_phase:f64=NaN;v_period:f64=NaN;}
class Record1477{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record2099|null>=changetype<Array<Record2099|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2064=$object6873()){(this.v_list = []);
(this.v_ground = ($nullish6874=support_opts_622.v_ground,($nullish6874==null?(support_fn625):$nullish6874)));}
add(support_b_632:Record2099|null=null):void{let support_life_634:f64=($nullish6856=support_b_632!.v_life,(isNaN($nullish6856)?1.0:$nullish6856));
this.v_list.push($object6857(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2099|null=$get6859(this.v_list,support_i_646);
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
if(($logical6861=($logical6860=(support_b_648!.v_g <= f64(0.0)),$logical6860?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6861?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6862=(support_b_648!.v_bounce > f64(0.0)),$logical6862?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6863=this.v_list;for(let $i6864:i32=0;$i6864<$items6863.length;$i6864++){let support_b_660:Record2099|null=$items6863[$i6864];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6866(((($nullish6867=support_b_660!.v_ramp,($nullish6867==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6867))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6868(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6869(support_R_670,(f64(support_n_672) - f64(1.0))):$get6870(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6871(support_R_670,(f64(support_n_672) - f64(3.0))):$get6872(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record2042{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2054{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2099{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2064{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6602:bool=false;
let $logical6611:f64=NaN;
let $logical6612:f64=NaN;
let $logical6631:bool=false;
let $nullish6639:f64=NaN;
let $nullish6640:f64=NaN;
let $logical6641:bool=false;
let $logical6642:bool=false;
let $logical6643:bool=false;
let $logical6644:bool=false;
let $logical6646:bool=false;
let $logical6648:bool=false;
let $logical6649:bool=false;
let $logical6651:bool=false;
let $logical6658:bool=false;
let $logical6659:bool=false;
let $logical6660:bool=false;
let $logical6661:f64=NaN;
let $logical6665:bool=false;
let $logical6666:bool=false;
let $logical6667:bool=false;
let $logical6669:bool=false;
let $logical6678:bool=false;
let $logical6687:bool=false;
let $logical6688:bool=false;
let $logical6689:bool=false;
let $logical6692:bool=false;
let $logical6706:f64=NaN;
let $logical6707:bool=false;
let $logical6709:bool=false;
let $nullish6710:f64=NaN;
let $logical6716:f64=NaN;
let $logical6717:bool=false;
let $logical6722:bool=false;
let $logical6723:bool=false;
let $logical6724:bool=false;
let $logical6725:bool=false;
let $logical6726:bool=false;
let $logical6727:bool=false;
let $logical6732:bool=false;
let $logical6760:bool=false;
let $logical6766:bool=false;
let $logical6767:bool=false;
let $logical6769:bool=false;
let $logical6770:bool=false;
let $logical6771:bool=false;
let $logical6784:bool=false;
let $logical6785:bool=false;
let $logical6789:bool=false;
let $logical6790:bool=false;
let $logical6794:bool=false;
let $logical6798:bool=false;
let $logical6805:bool=false;
let $logical6817:bool=false;
let $logical6818:bool=false;
let $logical6819:bool=false;
let $logical6820:bool=false;
let $logical6839:bool=false;
let $logical6845:bool=false;
let $nullish6856:f64=NaN;
let $logical6860:bool=false;
let $logical6861:bool=false;
let $logical6862:bool=false;
let $nullish6865:Array<f64>=changetype<Array<f64>>(0);
let $nullish6867:Array<f64>=changetype<Array<f64>>(0);
let $nullish6874:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_dx_1366:f64=NaN;
let scene_a_1358:MaskActor=changetype<MaskActor>(0);
let scene_C_1356:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1352:Writer=changetype<Writer>(0);
let scene_C_1333:Array<f64>=changetype<Array<f64>>(0);
let scene_hangs_1148:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_clear_1137:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_ferns_1088:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_R_1086:Rng=changetype<Rng>(0);
let scene_W_1084:f64=NaN;
let scene_H_1082:f64=NaN;
let scene_S_1080:Record3647|null=null;
let scene_seed_1076:f64=NaN;
let shared_dy_1018:f64=NaN;
let shared_dx_1016:f64=NaN;
let shared_y_1013:f64=NaN;
let shared_x_1011:f64=NaN;
let shared_col_947:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_S_943:Record3647|null=null;
let shared_a_931:MaskActor=changetype<MaskActor>(0);
let shared_data_853:Uint8Array=changetype<Uint8Array>(0);
let shared_h_851:f64=NaN;
let shared_w_849:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6602=(numbers_t_412 <= f64(numbers_t0_413)),$logical6602?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6603((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6604()):Array<Array<f64>|null>{const $bind6605:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6605.v_jag)?0.22:$bind6605.v_jag);let shape_depth_482:f64=(isNaN($bind6605.v_depth)?5.0:$bind6605.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6606(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6608:Array<f64>|null=$get6607(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6608![0];let shape_ay_495:f64=$bind6608![1];const $bind6610:Array<f64>|null=$get6609(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6610![0];let shape_by_500:f64=$bind6610![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6614(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6611=shape_L_506,truth($logical6611)?$logical6611:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6612=shape_L_506,truth($logical6612)?$logical6612:1.0)))))) * f64(shape_off_508))))],$get6613(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6615()):Array<Array<Array<f64>|null>>{const $bind6616:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6616.v_count)?3.0:$bind6616.v_count);let shape_len_520:f64=(isNaN($bind6616.v_len)?20.0:$bind6616.v_len);let shape_jag_522:f64=(isNaN($bind6616.v_jag)?0.3:$bind6616.v_jag);let shape_spread_524:f64=(isNaN($bind6616.v_spread)?0.9:$bind6616.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6618:Array<f64>|null=$get6617(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6618![0];let shape_y_535:f64=$bind6618![1];const $bind6620:Array<f64>|null=$get6619(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6620![0];let shape_py_540:f64=$bind6620![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6621(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6626(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6628((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6629(support_R_704,(f64(support_n_706) - f64(2.0))):$get6630(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6631=(support_r_736 <= f64(0.0)),$logical6631?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6632((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6633(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6634(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6635(support_R_747,(f64(support_n_749) - f64(3.0))):$get6636(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2885=$object6637()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6638((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6639=support_opts_783.v_a,(isNaN($nullish6639)?1.0:$nullish6639));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6640=support_opts_783.v_glint,(isNaN($nullish6640)?-(1.0):$nullish6640));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6644=($logical6642=($logical6641=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6641?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6642?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6644?true:(($logical6643=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6643?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6645(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6646=(support_glint_802 >= f64(0.0)),$logical6646?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6647(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6649=($logical6648=(support_u_813 >= f64(0.0)),$logical6648?(support_u_813 <= f64(1.0)):false),$logical6649?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_842:MaskActor=changetype<MaskActor>(0)):Record3647|null{let shared_m_844:MaskBits=shared_a_842.mask;
let shared_s_846:Record3647|null=(shared_SHAPES_837.has(shared_m_844)?shared_SHAPES_837.get(shared_m_844):null);
if((shared_s_846!=null))return shared_s_846;
const $bind6650:MaskBits=shared_m_844;shared_w_849=$bind6650.w;shared_h_851=$bind6650.h;shared_data_853=$bind6650.data;let shared_on_855:((a0:f64,a1:f64)=>bool)=shared_fn860;
let shared_body_864:Array<Array<f64>>=[];let shared_up_866:Array<Array<f64>>=[];let shared_side_868:Array<Array<f64>>=[];let shared_outline_870:Array<Array<f64>>=[];let shared_top_872:Array<f64>=[];let shared_rows_874:Array<Array<f64>>=[];
{let shared_x_876:f64=0.0;for(;(shared_x_876 < f64(shared_w_849));shared_x_876++){let shared_y_878:f64=0.0;
while(($logical6651=(shared_y_878 < f64(shared_h_851)),$logical6651?!(shared_on_855(shared_x_876,shared_y_878)):false))shared_y_878++;
shared_top_872.push(((shared_y_878 < f64(shared_h_851))?shared_y_878:-(1.0)));}}
{let shared_y_880:f64=0.0;for(;(shared_y_880 < f64(shared_h_851));shared_y_880++){let shared_l_882:f64=-(1.0);let shared_r_884:f64=-(1.0);
{let shared_x_886:f64=0.0;for(;(shared_x_886 < f64(shared_w_849));shared_x_886++){if(!(shared_on_855(shared_x_886,shared_y_880)))continue;
if((shared_l_882 < f64(0.0)))(shared_l_882 = shared_x_886);
(shared_r_884 = shared_x_886);
shared_body_864.push([shared_x_886,shared_y_880]);
if(!(shared_on_855(shared_x_886,(f64(shared_y_880) - f64(1.0)))))shared_up_866.push([shared_x_886,shared_y_880]);
if(!(shared_on_855((f64(shared_x_886) - f64(1.0)),shared_y_880)))shared_side_868.push([shared_x_886,shared_y_880,-(1.0)]);
if(!(shared_on_855((f64(shared_x_886) + f64(1.0)),shared_y_880)))shared_side_868.push([shared_x_886,shared_y_880,1.0]);}}
shared_rows_874.push([shared_l_882,shared_r_884]);}}
{let shared_y_888:f64=-(1.0);for(;(shared_y_888 <= f64(shared_h_851));shared_y_888++){let shared_x_890:f64=-(1.0);for(;(shared_x_890 <= f64(shared_w_849));shared_x_890++){if(shared_on_855(shared_x_890,shared_y_888))continue;
let shared_nx_892:f64=0.0;let shared_ny_894:f64=0.0;
{let shared_dy_896:f64=-(1.0);for(;(shared_dy_896 <= f64(1.0));shared_dy_896++){let shared_dx_898:f64=-(1.0);for(;(shared_dx_898 <= f64(1.0));shared_dx_898++)if(shared_on_855((f64(shared_x_890) + f64(shared_dx_898)),(f64(shared_y_888) + f64(shared_dy_896))))(((shared_nx_892 -= shared_dx_898)) , ((shared_ny_894 -= shared_dy_896)));}}
if(($logical6660=($logical6659=($logical6658=shared_on_855((f64(shared_x_890) - f64(1.0)),shared_y_888),$logical6658?true:shared_on_855((f64(shared_x_890) + f64(1.0)),shared_y_888)),$logical6659?true:shared_on_855(shared_x_890,(f64(shared_y_888) - f64(1.0)))),$logical6660?true:shared_on_855(shared_x_890,(f64(shared_y_888) + f64(1.0))))){let shared_l_900:f64=($logical6661=hypot(shared_nx_892,shared_ny_894),truth($logical6661)?$logical6661:1.0);
shared_outline_870.push([shared_x_890,shared_y_888,(f64(shared_nx_892) / f64(shared_l_900)),(f64(shared_ny_894) / f64(shared_l_900))]);}}}}
(shared_s_846 = $object6663(shared_w_849,shared_h_851,shared_on_855,shared_body_864,shared_up_866,shared_side_868,shared_outline_870,shared_top_872,shared_rows_874));
shared_SHAPES_837.set(shared_m_844,shared_s_846);
return shared_s_846;
return null;}
function shared_fn860(shared_x_861:f64=NaN,shared_y_862:f64=NaN):bool{return ($logical6669=($logical6667=($logical6666=($logical6665=(shared_x_861 >= f64(0.0)),$logical6665?(shared_y_862 >= f64(0.0)):false),$logical6666?(shared_x_861 < f64(shared_w_849)):false),$logical6667?(shared_y_862 < f64(shared_h_851)):false),$logical6669?($get6668(shared_data_853,(f64((f64(shared_y_862) * f64(shared_w_849))) + f64(shared_x_861))) > f64(0.0)):false);
return false;}
function shared_fn908(shared_a_909:MaskActor=changetype<MaskActor>(0),shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{return (((shared_a_909.pixels!=null)?$get6670(shared_a_909.pixels,(f64((f64(shared_y_911) * f64(shared_a_909.mask.w))) + f64(shared_x_910))):(truth($get6671(shared_a_909.mask.data,(f64((f64(shared_y_911) * f64(shared_a_909.mask.w))) + f64(shared_x_910))))?4285229931.0:0.0)));
return NaN;}
function shared_fn920(shared_v_921:f64=NaN,shared_g_922:f64=NaN,shared_d_923:f64=NaN,shared_a_924:f64=NaN):f64{return (((shared_d_923 > f64(0.0))?(f64((f64(((f64(shared_g_922) / f64(shared_d_923)))) * f64(shared_a_924))) + f64((f64(((f64(((f64(shared_v_921) - f64((f64(shared_g_922) / f64(shared_d_923)))))) * f64(((f64(1.0) - f64(exp((f64(-(shared_d_923)) * f64(shared_a_924)))))))))) / f64(shared_d_923)))):(f64((f64(shared_v_921) * f64(shared_a_924))) + f64((f64((f64((f64(0.5) * f64(shared_g_922))) * f64(shared_a_924))) * f64(shared_a_924))))));
return NaN;}
function shared_eyes_835($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record3798|null>|null{shared_a_931=$arg0;let shared_list_933:Array<Record3798|null>|null=(shared_EYES_926.has(shared_a_931.mask)?shared_EYES_926.get(shared_a_931.mask):null);
if((shared_list_933!=null))return shared_list_933;
if((shared_a_931.eyes!=null)){(shared_list_933 = $array6672((shared_a_931.eyes)!,shared_fn937));
shared_EYES_926.set(shared_a_931.mask,shared_list_933);
return shared_list_933;}
shared_S_943=shared_shape_833(shared_a_931);let shared_W_945:f64=shared_S_943!.v_w;shared_col_947=shared_fn952;
let shared_dark_956:((a0:f64,a1:f64)=>bool)=shared_fn961;
let shared_seen_965:Set<f64>=new Set<f64>();
(shared_list_933 = []);
{const $items6674=shared_S_943!.v_body;for(let $i6675:i32=0;$i6675<$items6674.length;$i6675++){const $bind6676:Array<f64>=$items6674[$i6675];let shared_x0_968:f64=$bind6676[0];let shared_y0_970:f64=$bind6676[1];{if(($logical6678=shared_seen_965.has((f64((f64(shared_y0_970) * f64(shared_W_945))) + f64(shared_x0_968))),$logical6678?true:!(shared_dark_956(shared_x0_968,shared_y0_970))))continue;
let shared_px_972:Array<Array<f64>>=[];let shared_q_974:Array<Array<f64>>=[[shared_x0_968,shared_y0_970]];
shared_seen_965.add((f64((f64(shared_y0_970) * f64(shared_W_945))) + f64(shared_x0_968)));
while(truth(shared_q_974.length)){const $bind6681:Array<f64>=shared_q_974.pop();let shared_x_977:f64=$bind6681[0];let shared_y_979:f64=$bind6681[1];
shared_px_972.push([shared_x_977,shared_y_979]);
{const $items6683=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i6684:i32=0;$i6684<$items6683.length;$i6684++){const $bind6685:Array<f64>=$items6683[$i6684];let shared_dx_982:f64=$bind6685[0];let shared_dy_984:f64=$bind6685[1];{let shared_nx_986:f64=(f64(shared_x_977) + f64(shared_dx_982));let shared_ny_988:f64=(f64(shared_y_979) + f64(shared_dy_984));let shared_k_990:f64=(f64((f64(shared_ny_988) * f64(shared_W_945))) + f64(shared_nx_986));
if(($logical6689=shared_seen_965.has(shared_k_990),$logical6689?true:!((($logical6688=shared_dark_956(shared_nx_986,shared_ny_988),$logical6688?true:(($logical6687=shared_S_943!.v_on(shared_nx_986,shared_ny_988),$logical6687?(luma(shared_col_947(shared_nx_986,shared_ny_988)) > f64(0.95)):false)))))))continue;
shared_seen_965.add(shared_k_990);
shared_q_974.push([shared_nx_986,shared_ny_988]);}}}}
if(($logical6692=(shared_px_972.length < f64(2.0)),$logical6692?true:(shared_px_972.length > f64(14.0))))continue;
let shared_xs_992:Array<f64>=$array6693((shared_px_972)!,shared_fn996);let shared_ys_999:Array<f64>=$array6694((shared_px_972)!,shared_fn1003);let shared_counts_1006:Map<f64,f64>=new Map<f64,f64>();
let shared_e_1008:Record3798|null=$object6695($variadic6696(shared_xs_992),$variadic6697(shared_xs_992),$variadic6698(shared_ys_999),$variadic6699(shared_ys_999),shared_px_972);
{const $items6700=shared_px_972;for(let $i6701:i32=0;$i6701<$items6700.length;$i6701++){const $bind6702:Array<f64>=$items6700[$i6701];shared_x_1011=$bind6702[0];shared_y_1013=$bind6702[1];{const $items6703=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i6704:i32=0;$i6704<$items6703.length;$i6704++){const $bind6705:Array<f64>=$items6703[$i6704];shared_dx_1016=$bind6705[0];shared_dy_1018=$bind6705[1];{let shared_c_1020:f64=shared_col_947((f64(shared_x_1011) + f64(shared_dx_1016)),(f64(shared_y_1013) + f64(shared_dy_1018)));let shared_l_1022:f64=luma(shared_c_1020);
if(($logical6709=($logical6707=($logical6706=shared_c_1020,truth($logical6706)?(shared_l_1022 > f64(0.5)):false),$logical6707?(shared_l_1022 < f64(0.95)):false),$logical6709?!($array6708((shared_px_972)!,shared_fn1026)):false))shared_counts_1006.set(shared_c_1020,(f64((($nullish6710=(shared_counts_1006.has(shared_c_1020)?shared_counts_1006.get(shared_c_1020):NaN),(isNaN($nullish6710)?0.0:$nullish6710)))) + f64(1.0)));}}}}}
(shared_e_1008!.v_skin = $get6712($get6713(stableSort<Array<f64>|null>((($spread6715(shared_counts_1006))!),shared_fn1032),0.0),0.0));
if(($logical6717=($logical6716=shared_e_1008!.v_skin,truth($logical6716)?((f64(shared_e_1008!.v_x1) - f64(shared_e_1008!.v_x0)) <= f64(4.0)):false),$logical6717?((f64(shared_e_1008!.v_y1) - f64(shared_e_1008!.v_y0)) <= f64(5.0)):false))shared_list_933!.push(shared_e_1008);}}}
stableSort<Record3798|null>(((shared_list_933)!),shared_fn1039);
if((shared_list_933!.length > f64(2.0)))(shared_list_933 = []);
shared_EYES_926.set(shared_a_931.mask,shared_list_933);
return shared_list_933;
return null;}
function shared_fn937($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record3798|null{const $bind6720:Array<f64>=$arg0;let shared_x_939:f64=$bind6720[0];let shared_y_941:f64=$bind6720[1];return ($object6721(shared_x_939,shared_x_939,shared_y_941,(f64(shared_y_941) + f64(1.0)),[[shared_x_939,shared_y_941],[shared_x_939,(f64(shared_y_941) + f64(1.0))]],shared_colorAt_902(shared_a_931,shared_x_939,shared_y_941)));
return null;}
function shared_fn952(shared_x_953:f64=NaN,shared_y_954:f64=NaN):f64{return ((shared_S_943!.v_on(shared_x_953,shared_y_954)?shared_colorAt_902(shared_a_931,shared_x_953,shared_y_954):0.0));
return NaN;}
function shared_fn961(shared_x_962:f64=NaN,shared_y_963:f64=NaN):bool{return ($logical6727=($logical6726=($logical6725=($logical6724=($logical6723=($logical6722=shared_S_943!.v_on(shared_x_962,shared_y_963),$logical6722?(shared_y_963 < f64((f64(shared_S_943!.v_h) * f64(0.4)))):false),$logical6723?(luma(shared_col_947(shared_x_962,shared_y_963)) < f64(0.15)):false),$logical6724?shared_S_943!.v_on((f64(shared_x_962) - f64(1.0)),shared_y_963):false),$logical6725?shared_S_943!.v_on((f64(shared_x_962) + f64(1.0)),shared_y_963):false),$logical6726?shared_S_943!.v_on(shared_x_962,(f64(shared_y_963) - f64(1.0))):false),$logical6727?shared_S_943!.v_on(shared_x_962,(f64(shared_y_963) + f64(1.0))):false);
return false;}
function shared_fn996(shared_p_997:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6728(shared_p_997,0.0);
return NaN;}
function shared_fn1003(shared_p_1004:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6729(shared_p_1004,1.0);
return NaN;}
function shared_fn1026(shared_p_1027:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{return ($logical6732=($get6730(shared_p_1027,0.0) == (f64(shared_x_1011) + f64(shared_dx_1016))),$logical6732?($get6731(shared_p_1027,1.0) == (f64(shared_y_1013) + f64(shared_dy_1018))):false);
return false;}
function shared_fn1032(shared_p_1033:Array<f64>|null=null,shared_q_1034:Array<f64>|null=null):f64{return (f64($get6733(shared_q_1034,1.0)) - f64($get6734(shared_p_1033,1.0)));
return NaN;}
function shared_fn1039(shared_p_1040:Record3798|null=null,shared_q_1041:Record3798|null=null):f64{return (f64(shared_p_1040!.v_x0) - f64(shared_q_1041!.v_x0));
return NaN;}
function scene_fn1059(scene_t_1060:f64=NaN):f64{return ((f64(((f64(((f64(scene_t_1060) % f64(scene_SHIVER_1053)))) + f64(scene_SHIVER_1053)))) % f64(scene_SHIVER_1053)));
return NaN;}
function scene_fn1066(scene_t_1067:f64=NaN):f64{return (((scene_since_1055(scene_t_1067) < f64(0.22))?((truth((f64(Math.floor((f64(scene_t_1067) * f64(50.0)))) % f64(2.0)))?1.0:-(1.0))):0.0));
return NaN;}
function scene_plan_1043(scene_a_1075:MaskActor=changetype<MaskActor>(0),$arg1:f64=NaN):Record5056|null{scene_seed_1076=$arg1;let scene_m_1078:Map<f64,Record5056|null>|null=(scene_PLANS_1069.has(scene_a_1075.mask)?scene_PLANS_1069.get(scene_a_1075.mask):null);
if(!((scene_m_1078!=null)))scene_PLANS_1069.set(scene_a_1075.mask,((scene_m_1078 = new Map<f64,Record5056|null>())));
if(scene_m_1078!.has(scene_seed_1076))return (scene_m_1078!.has(scene_seed_1076)?scene_m_1078!.get(scene_seed_1076):null);
scene_S_1080=shared_shape_833(scene_a_1075);scene_H_1082=scene_S_1080!.v_h;scene_W_1084=scene_S_1080!.v_w;scene_R_1086=new Rng((f64((f64(scene_seed_1076) * f64(11.0))) + f64(1.0)));
scene_ferns_1088=[];
let scene_roots_1090:Array<Array<f64>>=stableSort<Array<f64>>((($array6738((scene_S_1080!.v_side)!,scene_fn1094))!),scene_fn1099).slice(i32(0.0),i32(6.0));
$array6739((scene_roots_1090)!,scene_fn1104);
scene_clear_1137=scene_fn1142;
scene_hangs_1148=$array6743(($array6745(($array6746((scene_S_1080!.v_body)!,scene_fn1152))!,scene_fn1160))!,scene_fn1168);
let scene_best_1172:((a0:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool),a1:((a0:Array<f64>|null,a1:Array<f64>|null)=>f64))=>Array<f64>|null)=scene_fn1177;
let scene_icicles_1181:Array<Record4933>=$array6748(($compact6749([scene_best_1172(scene_fn1185,scene_fn1192),scene_best_1172(scene_fn1198,scene_fn1205),scene_best_1172(scene_fn1211,scene_fn1220),scene_best_1172(scene_fn1226,scene_fn1235),scene_best_1172(scene_fn1241,scene_fn1250),scene_best_1172(scene_fn1256,scene_fn1265)]))!,scene_fn1272);
let scene_snow_1281:Array<Array<f64>>=$array6751(($array6752((scene_S_1080!.v_up)!,scene_fn1285))!,scene_fn1291);
let scene_E_1297:Array<Record3798|null>|null=shared_eyes_835(scene_a_1075);let scene_mouth_1299:Array<f64>=((scene_E_1297!.length == 2.0)?[(f64(((f64((f64($get6753(scene_E_1297,0.0)!.v_x1) + f64($get6754(scene_E_1297,1.0)!.v_x0))) + f64(1.0)))) / f64(2.0)),(f64(Math.max($get6755(scene_E_1297,0.0)!.v_y1,$get6756(scene_E_1297,1.0)!.v_y1)) + f64(2.0))]:[(f64(scene_W_1084) / f64(2.0)),(f64(scene_H_1082) * f64(0.38))]);
let scene_out_1301:Record5056|null=$object6757(scene_ferns_1088,scene_icicles_1181,scene_snow_1281,scene_mouth_1299);
scene_m_1078!.set(scene_seed_1076,scene_out_1301);
return scene_out_1301;
return null;}
function scene_fn1094($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind6759:Array<f64>=$arg0;let scene_y_1096:f64=$bind6759[1];return ($logical6760=(scene_y_1096 > f64((f64(scene_H_1082) * f64(0.2)))),$logical6760?(scene_y_1096 < f64((f64(scene_H_1082) * f64(0.85)))):false);
return false;}
function scene_fn1099($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64(scene_R_1086.next()) - f64(0.5));
return NaN;}
function scene_fn1104($arg0:Array<f64>=changetype<Array<f64>>(0),scene_i_1111:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind6761:Array<f64>=$arg0;let scene_x0_1106:f64=$bind6761[0];let scene_y0_1108:f64=$bind6761[1];let scene_dir_1110:f64=$bind6761[2];let scene_x_1113:f64=scene_x0_1106;let scene_y_1115:f64=scene_y0_1108;let scene_ang_1117:f64=((scene_dir_1110 < f64(0.0))?-(0.5):(f64(Math.PI) + f64(0.5)));
(scene_ang_1117 += scene_R_1086.range(-(0.4),0.4));
{let scene_s_1119:f64=0.0;for(;(scene_s_1119 < f64(9.0));scene_s_1119++){(scene_x_1113 += (f64(cos(scene_ang_1117)) * f64(1.1)));
(scene_y_1115 += (f64(sin(scene_ang_1117)) * f64(1.1)));
let scene_px_1121:f64=round(scene_x_1113);let scene_py_1123:f64=round(scene_y_1115);
if(!(scene_S_1080!.v_on(scene_px_1121,scene_py_1123)))break;
scene_ferns_1088.push([scene_px_1121,scene_py_1123,(f64(scene_s_1119) / f64(9.0)),scene_i_1111]);
if(((f64(scene_s_1119) % f64(2.0)) == 1.0)){const $items6763=[-(1.0),1.0];for(let $i6764:i32=0;$i6764<$items6763.length;$i6764++){let scene_side_1125:f64=$items6763[$i6764];{let scene_ba_1127:f64=(f64(scene_ang_1117) + f64((f64(scene_side_1125) * f64(1.05))));let scene_L_1129:f64=(f64(1.0) + f64(round((f64(scene_R_1086.range(0.0,2.0)) * f64(((f64(1.0) - f64((f64(scene_s_1119) / f64(9.0))))))))));
{let scene_k_1131:f64=1.0;for(;(scene_k_1131 <= f64(scene_L_1129));scene_k_1131++){let scene_bx_1133:f64=round((f64(scene_x_1113) + f64((f64(cos(scene_ba_1127)) * f64(scene_k_1131)))));let scene_by_1135:f64=round((f64(scene_y_1115) + f64((f64(sin(scene_ba_1127)) * f64(scene_k_1131)))));
if(scene_S_1080!.v_on(scene_bx_1133,scene_by_1135))scene_ferns_1088.push([scene_bx_1133,scene_by_1135,(f64(((f64(scene_s_1119) + f64((f64(scene_k_1131) * f64(0.6)))))) / f64(9.0)),scene_i_1111]);}}}}}
(scene_ang_1117 += scene_R_1086.range(-(0.25),0.25));}}}
function scene_fn1142(scene_x_1143:f64=NaN,scene_y_1144:f64=NaN):f64{let scene_n_1146:f64=0.0;
while(($logical6767=($logical6766=(scene_n_1146 < f64(7.0)),$logical6766?((f64((f64(scene_y_1144) + f64(1.0))) + f64(scene_n_1146)) < f64(scene_H_1082)):false),$logical6767?!(scene_S_1080!.v_on(scene_x_1143,(f64((f64(scene_y_1144) + f64(1.0))) + f64(scene_n_1146)))):false))scene_n_1146++;
return scene_n_1146;
return NaN;}
function scene_fn1152($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind6768:Array<f64>=$arg0;let scene_x_1154:f64=$bind6768[0];let scene_y_1156:f64=$bind6768[1];return ($logical6771=($logical6770=($logical6769=!(scene_S_1080!.v_on(scene_x_1154,(f64(scene_y_1156) + f64(1.0)))),$logical6769?scene_S_1080!.v_on(scene_x_1154,(f64(scene_y_1156) - f64(1.0))):false),$logical6770?(scene_y_1156 < f64((f64(scene_H_1082) * f64(0.72)))):false),$logical6771?(scene_y_1156 > f64(4.0)):false);
return false;}
function scene_fn1160($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind6772:Array<f64>=$arg0;let scene_x_1162:f64=$bind6772[0];let scene_y_1164:f64=$bind6772[1];return [scene_x_1162,scene_y_1164,scene_clear_1137(scene_x_1162,scene_y_1164)];
return null;}
function scene_fn1168($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6773:Array<f64>|null=$arg0;let scene_c_1170:f64=$bind6773![2];return (scene_c_1170 >= f64(4.0));
return false;}
function scene_fn1177(scene_f_1178:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)=changetype<((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)>(0),scene_key_1179:((a0:Array<f64>|null,a1:Array<f64>|null)=>f64)=changetype<((a0:Array<f64>|null,a1:Array<f64>|null)=>f64)>(0)):Array<f64>|null{return $get6774(stableSort<Array<f64>|null>((($array6776((scene_hangs_1148)!,scene_f_1178))!),scene_key_1179),0.0);
return null;}
function scene_fn1185($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6777:Array<f64>|null=$arg0;let scene_y_1187:f64=$bind6777![1];return (scene_y_1187 < f64((f64(scene_H_1082) * f64(0.36))));
return false;}
function scene_fn1192(scene_p_1193:Array<f64>|null=null,scene_q_1194:Array<f64>|null=null):f64{return (f64($get6778(scene_p_1193,0.0)) - f64($get6779(scene_q_1194,0.0)));
return NaN;}
function scene_fn1198($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6780:Array<f64>|null=$arg0;let scene_y_1200:f64=$bind6780![1];return (scene_y_1200 < f64((f64(scene_H_1082) * f64(0.36))));
return false;}
function scene_fn1205(scene_p_1206:Array<f64>|null=null,scene_q_1207:Array<f64>|null=null):f64{return (f64($get6781(scene_q_1207,0.0)) - f64($get6782(scene_p_1206,0.0)));
return NaN;}
function scene_fn1211($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6783:Array<f64>|null=$arg0;let scene_x_1213:f64=$bind6783![0];let scene_y_1215:f64=$bind6783![1];return ($logical6785=($logical6784=(scene_y_1215 >= f64((f64(scene_H_1082) * f64(0.36)))),$logical6784?(scene_y_1215 < f64((f64(scene_H_1082) * f64(0.5)))):false),$logical6785?(scene_x_1213 < f64((f64(scene_W_1084) / f64(2.0)))):false);
return false;}
function scene_fn1220(scene_p_1221:Array<f64>|null=null,scene_q_1222:Array<f64>|null=null):f64{return (f64($get6786(scene_q_1222,0.0)) - f64($get6787(scene_p_1221,0.0)));
return NaN;}
function scene_fn1226($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6788:Array<f64>|null=$arg0;let scene_x_1228:f64=$bind6788![0];let scene_y_1230:f64=$bind6788![1];return ($logical6790=($logical6789=(scene_y_1230 >= f64((f64(scene_H_1082) * f64(0.36)))),$logical6789?(scene_y_1230 < f64((f64(scene_H_1082) * f64(0.5)))):false),$logical6790?(scene_x_1228 >= f64((f64(scene_W_1084) / f64(2.0)))):false);
return false;}
function scene_fn1235(scene_p_1236:Array<f64>|null=null,scene_q_1237:Array<f64>|null=null):f64{return (f64($get6791(scene_p_1236,0.0)) - f64($get6792(scene_q_1237,0.0)));
return NaN;}
function scene_fn1241($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6793:Array<f64>|null=$arg0;let scene_x_1243:f64=$bind6793![0];let scene_y_1245:f64=$bind6793![1];return ($logical6794=(scene_y_1245 >= f64((f64(scene_H_1082) * f64(0.5)))),$logical6794?(scene_x_1243 < f64((f64(scene_W_1084) / f64(2.0)))):false);
return false;}
function scene_fn1250(scene_p_1251:Array<f64>|null=null,scene_q_1252:Array<f64>|null=null):f64{return (f64($get6795(scene_p_1251,0.0)) - f64($get6796(scene_q_1252,0.0)));
return NaN;}
function scene_fn1256($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6797:Array<f64>|null=$arg0;let scene_x_1258:f64=$bind6797![0];let scene_y_1260:f64=$bind6797![1];return ($logical6798=(scene_y_1260 >= f64((f64(scene_H_1082) * f64(0.5)))),$logical6798?(scene_x_1258 >= f64((f64(scene_W_1084) / f64(2.0)))):false);
return false;}
function scene_fn1265(scene_p_1266:Array<f64>|null=null,scene_q_1267:Array<f64>|null=null):f64{return (f64($get6799(scene_q_1267,0.0)) - f64($get6800(scene_p_1266,0.0)));
return NaN;}
function scene_fn1272($arg0:Array<f64>|null=null,scene_i_1279:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Record4933{const $bind6801:Array<f64>|null=$arg0;let scene_x_1274:f64=$bind6801![0];let scene_y_1276:f64=$bind6801![1];let scene_c_1278:f64=$bind6801![2];return ($object6802(scene_x_1274,(f64(scene_y_1276) + f64(1.0)),Math.min((f64(scene_c_1278) - f64(1.0)),scene_R_1086.range(3.0,5.5)),scene_R_1086.next(),(truth((f64(scene_i_1279) % f64(2.0)))?1.0:2.0)));
return changetype<Record4933>(0);}
function scene_fn1285($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind6803:Array<f64>=$arg0;let scene_y_1287:f64=$bind6803[1];return (scene_y_1287 < f64((f64(scene_H_1082) * f64(0.6))));
return false;}
function scene_fn1291($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>{const $bind6804:Array<f64>=$arg0;let scene_x_1293:f64=$bind6804[0];let scene_y_1295:f64=$bind6804[1];return [scene_x_1293,scene_y_1295,(f64(1.0) + f64((((rand(scene_x_1293,scene_seed_1076,3.0) < f64(0.45))?1.0:0.0))))];
return changetype<Array<f64>>(0);}
function scene_frost_1045(scene_p_1308:Writer=changetype<Writer>(0),scene_C_1309:Array<f64>=changetype<Array<f64>>(0),scene_t_1310:f64=NaN,scene_reach_1311:f64=NaN):void{{let scene_x_1313:f64=(f64(-(Math.ceil(scene_reach_1311))) - f64(1.0));for(;(scene_x_1313 <= f64((f64(scene_reach_1311) + f64(1.0))));scene_x_1313++){let scene_q_1315:f64=(f64(Math.abs((f64(scene_x_1313) + f64(0.5)))) / f64(scene_reach_1311));let scene_h_1317:f64=rand(scene_x_1313,17.0);let scene_k_1319:f64=(f64(1.0) - f64((f64(scene_q_1315) * f64(scene_q_1315))));
if((scene_q_1315 > f64((f64(1.0) + f64((f64(scene_h_1317) * f64(0.15)))))))continue;
let scene_tw_1321:bool=(sin((f64((f64((f64(((f64(scene_t_1310) / f64(scene_D_1051)))) * f64(TAU))) * f64(2.0))) + f64((f64(rand(scene_x_1313,3.0)) * f64(TAU))))) > f64(0.94));
scene_p_1308.px(scene_x_1313,0.0,(($logical6805=scene_tw_1321,$logical6805?true:(scene_h_1317 < f64(0.3)))?$get6806(scene_C_1309,7.0):((scene_q_1315 > f64(0.85))?$get6807(scene_C_1309,5.0):$get6808(scene_C_1309,6.0))));
if((scene_h_1317 < f64((f64(0.3) * f64(scene_k_1319)))))scene_p_1308.px(scene_x_1313,-(1.0),$get6809(scene_C_1309,6.0));
{let scene_j_1323:f64=1.0;for(;(scene_j_1323 <= f64((f64(1.0) + f64(round((f64(2.0) * f64(scene_k_1319)))))));scene_j_1323++)scene_p_1308.dot(scene_x_1313,scene_j_1323,((scene_j_1323 == 1.0)?$get6810(scene_C_1309,5.0):$get6811(scene_C_1309,4.0)),(f64(((f64(1.05) - f64((f64(scene_j_1323) / f64(4.0)))))) * f64(0.85)));}}}}
function scene_drawBack_1047(scene_p_1329:Writer=changetype<Writer>(0),scene_t_1330:f64=NaN,scene_o_1331:Record1477=changetype<Record1477>(0)):void{scene_C_1333=fit(scene_o_1331.v_palette,8.0);let scene_reach_1335:f64=(f64(13.0) + f64((f64(3.5) * f64(sin((f64(((f64(scene_t_1330) / f64(scene_D_1051)))) * f64(TAU)))))));
scene_p_1329.shade(-(28.0),-(3.0),28.0,6.0,scene_fn1341);
scene_frost_1045(scene_p_1329,scene_C_1333,scene_t_1330,scene_reach_1335);}
function scene_fn1341(scene_x_1342:f64=NaN,scene_y_1343:f64=NaN,scene_out_1344:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1346:f64=hypot((f64(scene_x_1342) / f64(24.0)),(f64(((f64(scene_y_1343) - f64(0.5)))) / f64(4.0)));
if((scene_d_1346 < f64(1.0)))(((scene_out_1344.l = $get6812(scene_C_1333,4.0))) , ((scene_out_1344.k = (f64((f64(0.24) * f64(((f64(1.0) - f64(scene_d_1346)))))) * f64(((f64(1.0) - f64(scene_d_1346))))))));
return NaN;}
function scene_draw_1049($arg0:Writer=changetype<Writer>(0),scene_t_1353:f64=NaN,scene_o_1354:Record1477=changetype<Record1477>(0)):void{scene_p_1352=$arg0;scene_C_1356=fit(scene_o_1354.v_palette,8.0);scene_a_1358=scene_o_1354.v_actor;let scene_S_1360:Record3647|null=shared_shape_833(scene_a_1358);let scene_H_1362:f64=scene_S_1360!.v_h;let scene_P_1364:Record5056|null=scene_plan_1043(scene_a_1358,scene_o_1354.v_seed);scene_dx_1366=scene_shake_1062(scene_t_1353);let scene_ph_1368:f64=scene_since_1055(scene_t_1353);
let scene_X_1370:((a0:f64)=>f64)=scene_fn1374;let scene_Y_1377:((a0:f64)=>f64)=scene_fn1381;
{const $items6813=scene_S_1360!.v_body;for(let $i6814:i32=0;$i6814<$items6813.length;$i6814++){const $bind6815:Array<f64>=$items6813[$i6814];let scene_mx_1385:f64=$bind6815[0];let scene_my_1387:f64=$bind6815[1];{let scene_c_1389:f64=shared_colorAt_902(scene_a_1358,scene_mx_1385,scene_my_1387);let scene_ice_1391:f64=$get6816(scene_C_1356,clamp((f64(1.0) + f64(round((f64(luma(scene_c_1389)) * f64(5.6))))),1.0,7.0));
let scene_rim_1393:bool=($logical6818=($logical6817=!(scene_S_1360!.v_on((f64(scene_mx_1385) - f64(1.0)),scene_my_1387)),$logical6817?true:!(scene_S_1360!.v_on(scene_mx_1385,(f64(scene_my_1387) - f64(1.0))))),$logical6818?true:!(scene_S_1360!.v_on((f64(scene_mx_1385) + f64(1.0)),scene_my_1387)));
scene_p_1352.px(scene_X_1370(scene_mx_1385),scene_Y_1377(scene_my_1387),(($logical6819=scene_rim_1393,$logical6819?(luma(scene_c_1389) < f64(0.3)):false)?((($logical6820=(scene_my_1387 < f64((f64(scene_H_1362) * f64(0.5)))),$logical6820?true:!(scene_S_1360!.v_on((f64(scene_mx_1385) - f64(1.0)),scene_my_1387)))?$get6821(scene_C_1356,5.0):$get6822(scene_C_1356,3.0))):mix(scene_c_1389,scene_ice_1391,0.38)));}}}
let scene_grow_1395:f64=(f64(0.2) + f64((f64(0.65) * f64(smooth(0.05,0.95,scene_ph_1368)))));
{const $items6823=scene_P_1364!.v_ferns;for(let $i6824:i32=0;$i6824<$items6823.length;$i6824++){const $bind6825:Array<f64>=$items6823[$i6824];let scene_x_1398:f64=$bind6825[0];let scene_y_1400:f64=$bind6825[1];let scene_u_1402:f64=$bind6825[2];if((scene_u_1402 < f64(scene_grow_1395)))scene_p_1352.px(scene_X_1370(scene_x_1398),scene_Y_1377(scene_y_1400),((scene_u_1402 > f64((f64(scene_grow_1395) - f64(0.1))))?WHITE:((rand(scene_x_1398,scene_y_1400,5.0) < f64(0.5))?$get6826(scene_C_1356,6.0):$get6827(scene_C_1356,5.0))));}}
{const $items6828=scene_P_1364!.v_snow;for(let $i6829:i32=0;$i6829<$items6828.length;$i6829++){const $bind6830:Array<f64>=$items6828[$i6829];let scene_x_1405:f64=$bind6830[0];let scene_y_1407:f64=$bind6830[1];let scene_d_1409:f64=$bind6830[2];{scene_p_1352.px(scene_X_1370(scene_x_1405),(f64(scene_Y_1377(scene_y_1407)) - f64(1.0)),$get6831(scene_C_1356,7.0));
if((scene_d_1409 > f64(1.0)))scene_p_1352.px(scene_X_1370(scene_x_1405),(f64(scene_Y_1377(scene_y_1407)) - f64(2.0)),((rand(scene_x_1405,scene_y_1407,9.0) < f64(0.5))?$get6832(scene_C_1356,7.0):$get6833(scene_C_1356,6.0)));}}}
{const $items6834=scene_P_1364!.v_icicles;for(let $i6835:i32=0;$i6835<$items6834.length;$i6835++){let scene_ic_1411:Record4933=$items6834[$i6835];{let scene_per_1413:f64=scene_ic_1411.v_period;let scene_u_1415:f64=(f64(((f64((f64(((f64((f64(scene_t_1353) / f64(scene_per_1413))) + f64(scene_ic_1411.v_phase)))) % f64(1.0))) + f64(1.0)))) % f64(1.0));let scene_L_1417:f64=(f64(scene_ic_1411.v_len) * f64(((f64(0.55) + f64((f64(0.45) * f64(smooth(0.0,0.7,scene_u_1415))))))));let scene_x_1419:f64=scene_X_1370(scene_ic_1411.v_x);let scene_y0_1421:f64=scene_Y_1377(scene_ic_1411.v_y);
{let scene_j_1423:f64=0.0;for(;(scene_j_1423 < f64(scene_L_1417));scene_j_1423++){let scene_v_1425:f64=(f64(scene_j_1423) / f64(scene_L_1417));
scene_p_1352.px(scene_x_1419,(f64(scene_y0_1421) + f64(scene_j_1423)),((scene_v_1425 > f64(0.75))?WHITE:((scene_v_1425 < f64(0.3))?$get6836(scene_C_1356,7.0):$get6837(scene_C_1356,6.0))));
if((scene_v_1425 < f64(0.5)))scene_p_1352.px((f64(scene_x_1419) + f64(1.0)),(f64(scene_y0_1421) + f64(scene_j_1423)),$get6838(scene_C_1356,4.0));}}
if(($logical6839=(scene_u_1415 > f64(0.7)),$logical6839?(scene_u_1415 < f64(0.86)):false))scene_p_1352.px(scene_x_1419,(f64(scene_y0_1421) + f64(scene_L_1417)),$get6840(scene_C_1356,6.0));else if((scene_u_1415 >= f64(0.86))){let scene_f_1427:f64=(f64(((f64(scene_u_1415) - f64(0.86)))) * f64(scene_per_1413));let scene_y_1429:f64=(f64((f64(scene_y0_1421) + f64(scene_L_1417))) + f64((f64((f64((f64(0.5) * f64(760.0))) * f64(scene_f_1427))) * f64(scene_f_1427))));
if((scene_y_1429 < f64(-(1.0))))((scene_p_1352.px(scene_x_1419,scene_y_1429,$get6841(scene_C_1356,6.0)) , scene_p_1352.px(scene_x_1419,(f64(scene_y_1429) - f64(1.0)),$get6842(scene_C_1356,5.0))));}
scene_p_1352.glow(scene_x_1419,(f64(scene_y0_1421) + f64((f64(scene_L_1417) * f64(0.6)))),4.0,$get6843(scene_C_1356,5.0),0.18);}}}
const $bind6844:Array<f64>=scene_P_1364!.v_mouth;let scene_mx0_1432:f64=$bind6844[0];let scene_my0_1434:f64=$bind6844[1];
{let scene_i_1436:f64=0.0;for(;(scene_i_1436 < f64(4.0));scene_i_1436++){let scene_age_1438:f64=(f64((f64(scene_ph_1368) - f64(0.35))) - f64((f64(scene_i_1436) * f64(0.05))));
if(($logical6845=(scene_age_1438 < f64(0.0)),$logical6845?true:(scene_age_1438 > f64(0.65))))continue;
let scene_u_1440:f64=(f64(scene_age_1438) / f64(0.65));let scene_x_1442:f64=(f64((f64((f64(scene_X_1370(scene_mx0_1432)) + f64(1.0))) + f64(shared_travel_913(16.0,0.0,2.2,scene_age_1438)))) + f64(scene_i_1436));let scene_y_1444:f64=(f64((f64(scene_Y_1377(scene_my0_1434)) - f64(shared_travel_913(6.0,3.0,1.0,scene_age_1438)))) - f64((f64(scene_i_1436) * f64(0.5))));let scene_rad_1446:f64=(f64(0.8) + f64((f64(2.4) * f64(Math.sqrt(scene_u_1440)))));
scene_p_1352.disc(scene_x_1442,scene_y_1444,scene_rad_1446,$get6846(scene_C_1356,7.0),(f64((f64(0.5) * f64(((f64(1.0) - f64(scene_u_1440)))))) * f64(Math.min(1.0,(f64(scene_u_1440) * f64(8.0))))));
scene_p_1352.disc((f64(scene_x_1442) - f64((f64(scene_rad_1446) * f64(0.2)))),(f64(scene_y_1444) - f64((f64(scene_rad_1446) * f64(0.3)))),(f64(scene_rad_1446) * f64(0.5)),WHITE,(f64(0.4) * f64(((f64(1.0) - f64(scene_u_1440))))));}}
$cycle6847(scene_t_1353,scene_D_1051,9.0,(f64(scene_o_1354.v_seed) + f64(2.0)),scene_fn1450,scene_fn1457);
if((scene_ph_1368 < f64(0.5))){let scene_i_1466:f64=0.0;for(;(scene_i_1466 < f64(8.0));scene_i_1466++){let scene_side_1468:f64=(truth((f64(scene_i_1466) % f64(2.0)))?1.0:-(1.0));let scene_vx_1470:f64=(f64(scene_side_1468) * f64(((f64(20.0) + f64((f64(30.0) * f64(rand(scene_i_1466,4.0))))))));let scene_vy_1472:f64=-(((f64(20.0) + f64((f64(30.0) * f64(rand(scene_i_1466,5.0)))))));let scene_x_1474:f64=(f64((f64(scene_side_1468) * f64(((f64(6.0) + f64((f64(6.0) * f64(rand(scene_i_1466,6.0))))))))) + f64((f64(scene_vx_1470) * f64(scene_ph_1368))));let scene_y_1476:f64=(f64((f64((f64(scene_a_1358.y) + f64((f64(3.0) * f64(rand(scene_i_1466,7.0)))))) + f64((f64(scene_vy_1472) * f64(scene_ph_1368))))) + f64((f64((f64((f64(0.5) * f64(300.0))) * f64(scene_ph_1368))) * f64(scene_ph_1368))));
scene_p_1352.dot(scene_x_1474,scene_y_1476,(truth((f64(scene_i_1466) % f64(3.0)))?$get6848(scene_C_1356,6.0):WHITE),(f64(1.2) - f64((f64(scene_ph_1368) * f64(2.0)))));}}
if((scene_ph_1368 < f64(0.25)))sparkle(scene_p_1352,scene_X_1370(round((f64(scene_S_1360!.v_w) * f64(0.3)))),scene_Y_1377(4.0),round((f64(3.0) * f64(((f64(1.0) - f64((f64(scene_ph_1368) / f64(0.25)))))))),$get6849(scene_C_1356,6.0),$get6850(scene_C_1356,5.0),0.4);
scene_p_1352.glow(0.0,(f64(scene_a_1358.y) + f64((f64(scene_H_1362) * f64(0.45)))),30.0,$get6851(scene_C_1356,4.0),(f64(0.2) + f64((f64(0.12) * f64(exp((f64(-(scene_ph_1368)) / f64(0.2))))))));
scene_p_1352.glow(0.0,(f64(scene_a_1358.y) + f64(2.0)),16.0,$get6852(scene_C_1356,5.0),0.1);}
function scene_fn1374(scene_mx_1375:f64=NaN):f64{return (f64((f64(scene_a_1358.x) + f64(scene_mx_1375))) + f64(scene_dx_1366));
return NaN;}
function scene_fn1381(scene_my_1382:f64=NaN):f64{return (f64(scene_a_1358.y) + f64(scene_my_1382));
return NaN;}
function scene_fn1450(scene_r_1451:Rng=changetype<Rng>(0)):f64{return scene_r_1451.range(1.2,1.8);
return NaN;}
function scene_fn1457(scene_age_1458:f64=NaN,scene_life_1459:f64=NaN,scene_r_1460:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_1462:f64=(f64(scene_r_1460.range(-(14.0),14.0)) + f64((f64(sin((f64((f64(scene_age_1458) * f64(3.0))) + f64((f64(scene_r_1460.next()) * f64(TAU)))))) * f64(1.5))));let scene_y_1464:f64=(f64((f64(scene_a_1358.y) - f64(16.0))) + f64((f64(scene_age_1458) * f64(14.0))));
if((scene_y_1464 > f64((f64(scene_a_1358.y) + f64(2.0)))))return;
scene_p_1352.dot(scene_x_1462,scene_y_1464,((scene_r_1460.next() < f64(0.5))?WHITE:$get6853(scene_C_1356,6.0)),Math.min(1.0,(f64(scene_age_1458) * f64(4.0))));}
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
let support_PF_612:Record2042=$object6854(1.0,2.0,4.0);
let support_B_614:Record2054=$object6855(0.0,1.0,2.0);
let shared_SHAPES_837:Map<MaskBits,Record3647|null>=new Map<MaskBits,Record3647|null>();
let shared_colorAt_902:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn908;
let shared_travel_913:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=shared_fn920;
let shared_EYES_926:Map<MaskBits,Array<Record3798|null>|null>=new Map<MaskBits,Array<Record3798|null>|null>();
let scene_D_1051:f64=2.0;let scene_SHIVER_1053:f64=1.0;
let scene_since_1055:((a0:f64)=>f64)=scene_fn1059;
let scene_shake_1062:((a0:f64)=>f64)=scene_fn1066;
let scene_PLANS_1069:Map<MaskBits,Map<f64,Record5056|null>|null>=new Map<MaskBits,Map<f64,Record5056|null>|null>();
function $array6603(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6604():Record470{const r=new Record470();return r;}
function $get6606(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6607(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6609(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6613(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6614(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6615():Record511{const r=new Record511();return r;}
function $get6617(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6619(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6621(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6624(a0:f64):Record1965{const r=new Record1965();r.v_length=a0;return r;}
function $from6626(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6628(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6632(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6637():Record2885{const r=new Record2885();return r;}
function $array6638(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6645(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6647(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6663(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3647|null{const r=new Record3647();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get6668(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6670(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6671(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6672(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record3798|null)):Array<Record3798|null>|null{const out=new Array<Record3798|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6693(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6694(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6696(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6697(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic6698(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6699(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object6695(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>):Record3798|null{const r=new Record3798();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array6708(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get6712(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6713(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread6714(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread6715(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object6721(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>,a5:f64):Record3798|null{const r=new Record3798();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get6728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6729(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6730(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6731(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6733(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6734(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6737(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6738(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6739(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array6740(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6741(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6742(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6743(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6744(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6745(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6746(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $compact6747(a:Array<Array<f64>|null>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();for(let i:i32=0;i<a!.length;i++)if(changetype<usize>(a![i])!=0)r.push(a![i]);return r;}
function $array6748(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Record4933)):Array<Record4933>{const out=new Array<Record4933>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $compact6749(a:Array<Array<f64>|null>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();for(let i:i32=0;i<a!.length;i++)if(changetype<usize>(a![i])!=0)r.push(a![i]);return r;}
function $array6750(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6751(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6752(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get6753(a:Array<Record3798|null>|null,i:f64):Record3798|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6754(a:Array<Record3798|null>|null,i:f64):Record3798|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6755(a:Array<Record3798|null>|null,i:f64):Record3798|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6756(a:Array<Record3798|null>|null,i:f64):Record3798|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6757(a0:Array<Array<f64>>,a1:Array<Record4933>,a2:Array<Array<f64>>,a3:Array<f64>):Record5056|null{const r=new Record5056();r.v_ferns=a0;r.v_icicles=a1;r.v_snow=a2;r.v_mouth=a3;return r;}
function $get6774(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6775(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6776(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get6778(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6779(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6781(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6782(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6786(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6787(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6791(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6792(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6795(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6796(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6799(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6800(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6802(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record4933{const r=new Record4933();r.v_x=a0;r.v_y=a1;r.v_len=a2;r.v_phase=a3;r.v_period=a4;return r;}
function $get6806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6808(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6836(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle6847(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get6848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6850(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6851(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6852(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6854(a0:f64,a1:f64,a2:f64):Record2042{const r=new Record2042();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6855(a0:f64,a1:f64,a2:f64):Record2054{const r=new Record2054();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6857(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2099|null,a12:f64,a13:f64):Record2099|null{const r=new Record2099();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6859(a:Array<Record2099|null>,i:f64):Record2099|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6866(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6868(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6869(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6870(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6871(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6873():Record2064{const r=new Record2064();return r;}

export function drawNative(time:f64):void{const o=new Record1477();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1047(canvas,time%2,o);scene_draw_1049(canvas,time%2,o);}
