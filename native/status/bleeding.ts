// Native port of status/bleeding; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1627{v_length:f64=NaN;}
class Record2547{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3309{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record3453{v_x:f64=NaN;v_mx:f64=NaN;v_y0:f64=NaN;v_yb:f64=NaN;v_drops:f64=NaN;v_phase:f64=NaN;v_side:f64=NaN;}
class Record1139{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1761|null>=changetype<Array<Record1761|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1726=$object5035()){(this.v_list = []);
(this.v_ground = ($nullish5036=support_opts_622.v_ground,($nullish5036==null?(support_fn625):$nullish5036)));}
add(support_b_632:Record1761|null=null):void{let support_life_634:f64=($nullish5018=support_b_632!.v_life,(isNaN($nullish5018)?1.0:$nullish5018));
this.v_list.push($object5019(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1761|null=$get5021(this.v_list,support_i_646);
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
if(($logical5023=($logical5022=(support_b_648!.v_g <= f64(0.0)),$logical5022?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5023?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5024=(support_b_648!.v_bounce > f64(0.0)),$logical5024?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5025=this.v_list;for(let $i5026:i32=0;$i5026<$items5025.length;$i5026++){let support_b_660:Record1761|null=$items5025[$i5026];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5028(((($nullish5029=support_b_660!.v_ramp,($nullish5029==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5029))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5030(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5031(support_R_670,(f64(support_n_672) - f64(1.0))):$get5032(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5033(support_R_670,(f64(support_n_672) - f64(3.0))):$get5034(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1704{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1716{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1761{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1726{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4885:bool=false;
let $logical4894:f64=NaN;
let $logical4895:f64=NaN;
let $logical4914:bool=false;
let $nullish4922:f64=NaN;
let $nullish4923:f64=NaN;
let $logical4924:bool=false;
let $logical4925:bool=false;
let $logical4926:bool=false;
let $logical4927:bool=false;
let $logical4929:bool=false;
let $logical4931:bool=false;
let $logical4932:bool=false;
let $logical4934:bool=false;
let $logical4941:bool=false;
let $logical4942:bool=false;
let $logical4943:bool=false;
let $logical4944:f64=NaN;
let $logical4948:bool=false;
let $logical4949:bool=false;
let $logical4950:bool=false;
let $logical4952:bool=false;
let $nullish4955:Array<f64>|null=null;
let $callspread4956:Array<f64>|null=null;
let $callspread4957:Array<f64>|null=null;
let $callspread4958:Array<f64>|null=null;
let $logical4960:bool=false;
let $logical4965:bool=false;
let $logical4966:bool=false;
let $logical4967:bool=false;
let $logical4968:bool=false;
let $logical4976:bool=false;
let $nullish5018:f64=NaN;
let $logical5022:bool=false;
let $logical5023:bool=false;
let $logical5024:bool=false;
let $nullish5027:Array<f64>=changetype<Array<f64>>(0);
let $nullish5029:Array<f64>=changetype<Array<f64>>(0);
let $nullish5036:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_W_942:f64=NaN;
let scene_H_940:f64=NaN;
let scene_S_938:Record3309|null=null;
let scene_a_934:MaskActor=changetype<MaskActor>(0);
let shared_data_851:Uint8Array=changetype<Uint8Array>(0);
let shared_h_849:f64=NaN;
let shared_w_847:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4885=(numbers_t_412 <= f64(numbers_t0_413)),$logical4885?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4886((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4887()):Array<Array<f64>|null>{const $bind4888:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4888.v_jag)?0.22:$bind4888.v_jag);let shape_depth_482:f64=(isNaN($bind4888.v_depth)?5.0:$bind4888.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4889(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4891:Array<f64>|null=$get4890(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4891![0];let shape_ay_495:f64=$bind4891![1];const $bind4893:Array<f64>|null=$get4892(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4893![0];let shape_by_500:f64=$bind4893![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4897(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4894=shape_L_506,truth($logical4894)?$logical4894:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4895=shape_L_506,truth($logical4895)?$logical4895:1.0)))))) * f64(shape_off_508))))],$get4896(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4898()):Array<Array<Array<f64>|null>>{const $bind4899:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4899.v_count)?3.0:$bind4899.v_count);let shape_len_520:f64=(isNaN($bind4899.v_len)?20.0:$bind4899.v_len);let shape_jag_522:f64=(isNaN($bind4899.v_jag)?0.3:$bind4899.v_jag);let shape_spread_524:f64=(isNaN($bind4899.v_spread)?0.9:$bind4899.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4901:Array<f64>|null=$get4900(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4901![0];let shape_y_535:f64=$bind4901![1];const $bind4903:Array<f64>|null=$get4902(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4903![0];let shape_py_540:f64=$bind4903![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4904(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4909(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4911((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4912(support_R_704,(f64(support_n_706) - f64(2.0))):$get4913(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4914=(support_r_736 <= f64(0.0)),$logical4914?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4915((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4916(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4917(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4918(support_R_747,(f64(support_n_749) - f64(3.0))):$get4919(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2547=$object4920()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4921((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4922=support_opts_783.v_a,(isNaN($nullish4922)?1.0:$nullish4922));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4923=support_opts_783.v_glint,(isNaN($nullish4923)?-(1.0):$nullish4923));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4927=($logical4925=($logical4924=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4924?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4925?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4927?true:(($logical4926=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4926?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4928(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4929=(support_glint_802 >= f64(0.0)),$logical4929?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4930(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4932=($logical4931=(support_u_813 >= f64(0.0)),$logical4931?(support_u_813 <= f64(1.0)):false),$logical4932?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_840:MaskActor=changetype<MaskActor>(0)):Record3309|null{let shared_m_842:MaskBits=shared_a_840.mask;
let shared_s_844:Record3309|null=(shared_SHAPES_835.has(shared_m_842)?shared_SHAPES_835.get(shared_m_842):null);
if((shared_s_844!=null))return shared_s_844;
const $bind4933:MaskBits=shared_m_842;shared_w_847=$bind4933.w;shared_h_849=$bind4933.h;shared_data_851=$bind4933.data;let shared_on_853:((a0:f64,a1:f64)=>bool)=shared_fn858;
let shared_body_862:Array<Array<f64>|null>=[];let shared_up_864:Array<Array<f64>>=[];let shared_side_866:Array<Array<f64>>=[];let shared_outline_868:Array<Array<f64>>=[];let shared_top_870:Array<f64>=[];let shared_rows_872:Array<Array<f64>|null>=[];
{let shared_x_874:f64=0.0;for(;(shared_x_874 < f64(shared_w_847));shared_x_874++){let shared_y_876:f64=0.0;
while(($logical4934=(shared_y_876 < f64(shared_h_849)),$logical4934?!(shared_on_853(shared_x_874,shared_y_876)):false))shared_y_876++;
shared_top_870.push(((shared_y_876 < f64(shared_h_849))?shared_y_876:-(1.0)));}}
{let shared_y_878:f64=0.0;for(;(shared_y_878 < f64(shared_h_849));shared_y_878++){let shared_l_880:f64=-(1.0);let shared_r_882:f64=-(1.0);
{let shared_x_884:f64=0.0;for(;(shared_x_884 < f64(shared_w_847));shared_x_884++){if(!(shared_on_853(shared_x_884,shared_y_878)))continue;
if((shared_l_880 < f64(0.0)))(shared_l_880 = shared_x_884);
(shared_r_882 = shared_x_884);
shared_body_862.push([shared_x_884,shared_y_878]);
if(!(shared_on_853(shared_x_884,(f64(shared_y_878) - f64(1.0)))))shared_up_864.push([shared_x_884,shared_y_878]);
if(!(shared_on_853((f64(shared_x_884) - f64(1.0)),shared_y_878)))shared_side_866.push([shared_x_884,shared_y_878,-(1.0)]);
if(!(shared_on_853((f64(shared_x_884) + f64(1.0)),shared_y_878)))shared_side_866.push([shared_x_884,shared_y_878,1.0]);}}
shared_rows_872.push([shared_l_880,shared_r_882]);}}
{let shared_y_886:f64=-(1.0);for(;(shared_y_886 <= f64(shared_h_849));shared_y_886++){let shared_x_888:f64=-(1.0);for(;(shared_x_888 <= f64(shared_w_847));shared_x_888++){if(shared_on_853(shared_x_888,shared_y_886))continue;
let shared_nx_890:f64=0.0;let shared_ny_892:f64=0.0;
{let shared_dy_894:f64=-(1.0);for(;(shared_dy_894 <= f64(1.0));shared_dy_894++){let shared_dx_896:f64=-(1.0);for(;(shared_dx_896 <= f64(1.0));shared_dx_896++)if(shared_on_853((f64(shared_x_888) + f64(shared_dx_896)),(f64(shared_y_886) + f64(shared_dy_894))))(((shared_nx_890 -= shared_dx_896)) , ((shared_ny_892 -= shared_dy_894)));}}
if(($logical4943=($logical4942=($logical4941=shared_on_853((f64(shared_x_888) - f64(1.0)),shared_y_886),$logical4941?true:shared_on_853((f64(shared_x_888) + f64(1.0)),shared_y_886)),$logical4942?true:shared_on_853(shared_x_888,(f64(shared_y_886) - f64(1.0)))),$logical4943?true:shared_on_853(shared_x_888,(f64(shared_y_886) + f64(1.0))))){let shared_l_898:f64=($logical4944=hypot(shared_nx_890,shared_ny_892),truth($logical4944)?$logical4944:1.0);
shared_outline_868.push([shared_x_888,shared_y_886,(f64(shared_nx_890) / f64(shared_l_898)),(f64(shared_ny_892) / f64(shared_l_898))]);}}}}
(shared_s_844 = $object4946(shared_w_847,shared_h_849,shared_on_853,shared_body_862,shared_up_864,shared_side_866,shared_outline_868,shared_top_870,shared_rows_872));
shared_SHAPES_835.set(shared_m_842,shared_s_844);
return shared_s_844;
return null;}
function shared_fn858(shared_x_859:f64=NaN,shared_y_860:f64=NaN):bool{return ($logical4952=($logical4950=($logical4949=($logical4948=(shared_x_859 >= f64(0.0)),$logical4948?(shared_y_860 >= f64(0.0)):false),$logical4949?(shared_x_859 < f64(shared_w_847)):false),$logical4950?(shared_y_860 < f64(shared_h_849)):false),$logical4952?($get4951(shared_data_851,(f64((f64(shared_y_860) * f64(shared_w_847))) + f64(shared_x_859))) > f64(0.0)):false);
return false;}
function shared_fn907(shared_v_908:f64=NaN,shared_g_909:f64=NaN,shared_d_910:f64=NaN,shared_a_911:f64=NaN):f64{return (((shared_d_910 > f64(0.0))?(f64((f64(((f64(shared_g_909) / f64(shared_d_910)))) * f64(shared_a_911))) + f64((f64(((f64(((f64(shared_v_908) - f64((f64(shared_g_909) / f64(shared_d_910)))))) * f64(((f64(1.0) - f64(exp((f64(-(shared_d_910)) * f64(shared_a_911)))))))))) / f64(shared_d_910)))):(f64((f64(shared_v_908) * f64(shared_a_911))) + f64((f64((f64((f64(0.5) * f64(shared_g_909))) * f64(shared_a_911))) * f64(shared_a_911))))));
return NaN;}
function scene_wounds_913($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record3453|null>|null{scene_a_934=$arg0;let scene_w_936:Array<Record3453|null>|null=(scene_WOUNDS_929.has(scene_a_934.mask)?scene_WOUNDS_929.get(scene_a_934.mask):null);
if((scene_w_936!=null))return scene_w_936;
scene_S_938=shared_shape_833(scene_a_934);scene_H_940=scene_S_938!.v_h;scene_W_942=scene_S_938!.v_w;
let scene_make_944:((a0:f64,a1:f64,a2:f64,a3:f64)=>Record3453|null)=scene_fn951;
let scene_edge_959:((a0:f64,a1:f64)=>Array<f64>|null)=scene_fn964;
let scene_front_975:Array<f64>|null=($nullish4955=$get4953($array4954((scene_S_938!.v_body)!,scene_fn979),0.0),($nullish4955==null?scene_edge_959(0.55,1.0):$nullish4955));
(scene_w_936 = [scene_make_944(($callspread4956=scene_edge_959(0.57,-(1.0)),$callspread4956![0]),$callspread4956![1],3.0,0.0),scene_make_944(($callspread4957=scene_front_975,$callspread4957![0]),$callspread4957![1],2.0,0.35),scene_make_944(($callspread4958=scene_edge_959(0.6,1.0),$callspread4958![0]),$callspread4958![1],2.0,0.7)]);
scene_WOUNDS_929.set(scene_a_934.mask,scene_w_936);
return scene_w_936;
return null;}
function scene_fn951(scene_mx_952:f64=NaN,scene_my_953:f64=NaN,scene_drops_954:f64=NaN,scene_phase_955:f64=NaN):Record3453|null{let scene_run_957:f64=1.0;
while(($logical4960=(scene_run_957 < f64(3.0)),$logical4960?scene_S_938!.v_on(scene_mx_952,(f64((f64(scene_my_953) + f64(scene_run_957))) + f64(1.0))):false))scene_run_957++;
return $object4961((f64((f64(scene_a_934.x) + f64(scene_mx_952))) + f64(0.5)),scene_mx_952,(f64(scene_a_934.y) + f64(scene_my_953)),(f64((f64((f64(scene_a_934.y) + f64(scene_my_953))) + f64(scene_run_957))) + f64(1.0)),scene_drops_954,scene_phase_955,((scene_mx_952 < f64((f64(scene_W_942) / f64(2.0))))?-(1.0):1.0));
return null;}
function scene_fn964(scene_q_965:f64=NaN,scene_side_966:f64=NaN):Array<f64>|null{let scene_my_968:f64=round((f64(scene_H_940) * f64(scene_q_965)));const $bind4963:Array<f64>|null=$get4962(scene_S_938!.v_rows,scene_my_968);let scene_l_971:f64=$bind4963![0];let scene_r_973:f64=$bind4963![1];
return [((scene_side_966 < f64(0.0))?(f64(scene_l_971) + f64(1.0)):(f64(scene_r_973) - f64(1.0))),scene_my_968];
return null;}
function scene_fn979($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind4964:Array<f64>|null=$arg0;let scene_x_981:f64=$bind4964![0];let scene_y_983:f64=$bind4964![1];return ($logical4968=($logical4967=($logical4966=($logical4965=(scene_y_983 > f64((f64(scene_H_940) * f64(0.5)))),$logical4965?(scene_y_983 < f64((f64(scene_H_940) * f64(0.62)))):false),$logical4966?(scene_x_981 > f64((f64(scene_W_942) * f64(0.55)))):false),$logical4967?(scene_x_981 < f64((f64(scene_W_942) * f64(0.75)))):false),$logical4968?scene_S_938!.v_on(scene_x_981,(f64(scene_y_983) + f64(3.0))):false);
return false;}
function scene_drop_915(scene_p_992:Writer=changetype<Writer>(0),scene_C_993:Array<f64>=changetype<Array<f64>>(0),scene_x_994:f64=NaN,scene_y_995:f64=NaN,scene_v_996:f64=NaN,scene_s_997:f64=NaN):void{let scene_tail_999:f64=Math.min(5.0,(f64(scene_v_996) * f64(0.012)));
if((scene_tail_999 >= f64(1.0)))scene_p_992.line(scene_x_994,(f64(scene_y_995) - f64(scene_tail_999)),scene_x_994,(f64(scene_y_995) - f64(1.0)),((scene_s_997 >= f64(2.0))?$get4969(scene_C_993,3.0):$get4970(scene_C_993,2.0)));
if((scene_s_997 >= f64(2.0))){scene_p_992.px(scene_x_994,scene_y_995,$get4971(scene_C_993,5.0));
scene_p_992.px((f64(scene_x_994) + f64(1.0)),scene_y_995,$get4972(scene_C_993,4.0));
scene_p_992.px(scene_x_994,(f64(scene_y_995) + f64(1.0)),$get4973(scene_C_993,3.0));
scene_p_992.px((f64(scene_x_994) + f64(1.0)),(f64(scene_y_995) + f64(1.0)),$get4974(scene_C_993,2.0));}else scene_p_992.px(scene_x_994,scene_y_995,$get4975(scene_C_993,4.0));}
function scene_splat_917(scene_p_1009:Writer=changetype<Writer>(0),scene_C_1010:Array<f64>=changetype<Array<f64>>(0),scene_x_1011:f64=NaN,scene_ground_1012:f64=NaN,scene_age_1013:f64=NaN,scene_big_1014:bool=false,scene_seed_1015:f64=NaN):void{let scene_life_1017:f64=(f64(scene_D_923) * f64(0.85));
if(($logical4976=(scene_age_1013 < f64(0.0)),$logical4976?true:(scene_age_1013 > f64(scene_life_1017))))return;
let scene_spread_1019:f64=smooth(0.0,0.1,scene_age_1013);let scene_hw_1021:f64=(f64(((scene_big_1014?2.2:1.4))) * f64(((f64(0.5) + f64((f64(0.5) * f64(scene_spread_1019)))))));let scene_fade_1023:f64=(f64(1.0) - f64(smooth((f64(scene_life_1017) - f64(0.5)),scene_life_1017,scene_age_1013)));
let scene_dry_1025:f64=((scene_age_1013 < f64(0.35))?4.0:((scene_age_1013 < f64(1.0))?3.0:2.0));
{let scene_xx_1027:f64=Math.floor((f64(scene_x_1011) - f64(scene_hw_1021)));for(;(scene_xx_1027 <= f64(Math.ceil((f64(scene_x_1011) + f64(scene_hw_1021)))));scene_xx_1027++)scene_p_1009.dot(scene_xx_1027,(f64(scene_ground_1012) - f64(1.0)),((Math.abs((f64((f64(scene_xx_1027) + f64(0.5))) - f64(scene_x_1011))) > f64((f64(scene_hw_1021) * f64(0.75))))?$get4977(scene_C_1010,(f64(scene_dry_1025) - f64(1.0))):$get4978(scene_C_1010,scene_dry_1025)),scene_fade_1023);}
if((scene_age_1013 < f64(0.3)))scene_p_1009.px((f64(scene_x_1011) - f64(0.5)),(f64(scene_ground_1012) - f64(1.0)),$get4979(scene_C_1010,5.0));
if((scene_age_1013 < f64(0.4))){let scene_j_1029:f64=0.0;for(;(scene_j_1029 < f64(((scene_big_1014?3.0:2.0))));scene_j_1029++){let scene_vx_1031:f64=(f64(((truth((f64(scene_j_1029) % f64(2.0)))?1.0:-(1.0)))) * f64(((f64(18.0) + f64((f64(24.0) * f64(rand(scene_seed_1015,scene_j_1029,1.0))))))));let scene_vy_1033:f64=-(((f64(40.0) + f64((f64(40.0) * f64(rand(scene_seed_1015,scene_j_1029,2.0)))))));let scene_tt_1035:f64=scene_age_1013;
let scene_dx_1037:f64=(f64(scene_vx_1031) * f64(scene_tt_1035));let scene_dy_1039:f64=(f64((f64(scene_vy_1033) * f64(scene_tt_1035))) + f64((f64((f64((f64(0.5) * f64(scene_G_927))) * f64(scene_tt_1035))) * f64(scene_tt_1035))));
if((scene_dy_1039 <= f64(0.0)))scene_p_1009.px((f64(scene_x_1011) + f64(scene_dx_1037)),(f64((f64(scene_ground_1012) - f64(1.0))) + f64(scene_dy_1039)),(truth(scene_j_1029)?$get4980(scene_C_1010,3.0):$get4981(scene_C_1010,4.0)));}}}
function scene_drawBack_919(scene_p_1045:Writer=changetype<Writer>(0),scene_t_1046:f64=NaN,scene_o_1047:Record1139=changetype<Record1139>(0)):void{let scene_C_1049:Array<f64>=fit(scene_o_1047.v_palette,6.0);let scene_a_1051:MaskActor=scene_o_1047.v_actor;let scene_W_1053:Array<Record3453|null>|null=scene_wounds_913(scene_a_1051);
let scene_px_1055:f64=(f64((f64(((f64($get4982(scene_W_1053,0.0)!.v_x) + f64($get4983(scene_W_1053,2.0)!.v_x)))) / f64(2.0))) - f64(1.0));let scene_rx_1057:f64=6.5;let scene_beat_1059:f64=exp(-(((f64(((f64(((f64(((f64(scene_t_1046) % f64(scene_BEAT_925)))) + f64(scene_BEAT_925)))) % f64(scene_BEAT_925)))) / f64(0.25)))));
{let scene_x_1061:f64=Math.floor((f64((f64(scene_px_1055) - f64(scene_rx_1057))) - f64(1.0)));for(;(scene_x_1061 <= f64((f64((f64(scene_px_1055) + f64(scene_rx_1057))) + f64(1.0))));scene_x_1061++){let scene_q_1063:f64=(f64(Math.abs((f64((f64(scene_x_1061) + f64(0.5))) - f64(scene_px_1055)))) / f64(scene_rx_1057));
if((scene_q_1063 > f64(1.1)))continue;
scene_p_1045.px(scene_x_1061,-(1.0),((scene_q_1063 > f64(0.85))?$get4984(scene_C_1049,2.0):$get4985(scene_C_1049,1.0)));
if((scene_q_1063 < f64(0.8)))scene_p_1045.px(scene_x_1061,0.0,((scene_q_1063 < f64(0.5))?$get4986(scene_C_1049,1.0):$get4987(scene_C_1049,0.0)));
if((scene_q_1063 < f64(0.45)))scene_p_1045.px(scene_x_1061,1.0,$get4988(scene_C_1049,0.0));}}
scene_p_1045.px((f64(scene_px_1055) - f64(2.0)),-(1.0),$get4989(scene_C_1049,4.0));
scene_p_1045.px((f64(scene_px_1055) - f64(1.0)),-(1.0),$get4990(scene_C_1049,3.0));
scene_p_1045.px((f64(scene_px_1055) + f64(3.0)),-(1.0),$get4991(scene_C_1049,3.0));
scene_p_1045.glow(scene_px_1055,-(1.0),8.0,$get4992(scene_C_1049,3.0),(f64(0.06) + f64((f64(0.04) * f64(scene_beat_1059)))));}
function scene_draw_921(scene_p_1069:Writer=changetype<Writer>(0),scene_t_1070:f64=NaN,scene_o_1071:Record1139=changetype<Record1139>(0)):void{let scene_C_1073:Array<f64>=fit(scene_o_1071.v_palette,6.0);let scene_a_1075:MaskActor=scene_o_1071.v_actor;let scene_W_1077:Array<Record3453|null>|null=scene_wounds_913(scene_a_1075);let scene_S_1079:Record3309|null=shared_shape_833(scene_a_1075);
let scene_ph_1081:f64=(f64(((f64(((f64(scene_t_1070) % f64(scene_BEAT_925)))) + f64(scene_BEAT_925)))) % f64(scene_BEAT_925));let scene_hurt_1083:f64=Math.max(0.0,(f64(1.0) - f64((f64(scene_ph_1081) / f64(0.12)))));
if((scene_hurt_1083 > f64(0.0))){const $items4993=scene_S_1079!.v_body;for(let $i4994:i32=0;$i4994<$items4993.length;$i4994++){const $bind4995:Array<f64>|null=$items4993[$i4994];let scene_mx_1086:f64=$bind4995![0];let scene_my_1088:f64=$bind4995![1];scene_p_1069.blend((f64(scene_a_1075.x) + f64(scene_mx_1086)),(f64(scene_a_1075.y) + f64(scene_my_1088)),$get4996(scene_C_1073,4.0),(f64(0.26) * f64(scene_hurt_1083)));}}
{const $items4997=scene_W_1077!;for(let $i4998:i32=0;$i4998<$items4997.length;$i4998++){let scene_w_1090:Record3453|null=$items4997[$i4998];{scene_p_1069.px(scene_w_1090!.v_x,(f64(scene_w_1090!.v_y0) - f64(1.0)),$get4999(scene_C_1073,1.0));
scene_p_1069.px((f64(scene_w_1090!.v_x) - f64(scene_w_1090!.v_side)),(f64(scene_w_1090!.v_y0) - f64(1.0)),$get5000(scene_C_1073,0.0));
scene_p_1069.px((f64(scene_w_1090!.v_x) - f64(scene_w_1090!.v_side)),scene_w_1090!.v_y0,$get5001(scene_C_1073,2.0));
{let scene_y_1092:f64=scene_w_1090!.v_y0;for(;(scene_y_1092 < f64(scene_w_1090!.v_yb));scene_y_1092++)scene_p_1069.px(scene_w_1090!.v_x,scene_y_1092,((scene_y_1092 == scene_w_1090!.v_y0)?$get5002(scene_C_1073,4.0):((scene_y_1092 >= f64((f64(scene_w_1090!.v_yb) - f64(1.0))))?$get5003(scene_C_1073,3.0):$get5004(scene_C_1073,2.0))));}
let scene_period_1094:f64=(f64(scene_D_923) / f64(scene_w_1090!.v_drops));
{let scene_k_1096:f64=0.0;for(;(scene_k_1096 < f64(scene_w_1090!.v_drops));scene_k_1096++){let scene_born_1098:f64=(f64((f64(scene_w_1090!.v_phase) * f64(scene_period_1094))) + f64((f64(scene_k_1096) * f64(scene_period_1094))));let scene_age_1100:f64=(f64(((f64(((f64(((f64(scene_t_1070) - f64(scene_born_1098)))) % f64(scene_D_923)))) + f64(scene_D_923)))) % f64(scene_D_923));let scene_swell_1102:f64=(f64(scene_period_1094) * f64(0.62));let scene_big_1104:bool=((f64(((f64(scene_k_1096) + f64(scene_w_1090!.v_mx)))) % f64(2.0)) == 0.0);
let scene_fallH_1106:f64=Math.max(1.0,(f64(-(1.0)) - f64(scene_w_1090!.v_yb)));let scene_fall_1108:f64=Math.sqrt((f64(((f64(2.0) * f64(scene_fallH_1106)))) / f64(scene_G_927)));let scene_ground_1110:f64=0.0;
if((scene_age_1100 < f64(scene_swell_1102))){let scene_u_1112:f64=(f64(scene_age_1100) / f64(scene_swell_1102));let scene_len_1114:f64=((scene_u_1112 < f64(0.35))?1.0:((scene_u_1112 < f64(0.75))?2.0:3.0));
{let scene_j_1116:f64=0.0;for(;(scene_j_1116 < f64(scene_len_1114));scene_j_1116++)scene_p_1069.px(scene_w_1090!.v_x,(f64(scene_w_1090!.v_yb) + f64(scene_j_1116)),((scene_j_1116 == (f64(scene_len_1114) - f64(1.0)))?$get5005(scene_C_1073,2.0):$get5006(scene_C_1073,3.0)));}
if((scene_len_1114 == 3.0))scene_p_1069.px((f64(scene_w_1090!.v_x) - f64(1.0)),(f64(scene_w_1090!.v_yb) + f64(2.0)),$get5007(scene_C_1073,1.0));
scene_p_1069.px(scene_w_1090!.v_x,(f64((f64(scene_w_1090!.v_yb) + f64(scene_len_1114))) - f64(2.0)),((scene_u_1112 > f64(0.5))?$get5008(scene_C_1073,5.0):$get5009(scene_C_1073,4.0)));}else if((scene_age_1100 < f64((f64(scene_swell_1102) + f64(scene_fall_1108))))){let scene_f_1118:f64=(f64(scene_age_1100) - f64(scene_swell_1102));let scene_y_1120:f64=(f64((f64(scene_w_1090!.v_yb) + f64(2.0))) + f64((f64((f64((f64(0.5) * f64(scene_G_927))) * f64(scene_f_1118))) * f64(scene_f_1118))));
scene_drop_915(scene_p_1069,scene_C_1073,scene_w_1090!.v_x,scene_y_1120,(f64(scene_G_927) * f64(scene_f_1118)),(scene_big_1104?2.0:1.0));}else scene_splat_917(scene_p_1069,scene_C_1073,scene_w_1090!.v_x,scene_ground_1110,(f64((f64(scene_age_1100) - f64(scene_swell_1102))) - f64(scene_fall_1108)),scene_big_1104,(f64((f64(scene_w_1090!.v_mx) * f64(31.0))) + f64(scene_k_1096)));}}}}}
let scene_w_1122:Record3453|null=$get5010(scene_W_1077,0.0);
if((scene_ph_1081 < f64(0.5))){let scene_j_1124:f64=0.0;for(;(scene_j_1124 < f64(7.0));scene_j_1124++){let scene_vx_1126:f64=(f64(scene_w_1122!.v_side) * f64(((f64(18.0) + f64((f64(42.0) * f64(rand(scene_j_1124,7.0))))))));let scene_vy_1128:f64=-(((f64(15.0) + f64((f64(50.0) * f64(rand(scene_j_1124,8.0)))))));let scene_tt_1130:f64=(f64(scene_ph_1081) - f64((f64(scene_j_1124) * f64(0.012))));
if((scene_tt_1130 <= f64(0.0)))continue;
let scene_x_1132:f64=(f64(scene_w_1122!.v_x) + f64(shared_travel_900(scene_vx_1126,0.0,1.2,scene_tt_1130)));let scene_y_1134:f64=(f64(scene_w_1122!.v_y0) + f64(shared_travel_900(scene_vy_1128,(f64(scene_G_927) * f64(0.8)),0.6,scene_tt_1130)));
let scene_x2_1136:f64=(f64(scene_w_1122!.v_x) + f64(shared_travel_900(scene_vx_1126,0.0,1.2,(f64(scene_tt_1130) - f64(0.02)))));let scene_y2_1138:f64=(f64(scene_w_1122!.v_y0) + f64(shared_travel_900(scene_vy_1128,(f64(scene_G_927) * f64(0.8)),0.6,(f64(scene_tt_1130) - f64(0.02)))));
if((scene_y_1134 >= f64(-(1.0))))continue;
scene_p_1069.line(scene_x2_1136,scene_y2_1138,scene_x_1132,scene_y_1134,(truth((f64(scene_j_1124) % f64(3.0)))?$get5011(scene_C_1073,3.0):$get5012(scene_C_1073,2.0)));
scene_p_1069.px(scene_x_1132,scene_y_1134,(truth((f64(scene_j_1124) % f64(2.0)))?$get5013(scene_C_1073,5.0):$get5014(scene_C_1073,4.0)));}}
scene_p_1069.glow(scene_w_1122!.v_x,scene_w_1122!.v_y0,6.0,$get5015(scene_C_1073,4.0),(f64(0.25) * f64(scene_hurt_1083)));}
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
let support_PF_612:Record1704=$object5016(1.0,2.0,4.0);
let support_B_614:Record1716=$object5017(0.0,1.0,2.0);
let shared_SHAPES_835:Map<MaskBits,Record3309|null>=new Map<MaskBits,Record3309|null>();
let shared_travel_900:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=shared_fn907;
let scene_D_923:f64=2.4;let scene_BEAT_925:f64=(f64(scene_D_923) / f64(2.0));let scene_G_927:f64=900.0;
let scene_WOUNDS_929:Map<MaskBits,Array<Record3453|null>|null>=new Map<MaskBits,Array<Record3453|null>|null>();
function $array4886(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4887():Record470{const r=new Record470();return r;}
function $get4889(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4890(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4892(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4896(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4897(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4898():Record511{const r=new Record511();return r;}
function $get4900(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4902(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4904(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4907(a0:f64):Record1627{const r=new Record1627();r.v_length=a0;return r;}
function $from4909(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4911(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4915(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4918(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4920():Record2547{const r=new Record2547();return r;}
function $array4921(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4946(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>|null>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>|null>):Record3309|null{const r=new Record3309();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get4951(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4953(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4954(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object4961(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record3453|null{const r=new Record3453();r.v_x=a0;r.v_mx=a1;r.v_y0=a2;r.v_yb=a3;r.v_drops=a4;r.v_phase=a5;r.v_side=a6;return r;}
function $get4962(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4972(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4978(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4982(a:Array<Record3453|null>|null,i:f64):Record3453|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4983(a:Array<Record3453|null>|null,i:f64):Record3453|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4990(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5010(a:Array<Record3453|null>|null,i:f64):Record3453|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5015(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5016(a0:f64,a1:f64,a2:f64):Record1704{const r=new Record1704();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5017(a0:f64,a1:f64,a2:f64):Record1716{const r=new Record1716();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5019(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1761|null,a12:f64,a13:f64):Record1761|null{const r=new Record1761();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5021(a:Array<Record1761|null>,i:f64):Record1761|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5028(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5030(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5031(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5032(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5035():Record1726{const r=new Record1726();return r;}

export function drawNative(time:f64):void{const o=new Record1139();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_seed=PARAM[1];scene_drawBack_919(canvas,time%2.4,o);scene_draw_921(canvas,time%2.4,o);}
