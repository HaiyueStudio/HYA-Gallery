// Native port of arcane/arcane-orb; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1589{v_length:f64=NaN;}
class Record2509{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record956{v_ph:f64=NaN;v_cx:f64=NaN;v_cy:f64=NaN;}
class Record893{v_rot:f64=NaN;v_c:f64=NaN;v_r:f64=NaN;v_sy:f64=NaN;v_beads:f64=NaN;v_turn:f64=NaN;}
class Record1102{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1723|null>=changetype<Array<Record1723|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1688=$object4469()){(this.v_list = []);
(this.v_ground = ($nullish4470=support_opts_622.v_ground,($nullish4470==null?(support_fn625):$nullish4470)));}
add(support_b_632:Record1723|null=null):void{let support_life_634:f64=($nullish4452=support_b_632!.v_life,(isNaN($nullish4452)?1.0:$nullish4452));
this.v_list.push($object4453(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1723|null=$get4455(this.v_list,support_i_646);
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
if(($logical4457=($logical4456=(support_b_648!.v_g <= f64(0.0)),$logical4456?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4457?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4458=(support_b_648!.v_bounce > f64(0.0)),$logical4458?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4459=this.v_list;for(let $i4460:i32=0;$i4460<$items4459.length;$i4460++){let support_b_660:Record1723|null=$items4459[$i4460];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4462(((($nullish4463=support_b_660!.v_ramp,($nullish4463==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4463))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4464(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4465(support_R_670,(f64(support_n_672) - f64(1.0))):$get4466(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4467(support_R_670,(f64(support_n_672) - f64(3.0))):$get4468(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1666{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1678{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1723{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1688{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4351:bool=false;
let $logical4360:f64=NaN;
let $logical4361:f64=NaN;
let $logical4380:bool=false;
let $nullish4388:f64=NaN;
let $nullish4389:f64=NaN;
let $logical4390:bool=false;
let $logical4391:bool=false;
let $logical4392:bool=false;
let $logical4393:bool=false;
let $logical4395:bool=false;
let $logical4397:bool=false;
let $logical4398:bool=false;
let $logical4399:f64=NaN;
let $logical4422:bool=false;
let $nullish4452:f64=NaN;
let $logical4456:bool=false;
let $logical4457:bool=false;
let $logical4458:bool=false;
let $nullish4461:Array<f64>=changetype<Array<f64>>(0);
let $nullish4463:Array<f64>=changetype<Array<f64>>(0);
let $nullish4470:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cy_1025:f64=NaN;
let scene_cx_1023:f64=NaN;
let scene_C_1015:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1014:Writer=changetype<Writer>(0);
let scene_C_961:Array<f64>=changetype<Array<f64>>(0);
let scene_sr_915:f64=NaN;
let scene_cr_913:f64=NaN;
let scene_cy_909:f64=NaN;
let scene_cx_907:f64=NaN;
let scene_R_901:Record893=changetype<Record893>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4351=(numbers_t_412 <= f64(numbers_t0_413)),$logical4351?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4352((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4353()):Array<Array<f64>|null>{const $bind4354:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4354.v_jag)?0.22:$bind4354.v_jag);let shape_depth_482:f64=(isNaN($bind4354.v_depth)?5.0:$bind4354.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4355(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4357:Array<f64>|null=$get4356(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4357![0];let shape_ay_495:f64=$bind4357![1];const $bind4359:Array<f64>|null=$get4358(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4359![0];let shape_by_500:f64=$bind4359![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4363(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4360=shape_L_506,truth($logical4360)?$logical4360:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4361=shape_L_506,truth($logical4361)?$logical4361:1.0)))))) * f64(shape_off_508))))],$get4362(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4364()):Array<Array<Array<f64>|null>>{const $bind4365:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4365.v_count)?3.0:$bind4365.v_count);let shape_len_520:f64=(isNaN($bind4365.v_len)?20.0:$bind4365.v_len);let shape_jag_522:f64=(isNaN($bind4365.v_jag)?0.3:$bind4365.v_jag);let shape_spread_524:f64=(isNaN($bind4365.v_spread)?0.9:$bind4365.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4367:Array<f64>|null=$get4366(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4367![0];let shape_y_535:f64=$bind4367![1];const $bind4369:Array<f64>|null=$get4368(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4369![0];let shape_py_540:f64=$bind4369![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4370(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4375(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4377((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4378(support_R_704,(f64(support_n_706) - f64(2.0))):$get4379(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4380=(support_r_736 <= f64(0.0)),$logical4380?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4381((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4382(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4383(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4384(support_R_747,(f64(support_n_749) - f64(3.0))):$get4385(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2509=$object4386()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4387((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4388=support_opts_783.v_a,(isNaN($nullish4388)?1.0:$nullish4388));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4389=support_opts_783.v_glint,(isNaN($nullish4389)?-(1.0):$nullish4389));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4393=($logical4391=($logical4390=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4390?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4391?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4393?true:(($logical4392=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4392?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4394(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4395=(support_glint_802 >= f64(0.0)),$logical4395?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4396(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4398=($logical4397=(support_u_813 >= f64(0.0)),$logical4397?(support_u_813 <= f64(1.0)):false),$logical4398?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_mote_833(shared_p_845:Writer=changetype<Writer>(0),shared_x_846:f64=NaN,shared_y_847:f64=NaN,shared_vx_848:f64=NaN,shared_vy_849:f64=NaN,shared_c_850:f64=NaN,shared_size_851:f64=1.0,shared_k_852:f64=1.0,shared_glow_853:f64=0.4):void{let shared_sp_855:f64=($logical4399=hypot(shared_vx_848,shared_vy_849),truth($logical4399)?$logical4399:1.0);let shared_ux_857:f64=(f64(shared_vx_848) / f64(shared_sp_855));let shared_uy_859:f64=(f64(shared_vy_849) / f64(shared_sp_855));let shared_len_861:f64=(f64(Math.min(16.0,(f64(0.5) + f64((f64(shared_sp_855) * f64(0.026)))))) * f64(shared_size_851));let shared_a_863:f64=((shared_k_852 < f64(0.35))?(f64(shared_k_852) / f64(0.35)):1.0);
if((shared_len_861 > f64(1.2)))shared_p_845.line((f64(shared_x_846) - f64((f64(shared_ux_857) * f64(shared_len_861)))),(f64(shared_y_847) - f64((f64(shared_uy_859) * f64(shared_len_861)))),(f64(shared_x_846) - f64((f64((f64(shared_ux_857) * f64(shared_len_861))) * f64(0.35)))),(f64(shared_y_847) - f64((f64((f64(shared_uy_859) * f64(shared_len_861))) * f64(0.35)))),scale(shared_c_850,0.55),shared_a_863);
shared_p_845.line((f64(shared_x_846) - f64((f64((f64(shared_ux_857) * f64(shared_len_861))) * f64(0.4)))),(f64(shared_y_847) - f64((f64((f64(shared_uy_859) * f64(shared_len_861))) * f64(0.4)))),shared_x_846,shared_y_847,shared_c_850,shared_a_863);
if((shared_glow_853 > f64(0.0)))shared_p_845.glow(shared_x_846,shared_y_847,(f64(2.5) + f64(shared_size_851)),shared_c_850,(f64(shared_glow_853) * f64(shared_k_852)));}
function scene_setup_865(scene_t_888:f64=NaN):Record956{let scene_ph_890:f64=(f64(scene_t_888) / f64(scene_D_877));
return $object4400(scene_ph_890,0.0,(f64(scene_Y0_881) + f64((f64(sin((f64(scene_ph_890) * f64(TAU)))) * f64(2.0)))));
return changetype<Record956>(0);}
function scene_ring_867(scene_p_898:Writer=changetype<Writer>(0),scene_C_899:Array<f64>=changetype<Array<f64>>(0),scene_s_900:Record956=changetype<Record956>(0),$arg3:Record893=changetype<Record893>(0),scene_near_902:bool=false):void{scene_R_901=$arg3;const $bind4401:Record956=scene_s_900;let scene_ph_905:f64=$bind4401.v_ph;scene_cx_907=$bind4401.v_cx;scene_cy_909=$bind4401.v_cy;let scene_rot_911:f64=(f64(scene_R_901.v_rot) + f64((f64(0.12) * f64(sin((f64((f64(scene_ph_905) * f64(TAU))) + f64(scene_R_901.v_c)))))));scene_cr_913=cos(scene_rot_911);scene_sr_915=sin(scene_rot_911);let scene_n_917:f64=Math.ceil((f64((f64(scene_R_901.v_r) * f64(TAU))) * f64(1.5)));
let scene_pos_919:((a0:f64)=>Array<f64>)=scene_fn923;
{let scene_j_930:f64=0.0;for(;(scene_j_930 < f64(scene_n_917));scene_j_930++){let scene_g_932:f64=(f64(((f64(scene_j_930) / f64(scene_n_917)))) * f64(TAU));let scene_z_934:f64=sin(scene_g_932);
if(((scene_z_934 > f64(0.0)) != scene_near_902))continue;
const $bind4402:Array<f64>=scene_pos_919(scene_g_932);let scene_x_937:f64=$bind4402[0];let scene_y_939:f64=$bind4402[1];
scene_p_898.dot(scene_x_937,scene_y_939,(scene_near_902?$get4403(scene_C_899,5.0):$get4404(scene_C_899,4.0)),(scene_near_902?0.7:0.4));}}
{let scene_b_941:f64=0.0;for(;(scene_b_941 < f64(scene_R_901.v_beads));scene_b_941++){let scene_g_943:f64=(f64((f64((f64(scene_ph_905) * f64(TAU))) * f64(scene_R_901.v_turn))) + f64((f64(((f64(scene_b_941) * f64(TAU)))) / f64(scene_R_901.v_beads))));
{let scene_k_945:f64=0.0;for(;(scene_k_945 < f64(7.0));scene_k_945++){let scene_gg_947:f64=(f64(scene_g_943) - f64((f64((f64(Math.sign(scene_R_901.v_turn)) * f64(scene_k_945))) * f64(0.07))));let scene_z_949:f64=sin(scene_gg_947);
if(((scene_z_949 > f64(0.0)) != scene_near_902))continue;
const $bind4405:Array<f64>=scene_pos_919(scene_gg_947);let scene_x_952:f64=$bind4405[0];let scene_y_954:f64=$bind4405[1];
scene_p_898.dot(scene_x_952,scene_y_954,((scene_k_945 == 0.0)?WHITE:((scene_k_945 < f64(3.0))?$get4406(scene_C_899,6.0):$get4407(scene_C_899,5.0))),((scene_k_945 < f64(4.0))?1.0:(f64(1.0) - f64((f64(((f64(scene_k_945) - f64(3.0)))) / f64(4.0))))));
if((scene_k_945 == 0.0))scene_p_898.glow(scene_x_952,scene_y_954,(scene_near_902?7.0:5.0),$get4408(scene_C_899,6.0),(scene_near_902?0.5:0.25));}}}}}
function scene_fn923(scene_g_924:f64=NaN):Array<f64>{let scene_lx_926:f64=(f64(cos(scene_g_924)) * f64(scene_R_901.v_r));let scene_ly_928:f64=(f64((f64(sin(scene_g_924)) * f64(scene_R_901.v_r))) * f64(scene_R_901.v_sy));
return [(f64((f64(scene_cx_907) + f64((f64(scene_lx_926) * f64(scene_cr_913))))) - f64((f64(scene_ly_928) * f64(scene_sr_915)))),(f64((f64(scene_cy_909) + f64((f64(scene_lx_926) * f64(scene_sr_915))))) + f64((f64(scene_ly_928) * f64(scene_cr_913))))];
return changetype<Array<f64>>(0);}
function scene_orb_869(scene_p_960:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_s_962:Record956=changetype<Record956>(0)):void{scene_C_961=$arg1;const $bind4409:Record956=scene_s_962;let scene_ph_965:f64=$bind4409.v_ph;let scene_cx_967:f64=$bind4409.v_cx;let scene_cy_969:f64=$bind4409.v_cy;
scene_p_960.discBoth(scene_cx_967,scene_cy_969,scene_RAD_879,scene_fn973,scene_fn978);
{const $items4410=[[0.0,1.0],[Math.PI,1.0],[(f64(Math.PI) / f64(2.0)),0.0],[(f64(((f64(3.0) * f64(Math.PI)))) / f64(2.0)),0.0]];for(let $i4411:i32=0;$i4411<$items4410.length;$i4411++){const $bind4412:Array<f64>=$items4410[$i4411];let scene_s0_982:f64=$bind4412[0];let scene_main_984:f64=$bind4412[1];{let scene_u_986:f64=0.08;for(;(scene_u_986 <= f64(0.85));(scene_u_986 += 0.012)){let scene_a_988:f64=(f64((f64((f64((f64(scene_ph_965) * f64(TAU))) * f64(2.0))) + f64(scene_s0_982))) + f64((f64(scene_u_986) * f64(3.4))));let scene_r_990:f64=(f64((f64(scene_u_986) * f64(scene_RAD_879))) * f64(0.92));let scene_x_992:f64=(f64(scene_cx_967) + f64((f64(cos(scene_a_988)) * f64(scene_r_990))));let scene_y_994:f64=(f64(scene_cy_969) + f64((f64(sin(scene_a_988)) * f64(scene_r_990))));let scene_fade_996:f64=((scene_u_986 < f64(0.6))?1.0:(f64(1.0) - f64((f64(((f64(scene_u_986) - f64(0.6)))) / f64(0.25)))));
if(!(truth(scene_main_984))){scene_p_960.dot(scene_x_992,scene_y_994,$get4413(scene_C_961,4.0),(f64(scene_fade_996) * f64(0.8)));
continue;}
let scene_b_998:f64=(f64(scene_a_988) - f64(0.16));let scene_xb_1000:f64=(f64(scene_cx_967) + f64((f64(cos(scene_b_998)) * f64(scene_r_990))));let scene_yb_1002:f64=(f64(scene_cy_969) + f64((f64(sin(scene_b_998)) * f64(scene_r_990))));
scene_p_960.dot(scene_xb_1000,scene_yb_1002,((scene_u_986 < f64(0.4))?$get4414(scene_C_961,6.0):$get4415(scene_C_961,5.0)),scene_fade_996);
scene_p_960.dot(scene_x_992,scene_y_994,((scene_u_986 < f64(0.3))?WHITE:((scene_u_986 < f64(0.55))?$get4416(scene_C_961,6.0):$get4417(scene_C_961,5.0))),scene_fade_996);}}}}
let scene_pulse_1004:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(scene_ph_965) * f64(TAU))) * f64(3.0)))))));
scene_p_960.circle(scene_cx_967,scene_cy_969,(f64((f64(3.6) * f64(scene_pulse_1004))) + f64(1.0)),$get4418(scene_C_961,5.0));
scene_p_960.circle(scene_cx_967,scene_cy_969,(f64(2.8) * f64(scene_pulse_1004)),$get4419(scene_C_961,6.0));
scene_p_960.circle(scene_cx_967,scene_cy_969,(f64(1.7) * f64(scene_pulse_1004)),WHITE);
scene_p_960.ring(scene_cx_967,scene_cy_969,(f64(scene_RAD_879) + f64(0.4)),1.0,$get4420(scene_C_961,5.0));
scene_p_960.ring(scene_cx_967,scene_cy_969,(f64(scene_RAD_879) + f64(1.3)),1.0,$get4421(scene_C_961,2.0),0.8);
{let scene_a_1006:f64=3.5;for(;(scene_a_1006 < f64(4.7));(scene_a_1006 += 0.03))scene_p_960.dot((f64(scene_cx_967) + f64((f64(cos(scene_a_1006)) * f64(((f64(scene_RAD_879) - f64(2.4))))))),(f64(scene_cy_969) + f64((f64(sin(scene_a_1006)) * f64(((f64(scene_RAD_879) - f64(2.4))))))),(($logical4422=(scene_a_1006 > f64(3.85)),$logical4422?(scene_a_1006 < f64(4.35)):false)?WHITE:$get4423(scene_C_961,6.0)));}
scene_p_960.circle((f64(scene_cx_967) - f64((f64(scene_RAD_879) * f64(0.42)))),(f64(scene_cy_969) - f64((f64(scene_RAD_879) * f64(0.5)))),1.3,WHITE);
scene_p_960.dot((f64(scene_cx_967) + f64((f64(scene_RAD_879) * f64(0.52)))),(f64(scene_cy_969) + f64((f64(scene_RAD_879) * f64(0.55)))),$get4424(scene_C_961,6.0));
scene_p_960.glow(scene_cx_967,scene_cy_969,20.0,$get4425(scene_C_961,6.0),(f64(0.26) * f64(scene_pulse_1004)));
scene_p_960.glowRing(scene_cx_967,scene_cy_969,scene_RAD_879,6.0,$get4426(scene_C_961,5.0),0.25);}
function scene_fn973(scene_d_974:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_974 > f64(0.82))?$get4427(scene_C_961,2.0):$get4428(scene_C_961,1.0)));
return NaN;}
function scene_fn978(scene_d_979:f64=NaN,$arg1:f64=NaN):f64{return (f64(0.32) + f64((f64((f64(0.5) * f64(scene_d_979))) * f64(scene_d_979))));
return NaN;}
function scene_motes_871($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_s_1016:Record956=changetype<Record956>(0),scene_S_1017:f64=NaN,scene_near_1018:bool=false):void{scene_p_1014=$arg0;scene_C_1015=$arg1;const $bind4429:Record956=scene_s_1016;let scene_ph_1021:f64=$bind4429.v_ph;scene_cx_1023=$bind4429.v_cx;scene_cy_1025=$bind4429.v_cy;
{let scene_i_1027:f64=0.0;for(;(scene_i_1027 < f64(8.0));scene_i_1027++){let scene_a_1029:f64=(f64(((f64(((f64((f64(scene_i_1027) * f64(2.4))) + f64(scene_S_1017)))) % f64(TAU)))) + f64((f64((f64((f64(scene_ph_1021) * f64(TAU))) * f64(((truth((f64(scene_i_1027) % f64(2.0)))?1.0:-(1.0)))))) * f64(((f64(1.0) + f64(((f64(scene_i_1027) % f64(3.0))))))))));let scene_rr_1031:f64=(f64((f64(scene_RAD_879) + f64(5.0))) + f64((f64(((f64(((f64(scene_i_1027) * f64(0.37)))) % f64(1.0)))) * f64(12.0))));let scene_tilt_1033:f64=(f64(((f64(((f64(((f64(scene_i_1027) * f64(0.71)))) % f64(1.0)))) - f64(0.5)))) * f64(1.4));
let scene_x0_1035:f64=(f64(cos(scene_a_1029)) * f64(scene_rr_1031));let scene_z_1037:f64=sin(scene_a_1029);
if(((scene_z_1037 > f64(0.0)) != scene_near_1018))continue;
let scene_x_1039:f64=(f64(scene_cx_1023) + f64((f64(scene_x0_1035) * f64(cos(scene_tilt_1033)))));let scene_y_1041:f64=(f64((f64(scene_cy_1025) + f64((f64(scene_x0_1035) * f64(sin(scene_tilt_1033)))))) + f64((f64((f64(scene_z_1037) * f64(scene_rr_1031))) * f64(0.28))));let scene_dir_1043:f64=(truth((f64(scene_i_1027) % f64(2.0)))?1.0:-(1.0));
scene_p_1014.dot(scene_x_1039,scene_y_1041,(scene_near_1018?WHITE:$get4430(scene_C_1015,5.0)));
scene_p_1014.dot((f64(scene_x_1039) - f64(scene_dir_1043)),scene_y_1041,(scene_near_1018?$get4431(scene_C_1015,6.0):$get4432(scene_C_1015,4.0)),(scene_near_1018?1.0:0.6));
if(scene_near_1018)(scene_p_1014.dot((f64(scene_x_1039) - f64((f64(2.0) * f64(scene_dir_1043)))),scene_y_1041,$get4433(scene_C_1015,4.0),0.6) , scene_p_1014.glow(scene_x_1039,scene_y_1041,5.0,$get4434(scene_C_1015,6.0),0.35));}}
if(!(scene_near_1018))return;
$cycle4435((f64(scene_ph_1021) * f64(scene_D_877)),scene_D_877,10.0,(f64((f64(scene_S_1017) * f64(3.0))) + f64(1.0)),scene_fn1047,scene_fn1054);}
function scene_fn1047(scene_g_1048:Rng=changetype<Rng>(0)):f64{return scene_g_1048.range(0.6,1.0);
return NaN;}
function scene_fn1054(scene_age_1055:f64=NaN,scene_life_1056:f64=NaN,scene_r_1057:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_a_1059:f64=scene_r_1057.range(0.0,TAU);let scene_q_1061:f64=(f64(scene_age_1055) / f64(scene_life_1056));let scene_d_1063:f64=(f64((f64(scene_RAD_879) + f64(1.0))) + f64((f64(scene_q_1061) * f64(scene_r_1057.range(8.0,18.0)))));
let scene_x_1065:f64=(f64(scene_cx_1023) + f64((f64(cos(scene_a_1059)) * f64(scene_d_1063))));let scene_y_1067:f64=(f64((f64(scene_cy_1025) + f64((f64(sin(scene_a_1059)) * f64(scene_d_1063))))) - f64((f64(scene_q_1061) * f64(10.0))));
shared_mote_833(scene_p_1014,scene_x_1065,scene_y_1067,(f64(cos(scene_a_1059)) * f64(25.0)),(f64((f64(sin(scene_a_1059)) * f64(25.0))) - f64(12.0)),(scene_r_1057.chance(0.5)?$get4436(scene_C_1015,6.0):$get4437(scene_C_1015,5.0)),0.6,(f64(1.0) - f64(scene_q_1061)),0.3);}
function scene_drawBack_873(scene_p_1073:Writer=changetype<Writer>(0),scene_t_1074:f64=NaN,scene_o_1075:Record1102=changetype<Record1102>(0)):void{let scene_C_1077:Array<f64>=fit(scene_o_1075.v_palette,8.0);let scene_s_1079:Record956=scene_setup_865(scene_t_1074);let scene_lift_1081:f64=(f64(((f64(scene_s_1079.v_cy) - f64(scene_Y0_881)))) / f64(2.0));
scene_p_1073.glow(0.0,-(1.0),36.0,$get4438(scene_C_1077,4.0),(f64(0.26) - f64((f64(0.04) * f64(scene_lift_1081)))));
{let scene_x_1083:f64=-(20.0);for(;(scene_x_1083 <= f64(20.0));scene_x_1083++){let scene_u_1085:f64=(f64(Math.abs((f64(scene_x_1083) + f64(0.5)))) / f64(20.0));
scene_p_1073.dot(scene_x_1083,0.0,((scene_u_1085 < f64(0.3))?$get4439(scene_C_1077,6.0):$get4440(scene_C_1077,5.0)),(f64(((f64(1.1) - f64(scene_u_1085)))) * f64(((f64(0.9) - f64((f64(0.15) * f64(scene_lift_1081))))))));}}
scene_p_1073.glow(scene_s_1079.v_cx,scene_s_1079.v_cy,60.0,$get4441(scene_C_1077,4.0),0.36);
{const $items4442=scene_RINGS_883;for(let $i4443:i32=0;$i4443<$items4442.length;$i4443++){let scene_R_1087:Record893=$items4442[$i4443];scene_ring_867(scene_p_1073,scene_C_1077,scene_s_1079,scene_R_1087,false);}}
scene_motes_871(scene_p_1073,scene_C_1077,scene_s_1079,scene_o_1075.v_seed,false);}
function scene_draw_875(scene_p_1093:Writer=changetype<Writer>(0),scene_t_1094:f64=NaN,scene_o_1095:Record1102=changetype<Record1102>(0)):void{let scene_C_1097:Array<f64>=fit(scene_o_1095.v_palette,8.0);let scene_s_1099:Record956=scene_setup_865(scene_t_1094);
scene_orb_869(scene_p_1093,scene_C_1097,scene_s_1099);
{const $items4444=scene_RINGS_883;for(let $i4445:i32=0;$i4445<$items4444.length;$i4445++){let scene_R_1101:Record893=$items4444[$i4445];scene_ring_867(scene_p_1093,scene_C_1097,scene_s_1099,scene_R_1101,true);}}
scene_motes_871(scene_p_1093,scene_C_1097,scene_s_1099,scene_o_1095.v_seed,true);
sparkle(scene_p_1093,(f64(scene_s_1099.v_cx) - f64((f64(scene_RAD_879) * f64(0.42)))),(f64(scene_s_1099.v_cy) - f64((f64(scene_RAD_879) * f64(0.5)))),(f64(1.5) + f64((f64(Math.max(0.0,sin((f64((f64(scene_s_1099.v_ph) * f64(TAU))) * f64(2.0))))) * f64(2.0)))),$get4446(scene_C_1097,6.0),$get4447(scene_C_1097,5.0),0.3);}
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
let support_PF_612:Record1666=$object4448(1.0,2.0,4.0);
let support_B_614:Record1678=$object4449(0.0,1.0,2.0);
let scene_D_877:f64=2.4;let scene_RAD_879:f64=17.0;let scene_Y0_881:f64=-(52.0);
let scene_RINGS_883:Array<Record893>=[$object4450(31.0,0.24,0.36,3.0,2.0,0.0),$object4451(27.0,0.3,-(0.55),2.0,-(3.0),1.0)];
function $array4352(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4353():Record470{const r=new Record470();return r;}
function $get4355(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4356(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4358(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4362(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4363(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4364():Record511{const r=new Record511();return r;}
function $get4366(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4368(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4370(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4373(a0:f64):Record1589{const r=new Record1589();r.v_length=a0;return r;}
function $from4375(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4377(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4381(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4384(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4386():Record2509{const r=new Record2509();return r;}
function $array4387(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4400(a0:f64,a1:f64,a2:f64):Record956{const r=new Record956();r.v_ph=a0;r.v_cx=a1;r.v_cy=a2;return r;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4432(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4435(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4448(a0:f64,a1:f64,a2:f64):Record1666{const r=new Record1666();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4449(a0:f64,a1:f64,a2:f64):Record1678{const r=new Record1678();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4450(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record893{const r=new Record893();r.v_r=a0;r.v_sy=a1;r.v_rot=a2;r.v_beads=a3;r.v_turn=a4;r.v_c=a5;return r;}
function $object4451(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record893{const r=new Record893();r.v_r=a0;r.v_sy=a1;r.v_rot=a2;r.v_beads=a3;r.v_turn=a4;r.v_c=a5;return r;}
function $object4453(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1723|null,a12:f64,a13:f64):Record1723|null{const r=new Record1723();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4455(a:Array<Record1723|null>,i:f64):Record1723|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4462(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4466(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4469():Record1688{const r=new Record1688();return r;}

export function drawNative(time:f64):void{const o=new Record1102();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_873(canvas,time%2.4,o);scene_draw_875(canvas,time%2.4,o);}
