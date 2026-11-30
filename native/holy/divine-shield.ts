// Native port of holy/divine-shield; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1704{v_length:f64=NaN;}
class Record2624{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3037{v_x:f64=NaN;v_y:f64=NaN;v_edge:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_out:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:f64=NaN;v_bottom:f64=NaN;v_at:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);}
class Record974{v_palette:Array<f64>=changetype<Array<f64>>(0);v_radius:f64=NaN;v_actor:MaskActor=changetype<MaskActor>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1838|null>=changetype<Array<Record1838|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1803=$object4968()){(this.v_list = []);
(this.v_ground = ($nullish4969=support_opts_622.v_ground,($nullish4969==null?(support_fn625):$nullish4969)));}
add(support_b_632:Record1838|null=null):void{let support_life_634:f64=($nullish4951=support_b_632!.v_life,(isNaN($nullish4951)?1.0:$nullish4951));
this.v_list.push($object4952(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1838|null=$get4954(this.v_list,support_i_646);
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
if(($logical4956=($logical4955=(support_b_648!.v_g <= f64(0.0)),$logical4955?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4956?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4957=(support_b_648!.v_bounce > f64(0.0)),$logical4957?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4958=this.v_list;for(let $i4959:i32=0;$i4959<$items4958.length;$i4959++){let support_b_660:Record1838|null=$items4958[$i4959];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4961(((($nullish4962=support_b_660!.v_ramp,($nullish4962==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4962))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4963(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4964(support_R_670,(f64(support_n_672) - f64(1.0))):$get4965(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4966(support_R_670,(f64(support_n_672) - f64(3.0))):$get4967(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1781{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1793{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1838{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1803{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4836:bool=false;
let $logical4845:f64=NaN;
let $logical4846:f64=NaN;
let $logical4865:bool=false;
let $nullish4873:f64=NaN;
let $nullish4874:f64=NaN;
let $logical4875:bool=false;
let $logical4876:bool=false;
let $logical4877:bool=false;
let $logical4878:bool=false;
let $logical4880:bool=false;
let $logical4882:bool=false;
let $logical4883:bool=false;
let $logical4884:Record3037|null=null;
let $logical4885:bool=false;
let $logical4890:bool=false;
let $logical4891:bool=false;
let $logical4892:bool=false;
let $logical4894:bool=false;
let $logical4895:((a0:f64)=>bool)|null=null;
let $logical4896:((a0:f64)=>bool)|null=null;
let $callspread4897:Array<f64>=changetype<Array<f64>>(0);
let $callspread4898:Array<f64>=changetype<Array<f64>>(0);
let $logical4908:bool=false;
let $logical4910:f64=NaN;
let $logical4912:bool=false;
let $logical4921:bool=false;
let $logical4937:bool=false;
let $nullish4951:f64=NaN;
let $logical4955:bool=false;
let $logical4956:bool=false;
let $logical4957:bool=false;
let $nullish4960:Array<f64>=changetype<Array<f64>>(0);
let $nullish4962:Array<f64>=changetype<Array<f64>>(0);
let $nullish4969:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_phi_1129:f64=NaN;
let scene_r_1098:f64=NaN;
let scene_C_1096:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1092:Writer=changetype<Writer>(0);
let scene_sw_1048:f64=NaN;
let scene_r_1046:f64=NaN;
let scene_C_1044:Array<f64>=changetype<Array<f64>>(0);
let scene_back_1042:bool=false;
let scene_p_1039:Writer=changetype<Writer>(0);
let scene_seen_994:Map<f64,Array<f64>|null>=changetype<Map<f64,Array<f64>|null>>(0);
let scene_sw_992:f64=NaN;
let scene_r_986:f64=NaN;
let scene_back_982:bool=false;
let shared_inside_850:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_m_848:MaskBits=changetype<MaskBits>(0);
let shared_A_844:MaskActor=changetype<MaskActor>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4836=(numbers_t_412 <= f64(numbers_t0_413)),$logical4836?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4837((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4838()):Array<Array<f64>|null>{const $bind4839:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4839.v_jag)?0.22:$bind4839.v_jag);let shape_depth_482:f64=(isNaN($bind4839.v_depth)?5.0:$bind4839.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4840(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4842:Array<f64>|null=$get4841(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4842![0];let shape_ay_495:f64=$bind4842![1];const $bind4844:Array<f64>|null=$get4843(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4844![0];let shape_by_500:f64=$bind4844![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4848(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4845=shape_L_506,truth($logical4845)?$logical4845:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4846=shape_L_506,truth($logical4846)?$logical4846:1.0)))))) * f64(shape_off_508))))],$get4847(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4849()):Array<Array<Array<f64>|null>>{const $bind4850:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4850.v_count)?3.0:$bind4850.v_count);let shape_len_520:f64=(isNaN($bind4850.v_len)?20.0:$bind4850.v_len);let shape_jag_522:f64=(isNaN($bind4850.v_jag)?0.3:$bind4850.v_jag);let shape_spread_524:f64=(isNaN($bind4850.v_spread)?0.9:$bind4850.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4852:Array<f64>|null=$get4851(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4852![0];let shape_y_535:f64=$bind4852![1];const $bind4854:Array<f64>|null=$get4853(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4854![0];let shape_py_540:f64=$bind4854![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4855(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4860(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4862((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4863(support_R_704,(f64(support_n_706) - f64(2.0))):$get4864(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4865=(support_r_736 <= f64(0.0)),$logical4865?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4866((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4867(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4868(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4869(support_R_747,(f64(support_n_749) - f64(3.0))):$get4870(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2624=$object4871()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4872((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4873=support_opts_783.v_a,(isNaN($nullish4873)?1.0:$nullish4873));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4874=support_opts_783.v_glint,(isNaN($nullish4874)?-(1.0):$nullish4874));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4878=($logical4876=($logical4875=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4875?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4876?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4878?true:(($logical4877=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4877?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4879(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4880=(support_glint_802 >= f64(0.0)),$logical4880?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4881(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4883=($logical4882=(support_u_813 >= f64(0.0)),$logical4882?(support_u_813 <= f64(1.0)):false),$logical4883?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shapeOf_833($arg0:MaskActor=changetype<MaskActor>(0)):Record3037|null{shared_A_844=$arg0;let shared_s_846:Record3037|null=(shared_SHAPES_839.has(shared_A_844.mask)?shared_SHAPES_839.get(shared_A_844.mask):null);
if(($logical4885=($logical4884=shared_s_846,(changetype<usize>($logical4884)!=0)?(shared_s_846!.v_x == shared_A_844.x):false),$logical4885?(shared_s_846!.v_y == shared_A_844.y):false))return shared_s_846;
shared_m_848=shared_A_844.mask;shared_inside_850=shared_fn855;
let shared_edge_859:Array<Array<f64>>=[];let shared_out_861:Array<Array<f64>>=[];
{let shared_j_863:f64=-(1.0);for(;(shared_j_863 <= f64(shared_m_848.h));shared_j_863++){let shared_i_865:f64=-(1.0);for(;(shared_i_865 <= f64(shared_m_848.w));shared_i_865++){let shared_nb_867:f64=(f64((f64((f64(f64(shared_inside_850((f64(shared_i_865) - f64(1.0)),shared_j_863))) + f64(f64(shared_inside_850((f64(shared_i_865) + f64(1.0)),shared_j_863))))) + f64(f64(shared_inside_850(shared_i_865,(f64(shared_j_863) - f64(1.0))))))) + f64(f64(shared_inside_850(shared_i_865,(f64(shared_j_863) + f64(1.0))))));
if(shared_inside_850(shared_i_865,shared_j_863)){if((shared_nb_867 < f64(4.0)))shared_edge_859.push([(f64(shared_A_844.x) + f64(shared_i_865)),(f64(shared_A_844.y) + f64(shared_j_863))]);}else if(truth(shared_nb_867))shared_out_861.push([(f64(shared_A_844.x) + f64(shared_i_865)),(f64(shared_A_844.y) + f64(shared_j_863))]);}}}
(shared_s_846 = $object4888(shared_A_844.x,shared_A_844.y,shared_edge_859,shared_out_861,shared_A_844.y,(f64(shared_A_844.y) + f64(shared_m_848.h)),shared_fn872));
shared_SHAPES_839.set(shared_A_844.mask,shared_s_846);
return shared_s_846;
return null;}
function shared_fn855(shared_i_856:f64=NaN,shared_j_857:f64=NaN):bool{return ($logical4894=($logical4892=($logical4891=($logical4890=(shared_i_856 >= f64(0.0)),$logical4890?(shared_j_857 >= f64(0.0)):false),$logical4891?(shared_i_856 < f64(shared_m_848.w)):false),$logical4892?(shared_j_857 < f64(shared_m_848.h)):false),$logical4894?($get4893(shared_m_848.data,(f64((f64(shared_j_857) * f64(shared_m_848.w))) + f64(shared_i_856))) > f64(0.0)):false);
return false;}
function shared_fn872(shared_x_873:f64=NaN,shared_y_874:f64=NaN):bool{return shared_inside_850((f64(Math.floor(shared_x_873)) - f64(shared_A_844.x)),(f64(Math.floor(shared_y_874)) - f64(shared_A_844.y)));
return false;}
function shared_oval_NN_835(shared_p_885:Writer=changetype<Writer>(0),shared_cx_886:f64=NaN,shared_cy_887:f64=NaN,shared_rx_888:f64=NaN,shared_ry_889:f64=NaN,shared_c_890:f64=NaN,shared_a_891:f64=1.0,shared_keep_892:((a0:f64)=>bool)|null=null):void{if((shared_rx_888 < f64(0.5)))return;
let shared_n_894:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_888,shared_ry_889)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_896:bool=false;let shared_fa_898:bool=false;
{let shared_j_900:f64=0.0;for(;(shared_j_900 < f64(shared_n_894));shared_j_900++){let shared_g_902:f64=(f64(((f64(shared_j_900) / f64(shared_n_894)))) * f64(TAU));
if(($logical4895=shared_keep_892,(changetype<usize>($logical4895)!=0)?!(shared_keep_892!(shared_g_902)):false))continue;
shared_p_885.dot((f64(shared_cx_886) + f64((f64(cos(shared_g_902)) * f64(shared_rx_888)))),(f64(shared_cy_887) + f64((f64(sin(shared_g_902)) * f64(shared_ry_889)))),shared_c_890,shared_a_891);}}}
function shared_oval_FN_837(shared_p_913:Writer=changetype<Writer>(0),shared_cx_914:f64=NaN,shared_cy_915:f64=NaN,shared_rx_916:f64=NaN,shared_ry_917:f64=NaN,shared_c_918:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_919:f64=1.0,shared_keep_920:((a0:f64)=>bool)|null=null):void{if((shared_rx_916 < f64(0.5)))return;
let shared_n_922:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_916,shared_ry_917)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_924:bool=true;let shared_fa_926:bool=false;
{let shared_j_928:f64=0.0;for(;(shared_j_928 < f64(shared_n_922));shared_j_928++){let shared_g_930:f64=(f64(((f64(shared_j_928) / f64(shared_n_922)))) * f64(TAU));
if(($logical4896=shared_keep_920,(changetype<usize>($logical4896)!=0)?!(shared_keep_920!(shared_g_930)):false))continue;
shared_p_913.dot((f64(shared_cx_914) + f64((f64(cos(shared_g_930)) * f64(shared_rx_916)))),(f64(shared_cy_915) + f64((f64(sin(shared_g_930)) * f64(shared_ry_917)))),shared_c_918(shared_g_930),shared_a_919);}}}
function scene_onSphere_932(scene_r_955:f64=NaN,scene_lat_956:f64=NaN,scene_lon_957:f64=NaN):Array<f64>{let scene_X_959:f64=(f64((f64(scene_r_955) * f64(cos(scene_lat_956)))) * f64(sin(scene_lon_957)));let scene_Y_961:f64=(f64(scene_r_955) * f64(sin(scene_lat_956)));let scene_Z_963:f64=(f64((f64(scene_r_955) * f64(cos(scene_lat_956)))) * f64(cos(scene_lon_957)));
return [scene_X_959,(f64(scene_CY_942) - f64(((f64((f64(scene_Y_961) * f64(cos(scene_TILT_944)))) - f64((f64(scene_Z_963) * f64(sin(scene_TILT_944)))))))),(f64((f64(scene_Y_961) * f64(sin(scene_TILT_944)))) + f64((f64(scene_Z_963) * f64(cos(scene_TILT_944)))))];
return changetype<Array<f64>>(0);}
function scene_fn970(scene_t_971:f64=NaN,scene_T_972:f64=NaN):f64{return (f64(-(1.7)) + f64((f64(3.4) * f64(clamp((f64(((f64(((f64(scene_t_971) / f64(scene_T_972)))) % f64(1.0)))) / f64(0.55)))))));
return NaN;}
function scene_lattice_934(scene_p_979:Writer=changetype<Writer>(0),scene_t_980:f64=NaN,scene_o_981:Record974=changetype<Record974>(0),$arg3:bool=false):void{scene_back_982=$arg3;let scene_C_984:Array<f64>=fit(scene_o_981.v_palette,8.0);scene_r_986=scene_o_981.v_radius;let scene_T_988:f64=2.4;let scene_phi_990:f64=(f64(((f64(scene_t_980) / f64(scene_T_988)))) * f64(((f64(Math.PI) / f64(scene_N_946)))));scene_sw_992=scene_sheen_965(scene_t_980,scene_T_988);scene_seen_994=new Map<f64,Array<f64>|null>();
let scene_dot_996:((a0:f64,a1:f64,a2:f64)=>void)=scene_fn1002;
{let scene_k_1017:f64=0.0;for(;(scene_k_1017 < f64((f64(2.0) * f64(scene_N_946))));scene_k_1017++){let scene_lon_1019:f64=(f64(scene_phi_990) + f64((f64(((f64(scene_k_1017) * f64(Math.PI)))) / f64(scene_N_946))));
{let scene_lat_1021:f64=(f64(-(Math.PI)) / f64(2.0));for(;(scene_lat_1021 <= f64((f64(Math.PI) / f64(2.0))));(scene_lat_1021 += (f64(0.7) / f64(scene_r_986))))scene_dot_996(($callspread4897=scene_onSphere_932(scene_r_986,scene_lat_1021,scene_lon_1019),$callspread4897![0]),$callspread4897![1],$callspread4897![2]);}}}
{let scene_lon_1023:f64=0.0;for(;(scene_lon_1023 < f64(TAU));(scene_lon_1023 += (f64(0.7) / f64(scene_r_986))))scene_dot_996(($callspread4898=scene_onSphere_932(scene_r_986,0.0,scene_lon_1023),$callspread4898![0]),$callspread4898![1],$callspread4898![2]);}
{const $items4899=scene_seen_994.values();for(let $i4900:i32=0;$i4900<$items4899.length;$i4900++){const $bind4901:Array<f64>|null=$items4899[$i4900];let scene_x_1026:f64=$bind4901![0];let scene_y_1028:f64=$bind4901![1];let scene_f_1030:f64=$bind4901![2];let scene_hot_1032:f64=$bind4901![3];{if(scene_back_982)scene_p_979.blend(scene_x_1026,scene_y_1028,$get4903(scene_C_984,4.0),0.32);else if(truth(scene_hot_1032))scene_p_979.px(scene_x_1026,scene_y_1028,WHITE);else if((scene_f_1030 < f64(0.4)))scene_p_979.px(scene_x_1026,scene_y_1028,$get4904(scene_C_984,6.0));else scene_p_979.blend(scene_x_1026,scene_y_1028,((scene_f_1030 < f64(0.7))?$get4905(scene_C_984,6.0):$get4906(scene_C_984,5.0)),((scene_f_1030 < f64(0.7))?0.8:0.55));}}}}
function scene_fn1002(scene_x_1003:f64=NaN,scene_y_1004:f64=NaN,scene_z_1005:f64=NaN):void{if(((scene_z_1005 < f64(0.0)) != scene_back_982))return;
let scene_key_1007:f64=(f64((f64(Math.floor(scene_x_1003)) * f64(1000.0))) + f64(Math.floor(scene_y_1004)));let scene_f_1009:f64=(f64(Math.abs(scene_z_1005)) / f64(scene_r_986));let scene_q_1011:f64=(f64(((f64(scene_x_1003) - f64(((f64(scene_y_1004) - f64(scene_CY_942))))))) / f64(((f64(scene_r_986) * f64(1.414)))));let scene_hot_1013:f64=((Math.abs((f64(scene_q_1011) - f64(scene_sw_992))) < f64(0.12))?1.0:0.0);let scene_v_1015:Array<f64>|null=(scene_seen_994.has(scene_key_1007)?scene_seen_994.get(scene_key_1007):null);
if(($logical4908=!((scene_v_1015!=null)),$logical4908?true:(scene_f_1009 < f64($get4907(scene_v_1015,2.0)))))scene_seen_994.set(scene_key_1007,[scene_x_1003,scene_y_1004,scene_f_1009,($logical4910=scene_hot_1013,truth($logical4910)?$logical4910:(((scene_v_1015!=null)?$get4909(scene_v_1015,3.0):0.0)))]);}
function scene_film_936($arg0:Writer=changetype<Writer>(0),scene_t_1040:f64=NaN,scene_o_1041:Record974=changetype<Record974>(0),$arg3:bool=false):void{scene_p_1039=$arg0;scene_back_1042=$arg3;scene_C_1044=fit(scene_o_1041.v_palette,8.0);scene_r_1046=scene_o_1041.v_radius;scene_sw_1048=scene_sheen_965(scene_t_1040,2.4);
scene_p_1039.each((f64(-(scene_r_1046)) - f64(1.0)),(f64((f64(scene_CY_942) - f64(scene_r_1046))) - f64(1.0)),(f64(scene_r_1046) + f64(1.0)),(f64((f64(scene_CY_942) + f64(scene_r_1046))) + f64(1.0)),scene_fn1055);}
function scene_fn1055(scene_x_1056:f64=NaN,scene_y_1057:f64=NaN,scene_sx_1058:f64=NaN,scene_sy_1059:f64=NaN):void{let scene_d_1061:f64=(f64(hypot(scene_x_1056,(f64(scene_y_1057) - f64(scene_CY_942)))) / f64(scene_r_1046));
if((scene_d_1061 >= f64(1.0)))return;
let scene_q_1063:f64=(f64(((f64(scene_x_1056) - f64(((f64(scene_y_1057) - f64(scene_CY_942))))))) / f64(((f64(scene_r_1046) * f64(1.414)))));let scene_hot_1065:f64=Math.max(0.0,(f64(1.0) - f64((f64(Math.abs((f64(scene_q_1063) - f64(scene_sw_1048)))) / f64(0.22)))));
let scene_a_1067:f64=(f64((f64(((scene_back_1042?0.07:0.03))) + f64((f64(0.26) * f64(pow(scene_d_1061,6.0)))))) + f64((f64((f64(0.2) * f64(scene_hot_1065))) * f64(((scene_back_1042?0.3:1.0))))));
scene_p_1039.blendPx(scene_sx_1058,scene_sy_1059,(($logical4912=(scene_hot_1065 > f64(0.5)),$logical4912?!(scene_back_1042):false)?$get4913(scene_C_1044,6.0):$get4914(scene_C_1044,5.0)),scene_a_1067);}
function scene_drawBack_938(scene_p_1073:Writer=changetype<Writer>(0),scene_t_1074:f64=NaN,scene_o_1075:Record974=changetype<Record974>(0)):void{let scene_C_1077:Array<f64>=fit(scene_o_1075.v_palette,8.0);let scene_r_1079:f64=scene_o_1075.v_radius;let scene_rf_1081:f64=Math.sqrt((f64((f64(scene_r_1079) * f64(scene_r_1079))) - f64((f64(scene_CY_942) * f64(scene_CY_942)))));
scene_film_936(scene_p_1073,scene_t_1074,scene_o_1075,true);
scene_lattice_934(scene_p_1073,scene_t_1074,scene_o_1075,true);
shared_oval_NN_835(scene_p_1073,0.0,0.0,scene_rf_1081,(f64(scene_rf_1081) * f64(scene_FLOOR_SY_948)),$get4915(scene_C_1077,5.0),0.8,scene_fn1085);
scene_p_1073.glow(0.0,scene_CY_942,(f64(scene_r_1079) * f64(1.1)),$get4916(scene_C_1077,4.0),0.14);}
function scene_fn1085(scene_g_1086:f64=NaN):bool{return (sin(scene_g_1086) < f64(0.0));
return false;}
function scene_draw_940($arg0:Writer=changetype<Writer>(0),scene_t_1093:f64=NaN,scene_o_1094:Record974=changetype<Record974>(0)):void{scene_p_1092=$arg0;scene_C_1096=fit(scene_o_1094.v_palette,8.0);scene_r_1098=scene_o_1094.v_radius;let scene_T_1100:f64=2.4;let scene_rf_1102:f64=Math.sqrt((f64((f64(scene_r_1098) * f64(scene_r_1098))) - f64((f64(scene_CY_942) * f64(scene_CY_942)))));let scene_A_1104:MaskActor=scene_o_1094.v_actor;
if((scene_A_1104!=null)){const $items4917=shared_shapeOf_833(scene_A_1104)!.v_out;for(let $i4918:i32=0;$i4918<$items4917.length;$i4918++){const $bind4919:Array<f64>=$items4917[$i4918];let scene_x_1107:f64=$bind4919[0];let scene_y_1109:f64=$bind4919[1];scene_p_1092.light(scene_x_1107,scene_y_1109,$get4920(scene_C_1096,5.0),0.3);}}
scene_film_936(scene_p_1092,scene_t_1093,scene_o_1094,false);
scene_lattice_934(scene_p_1092,scene_t_1093,scene_o_1094,false);
let scene_sw_1111:f64=scene_sheen_965(scene_t_1093,scene_T_1100);
{let scene_j_1113:f64=0.0;let scene_n_1115:f64=Math.ceil((f64((f64(scene_r_1098) * f64(TAU))) * f64(1.4)));for(;(scene_j_1113 < f64(scene_n_1115));scene_j_1113++){let scene_g_1117:f64=(f64(((f64(scene_j_1113) / f64(scene_n_1115)))) * f64(TAU));let scene_x_1119:f64=(f64(cos(scene_g_1117)) * f64(scene_r_1098));let scene_y_1121:f64=(f64(scene_CY_942) + f64((f64(sin(scene_g_1117)) * f64(scene_r_1098))));let scene_q_1123:f64=(f64(((f64(scene_x_1119) - f64(((f64(scene_y_1121) - f64(scene_CY_942))))))) / f64(((f64(scene_r_1098) * f64(1.414)))));
let scene_lit_1125:f64=cos((f64(scene_g_1117) + f64(2.36)));let scene_hot_1127:bool=(Math.abs((f64(scene_q_1123) - f64(scene_sw_1111))) < f64(0.15));
scene_p_1092.dot(scene_x_1119,scene_y_1121,(($logical4921=scene_hot_1127,$logical4921?true:(scene_lit_1125 > f64(0.75)))?WHITE:((scene_lit_1125 > f64(-(0.2)))?$get4922(scene_C_1096,6.0):$get4923(scene_C_1096,5.0))),1.0);
scene_p_1092.dot((f64(cos(scene_g_1117)) * f64(((f64(scene_r_1098) - f64(1.0))))),(f64(scene_CY_942) + f64((f64(sin(scene_g_1117)) * f64(((f64(scene_r_1098) - f64(1.0))))))),$get4924(scene_C_1096,4.0),(f64(0.35) + f64((f64(0.3) * f64(scene_lit_1125)))));}}
scene_p_1092.glowRing(0.0,scene_CY_942,scene_r_1098,6.0,$get4925(scene_C_1096,4.0),0.32);
scene_phi_1129=(f64(((f64(scene_t_1093) / f64(scene_T_1100)))) * f64(((f64(Math.PI) / f64(scene_N_946)))));
{let scene_k_1131:f64=0.0;for(;(scene_k_1131 < f64((f64(2.0) * f64(scene_N_946))));scene_k_1131++){const $bind4926:Array<f64>=scene_onSphere_932(scene_r_1098,0.0,(f64(scene_phi_1129) + f64((f64(((f64(scene_k_1131) * f64(Math.PI)))) / f64(scene_N_946)))));let scene_x_1134:f64=$bind4926[0];let scene_y_1136:f64=$bind4926[1];let scene_z_1138:f64=$bind4926[2];
if((scene_z_1138 < f64((f64(scene_r_1098) * f64(0.15)))))continue;
scene_p_1092.px(scene_x_1134,scene_y_1136,WHITE);
if((scene_z_1138 > f64((f64(scene_r_1098) * f64(0.45))))){const $items4927=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i4928:i32=0;$i4928<$items4927.length;$i4928++){const $bind4929:Array<f64>=$items4927[$i4928];let scene_dx_1141:f64=$bind4929[0];let scene_dy_1143:f64=$bind4929[1];scene_p_1092.blend((f64(scene_x_1134) + f64(scene_dx_1141)),(f64(scene_y_1136) + f64(scene_dy_1143)),$get4930(scene_C_1096,6.0),0.7);}}
scene_p_1092.glow(scene_x_1134,scene_y_1136,4.0,$get4931(scene_C_1096,5.0),0.3);}}
const $bind4932:Array<f64>=scene_onSphere_932(scene_r_1098,(f64(Math.PI) / f64(2.0)),0.0);let scene_px0_1146:f64=$bind4932[0];let scene_py0_1148:f64=$bind4932[1];
sparkle(scene_p_1092,scene_px0_1146,scene_py0_1148,(f64(2.0) + f64(round((f64(1.5) + f64((f64(1.5) * f64(sin((f64((f64(((f64(scene_t_1093) / f64(scene_T_1100)))) * f64(TAU))) * f64(2.0)))))))))),WHITE,$get4933(scene_C_1096,6.0),0.45);
{const $items4934=[0.0,Math.PI];for(let $i4935:i32=0;$i4935<$items4934.length;$i4935++){let scene_off_1150:f64=$items4934[$i4935];{let scene_g_1152:f64=(f64((f64((f64(((f64(scene_t_1093) / f64(scene_T_1100)))) * f64(TAU))) + f64(scene_off_1150))) + f64(0.8));
sparkle(scene_p_1092,(f64(cos(scene_g_1152)) * f64(scene_r_1098)),(f64(scene_CY_942) + f64((f64(sin(scene_g_1152)) * f64(scene_r_1098)))),2.0,WHITE,$get4936(scene_C_1096,6.0),0.4);}}}
{let scene_g_1154:f64=3.55;for(;(scene_g_1154 < f64(4.2));(scene_g_1154 += 0.04))scene_p_1092.px((f64((f64(cos(scene_g_1154)) * f64(scene_r_1098))) * f64(0.74)),(f64(scene_CY_942) + f64((f64((f64(sin(scene_g_1154)) * f64(scene_r_1098))) * f64(0.74)))),(($logical4937=(scene_g_1154 > f64(3.7)),$logical4937?(scene_g_1154 < f64(4.05)):false)?WHITE:$get4938(scene_C_1096,6.0)));}
scene_p_1092.px((f64((f64(cos(3.4)) * f64(scene_r_1098))) * f64(0.62)),(f64(scene_CY_942) + f64((f64((f64(sin(3.4)) * f64(scene_r_1098))) * f64(0.62)))),WHITE);
{let scene_g_1156:f64=0.45;for(;(scene_g_1156 < f64(0.8));(scene_g_1156 += 0.05))scene_p_1092.dot((f64((f64(cos(scene_g_1156)) * f64(scene_r_1098))) * f64(0.8)),(f64(scene_CY_942) + f64((f64((f64(sin(scene_g_1156)) * f64(scene_r_1098))) * f64(0.8)))),$get4939(scene_C_1096,5.0),0.6);}
shared_oval_FN_837(scene_p_1092,0.0,0.0,scene_rf_1102,(f64(scene_rf_1102) * f64(scene_FLOOR_SY_948)),scene_fn1160,1.0,scene_fn1165);
{let scene_i_1168:f64=-(2.0);for(;(scene_i_1168 <= f64(2.0));scene_i_1168++)scene_p_1092.glow((f64((f64(scene_i_1168) * f64(scene_rf_1102))) * f64(0.5)),0.0,12.0,$get4940(scene_C_1096,4.0),0.18);}
$cycle4941(scene_t_1093,scene_T_1100,9.0,scene_o_1094.v_seed,scene_fn1172,scene_fn1179);
$cycle4942(scene_t_1093,scene_T_1100,12.0,(f64(scene_o_1094.v_seed) + f64(1.0)),scene_fn1195,scene_fn1202);}
function scene_fn1160(scene_g_1161:f64=NaN):f64{return (((sin(scene_g_1161) > f64(0.6))?WHITE:$get4943(scene_C_1096,6.0)));
return NaN;}
function scene_fn1165(scene_g_1166:f64=NaN):bool{return (sin(scene_g_1166) >= f64(0.0));
return false;}
function scene_fn1172(scene_g_1173:Rng=changetype<Rng>(0)):f64{return scene_g_1173.range(0.35,0.6);
return NaN;}
function scene_fn1179(scene_age_1180:f64=NaN,scene_life_1181:f64=NaN,scene_R_1182:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{const $bind4944:Array<f64>=scene_onSphere_932(scene_r_1098,scene_R_1182.range(-(1.2),1.3),(f64(scene_R_1182.range(0.0,TAU)) + f64(scene_phi_1129)));let scene_x_1185:f64=$bind4944[0];let scene_y_1187:f64=$bind4944[1];let scene_z_1189:f64=$bind4944[2];let scene_k_1191:f64=sin((f64(((f64(scene_age_1180) / f64(scene_life_1181)))) * f64(Math.PI)));
if((scene_z_1189 < f64(0.0)))return;
sparkle(scene_p_1092,scene_x_1185,scene_y_1187,(f64(1.0) + f64((f64((f64(2.5) * f64(scene_k_1191))) * f64(scene_R_1182.range(0.6,1.0))))),WHITE,$get4945(scene_C_1096,6.0),(f64(0.45) * f64(scene_k_1191)));}
function scene_fn1195(scene_g_1196:Rng=changetype<Rng>(0)):f64{return scene_g_1196.range(1.2,2.2);
return NaN;}
function scene_fn1202(scene_age_1203:f64=NaN,scene_life_1204:f64=NaN,scene_R_1205:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x0_1207:f64=(f64(scene_R_1205.range(-(0.7),0.7)) * f64(scene_r_1098));let scene_u_1209:f64=(f64(scene_age_1203) / f64(scene_life_1204));let scene_x_1211:f64=(f64(scene_x0_1207) + f64((f64(sin((f64((f64(scene_u_1209) * f64(6.0))) + f64(scene_R_1205.range(0.0,6.0))))) * f64(2.0))));let scene_y_1213:f64=(f64((f64(scene_CY_942) + f64((f64(scene_r_1098) * f64(0.75))))) - f64((f64((f64(scene_u_1209) * f64(scene_r_1098))) * f64(1.4))));
if((hypot(scene_x_1211,(f64(scene_y_1213) - f64(scene_CY_942))) > f64((f64(scene_r_1098) - f64(2.0)))))return;
scene_p_1092.dot(scene_x_1211,scene_y_1213,((scene_u_1209 < f64(0.5))?$get4946(scene_C_1096,6.0):$get4947(scene_C_1096,5.0)),sin((f64(scene_u_1209) * f64(Math.PI))));
scene_p_1092.light(scene_x_1211,scene_y_1213,$get4948(scene_C_1096,5.0),(f64(0.4) * f64(sin((f64(scene_u_1209) * f64(Math.PI))))));}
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
let support_PF_612:Record1781=$object4949(1.0,2.0,4.0);
let support_B_614:Record1793=$object4950(0.0,1.0,2.0);
let shared_SHAPES_839:Map<MaskBits,Record3037|null>=new Map<MaskBits,Record3037|null>();
let scene_CY_942:f64=-(22.0);let scene_TILT_944:f64=0.34;let scene_N_946:f64=4.0;let scene_FLOOR_SY_948:f64=0.26;
let scene_sheen_965:((a0:f64,a1:f64)=>f64)=scene_fn970;
function $array4837(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4838():Record470{const r=new Record470();return r;}
function $get4840(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4841(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4843(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4847(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4848(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4849():Record511{const r=new Record511();return r;}
function $get4851(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4853(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4855(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4858(a0:f64):Record1704{const r=new Record1704();r.v_length=a0;return r;}
function $from4860(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4862(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4864(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4866(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4867(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4868(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4869(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4870(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4871():Record2624{const r=new Record2624();return r;}
function $array4872(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4888(a0:f64,a1:f64,a2:Array<Array<f64>>,a3:Array<Array<f64>>,a4:f64,a5:f64,a6:((a0:f64,a1:f64)=>bool)):Record3037|null{const r=new Record3037();r.v_x=a0;r.v_y=a1;r.v_edge=a2;r.v_out=a3;r.v_top=a4;r.v_bottom=a5;r.v_at=a6;return r;}
function $get4893(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4905(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4907(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4909(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4922(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4923(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4931(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4938(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4941(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle4942(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4943(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4945(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4946(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4947(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4949(a0:f64,a1:f64,a2:f64):Record1781{const r=new Record1781();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4950(a0:f64,a1:f64,a2:f64):Record1793{const r=new Record1793();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4952(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1838|null,a12:f64,a13:f64):Record1838|null{const r=new Record1838();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4954(a:Array<Record1838|null>,i:f64):Record1838|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4961(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4968():Record1803{const r=new Record1803();return r;}

export function drawNative(time:f64):void{const o=new Record974();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_radius=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_938(canvas,time%2.4,o);scene_draw_940(canvas,time%2.4,o);}
