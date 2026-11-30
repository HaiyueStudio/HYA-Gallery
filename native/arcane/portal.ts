// Native port of arcane/portal; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1899{v_length:f64=NaN;}
class Record2819{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record967{v_palette:Array<f64>=changetype<Array<f64>>(0);v_width:f64=NaN;v_height:f64=NaN;v_seed:f64=NaN;}
class Record1288{v_C:Array<f64>=changetype<Array<f64>>(0);v_ph:f64=NaN;v_S:f64=NaN;v_CY:f64=NaN;v_ry:f64=NaN;v_rim:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_at:((a0:f64,a1:f64)=>Array<f64>)=changetype<((a0:f64,a1:f64)=>Array<f64>)>(0);v_rx:f64=NaN;v_hot:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_spots:Array<f64>=changetype<Array<f64>>(0);}
class support_Class616{v_list:Array<Record2033|null>=changetype<Array<Record2033|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1998=$object5697()){(this.v_list = []);
(this.v_ground = ($nullish5698=support_opts_622.v_ground,($nullish5698==null?(support_fn625):$nullish5698)));}
add(support_b_632:Record2033|null=null):void{let support_life_634:f64=($nullish5680=support_b_632!.v_life,(isNaN($nullish5680)?1.0:$nullish5680));
this.v_list.push($object5681(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2033|null=$get5683(this.v_list,support_i_646);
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
if(($logical5685=($logical5684=(support_b_648!.v_g <= f64(0.0)),$logical5684?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5685?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5686=(support_b_648!.v_bounce > f64(0.0)),$logical5686?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5687=this.v_list;for(let $i5688:i32=0;$i5688<$items5687.length;$i5688++){let support_b_660:Record2033|null=$items5687[$i5688];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5690(((($nullish5691=support_b_660!.v_ramp,($nullish5691==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5691))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5692(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5693(support_R_670,(f64(support_n_672) - f64(1.0))):$get5694(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5695(support_R_670,(f64(support_n_672) - f64(3.0))):$get5696(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1976{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1988{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2033{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1998{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5575:bool=false;
let $logical5584:f64=NaN;
let $logical5585:f64=NaN;
let $logical5604:bool=false;
let $nullish5612:f64=NaN;
let $nullish5613:f64=NaN;
let $logical5614:bool=false;
let $logical5615:bool=false;
let $logical5616:bool=false;
let $logical5617:bool=false;
let $logical5619:bool=false;
let $logical5621:bool=false;
let $logical5622:bool=false;
let $logical5624:bool=false;
let $logical5626:f64=NaN;
let $logical5627:f64=NaN;
let $logical5632:f64=NaN;
let $logical5639:bool=false;
let $nullish5680:f64=NaN;
let $logical5684:bool=false;
let $logical5685:bool=false;
let $logical5686:bool=false;
let $nullish5689:Array<f64>=changetype<Array<f64>>(0);
let $nullish5691:Array<f64>=changetype<Array<f64>>(0);
let $nullish5698:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_foot_1308:f64=NaN;
let scene_C_1296:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1292:Writer=changetype<Writer>(0);
let scene_spin_1258:f64=NaN;
let scene_d0_1256:f64=NaN;
let scene_a0_1254:f64=NaN;
let scene_spin_1205:f64=NaN;
let scene_d0_1203:f64=NaN;
let scene_a0_1201:f64=NaN;
let scene_at_1183:((a0:f64,a1:f64)=>Array<f64>)=changetype<((a0:f64,a1:f64)=>Array<f64>)>(0);
let scene_rim_1181:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_C_1175:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1171:Writer=changetype<Writer>(0);
let scene_rim_1100:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_CY_1098:f64=NaN;
let scene_ph_1094:f64=NaN;
let scene_ry_1092:f64=NaN;
let scene_rx_1090:f64=NaN;
let scene_C_1088:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1084:Writer=changetype<Writer>(0);
let scene_hot_1034:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_rim_1032:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_CY_1030:f64=NaN;
let scene_ph_1028:f64=NaN;
let scene_ry_1026:f64=NaN;
let scene_rx_1024:f64=NaN;
let scene_C_1022:Array<f64>=changetype<Array<f64>>(0);
let scene_spots_1006:Array<f64>=changetype<Array<f64>>(0);
let scene_CY_984:f64=NaN;
let scene_S_982:f64=NaN;
let scene_ph_980:f64=NaN;
let scene_ry_978:f64=NaN;
let scene_rx_976:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5575=(numbers_t_412 <= f64(numbers_t0_413)),$logical5575?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5576((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5577()):Array<Array<f64>|null>{const $bind5578:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5578.v_jag)?0.22:$bind5578.v_jag);let shape_depth_482:f64=(isNaN($bind5578.v_depth)?5.0:$bind5578.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5579(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5581:Array<f64>|null=$get5580(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5581![0];let shape_ay_495:f64=$bind5581![1];const $bind5583:Array<f64>|null=$get5582(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5583![0];let shape_by_500:f64=$bind5583![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5587(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5584=shape_L_506,truth($logical5584)?$logical5584:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5585=shape_L_506,truth($logical5585)?$logical5585:1.0)))))) * f64(shape_off_508))))],$get5586(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5588()):Array<Array<Array<f64>|null>>{const $bind5589:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5589.v_count)?3.0:$bind5589.v_count);let shape_len_520:f64=(isNaN($bind5589.v_len)?20.0:$bind5589.v_len);let shape_jag_522:f64=(isNaN($bind5589.v_jag)?0.3:$bind5589.v_jag);let shape_spread_524:f64=(isNaN($bind5589.v_spread)?0.9:$bind5589.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5591:Array<f64>|null=$get5590(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5591![0];let shape_y_535:f64=$bind5591![1];const $bind5593:Array<f64>|null=$get5592(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5593![0];let shape_py_540:f64=$bind5593![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5594(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5599(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5601((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5602(support_R_704,(f64(support_n_706) - f64(2.0))):$get5603(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5604=(support_r_736 <= f64(0.0)),$logical5604?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5605((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5606(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5607(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5608(support_R_747,(f64(support_n_749) - f64(3.0))):$get5609(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2819=$object5610()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5611((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5612=support_opts_783.v_a,(isNaN($nullish5612)?1.0:$nullish5612));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5613=support_opts_783.v_glint,(isNaN($nullish5613)?-(1.0):$nullish5613));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5617=($logical5615=($logical5614=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5614?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5615?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5617?true:(($logical5616=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5616?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5618(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5619=(support_glint_802 >= f64(0.0)),$logical5619?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5620(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5622=($logical5621=(support_u_813 >= f64(0.0)),$logical5621?(support_u_813 <= f64(1.0)):false),$logical5622?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_fn843(shared_v_844:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64(((f64(shared_v_844) + f64(0.5)))) / f64(16.0));
return NaN;}
function shared_fn851(shared_x_852:f64=NaN,shared_y_853:f64=NaN):f64{return $get5623(shared_BAYER_839,f64(i32(i64((f64(i32(i64((f64(i32(i64(Math.floor(shared_y_853)))&i32(i64(3.0))))))<<i32(i64(2.0))))))|i32(i64((f64(i32(i64(Math.floor(shared_x_852)))&i32(i64(3.0))))))));
return NaN;}
function shared_tone_833(shared_R_863:Array<f64>=changetype<Array<f64>>(0),shared_I_864:f64=NaN,shared_x_865:f64=NaN,shared_y_866:f64=NaN,shared_lo_867:f64=0.06,shared_sharp_868:f64=0.0):f64{let shared_b_870:f64=shared_bayer_846(shared_x_865,shared_y_866);
if(($logical5624=(shared_I_864 < f64(shared_lo_867)),$logical5624?(shared_b_870 > f64((f64(shared_I_864) / f64(shared_lo_867)))):false))return 0.0;
let shared_n_872:f64=(f64(shared_R_863.length) - f64(1.0));let shared_f_874:f64=(f64(clamp(shared_I_864)) * f64(shared_n_872));
let shared_i_876:f64=Math.floor(shared_f_874);
let shared_q_878:f64=((shared_sharp_868 > f64(0.0))?clamp((f64((f64(((f64((f64(shared_f_874) - f64(shared_i_876))) - f64(0.5)))) / f64(((f64(1.0) - f64(shared_sharp_868)))))) + f64(0.5))):(f64(shared_f_874) - f64(shared_i_876)));
if((shared_q_878 > f64(shared_b_870)))(shared_i_876 = Math.min(shared_n_872,(f64(shared_i_876) + f64(1.0))));
return $get5625(shared_R_863,shared_i_876);
return NaN;}
function shared_mote_835(shared_p_890:Writer=changetype<Writer>(0),shared_x_891:f64=NaN,shared_y_892:f64=NaN,shared_vx_893:f64=NaN,shared_vy_894:f64=NaN,shared_c_895:f64=NaN,shared_size_896:f64=1.0,shared_k_897:f64=1.0,shared_glow_898:f64=0.4):void{let shared_sp_900:f64=($logical5626=hypot(shared_vx_893,shared_vy_894),truth($logical5626)?$logical5626:1.0);let shared_ux_902:f64=(f64(shared_vx_893) / f64(shared_sp_900));let shared_uy_904:f64=(f64(shared_vy_894) / f64(shared_sp_900));let shared_len_906:f64=(f64(Math.min(16.0,(f64(0.5) + f64((f64(shared_sp_900) * f64(0.026)))))) * f64(shared_size_896));let shared_a_908:f64=((shared_k_897 < f64(0.35))?(f64(shared_k_897) / f64(0.35)):1.0);
if((shared_len_906 > f64(1.2)))shared_p_890.line((f64(shared_x_891) - f64((f64(shared_ux_902) * f64(shared_len_906)))),(f64(shared_y_892) - f64((f64(shared_uy_904) * f64(shared_len_906)))),(f64(shared_x_891) - f64((f64((f64(shared_ux_902) * f64(shared_len_906))) * f64(0.35)))),(f64(shared_y_892) - f64((f64((f64(shared_uy_904) * f64(shared_len_906))) * f64(0.35)))),scale(shared_c_895,0.55),shared_a_908);
shared_p_890.line((f64(shared_x_891) - f64((f64((f64(shared_ux_902) * f64(shared_len_906))) * f64(0.4)))),(f64(shared_y_892) - f64((f64((f64(shared_uy_904) * f64(shared_len_906))) * f64(0.4)))),shared_x_891,shared_y_892,shared_c_895,shared_a_908);
if((shared_glow_898 > f64(0.0)))shared_p_890.glow(shared_x_891,shared_y_892,(f64(2.5) + f64(shared_size_896)),shared_c_895,(f64(shared_glow_898) * f64(shared_k_897)));}
function shared_streak_837(shared_p_920:Writer=changetype<Writer>(0),shared_x_921:f64=NaN,shared_y_922:f64=NaN,shared_vx_923:f64=NaN,shared_vy_924:f64=NaN,shared_c_925:f64=NaN,shared_a_926:f64=1.0,shared_maxLen_927:f64=7.0,shared_glow_928:f64=0.4):void{let shared_sp_930:f64=($logical5627=hypot(shared_vx_923,shared_vy_924),truth($logical5627)?$logical5627:1.0);let shared_ux_932:f64=(f64(shared_vx_923) / f64(shared_sp_930));let shared_uy_934:f64=(f64(shared_vy_924) / f64(shared_sp_930));let shared_L_936:f64=clamp((f64(shared_sp_930) / f64(30.0)),1.0,shared_maxLen_927);
{let shared_d_938:f64=shared_L_936;for(;(shared_d_938 >= f64(0.0));(shared_d_938 -= 0.5))shared_p_920.dot((f64(shared_x_921) - f64((f64(shared_ux_932) * f64(shared_d_938)))),(f64(shared_y_922) - f64((f64(shared_uy_934) * f64(shared_d_938)))),((shared_d_938 < f64(1.0))?WHITE:((shared_d_938 < f64((f64(shared_L_936) * f64(0.5))))?shared_c_925:scale(shared_c_925,0.6))),(f64((((shared_d_938 < f64((f64(shared_L_936) * f64(0.5))))?1.0:(f64(1.2) - f64((f64(shared_d_938) / f64(shared_L_936))))))) * f64(shared_a_926)));}
if((shared_glow_928 > f64(0.0)))shared_p_920.glow(shared_x_921,shared_y_922,4.0,shared_c_925,(f64(shared_glow_928) * f64(shared_a_926)));}
function scene_fn964(scene_a_965:f64=NaN):f64{return (f64(scene_a_965) - f64((f64(TAU) * f64(Math.floor((f64(((f64(scene_a_965) + f64(Math.PI)))) / f64(TAU)))))));
return NaN;}
function scene_setup_940(scene_t_971:f64=NaN,scene_o_972:Record967=changetype<Record967>(0)):Record1288{let scene_C_974:Array<f64>=fit(scene_o_972.v_palette,8.0);scene_rx_976=scene_o_972.v_width;scene_ry_978=scene_o_972.v_height;scene_ph_980=(f64(scene_t_971) / f64(scene_D_958));scene_S_982=scene_o_972.v_seed;
scene_CY_984=-(((f64(scene_ry_978) + f64(5.0))));
let scene_rim_986:((a0:f64)=>f64)=scene_fn990;
let scene_at_993:((a0:f64,a1:f64)=>Array<f64>)=scene_fn998;
scene_spots_1006=[(f64((f64((f64(scene_ph_980) * f64(TAU))) * f64(2.0))) - f64(0.6)),(f64((f64((f64((f64(scene_ph_980) * f64(TAU))) * f64(2.0))) + f64(Math.PI))) - f64(0.6))];
let scene_hot_1008:((a0:f64)=>f64)=scene_fn1012;
return $object5628(scene_C_974,scene_rx_976,scene_ry_978,scene_ph_980,scene_S_982,scene_CY_984,scene_rim_986,scene_at_993,scene_hot_1008,scene_spots_1006);
return changetype<Record1288>(0);}
function scene_fn990(scene_th_991:f64=NaN):f64{return (f64((f64(1.0) + f64((f64(0.05) * f64(tileNoise((f64((f64(((f64(scene_th_991) / f64(TAU)))) * f64(10.0))) + f64((f64(scene_ph_980) * f64(10.0)))),(f64(scene_ph_980) * f64(4.0)),10.0,4.0,scene_S_982)))))) + f64((f64(0.018) * f64(sin((f64((f64(scene_th_991) * f64(3.0))) - f64((f64((f64(scene_ph_980) * f64(TAU))) * f64(2.0)))))))));
return NaN;}
function scene_fn998(scene_th_999:f64=NaN,scene_rho_1000:f64=NaN):Array<f64>{let scene_out_1002:f64=Math.max(0.0,(f64(scene_rho_1000) - f64(1.0)));let scene_k_1004:f64=Math.min(1.0,scene_rho_1000);
return [(f64(cos(scene_th_999)) * f64(((f64((f64(scene_k_1004) * f64(scene_rx_976))) + f64((f64(scene_out_1002) * f64(21.0))))))),Math.min(-(1.0),(f64(scene_CY_984) + f64((f64(sin(scene_th_999)) * f64(((f64((f64(scene_k_1004) * f64(scene_ry_978))) + f64((f64(scene_out_1002) * f64(16.0))))))))))];
return changetype<Array<f64>>(0);}
function scene_fn1012(scene_th_1013:f64=NaN):f64{return (f64(Math.max(exp((f64(-((pow(scene_wrapPi_960((f64(scene_th_1013) - f64($get5629(scene_spots_1006,0.0)))),2.0)))) / f64(0.12))),(f64(0.85) * f64(exp((f64(-((pow(scene_wrapPi_960((f64(scene_th_1013) - f64($get5630(scene_spots_1006,1.0)))),2.0)))) / f64(0.08))))))) + f64((f64(0.35) * f64(Math.max(0.0,cos((f64(scene_th_1013) + f64(2.3))))))));
return NaN;}
function scene_rift_942(scene_p_1018:Writer=changetype<Writer>(0),scene_s_1019:Record1288=changetype<Record1288>(0)):void{const $bind5631:Record1288=scene_s_1019;scene_C_1022=$bind5631.v_C;scene_rx_1024=$bind5631.v_rx;scene_ry_1026=$bind5631.v_ry;scene_ph_1028=$bind5631.v_ph;scene_CY_1030=$bind5631.v_CY;scene_rim_1032=$bind5631.v_rim;scene_hot_1034=$bind5631.v_hot;
scene_p_1018.shade((f64(-(scene_rx_1024)) - f64(4.0)),(f64((f64(scene_CY_1030) - f64(scene_ry_1026))) - f64(4.0)),(f64(scene_rx_1024) + f64(4.0)),(f64((f64(scene_CY_1030) + f64(scene_ry_1026))) + f64(4.0)),scene_fn1040);}
function scene_fn1040(scene_x_1041:f64=NaN,scene_y_1042:f64=NaN,scene_out_1043:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1045:f64=(f64(scene_x_1041) / f64(scene_rx_1024));let scene_v_1047:f64=(f64(((f64(scene_y_1042) - f64(scene_CY_1030)))) / f64(scene_ry_1026));let scene_r_1049:f64=($logical5632=hypot(scene_u_1045,scene_v_1047),truth($logical5632)?$logical5632:0.000001);let scene_th_1051:f64=atan2(scene_v_1047,scene_u_1045);let scene_R0_1053:f64=scene_rim_1032(scene_th_1051);
let scene_g_1055:f64=(f64(hypot((f64(scene_u_1045) / f64(scene_rx_1024)),(f64(scene_v_1047) / f64(scene_ry_1026)))) / f64(scene_r_1049));let scene_e_1057:f64=(f64(((f64(scene_r_1049) - f64(scene_R0_1053)))) / f64(scene_g_1055));let scene_h_1059:f64=scene_hot_1034(scene_th_1051);
if((scene_e_1057 > f64(2.5)))return NaN;
if((scene_e_1057 > f64(1.5))){if((scene_h_1059 > f64(0.6)))(((scene_out_1043.c = $get5633(scene_C_1022,3.0))) , ((scene_out_1043.a = 0.5)));
return NaN;}
if((scene_e_1057 > f64(0.5))){(scene_out_1043.c = ((scene_h_1059 > f64(0.5))?$get5634(scene_C_1022,4.0):$get5635(scene_C_1022,2.0)));
return NaN;}
if((scene_e_1057 > f64(-(0.5)))){(scene_out_1043.c = ((scene_h_1059 > f64(0.42))?WHITE:$get5636(scene_C_1022,6.0)));
(scene_out_1043.k = (f64(0.25) + f64((f64(0.4) * f64(scene_h_1059)))));
return NaN;}
let scene_d_1061:f64=(f64(scene_r_1049) / f64(scene_R0_1053));let scene_z_1063:f64=-(Math.log(Math.max(0.02,scene_d_1061)));let scene_phi_1065:f64=(f64((f64((f64(3.0) * f64(scene_th_1051))) + f64((f64(6.5) * f64(scene_z_1063))))) - f64((f64((f64(TAU) * f64(3.0))) * f64(scene_ph_1028))));
let scene_c1_1067:f64=(f64(0.5) + f64((f64(0.5) * f64(cos(scene_phi_1065)))));let scene_c2_1069:f64=(f64(0.5) + f64((f64(0.5) * f64(cos((f64((f64(scene_phi_1065) + f64(Math.PI))) + f64((f64(0.6) * f64(scene_z_1063)))))))));let scene_lit_1071:f64=pow(scene_d_1061,1.5);let scene_sink_1073:f64=smooth(0.2,0.62,scene_d_1061);
let scene_knot_1075:f64=pow(Math.max(0.0,cos((f64((f64((f64(4.0) * f64(scene_z_1063))) - f64((f64(scene_phi_1065) / f64(3.0))))) + f64((f64((f64(TAU) * f64(5.0))) * f64(scene_ph_1028)))))),6.0);
let scene_st_1077:f64=(f64(smooth(0.4,0.7,scene_d_1061)) + f64((f64(0.6) * f64(smooth(0.8,0.95,scene_d_1061)))));
let scene_crest_1079:f64=(f64((f64((f64(pow(scene_c1_1067,16.0)) * f64(((f64(0.6) + f64((f64(5.6) * f64(scene_lit_1071)))))))) * f64(((f64(1.0) + f64((f64(0.5) * f64(scene_knot_1075)))))))) * f64(scene_sink_1073));
(scene_st_1077 += (f64(scene_crest_1079) + f64((f64((f64(pow(scene_c1_1067,5.0)) * f64(1.1))) * f64(scene_lit_1071)))));
(scene_st_1077 += (f64((f64(pow(scene_c2_1069,18.0)) * f64(((f64(0.3) + f64((f64(1.8) * f64(scene_lit_1071)))))))) * f64(scene_sink_1073)));
(scene_st_1077 += (f64((f64((f64(pow((f64(0.5) + f64((f64(0.5) * f64(cos((f64(TAU) * f64(((f64((f64(scene_z_1063) * f64(1.5))) - f64((f64(scene_ph_1028) * f64(2.0)))))))))))),20.0)) * f64(1.3))) * f64(scene_sink_1073))) * f64(((f64(1.0) - f64((f64(0.5) * f64(scene_c1_1067))))))));
(scene_st_1077 += (f64((f64((f64(pow((f64(0.5) + f64((f64(0.5) * f64(cos((f64((f64((f64(3.0) * f64(scene_phi_1065))) + f64((f64(2.0) * f64(scene_z_1063))))) + f64(1.3))))))),10.0)) * f64(1.1))) * f64(scene_lit_1071))) * f64(scene_sink_1073)));
(scene_st_1077 += (f64((f64(2.2) * f64(pow(smooth(0.8,1.0,scene_d_1061),2.0)))) * f64(((f64(0.75) + f64((f64(0.45) * f64(scene_h_1059))))))));
(scene_out_1043.c = shared_tone_833(scene_C_1022,(f64(scene_st_1077) / f64(7.0)),scene_x_1041,scene_y_1042,0.0,0.65));
if((scene_crest_1079 > f64(2.2)))(scene_out_1043.k = (f64(0.12) + f64((f64(0.05) * f64(scene_crest_1079)))));
return NaN;}
function scene_well_944($arg0:Writer=changetype<Writer>(0),scene_s_1085:Record1288=changetype<Record1288>(0)):void{scene_p_1084=$arg0;const $bind5637:Record1288=scene_s_1085;scene_C_1088=$bind5637.v_C;scene_rx_1090=$bind5637.v_rx;scene_ry_1092=$bind5637.v_ry;scene_ph_1094=$bind5637.v_ph;let scene_S_1096:f64=$bind5637.v_S;scene_CY_1098=$bind5637.v_CY;scene_rim_1100=$bind5637.v_rim;let scene_t_1102:f64=(f64(scene_ph_1094) * f64(scene_D_958));
$cycle5638(scene_t_1102,scene_D_958,18.0,(f64((f64(scene_S_1096) * f64(7.0))) + f64(5.0)),scene_fn1106,scene_fn1113);}
function scene_fn1106(scene_g_1107:Rng=changetype<Rng>(0)):f64{return scene_g_1107.range(1.1,1.8);
return NaN;}
function scene_fn1113(scene_age_1114:f64=NaN,scene_life_1115:f64=NaN,scene_r_1116:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_q_1118:f64=(f64(scene_age_1114) / f64(scene_life_1115));let scene_th_1120:f64=(f64(scene_r_1116.range(0.0,TAU)) + f64((f64(scene_q_1118) * f64(2.6))));let scene_rho_1122:f64=(f64(0.92) * f64(((f64(1.0) - f64((f64(ease_inQuad(scene_q_1118)) * f64(0.9)))))));let scene_R0_1124:f64=scene_rim_1100(scene_th_1120);
let scene_x_1126:f64=(f64((f64((f64(cos(scene_th_1120)) * f64(scene_rho_1122))) * f64(scene_R0_1124))) * f64(scene_rx_1090));let scene_y_1128:f64=(f64(scene_CY_1098) + f64((f64((f64((f64(sin(scene_th_1120)) * f64(scene_rho_1122))) * f64(scene_R0_1124))) * f64(scene_ry_1092))));let scene_tw_1130:f64=sin((f64((f64((f64(scene_ph_1094) * f64(TAU))) * f64(scene_r_1116.int(14.0,22.0)))) + f64(scene_r_1116.range(0.0,TAU))));
let scene_a_1132:f64=(f64(Math.min(1.0,(f64(scene_q_1118) * f64(6.0)))) * f64((((scene_rho_1122 > f64(0.25))?1.0:(f64(scene_rho_1122) / f64(0.25))))));
if((scene_tw_1130 > f64(-(0.3))))scene_p_1084.dot(scene_x_1126,scene_y_1128,(($logical5639=(scene_rho_1122 > f64(0.6)),$logical5639?(scene_tw_1130 > f64(0.6)):false)?WHITE:((scene_rho_1122 > f64(0.45))?$get5640(scene_C_1088,6.0):$get5641(scene_C_1088,5.0))),scene_a_1132);}
function scene_orbit_946(scene_p_1138:Writer=changetype<Writer>(0),scene_s_1139:Record1288=changetype<Record1288>(0)):void{const $bind5642:Record1288=scene_s_1139;let scene_C_1142:Array<f64>=$bind5642.v_C;let scene_rx_1144:f64=$bind5642.v_rx;let scene_ry_1146:f64=$bind5642.v_ry;let scene_ph_1148:f64=$bind5642.v_ph;let scene_S_1150:f64=$bind5642.v_S;let scene_CY_1152:f64=$bind5642.v_CY;
{let scene_i_1154:f64=0.0;for(;(scene_i_1154 < f64(7.0));scene_i_1154++){let scene_k_1156:f64=(f64(((f64((f64(scene_ph_1148) * f64(2.0))) + f64((f64(scene_i_1154) / f64(7.0)))))) % f64(1.0));let scene_th_1158:f64=(f64((f64(((f64(((f64((f64(scene_i_1154) * f64(2.39))) + f64(scene_S_1150)))) % f64(TAU)))) + f64((f64((f64(scene_ph_1148) * f64(TAU))) * f64(2.0))))) + f64((f64(scene_k_1156) * f64(2.5))));let scene_rho_1160:f64=(f64((f64(1.2) + f64((f64(0.35) * f64(((f64(((f64(scene_i_1154) * f64(0.618)))) % f64(1.0)))))))) - f64((f64(0.3) * f64(ease_inQuad(scene_k_1156)))));
let scene_x_1162:f64=(f64((f64(cos(scene_th_1158)) * f64(scene_rho_1160))) * f64(scene_rx_1144));let scene_y_1164:f64=(f64(scene_CY_1152) + f64((f64((f64(sin(scene_th_1158)) * f64(scene_rho_1160))) * f64(scene_ry_1146))));let scene_a_1166:f64=Math.min(1.0,(f64(sin((f64(scene_k_1156) * f64(Math.PI)))) * f64(2.2)));
shared_mote_835(scene_p_1138,scene_x_1162,scene_y_1164,(f64((f64(-(sin(scene_th_1158))) * f64(scene_rx_1144))) * f64(10.0)),(f64((f64(cos(scene_th_1158)) * f64(scene_ry_1146))) * f64(10.0)),(truth((f64(scene_i_1154) % f64(3.0)))?$get5643(scene_C_1142,6.0):WHITE),0.6,scene_a_1166,0.3);}}}
function scene_infall_948($arg0:Writer=changetype<Writer>(0),scene_s_1172:Record1288=changetype<Record1288>(0)):void{scene_p_1171=$arg0;const $bind5644:Record1288=scene_s_1172;scene_C_1175=$bind5644.v_C;let scene_ph_1177:f64=$bind5644.v_ph;let scene_S_1179:f64=$bind5644.v_S;scene_rim_1181=$bind5644.v_rim;scene_at_1183=$bind5644.v_at;let scene_t_1185:f64=(f64(scene_ph_1177) * f64(scene_D_958));
$cycle5645(scene_t_1185,scene_D_958,60.0,(f64((f64(scene_S_1179) * f64(7.0))) + f64(1.0)),scene_fn1189,scene_fn1196);
$cycle5646(scene_t_1185,scene_D_958,12.0,(f64((f64(scene_S_1179) * f64(7.0))) + f64(2.0)),scene_fn1242,scene_fn1249);}
function scene_fn1189(scene_g_1190:Rng=changetype<Rng>(0)):f64{return scene_g_1190.range(0.3,0.5);
return NaN;}
function scene_fn1196(scene_age_1197:f64=NaN,scene_life_1198:f64=NaN,scene_r_1199:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_a0_1201=scene_r_1199.range(0.0,TAU);scene_d0_1203=scene_r_1199.range(1.8,3.0);scene_spin_1205=(f64(scene_r_1199.range(0.8,1.8)) * f64(((scene_r_1199.chance(0.8)?1.0:0.35))));let scene_size_1207:f64=scene_r_1199.range(0.8,1.5);let scene_hue_1209:f64=scene_r_1199.next();
let scene_pos_1211:((a0:f64)=>Array<f64>)=scene_fn1215;
let scene_q_1218:f64=(f64(scene_age_1197) / f64(scene_life_1198));const $bind5647:Array<f64>=scene_pos_1211(scene_q_1218);let scene_x_1221:f64=$bind5647[0];let scene_y_1223:f64=$bind5647[1];const $bind5648:Array<f64>=scene_pos_1211(Math.min(1.0,(f64(scene_q_1218) + f64(0.015))));let scene_x2_1226:f64=$bind5648[0];let scene_y2_1228:f64=$bind5648[1];let scene_vx_1230:f64=(f64(((f64(scene_x2_1226) - f64(scene_x_1221)))) / f64(((f64(0.015) * f64(scene_life_1198)))));let scene_vy_1232:f64=(f64(((f64(scene_y2_1228) - f64(scene_y_1223)))) / f64(((f64(0.015) * f64(scene_life_1198)))));
let scene_rho_1234:f64=(f64(scene_d0_1203) * f64(((f64(1.0) - f64(pow(scene_q_1218,1.4))))));let scene_R0_1236:f64=scene_rim_1181((f64(scene_a0_1201) + f64((f64((f64(scene_spin_1205) * f64(scene_q_1218))) * f64(scene_q_1218)))));let scene_fade_1238:f64=Math.min(1.0,(f64(scene_q_1218) * f64(5.0)));
if((scene_rho_1234 > f64((f64(scene_R0_1236) + f64(0.06)))))shared_mote_835(scene_p_1171,scene_x_1221,scene_y_1223,scene_vx_1230,scene_vy_1232,((scene_hue_1209 < f64(0.25))?WHITE:((scene_hue_1209 < f64(0.55))?$get5649(scene_C_1175,6.0):((scene_hue_1209 < f64(0.8))?$get5650(scene_C_1175,5.0):$get5651(scene_C_1175,4.0)))),((scene_hue_1209 < f64(0.8))?scene_size_1207:(f64(scene_size_1207) * f64(1.4))),scene_fade_1238,((scene_hue_1209 < f64(0.8))?0.4:0.15));else if((scene_rho_1234 > f64(0.3)))scene_p_1171.dot(scene_x_1221,scene_y_1223,((scene_rho_1234 > f64(0.65))?$get5652(scene_C_1175,6.0):$get5653(scene_C_1175,5.0)),scene_rho_1234);}
function scene_fn1215(scene_q_1216:f64=NaN):Array<f64>{return scene_at_1183((f64(scene_a0_1201) + f64((f64((f64(scene_spin_1205) * f64(scene_q_1216))) * f64(scene_q_1216)))),(f64(scene_d0_1203) * f64(((f64(1.0) - f64(pow(scene_q_1216,1.4)))))));
return changetype<Array<f64>>(0);}
function scene_fn1242(scene_g_1243:Rng=changetype<Rng>(0)):f64{return scene_g_1243.range(0.36,0.5);
return NaN;}
function scene_fn1249(scene_age_1250:f64=NaN,scene_life_1251:f64=NaN,scene_r_1252:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_a0_1254=scene_r_1252.range(0.0,TAU);scene_d0_1256=scene_r_1252.range(2.3,3.0);scene_spin_1258=scene_r_1252.range(0.2,0.5);
let scene_qc_1260:f64=Math.sqrt((f64(1.0) - f64((f64(1.05) / f64(scene_d0_1256)))));let scene_q_1262:f64=(f64(scene_age_1250) / f64(scene_life_1251));
let scene_pos_1264:((a0:f64)=>Array<f64>)=scene_fn1268;
if((scene_q_1262 < f64(scene_qc_1260))){const $bind5654:Array<f64>=scene_pos_1264(scene_q_1262);let scene_x_1272:f64=$bind5654[0];let scene_y_1274:f64=$bind5654[1];const $bind5655:Array<f64>=scene_pos_1264((f64(scene_q_1262) + f64(0.015)));let scene_x2_1277:f64=$bind5655[0];let scene_y2_1279:f64=$bind5655[1];
shared_streak_837(scene_p_1171,scene_x_1272,scene_y_1274,(f64(((f64(scene_x2_1277) - f64(scene_x_1272)))) / f64(((f64(0.015) * f64(scene_life_1251))))),(f64(((f64(scene_y2_1279) - f64(scene_y_1274)))) / f64(((f64(0.015) * f64(scene_life_1251))))),$get5656(scene_C_1175,6.0),Math.min(1.0,(f64(scene_q_1262) * f64(5.0))));}else {let scene_k_1281:f64=(f64(1.0) - f64((f64(((f64(scene_q_1262) - f64(scene_qc_1260)))) / f64(((f64(1.0) - f64(scene_qc_1260)))))));const $bind5657:Array<f64>=scene_pos_1264(scene_qc_1260);let scene_x_1284:f64=$bind5657[0];let scene_y_1286:f64=$bind5657[1];
if((scene_k_1281 > f64(0.55)))scene_p_1171.px(scene_x_1284,scene_y_1286,WHITE);
scene_p_1171.glow(scene_x_1284,scene_y_1286,7.0,$get5658(scene_C_1175,6.0),(f64((f64(0.6) * f64(scene_k_1281))) * f64(scene_k_1281)));}}
function scene_fn1268(scene_q_1269:f64=NaN):Array<f64>{return scene_at_1183((f64(scene_a0_1254) + f64((f64((f64(scene_spin_1258) * f64(scene_q_1269))) * f64(scene_q_1269)))),(f64(scene_d0_1256) * f64(((f64(1.0) - f64((f64(scene_q_1269) * f64(scene_q_1269))))))));
return changetype<Array<f64>>(0);}
function scene_skaters_950($arg0:Writer=changetype<Writer>(0),scene_s_1293:Record1288=changetype<Record1288>(0)):void{scene_p_1292=$arg0;const $bind5659:Record1288=scene_s_1293;scene_C_1296=$bind5659.v_C;let scene_ph_1298:f64=$bind5659.v_ph;let scene_S_1300:f64=$bind5659.v_S;let scene_CY_1302:f64=$bind5659.v_CY;let scene_ry_1304:f64=$bind5659.v_ry;let scene_t_1306:f64=(f64(scene_ph_1298) * f64(scene_D_958));scene_foot_1308=(f64(scene_CY_1302) + f64(scene_ry_1304));
$cycle5660(scene_t_1306,scene_D_958,14.0,(f64((f64(scene_S_1300) * f64(7.0))) + f64(3.0)),scene_fn1312,scene_fn1319);}
function scene_fn1312(scene_g_1313:Rng=changetype<Rng>(0)):f64{return scene_g_1313.range(0.7,1.1);
return NaN;}
function scene_fn1319(scene_age_1320:f64=NaN,scene_life_1321:f64=NaN,scene_r_1322:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_side_1324:f64=scene_r_1322.sign();let scene_x0_1326:f64=(f64(scene_side_1324) * f64(scene_r_1322.range(22.0,50.0)));let scene_y0_1328:f64=(f64(-(1.0)) - f64(scene_r_1322.range(0.0,1.5)));let scene_q_1330:f64=(f64(scene_age_1320) / f64(scene_life_1321));let scene_e_1332:f64=ease_inCubic(scene_q_1330);
let scene_x_1334:f64=(f64(scene_x0_1326) * f64(((f64(1.0) - f64(scene_e_1332)))));let scene_y_1336:f64=(f64(scene_y0_1328) + f64((f64(((f64(scene_foot_1308) + f64(2.0)))) * f64(smooth(0.55,1.0,scene_q_1330)))));
const $bind5661:Array<f64>=[(f64(scene_x0_1326) * f64(((f64(1.0) - f64(ease_inCubic(Math.max(0.0,(f64(scene_q_1330) - f64(0.04))))))))),(f64(scene_y0_1328) + f64((f64(((f64(scene_foot_1308) + f64(2.0)))) * f64(smooth(0.55,1.0,(f64(scene_q_1330) - f64(0.04)))))))];let scene_xb_1339:f64=$bind5661[0];let scene_yb_1341:f64=$bind5661[1];
let scene_big_1343:bool=scene_r_1322.chance(0.3);
shared_mote_835(scene_p_1292,scene_x_1334,scene_y_1336,(f64(((f64(scene_x_1334) - f64(scene_xb_1339)))) * f64(25.0)),(f64(((f64(scene_y_1336) - f64(scene_yb_1341)))) * f64(25.0)),(scene_big_1343?$get5662(scene_C_1296,6.0):$get5663(scene_C_1296,5.0)),(scene_big_1343?0.9:0.6),(f64(Math.min(1.0,(f64(scene_q_1330) * f64(4.0)))) * f64(((f64(1.0) - f64(smooth(0.85,1.0,scene_q_1330)))))),0.3);}
function scene_floor_952(scene_p_1348:Writer=changetype<Writer>(0),scene_s_1349:Record1288=changetype<Record1288>(0)):void{const $bind5664:Record1288=scene_s_1349;let scene_C_1352:Array<f64>=$bind5664.v_C;let scene_ph_1354:f64=$bind5664.v_ph;let scene_pulse_1356:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(scene_ph_1354) * f64(TAU))) * f64(2.0)))))));
{let scene_x_1358:f64=-(36.0);for(;(scene_x_1358 <= f64(36.0));scene_x_1358++){let scene_u_1360:f64=(f64(Math.abs((f64(scene_x_1358) + f64(0.5)))) / f64(36.0));let scene_a_1362:f64=(f64((((scene_u_1360 < f64(0.55))?1.0:(f64(1.0) - f64((f64(((f64(scene_u_1360) - f64(0.55)))) / f64(0.45))))))) * f64(((f64(0.8) + f64((f64(0.2) * f64(scene_pulse_1356)))))));
scene_p_1348.dot(scene_x_1358,0.0,((scene_u_1360 < f64(0.2))?WHITE:((scene_u_1360 < f64(0.5))?$get5665(scene_C_1352,6.0):$get5666(scene_C_1352,5.0))),scene_a_1362);
if((scene_u_1360 < f64(0.3)))scene_p_1348.dot(scene_x_1358,1.0,((scene_u_1360 < f64(0.15))?$get5667(scene_C_1352,5.0):$get5668(scene_C_1352,4.0)),((scene_u_1360 < f64(0.15))?1.0:0.5));}}}
function scene_drawBack_954(scene_p_1368:Writer=changetype<Writer>(0),scene_t_1369:f64=NaN,scene_o_1370:Record967=changetype<Record967>(0)):void{scene_floor_952(scene_p_1368,scene_setup_940(scene_t_1369,scene_o_1370));}
function scene_draw_956(scene_p_1376:Writer=changetype<Writer>(0),scene_t_1377:f64=NaN,scene_o_1378:Record967=changetype<Record967>(0)):void{let scene_s_1380:Record1288=scene_setup_940(scene_t_1377,scene_o_1378);const $bind5669:Record1288=scene_s_1380;let scene_C_1383:Array<f64>=$bind5669.v_C;let scene_CY_1385:f64=$bind5669.v_CY;let scene_rx_1387:f64=$bind5669.v_rx;let scene_ry_1389:f64=$bind5669.v_ry;let scene_ph_1391:f64=$bind5669.v_ph;let scene_rim_1393:((a0:f64)=>f64)=$bind5669.v_rim;let scene_spots_1395:Array<f64>=$bind5669.v_spots;let scene_pulse_1397:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(scene_ph_1391) * f64(TAU))) * f64(2.0)))))));
scene_rift_942(scene_p_1376,scene_s_1380);
scene_well_944(scene_p_1376,scene_s_1380);
scene_orbit_946(scene_p_1376,scene_s_1380);
scene_infall_948(scene_p_1376,scene_s_1380);
scene_skaters_950(scene_p_1376,scene_s_1380);
scene_p_1376.glow(0.0,scene_CY_1385,(f64(scene_ry_1389) * f64(5.0)),$get5670(scene_C_1383,4.0),(f64(0.17) * f64(scene_pulse_1397)));
scene_p_1376.glow(0.0,scene_CY_1385,(f64(scene_ry_1389) * f64(2.6)),$get5671(scene_C_1383,4.0),(f64(0.1) * f64(scene_pulse_1397)));
{let scene_i_1399:f64=0.0;for(;(scene_i_1399 < f64(16.0));scene_i_1399++){let scene_th_1401:f64=(f64(((f64(scene_i_1399) / f64(16.0)))) * f64(TAU));let scene_R0_1403:f64=(f64(scene_rim_1393(scene_th_1401)) * f64(1.08));
scene_p_1376.glow((f64((f64(cos(scene_th_1401)) * f64(scene_R0_1403))) * f64(scene_rx_1387)),(f64(scene_CY_1385) + f64((f64((f64(sin(scene_th_1401)) * f64(scene_R0_1403))) * f64(scene_ry_1389)))),15.0,$get5672(scene_C_1383,4.0),(f64(0.15) * f64(scene_pulse_1397)));}}
{const $items5673=scene_spots_1395;for(let $i5674:i32=0;$i5674<$items5673.length;$i5674++){let scene_th_1405:f64=$items5673[$i5674];scene_p_1376.glow((f64((f64(cos(scene_th_1405)) * f64(scene_rim_1393(scene_th_1405)))) * f64(scene_rx_1387)),(f64(scene_CY_1385) + f64((f64((f64(sin(scene_th_1405)) * f64(scene_rim_1393(scene_th_1405)))) * f64(scene_ry_1389)))),16.0,$get5675(scene_C_1383,6.0),0.42);}}
{let scene_i_1407:f64=-(3.0);for(;(scene_i_1407 <= f64(3.0));scene_i_1407++)scene_p_1376.glow((f64(scene_i_1407) * f64(7.0)),-(1.0),16.0,$get5676(scene_C_1383,5.0),(f64(0.12) * f64(scene_pulse_1397)));}}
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
let support_PF_612:Record1976=$object5677(1.0,2.0,4.0);
let support_B_614:Record1988=$object5678(0.0,1.0,2.0);
let shared_BAYER_839:Array<f64>=$array5679(([0.0,8.0,2.0,10.0,12.0,4.0,14.0,6.0,3.0,11.0,1.0,9.0,15.0,7.0,13.0,5.0])!,shared_fn843);
let shared_bayer_846:((a0:f64,a1:f64)=>f64)=shared_fn851;
let scene_D_958:f64=2.4;
let scene_wrapPi_960:((a0:f64)=>f64)=scene_fn964;
function $array5576(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5577():Record470{const r=new Record470();return r;}
function $get5579(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5580(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5582(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5586(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5587(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5588():Record511{const r=new Record511();return r;}
function $get5590(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5592(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5594(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5597(a0:f64):Record1899{const r=new Record1899();r.v_length=a0;return r;}
function $from5599(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5601(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5605(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5606(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5607(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5608(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5610():Record2819{const r=new Record2819();return r;}
function $array5611(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5623(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5625(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5628(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:((a0:f64)=>f64),a7:((a0:f64,a1:f64)=>Array<f64>),a8:((a0:f64)=>f64),a9:Array<f64>):Record1288{const r=new Record1288();r.v_C=a0;r.v_rx=a1;r.v_ry=a2;r.v_ph=a3;r.v_S=a4;r.v_CY=a5;r.v_rim=a6;r.v_at=a7;r.v_hot=a8;r.v_spots=a9;return r;}
function $get5629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5638(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5640(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5641(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5643(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5645(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle5646(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5658(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5660(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5663(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5665(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5666(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5668(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5670(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5671(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5672(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5675(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5676(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5677(a0:f64,a1:f64,a2:f64):Record1976{const r=new Record1976();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5678(a0:f64,a1:f64,a2:f64):Record1988{const r=new Record1988();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array5679(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5681(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2033|null,a12:f64,a13:f64):Record2033|null{const r=new Record2033();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5683(a:Array<Record2033|null>,i:f64):Record2033|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5690(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5692(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5693(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5694(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5697():Record1998{const r=new Record1998();return r;}

export function drawNative(time:f64):void{const o=new Record967();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_width=PARAM[6];o.v_height=PARAM[7];o.v_seed=PARAM[1];scene_drawBack_954(canvas,time%2.4,o);scene_draw_956(canvas,time%2.4,o);}
