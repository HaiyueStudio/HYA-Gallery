// Native port of holy/blessing; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1553{v_length:f64=NaN;}
class Record2473{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record913{v_x:f64=NaN;v_y:f64=NaN;v_at:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_edge:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_out:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:f64=NaN;v_bottom:f64=NaN;}
class Record912{v_seed:f64=NaN;v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);}
class Record3365{v_q:f64=NaN;v_v:f64=NaN;v_sway:f64=NaN;v_ph:f64=NaN;v_size:f64=NaN;v_land:f64=NaN;}
class support_Class616{v_list:Array<Record1687|null>=changetype<Array<Record1687|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1652=$object4408()){(this.v_list = []);
(this.v_ground = ($nullish4409=support_opts_622.v_ground,($nullish4409==null?(support_fn625):$nullish4409)));}
add(support_b_632:Record1687|null=null):void{let support_life_634:f64=($nullish4391=support_b_632!.v_life,(isNaN($nullish4391)?1.0:$nullish4391));
this.v_list.push($object4392(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1687|null=$get4394(this.v_list,support_i_646);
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
if(($logical4396=($logical4395=(support_b_648!.v_g <= f64(0.0)),$logical4395?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4396?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4397=(support_b_648!.v_bounce > f64(0.0)),$logical4397?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4398=this.v_list;for(let $i4399:i32=0;$i4399<$items4398.length;$i4399++){let support_b_660:Record1687|null=$items4398[$i4399];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4401(((($nullish4402=support_b_660!.v_ramp,($nullish4402==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4402))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4403(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4404(support_R_670,(f64(support_n_672) - f64(1.0))):$get4405(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4406(support_R_670,(f64(support_n_672) - f64(3.0))):$get4407(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1630{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1642{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1687{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1652{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4296:bool=false;
let $logical4305:f64=NaN;
let $logical4306:f64=NaN;
let $logical4325:bool=false;
let $nullish4333:f64=NaN;
let $nullish4334:f64=NaN;
let $logical4335:bool=false;
let $logical4336:bool=false;
let $logical4337:bool=false;
let $logical4338:bool=false;
let $logical4340:bool=false;
let $logical4342:bool=false;
let $logical4343:bool=false;
let $logical4344:Record913|null=null;
let $logical4345:bool=false;
let $logical4350:bool=false;
let $logical4351:bool=false;
let $logical4352:bool=false;
let $logical4354:bool=false;
let $logical4359:bool=false;
let $logical4373:bool=false;
let $nullish4391:f64=NaN;
let $logical4395:bool=false;
let $logical4396:bool=false;
let $logical4397:bool=false;
let $nullish4400:Array<f64>=changetype<Array<f64>>(0);
let $nullish4402:Array<f64>=changetype<Array<f64>>(0);
let $nullish4409:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_L_1008:Array<Record3365|null>|null=null;
let scene_C_988:Array<f64>=changetype<Array<f64>>(0);
let scene_t_985:f64=NaN;
let scene_p_984:Writer=changetype<Writer>(0);
let scene_C_954:Array<f64>=changetype<Array<f64>>(0);
let scene_t_951:f64=NaN;
let scene_p_950:Writer=changetype<Writer>(0);
let shared_inside_846:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_m_844:MaskBits=changetype<MaskBits>(0);
let shared_A_840:MaskActor=changetype<MaskActor>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4296=(numbers_t_412 <= f64(numbers_t0_413)),$logical4296?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4297((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4298()):Array<Array<f64>|null>{const $bind4299:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4299.v_jag)?0.22:$bind4299.v_jag);let shape_depth_482:f64=(isNaN($bind4299.v_depth)?5.0:$bind4299.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4300(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4302:Array<f64>|null=$get4301(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4302![0];let shape_ay_495:f64=$bind4302![1];const $bind4304:Array<f64>|null=$get4303(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4304![0];let shape_by_500:f64=$bind4304![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4308(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4305=shape_L_506,truth($logical4305)?$logical4305:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4306=shape_L_506,truth($logical4306)?$logical4306:1.0)))))) * f64(shape_off_508))))],$get4307(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4309()):Array<Array<Array<f64>|null>>{const $bind4310:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4310.v_count)?3.0:$bind4310.v_count);let shape_len_520:f64=(isNaN($bind4310.v_len)?20.0:$bind4310.v_len);let shape_jag_522:f64=(isNaN($bind4310.v_jag)?0.3:$bind4310.v_jag);let shape_spread_524:f64=(isNaN($bind4310.v_spread)?0.9:$bind4310.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4312:Array<f64>|null=$get4311(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4312![0];let shape_y_535:f64=$bind4312![1];const $bind4314:Array<f64>|null=$get4313(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4314![0];let shape_py_540:f64=$bind4314![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4315(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4320(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4322((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4323(support_R_704,(f64(support_n_706) - f64(2.0))):$get4324(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4325=(support_r_736 <= f64(0.0)),$logical4325?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4326((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4327(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4328(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4329(support_R_747,(f64(support_n_749) - f64(3.0))):$get4330(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2473=$object4331()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4332((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4333=support_opts_783.v_a,(isNaN($nullish4333)?1.0:$nullish4333));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4334=support_opts_783.v_glint,(isNaN($nullish4334)?-(1.0):$nullish4334));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4338=($logical4336=($logical4335=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4335?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4336?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4338?true:(($logical4337=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4337?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4339(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4340=(support_glint_802 >= f64(0.0)),$logical4340?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4341(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4343=($logical4342=(support_u_813 >= f64(0.0)),$logical4342?(support_u_813 <= f64(1.0)):false),$logical4343?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shapeOf_833($arg0:MaskActor=changetype<MaskActor>(0)):Record913|null{shared_A_840=$arg0;let shared_s_842:Record913|null=(shared_SHAPES_835.has(shared_A_840.mask)?shared_SHAPES_835.get(shared_A_840.mask):null);
if(($logical4345=($logical4344=shared_s_842,(changetype<usize>($logical4344)!=0)?(shared_s_842!.v_x == shared_A_840.x):false),$logical4345?(shared_s_842!.v_y == shared_A_840.y):false))return shared_s_842;
shared_m_844=shared_A_840.mask;shared_inside_846=shared_fn851;
let shared_edge_855:Array<Array<f64>>=[];let shared_out_857:Array<Array<f64>>=[];
{let shared_j_859:f64=-(1.0);for(;(shared_j_859 <= f64(shared_m_844.h));shared_j_859++){let shared_i_861:f64=-(1.0);for(;(shared_i_861 <= f64(shared_m_844.w));shared_i_861++){let shared_nb_863:f64=(f64((f64((f64(f64(shared_inside_846((f64(shared_i_861) - f64(1.0)),shared_j_859))) + f64(f64(shared_inside_846((f64(shared_i_861) + f64(1.0)),shared_j_859))))) + f64(f64(shared_inside_846(shared_i_861,(f64(shared_j_859) - f64(1.0))))))) + f64(f64(shared_inside_846(shared_i_861,(f64(shared_j_859) + f64(1.0))))));
if(shared_inside_846(shared_i_861,shared_j_859)){if((shared_nb_863 < f64(4.0)))shared_edge_855.push([(f64(shared_A_840.x) + f64(shared_i_861)),(f64(shared_A_840.y) + f64(shared_j_859))]);}else if(truth(shared_nb_863))shared_out_857.push([(f64(shared_A_840.x) + f64(shared_i_861)),(f64(shared_A_840.y) + f64(shared_j_859))]);}}}
(shared_s_842 = $object4348(shared_A_840.x,shared_A_840.y,shared_edge_855,shared_out_857,shared_A_840.y,(f64(shared_A_840.y) + f64(shared_m_844.h)),shared_fn868));
shared_SHAPES_835.set(shared_A_840.mask,shared_s_842);
return shared_s_842;
return null;}
function shared_fn851(shared_i_852:f64=NaN,shared_j_853:f64=NaN):bool{return ($logical4354=($logical4352=($logical4351=($logical4350=(shared_i_852 >= f64(0.0)),$logical4350?(shared_j_853 >= f64(0.0)):false),$logical4351?(shared_i_852 < f64(shared_m_844.w)):false),$logical4352?(shared_j_853 < f64(shared_m_844.h)):false),$logical4354?($get4353(shared_m_844.data,(f64((f64(shared_j_853) * f64(shared_m_844.w))) + f64(shared_i_852))) > f64(0.0)):false);
return false;}
function shared_fn868(shared_x_869:f64=NaN,shared_y_870:f64=NaN):bool{return shared_inside_846((f64(Math.floor(shared_x_869)) - f64(shared_A_840.x)),(f64(Math.floor(shared_y_870)) - f64(shared_A_840.y)));
return false;}
function scene_fn886(scene_y_887:f64=NaN):f64{return lerp(5.0,20.0,(f64(((f64(scene_y_887) - f64(scene_TOP_878)))) / f64(-(scene_TOP_878))));
return NaN;}
function scene_fn896(scene_q_897:f64=NaN,scene_t_898:f64=NaN):f64{let scene_I_900:f64=(f64(0.3) * f64(Math.max(0.0,(f64(1.0) - f64((f64(scene_q_897) * f64(scene_q_897)))))));
{const $items4355=scene_RAYS_889;for(let $i4356:i32=0;$i4356<$items4355.length;$i4356++){const $bind4357:Array<f64>|null=$items4355[$i4356];let scene_o_903:f64=$bind4357![0];let scene_w_905:f64=$bind4357![1];let scene_k_907:f64=$bind4357![2];let scene_ph_909:f64=$bind4357![3];(scene_I_900 += (f64((f64(exp(-((pow(((f64(((f64(scene_q_897) - f64(scene_o_903)))) / f64(scene_w_905))),2.0))))) * f64(((f64(0.55) + f64((f64(0.45) * f64(sin((f64((f64((f64(((f64(scene_t_898) / f64(scene_T_880)))) * f64(TAU))) * f64(scene_k_907))) + f64(scene_ph_909))))))))))) * f64(0.6)));}}
return (f64(scene_I_900) * f64(smooth(1.25,0.75,Math.abs(scene_q_897))));
return NaN;}
function scene_landings_872(scene_o_917:Record912=changetype<Record912>(0),scene_S_918:Record913|null=null):Array<Record3365|null>|null{let scene_key_920:string=(""+jsString(scene_o_917.v_seed)+":"+jsString(scene_S_918!.v_x)+":"+jsString(scene_S_918!.v_y)+"");
if(scene_LANDS_911.has(scene_key_920))return (scene_LANDS_911.has(scene_key_920)?scene_LANDS_911.get(scene_key_920):null);
let scene_out_922:Array<Record3365|null>|null=[];
{let scene_i_924:f64=0.0;for(;(scene_i_924 < f64(20.0));scene_i_924++){let scene_R_926:Rng=rng(scene_o_917.v_seed,scene_i_924);let scene_q_928:f64=scene_R_926.range(-(0.9),0.9);let scene_v_930:f64=scene_R_926.range(22.0,34.0);let scene_sway_932:f64=scene_R_926.range(1.0,3.0);let scene_ph_934:f64=scene_R_926.range(0.0,TAU);let scene_size_936:f64=scene_R_926.range(0.8,2.4);
let scene_land_938:f64=Infinity;
{let scene_a_940:f64=0.0;for(;(scene_a_940 < f64(6.0));(scene_a_940 += 0.02)){let scene_y_942:f64=(f64((f64(scene_TOP_878) + f64(6.0))) + f64((f64(scene_v_930) * f64(scene_a_940))));let scene_x_944:f64=(f64((f64(scene_q_928) * f64(scene_halfW_882(scene_y_942)))) + f64((f64(sin((f64((f64(scene_a_940) * f64(2.2))) + f64(scene_ph_934)))) * f64(scene_sway_932))));
if(($logical4359=(scene_y_942 >= f64(-(1.0))),$logical4359?true:scene_S_918!.v_at(scene_x_944,scene_y_942))){(scene_land_938 = scene_a_940);
break;}}}
scene_out_922!.push($object4360(scene_q_928,scene_v_930,scene_sway_932,scene_ph_934,scene_size_936,scene_land_938));}}
scene_LANDS_911.set(scene_key_920,scene_out_922);
return scene_out_922;
return null;}
function scene_drawBack_874($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_952:Record912=changetype<Record912>(0)):void{scene_p_950=$arg0;scene_t_951=$arg1;scene_C_954=fit(scene_o_952.v_palette,8.0);
scene_p_950.each(-(24.0),scene_TOP_878,24.0,0.5,scene_fn961);
{const $items4363=[$get4366(scene_RAYS_889,1.0),$get4367(scene_RAYS_889,2.0)];for(let $i4364:i32=0;$i4364<$items4363.length;$i4364++){const $bind4365:Array<f64>|null=$items4363[$i4364];let scene_o2_970:f64=$bind4365![0];let scene_k_972:f64=$bind4365![2];let scene_ph_974:f64=$bind4365![3];{let scene_y_976:f64=scene_TOP_878;for(;(scene_y_976 < f64(-(1.0)));scene_y_976++){let scene_pulse_978:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64((f64(scene_y_976) * f64(0.11))) - f64((f64((f64(((f64(scene_t_951) / f64(scene_T_880)))) * f64(TAU))) * f64(3.0))))) + f64(scene_ph_974)))))));
scene_p_950.dot((f64(scene_o2_970) * f64(scene_halfW_882(scene_y_976))),scene_y_976,((scene_pulse_978 > f64(0.85))?WHITE:$get4368(scene_C_954,6.0)),(f64((f64(((f64(0.1) + f64((f64(0.45) * f64(scene_pulse_978)))))) * f64(((f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64((f64(((f64(scene_t_951) / f64(scene_T_880)))) * f64(TAU))) * f64(scene_k_972))) + f64(scene_ph_974))))))))))) * f64(smooth(scene_TOP_878,(f64(scene_TOP_878) + f64(20.0)),scene_y_976))));}}}}
scene_p_950.glow(0.0,-(4.0),30.0,$get4369(scene_C_954,4.0),0.22);}
function scene_fn961(scene_x_962:f64=NaN,scene_y_963:f64=NaN,scene_sx_964:f64=NaN,scene_sy_965:f64=NaN):void{let scene_I_967:f64=(f64(scene_ray_891((f64(scene_x_962) / f64(scene_halfW_882(scene_y_963))),scene_t_951)) * f64(((f64(0.6) + f64((f64(0.4) * f64(smooth(scene_TOP_878,0.0,scene_y_963))))))));
if((scene_I_967 < f64(0.02)))return;
scene_p_950.blendPx(scene_sx_964,scene_sy_965,$get4370(scene_C_954,6.0),(f64(scene_I_967) * f64(0.13)));
scene_p_950.add(scene_sx_964,scene_sy_965,$get4371(scene_C_954,4.0),(f64(scene_I_967) * f64(0.22)));}
function scene_draw_876($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_986:Record912=changetype<Record912>(0)):void{scene_p_984=$arg0;scene_t_985=$arg1;scene_C_988=fit(scene_o_986.v_palette,8.0);let scene_A_990:MaskActor=scene_o_986.v_actor;let scene_S_992:Record913|null=((scene_A_990!=null)?shared_shapeOf_833(scene_A_990):null);
if((scene_A_990!=null)){let scene_m_994:MaskBits=scene_A_990.mask;
{let scene_i_996:f64=0.0;for(;(scene_i_996 < f64(scene_m_994.w));scene_i_996++){let scene_j_998:f64=0.0;for(;(scene_j_998 < f64(scene_m_994.h));scene_j_998++){let scene_c_1000:f64=$get4372(scene_A_990.pixels,(f64((f64(scene_j_998) * f64(scene_m_994.w))) + f64(scene_i_996)));
if(($logical4373=!(truth(scene_c_1000)),$logical4373?true:(luma(scene_c_1000) < f64(0.15))))continue;
scene_p_984.px((f64(scene_A_990.x) + f64(scene_i_996)),(f64(scene_A_990.y) + f64(scene_j_998)),mix(scene_c_1000,$get4374(scene_C_988,6.0),0.35));
break;}}}
scene_p_984.glow(0.0,-(30.0),20.0,$get4375(scene_C_988,5.0),0.22);}
{let scene_y_1002:f64=0.0;for(;(scene_y_1002 <= f64(3.0));scene_y_1002++){let scene_x_1004:f64=-(24.0);for(;(scene_x_1004 <= f64(24.0));scene_x_1004++){let scene_u_1006:f64=hypot((f64(scene_x_1004) / f64(24.0)),(f64(scene_y_1002) / f64(4.0)));
if((scene_u_1006 >= f64(1.0)))continue;
scene_p_984.dot(scene_x_1004,scene_y_1002,((scene_u_1006 < f64(0.3))?((truth(scene_y_1002)?$get4376(scene_C_988,5.0):WHITE)):((scene_u_1006 < f64(0.6))?$get4377(scene_C_988,5.0):((scene_u_1006 < f64(0.85))?$get4378(scene_C_988,4.0):$get4379(scene_C_988,3.0)))),((scene_y_1002 == 0.0)?Math.sqrt((f64(1.0) - f64(scene_u_1006))):(f64(((f64(1.0) - f64(scene_u_1006)))) * f64(0.7))));}}}
if((scene_S_992!=null)){scene_L_1008=scene_landings_872(scene_o_986,scene_S_992);
$cycle4380(scene_t_985,scene_T_880,scene_L_1008!.length,scene_o_986.v_seed,scene_fn1012,scene_fn1020);}
$cycle4381(scene_t_985,scene_T_880,16.0,(f64(scene_o_986.v_seed) + f64(9.0)),scene_fn1044,scene_fn1051);}
function scene_fn1012(scene_g_1013:Rng=changetype<Rng>(0)):f64{return 3.0;
return NaN;}
function scene_fn1020(scene_age_1021:f64=NaN,scene_life_1022:f64=NaN,scene_R_1023:Rng=changetype<Rng>(0),scene_i_1024:f64=NaN):void{let scene_s_1026:Record3365|null=$get4382(scene_L_1008,scene_i_1024);let scene_y_1028:f64=(f64((f64(scene_TOP_878) + f64(6.0))) + f64((f64(scene_s_1026!.v_v) * f64(scene_age_1021))));let scene_x_1030:f64=(f64((f64(scene_s_1026!.v_q) * f64(scene_halfW_882(scene_y_1028)))) + f64((f64(sin((f64((f64(scene_age_1021) * f64(2.2))) + f64(scene_s_1026!.v_ph)))) * f64(scene_s_1026!.v_sway))));let scene_fade_1032:f64=Math.min(1.0,(f64(scene_age_1021) / f64(0.3)));
if((scene_age_1021 > f64(scene_s_1026!.v_land))){let scene_w_1034:f64=(f64(((f64(scene_age_1021) - f64(scene_s_1026!.v_land)))) / f64(0.14));
if((scene_w_1034 < f64(1.0))){let scene_ly_1036:f64=(f64((f64(scene_TOP_878) + f64(6.0))) + f64((f64(scene_s_1026!.v_v) * f64(scene_s_1026!.v_land))));let scene_lx_1038:f64=(f64((f64(scene_s_1026!.v_q) * f64(scene_halfW_882(scene_ly_1036)))) + f64((f64(sin((f64((f64(scene_s_1026!.v_land) * f64(2.2))) + f64(scene_s_1026!.v_ph)))) * f64(scene_s_1026!.v_sway))));
sparkle(scene_p_984,scene_lx_1038,scene_ly_1036,(f64((f64(3.0) * f64(((f64(1.0) - f64(scene_w_1034)))))) + f64(1.0)),WHITE,$get4383(scene_C_988,6.0),(f64(0.5) * f64(((f64(1.0) - f64(scene_w_1034))))));}
return;}
let scene_tw_1040:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_age_1021) * f64(((f64(7.0) + f64(((f64(scene_i_1024) % f64(4.0))))))))) + f64(scene_s_1026!.v_ph)))))));
if((scene_s_1026!.v_size > f64(1.2)))sparkle(scene_p_984,scene_x_1030,scene_y_1028,(f64((f64(scene_s_1026!.v_size) * f64(scene_tw_1040))) * f64(scene_fade_1032)),((scene_tw_1040 > f64(0.85))?WHITE:$get4384(scene_C_988,6.0)),$get4385(scene_C_988,5.0),(f64(0.35) * f64(scene_fade_1032)));else {scene_p_984.dot(scene_x_1030,scene_y_1028,((scene_tw_1040 > f64(0.8))?WHITE:$get4386(scene_C_988,6.0)),scene_fade_1032);
scene_p_984.glow(scene_x_1030,scene_y_1028,3.0,$get4387(scene_C_988,5.0),(f64(0.35) * f64(scene_fade_1032)));}}
function scene_fn1044(scene_g_1045:Rng=changetype<Rng>(0)):f64{return scene_g_1045.range(1.2,2.4);
return NaN;}
function scene_fn1051(scene_age_1052:f64=NaN,scene_life_1053:f64=NaN,scene_R_1054:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_1056:f64=(f64(scene_age_1052) / f64(scene_life_1053));let scene_y_1058:f64=(f64((f64((f64(scene_TOP_878) + f64(10.0))) + f64(scene_R_1054.range(0.0,90.0)))) + f64((f64(scene_u_1056) * f64(scene_R_1054.range(6.0,14.0)))));let scene_q_1060:f64=scene_R_1054.range(-(1.0),1.0);let scene_x_1062:f64=(f64((f64(scene_q_1060) * f64(scene_halfW_882(scene_y_1058)))) + f64((f64(sin((f64((f64(scene_age_1052) * f64(1.7))) + f64((f64(scene_q_1060) * f64(5.0)))))) * f64(1.5))));let scene_k_1064:f64=(f64(sin((f64(scene_u_1056) * f64(Math.PI)))) * f64(scene_ray_891(scene_q_1060,scene_t_985)));
if((scene_k_1064 > f64(0.12)))scene_p_984.dot(scene_x_1062,scene_y_1058,((scene_k_1064 > f64(0.45))?WHITE:$get4388(scene_C_988,6.0)),Math.min(1.0,(f64(scene_k_1064) * f64(2.2))));}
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
let support_PF_612:Record1630=$object4389(1.0,2.0,4.0);
let support_B_614:Record1642=$object4390(0.0,1.0,2.0);
let shared_SHAPES_835:Map<MaskBits,Record913|null>=new Map<MaskBits,Record913|null>();
let scene_TOP_878:f64=-(108.0);let scene_T_880:f64=3.0;
let scene_halfW_882:((a0:f64)=>f64)=scene_fn886;
let scene_RAYS_889:Array<Array<f64>|null>=[[-(0.62),0.16,1.0,0.3],[-(0.2),0.2,2.0,1.7],[0.22,0.14,1.0,4.1],[0.6,0.18,2.0,2.6]];
let scene_ray_891:((a0:f64,a1:f64)=>f64)=scene_fn896;
let scene_LANDS_911:Map<string,Array<Record3365|null>|null>=new Map<string,Array<Record3365|null>|null>();
function $array4297(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4298():Record470{const r=new Record470();return r;}
function $get4300(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4301(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4303(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4307(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4308(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4309():Record511{const r=new Record511();return r;}
function $get4311(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4313(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4315(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4318(a0:f64):Record1553{const r=new Record1553();r.v_length=a0;return r;}
function $from4320(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4322(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4326(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4327(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4331():Record2473{const r=new Record2473();return r;}
function $array4332(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4348(a0:f64,a1:f64,a2:Array<Array<f64>>,a3:Array<Array<f64>>,a4:f64,a5:f64,a6:((a0:f64,a1:f64)=>bool)):Record913|null{const r=new Record913();r.v_x=a0;r.v_y=a1;r.v_edge=a2;r.v_out=a3;r.v_top=a4;r.v_bottom=a5;r.v_at=a6;return r;}
function $get4353(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4360(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3365|null{const r=new Record3365();r.v_q=a0;r.v_v=a1;r.v_sway=a2;r.v_ph=a3;r.v_size=a4;r.v_land=a5;return r;}
function $get4366(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4367(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4372(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4380(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle4381(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4382(a:Array<Record3365|null>|null,i:f64):Record3365|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4384(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4389(a0:f64,a1:f64,a2:f64):Record1630{const r=new Record1630();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4390(a0:f64,a1:f64,a2:f64):Record1642{const r=new Record1642();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4392(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1687|null,a12:f64,a13:f64):Record1687|null{const r=new Record1687();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4394(a:Array<Record1687|null>,i:f64):Record1687|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4401(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4408():Record1652{const r=new Record1652();return r;}

export function drawNative(time:f64):void{const o=new Record912();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_874(canvas,time%3,o);scene_draw_876(canvas,time%3,o);}
