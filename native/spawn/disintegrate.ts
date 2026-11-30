// Native port of spawn/disintegrate; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1581{v_length:f64=NaN;}
class Record2501{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record958{v_gone:bool=false;has_v_gone:bool=false;v_y:f64=NaN;v_x:f64=NaN;v_c:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;v_edge:bool=false;has_v_edge:bool=false;v_key:f64=NaN;}
class Record877{v_h:f64=NaN;v_w:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_x:f64=NaN;v_y:f64=NaN;v_list:Array<Record958|null>=changetype<Array<Record958|null>>(0);v_cell:((a0:f64,a1:f64)=>Record958|null)=changetype<((a0:f64,a1:f64)=>Record958|null)>(0);}
class Record3225{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;}
class Record1088{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_accent:Array<f64>=changetype<Array<f64>>(0);v_wind:f64=NaN;v_seed:f64=NaN;}
class Record3359{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3720{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3623{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_c:f64=NaN;v_kind:f64=NaN;v_lift:f64=NaN;v_cool:Array<f64>|null=null;v_own:bool=false;has_v_own:bool=false;v_rest:bool=false;has_v_rest:bool=false;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1715|null>=changetype<Array<Record1715|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1680=$object5542()){(this.v_list = []);
(this.v_ground = ($nullish5543=support_opts_622.v_ground,($nullish5543==null?(support_fn625):$nullish5543)));}
add(support_b_632:Record1715|null=null):void{let support_life_634:f64=($nullish5525=support_b_632!.v_life,(isNaN($nullish5525)?1.0:$nullish5525));
this.v_list.push($object5526(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1715|null=$get5528(this.v_list,support_i_646);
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
if(($logical5530=($logical5529=(support_b_648!.v_g <= f64(0.0)),$logical5529?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5530?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5531=(support_b_648!.v_bounce > f64(0.0)),$logical5531?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5532=this.v_list;for(let $i5533:i32=0;$i5533<$items5532.length;$i5533++){let support_b_660:Record1715|null=$items5532[$i5533];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5535(((($nullish5536=support_b_660!.v_ramp,($nullish5536==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5536))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5537(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5538(support_R_670,(f64(support_n_672) - f64(1.0))):$get5539(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5540(support_R_670,(f64(support_n_672) - f64(3.0))):$get5541(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1658{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1670{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1715{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1680{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5369:bool=false;
let $logical5378:f64=NaN;
let $logical5379:f64=NaN;
let $logical5398:bool=false;
let $nullish5406:f64=NaN;
let $nullish5407:f64=NaN;
let $logical5408:bool=false;
let $logical5409:bool=false;
let $logical5410:bool=false;
let $logical5411:bool=false;
let $logical5413:bool=false;
let $logical5415:bool=false;
let $logical5416:bool=false;
let $logical5421:bool=false;
let $logical5422:bool=false;
let $logical5423:bool=false;
let $logical5426:bool=false;
let $logical5427:bool=false;
let $logical5428:bool=false;
let $logical5430:bool=false;
let $logical5432:bool=false;
let $logical5433:bool=false;
let $logical5434:bool=false;
let $logical5435:bool=false;
let $logical5461:bool=false;
let $logical5466:bool=false;
let $logical5467:f64=NaN;
let $logical5470:bool=false;
let $logical5480:bool=false;
let $logical5482:bool=false;
let $logical5483:bool=false;
let $logical5487:bool=false;
let $logical5492:bool=false;
let $logical5498:bool=false;
let $logical5499:bool=false;
let $logical5507:bool=false;
let $logical5510:bool=false;
let $logical5515:bool=false;
let $logical5516:bool=false;
let $logical5519:f64=NaN;
let $logical5520:f64=NaN;
let $logical5521:bool=false;
let $logical5522:bool=false;
let $nullish5525:f64=NaN;
let $logical5529:bool=false;
let $logical5530:bool=false;
let $logical5531:bool=false;
let $nullish5534:Array<f64>=changetype<Array<f64>>(0);
let $nullish5536:Array<f64>=changetype<Array<f64>>(0);
let $nullish5543:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_flashed_955:bool=false;
let scene_t_953:f64=NaN;
let scene_gust_946:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_motes_944:Array<Record3623|null>=changetype<Array<Record3623|null>>(0);
let scene_front_937:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lights_931:Lights=changetype<Lights>(0);
let scene_ps_929:Particles=changetype<Particles>(0);
let scene_H_927:f64=NaN;
let scene_top_925:f64=NaN;
let scene_rim_923:Array<Record3225>=changetype<Array<Record3225>>(0);
let scene_body_921:Record877=changetype<Record877>(0);
let scene_COOL_919:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_W_912:f64=NaN;
let scene_R_910:Rng=changetype<Rng>(0);
let scene_C_906:Array<f64>=changetype<Array<f64>>(0);
let shared_on_852:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_cells_850:Array<Record958|null>=changetype<Array<Record958|null>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5369=(numbers_t_412 <= f64(numbers_t0_413)),$logical5369?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5370((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5371()):Array<Array<f64>|null>{const $bind5372:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5372.v_jag)?0.22:$bind5372.v_jag);let shape_depth_482:f64=(isNaN($bind5372.v_depth)?5.0:$bind5372.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5373(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5375:Array<f64>|null=$get5374(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5375![0];let shape_ay_495:f64=$bind5375![1];const $bind5377:Array<f64>|null=$get5376(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5377![0];let shape_by_500:f64=$bind5377![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5381(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5378=shape_L_506,truth($logical5378)?$logical5378:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5379=shape_L_506,truth($logical5379)?$logical5379:1.0)))))) * f64(shape_off_508))))],$get5380(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5382()):Array<Array<Array<f64>|null>>{const $bind5383:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5383.v_count)?3.0:$bind5383.v_count);let shape_len_520:f64=(isNaN($bind5383.v_len)?20.0:$bind5383.v_len);let shape_jag_522:f64=(isNaN($bind5383.v_jag)?0.3:$bind5383.v_jag);let shape_spread_524:f64=(isNaN($bind5383.v_spread)?0.9:$bind5383.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5385:Array<f64>|null=$get5384(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5385![0];let shape_y_535:f64=$bind5385![1];const $bind5387:Array<f64>|null=$get5386(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5387![0];let shape_py_540:f64=$bind5387![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5388(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5393(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5395((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5396(support_R_704,(f64(support_n_706) - f64(2.0))):$get5397(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5398=(support_r_736 <= f64(0.0)),$logical5398?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5399((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5400(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5401(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5402(support_R_747,(f64(support_n_749) - f64(3.0))):$get5403(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2501=$object5404()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5405((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5406=support_opts_783.v_a,(isNaN($nullish5406)?1.0:$nullish5406));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5407=support_opts_783.v_glint,(isNaN($nullish5407)?-(1.0):$nullish5407));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5411=($logical5409=($logical5408=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5408?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5409?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5411?true:(($logical5410=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5410?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5412(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5413=(support_glint_802 >= f64(0.0)),$logical5413?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5414(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5416=($logical5415=(support_u_813 >= f64(0.0)),$logical5415?(support_u_813 <= f64(1.0)):false),$logical5416?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_bodyOf_833(shared_actor_841:MaskActor=changetype<MaskActor>(0),shared_C_842:Array<f64>=changetype<Array<f64>>(0)):Record877{shared_m_844=shared_actor_841.mask;let shared_px_846:Uint32Array=shared_actor_841.pixels;let shared_list_848:Array<Record958|null>=[];shared_cells_850=new Array<Record958|null>(i32((f64(shared_m_844.w) * f64(shared_m_844.h)))).fill(null);
shared_on_852=shared_fn857;
{let shared_my_861:f64=0.0;for(;(shared_my_861 < f64(shared_m_844.h));shared_my_861++){let shared_mx_863:f64=0.0;for(;(shared_mx_863 < f64(shared_m_844.w));shared_mx_863++){if(!(shared_on_852(shared_mx_863,shared_my_861)))continue;
let shared_own_865:f64=$get5418(shared_px_846,(f64((f64(shared_my_861) * f64(shared_m_844.w))) + f64(shared_mx_863)));
let shared_c_867:f64=(truth(shared_own_865)?hex(shared_own_865):$get5419(shared_C_842,Math.max(1.0,Math.min((f64(shared_C_842.length) - f64(2.0)),round((f64(((f64(shared_C_842.length) - f64(2.0)))) * f64(((f64(0.85) - f64((f64(((f64(shared_my_861) / f64(shared_m_844.h)))) * f64(0.5))))))))))));
let shared_b_869:Record958|null=$object5420((f64(shared_actor_841.x) + f64(shared_mx_863)),(f64(shared_actor_841.y) + f64(shared_my_861)),shared_mx_863,shared_my_861,shared_c_867,($logical5423=($logical5422=($logical5421=!(shared_on_852((f64(shared_mx_863) - f64(1.0)),shared_my_861)),$logical5421?true:!(shared_on_852((f64(shared_mx_863) + f64(1.0)),shared_my_861))),$logical5422?true:!(shared_on_852(shared_mx_863,(f64(shared_my_861) - f64(1.0))))),$logical5423?true:!(shared_on_852(shared_mx_863,(f64(shared_my_861) + f64(1.0))))));
shared_list_848.push(shared_b_869);
(shared_cells_850[i32((f64((f64(shared_my_861) * f64(shared_m_844.w))) + f64(shared_mx_863)))] = shared_b_869);}}}
return $object5425(shared_list_848,shared_m_844.w,shared_m_844.h,shared_actor_841.x,shared_actor_841.y,shared_on_852,shared_fn874);
return changetype<Record877>(0);}
function shared_fn857(shared_mx_858:f64=NaN,shared_my_859:f64=NaN):bool{return ($logical5430=($logical5428=($logical5427=($logical5426=(shared_mx_858 >= f64(0.0)),$logical5426?(shared_my_859 >= f64(0.0)):false),$logical5427?(shared_mx_858 < f64(shared_m_844.w)):false),$logical5428?(shared_my_859 < f64(shared_m_844.h)):false),$logical5430?!(!(truth($get5429(shared_m_844.data,(f64((f64(shared_my_859) * f64(shared_m_844.w))) + f64(shared_mx_858)))))):false);
return false;}
function shared_fn874(shared_mx_875:f64=NaN,shared_my_876:f64=NaN):Record958|null{return ((shared_on_852(shared_mx_875,shared_my_876)?$get5431(shared_cells_850,(f64((f64(shared_my_876) * f64(shared_m_844.w))) + f64(shared_mx_875))):null));
return null;}
function shared_rimOf_835(shared_body_881:Record877=changetype<Record877>(0)):Array<Record3225>{let shared_out_883:Array<Record3225>=[];
{let shared_my_885:f64=-(1.0);for(;(shared_my_885 <= f64(shared_body_881.v_h));shared_my_885++){let shared_mx_887:f64=-(1.0);for(;(shared_mx_887 <= f64(shared_body_881.v_w));shared_mx_887++)if(($logical5435=!(shared_body_881.v_on(shared_mx_887,shared_my_885)),$logical5435?(($logical5434=($logical5433=($logical5432=shared_body_881.v_on((f64(shared_mx_887) - f64(1.0)),shared_my_885),$logical5432?true:shared_body_881.v_on((f64(shared_mx_887) + f64(1.0)),shared_my_885)),$logical5433?true:shared_body_881.v_on(shared_mx_887,(f64(shared_my_885) - f64(1.0)))),$logical5434?true:shared_body_881.v_on(shared_mx_887,(f64(shared_my_885) + f64(1.0))))):false))shared_out_883.push($object5436((f64(shared_body_881.v_x) + f64(shared_mx_887)),(f64(shared_body_881.v_y) + f64(shared_my_885)),shared_mx_887,shared_my_885));}}
return shared_out_883;
return changetype<Array<Record3225>>(0);}
function scene_create_889(scene_o_904:Record1088=changetype<Record1088>(0)):Record3720{scene_C_906=fit(scene_o_904.v_palette,8.0);let scene_A_908:Array<f64>=fit(scene_o_904.v_accent,3.0);scene_R_910=new Rng(scene_o_904.v_seed);scene_W_912=scene_o_904.v_wind;let scene_floor_914:((a0:f64)=>f64)=scene_fn917;
scene_COOL_919=[[$get5438(scene_C_906,6.0),$get5439(scene_C_906,5.0),$get5440(scene_C_906,5.0),$get5441(scene_C_906,4.0)],[$get5442(scene_A_908,2.0),$get5443(scene_A_908,1.0),$get5444(scene_A_908,1.0),$get5445(scene_A_908,0.0)],[WHITE,$get5446(scene_C_906,6.0),$get5447(scene_C_906,5.0),$get5448(scene_C_906,5.0)]];
scene_body_921=shared_bodyOf_833(scene_o_904.v_actor,scene_C_906);scene_rim_923=shared_rimOf_835(scene_body_921);scene_top_925=scene_body_921.v_y;scene_H_927=scene_body_921.v_h;
scene_ps_929=new Particles(scene_R_910,scene_floor_914,[$get5454(scene_C_906,7.0),$get5455(scene_C_906,6.0),$get5456(scene_C_906,5.0),$get5457(scene_C_906,3.0)],0);scene_lights_931=new Lights();
{const $items5458=scene_body_921.v_list;for(let $i5459:i32=0;$i5459<$items5458.length;$i5459++){let scene_b_933:Record958|null=$items5458[$i5459];{let scene_u_935:f64=(f64(((f64(scene_b_933!.v_y) - f64(scene_top_925)))) / f64(scene_H_927));
(scene_b_933!.v_key = (f64((f64((f64(scene_u_935) + f64((f64(0.14) * f64(((f64(rand(scene_b_933!.v_mx,scene_b_933!.v_my,3.0)) - f64(0.5)))))))) + f64((f64(0.05) * f64(noise((f64(scene_b_933!.v_mx) * f64(0.45)),7.0)))))) - f64(((scene_b_933!.v_edge?0.03:0.0)))));
(scene_b_933!.v_gone = false);}}}
scene_front_937=scene_fn941;
scene_motes_944=[];
scene_gust_946=scene_fn950;
scene_t_953=0.0;scene_flashed_955=false;
scene_letGo_957
return $object5460(scene_fn974,scene_fn1020,scene_fn1033);
return changetype<Record3720>(0);}
function scene_fn917($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn941(scene_t_942:f64=NaN):f64{return (f64(-(0.06)) + f64((f64(1.14) * f64(ease_inOutSine(clamp((f64(((f64(scene_t_942) - f64(scene_P0_895)))) / f64(scene_PEEL_897))))))));
return NaN;}
function scene_fn950(scene_t_951:f64=NaN):f64{return (f64(0.7) + f64((f64(0.5) * f64(((f64((f64(noise((f64(scene_t_951) * f64(1.6)),11.0)) * f64(0.5))) + f64(0.5)))))));
return NaN;}
function scene_letGo_957(scene_b_962:Record958|null=null):void{(scene_b_962!.v_gone = true);
let scene_lo_964:bool=($logical5461=(scene_b_962!.v_y > f64(-(9.0))),$logical5461?scene_R_910.chance(0.22):false);let scene_kind_966:f64=(scene_lo_964?2.0:(scene_R_910.chance(0.42)?1.0:(scene_R_910.chance(0.07)?3.0:0.0)));
if((scene_kind_966 == 3.0)){scene_ps_929.spawn(6.0,scene_b_962!.v_x,scene_b_962!.v_y,(f64(scene_R_910.range(-(6.0),14.0)) * f64(scene_W_912)),scene_R_910.range(-(26.0),-(8.0)),scene_R_910.range(0.6,1.1),(scene_R_910.chance(0.5)?$get5462(scene_C_906,6.0):WHITE),scene_R_910.range(1.0,2.2));
return;}
let scene_life_968:f64=((scene_kind_966 == 2.0)?scene_R_910.range(0.7,1.2):((scene_kind_966 == 1.0)?scene_R_910.range(0.25,0.5):scene_R_910.range(0.9,1.7)));
let scene_out_970:f64=(f64(((f64(scene_b_962!.v_x) + f64(0.5)))) * f64(scene_R_910.range(2.0,6.0)));
scene_motes_944.push($object5463((f64(scene_b_962!.v_x) + f64(0.5)),(f64(scene_b_962!.v_y) + f64(0.5)),(f64(((f64(scene_out_970) + f64(scene_R_910.range(-(6.0),16.0))))) * f64((((scene_kind_966 == 2.0)?0.4:1.0)))),((scene_kind_966 == 2.0)?scene_R_910.range(-(30.0),-(8.0)):scene_R_910.range(-(46.0),-(8.0))),scene_life_968,scene_life_968,scene_b_962!.v_c,scene_kind_966,scene_R_910.range(0.4,1.4),$get5464(scene_COOL_919,(scene_R_910.chance(0.3)?1.0:(scene_R_910.chance(0.3)?2.0:0.0))),scene_R_910.chance(0.2),false,scene_R_910.range(0.0,100.0)));}
function scene_fn974(scene_dt_975:f64=NaN):void{(scene_t_953 += scene_dt_975);
if(($logical5466=(scene_t_953 < f64((f64(scene_FLASH_891) - f64(0.05)))),$logical5466?scene_R_910.chance(0.55):false)){let scene_a_977:f64=scene_R_910.range(0.0,TAU);let scene_D_979:f64=scene_R_910.range(22.0,44.0);let scene_T_981:f64=scene_R_910.range(0.16,0.26);let scene_v_983:f64=(f64(((f64(scene_D_979) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_981)))) - f64(1.0)))));
let scene_x_985:f64=(f64(cos(scene_a_977)) * f64(scene_D_979));let scene_y_987:f64=Math.min((f64(scene_CORE_Y_899) + f64((f64((f64(sin(scene_a_977)) * f64(scene_D_979))) * f64(0.9)))),-(3.0));let scene_l_989:f64=($logical5467=hypot(scene_x_985,(f64(scene_y_987) - f64(scene_CORE_Y_899))),truth($logical5467)?$logical5467:1.0);
scene_ps_929.spawn(2.0,scene_x_985,scene_y_987,(f64(((f64(-(scene_x_985)) / f64(scene_l_989)))) * f64(scene_v_983)),(f64(((f64(((f64(scene_CORE_Y_899) - f64(scene_y_987)))) / f64(scene_l_989)))) * f64(scene_v_983)),scene_T_981,(scene_R_910.chance(0.5)?$get5468(scene_C_906,6.0):$get5469(scene_C_906,5.0)));}
if(($logical5470=!(scene_flashed_955),$logical5470?(scene_t_953 >= f64(scene_FLASH_891)):false)){(scene_flashed_955 = true);
scene_lights_931.add(0.0,scene_CORE_Y_899,64.0,$get5471(scene_C_906,4.0),0.85,0.6);
scene_lights_931.add(0.0,scene_CORE_Y_899,30.0,WHITE,0.8,0.14);
{let scene_i_991:f64=0.0;for(;(scene_i_991 < f64(14.0));scene_i_991++){let scene_a_993:f64=scene_R_910.range(0.0,TAU);let scene_sp_995:f64=scene_R_910.range(50.0,150.0);
scene_ps_929.spawn(6.0,scene_R_910.range(-(6.0),6.0),(f64(scene_CORE_Y_899) + f64(scene_R_910.range(-(10.0),10.0))),(f64(cos(scene_a_993)) * f64(scene_sp_995)),(f64((f64((f64(sin(scene_a_993)) * f64(scene_sp_995))) * f64(0.7))) - f64(25.0)),scene_R_910.range(0.35,0.8),[WHITE,$get5474(scene_C_906,6.0),$get5475(scene_C_906,5.0)][i32(Math.floor(scene_R_910.next()*[WHITE,$get5476(scene_C_906,6.0),$get5477(scene_C_906,5.0)].length))],scene_R_910.range(0.6,1.8));}}}
if((scene_t_953 >= f64(scene_P0_895))){let scene_f_997:f64=scene_front_937(scene_t_953);
{const $items5478=scene_body_921.v_list;for(let $i5479:i32=0;$i5479<$items5478.length;$i5479++){let scene_b_999:Record958|null=$items5478[$i5479];if(($logical5480=!(scene_b_999!.v_gone),$logical5480?(scene_b_999!.v_key < f64(scene_f_997)):false))scene_letGo_957(scene_b_999);}}}
let scene_g_1001:f64=(f64(scene_gust_946(scene_t_953)) * f64(((f64(1.0) - f64((f64(0.55) * f64(smooth((f64(scene_P0_895) + f64(scene_PEEL_897)),(f64((f64(scene_P0_895) + f64(scene_PEEL_897))) + f64(1.2)),scene_t_953))))))));
{let scene_i_1003:f64=(f64(scene_motes_944.length) - f64(1.0));for(;(scene_i_1003 >= f64(0.0));scene_i_1003--){let scene_m_1005:Record3623|null=$get5481(scene_motes_944,scene_i_1003);
if((((scene_m_1005!.v_life -= scene_dt_975)) <= f64(0.0))){scene_motes_944.splice(i32(scene_i_1003),i32(1.0));
continue;}
if((scene_m_1005!.v_kind == 2.0)){if(scene_m_1005!.v_rest)continue;
(scene_m_1005!.v_vx += (f64(((f64((f64((f64(scene_W_912) * f64(30.0))) * f64(scene_g_1001))) - f64((f64(scene_m_1005!.v_vx) * f64(1.2)))))) * f64(scene_dt_975)));
(scene_m_1005!.v_vy += (f64((f64(260.0) * f64(scene_dt_975))) - f64((f64((f64(scene_m_1005!.v_vy) * f64(1.2))) * f64(scene_dt_975)))));
(scene_m_1005!.v_x += (f64(scene_m_1005!.v_vx) * f64(scene_dt_975)));
let scene_ny_1007:f64=(f64(scene_m_1005!.v_y) + f64((f64(scene_m_1005!.v_vy) * f64(scene_dt_975))));
if(($logical5482=(scene_m_1005!.v_vy > f64(0.0)),$logical5482?(scene_ny_1007 >= f64(-(0.5))):false)){if((scene_m_1005!.v_vy > f64(50.0)))((((scene_m_1005!.v_vy *= -(0.35))) , ((scene_m_1005!.v_vx *= 0.6))) , ((scene_m_1005!.v_y = -(0.6))));else (((scene_m_1005!.v_rest = true)) , ((scene_m_1005!.v_y = -(0.5))));}else (scene_m_1005!.v_y = scene_ny_1007);
continue;}
let scene_age_1009:f64=(f64(scene_m_1005!.v_max) - f64(scene_m_1005!.v_life));let scene_k_1011:f64=Math.min(1.0,(f64(scene_age_1009) / f64(0.15)));
let scene_fx_1013:f64=(f64((f64(scene_W_912) * f64(((f64((f64(100.0) * f64(scene_g_1001))) + f64((f64(30.0) * f64(noise2((f64(scene_m_1005!.v_x) * f64(0.07)),(f64((f64(scene_m_1005!.v_y) * f64(0.07))) - f64((f64(scene_t_953) * f64(0.8)))),3.0))))))))) * f64(scene_k_1011));
let scene_fy_1015:f64=(f64(((f64((f64(-(30.0)) * f64(scene_m_1005!.v_lift))) + f64((f64(42.0) * f64(noise2((f64((f64(scene_m_1005!.v_x) * f64(0.06))) + f64(40.0)),(f64((f64(scene_m_1005!.v_y) * f64(0.06))) - f64((f64(scene_t_953) * f64(1.1)))),5.0))))))) * f64(scene_k_1011));
let scene_drag_1017:f64=((scene_m_1005!.v_kind == 1.0)?3.0:1.5);
(scene_m_1005!.v_vx += (f64(((f64(scene_fx_1013) - f64((f64(scene_m_1005!.v_vx) * f64(scene_drag_1017)))))) * f64(scene_dt_975)));
(scene_m_1005!.v_vy += (f64(((f64(scene_fy_1015) - f64((f64(scene_m_1005!.v_vy) * f64(scene_drag_1017)))))) * f64(scene_dt_975)));
(scene_m_1005!.v_x += (f64(scene_m_1005!.v_vx) * f64(scene_dt_975)));
(scene_m_1005!.v_y += (f64(scene_m_1005!.v_vy) * f64(scene_dt_975)));}}
scene_ps_929.update(scene_dt_975);
scene_lights_931.update(scene_dt_975);}
function scene_fn1020(scene_p_1021:Writer=changetype<Writer>(0)):void{let scene_k_1023:f64=(f64(((f64(scene_t_953) - f64(scene_FLASH_891)))) / f64(0.5));
if(($logical5483=(scene_k_1023 > f64(0.0)),$logical5483?(scene_k_1023 < f64(1.0)):false))support_band_606(scene_p_1021,0.0,0.0,(f64(6.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_1023))))),0.18,Math.max(1.0,(f64(3.5) * f64(((f64(1.0) - f64(scene_k_1023)))))),(f64(1.15) - f64(scene_k_1023)),scene_C_906,scene_fn1027,(scene_k_1023 < f64(0.12)));
let scene_pool_1030:f64=(f64(smooth(0.1,scene_FLASH_891,scene_t_953)) * f64(((f64(1.0) - f64(smooth((f64(scene_P0_895) + f64((f64(scene_PEEL_897) * f64(0.8)))),(f64((f64(scene_P0_895) + f64(scene_PEEL_897))) + f64(0.6)),scene_t_953))))));
if((scene_pool_1030 > f64(0.0)))scene_p_1021.glow(0.0,-(1.0),30.0,$get5484(scene_C_906,4.0),(f64(0.22) * f64(scene_pool_1030)));}
function scene_fn1027(scene_g_1028:f64=NaN):bool{return (sin(scene_g_1028) < f64(0.0));
return false;}
function scene_fn1033(scene_p_1034:Writer=changetype<Writer>(0)):void{let scene_f_1036:f64=scene_front_937(scene_t_953);
if((scene_t_953 < f64(scene_FLASH_891))){let scene_k_1038:f64=(f64(scene_t_953) / f64(scene_FLASH_891));let scene_fr_1040:f64=Math.floor((f64(scene_t_953) * f64(30.0)));
{const $items5485=scene_rim_923;for(let $i5486:i32=0;$i5486<$items5485.length;$i5486++){let scene_c_1042:Record3225=$items5485[$i5486];{let scene_h_1044:f64=rand((f64((f64(scene_c_1042.v_mx) * f64(61.0))) + f64(scene_c_1042.v_my)),scene_fr_1040,7.0);
if((scene_h_1044 < f64((f64(0.12) + f64((f64((f64(0.62) * f64(scene_k_1038))) * f64(scene_k_1038)))))))scene_p_1034.px(scene_c_1042.v_x,scene_c_1042.v_y,(($logical5487=(scene_k_1038 > f64(0.72)),$logical5487?(rand(scene_c_1042.v_mx,scene_c_1042.v_my,scene_fr_1040) < f64(0.5)):false)?WHITE:((scene_h_1044 < f64(0.2))?$get5488(scene_C_906,6.0):$get5489(scene_C_906,5.0))));}}}
scene_p_1034.glow(0.0,scene_CORE_Y_899,26.0,$get5490(scene_C_906,4.0),(f64(0.42) * f64(scene_k_1038)));
scene_p_1034.glow(0.0,scene_CORE_Y_899,12.0,$get5491(scene_C_906,6.0),(f64((f64(0.25) * f64(scene_k_1038))) * f64(scene_k_1038)));}
if((scene_t_953 >= f64((f64(scene_FLASH_891) - f64(0.1))))){let scene_shake_1046:f64=((scene_t_953 < f64(scene_FLASH_891))?(f64(((truth((f64(Math.floor((f64(scene_t_953) * f64(60.0)))) % f64(2.0)))?1.0:-(1.0)))) * f64(0.6)):0.0);let scene_white_1048:bool=($logical5492=(scene_t_953 >= f64(scene_FLASH_891)),$logical5492?(scene_t_953 < f64(scene_P0_895)):false);
{const $items5493=scene_body_921.v_list;for(let $i5494:i32=0;$i5494<$items5493.length;$i5494++){let scene_b_1050:Record958|null=$items5493[$i5494];{if(scene_b_1050!.v_gone)continue;
let scene_c_1052:f64=NaN;
if(scene_white_1048)(scene_c_1052 = (scene_b_1050!.v_edge?$get5495(scene_C_906,6.0):WHITE));else if((scene_t_953 < f64(scene_FLASH_891)))(scene_c_1052 = (scene_b_1050!.v_edge?mix(scene_b_1050!.v_c,$get5496(scene_C_906,6.0),0.7):mix(scene_b_1050!.v_c,$get5497(scene_C_906,5.0),0.25)));else {let scene_d_1054:f64=(f64(scene_b_1050!.v_key) - f64(scene_f_1036));let scene_above_1056:bool=($logical5498=!(scene_body_921.v_on(scene_b_1050!.v_mx,(f64(scene_b_1050!.v_my) - f64(1.0)))),$logical5498?true:scene_body_921.v_cell(scene_b_1050!.v_mx,(f64(scene_b_1050!.v_my) - f64(1.0)))!.v_gone);
(scene_c_1052 = (($logical5499=scene_above_1056,$logical5499?(scene_d_1054 < f64(0.06)):false)?WHITE:((scene_d_1054 < f64(0.03))?mix(scene_b_1050!.v_c,$get5500(scene_C_906,6.0),0.7):((scene_d_1054 < f64(0.1))?mix(scene_b_1050!.v_c,$get5501(scene_C_906,5.0),0.4):(scene_b_1050!.v_edge?mix(scene_b_1050!.v_c,$get5502(scene_C_906,5.0),0.5):mix(scene_b_1050!.v_c,$get5503(scene_C_906,4.0),0.16))))));}
scene_p_1034.px((f64(scene_b_1050!.v_x) + f64(scene_shake_1046)),scene_b_1050!.v_y,scene_c_1052);}}}
if(scene_white_1048){scene_p_1034.glow(0.0,scene_CORE_Y_899,34.0,$get5504(scene_C_906,5.0),0.7);
sparkle(scene_p_1034,0.0,(f64(scene_CORE_Y_899) - f64(3.0)),9.0,$get5505(scene_C_906,6.0),$get5506(scene_C_906,4.0),0.5);}}
if(($logical5507=(scene_t_953 >= f64(scene_P0_895)),$logical5507?(scene_f_1036 < f64(1.05)):false)){let scene_fy_1058:f64=(f64(scene_top_925) + f64((f64(clamp(scene_f_1036)) * f64(scene_H_927))));let scene_k_1060:f64=(f64(1.0) - f64(smooth(0.85,1.05,scene_f_1036)));
scene_p_1034.glowLine(-(10.0),scene_fy_1058,10.0,scene_fy_1058,8.0,$get5508(scene_C_906,5.0),(f64(0.32) * f64(scene_k_1060)));
scene_p_1034.glow(0.0,scene_fy_1058,22.0,$get5509(scene_C_906,4.0),(f64(0.2) * f64(scene_k_1060)));}
let scene_k_1062:f64=(f64(((f64(scene_t_953) - f64(scene_FLASH_891)))) / f64(0.5));
if(($logical5510=(scene_k_1062 > f64(0.0)),$logical5510?(scene_k_1062 < f64(1.0)):false))support_band_606(scene_p_1034,0.0,0.0,(f64(6.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_1062))))),0.18,Math.max(1.0,(f64(3.5) * f64(((f64(1.0) - f64(scene_k_1062)))))),(f64(1.15) - f64(scene_k_1062)),scene_C_906,scene_fn1066,(scene_k_1062 < f64(0.12)));
{const $items5511=scene_motes_944;for(let $i5512:i32=0;$i5512<$items5511.length;$i5512++){let scene_m_1069:Record3623|null=$items5511[$i5512];{let scene_age_1071:f64=(f64(scene_m_1069!.v_max) - f64(scene_m_1069!.v_life));let scene_k2_1073:f64=(f64(scene_m_1069!.v_life) / f64(scene_m_1069!.v_max));let scene_a_1075:f64=((scene_k2_1073 < f64(0.35))?(f64(scene_k2_1073) / f64(0.35)):1.0);
let scene_c_1077:f64=NaN;
if((scene_age_1071 < f64(0.034)))(scene_c_1077 = mix(scene_m_1069!.v_c,WHITE,0.55));else if((scene_age_1071 < f64(0.06)))(scene_c_1077 = WHITE);else if((scene_age_1071 < f64(0.15)))(scene_c_1077 = $get5513(scene_m_1069!.v_cool,0.0));else {let scene_u_1079:f64=(f64(((f64(scene_age_1071) - f64(0.15)))) / f64(Math.max(0.05,(f64(scene_m_1069!.v_max) - f64(0.15)))));let scene_cc_1081:f64=$get5514(scene_m_1069!.v_cool,(f64(1.0) + f64(Math.min(2.0,Math.floor((f64(scene_u_1079) * f64(3.0)))))));
(scene_c_1077 = (($logical5515=scene_m_1069!.v_own,$logical5515?(scene_u_1079 < f64(0.5)):false)?mix(scene_m_1069!.v_c,scene_cc_1081,0.55):scene_cc_1081));
if(($logical5516=(scene_m_1069!.v_kind == 0.0),$logical5516?(sin((f64((f64(scene_t_953) * f64(21.0))) + f64(scene_m_1069!.v_seed))) > f64(0.8)):false))(scene_c_1077 = $get5517(scene_m_1069!.v_cool,0.0));}
if((scene_m_1069!.v_kind == 2.0)){scene_p_1034.dot(scene_m_1069!.v_x,scene_m_1069!.v_y,scene_c_1077,scene_a_1075);
scene_p_1034.glow(scene_m_1069!.v_x,scene_m_1069!.v_y,3.0,$get5518(scene_C_906,5.0),(f64(0.3) * f64(scene_k2_1073)));
continue;}
let scene_sp_1083:f64=hypot(scene_m_1069!.v_vx,scene_m_1069!.v_vy);let scene_ux_1085:f64=(f64(scene_m_1069!.v_vx) / f64((($logical5519=scene_sp_1083,truth($logical5519)?$logical5519:1.0))));let scene_uy_1087:f64=(f64(scene_m_1069!.v_vy) / f64((($logical5520=scene_sp_1083,truth($logical5520)?$logical5520:1.0))));
if(($logical5521=(scene_sp_1083 > f64(30.0)),$logical5521?(scene_m_1069!.v_kind == 0.0):false))scene_p_1034.dot((f64(scene_m_1069!.v_x) - f64((f64(scene_ux_1085) * f64(1.2)))),(f64(scene_m_1069!.v_y) - f64((f64(scene_uy_1087) * f64(1.2)))),scale(scene_c_1077,0.6),(f64(scene_a_1075) * f64(0.85)));
if(($logical5522=(scene_sp_1083 > f64(85.0)),$logical5522?(scene_m_1069!.v_kind == 0.0):false))scene_p_1034.dot((f64(scene_m_1069!.v_x) - f64((f64(scene_ux_1085) * f64(2.4)))),(f64(scene_m_1069!.v_y) - f64((f64(scene_uy_1087) * f64(2.4)))),scale(scene_c_1077,0.4),(f64(scene_a_1075) * f64(0.6)));
scene_p_1034.dot(scene_m_1069!.v_x,scene_m_1069!.v_y,scene_c_1077,scene_a_1075);
if((scene_k2_1073 > f64(0.15)))scene_p_1034.glow(scene_m_1069!.v_x,scene_m_1069!.v_y,2.5,scene_c_1077,(f64((((scene_m_1069!.v_kind == 1.0)?0.16:0.11))) * f64(scene_k2_1073)));}}}
scene_ps_929.draw();
scene_lights_931.draw();}
function scene_fn1066(scene_g_1067:f64=NaN):bool{return (sin(scene_g_1067) >= f64(0.0));
return false;}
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
let support_PF_612:Record1658=$object5523(1.0,2.0,4.0);
let support_B_614:Record1670=$object5524(0.0,1.0,2.0);
let scene_FLASH_891:f64=0.42;let scene_WHITE_T_893:f64=0.07;let scene_P0_895:f64=(f64(scene_FLASH_891) + f64(scene_WHITE_T_893));let scene_PEEL_897:f64=1.2;let scene_CORE_Y_899:f64=-(20.0);
function $array5370(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5371():Record470{const r=new Record470();return r;}
function $get5373(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5374(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5376(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5380(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5381(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5382():Record511{const r=new Record511();return r;}
function $get5384(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5386(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5388(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5391(a0:f64):Record1581{const r=new Record1581();r.v_length=a0;return r;}
function $from5393(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5395(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5399(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5404():Record2501{const r=new Record2501();return r;}
function $array5405(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5418(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5420(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record958|null{const r=new Record958();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;r.v_c=a4;r.v_edge=a5;r.has_v_edge=true;return r;}
function $object5425(a0:Array<Record958|null>,a1:f64,a2:f64,a3:f64,a4:f64,a5:((a0:f64,a1:f64)=>bool),a6:((a0:f64,a1:f64)=>Record958|null)):Record877{const r=new Record877();r.v_list=a0;r.v_w=a1;r.v_h=a2;r.v_x=a3;r.v_y=a4;r.v_on=a5;r.v_cell=a6;return r;}
function $get5429(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5431(a:Array<Record958|null>,i:f64):Record958|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5436(a0:f64,a1:f64,a2:f64,a3:f64):Record3225{const r=new Record3225();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;return r;}
function $get5438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5448(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5449(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3359{const r=new Record3359();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5460(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3720{const r=new Record3720();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5464(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5463(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:Array<f64>|null,a10:bool,a11:bool,a12:f64):Record3623|null{const r=new Record3623();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_life=a4;r.v_max=a5;r.v_c=a6;r.v_kind=a7;r.v_lift=a8;r.v_cool=a9;r.v_own=a10;r.has_v_own=true;r.v_rest=a11;r.has_v_rest=true;r.v_seed=a12;return r;}
function $get5468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5469(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5471(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5475(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5477(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5481(a:Array<Record3623|null>,i:f64):Record3623|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5484(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5490(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5496(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5497(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5501(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5502(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5503(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5513(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5514(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5517(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5518(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5523(a0:f64,a1:f64,a2:f64):Record1658{const r=new Record1658();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5524(a0:f64,a1:f64,a2:f64):Record1670{const r=new Record1670();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5526(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1715|null,a12:f64,a13:f64):Record1715|null{const r=new Record1715();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5528(a:Array<Record1715|null>,i:f64):Record1715|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5535(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5537(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5542():Record1680{const r=new Record1680();return r;}
let savedFx:Record3720=changetype<Record3720>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1088();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_accent=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_wind=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_889(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
