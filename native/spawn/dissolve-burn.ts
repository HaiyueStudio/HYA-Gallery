// Native port of spawn/dissolve-burn; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1511{v_length:f64=NaN;}
class Record2431{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2974{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;v_c:f64=NaN;v_edge:bool=false;has_v_edge:bool=false;v_key:f64=NaN;v_gone:bool=false;has_v_gone:bool=false;}
class Record3042{v_list:Array<Record2974|null>=changetype<Array<Record2974|null>>(0);v_w:f64=NaN;v_h:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_cell:((a0:f64,a1:f64)=>Record2974|null)=changetype<((a0:f64,a1:f64)=>Record2974|null)>(0);}
class Record1020{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_ash:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3212{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3264{v_length:f64=NaN;}
class Record3270{v_x:f64=NaN;v_h:f64=NaN;v_s:f64=NaN;}
class Record3438{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1645|null>=changetype<Array<Record1645|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1610=$object4700()){(this.v_list = []);
(this.v_ground = ($nullish4701=support_opts_622.v_ground,($nullish4701==null?(support_fn625):$nullish4701)));}
add(support_b_632:Record1645|null=null):void{let support_life_634:f64=($nullish4683=support_b_632!.v_life,(isNaN($nullish4683)?1.0:$nullish4683));
this.v_list.push($object4684(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1645|null=$get4686(this.v_list,support_i_646);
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
if(($logical4688=($logical4687=(support_b_648!.v_g <= f64(0.0)),$logical4687?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4688?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4689=(support_b_648!.v_bounce > f64(0.0)),$logical4689?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4690=this.v_list;for(let $i4691:i32=0;$i4691<$items4690.length;$i4691++){let support_b_660:Record1645|null=$items4690[$i4691];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4693(((($nullish4694=support_b_660!.v_ramp,($nullish4694==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4694))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4695(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4696(support_R_670,(f64(support_n_672) - f64(1.0))):$get4697(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4698(support_R_670,(f64(support_n_672) - f64(3.0))):$get4699(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1588{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1600{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1645{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1610{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4566:bool=false;
let $logical4575:f64=NaN;
let $logical4576:f64=NaN;
let $logical4595:bool=false;
let $nullish4603:f64=NaN;
let $nullish4604:f64=NaN;
let $logical4605:bool=false;
let $logical4606:bool=false;
let $logical4607:bool=false;
let $logical4608:bool=false;
let $logical4610:bool=false;
let $logical4612:bool=false;
let $logical4613:bool=false;
let $logical4618:bool=false;
let $logical4619:bool=false;
let $logical4620:bool=false;
let $logical4623:bool=false;
let $logical4624:bool=false;
let $logical4625:bool=false;
let $logical4627:bool=false;
let $logical4654:bool=false;
let $logical4658:bool=false;
let $logical4660:bool=false;
let $logical4670:bool=false;
let $logical4675:bool=false;
let $nullish4683:f64=NaN;
let $logical4687:bool=false;
let $logical4688:bool=false;
let $logical4689:bool=false;
let $nullish4692:Array<f64>=changetype<Array<f64>>(0);
let $nullish4694:Array<f64>=changetype<Array<f64>>(0);
let $nullish4701:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_tongues_930:Array<Record3270>=changetype<Array<Record3270>>(0);
let scene_left_921:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_t_919:f64=NaN;
let scene_lights_917:Lights=changetype<Lights>(0);
let scene_ps_915:Particles=changetype<Particles>(0);
let scene_front_908:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_H_902:f64=NaN;
let scene_body_900:Record3042=changetype<Record3042>(0);
let scene_R_893:Rng=changetype<Rng>(0);
let scene_A_891:Array<f64>=changetype<Array<f64>>(0);
let scene_C_889:Array<f64>=changetype<Array<f64>>(0);
let shared_on_850:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_cells_848:Array<Record2974|null>=changetype<Array<Record2974|null>>(0);
let shared_m_842:MaskBits=changetype<MaskBits>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4566=(numbers_t_412 <= f64(numbers_t0_413)),$logical4566?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4567((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4568()):Array<Array<f64>|null>{const $bind4569:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4569.v_jag)?0.22:$bind4569.v_jag);let shape_depth_482:f64=(isNaN($bind4569.v_depth)?5.0:$bind4569.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4570(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4572:Array<f64>|null=$get4571(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4572![0];let shape_ay_495:f64=$bind4572![1];const $bind4574:Array<f64>|null=$get4573(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4574![0];let shape_by_500:f64=$bind4574![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4578(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4575=shape_L_506,truth($logical4575)?$logical4575:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4576=shape_L_506,truth($logical4576)?$logical4576:1.0)))))) * f64(shape_off_508))))],$get4577(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4579()):Array<Array<Array<f64>|null>>{const $bind4580:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4580.v_count)?3.0:$bind4580.v_count);let shape_len_520:f64=(isNaN($bind4580.v_len)?20.0:$bind4580.v_len);let shape_jag_522:f64=(isNaN($bind4580.v_jag)?0.3:$bind4580.v_jag);let shape_spread_524:f64=(isNaN($bind4580.v_spread)?0.9:$bind4580.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4582:Array<f64>|null=$get4581(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4582![0];let shape_y_535:f64=$bind4582![1];const $bind4584:Array<f64>|null=$get4583(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4584![0];let shape_py_540:f64=$bind4584![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4585(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4590(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4592((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4593(support_R_704,(f64(support_n_706) - f64(2.0))):$get4594(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4595=(support_r_736 <= f64(0.0)),$logical4595?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4596((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4597(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4598(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4599(support_R_747,(f64(support_n_749) - f64(3.0))):$get4600(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2431=$object4601()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4602((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4603=support_opts_783.v_a,(isNaN($nullish4603)?1.0:$nullish4603));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4604=support_opts_783.v_glint,(isNaN($nullish4604)?-(1.0):$nullish4604));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4608=($logical4606=($logical4605=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4605?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4606?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4608?true:(($logical4607=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4607?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4609(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4610=(support_glint_802 >= f64(0.0)),$logical4610?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4611(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4613=($logical4612=(support_u_813 >= f64(0.0)),$logical4612?(support_u_813 <= f64(1.0)):false),$logical4613?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_bodyOf_833(shared_actor_839:MaskActor=changetype<MaskActor>(0),shared_C_840:Array<f64>=changetype<Array<f64>>(0)):Record3042{shared_m_842=shared_actor_839.mask;let shared_px_844:Uint32Array=shared_actor_839.pixels;let shared_list_846:Array<Record2974|null>=[];shared_cells_848=new Array<Record2974|null>(i32((f64(shared_m_842.w) * f64(shared_m_842.h)))).fill(null);
shared_on_850=shared_fn855;
{let shared_my_859:f64=0.0;for(;(shared_my_859 < f64(shared_m_842.h));shared_my_859++){let shared_mx_861:f64=0.0;for(;(shared_mx_861 < f64(shared_m_842.w));shared_mx_861++){if(!(shared_on_850(shared_mx_861,shared_my_859)))continue;
let shared_own_863:f64=$get4615(shared_px_844,(f64((f64(shared_my_859) * f64(shared_m_842.w))) + f64(shared_mx_861)));
let shared_c_865:f64=(truth(shared_own_863)?hex(shared_own_863):$get4616(shared_C_840,Math.max(1.0,Math.min((f64(shared_C_840.length) - f64(2.0)),round((f64(((f64(shared_C_840.length) - f64(2.0)))) * f64(((f64(0.85) - f64((f64(((f64(shared_my_859) / f64(shared_m_842.h)))) * f64(0.5))))))))))));
let shared_b_867:Record2974|null=$object4617((f64(shared_actor_839.x) + f64(shared_mx_861)),(f64(shared_actor_839.y) + f64(shared_my_859)),shared_mx_861,shared_my_859,shared_c_865,($logical4620=($logical4619=($logical4618=!(shared_on_850((f64(shared_mx_861) - f64(1.0)),shared_my_859)),$logical4618?true:!(shared_on_850((f64(shared_mx_861) + f64(1.0)),shared_my_859))),$logical4619?true:!(shared_on_850(shared_mx_861,(f64(shared_my_859) - f64(1.0))))),$logical4620?true:!(shared_on_850(shared_mx_861,(f64(shared_my_859) + f64(1.0))))));
shared_list_846.push(shared_b_867);
(shared_cells_848[i32((f64((f64(shared_my_859) * f64(shared_m_842.w))) + f64(shared_mx_861)))] = shared_b_867);}}}
return $object4622(shared_list_846,shared_m_842.w,shared_m_842.h,shared_actor_839.x,shared_actor_839.y,shared_on_850,shared_fn872);
return changetype<Record3042>(0);}
function shared_fn855(shared_mx_856:f64=NaN,shared_my_857:f64=NaN):bool{return ($logical4627=($logical4625=($logical4624=($logical4623=(shared_mx_856 >= f64(0.0)),$logical4623?(shared_my_857 >= f64(0.0)):false),$logical4624?(shared_mx_856 < f64(shared_m_842.w)):false),$logical4625?(shared_my_857 < f64(shared_m_842.h)):false),$logical4627?!(!(truth($get4626(shared_m_842.data,(f64((f64(shared_my_857) * f64(shared_m_842.w))) + f64(shared_mx_856)))))):false);
return false;}
function shared_fn872(shared_mx_873:f64=NaN,shared_my_874:f64=NaN):Record2974|null{return ((shared_on_850(shared_mx_873,shared_my_874)?$get4628(shared_cells_848,(f64((f64(shared_my_874) * f64(shared_m_842.w))) + f64(shared_mx_873))):null));
return null;}
function scene_create_876(scene_o_887:Record1020=changetype<Record1020>(0)):Record3438{scene_C_889=fit(scene_o_887.v_palette,8.0);scene_A_891=fit(scene_o_887.v_ash,3.0);scene_R_893=new Rng(scene_o_887.v_seed);let scene_floor_895:((a0:f64)=>f64)=scene_fn898;
scene_body_900=shared_bodyOf_833(scene_o_887.v_actor,scene_C_889);scene_H_902=scene_body_900.v_h;let scene_cx_904:f64=0.0;
{const $items4629=scene_body_900.v_list;for(let $i4630:i32=0;$i4630<$items4629.length;$i4630++){let scene_b_906:Record2974|null=$items4629[$i4630];{(scene_b_906!.v_key = (f64((f64((f64((f64(((f64((f64(scene_body_900.v_h) - f64(1.0))) - f64(scene_b_906!.v_my)))) / f64(scene_H_902))) + f64((f64(0.08) * f64(((f64(rand(scene_b_906!.v_mx,scene_b_906!.v_my,3.0)) - f64(0.5)))))))) + f64((f64(0.06) * f64(noise((f64(scene_b_906!.v_mx) * f64(0.35)),4.0)))))) - f64(((scene_b_906!.v_edge?0.02:0.0)))));
(scene_b_906!.v_gone = false);}}}
scene_front_908=scene_fn912;
scene_ps_915=new Particles(scene_R_893,scene_floor_895,[$get4636(scene_C_889,6.0),$get4637(scene_C_889,5.0),$get4638(scene_C_889,4.0),$get4639(scene_C_889,3.0)],0);scene_lights_917=new Lights();
scene_t_919=0.0;
scene_left_921=scene_fn926;
scene_tongues_930=$from4642(6.0,scene_fn935);
scene_tongue_939
return $object4643(scene_fn974,scene_fn988,scene_fn994);
return changetype<Record3438>(0);}
function scene_fn898($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn912(scene_t_913:f64=NaN):f64{return (f64(-(0.04)) + f64((f64(1.1) * f64(ease_inOutSine(clamp((f64(((f64(scene_t_913) - f64(scene_IGNITE_878)))) / f64(scene_BURN_880))))))));
return NaN;}
function scene_fn926(scene_a_927:f64=NaN,scene_b_928:f64=NaN):f64{return Math.max(0.05,Math.min(scene_R_893.range(scene_a_927,scene_b_928),(f64((f64(3.6) - f64(0.1))) - f64(scene_t_919))));
return NaN;}
function scene_fn935(scene___936:f64=NaN,scene_i_937:f64=NaN):Record3270{return ($object4644((f64((f64(-(9.0)) + f64((f64(scene_i_937) * f64(3.6))))) + f64((f64(rand(scene_i_937,1.0)) * f64(1.5)))),(f64(6.0) + f64((f64(rand(scene_i_937,2.0)) * f64(6.0)))),(f64(scene_i_937) * f64(13.0))));
return changetype<Record3270>(0);}
function scene_tongue_939(scene_p_947:Writer=changetype<Writer>(0),scene_x_948:f64=NaN,scene_y_949:f64=NaN,scene_h_950:f64=NaN,scene_n_951:f64=NaN):void{{const $items4645=[[1.0,1.0,$get4648(scene_C_889,3.0)],[0.7,0.8,$get4649(scene_C_889,4.0)],[0.45,0.6,$get4650(scene_C_889,5.0)],[0.25,0.35,$get4651(scene_C_889,6.0)]];for(let $i4646:i32=0;$i4646<$items4645.length;$i4646++){const $bind4647:Array<f64>=$items4645[$i4646];let scene_lw_954:f64=$bind4647[0];let scene_lh_956:f64=$bind4647[1];let scene_c_958:f64=$bind4647[2];{let scene_Hh_960:f64=(f64(scene_h_950) * f64(scene_lh_956));
{let scene_r_962:f64=0.0;for(;(scene_r_962 <= f64(scene_Hh_960));scene_r_962++){let scene_u_964:f64=(f64(scene_r_962) / f64(Math.max(1.0,scene_Hh_960)));let scene_half_966:f64=(f64((f64((f64(1.8) * f64(scene_lw_954))) * f64(pow((f64(1.0) - f64(scene_u_964)),0.9)))) + f64((f64(noise((f64((f64(scene_t_919) * f64(9.0))) + f64((f64(scene_r_962) * f64(0.5)))),scene_n_951)) * f64(0.4))));
let scene_cxr_968:f64=(f64(scene_x_948) + f64((f64((f64(noise((f64((f64(scene_t_919) * f64(4.0))) + f64((f64(scene_r_962) * f64(0.25)))),(f64(scene_n_951) + f64(7.0)))) * f64(scene_u_964))) * f64(1.6))));
if((scene_half_966 < f64(0.3)))continue;
{let scene_px_970:f64=round((f64(scene_cxr_968) - f64(scene_half_966)));for(;(scene_px_970 <= f64(round((f64(scene_cxr_968) + f64(scene_half_966)))));scene_px_970++)scene_p_947.px(scene_px_970,round((f64(scene_y_949) - f64(scene_r_962))),scene_c_958);}}}}}}}
function scene_fn974(scene_dt_975:f64=NaN):void{(scene_t_919 += scene_dt_975);
let scene_f_977:f64=scene_front_908(scene_t_919);
{const $items4652=scene_body_900.v_list;for(let $i4653:i32=0;$i4653<$items4652.length;$i4653++){let scene_b_979:Record2974|null=$items4652[$i4653];{if(($logical4654=scene_b_979!.v_gone,$logical4654?true:(scene_b_979!.v_key >= f64(scene_f_977))))continue;
(scene_b_979!.v_gone = true);
let scene_r_981:f64=scene_R_893.next();
if((scene_r_981 < f64(0.2))){if((scene_b_979!.v_y > f64(-(7.0))))scene_ps_915.spawn(11.0,scene_b_979!.v_x,scene_b_979!.v_y,scene_R_893.range(-(12.0),12.0),scene_R_893.range(-(20.0),0.0),scene_left_921(0.6,1.2),scene_A_891[i32(Math.floor(scene_R_893.next()*scene_A_891.length))],1.0);else scene_ps_915.spawn(3.0,scene_b_979!.v_x,scene_b_979!.v_y,scene_R_893.range(-(10.0),10.0),scene_R_893.range(-(8.0),4.0),scene_left_921(0.5,Math.min(1.5,(f64(-(scene_b_979!.v_y)) / f64(18.0)))),scene_A_891[i32(Math.floor(scene_R_893.next()*scene_A_891.length))],(scene_R_893.chance(0.2)?1.4:1.0));}else if((scene_r_981 < f64(0.32)))scene_ps_915.spawn(7.0,scene_b_979!.v_x,scene_b_979!.v_y,scene_R_893.range(-(12.0),12.0),-(scene_R_893.range(15.0,45.0)),scene_left_921(0.6,1.4),$get4655(scene_C_889,5.0),scene_R_893.range(1.0,1.6));else if((scene_r_981 < f64(0.46)))scene_ps_915.spawn(9.0,scene_b_979!.v_x,scene_b_979!.v_y,scene_R_893.range(-(6.0),6.0),-(scene_R_893.range(14.0,30.0)),scene_R_893.range(0.2,0.42),0.0,scene_R_893.range(1.2,2.2),0.0,(scene_R_893.chance(0.5)?support_PF_612.v_SMOKES:0.0));else if((scene_r_981 < f64(0.5)))scene_ps_915.spawn(8.0,scene_b_979!.v_x,(f64(scene_b_979!.v_y) - f64(2.0)),scene_R_893.range(-(5.0),5.0),-(scene_R_893.range(14.0,26.0)),scene_left_921(1.2,2.0),mix($get4656(scene_A_891,1.0),$get4657(scene_C_889,1.0),0.3),scene_R_893.range(2.0,3.4));}}}
if(($logical4658=(scene_t_919 >= f64(scene_IGNITE_878)),$logical4658?((f64(scene_t_919) - f64(scene_dt_975)) < f64(scene_IGNITE_878)):false)){scene_lights_917.add(0.0,-(4.0),34.0,$get4659(scene_C_889,4.0),0.8,0.4);
{let scene_i_983:f64=0.0;for(;(scene_i_983 < f64(10.0));scene_i_983++)scene_ps_915.spawn(0.0,scene_R_893.range(-(8.0),8.0),-(1.0),scene_R_893.range(-(80.0),80.0),-(scene_R_893.range(40.0,150.0)),scene_R_893.range(0.2,0.5));}}
if(($logical4660=(scene_f_977 > f64(0.0)),$logical4660?(scene_f_977 < f64(1.02)):false)){let scene_fy_985:f64=(f64(scene_body_900.v_y) + f64((f64(((f64(1.0) - f64(clamp(scene_f_977))))) * f64(scene_H_902))));
if(scene_R_893.chance(0.34))scene_ps_915.spawn(8.0,scene_R_893.range(-(7.0),7.0),(f64(scene_fy_985) - f64(5.0)),scene_R_893.range(-(6.0),6.0),-(scene_R_893.range(16.0,30.0)),scene_left_921(1.4,2.4),mix($get4661(scene_A_891,1.0),$get4662(scene_C_889,3.0),0.35),scene_R_893.range(2.6,4.2));
if(scene_R_893.chance(0.5))scene_ps_915.spawn(9.0,scene_R_893.range(-(9.0),9.0),scene_fy_985,scene_R_893.range(-(6.0),6.0),-(scene_R_893.range(18.0,34.0)),scene_R_893.range(0.18,0.36),0.0,scene_R_893.range(1.2,2.4),0.0,(scene_R_893.chance(0.35)?support_PF_612.v_SMOKES:0.0));
if(scene_R_893.chance(0.15))scene_ps_915.spawn(7.0,scene_R_893.range(-(9.0),9.0),scene_fy_985,scene_R_893.range(-(15.0),15.0),-(scene_R_893.range(30.0,70.0)),scene_left_921(0.8,1.6),$get4663(scene_C_889,5.0),1.4);}
scene_ps_915.update(scene_dt_975);
scene_lights_917.update(scene_dt_975);}
function scene_fn988(scene_p_989:Writer=changetype<Writer>(0)):void{let scene_k_991:f64=(f64(smooth(0.0,(f64(scene_IGNITE_878) + f64(0.2)),scene_t_919)) * f64(((f64(1.0) - f64(smooth((f64(scene_IGNITE_878) + f64((f64(scene_BURN_880) * f64(0.6)))),(f64((f64(scene_IGNITE_878) + f64(scene_BURN_880))) + f64(0.4)),scene_t_919))))));
if((scene_k_991 > f64(0.0)))scene_p_989.glow(0.0,-(1.0),30.0,$get4664(scene_C_889,4.0),(f64(0.3) * f64(scene_k_991)));
scene_ps_915.draw(1);}
function scene_fn994(scene_p_995:Writer=changetype<Writer>(0)):void{let scene_f_997:f64=scene_front_908(scene_t_919);let scene_fr_999:f64=Math.floor((f64(scene_t_919) * f64(30.0)));
{const $items4665=scene_body_900.v_list;for(let $i4666:i32=0;$i4666<$items4665.length;$i4666++){let scene_b_1001:Record2974|null=$items4665[$i4666];{if(scene_b_1001!.v_gone)continue;
let scene_d_1003:f64=(f64(scene_b_1001!.v_key) - f64(scene_f_997));
let scene_c_1005:f64=NaN;
if((scene_d_1003 < f64(0.025)))(scene_c_1005 = ((rand(scene_b_1001!.v_mx,scene_b_1001!.v_my,scene_fr_999) < f64(0.35))?WHITE:$get4667(scene_C_889,6.0)));else if((scene_d_1003 < f64(0.05)))(scene_c_1005 = ((rand(scene_b_1001!.v_mx,scene_b_1001!.v_my,(f64(scene_fr_999) + f64(7.0))) < f64(0.5))?$get4668(scene_C_889,5.0):$get4669(scene_C_889,4.0)));else if((scene_d_1003 < f64(0.11)))(scene_c_1005 = (($logical4670=(rand(scene_b_1001!.v_mx,scene_b_1001!.v_my,13.0) < f64(0.15)),$logical4670?(rand(scene_b_1001!.v_mx,scene_fr_999,2.0) < f64(0.6)):false)?$get4671(scene_C_889,3.0):$get4672(scene_CHAR_882,((scene_d_1003 < f64(0.075))?0.0:1.0))));else if((scene_d_1003 < f64(0.16)))(scene_c_1005 = mix(scene_b_1001!.v_c,$get4673(scene_CHAR_882,2.0),0.6));else if((scene_d_1003 < f64(0.26)))(scene_c_1005 = mix(scene_b_1001!.v_c,$get4674(scene_C_889,2.0),0.18));else (scene_c_1005 = scene_b_1001!.v_c);
scene_p_995.px(scene_b_1001!.v_x,scene_b_1001!.v_y,scene_c_1005);}}}
if(($logical4675=(scene_f_997 > f64(-(0.02))),$logical4675?(scene_f_997 < f64(1.05)):false)){let scene_fy_1007:f64=(f64(scene_body_900.v_y) + f64((f64(((f64(1.0) - f64(clamp(scene_f_997))))) * f64(scene_H_902))));let scene_k_1009:f64=(f64(1.0) - f64(smooth(0.95,1.05,scene_f_997)));
{const $items4676=scene_tongues_930;for(let $i4677:i32=0;$i4677<$items4676.length;$i4677++){let scene_g_1011:Record3270=$items4676[$i4677];{let scene_row_1013:f64=round((f64(scene_fy_1007) - f64(scene_body_900.v_y)));let scene_mx_1015:f64=round((f64(scene_g_1011.v_x) - f64(scene_body_900.v_x)));
if(!(scene_body_900.v_on(scene_mx_1015,Math.min((f64(scene_H_902) - f64(1.0)),Math.max(0.0,scene_row_1013)))))continue;
let scene_h_1017:f64=(f64((f64((f64(scene_g_1011.v_h) * f64(scene_k_1009))) * f64(((f64(0.6) + f64((f64(0.6) * f64(((f64((f64(noise((f64((f64(scene_t_919) * f64(2.6))) + f64(scene_g_1011.v_s)),scene_g_1011.v_s)) * f64(0.5))) + f64(0.5))))))))))) * f64(smooth(-(0.02),0.06,scene_f_997)));
if((scene_h_1017 >= f64(1.0)))scene_tongue_939(scene_p_995,scene_g_1011.v_x,(f64(scene_fy_1007) + f64(1.0)),scene_h_1017,scene_g_1011.v_s);}}}
let scene_fl_1019:f64=(f64(0.85) + f64((f64(0.15) * f64(noise((f64(scene_t_919) * f64(11.0)),9.0)))));
scene_p_995.glowLine(-(11.0),scene_fy_1007,11.0,scene_fy_1007,9.0,$get4678(scene_C_889,4.0),(f64(0.45) * f64(scene_k_1009)));
scene_p_995.glow(0.0,(f64(scene_fy_1007) - f64(6.0)),56.0,$get4679(scene_C_889,4.0),(f64((f64(0.38) * f64(scene_k_1009))) * f64(scene_fl_1019)));
scene_p_995.glow(0.0,(f64(scene_fy_1007) - f64(2.0)),18.0,$get4680(scene_C_889,5.0),(f64((f64(0.28) * f64(scene_k_1009))) * f64(scene_fl_1019)));}
scene_ps_915.draw(0);
scene_lights_917.draw();}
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
let support_PF_612:Record1588=$object4681(1.0,2.0,4.0);
let support_B_614:Record1600=$object4682(0.0,1.0,2.0);
let scene_IGNITE_878:f64=0.15;let scene_BURN_880:f64=1.9;let scene_CHAR_882:Array<f64>=[hex(-16250608.0),hex(-15854814.0),hex(-15327174.0)];
function $array4567(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4568():Record470{const r=new Record470();return r;}
function $get4570(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4571(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4573(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4577(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4578(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4579():Record511{const r=new Record511();return r;}
function $get4581(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4583(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4585(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4588(a0:f64):Record1511{const r=new Record1511();r.v_length=a0;return r;}
function $from4590(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4592(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4596(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4599(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4601():Record2431{const r=new Record2431();return r;}
function $array4602(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4611(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4615(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4616(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4617(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record2974|null{const r=new Record2974();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;r.v_c=a4;r.v_edge=a5;r.has_v_edge=true;return r;}
function $object4622(a0:Array<Record2974|null>,a1:f64,a2:f64,a3:f64,a4:f64,a5:((a0:f64,a1:f64)=>bool),a6:((a0:f64,a1:f64)=>Record2974|null)):Record3042{const r=new Record3042();r.v_list=a0;r.v_w=a1;r.v_h=a2;r.v_x=a3;r.v_y=a4;r.v_on=a5;r.v_cell=a6;return r;}
function $get4626(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4628(a:Array<Record2974|null>,i:f64):Record2974|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4631(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3212{const r=new Record3212();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4638(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4639(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4640(a0:f64):Record3264{const r=new Record3264();r.v_length=a0;return r;}
function $from4642(n:f64,cb:((a0:f64,a1:f64)=>Record3270)):Array<Record3270>{const out=new Array<Record3270>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4643(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3438{const r=new Record3438();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object4644(a0:f64,a1:f64,a2:f64):Record3270{const r=new Record3270();r.v_x=a0;r.v_h=a1;r.v_s=a2;return r;}
function $get4648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4657(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4659(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4661(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4663(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4668(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4669(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4671(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4672(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4673(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4674(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4678(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4679(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4680(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4681(a0:f64,a1:f64,a2:f64):Record1588{const r=new Record1588();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4682(a0:f64,a1:f64,a2:f64):Record1600{const r=new Record1600();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4684(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1645|null,a12:f64,a13:f64):Record1645|null{const r=new Record1645();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4686(a:Array<Record1645|null>,i:f64):Record1645|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4693(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4697(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4700():Record1610{const r=new Record1610();return r;}
let savedFx:Record3438=changetype<Record3438>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1020();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_ash=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_876(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
