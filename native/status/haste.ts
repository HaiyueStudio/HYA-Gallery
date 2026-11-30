// Native port of status/haste; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1589{v_length:f64=NaN;}
class Record2509{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3271{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record1099{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_dust:f64=NaN;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1723|null>=changetype<Array<Record1723|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1688=$object4485()){(this.v_list = []);
(this.v_ground = ($nullish4486=support_opts_622.v_ground,($nullish4486==null?(support_fn625):$nullish4486)));}
add(support_b_632:Record1723|null=null):void{let support_life_634:f64=($nullish4468=support_b_632!.v_life,(isNaN($nullish4468)?1.0:$nullish4468));
this.v_list.push($object4469(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1723|null=$get4471(this.v_list,support_i_646);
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
if(($logical4473=($logical4472=(support_b_648!.v_g <= f64(0.0)),$logical4472?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4473?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4474=(support_b_648!.v_bounce > f64(0.0)),$logical4474?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4475=this.v_list;for(let $i4476:i32=0;$i4476<$items4475.length;$i4476++){let support_b_660:Record1723|null=$items4475[$i4476];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4478(((($nullish4479=support_b_660!.v_ramp,($nullish4479==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4479))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4480(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4481(support_R_670,(f64(support_n_672) - f64(1.0))):$get4482(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4483(support_R_670,(f64(support_n_672) - f64(3.0))):$get4484(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1666{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1678{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1723{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1688{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4362:bool=false;
let $logical4371:f64=NaN;
let $logical4372:f64=NaN;
let $logical4391:bool=false;
let $nullish4399:f64=NaN;
let $nullish4400:f64=NaN;
let $logical4401:bool=false;
let $logical4402:bool=false;
let $logical4403:bool=false;
let $logical4404:bool=false;
let $logical4406:bool=false;
let $logical4408:bool=false;
let $logical4409:bool=false;
let $logical4411:bool=false;
let $logical4418:bool=false;
let $logical4419:bool=false;
let $logical4420:bool=false;
let $logical4421:f64=NaN;
let $logical4425:bool=false;
let $logical4426:bool=false;
let $logical4427:bool=false;
let $logical4429:bool=false;
let $logical4444:bool=false;
let $logical4448:bool=false;
let $logical4452:bool=false;
let $logical4460:bool=false;
let $nullish4468:f64=NaN;
let $logical4472:bool=false;
let $logical4473:bool=false;
let $logical4474:bool=false;
let $nullish4477:Array<f64>=changetype<Array<f64>>(0);
let $nullish4479:Array<f64>=changetype<Array<f64>>(0);
let $nullish4486:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_front_1046:bool=false;
let scene_a_1043:MaskActor=changetype<MaskActor>(0);
let scene_C_1042:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1041:Writer=changetype<Writer>(0);
let scene_g_973:f64=NaN;
let scene_dust_1004:f64=NaN;
let scene_C_963:Array<f64>=changetype<Array<f64>>(0);
let scene_p_959:Writer=changetype<Writer>(0);
let scene_a_939:MaskActor=changetype<MaskActor>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4362=(numbers_t_412 <= f64(numbers_t0_413)),$logical4362?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4363((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4364()):Array<Array<f64>|null>{const $bind4365:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4365.v_jag)?0.22:$bind4365.v_jag);let shape_depth_482:f64=(isNaN($bind4365.v_depth)?5.0:$bind4365.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4366(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4368:Array<f64>|null=$get4367(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4368![0];let shape_ay_495:f64=$bind4368![1];const $bind4370:Array<f64>|null=$get4369(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4370![0];let shape_by_500:f64=$bind4370![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4374(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4371=shape_L_506,truth($logical4371)?$logical4371:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4372=shape_L_506,truth($logical4372)?$logical4372:1.0)))))) * f64(shape_off_508))))],$get4373(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4375()):Array<Array<Array<f64>|null>>{const $bind4376:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4376.v_count)?3.0:$bind4376.v_count);let shape_len_520:f64=(isNaN($bind4376.v_len)?20.0:$bind4376.v_len);let shape_jag_522:f64=(isNaN($bind4376.v_jag)?0.3:$bind4376.v_jag);let shape_spread_524:f64=(isNaN($bind4376.v_spread)?0.9:$bind4376.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4378:Array<f64>|null=$get4377(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4378![0];let shape_y_535:f64=$bind4378![1];const $bind4380:Array<f64>|null=$get4379(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4380![0];let shape_py_540:f64=$bind4380![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4381(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4386(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4388((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4389(support_R_704,(f64(support_n_706) - f64(2.0))):$get4390(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4391=(support_r_736 <= f64(0.0)),$logical4391?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4392((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4393(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4394(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4395(support_R_747,(f64(support_n_749) - f64(3.0))):$get4396(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2509=$object4397()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4398((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4399=support_opts_783.v_a,(isNaN($nullish4399)?1.0:$nullish4399));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4400=support_opts_783.v_glint,(isNaN($nullish4400)?-(1.0):$nullish4400));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4404=($logical4402=($logical4401=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4401?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4402?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4404?true:(($logical4403=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4403?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4405(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4406=(support_glint_802 >= f64(0.0)),$logical4406?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4407(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4409=($logical4408=(support_u_813 >= f64(0.0)),$logical4408?(support_u_813 <= f64(1.0)):false),$logical4409?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_840:MaskActor=changetype<MaskActor>(0)):Record3271|null{let shared_m_842:MaskBits=shared_a_840.mask;
let shared_s_844:Record3271|null=(shared_SHAPES_835.has(shared_m_842)?shared_SHAPES_835.get(shared_m_842):null);
if((shared_s_844!=null))return shared_s_844;
const $bind4410:MaskBits=shared_m_842;shared_w_847=$bind4410.w;shared_h_849=$bind4410.h;shared_data_851=$bind4410.data;let shared_on_853:((a0:f64,a1:f64)=>bool)=shared_fn858;
let shared_body_862:Array<Array<f64>>=[];let shared_up_864:Array<Array<f64>>=[];let shared_side_866:Array<Array<f64>>=[];let shared_outline_868:Array<Array<f64>>=[];let shared_top_870:Array<f64>=[];let shared_rows_872:Array<Array<f64>>=[];
{let shared_x_874:f64=0.0;for(;(shared_x_874 < f64(shared_w_847));shared_x_874++){let shared_y_876:f64=0.0;
while(($logical4411=(shared_y_876 < f64(shared_h_849)),$logical4411?!(shared_on_853(shared_x_874,shared_y_876)):false))shared_y_876++;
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
if(($logical4420=($logical4419=($logical4418=shared_on_853((f64(shared_x_888) - f64(1.0)),shared_y_886),$logical4418?true:shared_on_853((f64(shared_x_888) + f64(1.0)),shared_y_886)),$logical4419?true:shared_on_853(shared_x_888,(f64(shared_y_886) - f64(1.0)))),$logical4420?true:shared_on_853(shared_x_888,(f64(shared_y_886) + f64(1.0))))){let shared_l_898:f64=($logical4421=hypot(shared_nx_890,shared_ny_892),truth($logical4421)?$logical4421:1.0);
shared_outline_868.push([shared_x_888,shared_y_886,(f64(shared_nx_890) / f64(shared_l_898)),(f64(shared_ny_892) / f64(shared_l_898))]);}}}}
(shared_s_844 = $object4423(shared_w_847,shared_h_849,shared_on_853,shared_body_862,shared_up_864,shared_side_866,shared_outline_868,shared_top_870,shared_rows_872));
shared_SHAPES_835.set(shared_m_842,shared_s_844);
return shared_s_844;
return null;}
function shared_fn858(shared_x_859:f64=NaN,shared_y_860:f64=NaN):bool{return ($logical4429=($logical4427=($logical4426=($logical4425=(shared_x_859 >= f64(0.0)),$logical4425?(shared_y_860 >= f64(0.0)):false),$logical4426?(shared_x_859 < f64(shared_w_847)):false),$logical4427?(shared_y_860 < f64(shared_h_849)):false),$logical4429?($get4428(shared_data_851,(f64((f64(shared_y_860) * f64(shared_w_847))) + f64(shared_x_859))) > f64(0.0)):false);
return false;}
function shared_fn906(shared_a_907:MaskActor=changetype<MaskActor>(0),shared_x_908:f64=NaN,shared_y_909:f64=NaN):f64{return (((shared_a_907.pixels!=null)?$get4430(shared_a_907.pixels,(f64((f64(shared_y_909) * f64(shared_a_907.mask.w))) + f64(shared_x_908))):(truth($get4431(shared_a_907.mask.data,(f64((f64(shared_y_909) * f64(shared_a_907.mask.w))) + f64(shared_x_908))))?4285229931.0:0.0)));
return NaN;}
function shared_fn918(shared_v_919:f64=NaN,shared_g_920:f64=NaN,shared_d_921:f64=NaN,shared_a_922:f64=NaN):f64{return (((shared_d_921 > f64(0.0))?(f64((f64(((f64(shared_g_920) / f64(shared_d_921)))) * f64(shared_a_922))) + f64((f64(((f64(((f64(shared_v_919) - f64((f64(shared_g_920) / f64(shared_d_921)))))) * f64(((f64(1.0) - f64(exp((f64(-(shared_d_921)) * f64(shared_a_922)))))))))) / f64(shared_d_921)))):(f64((f64(shared_v_919) * f64(shared_a_922))) + f64((f64((f64((f64(0.5) * f64(shared_g_920))) * f64(shared_a_922))) * f64(shared_a_922))))));
return NaN;}
function scene_levels_924($arg0:MaskActor=changetype<MaskActor>(0)):Array<Array<f64>>|null{scene_a_939=$arg0;let scene_l_941:Array<Array<f64>>|null=(scene_LEVELS_934.has(scene_a_939.mask)?scene_LEVELS_934.get(scene_a_939.mask):null);
if((scene_l_941!=null))return scene_l_941;
let scene_S_943:Record3271|null=shared_shape_833(scene_a_939);
(scene_l_941 = $array4432((scene_S_943!.v_body)!,scene_fn947));
scene_LEVELS_934.set(scene_a_939.mask,scene_l_941);
return scene_l_941;
return null;}
function scene_fn947($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>{const $bind4434:Array<f64>=$arg0;let scene_x_949:f64=$bind4434[0];let scene_y_951:f64=$bind4434[1];let scene_v_953:f64=luma(shared_colorAt_900(scene_a_939,scene_x_949,scene_y_951));
return [scene_x_949,scene_y_951,((scene_v_953 < f64(0.24))?1.0:((scene_v_953 < f64(0.66))?2.0:3.0))];
return changetype<Array<f64>>(0);}
function scene_drawBack_926($arg0:Writer=changetype<Writer>(0),scene_t_960:f64=NaN,scene_o_961:Record1099=changetype<Record1099>(0)):void{scene_p_959=$arg0;scene_C_963=fit(scene_o_961.v_palette,7.0);let scene_a_965:MaskActor=scene_o_961.v_actor;let scene_L_967:Array<Array<f64>>|null=scene_levels_924(scene_a_965);let scene_S_969:Record3271|null=shared_shape_833(scene_a_965);let scene_f_971:f64=Math.floor((f64(scene_t_960) * f64(30.0)));
{scene_g_973=3.0;for(;(scene_g_973 >= f64(1.0));scene_g_973--){let scene_dx_975:f64=(f64((f64(-(scene_g_973)) * f64(14.0))) - f64(round((f64(rand(f64(i32(i64(scene_f_971))>>i32(i64(1.0))),scene_g_973,3.0)) * f64(1.6)))));let scene_every_977:f64=$get4435([0.0,3.0,4.0,0.0],scene_g_973);
scene_p_959.outlineColor(scene_a_965.mask,(f64(scene_a_965.x) + f64(scene_dx_975)),scene_a_965.y,scene_fn982);
if(truth(scene_every_977)){const $items4436=scene_L_967!;for(let $i4437:i32=0;$i4437<$items4436.length;$i4437++){const $bind4438:Array<f64>=$items4436[$i4437];let scene_x_987:f64=$bind4438[0];let scene_y_989:f64=$bind4438[1];let scene_v_991:f64=$bind4438[2];{if(truth((f64(((f64(((f64(((f64(scene_y_989) + f64(scene_f_971)))) % f64(scene_every_977)))) + f64(scene_every_977)))) % f64(scene_every_977))))continue;
scene_p_959.px((f64((f64(scene_a_965.x) + f64(scene_x_987))) + f64(scene_dx_975)),(f64(scene_a_965.y) + f64(scene_y_989)),$get4439(scene_C_963,Math.max(0.0,Math.min(6.0,(f64((f64((f64(5.0) - f64(scene_g_973))) + f64(scene_v_991))) - f64(2.0))))));}}}
scene_p_959.glow((f64((f64(scene_a_965.x) + f64((f64(scene_a_965.w) / f64(2.0))))) + f64(scene_dx_975)),(f64(scene_a_965.y) + f64((f64(scene_a_965.h) * f64(0.45)))),16.0,$get4440(scene_C_963,3.0),(f64(0.12) * f64(((f64(1.0) - f64((f64(scene_g_973) * f64(0.25))))))));}}
{const $items4441=scene_S_969!.v_side;for(let $i4442:i32=0;$i4442<$items4441.length;$i4442++){const $bind4443:Array<f64>=$items4441[$i4442];let scene_x_994:f64=$bind4443[0];let scene_y_996:f64=$bind4443[1];let scene_dir_998:f64=$bind4443[2];{if(truth(($logical4444=(scene_dir_998 > f64(0.0)),$logical4444?1.0:(f64(((f64(scene_y_996) + f64((f64(i32(i64(scene_f_971))>>i32(i64(1.0)))))))) % f64(3.0)))))continue;
let scene_len_1000:f64=(f64(3.0) + f64(Math.floor((f64(rand(scene_y_996,f64(i32(i64(scene_f_971))>>i32(i64(1.0))),5.0)) * f64(6.0)))));
{let scene_d_1002:f64=1.0;for(;(scene_d_1002 <= f64(scene_len_1000));scene_d_1002++)scene_p_959.dot((f64((f64(scene_a_965.x) + f64(scene_x_994))) - f64(scene_d_1002)),(f64(scene_a_965.y) + f64(scene_y_996)),((scene_d_1002 < f64(3.0))?$get4445(scene_C_963,5.0):$get4446(scene_C_963,4.0)),(f64(1.0) - f64((f64(scene_d_1002) / f64(((f64(scene_len_1000) + f64(1.0))))))));}}}}
scene_lines_928(scene_p_959,scene_C_963,scene_a_965,scene_t_960,scene_o_961.v_seed,false);
scene_dust_1004=hex(scene_o_961.v_dust);
$cycle4447(scene_t_960,scene_D_932,12.0,(f64(scene_o_961.v_seed) + f64(5.0)),scene_fn1008,scene_fn1016);}
function scene_fn982(scene_mx_983:f64=NaN,scene_my_984:f64=NaN):f64{return ((truth(($logical4448=(scene_g_973 == 3.0),$logical4448?(f64(((f64(scene_mx_983) + f64(scene_my_984)))) % f64(2.0)):0.0))?0.0:$get4449(scene_C_963,(f64(5.0) - f64(scene_g_973)))));
return NaN;}
function scene_fn1008(scene_r_1009:Rng=changetype<Rng>(0)):f64{return scene_r_1009.range(0.45,0.7);
return NaN;}
function scene_fn1016(scene_age_1017:f64=NaN,scene_life_1018:f64=NaN,scene_r_1019:Rng=changetype<Rng>(0),scene_i_1020:f64=NaN):void{let scene_u_1022:f64=(f64(scene_age_1017) / f64(scene_life_1018));let scene_foot_1024:f64=(truth((f64(scene_i_1020) % f64(2.0)))?-(7.0):3.0);let scene_x_1026:f64=(f64(scene_foot_1024) + f64(shared_travel_911(-(scene_r_1019.range(50.0,100.0)),0.0,3.5,scene_age_1017)));let scene_y_1028:f64=(f64(-(1.5)) - f64(shared_travel_911(scene_r_1019.range(6.0,18.0),0.0,3.5,scene_age_1017)));
let scene_rad_1030:f64=(f64(scene_r_1019.range(2.6,4.6)) * f64(((f64(0.6) + f64((f64(1.0) * f64(scene_u_1022)))))));let scene_k_1032:f64=(f64(pow((f64(1.0) - f64(scene_u_1022)),1.2)) * f64(Math.min(1.0,(f64(scene_u_1022) * f64(10.0)))));
scene_p_959.disc(scene_x_1026,scene_y_1028,scene_rad_1030,scene_dust_1004,(f64(scene_k_1032) * f64(0.5)));
scene_p_959.disc((f64(scene_x_1026) + f64((f64(scene_rad_1030) * f64(0.05)))),(f64(scene_y_1028) + f64((f64(scene_rad_1030) * f64(0.08)))),(f64(scene_rad_1030) * f64(0.74)),scene_dust_1004,(f64(scene_k_1032) * f64(0.62)));
scene_p_959.disc((f64(scene_x_1026) - f64((f64(scene_rad_1030) * f64(0.22)))),(f64(scene_y_1028) - f64((f64(scene_rad_1030) * f64(0.3)))),(f64(scene_rad_1030) * f64(0.5)),$get4450(scene_C_963,5.0),(f64(scene_k_1032) * f64(0.25)));}
function scene_lines_928($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:MaskActor=changetype<MaskActor>(0),scene_t_1044:f64=NaN,scene_seed_1045:f64=NaN,$arg5:bool=false):void{scene_p_1041=$arg0;scene_C_1042=$arg1;scene_a_1043=$arg2;scene_front_1046=$arg5;$cycle4451(scene_t_1044,scene_D_932,(scene_front_1046?5.0:11.0),(f64(scene_seed_1045) + f64(((scene_front_1046?9.0:7.0)))),scene_fn1050,scene_fn1057);}
function scene_fn1050(scene_r_1051:Rng=changetype<Rng>(0)):f64{return scene_r_1051.range(0.12,0.26);
return NaN;}
function scene_fn1057(scene_age_1058:f64=NaN,scene_life_1059:f64=NaN,scene_r_1060:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_1062:f64=(f64(scene_age_1058) / f64(scene_life_1059));let scene_y_1064:f64=(f64(scene_a_1043.y) + f64(scene_r_1060.range(2.0,(f64(scene_a_1043.h) - f64(3.0)))));let scene_len_1066:f64=(f64(scene_r_1060.range(10.0,26.0)) * f64(((scene_front_1046?0.7:1.0))));
let scene_x_1068:f64=(f64(scene_r_1060.range(-(14.0),4.0)) - f64((f64(scene_age_1058) * f64(scene_r_1060.range(160.0,240.0)))));
{let scene_d_1070:f64=0.0;for(;(scene_d_1070 < f64(scene_len_1066));scene_d_1070++){if(truth(($logical4452=(scene_d_1070 > f64((f64(scene_len_1066) * f64(0.45)))),$logical4452?(f64(scene_d_1070) % f64(2.0)):0.0)))continue;
scene_p_1041.dot((f64(scene_x_1068) + f64(scene_d_1070)),scene_y_1064,((scene_d_1070 < f64(2.0))?$get4453(scene_C_1042,6.0):((scene_d_1070 < f64((f64(scene_len_1066) * f64(0.4))))?$get4454(scene_C_1042,5.0):$get4455(scene_C_1042,3.0))),(f64((f64(((f64(1.0) - f64((f64(scene_d_1070) / f64(scene_len_1066)))))) * f64(((f64(1.0) - f64(scene_u_1062)))))) * f64(((scene_front_1046?0.7:1.1)))));}}
scene_p_1041.light(scene_x_1068,scene_y_1064,$get4456(scene_C_1042,4.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_u_1062))))));}
function scene_draw_930(scene_p_1076:Writer=changetype<Writer>(0),scene_t_1077:f64=NaN,scene_o_1078:Record1099=changetype<Record1099>(0)):void{let scene_C_1080:Array<f64>=fit(scene_o_1078.v_palette,7.0);let scene_a_1082:MaskActor=scene_o_1078.v_actor;let scene_S_1084:Record3271|null=shared_shape_833(scene_a_1082);
{const $items4457=scene_S_1084!.v_side;for(let $i4458:i32=0;$i4458<$items4457.length;$i4458++){const $bind4459:Array<f64>=$items4457[$i4458];let scene_x_1087:f64=$bind4459[0];let scene_y_1089:f64=$bind4459[1];let scene_dir_1091:f64=$bind4459[2];if(($logical4460=(scene_dir_1091 > f64(0.0)),$logical4460?(rand(scene_x_1087,scene_y_1089,Math.floor((f64(scene_t_1077) * f64(15.0)))) < f64(0.85)):false))scene_p_1076.px((f64(scene_a_1082.x) + f64(scene_x_1087)),(f64(scene_a_1082.y) + f64(scene_y_1089)),((rand(scene_y_1089,Math.floor((f64(scene_t_1077) * f64(15.0))),2.0) < f64(0.3))?$get4461(scene_C_1080,6.0):$get4462(scene_C_1080,5.0)));}}
scene_lines_928(scene_p_1076,scene_C_1080,scene_a_1082,scene_t_1077,scene_seed_1093(scene_o_1078),true);
scene_p_1076.glow(-(6.0),(f64(scene_a_1082.y) + f64((f64(scene_a_1082.h) * f64(0.5)))),22.0,$get4463(scene_C_1080,3.0),0.16);
scene_p_1076.glow(0.0,(f64(scene_a_1082.y) + f64((f64(scene_a_1082.h) * f64(0.45)))),30.0,$get4464(scene_C_1080,3.0),0.16);
scene_p_1076.glow((f64(scene_a_1082.x) + f64(scene_a_1082.w)),(f64(scene_a_1082.y) + f64((f64(scene_a_1082.h) * f64(0.5)))),10.0,$get4465(scene_C_1080,5.0),(f64(0.12) + f64((f64(0.06) * f64(sin((f64((f64(((f64(scene_t_1077) / f64(scene_D_932)))) * f64(TAU))) * f64(3.0))))))));}
function scene_fn1097(scene_o_1098:Record1099=changetype<Record1099>(0)):f64{return scene_o_1098.v_seed;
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
let support_PF_612:Record1666=$object4466(1.0,2.0,4.0);
let support_B_614:Record1678=$object4467(0.0,1.0,2.0);
let shared_SHAPES_835:Map<MaskBits,Record3271|null>=new Map<MaskBits,Record3271|null>();
let shared_colorAt_900:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn906;
let shared_travel_911:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=shared_fn918;
let scene_D_932:f64=1.2;
let scene_LEVELS_934:Map<MaskBits,Array<Array<f64>>|null>=new Map<MaskBits,Array<Array<f64>>|null>();
let scene_seed_1093:((a0:Record1099)=>f64)=scene_fn1097;
function $array4363(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4364():Record470{const r=new Record470();return r;}
function $get4366(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4367(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4369(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4373(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4374(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4375():Record511{const r=new Record511();return r;}
function $get4377(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4379(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4381(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4384(a0:f64):Record1589{const r=new Record1589();r.v_length=a0;return r;}
function $from4386(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4388(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4392(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4397():Record2509{const r=new Record2509();return r;}
function $array4398(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4423(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3271|null{const r=new Record3271();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get4428(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4430(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4431(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4432(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>)):Array<Array<f64>>|null{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get4435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4447(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4449(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4451(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4463(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4466(a0:f64,a1:f64,a2:f64):Record1666{const r=new Record1666();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4467(a0:f64,a1:f64,a2:f64):Record1678{const r=new Record1678();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4469(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1723|null,a12:f64,a13:f64):Record1723|null{const r=new Record1723();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4471(a:Array<Record1723|null>,i:f64):Record1723|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4478(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4480(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4481(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4483(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4484(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4485():Record1688{const r=new Record1688();return r;}

export function drawNative(time:f64):void{const o=new Record1099();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_dust=PARAM[23];o.v_seed=PARAM[1];scene_drawBack_926(canvas,time%1.2,o);scene_draw_930(canvas,time%1.2,o);}
