// Native port of arcane/rune-circle; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1699{v_length:f64=NaN;}
class Record2619{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3366{}
class Record3372{v_tint:f64=NaN;v_a:f64=NaN;}
class Record3382{}
class Record3386{v_tint:f64=NaN;v_a:f64=NaN;}
class Record1212{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1833|null>=changetype<Array<Record1833|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1798=$object5011()){(this.v_list = []);
(this.v_ground = ($nullish5012=support_opts_622.v_ground,($nullish5012==null?(support_fn625):$nullish5012)));}
add(support_b_632:Record1833|null=null):void{let support_life_634:f64=($nullish4994=support_b_632!.v_life,(isNaN($nullish4994)?1.0:$nullish4994));
this.v_list.push($object4995(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1833|null=$get4997(this.v_list,support_i_646);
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
if(($logical4999=($logical4998=(support_b_648!.v_g <= f64(0.0)),$logical4998?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4999?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5000=(support_b_648!.v_bounce > f64(0.0)),$logical5000?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5001=this.v_list;for(let $i5002:i32=0;$i5002<$items5001.length;$i5002++){let support_b_660:Record1833|null=$items5001[$i5002];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5004(((($nullish5005=support_b_660!.v_ramp,($nullish5005==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5005))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5006(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5007(support_R_670,(f64(support_n_672) - f64(1.0))):$get5008(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5009(support_R_670,(f64(support_n_672) - f64(3.0))):$get5010(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1776{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1788{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1833{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1798{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4863:bool=false;
let $logical4872:f64=NaN;
let $logical4873:f64=NaN;
let $logical4892:bool=false;
let $nullish4900:f64=NaN;
let $nullish4901:f64=NaN;
let $logical4902:bool=false;
let $logical4903:bool=false;
let $logical4904:bool=false;
let $logical4905:bool=false;
let $logical4907:bool=false;
let $logical4909:bool=false;
let $logical4910:bool=false;
let $logical4911:f64=NaN;
let $logical4912:((a0:f64)=>bool)|null=null;
let $logical4964:bool=false;
let $nullish4994:f64=NaN;
let $logical4998:bool=false;
let $logical4999:bool=false;
let $logical5000:bool=false;
let $nullish5003:Array<f64>=changetype<Array<f64>>(0);
let $nullish5005:Array<f64>=changetype<Array<f64>>(0);
let $nullish5012:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_far_1123:bool=false;
let scene_C_1120:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1119:Writer=changetype<Writer>(0);
let scene_tone_1013:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0);
let scene_lit_1004:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_chase_1002:f64=NaN;
let scene_spin_988:f64=NaN;
let scene_far_984:bool=false;
let scene_C_982:Array<f64>=changetype<Array<f64>>(0);
let shared_ry_891:f64=NaN;
let shared_keep_885:((a0:f64)=>bool)|null=null;
let shared_a_884:f64=NaN;
let shared_c_883:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let shared_r_881:f64=NaN;
let shared_cy_880:f64=NaN;
let shared_cx_879:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4863=(numbers_t_412 <= f64(numbers_t0_413)),$logical4863?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4864((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4865()):Array<Array<f64>|null>{const $bind4866:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4866.v_jag)?0.22:$bind4866.v_jag);let shape_depth_482:f64=(isNaN($bind4866.v_depth)?5.0:$bind4866.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4867(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4869:Array<f64>|null=$get4868(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4869![0];let shape_ay_495:f64=$bind4869![1];const $bind4871:Array<f64>|null=$get4870(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4871![0];let shape_by_500:f64=$bind4871![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4875(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4872=shape_L_506,truth($logical4872)?$logical4872:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4873=shape_L_506,truth($logical4873)?$logical4873:1.0)))))) * f64(shape_off_508))))],$get4874(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4876()):Array<Array<Array<f64>|null>>{const $bind4877:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4877.v_count)?3.0:$bind4877.v_count);let shape_len_520:f64=(isNaN($bind4877.v_len)?20.0:$bind4877.v_len);let shape_jag_522:f64=(isNaN($bind4877.v_jag)?0.3:$bind4877.v_jag);let shape_spread_524:f64=(isNaN($bind4877.v_spread)?0.9:$bind4877.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4879:Array<f64>|null=$get4878(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4879![0];let shape_y_535:f64=$bind4879![1];const $bind4881:Array<f64>|null=$get4880(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4881![0];let shape_py_540:f64=$bind4881![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4882(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4887(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4889((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4890(support_R_704,(f64(support_n_706) - f64(2.0))):$get4891(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4892=(support_r_736 <= f64(0.0)),$logical4892?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4893((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4894(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4895(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4896(support_R_747,(f64(support_n_749) - f64(3.0))):$get4897(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2619=$object4898()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4899((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4900=support_opts_783.v_a,(isNaN($nullish4900)?1.0:$nullish4900));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4901=support_opts_783.v_glint,(isNaN($nullish4901)?-(1.0):$nullish4901));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4905=($logical4903=($logical4902=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4902?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4903?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4905?true:(($logical4904=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4904?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4906(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4907=(support_glint_802 >= f64(0.0)),$logical4907?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4908(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4910=($logical4909=(support_u_813 >= f64(0.0)),$logical4909?(support_u_813 <= f64(1.0)):false),$logical4910?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_mote_833(shared_p_849:Writer=changetype<Writer>(0),shared_x_850:f64=NaN,shared_y_851:f64=NaN,shared_vx_852:f64=NaN,shared_vy_853:f64=NaN,shared_c_854:f64=NaN,shared_size_855:f64=1.0,shared_k_856:f64=1.0,shared_glow_857:f64=0.4):void{let shared_sp_859:f64=($logical4911=hypot(shared_vx_852,shared_vy_853),truth($logical4911)?$logical4911:1.0);let shared_ux_861:f64=(f64(shared_vx_852) / f64(shared_sp_859));let shared_uy_863:f64=(f64(shared_vy_853) / f64(shared_sp_859));let shared_len_865:f64=(f64(Math.min(16.0,(f64(0.5) + f64((f64(shared_sp_859) * f64(0.026)))))) * f64(shared_size_855));let shared_a_867:f64=((shared_k_856 < f64(0.35))?(f64(shared_k_856) / f64(0.35)):1.0);
if((shared_len_865 > f64(1.2)))shared_p_849.line((f64(shared_x_850) - f64((f64(shared_ux_861) * f64(shared_len_865)))),(f64(shared_y_851) - f64((f64(shared_uy_863) * f64(shared_len_865)))),(f64(shared_x_850) - f64((f64((f64(shared_ux_861) * f64(shared_len_865))) * f64(0.35)))),(f64(shared_y_851) - f64((f64((f64(shared_uy_863) * f64(shared_len_865))) * f64(0.35)))),scale(shared_c_854,0.55),shared_a_867);
shared_p_849.line((f64(shared_x_850) - f64((f64((f64(shared_ux_861) * f64(shared_len_865))) * f64(0.4)))),(f64(shared_y_851) - f64((f64((f64(shared_uy_863) * f64(shared_len_865))) * f64(0.4)))),shared_x_850,shared_y_851,shared_c_854,shared_a_867);
if((shared_glow_857 > f64(0.0)))shared_p_849.glow(shared_x_850,shared_y_851,(f64(2.5) + f64(shared_size_855)),shared_c_854,(f64(shared_glow_857) * f64(shared_k_856)));}
function shared_floorRing_FN_835(shared_p_878:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,shared_sy_882:f64=NaN,$arg5:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg6:f64=1.0,$arg7:((a0:f64)=>bool)|null=null):void{shared_cx_879=$arg1;shared_cy_880=$arg2;shared_r_881=$arg3;shared_c_883=$arg5;shared_a_884=$arg6;shared_keep_885=$arg7;if((shared_r_881 < f64(0.5)))return;
let shared_fc_887:bool=true;let shared_fa_889:bool=false;shared_ry_891=(f64(shared_r_881) * f64(shared_sy_882));
shared_p_878.shade((f64((f64(shared_cx_879) - f64(shared_r_881))) - f64(1.0)),(f64((f64(shared_cy_880) - f64(shared_ry_891))) - f64(1.0)),(f64((f64(shared_cx_879) + f64(shared_r_881))) + f64(1.0)),(f64((f64(shared_cy_880) + f64(shared_ry_891))) + f64(1.0)),shared_fn897);}
function shared_fn897(shared_x_898:f64=NaN,shared_y_899:f64=NaN,shared_o_900:PaintValue=changetype<PaintValue>(0)):f64{let shared_nx_902:f64=(f64(((f64(shared_x_898) - f64(shared_cx_879)))) / f64(shared_r_881));let shared_ny_904:f64=(f64(((f64(shared_y_899) - f64(shared_cy_880)))) / f64(Math.max(0.3,shared_ry_891)));let shared_d_906:f64=hypot(shared_nx_902,shared_ny_904);
if((shared_d_906 < f64(0.000001)))return NaN;
let shared_g_908:f64=(f64(hypot((f64(shared_nx_902) / f64(shared_r_881)),(f64(shared_ny_904) / f64(Math.max(0.3,shared_ry_891))))) / f64(shared_d_906));
if(((f64(Math.abs((f64(shared_d_906) - f64(1.0)))) / f64(shared_g_908)) > f64(0.5)))return NaN;
let shared_ang_910:f64=atan2(shared_ny_904,shared_nx_902);
if(($logical4912=shared_keep_885,(changetype<usize>($logical4912)!=0)?!(shared_keep_885!(shared_ang_910)):false))return NaN;
(shared_o_900.c = shared_c_883(shared_ang_910));
(shared_o_900.a = shared_a_884);
return NaN;}
function shared_glyph_837(shared_p_922:Writer=changetype<Writer>(0),shared_i_923:f64=NaN,shared_x_924:f64=NaN,shared_y_925:f64=NaN,shared_c_926:f64=NaN,shared_a_927:f64=1.0,shared_under_928:f64=0.0):void{let shared_g_930:Array<string>|null=$get4913(shared_GLYPHS_912,(f64(((f64(((f64(shared_i_923) % f64(shared_GLYPHS_912.length)))) + f64(shared_GLYPHS_912.length)))) % f64(shared_GLYPHS_912.length)));let shared_X_932:f64=(f64(round(shared_x_924)) - f64(1.0));let shared_Y_934:f64=(f64((f64(round(shared_y_925)) - f64(shared_g_930!.length))) + f64(1.0));
if(truth(shared_under_928))$sprite4916(shared_p_922,shared_g_930,$object4917(),shared_X_932,(f64(shared_Y_934) + f64(1.0)),$object4918(shared_under_928,shared_a_927));
$sprite4921(shared_p_922,shared_g_930,$object4922(),shared_X_932,shared_Y_934,$object4923(shared_c_926,shared_a_927));}
function scene_fn963(scene_g_964:f64=NaN,scene_r_965:f64=NaN):Array<f64>|null{return [(f64(cos(scene_g_964)) * f64(scene_r_965)),(f64((f64(sin(scene_g_964)) * f64(scene_r_965))) * f64(scene_SY_954))];
return null;}
function scene_fn972(scene_a_973:f64=NaN,scene_b_974:f64=NaN):f64{return Math.abs(atan2(sin((f64(scene_a_973) - f64(scene_b_974))),cos((f64(scene_a_973) - f64(scene_b_974)))));
return NaN;}
function scene_circle_936(scene_p_981:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_983:f64=NaN,$arg3:bool=false):void{scene_C_982=$arg1;scene_far_984=$arg3;let scene_ph_986:f64=(f64(scene_t_983) / f64(scene_D_944));scene_spin_988=(f64(((f64(scene_ph_986) * f64(TAU)))) / f64(4.0));let scene_keep_990:((a0:f64)=>bool)|null=(scene_far_984?scene_fn994:scene_fn999);
scene_chase_1002=(f64((f64(scene_ph_986) * f64(TAU))) * f64(2.0));scene_lit_1004=scene_fn1009;
scene_tone_1013=scene_fn1019;
shared_floorRing_FN_835(scene_p_981,0.0,0.0,scene_R_946,scene_SY_954,scene_fn1026,1.0,scene_keep_990);
shared_floorRing_FN_835(scene_p_981,0.0,0.0,scene_RI_950,scene_SY_954,scene_fn1031,1.0,scene_keep_990);
shared_floorRing_FN_835(scene_p_981,0.0,0.0,scene_RC_952,scene_SY_954,scene_fn1036,1.0,scene_keep_990);
{let scene_j_1039:f64=0.0;for(;(scene_j_1039 < f64(16.0));scene_j_1039++){let scene_g_1041:f64=(f64(scene_spin_988) + f64((f64(((f64(((f64(scene_j_1039) + f64(0.5)))) * f64(TAU)))) / f64(16.0))));
if(((sin(scene_g_1041) < f64(0.0)) != scene_far_984))continue;
const $bind4924:Array<f64>|null=scene_at_958(scene_g_1041,(f64(scene_R_946) + f64(3.5)));let scene_x_1044:f64=$bind4924![0];let scene_y_1046:f64=$bind4924![1];let scene_hot_1048:bool=scene_lit_1004(scene_g_1041,0.3);
scene_p_981.px(scene_x_1044,scene_y_1046,(scene_hot_1048?WHITE:scene_tone_1013(scene_g_1041,(truth((f64(scene_j_1039) % f64(2.0)))?$get4925(scene_C_982,5.0):$get4926(scene_C_982,6.0)),$get4927(scene_C_982,4.0))));
if(((f64(scene_j_1039) % f64(2.0)) == 0.0)){const $items4928=[[1.0,0.0],[-(1.0),0.0]];for(let $i4929:i32=0;$i4929<$items4928.length;$i4929++){const $bind4930:Array<f64>=$items4928[$i4929];let scene_dx_1051:f64=$bind4930[0];let scene_dy_1053:f64=$bind4930[1];scene_p_981.px((f64(scene_x_1044) + f64(scene_dx_1051)),(f64(scene_y_1046) + f64(scene_dy_1053)),(scene_hot_1048?$get4931(scene_C_982,6.0):scene_tone_1013(scene_g_1041,$get4932(scene_C_982,4.0),$get4933(scene_C_982,3.0))));}}}}
let scene_pts_1055:Array<Array<f64>|null>=$array4934(([0.0,1.0,2.0,3.0])!,scene_fn1059);
{let scene_k_1062:f64=0.0;for(;(scene_k_1062 < f64(4.0));scene_k_1062++){const $bind4936:Array<f64>|null=$get4935(scene_pts_1055,scene_k_1062);let scene_ax_1065:f64=$bind4936![0];let scene_ay_1067:f64=$bind4936![1];const $bind4938:Array<f64>|null=$get4937(scene_pts_1055,(f64(((f64(scene_k_1062) + f64(1.0)))) % f64(4.0)));let scene_bx_1070:f64=$bind4938![0];let scene_by_1072:f64=$bind4938![1];
if((((scene_ay_1067 < f64(0.0))) != ((scene_by_1072 < f64(0.0))))){let scene_u_1074:f64=(f64(scene_ay_1067) / f64(((f64(scene_ay_1067) - f64(scene_by_1072)))));let scene_mx_1076:f64=(f64(scene_ax_1065) + f64((f64(((f64(scene_bx_1070) - f64(scene_ax_1065)))) * f64(scene_u_1074))));
if((((scene_ay_1067 < f64(0.0))) == scene_far_984))(((scene_bx_1070 = scene_mx_1076)) , ((scene_by_1072 = 0.0)));else (((scene_ax_1065 = scene_mx_1076)) , ((scene_ay_1067 = 0.0)));}else if((((scene_ay_1067 < f64(0.0))) != scene_far_984))continue;
scene_p_981.line(scene_ax_1065,scene_ay_1067,scene_bx_1070,scene_by_1072,(scene_far_984?$get4939(scene_C_982,4.0):$get4940(scene_C_982,5.0)));}}
let scene_gs_1078:Array<Array<f64>>=$array4946(($array4949(($spread4950($keys4951(new Array<f64>(i32(scene_NR_956)))))!,scene_fn1082))!,scene_fn1087);
stableSort<Array<f64>>(((scene_gs_1078)!),scene_fn1094);
{const $items4952=scene_gs_1078;for(let $i4953:i32=0;$i4953<$items4952.length;$i4953++){const $bind4954:Array<f64>=$items4952[$i4953];let scene_k_1099:f64=$bind4954[0];let scene_g_1101:f64=$bind4954[1];{const $bind4955:Array<f64>|null=scene_at_958(scene_g_1101,scene_RR_948);let scene_x_1104:f64=$bind4955![0];let scene_y_1106:f64=$bind4955![1];let scene_hot_1108:bool=scene_lit_1004(scene_g_1101,0.2);let scene_bob_1110:f64=(f64(sin((f64((f64((f64(scene_ph_986) * f64(TAU))) * f64(4.0))) + f64((f64(4.0) * f64(scene_g_1101)))))) * f64(0.5));
shared_glyph_837(scene_p_981,$get4956([0.0,3.0,5.0],(f64(scene_k_1099) % f64(3.0))),scene_x_1104,(f64((f64(scene_y_1106) - f64(1.0))) + f64(scene_bob_1110)),(scene_hot_1108?WHITE:(scene_far_984?$get4957(scene_C_982,5.0):$get4958(scene_C_982,6.0))),1.0,(scene_hot_1108?$get4959(scene_C_982,5.0):(scene_far_984?$get4960(scene_C_982,2.0):$get4961(scene_C_982,3.0))));
scene_p_981.glow(scene_x_1104,(f64(scene_y_1106) - f64(3.0)),(scene_hot_1108?10.0:6.0),$get4962(scene_C_982,5.0),(scene_hot_1108?0.5:(scene_far_984?0.12:0.22)));
scene_p_981.glow(scene_x_1104,scene_y_1106,5.0,$get4963(scene_C_982,4.0),0.15);}}}}
function scene_fn994(scene_g_995:f64=NaN):bool{return (sin(scene_g_995) < f64(0.0));
return false;}
function scene_fn999(scene_g_1000:f64=NaN):bool{return (sin(scene_g_1000) >= f64(0.0));
return false;}
function scene_fn1009(scene_g_1010:f64=NaN,scene_w_1011:f64=NaN):bool{return ($logical4964=(scene_gap_967(scene_g_1010,scene_chase_1002) < f64(scene_w_1011)),$logical4964?true:(scene_gap_967(scene_g_1010,(f64(scene_chase_1002) + f64(Math.PI))) < f64(scene_w_1011)));
return false;}
function scene_fn1019(scene_g_1020:f64=NaN,scene_hi_1021:f64=NaN,scene_lo_1022:f64=NaN):f64{return (((sin(scene_g_1020) < f64(0.0))?scene_lo_1022:scene_hi_1021));
return NaN;}
function scene_fn1026(scene_g_1027:f64=NaN):f64{return ((scene_lit_1004(scene_g_1027,0.22)?WHITE:(scene_lit_1004(scene_g_1027,0.5)?$get4965(scene_C_982,6.0):scene_tone_1013(scene_g_1027,$get4966(scene_C_982,6.0),$get4967(scene_C_982,5.0)))));
return NaN;}
function scene_fn1031(scene_g_1032:f64=NaN):f64{return scene_tone_1013(scene_g_1032,$get4968(scene_C_982,5.0),$get4969(scene_C_982,4.0));
return NaN;}
function scene_fn1036(scene_g_1037:f64=NaN):f64{return scene_tone_1013(scene_g_1037,$get4970(scene_C_982,6.0),$get4971(scene_C_982,5.0));
return NaN;}
function scene_fn1059(scene_k_1060:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>|null{return scene_at_958((f64((f64(-(scene_spin_988)) + f64((f64(((f64(scene_k_1060) * f64(TAU)))) / f64(4.0))))) + f64((f64(Math.PI) / f64(4.0)))),scene_RI_950);
return null;}
function scene_fn1082(scene_k_1083:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return [scene_k_1083,(f64(scene_spin_988) + f64((f64(((f64(((f64(scene_k_1083) + f64(0.5)))) * f64(TAU)))) / f64(scene_NR_956))))];
return changetype<Array<f64>>(0);}
function scene_fn1087($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind4972:Array<f64>=$arg0;let scene_g_1089:f64=$bind4972[1];return ((sin(scene_g_1089) < f64(0.0)) == scene_far_984);
return false;}
function scene_fn1094(scene_a_1095:Array<f64>=changetype<Array<f64>>(0),scene_b_1096:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64(sin($get4973(scene_a_1095,1.0))) - f64(sin($get4974(scene_b_1096,1.0))));
return NaN;}
function scene_motes_938($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1121:f64=NaN,scene_S_1122:f64=NaN,$arg4:bool=false):void{scene_p_1119=$arg0;scene_C_1120=$arg1;scene_far_1123=$arg4;$cycle4975(scene_t_1121,scene_D_944,76.0,(f64((f64(scene_S_1122) * f64(5.0))) + f64(1.0)),scene_fn1127,scene_fn1134);
$cycle4976(scene_t_1121,scene_D_944,14.0,(f64((f64(scene_S_1122) * f64(5.0))) + f64(2.0)),0.45,scene_fn1163);}
function scene_fn1127(scene_g_1128:Rng=changetype<Rng>(0)):f64{return scene_g_1128.range(1.1,1.9);
return NaN;}
function scene_fn1134(scene_age_1135:f64=NaN,scene_life_1136:f64=NaN,scene_r_1137:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_g0_1139:f64=scene_r_1137.range(0.0,TAU);let scene_r0_1141:f64=[scene_R_946,scene_R_946,scene_RR_948,scene_RR_948,scene_RI_950][i32(Math.floor(scene_r_1137.next()*[scene_R_946,scene_R_946,scene_RR_948,scene_RR_948,scene_RI_950].length))];let scene_q_1143:f64=(f64(scene_age_1135) / f64(scene_life_1136));let scene_g_1145:f64=(f64(scene_g0_1139) + f64((f64(scene_q_1143) * f64(scene_r_1137.range(0.6,1.4)))));
if(((sin(scene_g_1145) < f64(0.0)) != scene_far_1123))return;
let scene_rr_1147:f64=(f64(scene_r0_1141) * f64(((f64(1.0) - f64((f64(0.35) * f64(scene_q_1143)))))));let scene_h_1149:f64=(f64(2.0) + f64((f64(ease_outQuad(scene_q_1143)) * f64(scene_r_1137.range(26.0,52.0)))));let scene_x_1151:f64=(f64(cos(scene_g_1145)) * f64(scene_rr_1147));let scene_y_1153:f64=(f64((f64((f64(sin(scene_g_1145)) * f64(scene_rr_1147))) * f64(scene_SY_954))) - f64(scene_h_1149));
let scene_a_1155:f64=(f64(Math.min(1.0,(f64(scene_q_1143) * f64(5.0)))) * f64(((f64(1.0) - f64(smooth(0.65,1.0,scene_q_1143))))));let scene_big_1157:bool=scene_r_1137.chance(0.2);
shared_mote_833(scene_p_1119,scene_x_1151,scene_y_1153,(f64((f64(-(sin(scene_g_1145))) * f64(scene_rr_1147))) * f64(0.8)),(f64((f64(-(36.0)) * f64(((f64(1.0) - f64(scene_q_1143)))))) - f64(10.0)),(scene_r_1137.chance(0.3)?WHITE:(scene_r_1137.chance(0.6)?$get4977(scene_C_1120,6.0):$get4978(scene_C_1120,5.0))),(scene_big_1157?1.1:scene_r_1137.range(0.55,0.9)),scene_a_1155,(scene_big_1157?0.5:0.3));}
function scene_fn1163(scene_age_1164:f64=NaN,scene_life_1165:f64=NaN,scene_r_1166:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_g_1168:f64=scene_r_1166.range(0.0,TAU);
if(((sin(scene_g_1168) < f64(0.0)) != scene_far_1123))return;
let scene_rr_1170:f64=scene_r_1166.range(8.0,scene_R_946);let scene_x_1172:f64=(f64(cos(scene_g_1168)) * f64(scene_rr_1170));let scene_y_1174:f64=(f64((f64((f64(sin(scene_g_1168)) * f64(scene_rr_1170))) * f64(scene_SY_954))) - f64(scene_r_1166.range(6.0,34.0)));let scene_k_1176:f64=sin((f64(((f64(scene_age_1164) / f64(scene_life_1165)))) * f64(Math.PI)));
sparkle(scene_p_1119,scene_x_1172,scene_y_1174,(f64(1.0) + f64((f64(2.4) * f64(scene_k_1176)))),$get4979(scene_C_1120,6.0),$get4980(scene_C_1120,5.0),(f64(0.35) * f64(scene_k_1176)));}
function scene_drawBack_940(scene_p_1182:Writer=changetype<Writer>(0),scene_t_1183:f64=NaN,scene_o_1184:Record1212=changetype<Record1212>(0)):void{let scene_C_1186:Array<f64>=fit(scene_o_1184.v_palette,8.0);let scene_pulse_1188:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(((f64(scene_t_1183) / f64(scene_D_944)))) * f64(TAU))) * f64(4.0)))))));
scene_p_1182.glow(0.0,0.0,(f64(scene_R_946) * f64(1.4)),$get4981(scene_C_1186,4.0),(f64(0.24) * f64(scene_pulse_1188)));
{const $items4982=[-(1.0),1.0];for(let $i4983:i32=0;$i4983<$items4982.length;$i4983++){let scene_s_1190:f64=$items4982[$i4983];scene_p_1182.glow((f64((f64(scene_s_1190) * f64(scene_R_946))) * f64(0.55)),1.0,(f64(scene_R_946) * f64(0.7)),$get4984(scene_C_1186,5.0),(f64(0.12) * f64(scene_pulse_1188)));}}
{let scene_h_1192:f64=0.0;for(;(scene_h_1192 < f64(66.0));(scene_h_1192 += 6.0))scene_p_1182.glow(0.0,-(scene_h_1192),26.0,$get4985(scene_C_1186,4.0),(f64((f64(0.11) * f64(scene_pulse_1188))) * f64(((f64(1.0) - f64((f64(scene_h_1192) / f64(80.0))))))));}
scene_circle_936(scene_p_1182,scene_C_1186,scene_t_1183,true);
scene_motes_938(scene_p_1182,scene_C_1186,scene_t_1183,scene_o_1184.v_seed,true);}
function scene_draw_942(scene_p_1198:Writer=changetype<Writer>(0),scene_t_1199:f64=NaN,scene_o_1200:Record1212=changetype<Record1212>(0)):void{let scene_C_1202:Array<f64>=fit(scene_o_1200.v_palette,8.0);let scene_chase_1204:f64=(f64((f64(((f64(scene_t_1199) / f64(scene_D_944)))) * f64(TAU))) * f64(2.0));
scene_circle_936(scene_p_1198,scene_C_1202,scene_t_1199,false);
scene_motes_938(scene_p_1198,scene_C_1202,scene_t_1199,scene_o_1200.v_seed,false);
{const $items4986=[scene_chase_1204,(f64(scene_chase_1204) + f64(Math.PI))];for(let $i4987:i32=0;$i4987<$items4986.length;$i4987++){let scene_g_1206:f64=$items4986[$i4987];{const $bind4988:Array<f64>|null=scene_at_958(scene_g_1206,scene_R_946);let scene_x_1209:f64=$bind4988![0];let scene_y_1211:f64=$bind4988![1];
sparkle(scene_p_1198,scene_x_1209,scene_y_1211,(f64(2.5) + f64((f64(sin((f64(scene_t_1199) * f64(30.0)))) * f64(0.8)))),$get4989(scene_C_1202,6.0),$get4990(scene_C_1202,5.0),0.5);
scene_p_1198.glow(scene_x_1209,scene_y_1211,14.0,$get4991(scene_C_1202,5.0),0.4);}}}}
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
let support_PF_612:Record1776=$object4992(1.0,2.0,4.0);
let support_B_614:Record1788=$object4993(0.0,1.0,2.0);
let shared_GLYPHS_912:Array<Array<string>|null>=[[".#.","#.#",".#.",".#.","#.#"],["#.#","#.#",".#.","#.#","#.#"],["##.","#.#","##.","#..","#.."],["#..","#.#","###","#.#","..#"],[".##","#..",".#.","..#","##."],["###",".#.","###",".#.",".#."],["#.#","###","#.#","..#","..#"],[".#.",".##",".#.","##.",".#."]];
let scene_D_944:f64=4.0;let scene_R_946:f64=46.0;let scene_RR_948:f64=39.0;let scene_RI_950:f64=23.0;let scene_RC_952:f64=7.0;let scene_SY_954:f64=0.3;let scene_NR_956:f64=12.0;
let scene_at_958:((a0:f64,a1:f64)=>Array<f64>|null)=scene_fn963;
let scene_gap_967:((a0:f64,a1:f64)=>f64)=scene_fn972;
function $array4864(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4865():Record470{const r=new Record470();return r;}
function $get4867(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4868(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4870(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4874(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4875(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4876():Record511{const r=new Record511();return r;}
function $get4878(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4880(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4882(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4885(a0:f64):Record1699{const r=new Record1699();r.v_length=a0;return r;}
function $from4887(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4889(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4893(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4894(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4895(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4898():Record2619{const r=new Record2619();return r;}
function $array4899(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4913(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4914():Record3366{const r=new Record3366();return r;}
function $object4915(a0:f64,a1:f64):Record3372{const r=new Record3372();r.v_tint=a0;r.v_a=a1;return r;}
function $sprite4916(p:Writer,rows:Array<string>|null,pal:Record3366,x:f64,y:f64,opts:Record3372):void{p.sprite(rows!,[],x,y,(isNaN(opts.v_tint)?NaN:opts.v_tint),(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $object4917():Record3366{const r=new Record3366();return r;}
function $object4918(a0:f64,a1:f64):Record3372{const r=new Record3372();r.v_tint=a0;r.v_a=a1;return r;}
function $object4919():Record3382{const r=new Record3382();return r;}
function $object4920(a0:f64,a1:f64):Record3386{const r=new Record3386();r.v_tint=a0;r.v_a=a1;return r;}
function $sprite4921(p:Writer,rows:Array<string>|null,pal:Record3382,x:f64,y:f64,opts:Record3386):void{p.sprite(rows!,[],x,y,(isNaN(opts.v_tint)?NaN:opts.v_tint),(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $object4922():Record3382{const r=new Record3382();return r;}
function $object4923(a0:f64,a1:f64):Record3386{const r=new Record3386();r.v_tint=a0;r.v_a=a1;return r;}
function $get4925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4931(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4934(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get4935(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4937(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $keys4942(a:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a.length;i++)r.push(f64(i));return r;}
function $spread4941(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array4943(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $keys4945(a:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a.length;i++)r.push(f64(i));return r;}
function $spread4944(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array4946(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $keys4948(a:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a.length;i++)r.push(f64(i));return r;}
function $spread4947(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array4949(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $keys4951(a:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a.length;i++)r.push(f64(i));return r;}
function $spread4950(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $get4956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4959(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4960(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4961(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4962(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4975(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle4976(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4978(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4990(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4992(a0:f64,a1:f64,a2:f64):Record1776{const r=new Record1776();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4993(a0:f64,a1:f64,a2:f64):Record1788{const r=new Record1788();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4995(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1833|null,a12:f64,a13:f64):Record1833|null{const r=new Record1833();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4997(a:Array<Record1833|null>,i:f64):Record1833|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5004(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5011():Record1798{const r=new Record1798();return r;}

export function drawNative(time:f64):void{const o=new Record1212();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_940(canvas,time%4,o);scene_draw_942(canvas,time%4,o);}
