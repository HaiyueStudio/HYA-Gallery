// Native port of holy/heal; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1763{v_length:f64=NaN;}
class Record2683{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3096{v_x:f64=NaN;v_y:f64=NaN;v_edge:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_out:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:f64=NaN;v_bottom:f64=NaN;v_at:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);}
class Record1275{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3746{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3806{v_length:f64=NaN;}
class Record3812{v_a:f64=NaN;v_t0:f64=NaN;v_w:f64=NaN;}
class Record3860{v_t0:f64=NaN;v_th0:f64=NaN;v_r0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_v:f64=NaN;v_life:f64=NaN;v_kind:f64=NaN;}
class Record4507{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1897|null>=changetype<Array<Record1897|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1862=$object5644()){(this.v_list = []);
(this.v_ground = ($nullish5645=support_opts_622.v_ground,($nullish5645==null?(support_fn625):$nullish5645)));}
add(support_b_632:Record1897|null=null):void{let support_life_634:f64=($nullish5627=support_b_632!.v_life,(isNaN($nullish5627)?1.0:$nullish5627));
this.v_list.push($object5628(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1897|null=$get5630(this.v_list,support_i_646);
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
if(($logical5632=($logical5631=(support_b_648!.v_g <= f64(0.0)),$logical5631?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5632?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5633=(support_b_648!.v_bounce > f64(0.0)),$logical5633?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5634=this.v_list;for(let $i5635:i32=0;$i5635<$items5634.length;$i5635++){let support_b_660:Record1897|null=$items5634[$i5635];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5637(((($nullish5638=support_b_660!.v_ramp,($nullish5638==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5638))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5639(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5640(support_R_670,(f64(support_n_672) - f64(1.0))):$get5641(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5642(support_R_670,(f64(support_n_672) - f64(3.0))):$get5643(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1840{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1852{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1897{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1862{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5482:bool=false;
let $logical5491:f64=NaN;
let $logical5492:f64=NaN;
let $logical5511:bool=false;
let $nullish5519:f64=NaN;
let $nullish5520:f64=NaN;
let $logical5521:bool=false;
let $logical5522:bool=false;
let $logical5523:bool=false;
let $logical5524:bool=false;
let $logical5526:bool=false;
let $logical5528:bool=false;
let $logical5529:bool=false;
let $logical5530:Record3096|null=null;
let $logical5531:bool=false;
let $logical5536:bool=false;
let $logical5537:bool=false;
let $logical5538:bool=false;
let $logical5540:bool=false;
let $logical5542:((a0:f64)=>bool)|null=null;
let $logical5543:((a0:f64)=>bool)|null=null;
let $logical5544:bool=false;
let $logical5547:bool=false;
let $logical5548:bool=false;
let $logical5549:bool=false;
let $logical5552:bool=false;
let $logical5553:bool=false;
let $logical5554:bool=false;
let $logical5556:bool=false;
let $nullish5568:Array<f64>|null=null;
let $nullish5569:Array<f64>|null=null;
let $logical5583:bool=false;
let $logical5585:bool=false;
let $logical5589:bool=false;
let $logical5590:bool=false;
let $logical5595:bool=false;
let $logical5599:bool=false;
let $logical5600:bool=false;
let $logical5602:bool=false;
let $logical5605:bool=false;
let $logical5607:bool=false;
let $logical5609:bool=false;
let $logical5610:bool=false;
let $logical5611:bool=false;
let $logical5621:bool=false;
let $nullish5627:f64=NaN;
let $logical5631:bool=false;
let $logical5632:bool=false;
let $logical5633:bool=false;
let $nullish5636:Array<f64>=changetype<Array<f64>>(0);
let $nullish5638:Array<f64>=changetype<Array<f64>>(0);
let $nullish5645:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_m_1234:Record3860=changetype<Record3860>(0);
let scene_done_1207:bool=false;
let scene_Y_1205:f64=NaN;
let scene_drain_1203:f64=NaN;
let scene_W_1124:f64=NaN;
let scene_uy_1122:f64=NaN;
let scene_ux_1120:f64=NaN;
let scene_L_1118:f64=NaN;
let scene_by_1112:f64=NaN;
let scene_bx_1110:f64=NaN;
let scene_back_1090:bool=false;
let scene_p_1088:Writer=changetype<Writer>(0);
let scene_hoopR_1064:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_hoopY_1057:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lastRow_1055:f64=NaN;
let scene_burst_1053:bool=false;
let scene_t_1051:f64=NaN;
let scene_motes_1045:Array<Record3860>=changetype<Array<Record3860>>(0);
let scene_petals_1036:Array<Record3812|null>=changetype<Array<Record3812|null>>(0);
let scene_rows_1029:Map<f64,Array<f64>|null>=changetype<Map<f64,Array<f64>|null>>(0);
let scene_lights_1027:Lights=changetype<Lights>(0);
let scene_ps_1022:Particles=changetype<Particles>(0);
let scene_R_1020:Rng=changetype<Rng>(0);
let scene_A_1016:MaskActor=changetype<MaskActor>(0);
let scene_C_1014:Array<f64>=changetype<Array<f64>>(0);
let shared_inside_852:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_m_850:MaskBits=changetype<MaskBits>(0);
let shared_A_846:MaskActor=changetype<MaskActor>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5482=(numbers_t_412 <= f64(numbers_t0_413)),$logical5482?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5483((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5484()):Array<Array<f64>|null>{const $bind5485:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5485.v_jag)?0.22:$bind5485.v_jag);let shape_depth_482:f64=(isNaN($bind5485.v_depth)?5.0:$bind5485.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5486(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5488:Array<f64>|null=$get5487(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5488![0];let shape_ay_495:f64=$bind5488![1];const $bind5490:Array<f64>|null=$get5489(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5490![0];let shape_by_500:f64=$bind5490![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5494(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5491=shape_L_506,truth($logical5491)?$logical5491:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5492=shape_L_506,truth($logical5492)?$logical5492:1.0)))))) * f64(shape_off_508))))],$get5493(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5495()):Array<Array<Array<f64>|null>>{const $bind5496:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5496.v_count)?3.0:$bind5496.v_count);let shape_len_520:f64=(isNaN($bind5496.v_len)?20.0:$bind5496.v_len);let shape_jag_522:f64=(isNaN($bind5496.v_jag)?0.3:$bind5496.v_jag);let shape_spread_524:f64=(isNaN($bind5496.v_spread)?0.9:$bind5496.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5498:Array<f64>|null=$get5497(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5498![0];let shape_y_535:f64=$bind5498![1];const $bind5500:Array<f64>|null=$get5499(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5500![0];let shape_py_540:f64=$bind5500![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5501(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5506(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5508((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5509(support_R_704,(f64(support_n_706) - f64(2.0))):$get5510(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5511=(support_r_736 <= f64(0.0)),$logical5511?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5512((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5513(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5514(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5515(support_R_747,(f64(support_n_749) - f64(3.0))):$get5516(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2683=$object5517()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5518((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5519=support_opts_783.v_a,(isNaN($nullish5519)?1.0:$nullish5519));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5520=support_opts_783.v_glint,(isNaN($nullish5520)?-(1.0):$nullish5520));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5524=($logical5522=($logical5521=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5521?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5522?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5524?true:(($logical5523=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5523?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5525(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5526=(support_glint_802 >= f64(0.0)),$logical5526?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5527(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5529=($logical5528=(support_u_813 >= f64(0.0)),$logical5528?(support_u_813 <= f64(1.0)):false),$logical5529?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shapeOf_833($arg0:MaskActor=changetype<MaskActor>(0)):Record3096|null{shared_A_846=$arg0;let shared_s_848:Record3096|null=(shared_SHAPES_841.has(shared_A_846.mask)?shared_SHAPES_841.get(shared_A_846.mask):null);
if(($logical5531=($logical5530=shared_s_848,(changetype<usize>($logical5530)!=0)?(shared_s_848!.v_x == shared_A_846.x):false),$logical5531?(shared_s_848!.v_y == shared_A_846.y):false))return shared_s_848;
shared_m_850=shared_A_846.mask;shared_inside_852=shared_fn857;
let shared_edge_861:Array<Array<f64>>=[];let shared_out_863:Array<Array<f64>>=[];
{let shared_j_865:f64=-(1.0);for(;(shared_j_865 <= f64(shared_m_850.h));shared_j_865++){let shared_i_867:f64=-(1.0);for(;(shared_i_867 <= f64(shared_m_850.w));shared_i_867++){let shared_nb_869:f64=(f64((f64((f64(f64(shared_inside_852((f64(shared_i_867) - f64(1.0)),shared_j_865))) + f64(f64(shared_inside_852((f64(shared_i_867) + f64(1.0)),shared_j_865))))) + f64(f64(shared_inside_852(shared_i_867,(f64(shared_j_865) - f64(1.0))))))) + f64(f64(shared_inside_852(shared_i_867,(f64(shared_j_865) + f64(1.0))))));
if(shared_inside_852(shared_i_867,shared_j_865)){if((shared_nb_869 < f64(4.0)))shared_edge_861.push([(f64(shared_A_846.x) + f64(shared_i_867)),(f64(shared_A_846.y) + f64(shared_j_865))]);}else if(truth(shared_nb_869))shared_out_863.push([(f64(shared_A_846.x) + f64(shared_i_867)),(f64(shared_A_846.y) + f64(shared_j_865))]);}}}
(shared_s_848 = $object5534(shared_A_846.x,shared_A_846.y,shared_edge_861,shared_out_863,shared_A_846.y,(f64(shared_A_846.y) + f64(shared_m_850.h)),shared_fn874));
shared_SHAPES_841.set(shared_A_846.mask,shared_s_848);
return shared_s_848;
return null;}
function shared_fn857(shared_i_858:f64=NaN,shared_j_859:f64=NaN):bool{return ($logical5540=($logical5538=($logical5537=($logical5536=(shared_i_858 >= f64(0.0)),$logical5536?(shared_j_859 >= f64(0.0)):false),$logical5537?(shared_i_858 < f64(shared_m_850.w)):false),$logical5538?(shared_j_859 < f64(shared_m_850.h)):false),$logical5540?($get5539(shared_m_850.data,(f64((f64(shared_j_859) * f64(shared_m_850.w))) + f64(shared_i_858))) > f64(0.0)):false);
return false;}
function shared_fn874(shared_x_875:f64=NaN,shared_y_876:f64=NaN):bool{return shared_inside_852((f64(Math.floor(shared_x_875)) - f64(shared_A_846.x)),(f64(Math.floor(shared_y_876)) - f64(shared_A_846.y)));
return false;}
function shared_recolor_N_835(shared_p_883:Writer=changetype<Writer>(0),shared_A_884:MaskActor=changetype<MaskActor>(0),shared_fn_885:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0),shared_a_886:f64=1.0):void{let shared_m_888:MaskBits=shared_A_884.mask;let shared_P_890:Uint32Array=shared_A_884.pixels;let shared_fa_892:bool=false;
if(!((shared_P_890!=null)))return;
{let shared_j_894:f64=0.0;for(;(shared_j_894 < f64(shared_m_888.h));shared_j_894++){let shared_i_896:f64=0.0;for(;(shared_i_896 < f64(shared_m_888.w));shared_i_896++){let shared_c_898:f64=$get5541(shared_P_890,(f64((f64(shared_j_894) * f64(shared_m_888.w))) + f64(shared_i_896)));
if(!(truth(shared_c_898)))continue;
let shared_x_900:f64=(f64(shared_A_884.x) + f64(shared_i_896));let shared_y_902:f64=(f64(shared_A_884.y) + f64(shared_j_894));let shared_n_904:f64=shared_fn_885(shared_c_898,shared_x_900,shared_y_902);
if(truth(shared_n_904))shared_p_883.dot(shared_x_900,shared_y_902,shared_n_904,shared_a_886);}}}}
function shared_oval_NN_837(shared_p_915:Writer=changetype<Writer>(0),shared_cx_916:f64=NaN,shared_cy_917:f64=NaN,shared_rx_918:f64=NaN,shared_ry_919:f64=NaN,shared_c_920:f64=NaN,shared_a_921:f64=1.0,shared_keep_922:((a0:f64)=>bool)|null=null):void{if((shared_rx_918 < f64(0.5)))return;
let shared_n_924:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_918,shared_ry_919)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_926:bool=false;let shared_fa_928:bool=false;
{let shared_j_930:f64=0.0;for(;(shared_j_930 < f64(shared_n_924));shared_j_930++){let shared_g_932:f64=(f64(((f64(shared_j_930) / f64(shared_n_924)))) * f64(TAU));
if(($logical5542=shared_keep_922,(changetype<usize>($logical5542)!=0)?!(shared_keep_922!(shared_g_932)):false))continue;
shared_p_915.dot((f64(shared_cx_916) + f64((f64(cos(shared_g_932)) * f64(shared_rx_918)))),(f64(shared_cy_917) + f64((f64(sin(shared_g_932)) * f64(shared_ry_919)))),shared_c_920,shared_a_921);}}}
function shared_oval_FN_839(shared_p_943:Writer=changetype<Writer>(0),shared_cx_944:f64=NaN,shared_cy_945:f64=NaN,shared_rx_946:f64=NaN,shared_ry_947:f64=NaN,shared_c_948:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_949:f64=1.0,shared_keep_950:((a0:f64)=>bool)|null=null):void{if((shared_rx_946 < f64(0.5)))return;
let shared_n_952:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_946,shared_ry_947)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_954:bool=true;let shared_fa_956:bool=false;
{let shared_j_958:f64=0.0;for(;(shared_j_958 < f64(shared_n_952));shared_j_958++){let shared_g_960:f64=(f64(((f64(shared_j_958) / f64(shared_n_952)))) * f64(TAU));
if(($logical5543=shared_keep_950,(changetype<usize>($logical5543)!=0)?!(shared_keep_950!(shared_g_960)):false))continue;
shared_p_943.dot((f64(shared_cx_944) + f64((f64(cos(shared_g_960)) * f64(shared_rx_946)))),(f64(shared_cy_945) + f64((f64(sin(shared_g_960)) * f64(shared_ry_947)))),shared_c_948(shared_g_960),shared_a_949);}}}
function scene_heart_962(scene_p_986:Writer=changetype<Writer>(0),scene_x_987:f64=NaN,scene_y_988:f64=NaN,scene_C_989:Array<f64>=changetype<Array<f64>>(0),scene_a_990:f64=NaN):void{let scene_X_992:f64=(f64(round(scene_x_987)) - f64(2.0));let scene_Y_994:f64=(f64(round(scene_y_988)) - f64(2.0));let scene_at_996:((a0:f64,a1:f64)=>bool)=scene_fn1001;
{let scene_j_1005:f64=-(1.0);for(;(scene_j_1005 <= f64(4.0));scene_j_1005++){let scene_i_1007:f64=-(1.0);for(;(scene_i_1007 <= f64(5.0));scene_i_1007++){if(scene_at_996(scene_i_1007,scene_j_1005))scene_p_986.dot((f64(scene_X_992) + f64(scene_i_1007)),(f64(scene_Y_994) + f64(scene_j_1005)),(($logical5544=(scene_i_1007 == 1.0),$logical5544?(scene_j_1005 == 1.0):false)?WHITE:((scene_j_1005 >= f64(2.0))?$get5545(scene_C_989,5.0):$get5546(scene_C_989,6.0))),scene_a_990);else if(($logical5549=($logical5548=($logical5547=scene_at_996((f64(scene_i_1007) - f64(1.0)),scene_j_1005),$logical5547?true:scene_at_996((f64(scene_i_1007) + f64(1.0)),scene_j_1005)),$logical5548?true:scene_at_996(scene_i_1007,(f64(scene_j_1005) - f64(1.0)))),$logical5549?true:scene_at_996(scene_i_1007,(f64(scene_j_1005) + f64(1.0)))))scene_p_986.dot((f64(scene_X_992) + f64(scene_i_1007)),(f64(scene_Y_994) + f64(scene_j_1005)),$get5550(scene_C_989,3.0),(f64(scene_a_990) * f64(0.9)));}}}
scene_p_986.glow(scene_x_987,scene_y_988,6.0,$get5551(scene_C_989,5.0),(f64(0.4) * f64(scene_a_990)));}
function scene_fn1001(scene_i_1002:f64=NaN,scene_j_1003:f64=NaN):bool{return ($logical5556=($logical5554=($logical5553=($logical5552=(scene_j_1003 >= f64(0.0)),$logical5552?(scene_j_1003 < f64(4.0)):false),$logical5553?(scene_i_1002 >= f64(0.0)):false),$logical5554?(scene_i_1002 < f64(5.0)):false),$logical5556?($get5555(scene_HEART_978,scene_j_1003)[i32(scene_i_1002)] == "#"):false);
return false;}
function scene_create_964(scene_o_1012:Record1275=changetype<Record1275>(0)):Record4507{scene_C_1014=fit(scene_o_1012.v_palette,8.0);scene_A_1016=scene_o_1012.v_actor;let scene_S_1018:Record3096|null=shared_shapeOf_833(scene_A_1016);scene_R_1020=new Rng(scene_o_1012.v_seed);
scene_ps_1022=new Particles(scene_R_1020,scene_fn1025,[WHITE,$get5561(scene_C_1014,6.0),$get5562(scene_C_1014,5.0),$get5563(scene_C_1014,4.0)],0);
scene_lights_1027=new Lights();
scene_rows_1029=new Map<f64,Array<f64>|null>();
{const $items5564=scene_S_1018!.v_edge;for(let $i5565:i32=0;$i5565<$items5564.length;$i5565++){const $bind5566:Array<f64>=$items5564[$i5565];let scene_x_1032:f64=$bind5566[0];let scene_y_1034:f64=$bind5566[1];(($nullish5569=(scene_rows_1029.has(scene_y_1034)?scene_rows_1029.get(scene_y_1034):null),($nullish5569==null?(scene_rows_1029.set(scene_y_1034,[]).has(scene_y_1034)?scene_rows_1029.set(scene_y_1034,[]).get(scene_y_1034):null):$nullish5569)))!.push(scene_x_1032);}}
scene_petals_1036=$from5573(scene_NP_968,scene_fn1041);
scene_motes_1045=[];
{let scene_k_1047:f64=0.0;for(;(scene_k_1047 < f64(scene_NP_968));scene_k_1047++)scene_motes_1045.push($object5574((f64(0.2) + f64((f64(scene_k_1047) * f64(0.05)))),$get5575(scene_petals_1036,scene_k_1047)!.v_a,(f64(scene_PR_970) * f64(0.9)),-(1.0),(f64(4.2) * f64(((truth((f64(scene_k_1047) % f64(2.0)))?1.0:-(1.0))))),scene_R_1020.range(46.0,58.0),scene_R_1020.range(0.75,0.95),(f64(scene_k_1047) % f64(2.0))));}
{let scene_k_1049:f64=0.0;for(;(scene_k_1049 < f64(8.0));scene_k_1049++)scene_motes_1045.push($object5577((f64(scene_LIFT1_974) + f64(scene_R_1020.range(0.0,0.06))),(f64(((f64(scene_k_1049) / f64(8.0)))) * f64(TAU)),scene_R_1020.range(12.0,18.0),(f64(scene_TOPY_976) + f64(scene_R_1020.range(-(2.0),4.0))),(f64(3.6) * f64(((truth((f64(scene_k_1049) % f64(2.0)))?1.0:-(1.0))))),scene_R_1020.range(14.0,34.0),scene_R_1020.range(0.35,0.6),(f64(((f64(scene_k_1049) + f64(1.0)))) % f64(2.0))));}
scene_t_1051=0.0;scene_burst_1053=false;scene_lastRow_1055=1.0;
scene_hoopY_1057=scene_fn1061;
scene_hoopR_1064=scene_fn1068;
scene_bloom_1071
scene_petal_1082
scene_hoop_1149
return $object5579(scene_fn1182,scene_fn1192,scene_fn1200);
scene_riders_1226
return changetype<Record4507>(0);}
function scene_fn1025($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1041(scene___1042:f64=NaN,scene_k_1043:f64=NaN):Record3812|null{return ($object5580((f64((f64(((f64(scene_k_1043) / f64(scene_NP_968)))) * f64(TAU))) + f64(0.2)),(f64(0.02) + f64((f64(((f64(((f64(scene_k_1043) * f64(3.0)))) % f64(scene_NP_968)))) * f64(0.035)))),scene_R_1020.range(4.2,5.2)));
return null;}
function scene_fn1061(scene_tt_1062:f64=NaN):f64{return lerp(0.0,scene_TOPY_976,ease_inOutSine(numbers_seg_394(scene_tt_1062,scene_LIFT0_972,scene_LIFT1_974)));
return NaN;}
function scene_fn1068(scene_tt_1069:f64=NaN):f64{return lerp(scene_PR_970,12.0,numbers_seg_394(scene_tt_1069,scene_LIFT0_972,scene_LIFT1_974));
return NaN;}
function scene_bloom_1071(scene_k_1077:f64=NaN,scene_tt_1078:f64=NaN):f64{let scene_pe_1080:Record3812|null=$get5581(scene_petals_1036,scene_k_1077);
return (f64(ease_outBack(numbers_seg_394(scene_tt_1078,scene_pe_1080!.v_t0,(f64(scene_pe_1080!.v_t0) + f64(0.3))),1.8)) * f64(((f64(1.0) - f64(ease_inBack(numbers_seg_394(scene_tt_1078,(f64(1.25) + f64((f64(scene_k_1077) * f64(0.02)))),(f64(1.6) + f64((f64(scene_k_1077) * f64(0.02))))),1.4))))));
return NaN;}
function scene_petal_1082($arg0:Writer=changetype<Writer>(0),scene_k_1089:f64=NaN,$arg2:bool=false):void{scene_p_1088=$arg0;scene_back_1090=$arg2;let scene_pe_1092:Record3812|null=$get5582(scene_petals_1036,scene_k_1089);let scene_g_1094:f64=(f64(scene_pe_1092!.v_a) + f64((f64(scene_t_1051) * f64(0.4))));let scene_near_1096:bool=(sin(scene_g_1094) >= f64(0.0));let scene_b_1098:f64=scene_bloom_1071(scene_k_1089,scene_t_1051);
if(($logical5583=(scene_near_1096 == scene_back_1090),$logical5583?true:(scene_b_1098 <= f64(0.02))))return;
let scene_ca_1100:f64=cos(scene_g_1094);let scene_sa_1102:f64=sin(scene_g_1094);let scene_rb_1104:f64=6.0;let scene_rt_1106:f64=(f64(scene_rb_1104) + f64((f64(9.0) * f64(Math.min(1.2,scene_b_1098)))));let scene_h_1108:f64=(f64(((truth((f64(scene_k_1089) % f64(2.0)))?7.0:9.0))) * f64(scene_b_1098));
scene_bx_1110=(f64(scene_ca_1100) * f64(scene_rb_1104));scene_by_1112=(f64((f64(scene_sa_1102) * f64(scene_rb_1104))) * f64(scene_SY_966));let scene_tx_1114:f64=(f64(scene_ca_1100) * f64(scene_rt_1106));let scene_ty_1116:f64=(f64((f64((f64(scene_sa_1102) * f64(scene_rt_1106))) * f64(scene_SY_966))) - f64(scene_h_1108));scene_L_1118=hypot((f64(scene_tx_1114) - f64(scene_bx_1110)),(f64(scene_ty_1116) - f64(scene_by_1112)));
if((scene_L_1118 < f64(1.5)))return;
scene_ux_1120=(f64(((f64(scene_tx_1114) - f64(scene_bx_1110)))) / f64(scene_L_1118));scene_uy_1122=(f64(((f64(scene_ty_1116) - f64(scene_by_1112)))) / f64(scene_L_1118));scene_W_1124=(f64((f64(scene_pe_1092!.v_w) * f64(Math.min(1.0,scene_b_1098)))) * f64(((f64(0.35) + f64((f64(0.65) * f64(Math.abs(scene_sa_1102))))))));let scene_pad_1126:f64=(f64(scene_W_1124) + f64(1.0));
scene_p_1088.each((f64(Math.min(scene_bx_1110,scene_tx_1114)) - f64(scene_pad_1126)),(f64(Math.min(scene_by_1112,scene_ty_1116)) - f64(scene_pad_1126)),(f64(Math.max(scene_bx_1110,scene_tx_1114)) + f64(scene_pad_1126)),(f64(Math.max(scene_by_1112,scene_ty_1116)) + f64(scene_pad_1126)),scene_fn1133);
scene_p_1088.glow(scene_tx_1114,scene_ty_1116,5.0,$get5584(scene_C_1014,5.0),(f64(0.35) * f64(Math.min(1.0,scene_b_1098))));}
function scene_fn1133(scene_x_1134:f64=NaN,scene_y_1135:f64=NaN,scene_sx_1136:f64=NaN,scene_sy_1137:f64=NaN):void{let scene_dx_1139:f64=(f64(scene_x_1134) - f64(scene_bx_1110));let scene_dy_1141:f64=(f64(scene_y_1135) - f64(scene_by_1112));let scene_u_1143:f64=(f64(((f64((f64(scene_dx_1139) * f64(scene_ux_1120))) + f64((f64(scene_dy_1141) * f64(scene_uy_1122)))))) / f64(scene_L_1118));
if(($logical5585=(scene_u_1143 < f64(0.0)),$logical5585?true:(scene_u_1143 > f64(1.0))))return;
let scene_hw_1145:f64=(f64((f64(scene_W_1124) * f64(pow(sin((f64(Math.PI) * f64(pow(scene_u_1143,0.6)))),0.7)))) + f64(0.2));let scene_v_1147:f64=(f64(Math.abs((f64((f64(-(scene_dx_1139)) * f64(scene_uy_1122))) + f64((f64(scene_dy_1141) * f64(scene_ux_1120)))))) / f64(scene_hw_1145));
if((scene_v_1147 > f64(1.0)))return;
if((scene_u_1143 > f64(0.9)))return scene_p_1088.put(scene_sx_1136,scene_sy_1137,WHITE,1.0);
if((scene_v_1147 > f64(0.7)))return scene_p_1088.put(scene_sx_1136,scene_sy_1137,((scene_u_1143 < f64(0.3))?$get5586(scene_C_1014,3.0):((scene_u_1143 < f64(0.7))?$get5587(scene_C_1014,5.0):$get5588(scene_C_1014,6.0))),1.0);
if(($logical5590=($logical5589=(scene_v_1147 < f64(0.2)),$logical5589?(scene_u_1143 > f64(0.15)):false),$logical5590?(scene_u_1143 < f64(0.85)):false))return scene_p_1088.put(scene_sx_1136,scene_sy_1137,((scene_u_1143 < f64(0.55))?$get5591(scene_C_1014,5.0):$get5592(scene_C_1014,6.0)),(scene_back_1090?0.75:0.85));
scene_p_1088.blendPx(scene_sx_1136,scene_sy_1137,((scene_u_1143 < f64(0.45))?$get5593(scene_C_1014,3.0):$get5594(scene_C_1014,4.0)),(scene_back_1090?0.6:0.45));}
function scene_hoop_1149(scene_p_1154:Writer=changetype<Writer>(0),scene_back_1155:bool=false):void{if(($logical5595=(scene_t_1051 < f64(scene_LIFT0_972)),$logical5595?true:(scene_t_1051 > f64((f64(scene_LIFT1_974) + f64(0.12))))))return;
let scene_y_1157:f64=scene_hoopY_1057(scene_t_1051);let scene_r_1159:f64=(f64(scene_hoopR_1064(scene_t_1051)) * f64((((scene_t_1051 > f64(scene_LIFT1_974))?(f64(1.0) - f64((f64(((f64(scene_t_1051) - f64(scene_LIFT1_974)))) / f64(0.12)))):1.0))));let scene_keep_1161:((a0:f64)=>bool)|null=(scene_back_1155?scene_fn1165:scene_fn1170);
shared_oval_FN_839(scene_p_1154,0.0,scene_y_1157,scene_r_1159,(f64(scene_r_1159) * f64(scene_SY_966)),scene_fn1175,(scene_back_1155?0.8:1.0),scene_keep_1161);
if(!(scene_back_1155)){shared_oval_NN_837(scene_p_1154,0.0,(f64(scene_y_1157) + f64(1.0)),(f64(scene_r_1159) - f64(0.5)),(f64(scene_r_1159) * f64(scene_SY_966)),$get5596(scene_C_1014,4.0),1.0,scene_keep_1161);
{let scene_i_1178:f64=-(2.0);for(;(scene_i_1178 <= f64(2.0));scene_i_1178++)scene_p_1154.glow((f64((f64(scene_i_1178) * f64(scene_r_1159))) * f64(0.45)),scene_y_1157,8.0,$get5597(scene_C_1014,5.0),0.32);}}}
function scene_fn1165(scene_g_1166:f64=NaN):bool{return (sin(scene_g_1166) < f64(0.0));
return false;}
function scene_fn1170(scene_g_1171:f64=NaN):bool{return (sin(scene_g_1171) >= f64(0.0));
return false;}
function scene_fn1175(scene_g_1176:f64=NaN):f64{return (((sin(scene_g_1176) > f64(0.5))?WHITE:$get5598(scene_C_1014,6.0)));
return NaN;}
function scene_fn1182(scene_dt_1183:f64=NaN):void{(scene_t_1051 += scene_dt_1183);
if(($logical5599=(scene_t_1051 > f64(scene_LIFT0_972)),$logical5599?(scene_t_1051 < f64(scene_LIFT1_974)):false)){let scene_Y_1185:f64=round(scene_hoopY_1057(scene_t_1051));
{let scene_y_1187:f64=scene_lastRow_1055;for(;(scene_y_1187 > f64(scene_Y_1185));scene_y_1187--){let scene_xs_1189:Array<f64>|null=(scene_rows_1029.has(scene_y_1187)?scene_rows_1029.get(scene_y_1187):null);
if(($logical5600=!((scene_xs_1189!=null)),$logical5600?true:!(scene_R_1020.chance(0.45))))continue;
scene_ps_1022.spawn(6.0,(f64(scene_xs_1189![i32(Math.floor(scene_R_1020.next()*scene_xs_1189!.length))]) + f64((f64(scene_R_1020.range(-(1.0),1.0)) * f64(2.0)))),scene_y_1187,scene_R_1020.range(-(4.0),4.0),-(scene_R_1020.range(4.0,12.0)),scene_R_1020.range(0.3,0.55),(scene_R_1020.chance(0.5)?WHITE:$get5601(scene_C_1014,6.0)),scene_R_1020.range(0.6,1.6));}}
(scene_lastRow_1055 = Math.min(scene_lastRow_1055,scene_Y_1185));}
if(($logical5602=!(scene_burst_1053),$logical5602?(scene_t_1051 >= f64(scene_LIFT1_974)):false)){(scene_burst_1053 = true);
scene_lights_1027.add(0.0,scene_TOPY_976,26.0,$get5603(scene_C_1014,5.0),0.55,0.3);
scene_lights_1027.add(0.0,scene_TOPY_976,10.0,WHITE,0.45,0.08);}
scene_ps_1022.update(scene_dt_1183);
scene_lights_1027.update(scene_dt_1183);}
function scene_fn1192(scene_p_1193:Writer=changetype<Writer>(0)):void{let scene_pool_1195:f64=(f64(smooth(0.0,0.2,scene_t_1051)) * f64(((f64(1.0) - f64(smooth(1.3,1.75,scene_t_1051))))));
if((scene_pool_1195 > f64(0.0)))scene_p_1193.glow(0.0,-(2.0),30.0,$get5604(scene_C_1014,4.0),(f64(0.3) * f64(scene_pool_1195)));
{let scene_k_1197:f64=0.0;for(;(scene_k_1197 < f64(scene_NP_968));scene_k_1197++)scene_petal_1082(scene_p_1193,scene_k_1197,true);}
scene_hoop_1149(scene_p_1193,true);
scene_ps_1022.draw(1);
scene_riders_1226(scene_p_1193,true);}
function scene_fn1200(scene_p_1201:Writer=changetype<Writer>(0)):void{scene_drain_1203=smooth(0.0,0.08,scene_t_1051);
if((scene_t_1051 < f64((f64(scene_LIFT1_974) + f64(0.35))))){scene_Y_1205=((scene_t_1051 < f64(scene_LIFT0_972))?1.0:scene_hoopY_1057(scene_t_1051));scene_done_1207=(scene_t_1051 >= f64(scene_LIFT1_974));
shared_recolor_N_835(scene_p_1201,scene_A_1016,scene_fn1213);
if(($logical5605=(scene_t_1051 > f64(scene_LIFT0_972)),$logical5605?!(scene_done_1207):false))scene_p_1201.glow(0.0,scene_Y_1205,18.0,$get5606(scene_C_1014,5.0),0.35);}
{let scene_k_1224:f64=0.0;for(;(scene_k_1224 < f64(scene_NP_968));scene_k_1224++)scene_petal_1082(scene_p_1201,scene_k_1224,false);}
scene_hoop_1149(scene_p_1201,false);
if(($logical5607=(scene_t_1051 >= f64(scene_LIFT1_974)),$logical5607?(scene_t_1051 < f64((f64(scene_LIFT1_974) + f64(0.25)))):false))sparkle(scene_p_1201,0.0,scene_TOPY_976,(f64(8.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1051) - f64(scene_LIFT1_974)))) / f64(0.25))))))),WHITE,$get5608(scene_C_1014,5.0),0.6);
scene_riders_1226(scene_p_1201,false);
scene_ps_1022.draw(0);
scene_lights_1027.draw();}
function scene_fn1213(scene_c_1214:f64=NaN,scene_x_1215:f64=NaN,scene_y_1216:f64=NaN):f64{let scene_d_1218:f64=(f64(scene_y_1216) - f64(scene_Y_1205));
if(($logical5609=!(scene_done_1207),$logical5609?(scene_d_1218 < f64(-(0.5))):false)){let scene_l_1220:f64=(f64(luma(scene_c_1214)) * f64(0.88));
return mix(scene_c_1214,rgb((f64(scene_l_1220) * f64(236.0)),(f64(scene_l_1220) * f64(226.0)),(f64(scene_l_1220) * f64(222.0))),(f64(0.68) * f64(scene_drain_1203)));}
if(($logical5610=!(scene_done_1207),$logical5610?(scene_d_1218 < f64(1.0)):false))return WHITE;
if(($logical5611=!(scene_done_1207),$logical5611?(scene_d_1218 < f64(2.5)):false))return $get5612(scene_C_1014,6.0);
let scene_k_1222:f64=((scene_done_1207?(f64(0.45) * f64(((f64(1.0) - f64(numbers_seg_394(scene_t_1051,scene_LIFT1_974,(f64(scene_LIFT1_974) + f64(0.35)))))))):(f64(0.5) * f64(exp((f64(-(((f64(scene_d_1218) - f64(2.5))))) / f64(5.0)))))));
return ((scene_k_1222 > f64(0.05))?mix(scene_c_1214,$get5613(scene_C_1014,5.0),scene_k_1222):0.0);
return NaN;}
function scene_riders_1226(scene_p_1231:Writer=changetype<Writer>(0),scene_back_1232:bool=false):void{{const $items5614=scene_motes_1045;for(let $i5615:i32=0;$i5615<$items5614.length;$i5615++){scene_m_1234=$items5614[$i5615];{let scene_a_1236:f64=(f64(scene_t_1051) - f64(scene_m_1234.v_t0));
if((scene_a_1236 < f64(0.0)))continue;
let scene_at_1238:((a0:f64)=>Array<f64>)=scene_fn1242;
if((scene_a_1236 < f64(scene_m_1234.v_life))){const $bind5616:Array<f64>=scene_at_1238(scene_a_1236);let scene_x_1250:f64=$bind5616[0];let scene_y_1252:f64=$bind5616[1];let scene_z_1254:f64=$bind5616[2];
if(((scene_z_1254 < f64(0.0)) != scene_back_1232))continue;
{let scene_j_1256:f64=0.0;for(;(scene_j_1256 < f64(7.0));scene_j_1256++){let scene_aj_1258:f64=(f64(scene_a_1236) - f64((f64(scene_j_1256) * f64(0.03))));
if((scene_aj_1258 < f64(0.0)))break;
const $bind5617:Array<f64>=scene_at_1238(scene_aj_1258);let scene_tx_1261:f64=$bind5617[0];let scene_ty_1263:f64=$bind5617[1];let scene_tz_1265:f64=$bind5617[2];
if(((scene_tz_1265 < f64(0.0)) != scene_back_1232))continue;
scene_p_1231.dot(scene_tx_1261,scene_ty_1263,((scene_j_1256 == 0.0)?WHITE:((scene_j_1256 < f64(3.0))?$get5618(scene_C_1014,6.0):$get5619(scene_C_1014,5.0))),(f64(((f64(1.0) - f64((f64(scene_j_1256) / f64(7.0)))))) * f64(((scene_back_1232?0.6:1.0)))));}}
scene_p_1231.glow(scene_x_1250,scene_y_1252,4.0,$get5620(scene_C_1014,5.0),(scene_back_1232?0.2:0.4));
continue;}
let scene_u_1267:f64=(f64(((f64(scene_a_1236) - f64(scene_m_1234.v_life)))) / f64(0.36));
if(($logical5621=(scene_u_1267 >= f64(1.0)),$logical5621?true:scene_back_1232))continue;
const $bind5622:Array<f64>=scene_at_1238(scene_m_1234.v_life);let scene_x_1270:f64=$bind5622[0];let scene_y_1272:f64=$bind5622[1];let scene_k_1274:f64=(f64(1.0) - f64(smooth(0.5,1.0,scene_u_1267)));
if((scene_u_1267 < f64(0.12)))sparkle(scene_p_1231,scene_x_1270,scene_y_1272,3.0,WHITE,$get5623(scene_C_1014,6.0),0.5);else if(truth(scene_m_1234.v_kind))scene_heart_962(scene_p_1231,scene_x_1270,(f64(scene_y_1272) - f64((f64(scene_u_1267) * f64(6.0)))),scene_C_1014,scene_k_1274);else sparkle(scene_p_1231,scene_x_1270,(f64(scene_y_1272) - f64((f64(scene_u_1267) * f64(5.0)))),(f64(1.0) + f64((f64((f64(2.0) * f64(scene_k_1274))) * f64(((f64(0.7) + f64((f64(0.3) * f64(sin((f64(scene_a_1236) * f64(30.0)))))))))))),WHITE,$get5624(scene_C_1014,5.0),(f64(0.45) * f64(scene_k_1274)));}}}}
function scene_fn1242(scene_aa_1243:f64=NaN):Array<f64>{let scene_th_1245:f64=(f64(scene_m_1234.v_th0) + f64((f64(scene_m_1234.v_w) * f64(scene_aa_1243))));let scene_r_1247:f64=(f64(scene_m_1234.v_r0) * f64(((f64(1.0) - f64((f64(0.45) * f64(((f64(scene_aa_1243) / f64(scene_m_1234.v_life))))))))));
return [(f64(cos(scene_th_1245)) * f64(scene_r_1247)),(f64(scene_m_1234.v_y0) - f64((f64(scene_m_1234.v_v) * f64(scene_aa_1243)))),sin(scene_th_1245)];
return changetype<Array<f64>>(0);}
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
let support_PF_612:Record1840=$object5625(1.0,2.0,4.0);
let support_B_614:Record1852=$object5626(0.0,1.0,2.0);
let shared_SHAPES_841:Map<MaskBits,Record3096|null>=new Map<MaskBits,Record3096|null>();
let scene_SY_966:f64=0.3;let scene_NP_968:f64=8.0;let scene_PR_970:f64=16.0;let scene_LIFT0_972:f64=0.16;let scene_LIFT1_974:f64=0.74;let scene_TOPY_976:f64=-(43.0);
let scene_HEART_978:Array<string>=[".#.#.","#####",".###.","..#.."];
function $array5483(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5484():Record470{const r=new Record470();return r;}
function $get5486(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5487(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5489(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5493(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5494(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5495():Record511{const r=new Record511();return r;}
function $get5497(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5499(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5501(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5504(a0:f64):Record1763{const r=new Record1763();r.v_length=a0;return r;}
function $from5506(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5508(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5510(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5512(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5517():Record2683{const r=new Record2683();return r;}
function $array5518(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5534(a0:f64,a1:f64,a2:Array<Array<f64>>,a3:Array<Array<f64>>,a4:f64,a5:f64,a6:((a0:f64,a1:f64)=>bool)):Record3096|null{const r=new Record3096();r.v_x=a0;r.v_y=a1;r.v_edge=a2;r.v_out=a3;r.v_top=a4;r.v_bottom=a5;r.v_at=a6;return r;}
function $get5539(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5541(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5555(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get5558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5560(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5557(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3746{const r=new Record3746();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5562(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5571(a0:f64):Record3806{const r=new Record3806();r.v_length=a0;return r;}
function $from5573(n:f64,cb:((a0:f64,a1:f64)=>Record3812|null)):Array<Record3812|null>{const out=new Array<Record3812|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get5575(a:Array<Record3812|null>,i:f64):Record3812|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5574(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record3860{const r=new Record3860();r.v_t0=a0;r.v_th0=a1;r.v_r0=a2;r.v_y0=a3;r.v_w=a4;r.v_v=a5;r.v_life=a6;r.v_kind=a7;return r;}
function $object5577(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record3860{const r=new Record3860();r.v_t0=a0;r.v_th0=a1;r.v_r0=a2;r.v_y0=a3;r.v_w=a4;r.v_v=a5;r.v_life=a6;r.v_kind=a7;return r;}
function $object5579(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4507{const r=new Record4507();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5580(a0:f64,a1:f64,a2:f64):Record3812|null{const r=new Record3812();r.v_a=a0;r.v_t0=a1;r.v_w=a2;return r;}
function $get5581(a:Array<Record3812|null>,i:f64):Record3812|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5582(a:Array<Record3812|null>,i:f64):Record3812|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5584(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5588(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5591(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5592(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5596(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5604(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5606(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5608(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5619(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5623(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5624(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5625(a0:f64,a1:f64,a2:f64):Record1840{const r=new Record1840();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5626(a0:f64,a1:f64,a2:f64):Record1852{const r=new Record1852();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5628(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1897|null,a12:f64,a13:f64):Record1897|null{const r=new Record1897();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5630(a:Array<Record1897|null>,i:f64):Record1897|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5637(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5639(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5640(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5641(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5642(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5643(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5644():Record1862{const r=new Record1862();return r;}
let savedFx:Record4507=changetype<Record4507>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1275();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_964(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
