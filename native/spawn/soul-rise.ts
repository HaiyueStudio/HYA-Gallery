// Native port of spawn/soul-rise; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1566{v_length:f64=NaN;}
class Record2486{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3029{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;v_c:f64=NaN;v_edge:bool=false;has_v_edge:bool=false;}
class Record877{v_h:f64=NaN;v_w:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_x:f64=NaN;v_y:f64=NaN;v_list:Array<Record3029|null>=changetype<Array<Record3029|null>>(0);v_cell:((a0:f64,a1:f64)=>Record3029|null)=changetype<((a0:f64,a1:f64)=>Record3029|null)>(0);}
class Record3210{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;}
class Record1076{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record3345{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3520{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1700|null>=changetype<Array<Record1700|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1665=$object4809()){(this.v_list = []);
(this.v_ground = ($nullish4810=support_opts_622.v_ground,($nullish4810==null?(support_fn625):$nullish4810)));}
add(support_b_632:Record1700|null=null):void{let support_life_634:f64=($nullish4792=support_b_632!.v_life,(isNaN($nullish4792)?1.0:$nullish4792));
this.v_list.push($object4793(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1700|null=$get4795(this.v_list,support_i_646);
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
if(($logical4797=($logical4796=(support_b_648!.v_g <= f64(0.0)),$logical4796?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4797?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4798=(support_b_648!.v_bounce > f64(0.0)),$logical4798?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4799=this.v_list;for(let $i4800:i32=0;$i4800<$items4799.length;$i4800++){let support_b_660:Record1700|null=$items4799[$i4800];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4802(((($nullish4803=support_b_660!.v_ramp,($nullish4803==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4803))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4804(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4805(support_R_670,(f64(support_n_672) - f64(1.0))):$get4806(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4807(support_R_670,(f64(support_n_672) - f64(3.0))):$get4808(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1643{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1655{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1700{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1665{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4677:bool=false;
let $logical4686:f64=NaN;
let $logical4687:f64=NaN;
let $logical4706:bool=false;
let $nullish4714:f64=NaN;
let $nullish4715:f64=NaN;
let $logical4716:bool=false;
let $logical4717:bool=false;
let $logical4718:bool=false;
let $logical4719:bool=false;
let $logical4721:bool=false;
let $logical4723:bool=false;
let $logical4724:bool=false;
let $logical4729:bool=false;
let $logical4730:bool=false;
let $logical4731:bool=false;
let $logical4734:bool=false;
let $logical4735:bool=false;
let $logical4736:bool=false;
let $logical4738:bool=false;
let $logical4740:bool=false;
let $logical4741:bool=false;
let $logical4742:bool=false;
let $logical4743:bool=false;
let $logical4757:bool=false;
let $logical4758:bool=false;
let $logical4763:bool=false;
let $logical4764:bool=false;
let $logical4781:bool=false;
let $logical4782:bool=false;
let $logical4783:bool=false;
let $nullish4792:f64=NaN;
let $logical4796:bool=false;
let $logical4797:bool=false;
let $logical4798:bool=false;
let $nullish4801:Array<f64>=changetype<Array<f64>>(0);
let $nullish4803:Array<f64>=changetype<Array<f64>>(0);
let $nullish4810:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_near_981:bool=false;
let scene_ring_974:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_thin_969:(()=>f64)=changetype<(()=>f64)>(0);
let scene_melt_964:(()=>f64)=changetype<(()=>f64)>(0);
let scene_sway_957:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_stretch_952:(()=>f64)=changetype<(()=>f64)>(0);
let scene_lift_947:(()=>f64)=changetype<(()=>f64)>(0);
let scene_left_945:bool=false;
let scene_t_943:f64=NaN;
let scene_lights_941:Lights=changetype<Lights>(0);
let scene_ps_939:Particles=changetype<Particles>(0);
let scene_toneAt_930:Int8Array=changetype<Int8Array>(0);
let scene_tone_923:Array<f64>=changetype<Array<f64>>(0);
let scene_waist_921:f64=NaN;
let scene_Hh_919:f64=NaN;
let scene_W_917:f64=NaN;
let scene_rim_915:Array<Record3210>=changetype<Array<Record3210>>(0);
let scene_body_913:Record877=changetype<Record877>(0);
let scene_R_906:Rng=changetype<Rng>(0);
let scene_C_904:Array<f64>=changetype<Array<f64>>(0);
let scene_o_902:Record1076=changetype<Record1076>(0);
let shared_on_852:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_cells_850:Array<Record3029|null>=changetype<Array<Record3029|null>>(0);
let shared_m_844:MaskBits=changetype<MaskBits>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4677=(numbers_t_412 <= f64(numbers_t0_413)),$logical4677?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4678((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4679()):Array<Array<f64>|null>{const $bind4680:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4680.v_jag)?0.22:$bind4680.v_jag);let shape_depth_482:f64=(isNaN($bind4680.v_depth)?5.0:$bind4680.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4681(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4683:Array<f64>|null=$get4682(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4683![0];let shape_ay_495:f64=$bind4683![1];const $bind4685:Array<f64>|null=$get4684(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4685![0];let shape_by_500:f64=$bind4685![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4689(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4686=shape_L_506,truth($logical4686)?$logical4686:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4687=shape_L_506,truth($logical4687)?$logical4687:1.0)))))) * f64(shape_off_508))))],$get4688(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4690()):Array<Array<Array<f64>|null>>{const $bind4691:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4691.v_count)?3.0:$bind4691.v_count);let shape_len_520:f64=(isNaN($bind4691.v_len)?20.0:$bind4691.v_len);let shape_jag_522:f64=(isNaN($bind4691.v_jag)?0.3:$bind4691.v_jag);let shape_spread_524:f64=(isNaN($bind4691.v_spread)?0.9:$bind4691.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4693:Array<f64>|null=$get4692(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4693![0];let shape_y_535:f64=$bind4693![1];const $bind4695:Array<f64>|null=$get4694(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4695![0];let shape_py_540:f64=$bind4695![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4696(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4701(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4703((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4704(support_R_704,(f64(support_n_706) - f64(2.0))):$get4705(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4706=(support_r_736 <= f64(0.0)),$logical4706?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4707((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4708(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4709(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4710(support_R_747,(f64(support_n_749) - f64(3.0))):$get4711(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2486=$object4712()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4713((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4714=support_opts_783.v_a,(isNaN($nullish4714)?1.0:$nullish4714));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4715=support_opts_783.v_glint,(isNaN($nullish4715)?-(1.0):$nullish4715));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4719=($logical4717=($logical4716=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4716?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4717?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4719?true:(($logical4718=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4718?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4720(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4721=(support_glint_802 >= f64(0.0)),$logical4721?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4722(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4724=($logical4723=(support_u_813 >= f64(0.0)),$logical4723?(support_u_813 <= f64(1.0)):false),$logical4724?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_bodyOf_833(shared_actor_841:MaskActor=changetype<MaskActor>(0),shared_C_842:Array<f64>=changetype<Array<f64>>(0)):Record877{shared_m_844=shared_actor_841.mask;let shared_px_846:Uint32Array=shared_actor_841.pixels;let shared_list_848:Array<Record3029|null>=[];shared_cells_850=new Array<Record3029|null>(i32((f64(shared_m_844.w) * f64(shared_m_844.h)))).fill(null);
shared_on_852=shared_fn857;
{let shared_my_861:f64=0.0;for(;(shared_my_861 < f64(shared_m_844.h));shared_my_861++){let shared_mx_863:f64=0.0;for(;(shared_mx_863 < f64(shared_m_844.w));shared_mx_863++){if(!(shared_on_852(shared_mx_863,shared_my_861)))continue;
let shared_own_865:f64=$get4726(shared_px_846,(f64((f64(shared_my_861) * f64(shared_m_844.w))) + f64(shared_mx_863)));
let shared_c_867:f64=(truth(shared_own_865)?hex(shared_own_865):$get4727(shared_C_842,Math.max(1.0,Math.min((f64(shared_C_842.length) - f64(2.0)),round((f64(((f64(shared_C_842.length) - f64(2.0)))) * f64(((f64(0.85) - f64((f64(((f64(shared_my_861) / f64(shared_m_844.h)))) * f64(0.5))))))))))));
let shared_b_869:Record3029|null=$object4728((f64(shared_actor_841.x) + f64(shared_mx_863)),(f64(shared_actor_841.y) + f64(shared_my_861)),shared_mx_863,shared_my_861,shared_c_867,($logical4731=($logical4730=($logical4729=!(shared_on_852((f64(shared_mx_863) - f64(1.0)),shared_my_861)),$logical4729?true:!(shared_on_852((f64(shared_mx_863) + f64(1.0)),shared_my_861))),$logical4730?true:!(shared_on_852(shared_mx_863,(f64(shared_my_861) - f64(1.0))))),$logical4731?true:!(shared_on_852(shared_mx_863,(f64(shared_my_861) + f64(1.0))))));
shared_list_848.push(shared_b_869);
(shared_cells_850[i32((f64((f64(shared_my_861) * f64(shared_m_844.w))) + f64(shared_mx_863)))] = shared_b_869);}}}
return $object4733(shared_list_848,shared_m_844.w,shared_m_844.h,shared_actor_841.x,shared_actor_841.y,shared_on_852,shared_fn874);
return changetype<Record877>(0);}
function shared_fn857(shared_mx_858:f64=NaN,shared_my_859:f64=NaN):bool{return ($logical4738=($logical4736=($logical4735=($logical4734=(shared_mx_858 >= f64(0.0)),$logical4734?(shared_my_859 >= f64(0.0)):false),$logical4735?(shared_mx_858 < f64(shared_m_844.w)):false),$logical4736?(shared_my_859 < f64(shared_m_844.h)):false),$logical4738?!(!(truth($get4737(shared_m_844.data,(f64((f64(shared_my_859) * f64(shared_m_844.w))) + f64(shared_mx_858)))))):false);
return false;}
function shared_fn874(shared_mx_875:f64=NaN,shared_my_876:f64=NaN):Record3029|null{return ((shared_on_852(shared_mx_875,shared_my_876)?$get4739(shared_cells_850,(f64((f64(shared_my_876) * f64(shared_m_844.w))) + f64(shared_mx_875))):null));
return null;}
function shared_rimOf_835(shared_body_881:Record877=changetype<Record877>(0)):Array<Record3210>{let shared_out_883:Array<Record3210>=[];
{let shared_my_885:f64=-(1.0);for(;(shared_my_885 <= f64(shared_body_881.v_h));shared_my_885++){let shared_mx_887:f64=-(1.0);for(;(shared_mx_887 <= f64(shared_body_881.v_w));shared_mx_887++)if(($logical4743=!(shared_body_881.v_on(shared_mx_887,shared_my_885)),$logical4743?(($logical4742=($logical4741=($logical4740=shared_body_881.v_on((f64(shared_mx_887) - f64(1.0)),shared_my_885),$logical4740?true:shared_body_881.v_on((f64(shared_mx_887) + f64(1.0)),shared_my_885)),$logical4741?true:shared_body_881.v_on(shared_mx_887,(f64(shared_my_885) - f64(1.0)))),$logical4742?true:shared_body_881.v_on(shared_mx_887,(f64(shared_my_885) + f64(1.0))))):false))shared_out_883.push($object4744((f64(shared_body_881.v_x) + f64(shared_mx_887)),(f64(shared_body_881.v_y) + f64(shared_my_885)),shared_mx_887,shared_my_885));}}
return shared_out_883;
return changetype<Array<Record3210>>(0);}
function scene_create_889($arg0:Record1076=changetype<Record1076>(0)):Record3520{scene_o_902=$arg0;scene_C_904=fit(scene_o_902.v_palette,7.0);scene_R_906=new Rng(scene_o_902.v_seed);let scene_floor_908:((a0:f64)=>f64)=scene_fn911;
scene_body_913=shared_bodyOf_833(scene_o_902.v_actor,scene_C_904);scene_rim_915=shared_rimOf_835(scene_body_913);scene_W_917=scene_body_913.v_w;scene_Hh_919=scene_body_913.v_h;scene_waist_921=round((f64(scene_Hh_919) * f64(0.6)));
scene_tone_923=$array4746((scene_body_913.v_list)!,scene_fn927);
scene_toneAt_930=new Int8Array(i32((f64(scene_W_917) * f64(scene_Hh_919)))).fill(i8(-(1.0)));
$array4747((scene_body_913.v_list)!,scene_fn935);
scene_ps_939=new Particles(scene_R_906,scene_floor_908,[WHITE,$get4752(scene_C_904,5.0),$get4753(scene_C_904,4.0),$get4754(scene_C_904,3.0)],0);scene_lights_941=new Lights();
scene_t_943=0.0;scene_left_945=false;
scene_lift_947=scene_fn950;
scene_stretch_952=scene_fn955;
scene_sway_957=scene_fn961;
scene_melt_964=scene_fn967;
scene_thin_969=scene_fn972;
scene_ring_974=scene_fn979;
return $object4755(scene_fn992,scene_fn1018,scene_fn1024);
return changetype<Record3520>(0);}
function scene_fn911($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn927(scene_b_928:Record3029|null=null,$arg1:f64=NaN,$arg2:Array<Record3029|null>=changetype<Array<Record3029|null>>(0)):f64{return ((scene_b_928!.v_edge?6.0:(f64(3.0) + f64(Math.min(2.0,Math.floor((f64(luma(scene_b_928!.v_c)) * f64(3.6))))))));
return NaN;}
function scene_fn935(scene_b_936:Record3029|null=null,scene_i_937:f64=NaN,$arg2:Array<Record3029|null>=changetype<Array<Record3029|null>>(0)):f64{return (scene_toneAt_930[i32((f64((f64(scene_b_936!.v_my) * f64(scene_W_917))) + f64(scene_b_936!.v_mx)))]=i8($get4756(scene_tone_923,scene_i_937)));
return NaN;}
function scene_fn950():f64{return (f64(scene_o_902.v_height) * f64(ease_inOutSine(clamp((f64(((f64(scene_t_943) - f64(scene_LEAVE_891)))) / f64(((f64(scene_TOP_893) - f64(scene_LEAVE_891)))))))));
return NaN;}
function scene_fn955():f64{return (f64(1.0) + f64((f64(0.22) * f64(ease_inOutSine(clamp((f64(((f64(scene_t_943) - f64(scene_LEAVE_891)))) / f64(((f64(scene_TOP_893) - f64(scene_LEAVE_891)))))))))));
return NaN;}
function scene_fn961(scene_row_962:f64=NaN):f64{return (f64((f64(sin((f64((f64(scene_t_943) * f64(3.0))) - f64((f64(scene_row_962) * f64(0.12)))))) * f64(2.2))) * f64(smooth(scene_LEAVE_891,(f64(scene_LEAVE_891) + f64(0.5)),scene_t_943)));
return NaN;}
function scene_fn967():f64{return smooth((f64(scene_LEAVE_891) + f64(0.1)),(f64(scene_LEAVE_891) + f64(0.9)),scene_t_943);
return NaN;}
function scene_fn972():f64{return smooth((f64(scene_TOP_893) - f64(0.25)),scene_GONE_895,scene_t_943);
return NaN;}
function scene_fn979(scene_p_980:Writer=changetype<Writer>(0),$arg1:bool=false):void{scene_near_981=$arg1;let scene_k_983:f64=(f64(((f64(scene_t_943) - f64(scene_LEAVE_891)))) / f64(0.5));
if(($logical4757=(scene_k_983 > f64(0.0)),$logical4757?(scene_k_983 < f64(1.0)):false))support_band_606(scene_p_980,0.0,0.0,(f64(6.0) + f64((f64(26.0) * f64(ease_outCubic(scene_k_983))))),0.18,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_983)))))),(f64(1.15) - f64(scene_k_983)),scene_C_904,scene_fn987,(scene_k_983 < f64(0.12)));}
function scene_fn987(scene_g_988:f64=NaN):bool{return (((sin(scene_g_988) >= f64(0.0))) == scene_near_981);
return false;}
function scene_fn992(scene_dt_993:f64=NaN):void{(scene_t_943 += scene_dt_993);
if(($logical4758=!(scene_left_945),$logical4758?(scene_t_943 >= f64(scene_LEAVE_891)):false)){(scene_left_945 = true);
scene_lights_941.add(0.0,-(20.0),50.0,$get4759(scene_C_904,4.0),0.85,0.55);
scene_lights_941.add(0.0,-(20.0),24.0,WHITE,0.8,0.12);
{let scene_i_995:f64=0.0;for(;(scene_i_995 < f64(10.0));scene_i_995++){let scene_c_997:Record3210=scene_rim_915[i32(Math.floor(scene_R_906.next()*scene_rim_915.length))];
scene_ps_939.spawn(6.0,scene_c_997.v_x,scene_c_997.v_y,scene_R_906.range(-(20.0),20.0),-(scene_R_906.range(20.0,60.0)),scene_R_906.range(0.4,0.8),[WHITE,$get4761(scene_C_904,5.0)][i32(Math.floor(scene_R_906.next()*[WHITE,$get4762(scene_C_904,5.0)].length))],scene_R_906.range(0.8,1.8));}}}
if(($logical4763=(scene_t_943 > f64(scene_LEAVE_891)),$logical4763?(scene_t_943 < f64(scene_GONE_895)):false)){let scene_s_999:f64=scene_stretch_952();let scene_y0_1001:f64=(f64((f64(scene_body_913.v_y) * f64(scene_s_999))) - f64(scene_lift_947()));let scene_th_1003:f64=scene_thin_969();
{let scene_n_1005:f64=0.0;for(;(scene_n_1005 < f64((((scene_th_1003 > f64(0.0))?3.0:1.0))));scene_n_1005++){if(!(scene_R_906.chance(((scene_th_1003 > f64(0.0))?0.9:0.5))))continue;
let scene_c_1007:Record3210=scene_rim_915[i32(Math.floor(scene_R_906.next()*scene_rim_915.length))];let scene_row_1009:f64=scene_c_1007.v_my;
if(($logical4764=((f64(scene_row_1009) / f64(scene_Hh_919)) < f64((f64((f64(1.0) - f64((f64(scene_th_1003) * f64(1.1))))) - f64(0.05)))),$logical4764?(scene_th_1003 > f64(0.0)):false))continue;
let scene_x_1011:f64=(f64((f64(scene_c_1007.v_x) * f64(((f64(1.0) - f64((f64((f64(0.12) * f64(((f64(scene_s_999) - f64(1.0)))))) * f64(4.0)))))))) + f64(scene_sway_957(scene_row_1009)));let scene_y_1013:f64=(f64(scene_y0_1001) + f64((f64(scene_c_1007.v_my) * f64(scene_s_999))));
let scene_life_1015:f64=Math.min(Math.min(scene_R_906.range(0.5,1.1),(f64((f64(3.2) - f64(0.1))) - f64(scene_t_943))),(f64(((f64(scene_y_1013) + f64(120.0)))) / f64(60.0)));
if((scene_life_1015 > f64(0.1)))scene_ps_939.spawn((scene_R_906.chance(0.7)?1.0:6.0),scene_x_1011,scene_y_1013,scene_R_906.range(-(12.0),12.0),-(scene_R_906.range(25.0,60.0)),scene_life_1015,[WHITE,$get4768(scene_C_904,5.0),$get4769(scene_C_904,5.0),$get4770(scene_C_904,4.0)][i32(Math.floor(scene_R_906.next()*[WHITE,$get4771(scene_C_904,5.0),$get4772(scene_C_904,5.0),$get4773(scene_C_904,4.0)].length))],scene_R_906.range(0.5,1.0));}}}
scene_ps_939.update(scene_dt_993);
scene_lights_941.update(scene_dt_993);}
function scene_fn1018(scene_p_1019:Writer=changetype<Writer>(0)):void{let scene_k_1021:f64=(f64(smooth(0.0,scene_LEAVE_891,scene_t_943)) * f64(((f64(1.0) - f64(smooth((f64(scene_LEAVE_891) + f64(0.4)),scene_TOP_893,scene_t_943))))));
if((scene_k_1021 > f64(0.0)))scene_p_1019.glow(0.0,-(1.0),26.0,$get4774(scene_C_904,4.0),(f64(0.3) * f64(scene_k_1021)));
scene_ring_974(scene_p_1019,false);}
function scene_fn1024(scene_p_1025:Writer=changetype<Writer>(0)):void{if((scene_t_943 < f64((f64(scene_LEAVE_891) + f64(0.3))))){let scene_k_1027:f64=((scene_t_943 < f64(scene_LEAVE_891))?(f64(scene_t_943) / f64(scene_LEAVE_891)):(f64(1.0) - f64((f64(((f64(scene_t_943) - f64(scene_LEAVE_891)))) / f64(0.3)))));
{const $items4775=scene_rim_915;for(let $i4776:i32=0;$i4776<$items4775.length;$i4776++){let scene_c_1029:Record3210=$items4775[$i4776];if((rand(scene_c_1029.v_mx,scene_c_1029.v_my,Math.floor((f64(scene_t_943) * f64(30.0)))) < f64((f64(0.25) + f64((f64(0.7) * f64(scene_k_1027)))))))scene_p_1025.px(scene_c_1029.v_x,scene_c_1029.v_y,((scene_k_1027 > f64(0.7))?WHITE:$get4777(scene_C_904,5.0)));}}
scene_p_1025.glow(0.0,-(19.0),26.0,$get4778(scene_C_904,4.0),(f64(0.45) * f64(scene_k_1027)));}
let scene_dim_1031:f64=(f64(smooth(scene_LEAVE_891,(f64(scene_LEAVE_891) + f64(0.6)),scene_t_943)) * f64(((f64(1.0) - f64(smooth(scene_GONE_895,(f64(3.2) - f64(0.1)),scene_t_943))))));
if((scene_dim_1031 > f64(0.0))){const $items4779=scene_body_913.v_list;for(let $i4780:i32=0;$i4780<$items4779.length;$i4780++){let scene_b_1033:Record3029|null=$items4779[$i4780];scene_p_1025.blend(scene_b_1033!.v_x,scene_b_1033!.v_y,scene_SHADOW_897,(f64(0.45) * f64(scene_dim_1031)));}}
scene_ring_974(scene_p_1025,true);
if(($logical4781=(scene_t_943 < f64(scene_LEAVE_891)),$logical4781?true:(scene_t_943 > f64((f64(scene_GONE_895) + f64(0.1)))))){scene_ps_939.draw();
scene_lights_941.draw();
return;}
let scene_s_1035:f64=scene_stretch_952();let scene_L_1037:f64=scene_lift_947();let scene_m_1039:f64=scene_melt_964();let scene_th_1041:f64=scene_thin_969();let scene_top_1043:f64=(f64((f64(scene_body_913.v_y) * f64(scene_s_1035))) - f64(scene_L_1037));let scene_sx_1045:f64=(f64(1.0) - f64((f64((f64(0.12) * f64(((f64(scene_s_1035) - f64(1.0)))))) * f64(4.0))));
let scene_tail_1047:f64=round((f64(10.0) * f64(scene_m_1039)));let scene_y1_1049:f64=(f64(scene_top_1043) + f64((f64(((f64(scene_Hh_919) + f64(scene_tail_1047)))) * f64(scene_s_1035))));let scene_fadeIn_1051:f64=clamp((f64(((f64(scene_t_943) - f64(scene_LEAVE_891)))) / f64(0.15)));
{let scene_y_1053:f64=Math.floor(scene_top_1043);for(;(scene_y_1053 <= f64(Math.ceil(scene_y1_1049)));scene_y_1053++){let scene_my_1055:f64=Math.floor((f64(((f64((f64(scene_y_1053) + f64(0.5))) - f64(scene_top_1043)))) / f64(scene_s_1035)));
if((scene_my_1055 < f64(0.0)))continue;
let scene_k_1057:f64=((scene_my_1055 >= f64(scene_waist_921))?(f64(((f64((f64(scene_my_1055) - f64(scene_waist_921))) + f64(1.0)))) / f64(((f64((f64(scene_Hh_919) - f64(scene_waist_921))) + f64(scene_tail_1047))))):0.0);let scene_narrow_1059:f64=(f64(1.0) - f64((f64((f64(scene_k_1057) * f64(scene_m_1039))) * f64(0.95))));
if((scene_narrow_1059 <= f64(0.05)))continue;
let scene_cx_1061:f64=(f64(scene_sway_957(scene_my_1055)) + f64((f64((f64((f64(sin((f64((f64(scene_my_1055) * f64(0.7))) - f64((f64(scene_t_943) * f64(8.0)))))) * f64(2.0))) * f64(scene_k_1057))) * f64(scene_m_1039))));let scene_a_1063:f64=(f64((((scene_my_1055 >= f64(scene_waist_921))?(f64(1.0) - f64((f64(scene_k_1057) * f64(0.45)))):1.0))) * f64(scene_fadeIn_1051));
{let scene_x_1065:f64=Math.floor((f64((f64(scene_cx_1061) - f64((f64(scene_W_917) / f64(2.0))))) - f64(4.0)));for(;(scene_x_1065 <= f64(Math.ceil((f64((f64(scene_cx_1061) + f64((f64(scene_W_917) / f64(2.0))))) + f64(4.0)))));scene_x_1065++){let scene_mx_1067:f64=Math.floor((f64((f64(((f64((f64(scene_x_1065) + f64(0.5))) - f64(scene_cx_1061)))) / f64(((f64(scene_sx_1045) * f64(scene_narrow_1059)))))) - f64(scene_body_913.v_x)));
if(($logical4782=(scene_th_1041 > f64(0.0)),$logical4782?((f64(scene_my_1055) / f64(((f64(scene_Hh_919) + f64(scene_tail_1047))))) > f64((f64((f64((f64(1.0) - f64((f64(scene_th_1041) * f64(1.25))))) + f64((f64(0.25) * f64(rand(scene_mx_1067,scene_my_1055,5.0)))))) - f64(0.1)))):false))continue;
let scene_ti_1069:f64=NaN;
if((scene_my_1055 < f64(scene_Hh_919))){if(($logical4783=(scene_mx_1067 < f64(0.0)),$logical4783?true:(scene_mx_1067 >= f64(scene_W_917))))continue;
(scene_ti_1069 = $get4784(scene_toneAt_930,(f64((f64(scene_my_1055) * f64(scene_W_917))) + f64(scene_mx_1067))));
if((scene_ti_1069 < f64(0.0)))continue;}else {let scene_w_1071:f64=(f64((f64(((f64(1.0) - f64((f64(((f64(scene_my_1055) - f64(scene_Hh_919)))) / f64(Math.max(1.0,scene_tail_1047))))))) * f64(3.2))) * f64(scene_m_1039));let scene_d_1073:f64=Math.abs((f64((f64(scene_x_1065) + f64(0.5))) - f64(scene_cx_1061)));
if((scene_d_1073 > f64(scene_w_1071)))continue;
(scene_ti_1069 = ((scene_d_1073 > f64((f64(scene_w_1071) - f64(1.0))))?5.0:4.0));}
if((scene_t_943 < f64((f64(scene_LEAVE_891) + f64(0.07)))))scene_p_1025.px(scene_x_1065,scene_y_1053,((scene_ti_1069 >= f64(6.0))?$get4785(scene_C_904,5.0):WHITE));else if((scene_ti_1069 >= f64(5.0)))scene_p_1025.dot(scene_x_1065,scene_y_1053,((scene_ti_1069 >= f64(6.0))?WHITE:$get4786(scene_C_904,5.0)),Math.min(1.0,(f64(scene_a_1063) * f64(1.3))));else scene_p_1025.blend(scene_x_1065,scene_y_1053,$get4787(scene_C_904,scene_ti_1069),(f64(scene_a_1063) * f64(0.7)));}}}}
let scene_cy_1075:f64=(f64(scene_top_1043) + f64((f64((f64(scene_Hh_919) * f64(scene_s_1035))) * f64(0.45))));
scene_p_1025.glow(scene_sway_957(10.0),scene_cy_1075,30.0,$get4788(scene_C_904,4.0),(f64((f64(0.42) * f64(scene_fadeIn_1051))) * f64(((f64(1.0) - f64(scene_th_1041))))));
scene_p_1025.glow(scene_sway_957(10.0),(f64(scene_cy_1075) - f64(6.0)),14.0,$get4789(scene_C_904,5.0),(f64((f64(0.3) * f64(scene_fadeIn_1051))) * f64(((f64(1.0) - f64(scene_th_1041))))));
scene_ps_939.draw();
scene_lights_941.draw();}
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
let support_PF_612:Record1643=$object4790(1.0,2.0,4.0);
let support_B_614:Record1655=$object4791(0.0,1.0,2.0);
let scene_LEAVE_891:f64=0.35;let scene_TOP_893:f64=2.05;let scene_GONE_895:f64=2.55;let scene_SHADOW_897:f64=hex(-14807284.0);
function $array4678(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4679():Record470{const r=new Record470();return r;}
function $get4681(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4682(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4684(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4688(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4689(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4690():Record511{const r=new Record511();return r;}
function $get4692(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4694(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4696(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4699(a0:f64):Record1566{const r=new Record1566();r.v_length=a0;return r;}
function $from4701(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4703(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4704(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4707(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4711(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4712():Record2486{const r=new Record2486();return r;}
function $array4713(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4726(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4727(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4728(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record3029|null{const r=new Record3029();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;r.v_c=a4;r.v_edge=a5;r.has_v_edge=true;return r;}
function $object4733(a0:Array<Record3029|null>,a1:f64,a2:f64,a3:f64,a4:f64,a5:((a0:f64,a1:f64)=>bool),a6:((a0:f64,a1:f64)=>Record3029|null)):Record877{const r=new Record877();r.v_list=a0;r.v_w=a1;r.v_h=a2;r.v_x=a3;r.v_y=a4;r.v_on=a5;r.v_cell=a6;return r;}
function $get4737(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4739(a:Array<Record3029|null>,i:f64):Record3029|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4744(a0:f64,a1:f64,a2:f64,a3:f64):Record3210{const r=new Record3210();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;return r;}
function $array4746(a:Array<Record3029|null>,cb:((a0:Record3029|null,a1:f64,a2:Array<Record3029|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array4747(a:Array<Record3029|null>,cb:((a0:Record3029|null,a1:f64,a2:Array<Record3029|null>)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get4749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4748(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3345{const r=new Record3345();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4755(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3520{const r=new Record3520();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4759(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4760(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4762(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4766(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4770(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4784(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4790(a0:f64,a1:f64,a2:f64):Record1643{const r=new Record1643();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4791(a0:f64,a1:f64,a2:f64):Record1655{const r=new Record1655();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4793(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1700|null,a12:f64,a13:f64):Record1700|null{const r=new Record1700();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4795(a:Array<Record1700|null>,i:f64):Record1700|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4802(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4808(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4809():Record1665{const r=new Record1665();return r;}
let savedFx:Record3520=changetype<Record3520>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1076();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_889(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
