// Native port of status/petrified; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1622{v_length:f64=NaN;}
class Record2542{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3304{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record1134{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3441{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3469{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3599{v_x:f64=NaN;v_y:f64=NaN;v_up:f64=NaN;v_c:f64=NaN;}
class Record3791{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1756{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class616{v_list:Array<Record1756|null>=changetype<Array<Record1756|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record3469=$object5657()){(this.v_list = []);
(this.v_ground = ($nullish5658=support_opts_622.v_ground,($nullish5658==null?(support_fn625):$nullish5658)));}
add(support_b_632:Record1756|null=null):void{let support_life_634:f64=($nullish5640=support_b_632!.v_life,(isNaN($nullish5640)?1.0:$nullish5640));
this.v_list.push($object5641(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1756|null=$get5643(this.v_list,support_i_646);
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
if(($logical5645=($logical5644=(support_b_648!.v_g <= f64(0.0)),$logical5644?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5645?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5646=(support_b_648!.v_bounce > f64(0.0)),$logical5646?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5647=this.v_list;for(let $i5648:i32=0;$i5648<$items5647.length;$i5648++){let support_b_660:Record1756|null=$items5647[$i5648];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5650(((($nullish5651=support_b_660!.v_ramp,($nullish5651==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5651))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5652(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5653(support_R_670,(f64(support_n_672) - f64(1.0))):$get5654(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5655(support_R_670,(f64(support_n_672) - f64(3.0))):$get5656(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1699{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1711{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5471:bool=false;
let $logical5480:f64=NaN;
let $logical5481:f64=NaN;
let $logical5500:bool=false;
let $nullish5508:f64=NaN;
let $nullish5509:f64=NaN;
let $logical5510:bool=false;
let $logical5511:bool=false;
let $logical5512:bool=false;
let $logical5513:bool=false;
let $logical5515:bool=false;
let $logical5517:bool=false;
let $logical5518:bool=false;
let $logical5520:bool=false;
let $logical5527:bool=false;
let $logical5528:bool=false;
let $logical5529:bool=false;
let $logical5530:f64=NaN;
let $logical5534:bool=false;
let $logical5535:bool=false;
let $logical5536:bool=false;
let $logical5538:bool=false;
let $logical5554:bool=false;
let $logical5555:bool=false;
let $logical5559:bool=false;
let $logical5560:bool=false;
let $logical5575:bool=false;
let $logical5578:bool=false;
let $logical5579:bool=false;
let $logical5583:bool=false;
let $logical5584:bool=false;
let $logical5593:bool=false;
let $logical5596:f64=NaN;
let $logical5605:f64=NaN;
let $logical5621:bool=false;
let $logical5625:bool=false;
let $logical5628:bool=false;
let $nullish5640:f64=NaN;
let $logical5644:bool=false;
let $logical5645:bool=false;
let $logical5646:bool=false;
let $nullish5649:Array<f64>=changetype<Array<f64>>(0);
let $nullish5651:Array<f64>=changetype<Array<f64>>(0);
let $nullish5658:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_settled_1004:bool=false;
let scene_broke_1002:bool=false;
let scene_t_1000:f64=NaN;
let scene_walk_981:((a0:f64,a1:f64,a2:f64,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>void)>(0);
let scene_oy_979:f64=NaN;
let scene_ox_977:f64=NaN;
let scene_cracks_975:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_stone_959:Array<Record3599|null>=changetype<Array<Record3599|null>>(0);
let scene_front_952:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lights_950:Lights=changetype<Lights>(0);
let scene_bits_948:support_Class616=changetype<support_Class616>(0);
let scene_ps_946:Particles=changetype<Particles>(0);
let scene_R_939:Rng=changetype<Rng>(0);
let scene_H_937:f64=NaN;
let scene_S_935:Record3304|null=null;
let scene_a_933:MaskActor=changetype<MaskActor>(0);
let scene_C_931:Array<f64>=changetype<Array<f64>>(0);
let scene_o_929:Record1134=changetype<Record1134>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5471=(numbers_t_412 <= f64(numbers_t0_413)),$logical5471?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5472((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5473()):Array<Array<f64>|null>{const $bind5474:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5474.v_jag)?0.22:$bind5474.v_jag);let shape_depth_482:f64=(isNaN($bind5474.v_depth)?5.0:$bind5474.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5475(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5477:Array<f64>|null=$get5476(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5477![0];let shape_ay_495:f64=$bind5477![1];const $bind5479:Array<f64>|null=$get5478(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5479![0];let shape_by_500:f64=$bind5479![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5483(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5480=shape_L_506,truth($logical5480)?$logical5480:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5481=shape_L_506,truth($logical5481)?$logical5481:1.0)))))) * f64(shape_off_508))))],$get5482(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5484()):Array<Array<Array<f64>|null>>{const $bind5485:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5485.v_count)?3.0:$bind5485.v_count);let shape_len_520:f64=(isNaN($bind5485.v_len)?20.0:$bind5485.v_len);let shape_jag_522:f64=(isNaN($bind5485.v_jag)?0.3:$bind5485.v_jag);let shape_spread_524:f64=(isNaN($bind5485.v_spread)?0.9:$bind5485.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5487:Array<f64>|null=$get5486(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5487![0];let shape_y_535:f64=$bind5487![1];const $bind5489:Array<f64>|null=$get5488(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5489![0];let shape_py_540:f64=$bind5489![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5490(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5495(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5497((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5498(support_R_704,(f64(support_n_706) - f64(2.0))):$get5499(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5500=(support_r_736 <= f64(0.0)),$logical5500?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5501((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5502(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5503(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5504(support_R_747,(f64(support_n_749) - f64(3.0))):$get5505(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2542=$object5506()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5507((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5508=support_opts_783.v_a,(isNaN($nullish5508)?1.0:$nullish5508));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5509=support_opts_783.v_glint,(isNaN($nullish5509)?-(1.0):$nullish5509));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5513=($logical5511=($logical5510=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5510?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5511?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5513?true:(($logical5512=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5512?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5514(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5515=(support_glint_802 >= f64(0.0)),$logical5515?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5516(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5518=($logical5517=(support_u_813 >= f64(0.0)),$logical5517?(support_u_813 <= f64(1.0)):false),$logical5518?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_840:MaskActor=changetype<MaskActor>(0)):Record3304|null{let shared_m_842:MaskBits=shared_a_840.mask;
let shared_s_844:Record3304|null=(shared_SHAPES_835.has(shared_m_842)?shared_SHAPES_835.get(shared_m_842):null);
if((shared_s_844!=null))return shared_s_844;
const $bind5519:MaskBits=shared_m_842;shared_w_847=$bind5519.w;shared_h_849=$bind5519.h;shared_data_851=$bind5519.data;let shared_on_853:((a0:f64,a1:f64)=>bool)=shared_fn858;
let shared_body_862:Array<Array<f64>|null>=[];let shared_up_864:Array<Array<f64>>=[];let shared_side_866:Array<Array<f64>>=[];let shared_outline_868:Array<Array<f64>>=[];let shared_top_870:Array<f64>=[];let shared_rows_872:Array<Array<f64>>=[];
{let shared_x_874:f64=0.0;for(;(shared_x_874 < f64(shared_w_847));shared_x_874++){let shared_y_876:f64=0.0;
while(($logical5520=(shared_y_876 < f64(shared_h_849)),$logical5520?!(shared_on_853(shared_x_874,shared_y_876)):false))shared_y_876++;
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
if(($logical5529=($logical5528=($logical5527=shared_on_853((f64(shared_x_888) - f64(1.0)),shared_y_886),$logical5527?true:shared_on_853((f64(shared_x_888) + f64(1.0)),shared_y_886)),$logical5528?true:shared_on_853(shared_x_888,(f64(shared_y_886) - f64(1.0)))),$logical5529?true:shared_on_853(shared_x_888,(f64(shared_y_886) + f64(1.0))))){let shared_l_898:f64=($logical5530=hypot(shared_nx_890,shared_ny_892),truth($logical5530)?$logical5530:1.0);
shared_outline_868.push([shared_x_888,shared_y_886,(f64(shared_nx_890) / f64(shared_l_898)),(f64(shared_ny_892) / f64(shared_l_898))]);}}}}
(shared_s_844 = $object5532(shared_w_847,shared_h_849,shared_on_853,shared_body_862,shared_up_864,shared_side_866,shared_outline_868,shared_top_870,shared_rows_872));
shared_SHAPES_835.set(shared_m_842,shared_s_844);
return shared_s_844;
return null;}
function shared_fn858(shared_x_859:f64=NaN,shared_y_860:f64=NaN):bool{return ($logical5538=($logical5536=($logical5535=($logical5534=(shared_x_859 >= f64(0.0)),$logical5534?(shared_y_860 >= f64(0.0)):false),$logical5535?(shared_x_859 < f64(shared_w_847)):false),$logical5536?(shared_y_860 < f64(shared_h_849)):false),$logical5538?($get5537(shared_data_851,(f64((f64(shared_y_860) * f64(shared_w_847))) + f64(shared_x_859))) > f64(0.0)):false);
return false;}
function shared_fn906(shared_a_907:MaskActor=changetype<MaskActor>(0),shared_x_908:f64=NaN,shared_y_909:f64=NaN):f64{return (((shared_a_907.pixels!=null)?$get5539(shared_a_907.pixels,(f64((f64(shared_y_909) * f64(shared_a_907.mask.w))) + f64(shared_x_908))):(truth($get5540(shared_a_907.mask.data,(f64((f64(shared_y_909) * f64(shared_a_907.mask.w))) + f64(shared_x_908))))?4285229931.0:0.0)));
return NaN;}
function scene_fn923(scene_t_924:f64=NaN):f64{return (((scene_t_924 >= f64(scene_CREEP_913))?1.2:(f64((f64(1.2) * f64(smooth(0.0,scene_CREEP_913,scene_t_924)))) + f64((f64(0.025) * f64(sin((f64((f64(((f64(scene_t_924) / f64(scene_CREEP_913)))) * f64(TAU))) * f64(3.0)))))))));
return NaN;}
function scene_create_911($arg0:Record1134=changetype<Record1134>(0)):Record3791{scene_o_929=$arg0;scene_C_931=fit(scene_o_929.v_palette,8.0);scene_a_933=scene_o_929.v_actor;scene_S_935=shared_shape_833(scene_a_933);scene_H_937=scene_S_935!.v_h;scene_R_939=new Rng(scene_o_929.v_seed);let scene_floor_941:((a0:f64)=>f64)=scene_fn944;
scene_ps_946=new Particles(scene_R_939,scene_floor_941,[$get5546(scene_C_931,7.0),$get5547(scene_C_931,6.0),$get5548(scene_C_931,5.0),$get5549(scene_C_931,4.0)],0);
scene_bits_948=new support_Class616($object5550(scene_floor_941));scene_lights_950=new Lights();
scene_front_952=scene_fn956;
scene_stone_959=$array5551((scene_S_935!.v_body)!,scene_fn963);
scene_cracks_975=[];scene_ox_977=round((f64(scene_S_935!.v_w) * f64(0.55)));scene_oy_979=round((f64(scene_H_937) * f64(0.42)));
scene_walk_981=scene_fn988;
{let scene_i_998:f64=0.0;for(;(scene_i_998 < f64(7.0));scene_i_998++)scene_walk_981(scene_ox_977,scene_oy_979,(f64((f64(((f64(scene_i_998) / f64(7.0)))) * f64(TAU))) + f64(scene_R_939.range(-(0.3),0.3))),14.0);}
scene_t_1000=0.0;scene_broke_1002=false;scene_settled_1004=false;
return $object5552(scene_fn1008,scene_fn1091,scene_fn1095);
return changetype<Record3791>(0);}
function scene_fn944($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn956(scene_mx_957:f64=NaN):f64{return (f64(scene_level_919(scene_t_1000)) + f64((f64(0.06) * f64(tileFbm((f64(scene_mx_957) * f64(0.4)),0.5,0.0,0.0,scene_o_929.v_seed,2.0)))));
return NaN;}
function scene_fn963($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Record3599|null{const $bind5553:Array<f64>|null=$arg0;let scene_x_965:f64=$bind5553![0];let scene_y_967:f64=$bind5553![1];let scene_tone_969:f64=clamp((f64(((f64(luma(shared_colorAt_900(scene_a_933,scene_x_965,scene_y_967))) - f64(0.06)))) / f64(0.78)));let scene_mottle_971:f64=tileFbm((f64(scene_x_965) * f64(0.32)),(f64(scene_y_967) * f64(0.32)),0.0,0.0,(f64(scene_o_929.v_seed) + f64(5.0)),2.0);
let scene_i_973:f64=(f64(1.0) + f64(round((f64((f64(scene_tone_969) * f64(4.6))) + f64((f64(scene_mottle_971) * f64(1.1)))))));
if(($logical5554=!(scene_S_935!.v_on((f64(scene_x_965) - f64(1.0)),scene_y_967)),$logical5554?true:!(scene_S_935!.v_on(scene_x_965,(f64(scene_y_967) - f64(1.0))))))(scene_i_973 += 1.0);else if(($logical5555=!(scene_S_935!.v_on((f64(scene_x_965) + f64(1.0)),scene_y_967)),$logical5555?true:!(scene_S_935!.v_on(scene_x_965,(f64(scene_y_967) + f64(1.0))))))(scene_i_973 -= 1.0);
return $object5556(scene_x_965,scene_y_967,(f64(1.0) - f64((f64(((f64(scene_y_967) + f64(0.5)))) / f64(scene_H_937)))),$get5557(scene_C_931,clamp(scene_i_973,1.0,6.0)));
return null;}
function scene_fn988(scene_x_989:f64=NaN,scene_y_990:f64=NaN,scene_ang_991:f64=NaN,scene_len_992:f64=NaN):void{let scene_pts_994:Array<Array<f64>|null>=[[scene_x_989,scene_y_990]];
{let scene_s_996:f64=0.0;for(;(scene_s_996 < f64(scene_len_992));scene_s_996++){(scene_ang_991 += scene_R_939.range(-(0.55),0.55));
(scene_x_989 += (f64(cos(scene_ang_991)) * f64(scene_R_939.range(1.4,2.4))));
(scene_y_990 += (f64(sin(scene_ang_991)) * f64(scene_R_939.range(1.4,2.4))));
if(!(scene_S_935!.v_on(Math.floor(scene_x_989),Math.floor(scene_y_990))))break;
scene_pts_994.push([scene_x_989,scene_y_990]);
if(($logical5560=($logical5559=(scene_pts_994.length > f64(3.0)),$logical5559?(scene_cracks_975.length < f64(16.0)):false),$logical5560?scene_R_939.chance(0.14):false))scene_walk_981(scene_x_989,scene_y_990,(f64(scene_ang_991) + f64((f64(scene_R_939.sign()) * f64(scene_R_939.range(0.6,1.2))))),(f64(scene_len_992) / f64(2.0)));}}
scene_cracks_975.push(scene_pts_994);}
function scene_fn1008(scene_dt_1009:f64=NaN):void{(scene_t_1000 += scene_dt_1009);
if((scene_t_1000 < f64(scene_CREEP_913))){let scene_rate_1011:f64=(f64(60.0) * f64(scene_dt_1009));
{let scene_n_1013:f64=0.0;for(;(scene_n_1013 < f64(scene_rate_1011));scene_n_1013++){if(!(scene_R_939.chance(0.5)))continue;
const $bind5563:Array<f64>|null=$get5562(scene_S_935!.v_body,scene_R_939.int(0.0,(f64(scene_S_935!.v_body.length) - f64(1.0))));let scene_mx_1016:f64=$bind5563![0];let scene_my_1018:f64=$bind5563![1];
if((Math.abs((f64((f64(1.0) - f64((f64(((f64(scene_my_1018) + f64(0.5)))) / f64(scene_H_937))))) - f64(scene_front_952(scene_mx_1016)))) > f64(0.04)))continue;
let scene_x_1020:f64=(f64((f64(scene_a_933.x) + f64(scene_mx_1016))) + f64(0.5));let scene_y_1022:f64=(f64(scene_a_933.y) + f64(scene_my_1018));let scene_side_1024:f64=((scene_mx_1016 < f64((f64(scene_S_935!.v_w) / f64(2.0))))?-(1.0):1.0);
scene_ps_946.spawn(11.0,scene_x_1020,scene_y_1022,(f64(scene_side_1024) * f64(scene_R_939.range(15.0,60.0))),-(scene_R_939.range(30.0,90.0)),scene_R_939.range(0.6,1.1),[$get5567(scene_C_931,4.0),$get5568(scene_C_931,5.0),$get5569(scene_C_931,6.0)][i32(Math.floor(scene_R_939.next()*[$get5570(scene_C_931,4.0),$get5571(scene_C_931,5.0),$get5572(scene_C_931,6.0)].length))],(scene_R_939.chance(0.3)?2.0:1.0));
if(scene_R_939.chance(0.3))scene_ps_946.spawn(5.0,(f64(scene_x_1020) + f64((f64(scene_side_1024) * f64(2.0)))),scene_y_1022,(f64(scene_side_1024) * f64(scene_R_939.range(10.0,30.0))),-(scene_R_939.range(4.0,14.0)),scene_R_939.range(0.4,0.7),$get5573(scene_C_931,4.0),scene_R_939.range(1.5,2.6));
if(scene_R_939.chance(0.25))scene_ps_946.spawn(1.0,scene_x_1020,scene_y_1022,(f64(scene_side_1024) * f64(scene_R_939.range(40.0,90.0))),-(scene_R_939.range(20.0,70.0)),scene_R_939.range(0.15,0.3),$get5574(scene_C_931,7.0),0.5);}}}
if(($logical5575=!(scene_settled_1004),$logical5575?(scene_t_1000 >= f64(scene_CREEP_913)):false)){(scene_settled_1004 = true);
scene_lights_950.add(0.0,(f64(scene_a_933.y) + f64((f64(scene_H_937) * f64(0.5)))),34.0,$get5576(scene_C_931,6.0),0.35,0.3);
{let scene_i_1026:f64=0.0;for(;(scene_i_1026 < f64(8.0));scene_i_1026++)scene_ps_946.spawn(5.0,scene_R_939.range(-(8.0),8.0),-(scene_R_939.range(0.0,2.0)),(f64(scene_R_939.sign()) * f64(scene_R_939.range(20.0,50.0))),-(scene_R_939.range(2.0,10.0)),scene_R_939.range(0.6,1.0),$get5577(scene_C_931,3.0),scene_R_939.range(2.0,3.5));}}
if(($logical5579=($logical5578=(scene_t_1000 > f64((f64(scene_CREEP_913) + f64(0.2)))),$logical5578?(scene_t_1000 < f64(scene_SHATTER_917)):false),$logical5579?scene_R_939.chance((f64(1.6) * f64(scene_dt_1009))):false)){const $bind5581:Array<f64>|null=$get5580(scene_S_935!.v_body,scene_R_939.int(0.0,(f64(scene_S_935!.v_body.length) - f64(1.0))));let scene_mx_1029:f64=$bind5581![0];let scene_my_1031:f64=$bind5581![1];
if(!(scene_S_935!.v_on(scene_mx_1029,(f64(scene_my_1031) + f64(1.0)))))scene_ps_946.spawn(11.0,(f64((f64(scene_a_933.x) + f64(scene_mx_1029))) + f64(0.5)),(f64((f64(scene_a_933.y) + f64(scene_my_1031))) + f64(1.0)),scene_R_939.range(-(8.0),8.0),0.0,scene_R_939.range(0.8,1.2),$get5582(scene_C_931,3.0),1.0);}
if(($logical5584=($logical5583=(scene_t_1000 >= f64(scene_CRACK_915)),$logical5583?(scene_t_1000 < f64(scene_SHATTER_917)):false),$logical5584?scene_R_939.chance((f64(12.0) * f64(scene_dt_1009))):false)){let scene_pts_1033:Array<Array<f64>|null>=scene_cracks_975[i32(Math.floor(scene_R_939.next()*scene_cracks_975.length))];const $bind5586:Array<f64>|null=$get5585(scene_pts_1033,Math.floor((f64(scene_R_939.next()) * f64(scene_pts_1033.length))));let scene_x_1036:f64=$bind5586![0];let scene_y_1038:f64=$bind5586![1];
scene_ps_946.spawn(11.0,(f64(scene_a_933.x) + f64(scene_x_1036)),(f64(scene_a_933.y) + f64(scene_y_1038)),scene_R_939.range(-(40.0),40.0),-(scene_R_939.range(30.0,80.0)),scene_R_939.range(0.5,0.9),[$get5589(scene_C_931,5.0),$get5590(scene_C_931,6.0)][i32(Math.floor(scene_R_939.next()*[$get5591(scene_C_931,5.0),$get5592(scene_C_931,6.0)].length))],1.0);}
if(($logical5593=!(scene_broke_1002),$logical5593?(scene_t_1000 >= f64(scene_SHATTER_917)):false)){(scene_broke_1002 = true);
scene_lights_950.add(0.0,(f64(scene_a_933.y) + f64((f64(scene_H_937) * f64(0.45)))),46.0,$get5594(scene_C_931,6.0),0.7,0.5);
scene_lights_950.add(0.0,(f64(scene_a_933.y) + f64((f64(scene_H_937) * f64(0.45)))),30.0,WHITE,0.7,0.12);
let scene_cx_1040:f64=(f64(scene_a_933.x) + f64(scene_ox_977));let scene_cy_1042:f64=(f64(scene_a_933.y) + f64(scene_oy_979));
{let scene_i_1044:f64=0.0;for(;(scene_i_1044 < f64(18.0));scene_i_1044++){let scene_q_1046:Record3599|null=$get5595(scene_stone_959,scene_R_939.int(0.0,(f64(scene_stone_959.length) - f64(1.0))));let scene_x_1048:f64=(f64((f64(scene_a_933.x) + f64(scene_q_1046!.v_x))) + f64(0.5));let scene_y_1050:f64=(f64((f64(scene_a_933.y) + f64(scene_q_1046!.v_y))) + f64(0.5));let scene_dx_1052:f64=(f64(scene_x_1048) - f64(scene_cx_1040));let scene_dy_1054:f64=(f64(scene_y_1050) - f64(scene_cy_1042));let scene_d_1056:f64=($logical5596=hypot(scene_dx_1052,scene_dy_1054),truth($logical5596)?$logical5596:1.0);let scene_sp_1058:f64=scene_R_939.range(35.0,110.0);
scene_bits_948.add($object5597(support_B_614.v_CHUNK,scene_x_1048,scene_y_1050,(f64(((f64(scene_dx_1052) / f64(scene_d_1056)))) * f64(scene_sp_1058)),(f64((f64((f64(((f64(scene_dy_1054) / f64(scene_d_1056)))) * f64(scene_sp_1058))) * f64(0.6))) - f64(scene_R_939.range(60.0,160.0))),1.0,0.4,0.3,scene_R_939.range(1.1,1.5),scene_R_939.range(0.0,TAU),scene_R_939.range(-(14.0),14.0),scene_R_939.range(1.3,2.8),[$get5598(scene_C_931,0.0),$get5599(scene_C_931,2.0),$get5600(scene_C_931,3.0),$get5601(scene_C_931,5.0),$get5602(scene_C_931,6.0)]));}}
{const $items5603=scene_stone_959;for(let $i5604:i32=0;$i5604<$items5603.length;$i5604++){let scene_q_1060:Record3599|null=$items5603[$i5604];{if((rand(scene_q_1060!.v_x,scene_q_1060!.v_y,9.0) > f64(0.22)))continue;
let scene_x_1062:f64=(f64((f64(scene_a_933.x) + f64(scene_q_1060!.v_x))) + f64(0.5));let scene_y_1064:f64=(f64((f64(scene_a_933.y) + f64(scene_q_1060!.v_y))) + f64(0.5));let scene_dx_1066:f64=(f64(scene_x_1062) - f64(scene_cx_1040));let scene_dy_1068:f64=(f64(scene_y_1064) - f64(scene_cy_1042));let scene_d_1070:f64=($logical5605=hypot(scene_dx_1066,scene_dy_1068),truth($logical5605)?$logical5605:1.0);let scene_sp_1072:f64=scene_R_939.range(40.0,130.0);
scene_ps_946.spawn(11.0,scene_x_1062,scene_y_1064,(f64(((f64(scene_dx_1066) / f64(scene_d_1070)))) * f64(scene_sp_1072)),(f64((f64((f64(((f64(scene_dy_1068) / f64(scene_d_1070)))) * f64(scene_sp_1072))) * f64(0.6))) - f64(scene_R_939.range(40.0,140.0))),scene_R_939.range(0.9,1.4),scene_q_1060!.v_c,(scene_R_939.chance(0.35)?2.0:1.0));}}}
{let scene_i_1074:f64=0.0;for(;(scene_i_1074 < f64(16.0));scene_i_1074++){let scene_an_1076:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_939.range(-(1.4),1.4)));let scene_sp_1078:f64=scene_R_939.range(50.0,120.0);
scene_bits_948.add($object5606(support_B_614.v_SHARD,(f64(scene_cx_1040) + f64(scene_R_939.range(-(5.0),5.0))),(f64(scene_cy_1042) + f64(scene_R_939.range(-(8.0),8.0))),(f64(cos(scene_an_1076)) * f64(scene_sp_1078)),(f64(sin(scene_an_1076)) * f64(scene_sp_1078)),0.8,0.6,0.3,scene_R_939.range(0.9,1.4),scene_R_939.range(0.0,TAU),scene_R_939.range(-(18.0),18.0),scene_R_939.range(1.5,3.0),[$get5610(scene_C_931,5.0),$get5611(scene_C_931,6.0),$get5612(scene_C_931,7.0)][i32(Math.floor(scene_R_939.next()*[$get5613(scene_C_931,5.0),$get5614(scene_C_931,6.0),$get5615(scene_C_931,7.0)].length))]));}}
{let scene_i_1080:f64=0.0;for(;(scene_i_1080 < f64(6.0));scene_i_1080++)scene_ps_946.spawn(6.0,(f64(scene_cx_1040) + f64(scene_R_939.range(-(12.0),12.0))),(f64(scene_cy_1042) + f64(scene_R_939.range(-(10.0),14.0))),scene_R_939.range(-(10.0),10.0),-(scene_R_939.range(5.0,20.0)),scene_R_939.range(0.4,0.9),$get5616(scene_C_931,6.0),scene_R_939.range(1.0,2.2),scene_R_939.range(0.05,0.4));}
{let scene_i_1082:f64=0.0;for(;(scene_i_1082 < f64(12.0));scene_i_1082++){let scene_side_1084:f64=scene_R_939.sign();
scene_ps_946.spawn(8.0,(f64(scene_side_1084) * f64(scene_R_939.range(0.0,8.0))),-(scene_R_939.range(1.0,6.0)),(f64(scene_side_1084) * f64(scene_R_939.range(20.0,60.0))),-(scene_R_939.range(4.0,16.0)),scene_R_939.range(0.9,1.4),$get5617(scene_C_931,4.0),scene_R_939.range(2.4,4.0),scene_R_939.range(0.0,0.08),0.0);}}
{let scene_i_1086:f64=0.0;for(;(scene_i_1086 < f64(6.0));scene_i_1086++)scene_ps_946.spawn(8.0,scene_R_939.range(-(6.0),6.0),(f64(scene_a_933.y) + f64((f64(scene_H_937) * f64(scene_R_939.range(0.3,0.8))))),scene_R_939.range(-(20.0),20.0),-(scene_R_939.range(10.0,30.0)),scene_R_939.range(1.0,1.5),$get5618(scene_C_931,3.0),scene_R_939.range(3.0,4.5),scene_R_939.range(0.0,0.1),0.0);}}
scene_bits_948.update(scene_dt_1009);
{const $items5619=scene_bits_948.v_list;for(let $i5620:i32=0;$i5620<$items5619.length;$i5620++){let scene_b_1088:Record1756|null=$items5619[$i5620];if(($logical5621=scene_b_1088!.v_rest,$logical5621?!(scene_b_1088!.v_dusted):false)){(scene_b_1088!.v_dusted = true);
scene_ps_946.spawn(5.0,scene_b_1088!.v_x,-(0.5),scene_R_939.range(-(20.0),20.0),-(scene_R_939.range(2.0,10.0)),scene_R_939.range(0.3,0.6),$get5622(scene_C_931,3.0),scene_R_939.range(1.2,2.2));}}}
scene_ps_946.update(scene_dt_1009);
scene_lights_950.update(scene_dt_1009);}
function scene_fn1091(scene_p_1092:Writer=changetype<Writer>(0)):void{scene_ps_946.draw(1);}
function scene_fn1095(scene_p_1096:Writer=changetype<Writer>(0)):void{if((scene_t_1000 < f64(scene_SHATTER_917))){let scene_sh_1098:f64=((scene_t_1000 >= f64(scene_CRACK_915))?round((f64((f64(sin((f64(scene_t_1000) * f64(90.0)))) * f64(Math.min(1.0,(f64(((f64(scene_t_1000) - f64(scene_CRACK_915)))) / f64(((f64(scene_SHATTER_917) - f64(scene_CRACK_915))))))))) * f64(1.2))):0.0);
let scene_white_1100:bool=(scene_t_1000 > f64((f64(scene_SHATTER_917) - f64(0.035))));
{const $items5623=scene_stone_959;for(let $i5624:i32=0;$i5624<$items5623.length;$i5624++){let scene_q_1102:Record3599|null=$items5623[$i5624];{let scene_f_1104:f64=scene_front_952(scene_q_1102!.v_x);let scene_d_1106:f64=(f64(scene_f_1104) - f64(scene_q_1102!.v_up));
if((scene_d_1106 < f64(0.0)))continue;
let scene_x_1108:f64=(f64((f64(scene_a_933.x) + f64(scene_q_1102!.v_x))) + f64(scene_sh_1098));let scene_y_1110:f64=(f64(scene_a_933.y) + f64(scene_q_1102!.v_y));
if(($logical5625=(scene_d_1106 < f64(0.035)),$logical5625?(scene_t_1000 < f64(scene_CREEP_913)):false))scene_p_1096.px(scene_x_1108,scene_y_1110,((rand(scene_q_1102!.v_x,scene_q_1102!.v_y,Math.floor((f64(scene_t_1000) * f64(24.0)))) < f64(0.5))?$get5626(scene_C_931,7.0):$get5627(scene_C_931,6.0)));else if(($logical5628=(scene_d_1106 < f64(0.07)),$logical5628?(scene_t_1000 < f64(scene_CREEP_913)):false))scene_p_1096.px(scene_x_1108,scene_y_1110,$get5629(scene_C_931,5.0));else scene_p_1096.px(scene_x_1108,scene_y_1110,(scene_white_1100?WHITE:scene_q_1102!.v_c));}}}
if((scene_t_1000 < f64(scene_CREEP_913))){let scene_mx_1112:f64=0.0;for(;(scene_mx_1112 < f64(scene_S_935!.v_w));(scene_mx_1112 += 2.0)){let scene_my_1114:f64=Math.floor((f64(((f64(1.0) - f64(scene_front_952(scene_mx_1112))))) * f64(scene_H_937)));
if(scene_S_935!.v_on(scene_mx_1112,scene_my_1114))scene_p_1096.glow((f64(scene_a_933.x) + f64(scene_mx_1112)),(f64(scene_a_933.y) + f64(scene_my_1114)),5.0,$get5630(scene_C_931,6.0),0.18);}}
if((scene_t_1000 >= f64(scene_CRACK_915))){let scene_k_1116:f64=clamp((f64(((f64(scene_t_1000) - f64(scene_CRACK_915)))) / f64(0.3)));
{const $items5631=scene_cracks_975;for(let $i5632:i32=0;$i5632<$items5631.length;$i5632++){let scene_pts_1118:Array<Array<f64>|null>=$items5631[$i5632];{let scene_i_1120:f64=0.0;let scene_n_1122:f64=Math.floor((f64(scene_pts_1118.length) * f64(scene_k_1116)));for(;(scene_i_1120 < f64(scene_n_1122));scene_i_1120++){const $bind5634:Array<f64>|null=$get5633(scene_pts_1118,scene_i_1120);let scene_x_1125:f64=$bind5634![0];let scene_y_1127:f64=$bind5634![1];let scene_px_1129:f64=(f64(Math.floor((f64(scene_a_933.x) + f64(scene_x_1125)))) + f64(scene_sh_1098));let scene_py_1131:f64=Math.floor((f64(scene_a_933.y) + f64(scene_y_1127)));let scene_fresh_1133:bool=(scene_i_1120 > f64((f64(scene_n_1122) - f64(3.0))));
scene_p_1096.px(scene_px_1129,scene_py_1131,(scene_fresh_1133?WHITE:$get5635(scene_C_931,0.0)));
if(!(scene_fresh_1133))scene_p_1096.px(scene_px_1129,(f64(scene_py_1131) - f64(1.0)),$get5636(scene_C_931,6.0));}}}}
scene_p_1096.glow((f64(scene_a_933.x) + f64(scene_ox_977)),(f64(scene_a_933.y) + f64(scene_oy_979)),12.0,$get5637(scene_C_931,6.0),(f64(0.25) * f64(scene_k_1116)));}}
scene_bits_948.draw(scene_p_1096);
scene_ps_946.draw(0);
scene_lights_950.draw();}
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
let support_PF_612:Record1699=$object5638(1.0,2.0,4.0);
let support_B_614:Record1711=$object5639(0.0,1.0,2.0);
let shared_SHAPES_835:Map<MaskBits,Record3304|null>=new Map<MaskBits,Record3304|null>();
let shared_colorAt_900:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn906;
let scene_CREEP_913:f64=0.95;let scene_CRACK_915:f64=1.75;let scene_SHATTER_917:f64=2.2;
let scene_level_919:((a0:f64)=>f64)=scene_fn923;
function $array5472(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5473():Record470{const r=new Record470();return r;}
function $get5475(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5476(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5478(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5482(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5483(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5484():Record511{const r=new Record511();return r;}
function $get5486(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5488(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5490(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5493(a0:f64):Record1622{const r=new Record1622();r.v_length=a0;return r;}
function $from5495(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5497(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5499(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5501(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5502(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5503(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5506():Record2542{const r=new Record2542();return r;}
function $array5507(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5532(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>|null>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3304|null{const r=new Record3304();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get5537(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5539(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5540(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5543(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5541(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3441{const r=new Record3441();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5548(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5549(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5550(a0:((a0:f64)=>f64)):Record3469{const r=new Record3469();r.v_ground=a0;return r;}
function $array5551(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Record3599|null)):Array<Record3599|null>{const out=new Array<Record3599|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5552(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3791{const r=new Record3791();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5557(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5556(a0:f64,a1:f64,a2:f64,a3:f64):Record3599|null{const r=new Record3599();r.v_x=a0;r.v_y=a1;r.v_up=a2;r.v_c=a3;return r;}
function $get5562(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5565(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5566(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5567(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5568(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5569(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5580(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5585(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5588(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5589(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5590(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5591(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5592(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5595(a:Array<Record3599|null>,i:f64):Record3599|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5599(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5597(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record1756|null{const r=new Record1756();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_ramp=a12;return r;}
function $get5607(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5608(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5610(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5611(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5615(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5606(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1756|null{const r=new Record1756();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get5616(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5617(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5622(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5626(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5627(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5633(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5638(a0:f64,a1:f64,a2:f64):Record1699{const r=new Record1699();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5639(a0:f64,a1:f64,a2:f64):Record1711{const r=new Record1711();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5641(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1756|null,a12:f64,a13:f64):Record1756|null{const r=new Record1756();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get5643(a:Array<Record1756|null>,i:f64):Record1756|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5650(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5657():Record3469{const r=new Record3469();return r;}
let savedFx:Record3791=changetype<Record3791>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1134();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_911(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
