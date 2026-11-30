// Native port of arcane/mana-burst; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1490{v_length:f64=NaN;}
class Record2410{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2961{}
class Record2969{v_tint:f64=NaN;v_a:f64=NaN;}
class Record2979{}
class Record2983{v_tint:f64=NaN;v_a:f64=NaN;}
class Record1003{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3018{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3048{v_length:f64=NaN;}
class Record3081{v_g:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_pop:f64=NaN;v_popped:bool=false;has_v_popped:bool=false;v_ph:f64=NaN;}
class Record3145{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3540{v_t:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;}
class support_Class616{v_list:Array<Record1624|null>=changetype<Array<Record1624|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1589=$object4565()){(this.v_list = []);
(this.v_ground = ($nullish4566=support_opts_622.v_ground,($nullish4566==null?(support_fn625):$nullish4566)));}
add(support_b_632:Record1624|null=null):void{let support_life_634:f64=($nullish4548=support_b_632!.v_life,(isNaN($nullish4548)?1.0:$nullish4548));
this.v_list.push($object4549(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1624|null=$get4551(this.v_list,support_i_646);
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
if(($logical4553=($logical4552=(support_b_648!.v_g <= f64(0.0)),$logical4552?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4553?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4554=(support_b_648!.v_bounce > f64(0.0)),$logical4554?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4555=this.v_list;for(let $i4556:i32=0;$i4556<$items4555.length;$i4556++){let support_b_660:Record1624|null=$items4555[$i4556];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4558(((($nullish4559=support_b_660!.v_ramp,($nullish4559==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4559))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4560(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4561(support_R_670,(f64(support_n_672) - f64(1.0))):$get4562(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4563(support_R_670,(f64(support_n_672) - f64(3.0))):$get4564(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1567{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1579{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1624{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1589{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4429:bool=false;
let $logical4438:f64=NaN;
let $logical4439:f64=NaN;
let $logical4458:bool=false;
let $nullish4466:f64=NaN;
let $nullish4467:f64=NaN;
let $logical4468:bool=false;
let $logical4469:bool=false;
let $logical4470:bool=false;
let $logical4471:bool=false;
let $logical4473:bool=false;
let $logical4475:bool=false;
let $logical4476:bool=false;
let $logical4503:f64=NaN;
let $logical4506:bool=false;
let $logical4527:bool=false;
let $logical4535:bool=false;
let $logical4536:bool=false;
let $nullish4548:f64=NaN;
let $logical4552:bool=false;
let $logical4553:bool=false;
let $logical4554:bool=false;
let $nullish4557:Array<f64>=changetype<Array<f64>>(0);
let $nullish4559:Array<f64>=changetype<Array<f64>>(0);
let $nullish4566:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_e_976:f64=NaN;
let scene_q_974:f64=NaN;
let scene_released_907:bool=false;
let scene_t_905:f64=NaN;
let scene_pops_903:Array<Record3540>=changetype<Array<Record3540>>(0);
let scene_runes_890:Array<Record3081>=changetype<Array<Record3081>>(0);
let scene_lights_888:Lights=changetype<Lights>(0);
let scene_ps_883:Particles=changetype<Particles>(0);
let scene_R_881:Rng=changetype<Rng>(0);
let scene_C_879:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4429=(numbers_t_412 <= f64(numbers_t0_413)),$logical4429?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4430((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4431()):Array<Array<f64>|null>{const $bind4432:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4432.v_jag)?0.22:$bind4432.v_jag);let shape_depth_482:f64=(isNaN($bind4432.v_depth)?5.0:$bind4432.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4433(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4435:Array<f64>|null=$get4434(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4435![0];let shape_ay_495:f64=$bind4435![1];const $bind4437:Array<f64>|null=$get4436(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4437![0];let shape_by_500:f64=$bind4437![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4441(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4438=shape_L_506,truth($logical4438)?$logical4438:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4439=shape_L_506,truth($logical4439)?$logical4439:1.0)))))) * f64(shape_off_508))))],$get4440(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4442()):Array<Array<Array<f64>|null>>{const $bind4443:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4443.v_count)?3.0:$bind4443.v_count);let shape_len_520:f64=(isNaN($bind4443.v_len)?20.0:$bind4443.v_len);let shape_jag_522:f64=(isNaN($bind4443.v_jag)?0.3:$bind4443.v_jag);let shape_spread_524:f64=(isNaN($bind4443.v_spread)?0.9:$bind4443.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4445:Array<f64>|null=$get4444(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4445![0];let shape_y_535:f64=$bind4445![1];const $bind4447:Array<f64>|null=$get4446(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4447![0];let shape_py_540:f64=$bind4447![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4448(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4453(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4455((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4456(support_R_704,(f64(support_n_706) - f64(2.0))):$get4457(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4458=(support_r_736 <= f64(0.0)),$logical4458?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4459((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4460(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4461(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4462(support_R_747,(f64(support_n_749) - f64(3.0))):$get4463(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2410=$object4464()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4465((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4466=support_opts_783.v_a,(isNaN($nullish4466)?1.0:$nullish4466));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4467=support_opts_783.v_glint,(isNaN($nullish4467)?-(1.0):$nullish4467));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4471=($logical4469=($logical4468=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4468?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4469?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4471?true:(($logical4470=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4470?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4472(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4473=(support_glint_802 >= f64(0.0)),$logical4473?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4474(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4476=($logical4475=(support_u_813 >= f64(0.0)),$logical4475?(support_u_813 <= f64(1.0)):false),$logical4476?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_sigil_833(shared_p_847:Writer=changetype<Writer>(0),shared_i_848:f64=NaN,shared_x_849:f64=NaN,shared_y_850:f64=NaN,shared_c_851:f64=NaN,shared_a_852:f64=1.0,shared_edge_853:f64=0.0):void{let shared_g_855:Array<string>|null=$get4477(shared_SIGILS_837,(f64(((f64(((f64(shared_i_848) % f64(shared_SIGILS_837.length)))) + f64(shared_SIGILS_837.length)))) % f64(shared_SIGILS_837.length)));let shared_X_857:f64=(f64(round(shared_x_849)) - f64(2.0));let shared_Y_859:f64=(f64(round(shared_y_850)) - f64(3.0));
if(truth(shared_edge_853)){const $items4478=shared_CROSS_835;for(let $i4479:i32=0;$i4479<$items4478.length;$i4479++){const $bind4480:Array<f64>=$items4478[$i4479];let shared_dx_862:f64=$bind4480[0];let shared_dy_864:f64=$bind4480[1];$sprite4483(shared_p_847,shared_g_855,$object4484(),(f64(shared_X_857) + f64(shared_dx_862)),(f64(shared_Y_859) + f64(shared_dy_864)),$object4485(shared_edge_853,shared_a_852));}}
$sprite4488(shared_p_847,shared_g_855,$object4489(),shared_X_857,shared_Y_859,$object4490(shared_c_851,shared_a_852));}
function scene_create_866(scene_o_877:Record1003=changetype<Record1003>(0)):Record3145{scene_C_879=fit(scene_o_877.v_palette,8.0);scene_R_881=new Rng(scene_o_877.v_seed);
scene_ps_883=new Particles(scene_R_881,scene_fn886,[WHITE,$get4495(scene_C_879,6.0),$get4496(scene_C_879,5.0),$get4497(scene_C_879,4.0)],0);scene_lights_888=new Lights();
scene_runes_890=$from4500(scene_N_872,scene_fn895);
scene_pops_903=[];
scene_t_905=0.0;scene_released_907=false;
return $object4501(scene_fn911,scene_fn959,scene_fn965);
return changetype<Record3145>(0);}
function scene_fn886($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn895(scene___896:f64=NaN,scene_i_897:f64=NaN):Record3081{let scene_a_899:f64=(f64((f64((f64(((f64(scene_i_897) / f64(scene_N_872)))) * f64(TAU))) + f64(scene_R_881.range(-(0.25),0.25)))) - f64((f64(Math.PI) / f64(2.0))));let scene_sp_901:f64=scene_R_881.range(150.0,210.0);
return $object4502(scene_i_897,0.0,scene_CY_868,(f64(cos(scene_a_899)) * f64(scene_sp_901)),(f64((f64(sin(scene_a_899)) * f64(scene_sp_901))) * f64((((sin(scene_a_899) > f64(0.0))?0.42:0.85)))),(f64((f64((f64(scene_GATHER_870) + f64(0.42))) + f64((f64(scene_i_897) * f64(0.065))))) + f64(scene_R_881.range(0.0,0.05))),false,scene_R_881.range(0.0,TAU));
return changetype<Record3081>(0);}
function scene_fn911(scene_dt_912:f64=NaN):void{(scene_t_905 += scene_dt_912);
if((scene_t_905 < f64((f64(scene_GATHER_870) - f64(0.03))))){{let scene_i_914:f64=0.0;for(;(scene_i_914 < f64(2.0));scene_i_914++){let scene_a_916:f64=scene_R_881.range(0.0,TAU);let scene_D_918:f64=scene_R_881.range(24.0,52.0);let scene_T_920:f64=scene_R_881.range(0.12,0.18);let scene_v_922:f64=(f64(((f64(scene_D_918) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_920)))) - f64(1.0)))));
let scene_x_924:f64=(f64(cos(scene_a_916)) * f64(scene_D_918));let scene_y_926:f64=Math.min(-(2.0),(f64(scene_CY_868) + f64((f64((f64(sin(scene_a_916)) * f64(scene_D_918))) * f64(0.85)))));let scene_l_928:f64=($logical4503=hypot(scene_x_924,(f64(scene_y_926) - f64(scene_CY_868))),truth($logical4503)?$logical4503:1.0);
scene_ps_883.spawn(2.0,scene_x_924,scene_y_926,(f64(((f64(-(scene_x_924)) / f64(scene_l_928)))) * f64(scene_v_922)),(f64(((f64(((f64(scene_CY_868) - f64(scene_y_926)))) / f64(scene_l_928)))) * f64(scene_v_922)),scene_T_920,(scene_R_881.chance(0.5)?$get4504(scene_C_879,6.0):$get4505(scene_C_879,5.0)));}}}
if(($logical4506=(scene_t_905 >= f64(scene_GATHER_870)),$logical4506?!(scene_released_907):false)){(scene_released_907 = true);
scene_lights_888.add(0.0,(f64(scene_CY_868) - f64(12.0)),96.0,$get4507(scene_C_879,5.0),1.0,0.5);
scene_lights_888.add(0.0,scene_CY_868,40.0,WHITE,0.9,0.1);
{let scene_i_930:f64=0.0;for(;(scene_i_930 < f64(96.0));scene_i_930++){let scene_a_932:f64=scene_R_881.range(0.0,TAU);let scene_sp_934:f64=scene_R_881.range(100.0,250.0);let scene_dn_936:f64=((sin(scene_a_932) > f64(0.0))?0.45:1.0);
scene_ps_883.spawn((scene_R_881.chance(0.65)?1.0:6.0),0.0,scene_CY_868,(f64(cos(scene_a_932)) * f64(scene_sp_934)),(f64((f64(sin(scene_a_932)) * f64(scene_sp_934))) * f64(scene_dn_936)),scene_R_881.range(0.25,0.55),[WHITE,$get4510(scene_C_879,6.0),$get4511(scene_C_879,5.0)][i32(Math.floor(scene_R_881.next()*[WHITE,$get4512(scene_C_879,6.0),$get4513(scene_C_879,5.0)].length))],scene_R_881.range(0.8,1.8));}}
{let scene_i_938:f64=0.0;for(;(scene_i_938 < f64(20.0));scene_i_938++){let scene_a_940:f64=scene_R_881.range(0.0,TAU);let scene_sp_942:f64=scene_R_881.range(130.0,280.0);
scene_ps_883.spawn(0.0,0.0,scene_CY_868,(f64(cos(scene_a_940)) * f64(scene_sp_942)),(f64(sin(scene_a_940)) * f64(scene_sp_942)),scene_R_881.range(0.2,0.45));}}}
if(scene_released_907){const $items4514=scene_runes_890;for(let $i4515:i32=0;$i4515<$items4514.length;$i4515++){let scene_r_944:Record3081=$items4514[$i4515];{if(scene_r_944.v_popped)continue;
(scene_r_944.v_vx -= (f64((f64(scene_r_944.v_vx) * f64(4.2))) * f64(scene_dt_912)));
(scene_r_944.v_vy -= (f64((f64((f64(scene_r_944.v_vy) * f64(4.2))) * f64(scene_dt_912))) + f64((f64(8.0) * f64(scene_dt_912)))));
(scene_r_944.v_x += (f64(scene_r_944.v_vx) * f64(scene_dt_912)));
(scene_r_944.v_y += (f64(scene_r_944.v_vy) * f64(scene_dt_912)));
if(scene_R_881.chance(0.35))scene_ps_883.spawn(1.0,(f64(scene_r_944.v_x) + f64(scene_R_881.range(-(1.5),1.5))),scene_r_944.v_y,(f64((f64(scene_r_944.v_vx) * f64(0.2))) + f64(scene_R_881.range(-(10.0),10.0))),(f64((f64(scene_r_944.v_vy) * f64(0.2))) - f64(scene_R_881.range(5.0,25.0))),scene_R_881.range(0.2,0.4),$get4516(scene_C_879,5.0),0.5);
if((scene_t_905 >= f64(scene_r_944.v_pop))){(scene_r_944.v_popped = true);
scene_pops_903.push($object4517(scene_t_905,scene_r_944.v_x,scene_r_944.v_y));
scene_lights_888.add(scene_r_944.v_x,scene_r_944.v_y,34.0,$get4519(scene_C_879,5.0),0.9,0.22);
scene_lights_888.add(scene_r_944.v_x,scene_r_944.v_y,12.0,WHITE,0.8,0.06);
{let scene_i_946:f64=0.0;for(;(scene_i_946 < f64(9.0));scene_i_946++){let scene_a_948:f64=scene_R_881.range(0.0,TAU);let scene_sp_950:f64=scene_R_881.range(70.0,200.0);
scene_ps_883.spawn(0.0,scene_r_944.v_x,scene_r_944.v_y,(f64(cos(scene_a_948)) * f64(scene_sp_950)),(f64((f64(sin(scene_a_948)) * f64(scene_sp_950))) - f64(40.0)),scene_R_881.range(0.15,0.4));}}
{let scene_i_952:f64=0.0;for(;(scene_i_952 < f64(5.0));scene_i_952++){let scene_a_954:f64=scene_R_881.range(0.0,TAU);let scene_sp_956:f64=scene_R_881.range(20.0,80.0);
scene_ps_883.spawn((truth((f64(scene_i_952) % f64(2.0)))?6.0:1.0),scene_r_944.v_x,scene_r_944.v_y,(f64(cos(scene_a_954)) * f64(scene_sp_956)),(f64((f64(sin(scene_a_954)) * f64(scene_sp_956))) - f64(20.0)),scene_R_881.range(0.3,0.6),[WHITE,$get4521(scene_C_879,6.0)][i32(Math.floor(scene_R_881.next()*[WHITE,$get4522(scene_C_879,6.0)].length))],scene_R_881.range(0.8,1.6));}}}}}}
scene_ps_883.update(scene_dt_912);
scene_lights_888.update(scene_dt_912);}
function scene_fn959(scene_p_960:Writer=changetype<Writer>(0)):void{let scene_k_962:f64=((scene_t_905 < f64(scene_GATHER_870))?(f64(0.4) * f64(((f64(scene_t_905) / f64(scene_GATHER_870))))):Math.max(0.0,(f64(1.0) - f64((f64(((f64(scene_t_905) - f64(scene_GATHER_870)))) / f64(1.1))))));
if((scene_k_962 > f64(0.0)))scene_p_960.glow(0.0,-(1.0),50.0,$get4523(scene_C_879,4.0),(f64(0.3) * f64(scene_k_962)));}
function scene_fn965(scene_p_966:Writer=changetype<Writer>(0)):void{if((scene_t_905 < f64(scene_GATHER_870))){let scene_k_968:f64=(f64(scene_t_905) / f64(scene_GATHER_870));let scene_r_970:f64=(f64(1.0) + f64((f64((f64(3.5) * f64(scene_k_968))) * f64(scene_k_968))));
scene_p_966.circle(0.0,scene_CY_868,(f64(scene_r_970) + f64(1.2)),$get4524(scene_C_879,4.0));
scene_p_966.circle(0.0,scene_CY_868,scene_r_970,$get4525(scene_C_879,6.0));
scene_p_966.circle(0.0,scene_CY_868,(f64(scene_r_970) * f64(0.5)),WHITE);
scene_p_966.glow(0.0,scene_CY_868,(f64(10.0) + f64((f64(20.0) * f64(scene_k_968)))),$get4526(scene_C_879,5.0),(f64(0.4) + f64((f64(0.4) * f64(scene_k_968)))));
let scene_q_972:f64=clamp((f64(((f64(scene_t_905) - f64((f64(scene_GATHER_870) * f64(0.35)))))) / f64(((f64(scene_GATHER_870) * f64(0.65))))));
if(($logical4527=(scene_q_972 > f64(0.0)),$logical4527?(scene_q_972 < f64(1.0)):false))scene_p_966.ring(0.0,scene_CY_868,(f64((f64(scene_r_970) + f64(2.0))) + f64((f64(16.0) * f64(((f64(1.0) - f64(ease_outCubic(scene_q_972)))))))),1.0,((scene_q_972 > f64(0.6))?WHITE:$get4528(scene_C_879,6.0)),(f64(1.0) - f64((f64(scene_q_972) * f64(0.5)))));}else {scene_q_974=(f64(((f64(scene_t_905) - f64(scene_GATHER_870)))) / f64(0.6));
if((scene_q_974 < f64(1.0))){scene_e_976=ease_outCubic(scene_q_974);
if((scene_q_974 < f64(0.12))){scene_p_966.circle(0.0,scene_CY_868,(f64((f64(12.0) * f64(((f64(1.0) - f64((f64(scene_q_974) / f64(0.12)))))))) + f64(2.0)),$get4529(scene_C_879,5.0));
scene_p_966.circle(0.0,scene_CY_868,(f64(12.0) * f64(((f64(1.0) - f64((f64(scene_q_974) / f64(0.12))))))),WHITE);}
if((scene_q_974 < f64(0.32)))support_flare_604(scene_p_966,0.0,scene_CY_868,(f64((f64(30.0) * f64(((f64(1.0) - f64((f64(scene_q_974) / f64(0.32)))))))) + f64(4.0)),(f64(1.0) - f64((f64(scene_q_974) / f64(0.32)))),scene_C_879);
scene_p_966.ringAlpha(0.0,scene_CY_868,(f64(4.0) + f64((f64(62.0) * f64(scene_e_976)))),Math.max(1.0,(f64(5.0) * f64(((f64(1.0) - f64(scene_q_974)))))),((scene_q_974 < f64(0.2))?WHITE:$get4530(scene_C_879,6.0)),scene_fn981);
scene_p_966.ringAlpha(0.0,scene_CY_868,(f64(2.0) + f64((f64(38.0) * f64(ease_outCubic(Math.min(1.0,(f64(scene_q_974) * f64(1.4)))))))),Math.max(1.0,(f64(2.0) * f64(((f64(1.0) - f64(scene_q_974)))))),$get4531(scene_C_879,5.0),scene_fn988);
scene_p_966.glow(0.0,scene_CY_868,(f64(60.0) * f64(((f64(0.4) + f64((f64(0.6) * f64(scene_e_976))))))),$get4532(scene_C_879,5.0),(f64(0.9) * f64(((f64(1.0) - f64(scene_q_974))))));}}
{const $items4533=scene_runes_890;for(let $i4534:i32=0;$i4534<$items4533.length;$i4534++){let scene_r_992:Record3081=$items4533[$i4534];{if(($logical4535=!(scene_released_907),$logical4535?true:scene_r_992.v_popped))continue;
let scene_left_994:f64=(f64(scene_r_992.v_pop) - f64(scene_t_905));let scene_hot_996:bool=($logical4536=((f64(scene_t_905) - f64(scene_GATHER_870)) < f64(0.08)),$logical4536?true:(scene_left_994 < f64(0.06)));let scene_bob_998:f64=(f64(sin((f64((f64(scene_t_905) * f64(9.0))) + f64(scene_r_992.v_ph)))) * f64(0.6));
shared_sigil_833(scene_p_966,scene_r_992.v_g,scene_r_992.v_x,(f64(scene_r_992.v_y) + f64(scene_bob_998)),(scene_hot_996?WHITE:$get4537(scene_C_879,6.0)),1.0,(scene_hot_996?$get4538(scene_C_879,4.0):$get4539(scene_C_879,3.0)));
scene_p_966.glow(scene_r_992.v_x,(f64(scene_r_992.v_y) + f64(scene_bob_998)),10.0,$get4540(scene_C_879,5.0),(scene_hot_996?0.7:0.35));
if((scene_left_994 < f64(0.06)))sparkle(scene_p_966,scene_r_992.v_x,(f64(scene_r_992.v_y) + f64(scene_bob_998)),(f64(3.0) + f64((f64(4.0) * f64(((f64(1.0) - f64((f64(scene_left_994) / f64(0.06))))))))),$get4541(scene_C_879,6.0),$get4542(scene_C_879,5.0),0.5);}}}
{const $items4543=scene_pops_903;for(let $i4544:i32=0;$i4544<$items4543.length;$i4544++){let scene_q_1000:Record3540=$items4543[$i4544];{let scene_k_1002:f64=(f64(((f64(scene_t_905) - f64(scene_q_1000.v_t)))) / f64(0.32));
if((scene_k_1002 >= f64(1.0)))continue;
if((scene_k_1002 < f64(0.35)))support_flare_604(scene_p_966,scene_q_1000.v_x,scene_q_1000.v_y,(f64((f64(11.0) * f64(((f64(1.0) - f64((f64(scene_k_1002) / f64(0.35)))))))) + f64(2.0)),(f64(1.0) - f64((f64(scene_k_1002) / f64(0.35)))),scene_C_879);
scene_p_966.ring(scene_q_1000.v_x,scene_q_1000.v_y,(f64(2.0) + f64((f64(11.0) * f64(ease_outCubic(scene_k_1002))))),Math.max(1.0,(f64(2.0) * f64(((f64(1.0) - f64(scene_k_1002)))))),((scene_k_1002 < f64(0.3))?WHITE:$get4545(scene_C_879,6.0)),(f64(1.15) - f64(scene_k_1002)));}}}
scene_ps_883.draw();
scene_lights_888.draw();}
function scene_fn981(scene_v_982:f64=NaN,scene_ang_983:f64=NaN):f64{return ((((f64(scene_CY_868) + f64((f64(sin(scene_ang_983)) * f64(((f64(4.0) + f64((f64(62.0) * f64(scene_e_976))))))))) > f64(0.0))?0.0:(f64(1.2) - f64(scene_q_974))));
return NaN;}
function scene_fn988(scene_v_989:f64=NaN,scene_ang_990:f64=NaN):f64{return ((((f64(scene_CY_868) + f64((f64(sin(scene_ang_990)) * f64(40.0)))) > f64(0.0))?0.0:(f64(1.0) - f64(scene_q_974))));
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
let support_PF_612:Record1567=$object4546(1.0,2.0,4.0);
let support_B_614:Record1579=$object4547(0.0,1.0,2.0);
let shared_CROSS_835:Array<Array<f64>>=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];
let shared_SIGILS_837:Array<Array<string>|null>=[["..#..",".#.#.","#.#.#","..#..",".###.","..#..",".#.#."],["#...#",".#.#.","..#..",".###.","..#..",".#.#.","#...#"],["#....","##...","#.#..","#..#.","#.#..","##...","#...."],["..#..","#.#.#",".###.","..#..","..#..",".#.#.","#...#"],["#.#.#","#.#.#","#####","..#..","..#..","..#..",".###."],["#...#","##.##","#.#.#","#...#","#.#.#","##.##","#...#"],["..#..",".#.#.","#...#",".#.#.","..#..","..#..","..#.."],["#..#.","#.#..","##...","#....","##...","#.#..","#..#."]];
let scene_CY_868:f64=-(28.0);let scene_GATHER_870:f64=0.22;let scene_N_872:f64=9.0;
function $array4430(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4431():Record470{const r=new Record470();return r;}
function $get4433(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4434(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4436(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4440(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4441(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4442():Record511{const r=new Record511();return r;}
function $get4444(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4446(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4448(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4451(a0:f64):Record1490{const r=new Record1490();r.v_length=a0;return r;}
function $from4453(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4455(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4459(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4463(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4464():Record2410{const r=new Record2410();return r;}
function $array4465(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4477(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4481():Record2961{const r=new Record2961();return r;}
function $object4482(a0:f64,a1:f64):Record2969{const r=new Record2969();r.v_tint=a0;r.v_a=a1;return r;}
function $sprite4483(p:Writer,rows:Array<string>|null,pal:Record2961,x:f64,y:f64,opts:Record2969):void{p.sprite(rows!,[],x,y,(isNaN(opts.v_tint)?NaN:opts.v_tint),(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $object4484():Record2961{const r=new Record2961();return r;}
function $object4485(a0:f64,a1:f64):Record2969{const r=new Record2969();r.v_tint=a0;r.v_a=a1;return r;}
function $object4486():Record2979{const r=new Record2979();return r;}
function $object4487(a0:f64,a1:f64):Record2983{const r=new Record2983();r.v_tint=a0;r.v_a=a1;return r;}
function $sprite4488(p:Writer,rows:Array<string>|null,pal:Record2979,x:f64,y:f64,opts:Record2983):void{p.sprite(rows!,[],x,y,(isNaN(opts.v_tint)?NaN:opts.v_tint),(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $object4489():Record2979{const r=new Record2979();return r;}
function $object4490(a0:f64,a1:f64):Record2983{const r=new Record2983();r.v_tint=a0;r.v_a=a1;return r;}
function $get4492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4491(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3018{const r=new Record3018();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4496(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4497(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4498(a0:f64):Record3048{const r=new Record3048();r.v_length=a0;return r;}
function $from4500(n:f64,cb:((a0:f64,a1:f64)=>Record3081)):Array<Record3081>{const out=new Array<Record3081>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4501(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3145{const r=new Record3145();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object4502(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:f64):Record3081{const r=new Record3081();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_pop=a5;r.v_popped=a6;r.has_v_popped=true;r.v_ph=a7;return r;}
function $get4504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4510(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4517(a0:f64,a1:f64,a2:f64):Record3540{const r=new Record3540();r.v_t=a0;r.v_x=a1;r.v_y=a2;return r;}
function $get4519(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4520(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4521(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4530(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4531(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4537(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4546(a0:f64,a1:f64,a2:f64):Record1567{const r=new Record1567();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4547(a0:f64,a1:f64,a2:f64):Record1579{const r=new Record1579();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4549(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1624|null,a12:f64,a13:f64):Record1624|null{const r=new Record1624();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4551(a:Array<Record1624|null>,i:f64):Record1624|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4558(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4560(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4562(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4565():Record1589{const r=new Record1589();return r;}
let savedFx:Record3145=changetype<Record3145>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1003();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_866(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
