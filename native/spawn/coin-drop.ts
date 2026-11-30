// Native port of spawn/coin-drop; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1461{v_length:f64=NaN;}
class Record2381{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record969{v_palette:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_coins:f64=NaN;v_seed:f64=NaN;}
class Record2833{v_o:f64=NaN;v_h:f64=NaN;v_l:f64=NaN;v_m:f64=NaN;v_d:f64=NaN;}
class Record2859{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2936{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_r:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;}
class Record3030{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_ph:f64=NaN;v_w:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_hits:f64=NaN;v_out:f64=NaN;v_glint:f64=NaN;v_born:f64=NaN;v_gone:bool=false;has_v_gone:bool=false;v_restAt:f64=NaN;}
class Record3363{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1595|null>=changetype<Array<Record1595|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1560=$object4509()){(this.v_list = []);
(this.v_ground = ($nullish4510=support_opts_622.v_ground,($nullish4510==null?(support_fn625):$nullish4510)));}
add(support_b_632:Record1595|null=null):void{let support_life_634:f64=($nullish4492=support_b_632!.v_life,(isNaN($nullish4492)?1.0:$nullish4492));
this.v_list.push($object4493(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1595|null=$get4495(this.v_list,support_i_646);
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
if(($logical4497=($logical4496=(support_b_648!.v_g <= f64(0.0)),$logical4496?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4497?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4498=(support_b_648!.v_bounce > f64(0.0)),$logical4498?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4499=this.v_list;for(let $i4500:i32=0;$i4500<$items4499.length;$i4500++){let support_b_660:Record1595|null=$items4499[$i4500];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4502(((($nullish4503=support_b_660!.v_ramp,($nullish4503==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4503))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4504(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4505(support_R_670,(f64(support_n_672) - f64(1.0))):$get4506(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4507(support_R_670,(f64(support_n_672) - f64(3.0))):$get4508(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1538{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1550{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1595{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1560{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4372:bool=false;
let $logical4381:f64=NaN;
let $logical4382:f64=NaN;
let $logical4401:bool=false;
let $nullish4409:f64=NaN;
let $nullish4410:f64=NaN;
let $logical4411:bool=false;
let $logical4412:bool=false;
let $logical4413:bool=false;
let $logical4414:bool=false;
let $logical4416:bool=false;
let $logical4418:bool=false;
let $logical4419:bool=false;
let $logical4449:bool=false;
let $logical4455:bool=false;
let $logical4463:bool=false;
let $logical4464:bool=false;
let $logical4465:bool=false;
let $logical4470:bool=false;
let $logical4483:bool=false;
let $nullish4492:f64=NaN;
let $logical4496:bool=false;
let $logical4497:bool=false;
let $logical4498:bool=false;
let $nullish4501:Array<f64>=changetype<Array<f64>>(0);
let $nullish4503:Array<f64>=changetype<Array<f64>>(0);
let $nullish4510:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_891:f64=NaN;
let scene_balls_865:Array<Record2936|null>=changetype<Array<Record2936|null>>(0);
let scene_coins_863:Array<Record3030>=changetype<Array<Record3030>>(0);
let scene_lights_861:Lights=changetype<Lights>(0);
let scene_ps_859:Particles=changetype<Particles>(0);
let scene_PAL_857:Record2833=changetype<Record2833>(0);
let scene_R_850:Rng=changetype<Rng>(0);
let scene_SM_848:Array<f64>=changetype<Array<f64>>(0);
let scene_C_846:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4372=(numbers_t_412 <= f64(numbers_t0_413)),$logical4372?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4373((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4374()):Array<Array<f64>|null>{const $bind4375:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4375.v_jag)?0.22:$bind4375.v_jag);let shape_depth_482:f64=(isNaN($bind4375.v_depth)?5.0:$bind4375.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4376(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4378:Array<f64>|null=$get4377(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4378![0];let shape_ay_495:f64=$bind4378![1];const $bind4380:Array<f64>|null=$get4379(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4380![0];let shape_by_500:f64=$bind4380![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4384(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4381=shape_L_506,truth($logical4381)?$logical4381:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4382=shape_L_506,truth($logical4382)?$logical4382:1.0)))))) * f64(shape_off_508))))],$get4383(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4385()):Array<Array<Array<f64>|null>>{const $bind4386:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4386.v_count)?3.0:$bind4386.v_count);let shape_len_520:f64=(isNaN($bind4386.v_len)?20.0:$bind4386.v_len);let shape_jag_522:f64=(isNaN($bind4386.v_jag)?0.3:$bind4386.v_jag);let shape_spread_524:f64=(isNaN($bind4386.v_spread)?0.9:$bind4386.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4388:Array<f64>|null=$get4387(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4388![0];let shape_y_535:f64=$bind4388![1];const $bind4390:Array<f64>|null=$get4389(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4390![0];let shape_py_540:f64=$bind4390![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4391(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4396(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4398((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4399(support_R_704,(f64(support_n_706) - f64(2.0))):$get4400(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4401=(support_r_736 <= f64(0.0)),$logical4401?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4402((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4403(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4404(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4405(support_R_747,(f64(support_n_749) - f64(3.0))):$get4406(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2381=$object4407()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4408((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4409=support_opts_783.v_a,(isNaN($nullish4409)?1.0:$nullish4409));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4410=support_opts_783.v_glint,(isNaN($nullish4410)?-(1.0):$nullish4410));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4414=($logical4412=($logical4411=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4411?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4412?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4414?true:(($logical4413=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4413?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4415(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4416=(support_glint_802 >= f64(0.0)),$logical4416?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4417(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4419=($logical4418=(support_u_813 >= f64(0.0)),$logical4418?(support_u_813 <= f64(1.0)):false),$logical4419?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_create_833(scene_o_844:Record969=changetype<Record969>(0)):Record3363{scene_C_846=fit(scene_o_844.v_palette,8.0);scene_SM_848=fit(scene_o_844.v_smoke,4.0);scene_R_850=new Rng(scene_o_844.v_seed);let scene_floor_852:((a0:f64)=>f64)=scene_fn855;
scene_PAL_857=$object4420($get4421(scene_C_846,1.0),$get4422(scene_C_846,6.0),$get4423(scene_C_846,5.0),$get4424(scene_C_846,4.0),$get4425(scene_C_846,3.0));
scene_ps_859=new Particles(scene_R_850,scene_floor_852,[WHITE,$get4430(scene_C_846,6.0),$get4431(scene_C_846,5.0),$get4432(scene_C_846,3.0)],0);scene_lights_861=new Lights();
scene_coins_863=[];scene_balls_865=[];
{let scene_i_867:f64=0.0;for(;(scene_i_867 < f64(10.0));scene_i_867++){let scene_a_869:f64=(f64((f64(((f64(scene_i_867) / f64(10.0)))) * f64(TAU))) + f64(scene_R_850.range(-(0.25),0.25)));let scene_sp_871:f64=scene_R_850.range(60.0,100.0);
let scene_life_873:f64=scene_R_850.range(0.55,0.85);
scene_balls_865.push($object4433((f64(cos(scene_a_869)) * f64(2.0)),(f64(scene_CY_835) + f64((f64(sin(scene_a_869)) * f64(2.0)))),(f64(cos(scene_a_869)) * f64(scene_sp_871)),(f64((f64((f64(sin(scene_a_869)) * f64(scene_sp_871))) * f64(0.7))) - f64(10.0)),scene_R_850.range(4.0,6.0),scene_life_873,scene_life_873));}}
let scene_n_875:f64=scene_o_844.v_coins;
{let scene_i_877:f64=0.0;for(;(scene_i_877 < f64(scene_n_875));scene_i_877++){let scene_u_879:f64=((scene_n_875 > f64(1.0))?(f64((f64(scene_i_877) / f64(((f64(scene_n_875) - f64(1.0)))))) - f64(0.5)):0.0);let scene_a_881:f64=(f64((f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_u_879) * f64(1.6))))) + f64(scene_R_850.range(-(0.1),0.1)));let scene_sp_883:f64=scene_R_850.range(230.0,300.0);
scene_coins_863.push($object4435(scene_R_850.range(-(3.0),3.0),scene_CY_835,(f64((f64(cos(scene_a_881)) * f64(scene_sp_883))) * f64(0.4)),(f64(sin(scene_a_881)) * f64(scene_sp_883)),scene_R_850.range(0.0,TAU),(f64(scene_R_850.range(9.0,15.0)) * f64(scene_R_850.sign())),false,0.0,(f64((f64(2.15) + f64((f64(scene_i_877) * f64(0.07))))) + f64(scene_R_850.range(0.0,0.1))),scene_R_850.range(1.2,1.9),scene_R_850.range(0.04,0.12)));}}
{let scene_i_885:f64=0.0;for(;(scene_i_885 < f64(8.0));scene_i_885++){let scene_a_887:f64=scene_R_850.range(0.0,TAU);let scene_sp_889:f64=scene_R_850.range(50.0,120.0);
scene_ps_859.spawn(6.0,0.0,scene_CY_835,(f64(cos(scene_a_887)) * f64(scene_sp_889)),(f64((f64(sin(scene_a_887)) * f64(scene_sp_889))) - f64(20.0)),scene_R_850.range(0.3,0.6),[WHITE,$get4439(scene_C_846,6.0),$get4440(scene_C_846,5.0)][i32(Math.floor(scene_R_850.next()*[WHITE,$get4441(scene_C_846,6.0),$get4442(scene_C_846,5.0)].length))],scene_R_850.range(0.8,1.8));}}
scene_lights_861.add(0.0,scene_CY_835,44.0,$get4443(scene_C_846,4.0),0.7,0.4);
scene_lights_861.add(0.0,scene_CY_835,20.0,WHITE,0.7,0.1);
scene_t_891=0.0;
scene_drawCoin_893
return $object4444(scene_fn925,scene_fn943,scene_fn949);
return changetype<Record3363>(0);}
function scene_fn855($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_drawCoin_893(scene_p_900:Writer=changetype<Writer>(0),scene_x_901:f64=NaN,scene_y_902:f64=NaN,scene_ph_903:f64=NaN):void{let scene_c_905:f64=cos(scene_ph_903);let scene_sx_907:f64=Math.abs(scene_c_905);
if((scene_sx_907 < f64(0.28))){{let scene_dy_909:f64=-(3.0);for(;(scene_dy_909 <= f64(3.0));scene_dy_909++)scene_p_900.px(scene_x_901,(f64(scene_y_902) + f64(scene_dy_909)),((Math.abs(scene_dy_909) == 3.0)?$get4445(scene_C_846,1.0):((scene_dy_909 < f64(0.0))?$get4446(scene_C_846,6.0):$get4447(scene_C_846,5.0))));}
if((scene_sx_907 > f64(0.12))){let scene_dy_911:f64=-(2.0);for(;(scene_dy_911 <= f64(2.0));scene_dy_911++)scene_p_900.px((f64(scene_x_901) + f64((((scene_c_905 > f64(0.0))?1.0:-(1.0))))),(f64(scene_y_902) + f64(scene_dy_911)),$get4448(scene_C_846,3.0));}
return;}
let scene_half_913:f64=(f64(4.0) * f64(scene_sx_907));
{let scene_px_915:f64=Math.floor((f64(scene_x_901) - f64(scene_half_913)));for(;(scene_px_915 < f64(Math.ceil((f64(scene_x_901) + f64(scene_half_913)))));scene_px_915++){let scene_col_917:f64=Math.floor((f64((f64(((f64((f64(scene_px_915) + f64(0.5))) - f64(scene_x_901)))) / f64(scene_sx_907))) + f64(4.0)));
if(($logical4449=(scene_col_917 < f64(0.0)),$logical4449?true:(scene_col_917 > f64(7.0))))continue;
if((scene_c_905 < f64(0.0)))(scene_col_917 = (f64(7.0) - f64(scene_col_917)));
{let scene_row_919:f64=0.0;for(;(scene_row_919 < f64(8.0));scene_row_919++){let scene_ch_921:string=$get4450(scene_COIN_837,scene_row_919)[i32(scene_col_917)];
if((scene_ch_921 != "."))scene_p_900.px(scene_px_915,round((f64((f64(scene_y_902) - f64(4.0))) + f64(scene_row_919))),$key4451(scene_PAL_857,scene_ch_921));}}}}}
function scene_fn925(scene_dt_926:f64=NaN):void{(scene_t_891 += scene_dt_926);
{let scene_i_928:f64=(f64(scene_balls_865.length) - f64(1.0));for(;(scene_i_928 >= f64(0.0));scene_i_928--){let scene_b_930:Record2936|null=$get4452(scene_balls_865,scene_i_928);
if((((scene_b_930!.v_life -= scene_dt_926)) <= f64(0.0))){scene_balls_865.splice(i32(scene_i_928),i32(1.0));
continue;}
(scene_b_930!.v_vx -= (f64((f64(scene_b_930!.v_vx) * f64(7.0))) * f64(scene_dt_926)));
(scene_b_930!.v_vy -= (f64((f64((f64(scene_b_930!.v_vy) * f64(7.0))) * f64(scene_dt_926))) + f64((f64(26.0) * f64(scene_dt_926)))));
(scene_b_930!.v_x += (f64(scene_b_930!.v_vx) * f64(scene_dt_926)));
(scene_b_930!.v_y += (f64(scene_b_930!.v_vy) * f64(scene_dt_926)));}}
{const $items4453=scene_coins_863;for(let $i4454:i32=0;$i4454<$items4453.length;$i4454++){let scene_c_932:Record3030=$items4453[$i4454];{if(($logical4455=!(scene_c_932.v_gone),$logical4455?(scene_t_891 >= f64(scene_c_932.v_out)):false)){(scene_c_932.v_gone = true);
{let scene_j_934:f64=0.0;for(;(scene_j_934 < f64(5.0));scene_j_934++){let scene_a_936:f64=scene_R_850.range(-(Math.PI),0.0);let scene_sp_938:f64=scene_R_850.range(25.0,60.0);
scene_ps_859.spawn(6.0,scene_c_932.v_x,-(3.0),(f64(cos(scene_a_936)) * f64(scene_sp_938)),(f64(sin(scene_a_936)) * f64(scene_sp_938)),scene_R_850.range(0.3,0.55),[WHITE,$get4458(scene_C_846,6.0),$get4459(scene_C_846,5.0)][i32(Math.floor(scene_R_850.next()*[WHITE,$get4460(scene_C_846,6.0),$get4461(scene_C_846,5.0)].length))],scene_R_850.range(0.7,1.4));}}
scene_lights_861.add(scene_c_932.v_x,-(3.0),14.0,$get4462(scene_C_846,5.0),0.6,0.2);}
if(($logical4464=($logical4463=(scene_t_891 < f64(scene_c_932.v_born)),$logical4463?true:(scene_t_891 > f64(scene_c_932.v_out))),$logical4464?true:scene_c_932.v_rest))continue;
(scene_c_932.v_vy += (f64(820.0) * f64(scene_dt_926)));
(scene_c_932.v_vx -= (f64((f64(scene_c_932.v_vx) * f64(0.4))) * f64(scene_dt_926)));
(scene_c_932.v_x += (f64(scene_c_932.v_vx) * f64(scene_dt_926)));
(scene_c_932.v_y += (f64(scene_c_932.v_vy) * f64(scene_dt_926)));
(scene_c_932.v_ph += (f64(scene_c_932.v_w) * f64(scene_dt_926)));
if(($logical4465=(scene_c_932.v_y >= f64(-(1.5))),$logical4465?(scene_c_932.v_vy > f64(0.0)):false)){(scene_c_932.v_y = -(1.5));
scene_c_932.v_hits++;
scene_ps_859.spawn(6.0,scene_c_932.v_x,-(3.0),0.0,-(8.0),0.25,WHITE,((scene_c_932.v_hits == 1.0)?2.2:1.4));
{let scene_j_940:f64=0.0;for(;(scene_j_940 < f64(2.0));scene_j_940++)scene_ps_859.spawn(5.0,(f64(scene_c_932.v_x) + f64(scene_R_850.range(-(1.0),1.0))),-(0.5),(f64(scene_R_850.sign()) * f64(scene_R_850.range(8.0,24.0))),-(scene_R_850.range(2.0,8.0)),scene_R_850.range(0.25,0.45),$get4466(scene_SM_848,1.0),scene_R_850.range(1.0,1.8));}
scene_lights_861.add(scene_c_932.v_x,-(3.0),12.0,$get4467(scene_C_846,5.0),0.5,0.15);
if((scene_c_932.v_vy > f64(110.0)))((((scene_c_932.v_vy *= -(0.45))) , ((scene_c_932.v_vx *= 0.7))) , ((scene_c_932.v_w = (f64((f64(scene_c_932.v_w) * f64(0.8))) + f64(scene_R_850.range(-(2.0),2.0))))));else ((((scene_c_932.v_rest = true)) , ((scene_c_932.v_vx = (scene_c_932.v_vy = 0.0)))) , ((scene_c_932.v_restAt = scene_t_891)));}}}}
scene_ps_859.update(scene_dt_926);
scene_lights_861.update(scene_dt_926);}
function scene_fn943(scene_p_944:Writer=changetype<Writer>(0)):void{{const $items4468=scene_coins_863;for(let $i4469:i32=0;$i4469<$items4468.length;$i4469++){let scene_c_946:Record3030=$items4468[$i4469];if(($logical4470=scene_c_946.v_rest,$logical4470?(scene_t_891 < f64(scene_c_946.v_out)):false))scene_p_944.glow(scene_c_946.v_x,-(1.0),7.0,$get4471(scene_C_846,4.0),0.18);}}
scene_ps_859.draw(1);}
function scene_fn949(scene_p_950:Writer=changetype<Writer>(0)):void{{const $items4472=[0.0,1.0,2.0];for(let $i4473:i32=0;$i4473<$items4472.length;$i4473++){let scene_layer_952:f64=$items4472[$i4473];{const $items4474=scene_balls_865;for(let $i4475:i32=0;$i4475<$items4474.length;$i4475++){let scene_b_954:Record2936|null=$items4474[$i4475];{let scene_age_956:f64=(f64(scene_b_954!.v_max) - f64(scene_b_954!.v_life));let scene_k_958:f64=(f64(scene_b_954!.v_life) / f64(scene_b_954!.v_max));let scene_r_960:f64=(f64((f64(scene_b_954!.v_r) * f64(((f64(0.6) + f64((f64(0.6) * f64(ease_outCubic(clamp((f64(scene_age_956) / f64(0.2)))))))))))) * f64((((scene_k_958 < f64(0.35))?(f64(scene_k_958) / f64(0.35)):1.0))));
if((scene_r_960 < f64(0.6)))continue;
if((scene_layer_952 == 0.0))scene_p_950.disc((f64(scene_b_954!.v_x) + f64((f64(scene_r_960) * f64(0.15)))),(f64(scene_b_954!.v_y) + f64((f64(scene_r_960) * f64(0.2)))),scene_r_960,$get4476(scene_SM_848,1.0),0.8);else if((scene_layer_952 == 1.0))scene_p_950.disc((f64(scene_b_954!.v_x) - f64((f64(scene_r_960) * f64(0.06)))),(f64(scene_b_954!.v_y) - f64((f64(scene_r_960) * f64(0.08)))),(f64(scene_r_960) * f64(0.86)),((scene_b_954!.v_y > f64((f64(scene_CY_835) + f64(2.0))))?$get4477(scene_SM_848,1.0):$get4478(scene_SM_848,2.0)),0.85);else if((scene_b_954!.v_y < f64((f64(scene_CY_835) + f64(2.0)))))scene_p_950.disc((f64(scene_b_954!.v_x) - f64((f64(scene_r_960) * f64(0.28)))),(f64(scene_b_954!.v_y) - f64((f64(scene_r_960) * f64(0.34)))),(f64(scene_r_960) * f64(0.4)),$get4479(scene_SM_848,3.0),0.85);}}}}}
if((scene_t_891 < f64(0.07))){let scene_k_962:f64=(f64(scene_t_891) / f64(0.07));
scene_p_950.circle(0.0,scene_CY_835,(f64(8.0) + f64((f64(2.0) * f64(scene_k_962)))),$get4480(scene_C_846,6.0));
scene_p_950.circle(0.0,scene_CY_835,(f64(6.0) + f64((f64(2.0) * f64(scene_k_962)))),WHITE);
support_flare_604(scene_p_950,0.0,scene_CY_835,(f64(16.0) * f64(((f64(1.0) - f64((f64(scene_k_962) * f64(0.5))))))),(f64(1.0) - f64(scene_k_962)),scene_C_846);}
{const $items4481=scene_coins_863;for(let $i4482:i32=0;$i4482<$items4481.length;$i4482++){let scene_c_964:Record3030=$items4481[$i4482];{if(($logical4483=(scene_t_891 < f64(scene_c_964.v_born)),$logical4483?true:(scene_t_891 > f64((f64(scene_c_964.v_out) + f64(0.12))))))continue;
if((scene_t_891 > f64(scene_c_964.v_out))){let scene_k_966:f64=(f64(((f64(scene_t_891) - f64(scene_c_964.v_out)))) / f64(0.12));
sparkle(scene_p_950,scene_c_964.v_x,-(2.0),round((f64(5.0) * f64(((f64(1.0) - f64(scene_k_966)))))),WHITE,$get4484(scene_C_846,5.0),0.5);
scene_p_950.ring(scene_c_964.v_x,-(3.0),(f64(2.0) + f64((f64(5.0) * f64(ease_outCubic(scene_k_966))))),1.0,$get4485(scene_C_846,6.0),(f64(1.1) - f64(scene_k_966)));
continue;}
if(scene_c_964.v_rest){$sprite4486(scene_p_950,scene_FLAT_839,scene_PAL_857,(f64(round(scene_c_964.v_x)) - f64(3.0)),-(3.0));
scene_p_950.glow(scene_c_964.v_x,-(2.0),6.0,$get4487(scene_C_846,5.0),0.25);
let scene_g_968:f64=(f64(((f64(((f64((f64(scene_t_891) - f64(scene_c_964.v_restAt))) + f64(scene_c_964.v_glint)))) % f64(0.95)))) / f64(0.95));
if((scene_g_968 < f64(0.2)))sparkle(scene_p_950,(f64(scene_c_964.v_x) - f64(1.0)),-(3.0),round((f64(3.0) * f64(sin((f64(((f64(scene_g_968) / f64(0.2)))) * f64(Math.PI)))))),WHITE,$get4488(scene_C_846,5.0),0.4);}else {scene_drawCoin_893(scene_p_950,scene_c_964.v_x,scene_c_964.v_y,scene_c_964.v_ph);
scene_p_950.glow(scene_c_964.v_x,scene_c_964.v_y,8.0,$get4489(scene_C_846,4.0),0.3);
if((Math.abs(cos(scene_c_964.v_ph)) > f64(0.96)))scene_p_950.px((f64(scene_c_964.v_x) - f64(1.0)),(f64(scene_c_964.v_y) - f64(2.0)),WHITE);}}}}
scene_ps_859.draw(0);
scene_lights_861.draw();}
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
let support_PF_612:Record1538=$object4490(1.0,2.0,4.0);
let support_B_614:Record1550=$object4491(0.0,1.0,2.0);
let scene_CY_835:f64=-(16.0);
let scene_COIN_837:Array<string>=["..oooo..",".ohhlmo.","ohlmmmdo","ohmdhmdo","olmdhmdo","olmmmmdo",".oddddo.","..oooo.."];
let scene_FLAT_839:Array<string>=[".lhhhl.","olmmmdo",".odddo."];
function $array4373(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4374():Record470{const r=new Record470();return r;}
function $get4376(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4377(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4379(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4383(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4384(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4385():Record511{const r=new Record511();return r;}
function $get4387(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4389(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4391(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4394(a0:f64):Record1461{const r=new Record1461();r.v_length=a0;return r;}
function $from4396(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4398(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4402(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4407():Record2381{const r=new Record2381();return r;}
function $array4408(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4420(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record2833{const r=new Record2833();r.v_o=a0;r.v_h=a1;r.v_l=a2;r.v_m=a3;r.v_d=a4;return r;}
function $get4427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4429(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4426(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2859{const r=new Record2859();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4432(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4433(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record2936|null{const r=new Record2936();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r=a4;r.v_life=a5;r.v_max=a6;return r;}
function $object4435(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:f64,a8:f64,a9:f64,a10:f64):Record3030{const r=new Record3030();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_ph=a4;r.v_w=a5;r.v_rest=a6;r.has_v_rest=true;r.v_hits=a7;r.v_out=a8;r.v_glint=a9;r.v_born=a10;return r;}
function $get4437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4444(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3363{const r=new Record3363();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4448(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4450(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key4451(a:Record2833,k:string):f64{if(k=="o")return a.v_o;if(k=="h")return a.v_h;if(k=="l")return a.v_l;if(k=="m")return a.v_m;if(k=="d")return a.v_d;return NaN;}
function $get4452(a:Array<Record2936|null>,i:f64):Record2936|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4458(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4466(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4471(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4477(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4478(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4479(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4480(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4484(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4485(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $sprite4486(p:Writer,rows:Array<string>,pal:Record2833,x:f64,y:f64):void{p.sprite(rows!,[111.0,pal.v_o,104.0,pal.v_h,108.0,pal.v_l,109.0,pal.v_m,100.0,pal.v_d],x,y,NaN,1.0,1.0,false,false);}
function $get4487(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4490(a0:f64,a1:f64,a2:f64):Record1538{const r=new Record1538();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4491(a0:f64,a1:f64,a2:f64):Record1550{const r=new Record1550();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4493(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1595|null,a12:f64,a13:f64):Record1595|null{const r=new Record1595();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4495(a:Array<Record1595|null>,i:f64):Record1595|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4502(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4509():Record1560{const r=new Record1560();return r;}
let savedFx:Record3363=changetype<Record3363>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record969();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_smoke=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_coins=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_833(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
