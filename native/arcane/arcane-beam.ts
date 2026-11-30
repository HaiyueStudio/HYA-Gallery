// Native port of arcane/arcane-beam; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1580{v_length:f64=NaN;}
class Record2500{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1092{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1714|null>=changetype<Array<Record1714|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1679=$object4442()){(this.v_list = []);
(this.v_ground = ($nullish4443=support_opts_622.v_ground,($nullish4443==null?(support_fn625):$nullish4443)));}
add(support_b_632:Record1714|null=null):void{let support_life_634:f64=($nullish4425=support_b_632!.v_life,(isNaN($nullish4425)?1.0:$nullish4425));
this.v_list.push($object4426(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1714|null=$get4428(this.v_list,support_i_646);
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
if(($logical4430=($logical4429=(support_b_648!.v_g <= f64(0.0)),$logical4429?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4430?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4431=(support_b_648!.v_bounce > f64(0.0)),$logical4431?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4432=this.v_list;for(let $i4433:i32=0;$i4433<$items4432.length;$i4433++){let support_b_660:Record1714|null=$items4432[$i4433];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4435(((($nullish4436=support_b_660!.v_ramp,($nullish4436==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4436))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4437(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4438(support_R_670,(f64(support_n_672) - f64(1.0))):$get4439(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4440(support_R_670,(f64(support_n_672) - f64(3.0))):$get4441(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1657{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1669{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1714{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1679{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4334:bool=false;
let $logical4343:f64=NaN;
let $logical4344:f64=NaN;
let $logical4363:bool=false;
let $nullish4371:f64=NaN;
let $nullish4372:f64=NaN;
let $logical4373:bool=false;
let $logical4374:bool=false;
let $logical4375:bool=false;
let $logical4376:bool=false;
let $logical4378:bool=false;
let $logical4380:bool=false;
let $logical4381:bool=false;
let $logical4383:f64=NaN;
let $logical4389:bool=false;
let $logical4415:f64=NaN;
let $nullish4425:f64=NaN;
let $logical4429:bool=false;
let $logical4430:bool=false;
let $logical4431:bool=false;
let $nullish4434:Array<f64>=changetype<Array<f64>>(0);
let $nullish4436:Array<f64>=changetype<Array<f64>>(0);
let $nullish4443:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_q_1060:f64=NaN;
let scene_head_1024:f64=NaN;
let scene_i_970:f64=NaN;
let scene_EX_907:f64=NaN;
let scene_C_901:Array<f64>=changetype<Array<f64>>(0);
let scene_p_897:Writer=changetype<Writer>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4334=(numbers_t_412 <= f64(numbers_t0_413)),$logical4334?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4335((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4336()):Array<Array<f64>|null>{const $bind4337:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4337.v_jag)?0.22:$bind4337.v_jag);let shape_depth_482:f64=(isNaN($bind4337.v_depth)?5.0:$bind4337.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4338(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4340:Array<f64>|null=$get4339(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4340![0];let shape_ay_495:f64=$bind4340![1];const $bind4342:Array<f64>|null=$get4341(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4342![0];let shape_by_500:f64=$bind4342![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4346(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4343=shape_L_506,truth($logical4343)?$logical4343:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4344=shape_L_506,truth($logical4344)?$logical4344:1.0)))))) * f64(shape_off_508))))],$get4345(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4347()):Array<Array<Array<f64>|null>>{const $bind4348:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4348.v_count)?3.0:$bind4348.v_count);let shape_len_520:f64=(isNaN($bind4348.v_len)?20.0:$bind4348.v_len);let shape_jag_522:f64=(isNaN($bind4348.v_jag)?0.3:$bind4348.v_jag);let shape_spread_524:f64=(isNaN($bind4348.v_spread)?0.9:$bind4348.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4350:Array<f64>|null=$get4349(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4350![0];let shape_y_535:f64=$bind4350![1];const $bind4352:Array<f64>|null=$get4351(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4352![0];let shape_py_540:f64=$bind4352![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4353(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4358(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4360((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4361(support_R_704,(f64(support_n_706) - f64(2.0))):$get4362(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4363=(support_r_736 <= f64(0.0)),$logical4363?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4364((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4365(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4366(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4367(support_R_747,(f64(support_n_749) - f64(3.0))):$get4368(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2500=$object4369()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4370((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4371=support_opts_783.v_a,(isNaN($nullish4371)?1.0:$nullish4371));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4372=support_opts_783.v_glint,(isNaN($nullish4372)?-(1.0):$nullish4372));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4376=($logical4374=($logical4373=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4373?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4374?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4376?true:(($logical4375=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4375?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4377(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4378=(support_glint_802 >= f64(0.0)),$logical4378?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4379(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4381=($logical4380=(support_u_813 >= f64(0.0)),$logical4380?(support_u_813 <= f64(1.0)):false),$logical4381?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_fn839(shared_v_840:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64(((f64(shared_v_840) + f64(0.5)))) / f64(16.0));
return NaN;}
function shared_fn847(shared_x_848:f64=NaN,shared_y_849:f64=NaN):f64{return $get4382(shared_BAYER_835,f64(i32(i64((f64(i32(i64((f64(i32(i64(Math.floor(shared_y_849)))&i32(i64(3.0))))))<<i32(i64(2.0))))))|i32(i64((f64(i32(i64(Math.floor(shared_x_848)))&i32(i64(3.0))))))));
return NaN;}
function shared_mote_833(shared_p_861:Writer=changetype<Writer>(0),shared_x_862:f64=NaN,shared_y_863:f64=NaN,shared_vx_864:f64=NaN,shared_vy_865:f64=NaN,shared_c_866:f64=NaN,shared_size_867:f64=1.0,shared_k_868:f64=1.0,shared_glow_869:f64=0.4):void{let shared_sp_871:f64=($logical4383=hypot(shared_vx_864,shared_vy_865),truth($logical4383)?$logical4383:1.0);let shared_ux_873:f64=(f64(shared_vx_864) / f64(shared_sp_871));let shared_uy_875:f64=(f64(shared_vy_865) / f64(shared_sp_871));let shared_len_877:f64=(f64(Math.min(16.0,(f64(0.5) + f64((f64(shared_sp_871) * f64(0.026)))))) * f64(shared_size_867));let shared_a_879:f64=((shared_k_868 < f64(0.35))?(f64(shared_k_868) / f64(0.35)):1.0);
if((shared_len_877 > f64(1.2)))shared_p_861.line((f64(shared_x_862) - f64((f64(shared_ux_873) * f64(shared_len_877)))),(f64(shared_y_863) - f64((f64(shared_uy_875) * f64(shared_len_877)))),(f64(shared_x_862) - f64((f64((f64(shared_ux_873) * f64(shared_len_877))) * f64(0.35)))),(f64(shared_y_863) - f64((f64((f64(shared_uy_875) * f64(shared_len_877))) * f64(0.35)))),scale(shared_c_866,0.55),shared_a_879);
shared_p_861.line((f64(shared_x_862) - f64((f64((f64(shared_ux_873) * f64(shared_len_877))) * f64(0.4)))),(f64(shared_y_863) - f64((f64((f64(shared_uy_875) * f64(shared_len_877))) * f64(0.4)))),shared_x_862,shared_y_863,shared_c_866,shared_a_879);
if((shared_glow_869 > f64(0.0)))shared_p_861.glow(shared_x_862,shared_y_863,(f64(2.5) + f64(shared_size_867)),shared_c_866,(f64(shared_glow_869) * f64(shared_k_868)));}
function scene_draw_881($arg0:Writer=changetype<Writer>(0),scene_t_898:f64=NaN,scene_o_899:Record1092=changetype<Record1092>(0)):void{scene_p_897=$arg0;scene_C_901=fit(scene_o_899.v_palette,8.0);let scene_ph_903:f64=(f64(scene_t_898) / f64(scene_D_883));let scene_S_905:f64=scene_o_899.v_seed;scene_EX_907=(f64(scene_HX_885) + f64(scene_L_889));
let scene_LV_909:Array<f64>=[WHITE,$get4384(scene_C_901,6.0),$get4385(scene_C_901,5.0),$get4386(scene_C_901,4.0),$get4387(scene_C_901,3.0),$get4388(scene_C_901,2.0)];
{let scene_d_911:f64=0.0;for(;(scene_d_911 <= f64(scene_L_889));(scene_d_911 += 0.5)){let scene_x_913:f64=(f64(scene_HX_885) + f64(scene_d_911));let scene_w_915:f64=(f64((f64(scene_W_891) * f64(((f64(1.0) + f64((f64(0.12) * f64(sin((f64((f64(scene_d_911) * f64(0.35))) - f64((f64((f64(scene_ph_903) * f64(TAU))) * f64(8.0))))))))))))) * f64(Math.min(1.0,(f64(((f64(scene_d_911) + f64(3.0)))) / f64(7.0)))));
let scene_pulse_917:f64=((numbers_fract_387((f64((f64(scene_d_911) * f64(0.025))) - f64((f64(scene_ph_903) * f64(4.0))))) < f64(0.07))?1.0:0.0);
{let scene_q0_919:f64=(f64(-(scene_w_915)) * f64(1.3));for(;(scene_q0_919 <= f64((f64(scene_w_915) * f64(1.3))));(scene_q0_919 += 0.5)){let scene_q_921:f64=(f64(Math.abs(scene_q0_919)) / f64(scene_w_915));let scene_y_923:f64=(f64(scene_HY_887) + f64(scene_q0_919));
let scene_lv_925:f64=((scene_q_921 < f64(0.2))?0.0:((scene_q_921 < f64(0.4))?1.0:((scene_q_921 < f64(0.62))?2.0:((scene_q_921 < f64(0.85))?3.0:((scene_q_921 < f64(1.0))?4.0:5.0)))));
(scene_lv_925 = Math.max(0.0,(f64(scene_lv_925) - f64(scene_pulse_917))));
if(($logical4389=(scene_lv_925 == 5.0),$logical4389?(shared_bayer_842(scene_x_913,scene_y_923) > f64((f64(((f64(1.3) - f64(scene_q_921)))) / f64(0.3)))):false))continue;
scene_p_897.px(scene_x_913,scene_y_923,$get4390(scene_LV_909,scene_lv_925));}}
{let scene_s_927:f64=0.0;for(;(scene_s_927 < f64(3.0));scene_s_927++){let scene_a_929:f64=(f64((f64((f64(scene_d_911) * f64(0.17))) - f64((f64((f64(scene_ph_903) * f64(TAU))) * f64(6.0))))) + f64((f64(((f64(scene_s_927) * f64(TAU)))) / f64(3.0))));let scene_off_931:f64=(f64((f64(sin(scene_a_929)) * f64(scene_w_915))) * f64(1.05));
if((cos(scene_a_929) > f64(-(0.15))))scene_p_897.dot(scene_x_913,(f64(scene_HY_887) + f64(scene_off_931)),((cos(scene_a_929) > f64(0.55))?WHITE:$get4391(scene_C_901,6.0)));}}
if(((f64(i32(i64(round((f64(scene_d_911) * f64(2.0)))))&i32(i64(11.0)))) == 0.0))scene_p_897.glow(scene_x_913,scene_HY_887,(f64((f64(scene_w_915) * f64(2.2))) + f64(4.0)),$get4392(scene_C_901,5.0),0.2);}}
let scene_fr_933:f64=(f64(4.2) + f64((f64(sin((f64((f64(scene_ph_903) * f64(TAU))) * f64(10.0)))) * f64(0.6))));
{let scene_i_935:f64=0.0;for(;(scene_i_935 < f64(4.0));scene_i_935++){let scene_a_937:f64=(f64((f64((f64(scene_ph_903) * f64(TAU))) * f64(2.5))) + f64((f64(((f64(scene_i_935) * f64(TAU)))) / f64(4.0))));let scene_l_939:f64=(f64(7.0) + f64((f64(3.0) * f64(sin((f64((f64((f64(scene_ph_903) * f64(TAU))) * f64(6.0))) + f64(scene_i_935)))))));
scene_p_897.lineBoth(scene_HX_885,scene_HY_887,(f64(scene_HX_885) + f64((f64(cos(scene_a_937)) * f64(scene_l_939)))),(f64(scene_HY_887) + f64((f64(sin(scene_a_937)) * f64(scene_l_939)))),scene_fn943,scene_fn948);}}
scene_p_897.circle(scene_HX_885,scene_HY_887,(f64(scene_fr_933) + f64(1.5)),$get4393(scene_C_901,4.0));
scene_p_897.circle(scene_HX_885,scene_HY_887,scene_fr_933,$get4394(scene_C_901,6.0));
scene_p_897.circle(scene_HX_885,scene_HY_887,(f64(scene_fr_933) * f64(0.6)),WHITE);
scene_p_897.glow(scene_HX_885,scene_HY_887,32.0,$get4395(scene_C_901,5.0),0.8);
$cycle4396(scene_t_898,scene_D_883,10.0,(f64((f64(scene_S_905) * f64(3.0))) + f64(1.0)),0.18,scene_fn955);
let scene_ir_968:f64=(f64(5.0) + f64((f64(sin((f64((f64(scene_ph_903) * f64(TAU))) * f64(12.0)))) * f64(0.8))));
{scene_i_970=0.0;for(;(scene_i_970 < f64(7.0));scene_i_970++){let scene_a_972:f64=(f64(Math.PI) + f64((f64(((f64(scene_i_970) - f64(3.0)))) * f64(0.36))));let scene_l_974:f64=(f64(8.0) + f64((f64(8.0) * f64(Math.abs(loopNoise(scene_ph_903,4.0,(f64((f64(scene_S_905) * f64(7.0))) + f64(scene_i_970))))))));
scene_p_897.lineBoth(scene_EX_907,scene_HY_887,(f64(scene_EX_907) + f64((f64(cos(scene_a_972)) * f64(scene_l_974)))),(f64(scene_HY_887) + f64((f64(sin(scene_a_972)) * f64(scene_l_974)))),scene_fn978,scene_fn983);}}
{let scene_k_986:f64=0.0;for(;(scene_k_986 < f64(3.0));scene_k_986++){let scene_q_988:f64=numbers_fract_387((f64((f64(scene_ph_903) * f64(3.0))) + f64((f64(scene_k_986) / f64(3.0)))));
scene_p_897.ring(scene_EX_907,scene_HY_887,(f64(3.0) + f64((f64(15.0) * f64(ease_outCubic(scene_q_988))))),Math.max(1.0,(f64(2.0) * f64(((f64(1.0) - f64(scene_q_988)))))),((scene_q_988 < f64(0.25))?WHITE:$get4397(scene_C_901,5.0)),(f64(1.1) - f64(scene_q_988)));}}
scene_p_897.circle(scene_EX_907,scene_HY_887,(f64(scene_ir_968) + f64(1.5)),$get4398(scene_C_901,4.0));
scene_p_897.circle(scene_EX_907,scene_HY_887,scene_ir_968,$get4399(scene_C_901,6.0));
scene_p_897.circle(scene_EX_907,scene_HY_887,(f64(scene_ir_968) * f64(0.55)),WHITE);
scene_p_897.glow(scene_EX_907,scene_HY_887,40.0,$get4400(scene_C_901,5.0),0.9);
scene_p_897.glow(scene_EX_907,scene_HY_887,12.0,WHITE,0.6);
$cycle4401(scene_t_898,scene_D_883,220.0,(f64((f64(scene_S_905) * f64(3.0))) + f64(2.0)),scene_fn992,scene_fn999);
$cycle4402(scene_t_898,scene_D_883,6.0,(f64((f64(scene_S_905) * f64(3.0))) + f64(3.0)),0.3,scene_fn1039);
$cycle4403(scene_t_898,scene_D_883,7.0,(f64((f64(scene_S_905) * f64(3.0))) + f64(5.0)),scene_fn1048,scene_fn1055);
$cycle4404(scene_t_898,scene_D_883,16.0,(f64((f64(scene_S_905) * f64(3.0))) + f64(4.0)),scene_fn1075,scene_fn1082);
scene_p_897.glow(scene_EX_907,-(1.0),30.0,$get4405(scene_C_901,5.0),0.25);
scene_p_897.glow((f64(scene_HX_885) + f64((f64(scene_L_889) / f64(2.0)))),-(1.0),60.0,$get4406(scene_C_901,4.0),0.12);}
function scene_fn943(scene_u_944:f64=NaN):f64{return (((scene_u_944 < f64(0.5))?WHITE:$get4407(scene_C_901,6.0)));
return NaN;}
function scene_fn948(scene_u_949:f64=NaN):f64{return (((scene_u_949 < f64(0.6))?1.0:(f64(1.6) - f64(scene_u_949))));
return NaN;}
function scene_fn955(scene_age_956:f64=NaN,scene_life_957:f64=NaN,scene_r_958:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_a_960:f64=scene_r_958.range(0.0,TAU);let scene_dd_962:f64=(f64((f64(16.0) * f64(((f64(1.0) - f64((f64(scene_age_956) / f64(scene_life_957)))))))) + f64(3.0));let scene_x_964:f64=(f64(scene_HX_885) + f64((f64(cos(scene_a_960)) * f64(scene_dd_962))));let scene_y_966:f64=(f64(scene_HY_887) + f64((f64(sin(scene_a_960)) * f64(scene_dd_962))));
scene_p_897.dot(scene_x_964,scene_y_966,(((f64(scene_age_956) / f64(scene_life_957)) > f64(0.6))?WHITE:$get4408(scene_C_901,6.0)));}
function scene_fn978(scene_u_979:f64=NaN):f64{return (((scene_u_979 < f64(0.4))?WHITE:(truth((f64(scene_i_970) % f64(2.0)))?$get4409(scene_C_901,5.0):$get4410(scene_C_901,6.0))));
return NaN;}
function scene_fn983(scene_u_984:f64=NaN):f64{return (((scene_u_984 < f64(0.6))?1.0:(f64(1.6) - f64(scene_u_984))));
return NaN;}
function scene_fn992(scene_g_993:Rng=changetype<Rng>(0)):f64{return scene_g_993.range(0.18,0.5);
return NaN;}
function scene_fn999(scene_age_1000:f64=NaN,scene_life_1001:f64=NaN,scene_r_1002:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_a_1004:f64=(f64((f64(Math.PI) * f64(1.5))) + f64(scene_r_1002.range(-(1.7),0.45)));let scene_sp_1006:f64=scene_r_1002.range(70.0,260.0);let scene_vx_1008:f64=(f64(cos(scene_a_1004)) * f64(scene_sp_1006));let scene_vy_1010:f64=(f64((f64(sin(scene_a_1004)) * f64(scene_sp_1006))) - f64(30.0));
const $bind4411:Array<f64>=fly(scene_EX_907,scene_HY_887,scene_vx_1008,scene_vy_1010,scene_age_1000,480.0,2.2);let scene_x_1013:f64=$bind4411[0];let scene_y_1015:f64=$bind4411[1];const $bind4412:Array<f64>=flyV(scene_vx_1008,scene_vy_1010,scene_age_1000,480.0,2.2);let scene_ux_1018:f64=$bind4412[0];let scene_uy_1020:f64=$bind4412[1];let scene_k_1022:f64=(f64(1.0) - f64((f64(scene_age_1000) / f64(scene_life_1001))));
if((scene_y_1015 > f64(-(1.0))))return;
scene_head_1024=((scene_k_1022 > f64(0.6))?WHITE:((scene_k_1022 > f64(0.3))?$get4413(scene_C_901,6.0):$get4414(scene_C_901,5.0)));let scene_sp2_1026:f64=($logical4415=hypot(scene_ux_1018,scene_uy_1020),truth($logical4415)?$logical4415:1.0);let scene_len_1028:f64=Math.min(8.0,(f64(1.0) + f64((f64(scene_sp2_1026) * f64(0.022)))));
scene_p_897.lineFn((f64(scene_x_1013) - f64((f64(((f64(scene_ux_1018) / f64(scene_sp2_1026)))) * f64(scene_len_1028)))),(f64(scene_y_1015) - f64((f64(((f64(scene_uy_1020) / f64(scene_sp2_1026)))) * f64(scene_len_1028)))),scene_x_1013,scene_y_1015,scene_fn1032);
scene_p_897.glow(scene_x_1013,scene_y_1015,3.0,scene_head_1024,(f64(0.45) * f64(scene_k_1022)));}
function scene_fn1032(scene_u_1033:f64=NaN):f64{return (((scene_u_1033 > f64(0.5))?scene_head_1024:$get4416(scene_C_901,4.0)));
return NaN;}
function scene_fn1039(scene_age_1040:f64=NaN,scene_life_1041:f64=NaN,scene_r_1042:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1044:f64=sin((f64(((f64(scene_age_1040) / f64(scene_life_1041)))) * f64(Math.PI)));
sparkle(scene_p_897,(f64(scene_EX_907) + f64(scene_r_1042.range(-(12.0),4.0))),(f64(scene_HY_887) + f64(scene_r_1042.range(-(12.0),12.0))),(f64(1.0) + f64((f64(2.5) * f64(scene_k_1044)))),$get4417(scene_C_901,6.0),$get4418(scene_C_901,5.0),(f64(0.4) * f64(scene_k_1044)));}
function scene_fn1048(scene_g_1049:Rng=changetype<Rng>(0)):f64{return scene_g_1049.range(0.8,1.2);
return NaN;}
function scene_fn1055(scene_age_1056:f64=NaN,scene_life_1057:f64=NaN,scene_r_1058:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_q_1060=(f64(scene_age_1056) / f64(scene_life_1057));let scene_x_1062:f64=(f64((f64(scene_EX_907) + f64(scene_r_1058.range(-(8.0),4.0)))) - f64((f64(scene_q_1060) * f64(6.0))));let scene_y_1064:f64=(f64((f64(scene_HY_887) - f64(4.0))) - f64((f64(scene_q_1060) * f64(scene_r_1058.range(14.0,24.0)))));let scene_rad_1066:f64=(f64(scene_r_1058.range(3.0,5.0)) * f64(((f64(0.7) + f64((f64(0.8) * f64(scene_q_1060)))))));
scene_p_897.discAlpha(scene_x_1062,scene_y_1064,scene_rad_1066,$get4419(scene_C_901,4.0),scene_fn1070);}
function scene_fn1070(scene_dd_1071:f64=NaN,$arg1:f64=NaN):f64{return (f64((f64(0.28) * f64(sin((f64(scene_q_1060) * f64(Math.PI)))))) * f64(((f64(1.0) - f64((f64(scene_dd_1071) * f64(scene_dd_1071)))))));
return NaN;}
function scene_fn1075(scene_g_1076:Rng=changetype<Rng>(0)):f64{return scene_g_1076.range(0.3,0.6);
return NaN;}
function scene_fn1082(scene_age_1083:f64=NaN,scene_life_1084:f64=NaN,scene_r_1085:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_q_1087:f64=(f64(scene_age_1083) / f64(scene_life_1084));let scene_x_1089:f64=(f64((f64(scene_HX_885) + f64(scene_r_1085.range(10.0,(f64(scene_L_889) - f64(10.0)))))) + f64((f64(scene_q_1087) * f64(20.0))));let scene_y_1091:f64=(f64(scene_HY_887) + f64((f64(scene_r_1085.sign()) * f64(((f64((f64(scene_W_891) + f64(1.0))) + f64((f64(scene_q_1087) * f64(scene_r_1085.range(4.0,10.0))))))))));
shared_mote_833(scene_p_897,scene_x_1089,scene_y_1091,40.0,(f64(((f64(scene_y_1091) - f64(scene_HY_887)))) * f64(1.5)),(scene_r_1085.chance(0.5)?$get4420(scene_C_901,6.0):$get4421(scene_C_901,5.0)),0.6,(f64(1.0) - f64(scene_q_1087)),0.3);}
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
let support_PF_612:Record1657=$object4422(1.0,2.0,4.0);
let support_B_614:Record1669=$object4423(0.0,1.0,2.0);
let shared_BAYER_835:Array<f64>=$array4424(([0.0,8.0,2.0,10.0,12.0,4.0,14.0,6.0,3.0,11.0,1.0,9.0,15.0,7.0,13.0,5.0])!,shared_fn839);
let shared_bayer_842:((a0:f64,a1:f64)=>f64)=shared_fn847;
let scene_D_883:f64=1.2;let scene_HX_885:f64=15.0;let scene_HY_887:f64=-(24.0);let scene_L_889:f64=168.0;let scene_W_891:f64=6.0;
function $array4335(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4336():Record470{const r=new Record470();return r;}
function $get4338(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4339(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4341(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4345(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4346(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4347():Record511{const r=new Record511();return r;}
function $get4349(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4351(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4353(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4356(a0:f64):Record1580{const r=new Record1580();r.v_length=a0;return r;}
function $from4358(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4360(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4364(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4369():Record2500{const r=new Record2500();return r;}
function $array4370(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4384(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4396(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4401(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle4402(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle4403(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle4404(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4422(a0:f64,a1:f64,a2:f64):Record1657{const r=new Record1657();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4423(a0:f64,a1:f64,a2:f64):Record1669{const r=new Record1669();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array4424(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4426(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1714|null,a12:f64,a13:f64):Record1714|null{const r=new Record1714();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4428(a:Array<Record1714|null>,i:f64):Record1714|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4435(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4442():Record1679{const r=new Record1679();return r;}

export function drawNative(time:f64):void{const o=new Record1092();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_draw_881(canvas,time%1.2,o);}
