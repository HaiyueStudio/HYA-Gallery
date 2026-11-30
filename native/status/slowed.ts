// Native port of status/slowed; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1574{v_length:f64=NaN;}
class Record2494{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3256{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record3334{v_ang:f64=NaN;v_flash:f64=NaN;v_ph:f64=NaN;}
class Record1086{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1708|null>=changetype<Array<Record1708|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1673=$object4650()){(this.v_list = []);
(this.v_ground = ($nullish4651=support_opts_622.v_ground,($nullish4651==null?(support_fn625):$nullish4651)));}
add(support_b_632:Record1708|null=null):void{let support_life_634:f64=($nullish4633=support_b_632!.v_life,(isNaN($nullish4633)?1.0:$nullish4633));
this.v_list.push($object4634(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1708|null=$get4636(this.v_list,support_i_646);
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
if(($logical4638=($logical4637=(support_b_648!.v_g <= f64(0.0)),$logical4637?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4638?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4639=(support_b_648!.v_bounce > f64(0.0)),$logical4639?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4640=this.v_list;for(let $i4641:i32=0;$i4641<$items4640.length;$i4641++){let support_b_660:Record1708|null=$items4640[$i4641];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4643(((($nullish4644=support_b_660!.v_ramp,($nullish4644==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4644))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4645(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4646(support_R_670,(f64(support_n_672) - f64(1.0))):$get4647(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4648(support_R_670,(f64(support_n_672) - f64(3.0))):$get4649(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1651{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1663{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1708{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1673{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4516:bool=false;
let $logical4525:f64=NaN;
let $logical4526:f64=NaN;
let $logical4545:bool=false;
let $nullish4553:f64=NaN;
let $nullish4554:f64=NaN;
let $logical4555:bool=false;
let $logical4556:bool=false;
let $logical4557:bool=false;
let $logical4558:bool=false;
let $logical4560:bool=false;
let $logical4562:bool=false;
let $logical4563:bool=false;
let $logical4565:bool=false;
let $logical4572:bool=false;
let $logical4573:bool=false;
let $logical4574:bool=false;
let $logical4575:f64=NaN;
let $logical4579:bool=false;
let $logical4580:bool=false;
let $logical4581:bool=false;
let $logical4583:bool=false;
let $logical4624:bool=false;
let $nullish4633:f64=NaN;
let $logical4637:bool=false;
let $logical4638:bool=false;
let $logical4639:bool=false;
let $nullish4642:Array<f64>=changetype<Array<f64>>(0);
let $nullish4644:Array<f64>=changetype<Array<f64>>(0);
let $nullish4651:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_k_1057:f64=NaN;
let scene_v0_1055:f64=NaN;
let scene_y0_1053:f64=NaN;
let scene_a_1024:MaskActor=changetype<MaskActor>(0);
let scene_C_1022:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1018:Writer=changetype<Writer>(0);
let scene_fl_958:f64=NaN;
let scene_C_951:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4516=(numbers_t_412 <= f64(numbers_t0_413)),$logical4516?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4517((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4518()):Array<Array<f64>|null>{const $bind4519:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4519.v_jag)?0.22:$bind4519.v_jag);let shape_depth_482:f64=(isNaN($bind4519.v_depth)?5.0:$bind4519.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4520(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4522:Array<f64>|null=$get4521(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4522![0];let shape_ay_495:f64=$bind4522![1];const $bind4524:Array<f64>|null=$get4523(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4524![0];let shape_by_500:f64=$bind4524![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4528(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4525=shape_L_506,truth($logical4525)?$logical4525:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4526=shape_L_506,truth($logical4526)?$logical4526:1.0)))))) * f64(shape_off_508))))],$get4527(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4529()):Array<Array<Array<f64>|null>>{const $bind4530:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4530.v_count)?3.0:$bind4530.v_count);let shape_len_520:f64=(isNaN($bind4530.v_len)?20.0:$bind4530.v_len);let shape_jag_522:f64=(isNaN($bind4530.v_jag)?0.3:$bind4530.v_jag);let shape_spread_524:f64=(isNaN($bind4530.v_spread)?0.9:$bind4530.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4532:Array<f64>|null=$get4531(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4532![0];let shape_y_535:f64=$bind4532![1];const $bind4534:Array<f64>|null=$get4533(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4534![0];let shape_py_540:f64=$bind4534![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4535(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4540(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4542((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4543(support_R_704,(f64(support_n_706) - f64(2.0))):$get4544(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4545=(support_r_736 <= f64(0.0)),$logical4545?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4546((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4547(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4548(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4549(support_R_747,(f64(support_n_749) - f64(3.0))):$get4550(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2494=$object4551()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4552((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4553=support_opts_783.v_a,(isNaN($nullish4553)?1.0:$nullish4553));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4554=support_opts_783.v_glint,(isNaN($nullish4554)?-(1.0):$nullish4554));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4558=($logical4556=($logical4555=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4555?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4556?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4558?true:(($logical4557=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4557?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4559(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4560=(support_glint_802 >= f64(0.0)),$logical4560?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4561(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4563=($logical4562=(support_u_813 >= f64(0.0)),$logical4562?(support_u_813 <= f64(1.0)):false),$logical4563?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_840:MaskActor=changetype<MaskActor>(0)):Record3256|null{let shared_m_842:MaskBits=shared_a_840.mask;
let shared_s_844:Record3256|null=(shared_SHAPES_835.has(shared_m_842)?shared_SHAPES_835.get(shared_m_842):null);
if((shared_s_844!=null))return shared_s_844;
const $bind4564:MaskBits=shared_m_842;shared_w_847=$bind4564.w;shared_h_849=$bind4564.h;shared_data_851=$bind4564.data;let shared_on_853:((a0:f64,a1:f64)=>bool)=shared_fn858;
let shared_body_862:Array<Array<f64>>=[];let shared_up_864:Array<Array<f64>>=[];let shared_side_866:Array<Array<f64>>=[];let shared_outline_868:Array<Array<f64>>=[];let shared_top_870:Array<f64>=[];let shared_rows_872:Array<Array<f64>>=[];
{let shared_x_874:f64=0.0;for(;(shared_x_874 < f64(shared_w_847));shared_x_874++){let shared_y_876:f64=0.0;
while(($logical4565=(shared_y_876 < f64(shared_h_849)),$logical4565?!(shared_on_853(shared_x_874,shared_y_876)):false))shared_y_876++;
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
if(($logical4574=($logical4573=($logical4572=shared_on_853((f64(shared_x_888) - f64(1.0)),shared_y_886),$logical4572?true:shared_on_853((f64(shared_x_888) + f64(1.0)),shared_y_886)),$logical4573?true:shared_on_853(shared_x_888,(f64(shared_y_886) - f64(1.0)))),$logical4574?true:shared_on_853(shared_x_888,(f64(shared_y_886) + f64(1.0))))){let shared_l_898:f64=($logical4575=hypot(shared_nx_890,shared_ny_892),truth($logical4575)?$logical4575:1.0);
shared_outline_868.push([shared_x_888,shared_y_886,(f64(shared_nx_890) / f64(shared_l_898)),(f64(shared_ny_892) / f64(shared_l_898))]);}}}}
(shared_s_844 = $object4577(shared_w_847,shared_h_849,shared_on_853,shared_body_862,shared_up_864,shared_side_866,shared_outline_868,shared_top_870,shared_rows_872));
shared_SHAPES_835.set(shared_m_842,shared_s_844);
return shared_s_844;
return null;}
function shared_fn858(shared_x_859:f64=NaN,shared_y_860:f64=NaN):bool{return ($logical4583=($logical4581=($logical4580=($logical4579=(shared_x_859 >= f64(0.0)),$logical4579?(shared_y_860 >= f64(0.0)):false),$logical4580?(shared_x_859 < f64(shared_w_847)):false),$logical4581?(shared_y_860 < f64(shared_h_849)):false),$logical4583?($get4582(shared_data_851,(f64((f64(shared_y_860) * f64(shared_w_847))) + f64(shared_x_859))) > f64(0.0)):false);
return false;}
function scene_hand_900(scene_t_919:f64=NaN):Record3334{let scene_k_921:f64=Math.floor((f64(scene_t_919) / f64(scene_STEP_912)));let scene_ph_923:f64=(f64(((f64(scene_t_919) - f64((f64(scene_k_921) * f64(scene_STEP_912)))))) / f64(scene_STEP_912));let scene_base_925:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(scene_k_921) * f64(TAU)))) / f64(scene_TICKS_910))));let scene_q_927:f64=(f64(TAU) / f64(scene_TICKS_910));
if((scene_ph_923 < f64(0.62)))return $object4584(scene_base_925,0.0,scene_ph_923);
if((scene_ph_923 < f64(0.72)))return $object4585((f64(scene_base_925) - f64((f64(0.1) * f64(sin((f64((f64(((f64(((f64(scene_ph_923) - f64(0.62)))) / f64(0.1)))) * f64(Math.PI))) * f64(0.5))))))),0.0,scene_ph_923);
let scene_s_929:f64=(f64(((f64(scene_ph_923) - f64(0.72)))) / f64(0.28));let scene_snap_931:f64=ease_outBack(clamp((f64(scene_s_929) / f64(0.35))),2.2);let scene_wob_933:f64=(f64((f64(exp((f64(-(scene_s_929)) * f64(6.0)))) * f64(sin((f64(scene_s_929) * f64(22.0)))))) * f64(0.05));
return $object4586((f64((f64((f64(scene_base_925) - f64((f64(0.1) * f64(((f64(1.0) - f64(clamp((f64(scene_s_929) / f64(0.2))))))))))) + f64((f64(scene_q_927) * f64(scene_snap_931))))) + f64(scene_wob_933)),exp((f64(-(scene_s_929)) * f64(5.0))),scene_ph_923);
return changetype<Record3334>(0);}
function scene_fn939(scene_t_940:f64=NaN):f64{let scene_s_942:f64=(f64(((f64(((f64(((f64(scene_t_940) - f64((f64(scene_STEP_912) * f64(0.72)))))) % f64(scene_STEP_912)))) + f64(scene_STEP_912)))) % f64(scene_STEP_912));
return exp((f64(-(scene_s_942)) * f64(4.0)));
return NaN;}
function scene_dial_902(scene_p_950:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_cx_952:f64=NaN,scene_cy_953:f64=NaN,scene_t_954:f64=NaN):void{scene_C_951=$arg1;let scene_h_956:Record3334=scene_hand_900(scene_t_954);scene_fl_958=Math.max(scene_h_956.v_flash,scene_afterglow_935(scene_t_954));
scene_p_950.disc(scene_cx_952,scene_cy_953,(f64(scene_R_914) - f64(1.0)),$get4587(scene_C_951,2.0),0.2);
scene_p_950.disc((f64(scene_cx_952) - f64((f64(scene_R_914) * f64(0.25)))),(f64(scene_cy_953) - f64((f64(scene_R_914) * f64(0.3)))),(f64(scene_R_914) * f64(0.5)),$get4588(scene_C_951,4.0),0.08);
scene_p_950.ring(scene_cx_952,scene_cy_953,(f64(scene_R_914) + f64(1.0)),1.0,$get4589(scene_C_951,0.0));
scene_p_950.ringColor(scene_cx_952,scene_cy_953,scene_R_914,2.0,scene_fn963);
scene_p_950.ring(scene_cx_952,scene_cy_953,(f64(scene_R_914) - f64(3.5)),1.0,$get4590(scene_C_951,3.0),0.6);
{let scene_i_967:f64=0.0;for(;(scene_i_967 < f64(60.0));scene_i_967++){if(((f64(scene_i_967) % f64(5.0)) == 0.0))continue;
let scene_a_969:f64=(f64(((f64(scene_i_967) / f64(60.0)))) * f64(TAU));
scene_p_950.dot((f64(scene_cx_952) + f64((f64(cos(scene_a_969)) * f64(((f64(scene_R_914) - f64(2.6))))))),(f64(scene_cy_953) + f64((f64(sin(scene_a_969)) * f64(((f64(scene_R_914) - f64(2.6))))))),$get4591(scene_C_951,4.0),0.8);}}
{let scene_i_971:f64=0.0;for(;(scene_i_971 < f64(12.0));scene_i_971++){let scene_a_973:f64=(f64(((f64(scene_i_971) / f64(12.0)))) * f64(TAU));let scene_big_975:bool=((f64(scene_i_971) % f64(3.0)) == 0.0);let scene_r0_977:f64=(f64(scene_R_914) - f64(2.5));let scene_r1_979:f64=(f64(scene_R_914) - f64(((scene_big_975?6.0:4.5))));let scene_c_981:f64=cos(scene_a_973);let scene_s_983:f64=sin(scene_a_973);
scene_p_950.line((f64(scene_cx_952) + f64((f64(scene_c_981) * f64(scene_r0_977)))),(f64(scene_cy_953) + f64((f64(scene_s_983) * f64(scene_r0_977)))),(f64(scene_cx_952) + f64((f64(scene_c_981) * f64(scene_r1_979)))),(f64(scene_cy_953) + f64((f64(scene_s_983) * f64(scene_r1_979)))),(scene_big_975?$get4592(scene_C_951,6.0):$get4593(scene_C_951,5.0)));}}
let scene_shud_985:f64=(f64((f64(scene_h_956.v_flash) * f64(sin((f64(scene_t_954) * f64(60.0)))))) * f64(0.06));let scene_ha_987:f64=(f64((f64((f64(-(Math.PI)) / f64(2.0))) + f64(2.2))) + f64(scene_shud_985));
scene_p_950.beam(scene_cx_952,scene_cy_953,(f64(scene_cx_952) + f64((f64((f64(cos(scene_ha_987)) * f64(scene_R_914))) * f64(0.5)))),(f64(scene_cy_953) + f64((f64((f64(sin(scene_ha_987)) * f64(scene_R_914))) * f64(0.5)))),2.2,$get4594(scene_C_951,5.0));
let scene_tx_989:f64=(f64(scene_cx_952) + f64((f64(cos(scene_h_956.v_ang)) * f64(((f64(scene_R_914) - f64(4.0)))))));let scene_ty_991:f64=(f64(scene_cy_953) + f64((f64(sin(scene_h_956.v_ang)) * f64(((f64(scene_R_914) - f64(4.0)))))));
scene_p_950.beamColor(scene_cx_952,scene_cy_953,scene_tx_989,scene_ty_991,2.4,scene_fn995);
scene_p_950.circle(scene_cx_952,scene_cy_953,2.0,$get4595(scene_C_951,6.0));
scene_p_950.px(scene_cx_952,scene_cy_953,$get4596(scene_C_951,1.0));
scene_p_950.glow(scene_cx_952,scene_cy_953,(f64(scene_R_914) + f64(8.0)),$get4597(scene_C_951,4.0),(f64(0.14) + f64((f64(0.2) * f64(scene_fl_958)))));
scene_p_950.glowRing(scene_cx_952,scene_cy_953,scene_R_914,3.0,$get4598(scene_C_951,5.0),(f64(0.12) + f64((f64(0.35) * f64(scene_fl_958)))));
scene_p_950.glow(scene_tx_989,scene_ty_991,5.0,$get4599(scene_C_951,6.0),(f64(0.3) + f64((f64(0.3) * f64(scene_h_956.v_flash)))));
if((scene_h_956.v_flash > f64(0.02))){let scene_s_998:f64=(f64(1.0) - f64(scene_h_956.v_flash));
scene_p_950.ring(scene_cx_952,scene_cy_953,(f64((f64(scene_R_914) + f64(2.0))) + f64((f64(10.0) * f64(scene_s_998)))),1.0,$get4600(scene_C_951,5.0),scene_h_956.v_flash);
scene_p_950.glowRing(scene_cx_952,scene_cy_953,(f64((f64(scene_R_914) + f64(2.0))) + f64((f64(10.0) * f64(scene_s_998)))),3.0,$get4601(scene_C_951,4.0),(f64(0.3) * f64(scene_h_956.v_flash)));}}
function scene_fn963(scene_v_964:f64=NaN,scene_ang_965:f64=NaN):f64{return (((sin((f64(scene_ang_965) + f64(0.8))) < f64(-(0.3)))?(((scene_fl_958 > f64(0.4))?$get4602(scene_C_951,7.0):$get4603(scene_C_951,6.0))):((scene_v_964 > f64(0.5))?$get4604(scene_C_951,5.0):$get4605(scene_C_951,4.0))));
return NaN;}
function scene_fn995(scene_u_996:f64=NaN,$arg1:f64=NaN):f64{return (((scene_u_996 > f64(0.8))?$get4606(scene_C_951,7.0):$get4607(scene_C_951,6.0)));
return NaN;}
function scene_drawBack_904(scene_p_1004:Writer=changetype<Writer>(0),scene_t_1005:f64=NaN,scene_o_1006:Record1086=changetype<Record1086>(0)):void{let scene_C_1008:Array<f64>=fit(scene_o_1006.v_palette,8.0);let scene_a_1010:MaskActor=scene_o_1006.v_actor;
scene_dial_902(scene_p_1004,scene_C_1008,0.0,(f64(scene_a_1010.y) + f64(3.0)),scene_t_1005);
let scene_lag_1012:f64=scene_afterglow_935(scene_t_1005);
if((scene_lag_1012 > f64(0.05)))scene_p_1004.outline(scene_a_1010.mask,(f64((f64(scene_a_1010.x) - f64(1.0))) - f64(round((f64(2.0) * f64(scene_lag_1012))))),scene_a_1010.y,$get4608(scene_C_1008,5.0),(f64(0.55) * f64(scene_lag_1012)));}
function scene_draw_906($arg0:Writer=changetype<Writer>(0),scene_t_1019:f64=NaN,scene_o_1020:Record1086=changetype<Record1086>(0)):void{scene_p_1018=$arg0;scene_C_1022=fit(scene_o_1020.v_palette,8.0);scene_a_1024=scene_o_1020.v_actor;let scene_S_1026:Record3256|null=shared_shape_833(scene_a_1024);let scene_fl_1028:f64=Math.max(scene_hand_900(scene_t_1019).v_flash,scene_afterglow_935(scene_t_1019));
{const $items4609=scene_S_1026!.v_body;for(let $i4610:i32=0;$i4610<$items4609.length;$i4610++){const $bind4611:Array<f64>=$items4609[$i4610];let scene_mx_1031:f64=$bind4611[0];let scene_my_1033:f64=$bind4611[1];scene_p_1018.blend((f64(scene_a_1024.x) + f64(scene_mx_1031)),(f64(scene_a_1024.y) + f64(scene_my_1033)),$get4612(scene_C_1022,5.0),(f64(0.08) + f64((f64(0.12) * f64(scene_fl_1028)))));}}
$cycle4613(scene_t_1019,scene_D_908,6.0,(f64(scene_o_1020.v_seed) + f64(3.0)),scene_fn1037,scene_fn1044);}
function scene_fn1037(scene_r_1038:Rng=changetype<Rng>(0)):f64{return scene_r_1038.range(1.6,2.2);
return NaN;}
function scene_fn1044(scene_age_1045:f64=NaN,scene_life_1046:f64=NaN,scene_r_1047:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_side_1049:f64=((scene_r_1047.next() < f64(0.5))?-(1.0):1.0);let scene_x_1051:f64=(f64(scene_side_1049) * f64(scene_r_1047.range(10.0,17.0)));scene_y0_1053=(f64(scene_a_1024.y) + f64(scene_r_1047.range(6.0,22.0)));scene_v0_1055=scene_r_1047.range(18.0,30.0);scene_k_1057=1.1;
let scene_yAt_1059:((a0:f64)=>f64)=scene_fn1063;
let scene_y_1066:f64=scene_yAt_1059(scene_age_1045);let scene_u_1068:f64=(f64(scene_age_1045) / f64(scene_life_1046));
if((scene_y_1066 < f64(-(1.0)))){{const $items4614=[[0.22,0.35],[0.11,0.6]];for(let $i4615:i32=0;$i4615<$items4614.length;$i4615++){const $bind4616:Array<f64>=$items4614[$i4615];let scene_lag_1071:f64=$bind4616[0];let scene_al_1073:f64=$bind4616[1];if((scene_age_1045 > f64(scene_lag_1071)))scene_p_1018.dot(scene_x_1051,scene_yAt_1059((f64(scene_age_1045) - f64(scene_lag_1071))),$get4617(scene_C_1022,4.0),scene_al_1073);}}
scene_p_1018.px(scene_x_1051,(f64(scene_y_1066) - f64(1.0)),$get4618(scene_C_1022,5.0));
scene_p_1018.px(scene_x_1051,scene_y_1066,$get4619(scene_C_1022,6.0));
scene_p_1018.px(scene_x_1051,(f64(scene_y_1066) + f64(1.0)),$get4620(scene_C_1022,5.0));
scene_p_1018.px((f64(scene_x_1051) - f64(1.0)),(f64(scene_y_1066) + f64(1.0)),$get4621(scene_C_1022,4.0));
scene_p_1018.px((f64(scene_x_1051) - f64(1.0)),scene_y_1066,$get4622(scene_C_1022,7.0));
scene_p_1018.glow(scene_x_1051,scene_y_1066,4.0,$get4623(scene_C_1022,5.0),(f64(0.3) * f64(((f64(1.0) - f64(scene_u_1068))))));}else {let scene_g_1075:f64=scene_age_1045;
while(($logical4624=(scene_g_1075 > f64(0.0)),$logical4624?(scene_yAt_1059(scene_g_1075) >= f64(-(1.0))):false))(scene_g_1075 -= 0.02);
let scene_s_1077:f64=clamp((f64(((f64(scene_age_1045) - f64(scene_g_1075)))) / f64(0.9)));
if((scene_s_1077 < f64(1.0))){let scene_rx_1079:f64=(f64(1.0) + f64((f64(7.0) * f64(Math.sqrt(scene_s_1077)))));let scene_c_1081:f64=((scene_s_1077 < f64(0.3))?$get4625(scene_C_1022,6.0):$get4626(scene_C_1022,5.0));
{const $items4627=[-(1.0),1.0];for(let $i4628:i32=0;$i4628<$items4627.length;$i4628++){let scene_sd_1083:f64=$items4627[$i4628];scene_p_1018.line((f64(scene_x_1051) + f64((f64(scene_sd_1083) * f64(scene_rx_1079)))),-(0.5),(f64(scene_x_1051) + f64((f64(scene_sd_1083) * f64(((f64(scene_rx_1079) - f64(1.5))))))),-(0.5),scene_c_1081,(f64(((f64(1.0) - f64(scene_s_1077)))) * f64(1.2)));}}
{let scene_dx_1085:f64=(f64(-(scene_rx_1079)) + f64(2.0));for(;(scene_dx_1085 <= f64((f64(scene_rx_1079) - f64(2.0))));(scene_dx_1085 += 1.0))scene_p_1018.dot((f64(scene_x_1051) + f64(scene_dx_1085)),-(1.5),$get4629(scene_C_1022,4.0),(f64((f64(((f64(1.0) - f64(scene_s_1077)))) * f64(0.5))) * f64(((f64(1.0) - f64((f64(Math.abs(scene_dx_1085)) / f64(scene_rx_1079))))))));}
scene_p_1018.glow(scene_x_1051,-(1.0),(f64(4.0) + f64(scene_rx_1079)),$get4630(scene_C_1022,4.0),(f64(0.12) * f64(((f64(1.0) - f64(scene_s_1077))))));}}}
function scene_fn1063(scene_g_1064:f64=NaN):f64{return (f64((f64(scene_y0_1053) + f64((f64(((f64(scene_v0_1055) * f64(((f64(1.0) - f64(exp((f64(-(scene_k_1057)) * f64(scene_g_1064)))))))))) / f64(scene_k_1057))))) + f64((f64(4.0) * f64(scene_g_1064))));
return NaN;}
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
let support_PF_612:Record1651=$object4631(1.0,2.0,4.0);
let support_B_614:Record1663=$object4632(0.0,1.0,2.0);
let shared_SHAPES_835:Map<MaskBits,Record3256|null>=new Map<MaskBits,Record3256|null>();
let scene_D_908:f64=2.4;let scene_TICKS_910:f64=4.0;let scene_STEP_912:f64=(f64(scene_D_908) / f64(scene_TICKS_910));let scene_R_914:f64=18.0;
let scene_afterglow_935:((a0:f64)=>f64)=scene_fn939;
function $array4517(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4518():Record470{const r=new Record470();return r;}
function $get4520(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4521(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4523(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4527(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4528(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4529():Record511{const r=new Record511();return r;}
function $get4531(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4533(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4535(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4538(a0:f64):Record1574{const r=new Record1574();r.v_length=a0;return r;}
function $from4540(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4542(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4543(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4546(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4548(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4549(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4551():Record2494{const r=new Record2494();return r;}
function $array4552(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4577(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3256|null{const r=new Record3256();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get4582(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4584(a0:f64,a1:f64,a2:f64):Record3334{const r=new Record3334();r.v_ang=a0;r.v_flash=a1;r.v_ph=a2;return r;}
function $object4585(a0:f64,a1:f64,a2:f64):Record3334{const r=new Record3334();r.v_ang=a0;r.v_flash=a1;r.v_ph=a2;return r;}
function $object4586(a0:f64,a1:f64,a2:f64):Record3334{const r=new Record3334();r.v_ang=a0;r.v_flash=a1;r.v_ph=a2;return r;}
function $get4587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4588(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4589(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4590(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4591(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4592(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4596(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4599(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4604(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4606(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4607(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4608(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4613(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4617(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4619(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4621(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4622(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4623(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4625(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4626(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4631(a0:f64,a1:f64,a2:f64):Record1651{const r=new Record1651();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4632(a0:f64,a1:f64,a2:f64):Record1663{const r=new Record1663();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4634(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1708|null,a12:f64,a13:f64):Record1708|null{const r=new Record1708();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4636(a:Array<Record1708|null>,i:f64):Record1708|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4643(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4645(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4646(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4647(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4650():Record1673{const r=new Record1673();return r;}

export function drawNative(time:f64):void{const o=new Record1086();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_904(canvas,time%2.4,o);scene_draw_906(canvas,time%2.4,o);}
