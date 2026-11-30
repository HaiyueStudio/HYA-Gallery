// Native port of holy/sunburst; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1462{v_length:f64=NaN;}
class Record2382{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record973{v_palette:Array<f64>=changetype<Array<f64>>(0);v_rays:f64=NaN;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1596|null>=changetype<Array<Record1596|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1561=$object3745()){(this.v_list = []);
(this.v_ground = ($nullish3746=support_opts_622.v_ground,($nullish3746==null?(support_fn625):$nullish3746)));}
add(support_b_632:Record1596|null=null):void{let support_life_634:f64=($nullish3728=support_b_632!.v_life,(isNaN($nullish3728)?1.0:$nullish3728));
this.v_list.push($object3729(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1596|null=$get3731(this.v_list,support_i_646);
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
if(($logical3733=($logical3732=(support_b_648!.v_g <= f64(0.0)),$logical3732?true:(support_b_648!.v_y < f64(support_floor_650))),$logical3733?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical3734=(support_b_648!.v_bounce > f64(0.0)),$logical3734?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items3735=this.v_list;for(let $i3736:i32=0;$i3736<$items3735.length;$i3736++){let support_b_660:Record1596|null=$items3735[$i3736];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array3738(((($nullish3739=support_b_660!.v_ramp,($nullish3739==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3739))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get3740(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get3741(support_R_670,(f64(support_n_672) - f64(1.0))):$get3742(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get3743(support_R_670,(f64(support_n_672) - f64(3.0))):$get3744(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1539{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1551{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1596{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1561{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3658:bool=false;
let $logical3667:f64=NaN;
let $logical3668:f64=NaN;
let $logical3687:bool=false;
let $nullish3695:f64=NaN;
let $nullish3696:f64=NaN;
let $logical3697:bool=false;
let $logical3698:bool=false;
let $logical3699:bool=false;
let $logical3700:bool=false;
let $logical3702:bool=false;
let $logical3704:bool=false;
let $logical3705:bool=false;
let $logical3707:bool=false;
let $logical3708:bool=false;
let $logical3711:bool=false;
let $nullish3728:f64=NaN;
let $logical3732:bool=false;
let $logical3733:bool=false;
let $logical3734:bool=false;
let $nullish3737:Array<f64>=changetype<Array<f64>>(0);
let $nullish3739:Array<f64>=changetype<Array<f64>>(0);
let $nullish3746:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_T_907:f64=NaN;
let scene_C_903:Array<f64>=changetype<Array<f64>>(0);
let scene_t_900:f64=NaN;
let scene_p_899:Writer=changetype<Writer>(0);
let scene_sa_866:f64=NaN;
let scene_ca_864:f64=NaN;
let scene_k_862:f64=NaN;
let scene_w0_861:f64=NaN;
let scene_L_860:f64=NaN;
let scene_C_858:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical3658=(numbers_t_412 <= f64(numbers_t0_413)),$logical3658?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3659((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object3660()):Array<Array<f64>|null>{const $bind3661:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind3661.v_jag)?0.22:$bind3661.v_jag);let shape_depth_482:f64=(isNaN($bind3661.v_depth)?5.0:$bind3661.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get3662(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind3664:Array<f64>|null=$get3663(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind3664![0];let shape_ay_495:f64=$bind3664![1];const $bind3666:Array<f64>|null=$get3665(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind3666![0];let shape_by_500:f64=$bind3666![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push3670(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical3667=shape_L_506,truth($logical3667)?$logical3667:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical3668=shape_L_506,truth($logical3668)?$logical3668:1.0)))))) * f64(shape_off_508))))],$get3669(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object3671()):Array<Array<Array<f64>|null>>{const $bind3672:Record511=$arg2;let shape_count_518:f64=(isNaN($bind3672.v_count)?3.0:$bind3672.v_count);let shape_len_520:f64=(isNaN($bind3672.v_len)?20.0:$bind3672.v_len);let shape_jag_522:f64=(isNaN($bind3672.v_jag)?0.3:$bind3672.v_jag);let shape_spread_524:f64=(isNaN($bind3672.v_spread)?0.9:$bind3672.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind3674:Array<f64>|null=$get3673(shape_path_516,shape_i_530);let shape_x_533:f64=$bind3674![0];let shape_y_535:f64=$bind3674![1];const $bind3676:Array<f64>|null=$get3675(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind3676![0];let shape_py_540:f64=$bind3676![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object3677(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from3682(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array3684((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get3685(support_R_704,(f64(support_n_706) - f64(2.0))):$get3686(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical3687=(support_r_736 <= f64(0.0)),$logical3687?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array3688((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get3689(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get3690(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get3691(support_R_747,(f64(support_n_749) - f64(3.0))):$get3692(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2382=$object3693()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array3694((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish3695=support_opts_783.v_a,(isNaN($nullish3695)?1.0:$nullish3695));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish3696=support_opts_783.v_glint,(isNaN($nullish3696)?-(1.0):$nullish3696));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical3700=($logical3698=($logical3697=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical3697?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical3698?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical3700?true:(($logical3699=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical3699?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get3701(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical3702=(support_glint_802 >= f64(0.0)),$logical3702?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get3703(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical3705=($logical3704=(support_u_813 >= f64(0.0)),$logical3704?(support_u_813 <= f64(1.0)):false),$logical3705?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_fn847(scene_x_848:f64=NaN):f64{return (f64(scene_x_848) - f64(Math.floor(scene_x_848)));
return NaN;}
function scene_ray_833(scene_p_857:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_a_859:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_C_858=$arg1;scene_L_860=$arg3;scene_w0_861=$arg4;scene_k_862=$arg5;scene_ca_864=cos(scene_a_859);scene_sa_866=sin(scene_a_859);let scene_x1_868:f64=(f64(scene_ca_864) * f64(((f64(scene_R0_841) + f64(scene_L_860)))));let scene_y1_870:f64=(f64(scene_sa_866) * f64(((f64(scene_R0_841) + f64(scene_L_860)))));let scene_pad_872:f64=(f64(scene_w0_861) + f64(1.0));
scene_p_857.shade((f64(Math.min(0.0,scene_x1_868)) - f64(scene_pad_872)),(f64(Math.min(0.0,scene_y1_870)) - f64(scene_pad_872)),(f64(Math.max(0.0,scene_x1_868)) + f64(scene_pad_872)),(f64(Math.max(0.0,scene_y1_870)) + f64(scene_pad_872)),scene_fn878);
scene_p_857.glowLine((f64(scene_ca_864) * f64(scene_R0_841)),(f64(scene_sa_866) * f64(scene_R0_841)),(f64(scene_ca_864) * f64(((f64(scene_R0_841) + f64((f64(scene_L_860) * f64(0.8))))))),(f64(scene_sa_866) * f64(((f64(scene_R0_841) + f64((f64(scene_L_860) * f64(0.8))))))),5.0,$get3706(scene_C_858,5.0),(f64(0.16) * f64(scene_k_862)));}
function scene_fn878(scene_x_879:f64=NaN,scene_y_880:f64=NaN,scene_out_881:PaintValue=changetype<PaintValue>(0)):f64{let scene_along_883:f64=(f64((f64((f64(scene_x_879) * f64(scene_ca_864))) + f64((f64(scene_y_880) * f64(scene_sa_866))))) - f64(scene_R0_841));let scene_u_885:f64=(f64(scene_along_883) / f64(scene_L_860));
if(($logical3707=(scene_u_885 < f64(0.0)),$logical3707?true:(scene_u_885 > f64(1.0))))return NaN;
let scene_across_887:f64=Math.abs((f64((f64(-(scene_x_879)) * f64(scene_sa_866))) + f64((f64(scene_y_880) * f64(scene_ca_864)))));let scene_w_889:f64=(f64((f64(((f64(scene_w0_861) / f64(2.0)))) * f64(((f64(1.0) - f64((f64(scene_u_885) * f64(0.85)))))))) + f64(0.25));
if((scene_across_887 > f64(scene_w_889)))return NaN;
let scene_spine_891:bool=(scene_across_887 < f64(0.5));let scene_rim_893:bool=($logical3708=(scene_across_887 > f64((f64(scene_w_889) - f64(0.6)))),$logical3708?(scene_w_889 > f64(0.9)):false);
(scene_out_881.c = (scene_spine_891?(((scene_u_885 < f64(0.4))?WHITE:((scene_u_885 < f64(0.75))?$get3709(scene_C_858,6.0):$get3710(scene_C_858,5.0)))):(($logical3711=scene_rim_893,$logical3711?(scene_u_885 > f64(0.15)):false)?$get3712(scene_C_858,3.0):((scene_u_885 < f64(0.3))?$get3713(scene_C_858,6.0):((scene_u_885 < f64(0.62))?$get3714(scene_C_858,5.0):$get3715(scene_C_858,4.0))))));
(scene_out_881.a = ((scene_u_885 < f64(0.72))?scene_k_862:(f64((f64(scene_k_862) * f64(((f64(1.0) - f64((f64(((f64(scene_u_885) - f64(0.72)))) / f64(0.28)))))))) * f64(1.2))));
return NaN;}
function scene_draw_835($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_901:Record973=changetype<Record973>(0)):void{scene_p_899=$arg0;scene_t_900=$arg1;scene_C_903=fit(scene_o_901.v_palette,8.0);let scene_N_905:f64=(f64(scene_o_901.v_rays) * f64(2.0));scene_T_907=4.0;let scene_rot_909:f64=(f64(((f64(scene_t_900) / f64(scene_T_907)))) * f64(((f64(((f64(2.0) * f64(TAU)))) / f64(scene_N_905)))));
scene_p_899.glow(0.0,0.0,62.0,$get3716(scene_C_903,4.0),(f64(0.3) + f64((f64(0.06) * f64(sin((f64((f64(((f64(scene_t_900) / f64(scene_T_907)))) * f64(TAU))) * f64(2.0))))))));
{let scene_i_911:f64=0.0;for(;(scene_i_911 < f64(scene_N_905));scene_i_911++){let scene_a_913:f64=(f64(scene_rot_909) + f64((f64(((f64(((f64(scene_i_911) + f64(0.5)))) * f64(TAU)))) / f64(scene_N_905))));let scene_L_915:f64=(f64(14.0) + f64((f64(6.0) * f64(sin((f64((f64(scene_a_913) * f64(3.0))) + f64((f64(((f64(scene_t_900) / f64(scene_T_907)))) * f64(TAU)))))))));
scene_p_899.lineBoth((f64(cos(scene_a_913)) * f64(((f64(scene_R0_841) + f64(1.0))))),(f64(sin(scene_a_913)) * f64(((f64(scene_R0_841) + f64(1.0))))),(f64(cos(scene_a_913)) * f64(((f64(scene_R0_841) + f64(scene_L_915))))),(f64(sin(scene_a_913)) * f64(((f64(scene_R0_841) + f64(scene_L_915))))),scene_fn919,scene_fn924);}}
{let scene_i_927:f64=0.0;for(;(scene_i_927 < f64(scene_N_905));scene_i_927++){let scene_a_929:f64=(f64(scene_rot_909) + f64((f64(((f64(scene_i_927) * f64(TAU)))) / f64(scene_N_905))));let scene_long_931:bool=((f64(scene_i_927) % f64(2.0)) == 0.0);let scene_breathe_933:f64=(f64(0.86) + f64((f64(0.14) * f64(sin((f64((f64(scene_a_929) * f64(3.0))) - f64((f64((f64(((f64(scene_t_900) / f64(scene_T_907)))) * f64(TAU))) * f64(2.0)))))))));
let scene_L_935:f64=(f64(((scene_long_931?36.0:21.0))) * f64(scene_breathe_933));
scene_ray_833(scene_p_899,scene_C_903,scene_a_929,scene_L_935,(scene_long_931?4.0:2.6),1.0);
if(scene_long_931){let scene_g_937:f64=scene_frac_843((f64((f64(((f64(scene_t_900) / f64(scene_T_907)))) * f64(2.0))) + f64((f64(((f64(scene_a_929) * f64(3.0)))) / f64(TAU)))));let scene_r_939:f64=(f64(scene_R0_841) + f64((f64(scene_g_937) * f64(scene_L_935))));
if((scene_g_937 < f64(0.9))){scene_p_899.px((f64(cos(scene_a_929)) * f64(scene_r_939)),(f64(sin(scene_a_929)) * f64(scene_r_939)),WHITE);
scene_p_899.glow((f64(cos(scene_a_929)) * f64(scene_r_939)),(f64(sin(scene_a_929)) * f64(scene_r_939)),5.0,$get3717(scene_C_903,6.0),(f64(0.45) * f64(((f64(1.0) - f64(scene_g_937))))));}else sparkle(scene_p_899,(f64(cos(scene_a_929)) * f64(((f64(scene_R0_841) + f64(scene_L_935))))),(f64(sin(scene_a_929)) * f64(((f64(scene_R0_841) + f64(scene_L_935))))),(f64(1.0) + f64((f64(3.0) * f64(sin((f64(((f64(((f64(scene_g_937) - f64(0.9)))) / f64(0.1)))) * f64(Math.PI))))))),WHITE,$get3718(scene_C_903,6.0),0.5);}}}
scene_p_899.shade((f64(-(scene_RING_839)) - f64(2.0)),(f64(-(scene_RING_839)) - f64(2.0)),(f64(scene_RING_839) + f64(2.0)),(f64(scene_RING_839) + f64(2.0)),scene_fn945);
scene_p_899.glow(0.0,0.0,16.0,WHITE,0.28);
$cycle3719(scene_t_900,scene_T_907,10.0,scene_o_901.v_seed,scene_fn956,scene_fn963);}
function scene_fn919(scene_u_920:f64=NaN):f64{return (((scene_u_920 < f64(0.3))?$get3720(scene_C_903,6.0):$get3721(scene_C_903,5.0)));
return NaN;}
function scene_fn924(scene_u_925:f64=NaN):f64{return (f64(0.7) - f64((f64(scene_u_925) * f64(0.8))));
return NaN;}
function scene_fn945(scene_x_946:f64=NaN,scene_y_947:f64=NaN,scene_out_948:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_950:f64=hypot(scene_x_946,scene_y_947);
if((scene_d_950 > f64(scene_RING_839)))return NaN;
let scene_flick_952:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(atan2(scene_y_947,scene_x_946)) * f64(5.0))) + f64((f64((f64(((f64(scene_t_900) / f64(scene_T_907)))) * f64(TAU))) * f64(3.0)))))))));
(scene_out_948.c = ((scene_d_950 < f64(scene_CORE_837))?WHITE:((scene_d_950 < f64((f64(scene_CORE_837) + f64(1.5))))?(((scene_flick_952 > f64(0.6))?WHITE:$get3722(scene_C_903,6.0))):((scene_flick_952 > f64(0.5))?$get3723(scene_C_903,5.0):$get3724(scene_C_903,4.0)))));
return NaN;}
function scene_fn956(scene_g_957:Rng=changetype<Rng>(0)):f64{return scene_g_957.range(0.35,0.7);
return NaN;}
function scene_fn963(scene_age_964:f64=NaN,scene_life_965:f64=NaN,scene_R_966:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_a_968:f64=scene_R_966.range(0.0,TAU);let scene_d_970:f64=scene_R_966.range(16.0,44.0);let scene_k_972:f64=sin((f64(((f64(scene_age_964) / f64(scene_life_965)))) * f64(Math.PI)));
sparkle(scene_p_899,(f64(cos(scene_a_968)) * f64(scene_d_970)),(f64(sin(scene_a_968)) * f64(scene_d_970)),(f64(1.0) + f64((f64((f64(2.4) * f64(scene_k_972))) * f64(scene_R_966.range(0.5,1.0))))),WHITE,$get3725(scene_C_903,5.0),(f64(0.4) * f64(scene_k_972)));}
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
let support_PF_612:Record1539=$object3726(1.0,2.0,4.0);
let support_B_614:Record1551=$object3727(0.0,1.0,2.0);
let scene_CORE_837:f64=4.5;let scene_RING_839:f64=7.5;let scene_R0_841:f64=9.0;
let scene_frac_843:((a0:f64)=>f64)=scene_fn847;
function $array3659(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3660():Record470{const r=new Record470();return r;}
function $get3662(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3663(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3665(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3669(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push3670(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3671():Record511{const r=new Record511();return r;}
function $get3673(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3675(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object3677(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3680(a0:f64):Record1462{const r=new Record1462();r.v_length=a0;return r;}
function $from3682(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3684(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3685(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3686(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3688(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3689(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3690(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3691(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3692(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3693():Record2382{const r=new Record2382();return r;}
function $array3694(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3701(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3703(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3714(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3717(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle3719(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get3720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3725(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3726(a0:f64,a1:f64,a2:f64):Record1539{const r=new Record1539();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3727(a0:f64,a1:f64,a2:f64):Record1551{const r=new Record1551();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3729(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1596|null,a12:f64,a13:f64):Record1596|null{const r=new Record1596();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3731(a:Array<Record1596|null>,i:f64):Record1596|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array3738(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3745():Record1561{const r=new Record1561();return r;}

export function drawNative(time:f64):void{const o=new Record973();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_rays=PARAM[6];o.v_seed=PARAM[1];scene_draw_835(canvas,time%4,o);}
