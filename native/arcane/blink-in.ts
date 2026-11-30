// Native port of arcane/blink-in; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1533{v_length:f64=NaN;}
class Record2453{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1045{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3079{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3176{v_length:f64=NaN;}
class Record939{v_t0:f64=NaN;v_t1:f64=NaN;v_spin:f64=NaN;v_ox:f64=NaN;v_oy:f64=NaN;v_tx:f64=NaN;v_ty:f64=NaN;v_c:f64=NaN;}
class Record3382{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1667|null>=changetype<Array<Record1667|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1632=$object4657()){(this.v_list = []);
(this.v_ground = ($nullish4658=support_opts_622.v_ground,($nullish4658==null?(support_fn625):$nullish4658)));}
add(support_b_632:Record1667|null=null):void{let support_life_634:f64=($nullish4640=support_b_632!.v_life,(isNaN($nullish4640)?1.0:$nullish4640));
this.v_list.push($object4641(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1667|null=$get4643(this.v_list,support_i_646);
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
if(($logical4645=($logical4644=(support_b_648!.v_g <= f64(0.0)),$logical4644?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4645?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4646=(support_b_648!.v_bounce > f64(0.0)),$logical4646?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4647=this.v_list;for(let $i4648:i32=0;$i4648<$items4647.length;$i4648++){let support_b_660:Record1667|null=$items4647[$i4648];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4650(((($nullish4651=support_b_660!.v_ramp,($nullish4651==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4651))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4652(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4653(support_R_670,(f64(support_n_672) - f64(1.0))):$get4654(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4655(support_R_670,(f64(support_n_672) - f64(3.0))):$get4656(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1610{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1622{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1667{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1632{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4519:bool=false;
let $logical4528:f64=NaN;
let $logical4529:f64=NaN;
let $logical4548:bool=false;
let $nullish4556:f64=NaN;
let $nullish4557:f64=NaN;
let $logical4558:bool=false;
let $logical4559:bool=false;
let $logical4560:bool=false;
let $logical4561:bool=false;
let $logical4563:bool=false;
let $logical4565:bool=false;
let $logical4566:bool=false;
let $logical4570:bool=false;
let $logical4587:bool=false;
let $logical4588:bool=false;
let $logical4589:bool=false;
let $logical4591:bool=false;
let $logical4593:bool=false;
let $logical4594:f64=NaN;
let $logical4597:bool=false;
let $logical4599:bool=false;
let $logical4606:bool=false;
let $logical4611:bool=false;
let $logical4614:bool=false;
let $logical4619:bool=false;
let $logical4622:bool=false;
let $logical4626:f64=NaN;
let $logical4627:f64=NaN;
let $logical4628:f64=NaN;
let $logical4629:f64=NaN;
let $logical4630:bool=false;
let $logical4633:bool=false;
let $logical4634:bool=false;
let $nullish4640:f64=NaN;
let $logical4644:bool=false;
let $logical4645:bool=false;
let $logical4646:bool=false;
let $nullish4649:Array<f64>=changetype<Array<f64>>(0);
let $nullish4651:Array<f64>=changetype<Array<f64>>(0);
let $nullish4658:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_at_938:((a0:Record939,a1:f64)=>Array<f64>)=changetype<((a0:Record939,a1:f64)=>Array<f64>)>(0);
let scene_arrived_936:bool=false;
let scene_t_934:f64=NaN;
let scene_bits_921:Array<Record939>=changetype<Array<Record939>>(0);
let scene_inside_912:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_COLS_910:Array<f64>=changetype<Array<f64>>(0);
let scene_my_908:f64=NaN;
let scene_mx_906:f64=NaN;
let scene_lights_904:Lights=changetype<Lights>(0);
let scene_ps_899:Particles=changetype<Particles>(0);
let scene_sh_897:Uint8Array=changetype<Uint8Array>(0);
let scene_A_895:MaskActor=changetype<MaskActor>(0);
let scene_R_893:Rng=changetype<Rng>(0);
let scene_C_891:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4519=(numbers_t_412 <= f64(numbers_t0_413)),$logical4519?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4520((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4521()):Array<Array<f64>|null>{const $bind4522:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4522.v_jag)?0.22:$bind4522.v_jag);let shape_depth_482:f64=(isNaN($bind4522.v_depth)?5.0:$bind4522.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4523(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4525:Array<f64>|null=$get4524(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4525![0];let shape_ay_495:f64=$bind4525![1];const $bind4527:Array<f64>|null=$get4526(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4527![0];let shape_by_500:f64=$bind4527![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4531(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4528=shape_L_506,truth($logical4528)?$logical4528:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4529=shape_L_506,truth($logical4529)?$logical4529:1.0)))))) * f64(shape_off_508))))],$get4530(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4532()):Array<Array<Array<f64>|null>>{const $bind4533:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4533.v_count)?3.0:$bind4533.v_count);let shape_len_520:f64=(isNaN($bind4533.v_len)?20.0:$bind4533.v_len);let shape_jag_522:f64=(isNaN($bind4533.v_jag)?0.3:$bind4533.v_jag);let shape_spread_524:f64=(isNaN($bind4533.v_spread)?0.9:$bind4533.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4535:Array<f64>|null=$get4534(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4535![0];let shape_y_535:f64=$bind4535![1];const $bind4537:Array<f64>|null=$get4536(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4537![0];let shape_py_540:f64=$bind4537![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4538(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4543(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4545((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4546(support_R_704,(f64(support_n_706) - f64(2.0))):$get4547(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4548=(support_r_736 <= f64(0.0)),$logical4548?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4549((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4550(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4551(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4552(support_R_747,(f64(support_n_749) - f64(3.0))):$get4553(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2453=$object4554()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4555((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4556=support_opts_783.v_a,(isNaN($nullish4556)?1.0:$nullish4556));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4557=support_opts_783.v_glint,(isNaN($nullish4557)?-(1.0):$nullish4557));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4561=($logical4559=($logical4558=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4558?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4559?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4561?true:(($logical4560=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4560?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4562(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4563=(support_glint_802 >= f64(0.0)),$logical4563?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4564(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4566=($logical4565=(support_u_813 >= f64(0.0)),$logical4565?(support_u_813 <= f64(1.0)):false),$logical4566?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shades_833(shared_A_840:MaskActor=changetype<MaskActor>(0)):Uint8Array{let shared_s_842:Uint8Array=new Uint8Array(i32((f64(shared_A_840.w) * f64(shared_A_840.h))));
{let shared_i_844:f64=0.0;for(;(shared_i_844 < f64(shared_s_842.length));shared_i_844++)if(truth($get4567(shared_A_840.mask.data,shared_i_844)))shared_s_842[i32(shared_i_844)]=u8(((shared_A_840.pixels!=null)?(((luma($get4568(shared_A_840.pixels,shared_i_844)) < f64(0.24))?1.0:((luma($get4569(shared_A_840.pixels,shared_i_844)) < f64(0.62))?2.0:3.0))):2.0));}
return shared_s_842;
return changetype<Uint8Array>(0);}
function shared_squeezed_835(shared_p_855:Writer=changetype<Writer>(0),shared_A_856:MaskActor=changetype<MaskActor>(0),shared_sh_857:Uint8Array=changetype<Uint8Array>(0),shared_sx_858:f64=NaN,shared_body_859:f64=NaN,shared_edge_860:f64=NaN,shared_a_861:f64=1.0,shared_dx_862:f64=0.0):void{if((shared_sx_858 <= f64(0.02)))return;
let shared_cx_864:f64=(f64(shared_A_856.x) + f64((f64(shared_A_856.w) / f64(2.0))));let shared_half_866:f64=(f64((f64(shared_A_856.w) / f64(2.0))) + f64(1.0));
{let shared_y_868:f64=0.0;for(;(shared_y_868 < f64(shared_A_856.h));shared_y_868++){let shared_x_870:f64=Math.floor((f64(shared_cx_864) - f64((f64(shared_half_866) * f64(shared_sx_858)))));for(;(shared_x_870 <= f64(Math.ceil((f64(shared_cx_864) + f64((f64(shared_half_866) * f64(shared_sx_858)))))));shared_x_870++){let shared_i_872:f64=(f64(round((f64((f64(shared_cx_864) + f64((f64(((f64((f64(shared_x_870) + f64(0.5))) - f64(shared_cx_864)))) / f64(shared_sx_858))))) - f64(0.5)))) - f64(shared_A_856.x));let shared_v_874:f64=(($logical4570=(shared_i_872 < f64(0.0)),$logical4570?true:(shared_i_872 >= f64(shared_A_856.w)))?0.0:$get4571(shared_sh_857,(f64((f64(shared_y_868) * f64(shared_A_856.w))) + f64(shared_i_872))));
if(truth(shared_v_874))shared_p_855.dot((f64(shared_x_870) + f64(shared_dx_862)),(f64(shared_A_856.y) + f64(shared_y_868)),((shared_v_874 == 1.0)?shared_edge_860:shared_body_859),shared_a_861);}}}}
function scene_create_876(scene_o_889:Record1045=changetype<Record1045>(0)):Record3382{scene_C_891=fit(scene_o_889.v_palette,8.0);scene_R_893=new Rng(scene_o_889.v_seed);scene_A_895=scene_o_889.v_actor;scene_sh_897=shared_shades_833(scene_A_895);
scene_ps_899=new Particles(scene_R_893,scene_fn902,[WHITE,$get4576(scene_C_891,6.0),$get4577(scene_C_891,5.0),$get4578(scene_C_891,4.0)],0);scene_lights_904=new Lights();
scene_mx_906=(f64(scene_A_895.x) + f64((f64(scene_A_895.w) / f64(2.0))));scene_my_908=(f64(scene_A_895.y) + f64((f64(scene_A_895.h) * f64(0.55))));scene_COLS_910=[WHITE,$get4579(scene_C_891,6.0),$get4580(scene_C_891,6.0),$get4581(scene_C_891,5.0),$get4582(scene_C_891,4.0)];
scene_inside_912=scene_fn917;
scene_bits_921=$from4585(230.0,scene_fn924);
scene_t_934=0.0;scene_arrived_936=false;
scene_at_938=scene_fn943;
return $object4586(scene_fn961,scene_fn989,scene_fn1000);
return changetype<Record3382>(0);}
function scene_fn902($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn917(scene_x_918:f64=NaN,scene_y_919:f64=NaN):f64{return ($logical4591=($logical4589=($logical4588=($logical4587=(scene_x_918 >= f64(0.0)),$logical4587?(scene_y_919 >= f64(0.0)):false),$logical4588?(scene_x_918 < f64(scene_A_895.w)):false),$logical4589?(scene_y_919 < f64(scene_A_895.h)):false),$logical4591?$get4590(scene_A_895.mask.data,(f64((f64(scene_y_919) * f64(scene_A_895.w))) + f64(scene_x_918))):0.0);
return NaN;}
function scene_fn924():Record939{let scene_a_926:f64=scene_R_893.range(0.0,TAU);let scene_d_928:f64=scene_R_893.range(16.0,46.0);let scene_ty_930:f64=(f64(scene_A_895.y) + f64(scene_R_893.range(3.0,(f64(scene_A_895.h) - f64(2.0)))));
let scene_oy_932:f64=(f64((f64((f64(sin(scene_a_926)) * f64(scene_d_928))) * f64(0.8))) - f64(6.0));
if(((f64(scene_ty_930) + f64(scene_oy_932)) > f64(-(2.0))))(scene_oy_932 = (f64(-(Math.abs(scene_oy_932))) - f64(2.0)));
return $object4592((f64(scene_mx_906) + f64(scene_R_893.range(-(1.0),1.0))),scene_ty_930,(f64(cos(scene_a_926)) * f64(scene_d_928)),scene_oy_932,scene_R_893.range(0.0,0.1),(f64(scene_LINE_878) + f64(scene_R_893.range(-(0.02),scene_GROW_880))),(f64(scene_R_893.range(0.8,1.8)) * f64(scene_R_893.sign())),scene_COLS_910[i32(Math.floor(scene_R_893.next()*scene_COLS_910.length))]);
return changetype<Record939>(0);}
function scene_fn943(scene_b_944:Record939=changetype<Record939>(0),scene_tt_945:f64=NaN):Array<f64>{let scene_k_947:f64=clamp((f64(((f64(scene_tt_945) - f64(scene_b_944.v_t0)))) / f64(((f64(scene_b_944.v_t1) - f64(scene_b_944.v_t0))))));let scene_e_949:f64=ease_outCubic(scene_k_947);let scene_r_951:f64=(f64(1.0) - f64(scene_e_949));let scene_sp_953:f64=(f64((f64(scene_b_944.v_spin) * f64(scene_r_951))) * f64(1.2));
let scene_ox_955:f64=(f64((f64(scene_b_944.v_ox) * f64(cos(scene_sp_953)))) - f64((f64(scene_b_944.v_oy) * f64(sin(scene_sp_953)))));let scene_oy_957:f64=(f64((f64(scene_b_944.v_ox) * f64(sin(scene_sp_953)))) + f64((f64(scene_b_944.v_oy) * f64(cos(scene_sp_953)))));
return [(f64(scene_b_944.v_tx) + f64((f64(scene_ox_955) * f64(scene_r_951)))),Math.min(-(1.0),(f64(scene_b_944.v_ty) + f64((f64(scene_oy_957) * f64(scene_r_951))))),scene_k_947];
return changetype<Array<f64>>(0);}
function scene_fn961(scene_dt_962:f64=NaN):void{(scene_t_934 += scene_dt_962);
if(($logical4593=(scene_t_934 < f64(scene_LINE_878)),$logical4593?scene_R_893.chance(0.6):false)){let scene_a_964:f64=scene_R_893.range(0.0,TAU);let scene_D_966:f64=scene_R_893.range(22.0,44.0);let scene_T_968:f64=scene_R_893.range(0.12,0.18);let scene_v_970:f64=(f64(((f64(scene_D_966) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_968)))) - f64(1.0)))));
let scene_x_972:f64=(f64(scene_mx_906) + f64((f64(cos(scene_a_964)) * f64(scene_D_966))));let scene_y_974:f64=Math.min(-(2.0),(f64(scene_my_908) + f64((f64(sin(scene_a_964)) * f64(scene_D_966)))));let scene_l_976:f64=($logical4594=hypot((f64(scene_x_972) - f64(scene_mx_906)),(f64(scene_y_974) - f64(scene_my_908))),truth($logical4594)?$logical4594:1.0);
scene_ps_899.spawn(2.0,scene_x_972,scene_y_974,(f64(((f64(((f64(scene_mx_906) - f64(scene_x_972)))) / f64(scene_l_976)))) * f64(scene_v_970)),(f64(((f64(((f64(scene_my_908) - f64(scene_y_974)))) / f64(scene_l_976)))) * f64(scene_v_970)),scene_T_968,(scene_R_893.chance(0.5)?$get4595(scene_C_891,6.0):$get4596(scene_C_891,5.0)));}
if(($logical4597=!(scene_arrived_936),$logical4597?(scene_t_934 >= f64(scene_ARRIVE_884)):false)){(scene_arrived_936 = true);
scene_lights_904.add(scene_mx_906,(f64(scene_my_908) - f64(6.0)),56.0,$get4598(scene_C_891,5.0),0.9,0.35);
scene_lights_904.add(scene_mx_906,scene_my_908,24.0,WHITE,0.8,0.1);
{let scene_i_978:f64=0.0;for(;(scene_i_978 < f64(30.0));scene_i_978++){let scene_a_980:f64=scene_R_893.range(0.0,TAU);let scene_sp_982:f64=scene_R_893.range(35.0,110.0);
scene_ps_899.spawn((scene_R_893.chance(0.6)?6.0:1.0),scene_mx_906,scene_my_908,(f64(cos(scene_a_980)) * f64(scene_sp_982)),(f64((f64((f64(sin(scene_a_980)) * f64(scene_sp_982))) * f64(0.7))) - f64(30.0)),scene_R_893.range(0.4,0.85),scene_COLS_910[i32(Math.floor(scene_R_893.next()*scene_COLS_910.length))],scene_R_893.range(0.6,1.6));}}
{let scene_i_984:f64=0.0;for(;(scene_i_984 < f64(12.0));scene_i_984++){let scene_s_986:f64=scene_R_893.sign();
scene_ps_899.spawn(0.0,(f64(scene_mx_906) + f64((f64(scene_s_986) * f64(scene_R_893.range(2.0,8.0))))),-(1.0),(f64(scene_s_986) * f64(scene_R_893.range(60.0,180.0))),-(scene_R_893.range(20.0,110.0)),scene_R_893.range(0.2,0.45));}}}
scene_ps_899.update(scene_dt_962);
scene_lights_904.update(scene_dt_962);}
function scene_fn989(scene_p_990:Writer=changetype<Writer>(0)):void{let scene_k_992:f64=(f64(((f64((f64(scene_t_934) - f64(scene_ARRIVE_884))) + f64(0.03)))) / f64(0.5));
if(($logical4599=(scene_k_992 >= f64(0.0)),$logical4599?(scene_k_992 < f64(1.0)):false))support_band_606(scene_p_990,0.0,0.0,(f64(4.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_992))))),0.2,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_992)))))),(f64(1.15) - f64(scene_k_992)),[$get4600(scene_C_891,3.0),$get4601(scene_C_891,5.0),$get4602(scene_C_891,6.0),WHITE],scene_fn996,(scene_k_992 < f64(0.25)));
scene_p_990.glow(0.0,-(1.0),26.0,$get4603(scene_C_891,5.0),(f64(0.3) * f64((((scene_t_934 < f64(scene_ARRIVE_884))?(f64(scene_t_934) / f64(scene_ARRIVE_884)):(f64(1.0) - f64(clamp((f64(((f64(scene_t_934) - f64(scene_ARRIVE_884)))) / f64(0.5))))))))));}
function scene_fn996(scene_g_997:f64=NaN):bool{return (sin(scene_g_997) < f64(0.0));
return false;}
function scene_fn1000(scene_p_1001:Writer=changetype<Writer>(0)):void{{const $items4604=scene_bits_921;for(let $i4605:i32=0;$i4605<$items4604.length;$i4605++){let scene_b_1003:Record939=$items4604[$i4605];{if(($logical4606=(scene_t_934 < f64(scene_b_1003.v_t0)),$logical4606?true:(scene_t_934 > f64((f64(scene_b_1003.v_t1) + f64(0.02))))))continue;
const $bind4607:Array<f64>=scene_at_938(scene_b_1003,scene_t_934);let scene_x_1006:f64=$bind4607[0];let scene_y_1008:f64=$bind4607[1];let scene_k_1010:f64=$bind4607[2];
scene_p_1001.dot(scene_x_1006,scene_y_1008,((scene_k_1010 > f64(0.75))?WHITE:scene_b_1003.v_c),Math.min(1.0,(f64(0.35) + f64((f64(scene_k_1010) * f64(2.0))))));
if((scene_k_1010 > f64(0.55))){const $bind4608:Array<f64>=scene_at_938(scene_b_1003,(f64(scene_t_934) - f64(0.015)));let scene_px_1013:f64=$bind4608[0];let scene_py_1015:f64=$bind4608[1];
scene_p_1001.dot((f64(((f64(scene_x_1006) + f64(scene_px_1013)))) / f64(2.0)),(f64(((f64(scene_y_1008) + f64(scene_py_1015)))) / f64(2.0)),$get4609(scene_C_891,5.0),0.8);}
if((scene_k_1010 > f64(0.8)))scene_p_1001.glow(scene_x_1006,scene_y_1008,3.0,$get4610(scene_C_891,6.0),0.3);}}}
if(($logical4611=(scene_t_934 >= f64((f64(scene_LINE_878) - f64(0.04)))),$logical4611?(scene_t_934 < f64(scene_LINE_878)):false)){let scene_q_1017:f64=(f64(((f64((f64(scene_t_934) - f64(scene_LINE_878))) + f64(0.04)))) / f64(0.04));
sparkle(scene_p_1001,scene_mx_906,scene_my_908,(f64(2.0) + f64((f64(3.0) * f64(scene_q_1017)))),$get4612(scene_C_891,6.0),$get4613(scene_C_891,5.0),0.6);}else if(($logical4614=(scene_t_934 >= f64(scene_LINE_878)),$logical4614?(scene_t_934 < f64((f64(scene_LINE_878) + f64(scene_GROW_880)))):false)){let scene_q_1019:f64=ease_outCubic((f64(((f64(scene_t_934) - f64(scene_LINE_878)))) / f64(scene_GROW_880)));let scene_hh_1021:f64=(f64(((f64((f64(scene_A_895.h) / f64(2.0))) + f64(3.0)))) * f64(scene_q_1019));
{let scene_y_1023:f64=(f64(-(scene_hh_1021)) - f64(2.0));for(;(scene_y_1023 <= f64((f64(scene_hh_1021) + f64(2.0))));scene_y_1023++)scene_p_1001.dot(scene_mx_906,(f64(scene_my_908) + f64(scene_y_1023)),((Math.abs(scene_y_1023) < f64(scene_hh_1021))?WHITE:$get4615(scene_C_891,6.0)),((Math.abs(scene_y_1023) < f64(scene_hh_1021))?1.0:0.7));}
{let scene_y_1025:f64=(f64(-(scene_hh_1021)) * f64(0.7));for(;(scene_y_1025 <= f64((f64(scene_hh_1021) * f64(0.7))));scene_y_1025++)((scene_p_1001.dot((f64(scene_mx_906) - f64(1.0)),(f64(scene_my_908) + f64(scene_y_1025)),$get4616(scene_C_891,5.0),0.6) , scene_p_1001.dot((f64(scene_mx_906) + f64(1.0)),(f64(scene_my_908) + f64(scene_y_1025)),$get4617(scene_C_891,5.0),0.6)));}
scene_p_1001.glow(scene_mx_906,scene_my_908,30.0,$get4618(scene_C_891,5.0),0.9);
scene_p_1001.glow(scene_mx_906,scene_my_908,8.0,WHITE,0.5);}else if(($logical4619=(scene_t_934 >= f64((f64(scene_LINE_878) + f64(scene_GROW_880)))),$logical4619?(scene_t_934 < f64(scene_ARRIVE_884)):false)){let scene_q_1027:f64=ease_outCubic((f64(((f64((f64(scene_t_934) - f64(scene_LINE_878))) - f64(scene_GROW_880)))) / f64(scene_OPEN_882)));
shared_squeezed_835(scene_p_1001,scene_A_895,scene_sh_897,scene_q_1027,WHITE,$get4620(scene_C_891,6.0));
scene_p_1001.glow(scene_mx_906,scene_my_908,36.0,$get4621(scene_C_891,5.0),0.8);}else if(($logical4622=(scene_t_934 >= f64(scene_ARRIVE_884)),$logical4622?(scene_t_934 < f64((f64(scene_ARRIVE_884) + f64(0.42)))):false)){let scene_k_1029:f64=(f64(1.0) - f64((f64(((f64(scene_t_934) - f64(scene_ARRIVE_884)))) / f64(0.42))));let scene_f_1031:f64=Math.floor((f64(scene_t_934) * f64(30.0)));
if((scene_k_1029 > f64(0.86)))shared_squeezed_835(scene_p_1001,scene_A_895,scene_sh_897,1.0,WHITE,$get4623(scene_C_891,6.0));
{let scene_y_1033:f64=0.0;for(;(scene_y_1033 < f64(scene_A_895.h));scene_y_1033++){let scene_x_1035:f64=0.0;for(;(scene_x_1035 < f64(scene_A_895.w));scene_x_1035++)if(truth(scene_inside_912(scene_x_1035,scene_y_1033)))scene_p_1001.light((f64(scene_A_895.x) + f64(scene_x_1035)),(f64(scene_A_895.y) + f64(scene_y_1033)),$get4624(scene_C_891,6.0),(f64((f64(scene_k_1029) * f64(scene_k_1029))) * f64(((($get4625(scene_sh_897,(f64((f64(scene_y_1033) * f64(scene_A_895.w))) + f64(scene_x_1035))) == 1.0)?0.3:0.8)))));else if(($logical4629=(($logical4628=($logical4627=($logical4626=scene_inside_912((f64(scene_x_1035) - f64(1.0)),scene_y_1033),truth($logical4626)?$logical4626:scene_inside_912((f64(scene_x_1035) + f64(1.0)),scene_y_1033)),truth($logical4627)?$logical4627:scene_inside_912(scene_x_1035,(f64(scene_y_1033) - f64(1.0)))),truth($logical4628)?$logical4628:scene_inside_912(scene_x_1035,(f64(scene_y_1033) + f64(1.0))))),truth($logical4629)?(rand(scene_x_1035,scene_y_1033,scene_f_1031) < f64((f64(0.85) * f64(scene_k_1029)))):false))scene_p_1001.px((f64(scene_A_895.x) + f64(scene_x_1035)),(f64(scene_A_895.y) + f64(scene_y_1033)),(($logical4630=(scene_k_1029 > f64(0.5)),$logical4630?(rand(scene_x_1035,scene_y_1033,7.0) < f64(0.5)):false)?WHITE:$get4631(scene_C_891,6.0)));}}
scene_p_1001.glow(scene_mx_906,scene_my_908,34.0,$get4632(scene_C_891,5.0),(f64(0.6) * f64(scene_k_1029)));}
if(($logical4633=(scene_t_934 >= f64(scene_ARRIVE_884)),$logical4633?(scene_t_934 < f64((f64(scene_ARRIVE_884) + f64(0.2)))):false)){let scene_q_1037:f64=(f64(((f64(scene_t_934) - f64(scene_ARRIVE_884)))) / f64(0.2));
support_flare_604(scene_p_1001,scene_mx_906,(f64(scene_my_908) - f64(4.0)),(f64((f64(18.0) * f64(pow((f64(1.0) - f64(scene_q_1037)),1.5)))) + f64(2.0)),(f64(1.0) - f64(scene_q_1037)),scene_C_891);}
let scene_k_1039:f64=(f64(((f64((f64(scene_t_934) - f64(scene_ARRIVE_884))) + f64(0.03)))) / f64(0.5));
if(($logical4634=(scene_k_1039 >= f64(0.0)),$logical4634?(scene_k_1039 < f64(1.0)):false))support_band_606(scene_p_1001,0.0,0.0,(f64(4.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_1039))))),0.2,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1039)))))),(f64(1.15) - f64(scene_k_1039)),[$get4635(scene_C_891,3.0),$get4636(scene_C_891,5.0),$get4637(scene_C_891,6.0),WHITE],scene_fn1043,(scene_k_1039 < f64(0.25)));
scene_ps_899.draw();
scene_lights_904.draw();}
function scene_fn1043(scene_g_1044:f64=NaN):bool{return (sin(scene_g_1044) >= f64(0.0));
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
let support_PF_612:Record1610=$object4638(1.0,2.0,4.0);
let support_B_614:Record1622=$object4639(0.0,1.0,2.0);
let scene_LINE_878:f64=0.26;let scene_GROW_880:f64=0.1;let scene_OPEN_882:f64=0.12;let scene_ARRIVE_884:f64=(f64((f64(scene_LINE_878) + f64(scene_GROW_880))) + f64(scene_OPEN_882));
function $array4520(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4521():Record470{const r=new Record470();return r;}
function $get4523(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4524(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4526(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4530(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4531(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4532():Record511{const r=new Record511();return r;}
function $get4534(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4536(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4538(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4541(a0:f64):Record1533{const r=new Record1533();r.v_length=a0;return r;}
function $from4543(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4545(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4549(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4554():Record2453{const r=new Record2453();return r;}
function $array4555(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4562(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4567(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4568(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4569(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4571(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4572(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3079{const r=new Record3079();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4583(a0:f64):Record3176{const r=new Record3176();r.v_length=a0;return r;}
function $from4585(n:f64,cb:(()=>Record939)):Array<Record939>{const out=new Array<Record939>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $object4586(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3382{const r=new Record3382();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4590(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4592(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record939{const r=new Record939();r.v_tx=a0;r.v_ty=a1;r.v_ox=a2;r.v_oy=a3;r.v_t0=a4;r.v_t1=a5;r.v_spin=a6;r.v_c=a7;return r;}
function $get4595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4596(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4610(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4615(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4616(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4617(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4621(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4623(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4624(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4625(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4631(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4638(a0:f64,a1:f64,a2:f64):Record1610{const r=new Record1610();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4639(a0:f64,a1:f64,a2:f64):Record1622{const r=new Record1622();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4641(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1667|null,a12:f64,a13:f64):Record1667|null{const r=new Record1667();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4643(a:Array<Record1667|null>,i:f64):Record1667|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4650(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4657():Record1632{const r=new Record1632();return r;}
let savedFx:Record3382=changetype<Record3382>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1045();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_876(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
