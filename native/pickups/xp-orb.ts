// Native port of pickups/xp-orb; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1523{v_length:f64=NaN;}
class Record2443{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1036{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1657|null>=changetype<Array<Record1657|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1622=$object3907()){(this.v_list = []);
(this.v_ground = ($nullish3908=support_opts_622.v_ground,($nullish3908==null?(support_fn625):$nullish3908)));}
add(support_b_632:Record1657|null=null):void{let support_life_634:f64=($nullish3890=support_b_632!.v_life,(isNaN($nullish3890)?1.0:$nullish3890));
this.v_list.push($object3891(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1657|null=$get3893(this.v_list,support_i_646);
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
if(($logical3895=($logical3894=(support_b_648!.v_g <= f64(0.0)),$logical3894?true:(support_b_648!.v_y < f64(support_floor_650))),$logical3895?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical3896=(support_b_648!.v_bounce > f64(0.0)),$logical3896?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items3897=this.v_list;for(let $i3898:i32=0;$i3898<$items3897.length;$i3898++){let support_b_660:Record1657|null=$items3897[$i3898];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array3900(((($nullish3901=support_b_660!.v_ramp,($nullish3901==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3901))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get3902(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get3903(support_R_670,(f64(support_n_672) - f64(1.0))):$get3904(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get3905(support_R_670,(f64(support_n_672) - f64(3.0))):$get3906(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1600{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1612{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1657{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1622{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3815:bool=false;
let $logical3824:f64=NaN;
let $logical3825:f64=NaN;
let $logical3844:bool=false;
let $nullish3852:f64=NaN;
let $nullish3853:f64=NaN;
let $logical3854:bool=false;
let $logical3855:bool=false;
let $logical3856:bool=false;
let $logical3857:bool=false;
let $logical3859:bool=false;
let $logical3861:bool=false;
let $logical3862:bool=false;
let $logical3863:bool=false;
let $logical3864:bool=false;
let $logical3865:bool=false;
let $logical3870:bool=false;
let $nullish3890:f64=NaN;
let $logical3894:bool=false;
let $logical3895:bool=false;
let $logical3896:bool=false;
let $nullish3899:Array<f64>=changetype<Array<f64>>(0);
let $nullish3901:Array<f64>=changetype<Array<f64>>(0);
let $nullish3908:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_C_991:Array<f64>=changetype<Array<f64>>(0);
let scene_C_949:Array<f64>=changetype<Array<f64>>(0);
let scene_t_946:f64=NaN;
let scene_p_945:Writer=changetype<Writer>(0);
let shared_k_899:f64=NaN;
let shared_c_898:f64=NaN;
let shared_ry_897:f64=NaN;
let shared_rx_896:f64=NaN;
let shared_y_895:f64=NaN;
let shared_x_894:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical3815=(numbers_t_412 <= f64(numbers_t0_413)),$logical3815?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3816((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object3817()):Array<Array<f64>|null>{const $bind3818:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind3818.v_jag)?0.22:$bind3818.v_jag);let shape_depth_482:f64=(isNaN($bind3818.v_depth)?5.0:$bind3818.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get3819(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind3821:Array<f64>|null=$get3820(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind3821![0];let shape_ay_495:f64=$bind3821![1];const $bind3823:Array<f64>|null=$get3822(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind3823![0];let shape_by_500:f64=$bind3823![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push3827(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical3824=shape_L_506,truth($logical3824)?$logical3824:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical3825=shape_L_506,truth($logical3825)?$logical3825:1.0)))))) * f64(shape_off_508))))],$get3826(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object3828()):Array<Array<Array<f64>|null>>{const $bind3829:Record511=$arg2;let shape_count_518:f64=(isNaN($bind3829.v_count)?3.0:$bind3829.v_count);let shape_len_520:f64=(isNaN($bind3829.v_len)?20.0:$bind3829.v_len);let shape_jag_522:f64=(isNaN($bind3829.v_jag)?0.3:$bind3829.v_jag);let shape_spread_524:f64=(isNaN($bind3829.v_spread)?0.9:$bind3829.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind3831:Array<f64>|null=$get3830(shape_path_516,shape_i_530);let shape_x_533:f64=$bind3831![0];let shape_y_535:f64=$bind3831![1];const $bind3833:Array<f64>|null=$get3832(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind3833![0];let shape_py_540:f64=$bind3833![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object3834(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from3839(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array3841((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get3842(support_R_704,(f64(support_n_706) - f64(2.0))):$get3843(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical3844=(support_r_736 <= f64(0.0)),$logical3844?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array3845((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get3846(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get3847(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get3848(support_R_747,(f64(support_n_749) - f64(3.0))):$get3849(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2443=$object3850()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array3851((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish3852=support_opts_783.v_a,(isNaN($nullish3852)?1.0:$nullish3852));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish3853=support_opts_783.v_glint,(isNaN($nullish3853)?-(1.0):$nullish3853));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical3857=($logical3855=($logical3854=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical3854?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical3855?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical3857?true:(($logical3856=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical3856?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get3858(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical3859=(support_glint_802 >= f64(0.0)),$logical3859?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get3860(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical3862=($logical3861=(support_u_813 >= f64(0.0)),$logical3861?(support_u_813 <= f64(1.0)):false),$logical3862?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_847:Writer=changetype<Writer>(0),shared_x_848:f64=NaN,shared_rx_849:f64=NaN,shared_k_850:f64=1.0,shared_y_851:f64=0.0):void{if(($logical3863=(shared_rx_849 < f64(0.8)),$logical3863?true:(shared_k_850 <= f64(0.0))))return;
{let shared_i_853:f64=Math.floor((f64(shared_x_848) - f64(shared_rx_849)));for(;(shared_i_853 <= f64(Math.ceil((f64(shared_x_848) + f64(shared_rx_849)))));shared_i_853++){let shared_u_855:f64=(f64(Math.abs((f64((f64(shared_i_853) + f64(0.5))) - f64(shared_x_848)))) / f64(shared_rx_849));
if((shared_u_855 > f64(1.0)))continue;
let shared_a_857:f64=(f64(shared_k_850) * f64(((f64(1.0) - f64((f64(shared_u_855) * f64(shared_u_855)))))));
shared_p_847.dot(shared_i_853,shared_y_851,shared_INK_839,(f64(shared_a_857) * f64(1.1)));
if((shared_u_855 < f64(0.6)))shared_p_847.dot(shared_i_853,(f64(shared_y_851) + f64(1.0)),shared_INK_839,(f64(shared_a_857) * f64(0.6)));}}}
function shared_glint_835(shared_p_867:Writer=changetype<Writer>(0),shared_x_868:f64=NaN,shared_y_869:f64=NaN,shared_arm_870:f64=NaN,shared_c_871:f64=NaN,shared_k_872:f64=0.4,shared_tip_873:f64=scale(shared_c_871,0.8)):void{let shared_n_875:f64=round(shared_arm_870);let shared_X_877:f64=Math.floor(shared_x_868);let shared_Y_879:f64=Math.floor(shared_y_869);
if((shared_n_875 < f64(0.0)))return;
{let shared_d_881:f64=1.0;for(;(shared_d_881 <= f64(shared_n_875));shared_d_881++){let shared_cc_883:f64=(($logical3864=(shared_d_881 == shared_n_875),$logical3864?(shared_n_875 > f64(1.0)):false)?shared_tip_873:shared_c_871);
(((shared_p_867.px((f64(shared_X_877) + f64(shared_d_881)),shared_Y_879,shared_cc_883) , shared_p_867.px((f64(shared_X_877) - f64(shared_d_881)),shared_Y_879,shared_cc_883)) , shared_p_867.px(shared_X_877,(f64(shared_Y_879) + f64(shared_d_881)),shared_cc_883)) , shared_p_867.px(shared_X_877,(f64(shared_Y_879) - f64(shared_d_881)),shared_cc_883));}}
shared_p_867.px(shared_X_877,shared_Y_879,((shared_n_875 > f64(0.0))?WHITE:shared_c_871));
shared_p_867.glow((f64(shared_X_877) + f64(0.5)),(f64(shared_Y_879) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_875) * f64(2.5)))),shared_c_871,shared_k_872);}
function shared_pool_837(shared_p_893:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{shared_x_894=$arg1;shared_y_895=$arg2;shared_rx_896=$arg3;shared_ry_897=$arg4;shared_c_898=$arg5;shared_k_899=$arg6;if(($logical3865=(shared_k_899 <= f64(0.004)),$logical3865?true:(shared_rx_896 < f64(1.0))))return;
shared_p_893.shade((f64(shared_x_894) - f64(shared_rx_896)),(f64(shared_y_895) - f64(shared_ry_897)),(f64(shared_x_894) + f64(shared_rx_896)),(f64(shared_y_895) + f64(shared_ry_897)),shared_fn905);}
function shared_fn905(shared_px_906:f64=NaN,shared_py_907:f64=NaN,shared_out_908:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_910:f64=(f64(((f64(shared_px_906) - f64(shared_x_894)))) / f64(shared_rx_896));let shared_dy_912:f64=(f64(((f64(shared_py_907) - f64(shared_y_895)))) / f64(shared_ry_897));let shared_d_914:f64=(f64((f64(shared_dx_910) * f64(shared_dx_910))) + f64((f64(shared_dy_912) * f64(shared_dy_912))));
if((shared_d_914 >= f64(1.0)))return NaN;
let shared_f_916:f64=(f64(1.0) - f64(Math.sqrt(shared_d_914)));
(shared_out_908.l = shared_c_898);
(shared_out_908.k = (f64((f64(shared_f_916) * f64(shared_f_916))) * f64(shared_k_899)));
return NaN;}
function scene_fn936(scene_t_937:f64=NaN):Array<f64>{let scene_a_939:f64=(f64(((f64(scene_t_937) / f64(1.8)))) * f64(TAU));
return [(f64(scene_A_922) * f64(sin(scene_a_939))),(f64((f64(-(scene_HOVER_926)) + f64((f64((f64(scene_B_924) * f64(sin(scene_a_939)))) * f64(cos(scene_a_939)))))) - f64((f64(1.2) * f64(cos((f64(scene_a_939) * f64(2.0)))))))];
return changetype<Array<f64>>(0);}
function scene_drawBack_918($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_947:Record1036=changetype<Record1036>(0)):void{scene_p_945=$arg0;scene_t_946=$arg1;scene_C_949=fit(scene_o_947.v_palette,8.0);const $bind3866:Array<f64>=scene_at_932(scene_t_946);let scene_x_952:f64=$bind3866[0];let scene_y_954:f64=$bind3866[1];
shared_blobShadow_833(scene_p_945,scene_x_952,3.5,0.55);
shared_pool_837(scene_p_945,scene_x_952,0.5,14.0,3.0,$get3867(scene_C_949,5.0),0.3);
$cycle3868(scene_t_946,1.8,16.0,scene_o_947.v_seed,scene_fn958,scene_fn965);}
function scene_fn958(scene_g_959:Rng=changetype<Rng>(0)):f64{return scene_g_959.range(0.35,0.7);
return NaN;}
function scene_fn965(scene_age_966:f64=NaN,scene_life_967:f64=NaN,scene_r_968:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{const $bind3869:Array<f64>=scene_at_932((f64(scene_t_946) - f64(scene_age_966)));let scene_fx_971:f64=$bind3869[0];let scene_fy_973:f64=$bind3869[1];let scene_k_975:f64=(f64(1.0) - f64((f64(scene_age_966) / f64(scene_life_967))));let scene_tw_977:f64=sin((f64((f64(scene_age_966) * f64(scene_r_968.range(20.0,30.0)))) + f64(scene_r_968.range(0.0,TAU))));
let scene_x2_979:f64=(f64((f64(scene_fx_971) + f64(scene_r_968.range(-(2.0),2.0)))) + f64((f64(scene_age_966) * f64(scene_r_968.range(-(6.0),6.0)))));let scene_y2_981:f64=(f64((f64(scene_fy_973) + f64(scene_r_968.range(-(2.0),2.0)))) + f64((f64(scene_age_966) * f64(scene_r_968.range(4.0,10.0)))));
if(((f64(scene_tw_977) * f64(scene_k_975)) > f64(-(0.2))))scene_p_945.px(scene_x2_979,scene_y2_981,(($logical3870=(scene_tw_977 > f64(0.6)),$logical3870?(scene_k_975 > f64(0.5)):false)?WHITE:((scene_k_975 > f64(0.5))?$get3871(scene_C_949,6.0):$get3872(scene_C_949,5.0))));
scene_p_945.glow((f64(scene_x2_979) + f64(0.5)),(f64(scene_y2_981) + f64(0.5)),3.0,$get3873(scene_C_949,5.0),(f64(0.3) * f64(scene_k_975)));}
function scene_draw_920(scene_p_987:Writer=changetype<Writer>(0),scene_t_988:f64=NaN,scene_o_989:Record1036=changetype<Record1036>(0)):void{scene_C_991=fit(scene_o_989.v_palette,8.0);const $bind3874:Array<f64>=scene_at_932(scene_t_988);let scene_x_994:f64=$bind3874[0];let scene_y_996:f64=$bind3874[1];let scene_beat_998:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(((f64(scene_t_988) / f64(1.8)))) * f64(TAU))) * f64(3.0)))))));
let scene_n_1000:f64=60.0;
{let scene_i_1002:f64=scene_n_1000;for(;(scene_i_1002 >= f64(1.0));scene_i_1002--){let scene_u_1004:f64=(f64(scene_i_1002) / f64(scene_n_1000));const $bind3875:Array<f64>=scene_at_932((f64(scene_t_988) - f64((f64(scene_u_1004) * f64(scene_TAIL_928)))));let scene_tx_1007:f64=$bind3875[0];let scene_ty_1009:f64=$bind3875[1];let scene_r_1011:f64=(f64(3.1) * f64(pow((f64(1.0) - f64(scene_u_1004)),1.1)));
let scene_c_1013:f64=((scene_u_1004 < f64(0.25))?$get3876(scene_C_991,5.0):((scene_u_1004 < f64(0.55))?$get3877(scene_C_991,4.0):$get3878(scene_C_991,3.0)));
if((scene_r_1011 > f64(0.6)))scene_p_987.circle(scene_tx_1007,scene_ty_1009,scene_r_1011,scene_c_1013,((scene_u_1004 < f64(0.7))?1.0:(f64(((f64(1.0) - f64(scene_u_1004)))) * f64(3.3))));else scene_p_987.dot(scene_tx_1007,scene_ty_1009,scene_c_1013,(f64(((f64(1.0) - f64(scene_u_1004)))) * f64(3.0)));
if(((f64(scene_i_1002) % f64(6.0)) == 0.0))scene_p_987.glow(scene_tx_1007,scene_ty_1009,(f64((f64(7.0) * f64(((f64(1.0) - f64(scene_u_1004)))))) + f64(2.0)),$get3879(scene_C_991,5.0),(f64(0.24) * f64(((f64(1.0) - f64(scene_u_1004))))));}}
{let scene_i_1015:f64=Math.floor((f64(scene_n_1000) * f64(0.6)));for(;(scene_i_1015 >= f64(1.0));scene_i_1015--){let scene_u_1017:f64=(f64(scene_i_1015) / f64(scene_n_1000));const $bind3880:Array<f64>=scene_at_932((f64(scene_t_988) - f64((f64(scene_u_1017) * f64(scene_TAIL_928)))));let scene_tx_1020:f64=$bind3880[0];let scene_ty_1022:f64=$bind3880[1];
scene_p_987.dot(scene_tx_1020,scene_ty_1022,((scene_u_1017 < f64(0.2))?WHITE:$get3881(scene_C_991,6.0)),(f64(((f64(0.6) - f64(scene_u_1017)))) * f64(4.0)));}}
let scene_X_1024:f64=round(scene_x_994);let scene_Y_1026:f64=round(scene_y_996);
scene_p_987.circle(scene_X_1024,scene_Y_1026,4.4,scene_INK_930);
scene_p_987.circleColor(scene_X_1024,scene_Y_1026,3.6,scene_fn1031);
(scene_p_987.px((f64(scene_X_1024) - f64(2.0)),(f64(scene_Y_1026) - f64(2.0)),WHITE) , scene_p_987.px((f64(scene_X_1024) - f64(1.0)),(f64(scene_Y_1026) - f64(2.0)),$get3882(scene_C_991,7.0)));
scene_p_987.glow(scene_x_994,scene_y_996,(f64(16.0) + f64((f64(3.0) * f64(scene_beat_998)))),$get3883(scene_C_991,5.0),(f64(0.36) + f64((f64(0.14) * f64(scene_beat_998)))));
let scene_g_1035:f64=(f64(((f64(((f64(scene_t_988) / f64(1.8)))) * f64(3.0)))) % f64(1.0));
if((scene_g_1035 < f64(0.12)))shared_glint_835(scene_p_987,(f64(scene_X_1024) - f64(2.0)),(f64(scene_Y_1026) - f64(2.0)),(f64(2.4) * f64(sin((f64(((f64(scene_g_1035) / f64(0.12)))) * f64(Math.PI))))),WHITE,0.4);}
function scene_fn1031(scene_d_1032:f64=NaN,scene_a_1033:f64=NaN):f64{return (((scene_d_1032 > f64(0.72))?(((cos((f64(scene_a_1033) + f64(2.4))) > f64(0.3))?$get3884(scene_C_991,5.0):$get3885(scene_C_991,3.0))):((scene_d_1032 > f64(0.4))?(((cos((f64(scene_a_1033) + f64(2.4))) > f64(-(0.2)))?$get3886(scene_C_991,6.0):$get3887(scene_C_991,5.0))):WHITE)));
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
let support_PF_612:Record1600=$object3888(1.0,2.0,4.0);
let support_B_614:Record1612=$object3889(0.0,1.0,2.0);
let shared_INK_839:f64=hex(-15464437.0);
let scene_A_922:f64=16.0;let scene_B_924:f64=9.0;let scene_HOVER_926:f64=20.0;let scene_TAIL_928:f64=0.48;let scene_INK_930:f64=hex(-16378870.0);
let scene_at_932:((a0:f64)=>Array<f64>)=scene_fn936;
function $array3816(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3817():Record470{const r=new Record470();return r;}
function $get3819(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3820(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3822(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3826(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push3827(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3828():Record511{const r=new Record511();return r;}
function $get3830(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3832(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object3834(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3837(a0:f64):Record1523{const r=new Record1523();r.v_length=a0;return r;}
function $from3839(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3841(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3845(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3850():Record2443{const r=new Record2443();return r;}
function $array3851(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3860(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3867(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle3868(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get3871(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3876(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3877(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3882(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3883(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3888(a0:f64,a1:f64,a2:f64):Record1600{const r=new Record1600();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3889(a0:f64,a1:f64,a2:f64):Record1612{const r=new Record1612();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3891(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1657|null,a12:f64,a13:f64):Record1657|null{const r=new Record1657();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3893(a:Array<Record1657|null>,i:f64):Record1657|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array3900(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3905(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3907():Record1622{const r=new Record1622();return r;}

export function drawNative(time:f64):void{const o=new Record1036();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_918(canvas,time%1.8,o);scene_draw_920(canvas,time%1.8,o);}
