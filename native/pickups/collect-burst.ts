// Native port of pickups/collect-burst; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1448{v_length:f64=NaN;}
class Record2368{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record961{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2919{v_length:f64=NaN;}
class Record2958{v_x:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_sp:f64=NaN;v_turn:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_size:f64=NaN;v_tr:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_c:f64=NaN;v_ph:f64=NaN;}
class Record3038{v_length:f64=NaN;}
class Record3044{v_x:f64=NaN;v_y:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_d:f64=NaN;v_w:f64=NaN;}
class Record3094{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1582|null>=changetype<Array<Record1582|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1547=$object3937()){(this.v_list = []);
(this.v_ground = ($nullish3938=support_opts_622.v_ground,($nullish3938==null?(support_fn625):$nullish3938)));}
add(support_b_632:Record1582|null=null):void{let support_life_634:f64=($nullish3920=support_b_632!.v_life,(isNaN($nullish3920)?1.0:$nullish3920));
this.v_list.push($object3921(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1582|null=$get3923(this.v_list,support_i_646);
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
if(($logical3925=($logical3924=(support_b_648!.v_g <= f64(0.0)),$logical3924?true:(support_b_648!.v_y < f64(support_floor_650))),$logical3925?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical3926=(support_b_648!.v_bounce > f64(0.0)),$logical3926?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items3927=this.v_list;for(let $i3928:i32=0;$i3928<$items3927.length;$i3928++){let support_b_660:Record1582|null=$items3927[$i3928];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array3930(((($nullish3931=support_b_660!.v_ramp,($nullish3931==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3931))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get3932(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get3933(support_R_670,(f64(support_n_672) - f64(1.0))):$get3934(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get3935(support_R_670,(f64(support_n_672) - f64(3.0))):$get3936(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1525{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1537{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1582{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1547{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3829:bool=false;
let $logical3838:f64=NaN;
let $logical3839:f64=NaN;
let $logical3858:bool=false;
let $nullish3866:f64=NaN;
let $nullish3867:f64=NaN;
let $logical3868:bool=false;
let $logical3869:bool=false;
let $logical3870:bool=false;
let $logical3871:bool=false;
let $logical3873:bool=false;
let $logical3875:bool=false;
let $logical3876:bool=false;
let $logical3877:bool=false;
let $logical3900:bool=false;
let $logical3905:bool=false;
let $logical3908:bool=false;
let $logical3917:bool=false;
let $nullish3920:f64=NaN;
let $logical3924:bool=false;
let $logical3925:bool=false;
let $logical3926:bool=false;
let $nullish3929:Array<f64>=changetype<Array<f64>>(0);
let $nullish3931:Array<f64>=changetype<Array<f64>>(0);
let $nullish3938:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_k_938:f64=NaN;
let scene_k_907:f64=NaN;
let scene_p_905:Writer=changetype<Writer>(0);
let scene_t_894:f64=NaN;
let scene_motes_889:Array<Record3044>=changetype<Array<Record3044>>(0);
let scene_stars_876:Array<Record2958>=changetype<Array<Record2958>>(0);
let scene_lights_874:Lights=changetype<Lights>(0);
let scene_R_872:Rng=changetype<Rng>(0);
let scene_C_870:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical3829=(numbers_t_412 <= f64(numbers_t0_413)),$logical3829?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3830((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object3831()):Array<Array<f64>|null>{const $bind3832:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind3832.v_jag)?0.22:$bind3832.v_jag);let shape_depth_482:f64=(isNaN($bind3832.v_depth)?5.0:$bind3832.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get3833(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind3835:Array<f64>|null=$get3834(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind3835![0];let shape_ay_495:f64=$bind3835![1];const $bind3837:Array<f64>|null=$get3836(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind3837![0];let shape_by_500:f64=$bind3837![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push3841(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical3838=shape_L_506,truth($logical3838)?$logical3838:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical3839=shape_L_506,truth($logical3839)?$logical3839:1.0)))))) * f64(shape_off_508))))],$get3840(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object3842()):Array<Array<Array<f64>|null>>{const $bind3843:Record511=$arg2;let shape_count_518:f64=(isNaN($bind3843.v_count)?3.0:$bind3843.v_count);let shape_len_520:f64=(isNaN($bind3843.v_len)?20.0:$bind3843.v_len);let shape_jag_522:f64=(isNaN($bind3843.v_jag)?0.3:$bind3843.v_jag);let shape_spread_524:f64=(isNaN($bind3843.v_spread)?0.9:$bind3843.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind3845:Array<f64>|null=$get3844(shape_path_516,shape_i_530);let shape_x_533:f64=$bind3845![0];let shape_y_535:f64=$bind3845![1];const $bind3847:Array<f64>|null=$get3846(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind3847![0];let shape_py_540:f64=$bind3847![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object3848(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from3853(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array3855((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get3856(support_R_704,(f64(support_n_706) - f64(2.0))):$get3857(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical3858=(support_r_736 <= f64(0.0)),$logical3858?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array3859((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get3860(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get3861(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get3862(support_R_747,(f64(support_n_749) - f64(3.0))):$get3863(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2368=$object3864()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array3865((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish3866=support_opts_783.v_a,(isNaN($nullish3866)?1.0:$nullish3866));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish3867=support_opts_783.v_glint,(isNaN($nullish3867)?-(1.0):$nullish3867));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical3871=($logical3869=($logical3868=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical3868?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical3869?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical3871?true:(($logical3870=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical3870?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get3872(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical3873=(support_glint_802 >= f64(0.0)),$logical3873?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get3874(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical3876=($logical3875=(support_u_813 >= f64(0.0)),$logical3875?(support_u_813 <= f64(1.0)):false),$logical3876?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_glint_833(shared_p_843:Writer=changetype<Writer>(0),shared_x_844:f64=NaN,shared_y_845:f64=NaN,shared_arm_846:f64=NaN,shared_c_847:f64=NaN,shared_k_848:f64=0.4,shared_tip_849:f64=scale(shared_c_847,0.8)):void{let shared_n_851:f64=round(shared_arm_846);let shared_X_853:f64=Math.floor(shared_x_844);let shared_Y_855:f64=Math.floor(shared_y_845);
if((shared_n_851 < f64(0.0)))return;
{let shared_d_857:f64=1.0;for(;(shared_d_857 <= f64(shared_n_851));shared_d_857++){let shared_cc_859:f64=(($logical3877=(shared_d_857 == shared_n_851),$logical3877?(shared_n_851 > f64(1.0)):false)?shared_tip_849:shared_c_847);
(((shared_p_843.px((f64(shared_X_853) + f64(shared_d_857)),shared_Y_855,shared_cc_859) , shared_p_843.px((f64(shared_X_853) - f64(shared_d_857)),shared_Y_855,shared_cc_859)) , shared_p_843.px(shared_X_853,(f64(shared_Y_855) + f64(shared_d_857)),shared_cc_859)) , shared_p_843.px(shared_X_853,(f64(shared_Y_855) - f64(shared_d_857)),shared_cc_859));}}
shared_p_843.px(shared_X_853,shared_Y_855,((shared_n_851 > f64(0.0))?WHITE:shared_c_847));
shared_p_843.glow((f64(shared_X_853) + f64(0.5)),(f64(shared_Y_855) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_851) * f64(2.5)))),shared_c_847,shared_k_848);}
function scene_create_861(scene_o_868:Record961=changetype<Record961>(0)):Record3094{scene_C_870=fit(scene_o_868.v_palette,8.0);scene_R_872=new Rng(scene_o_868.v_seed);scene_lights_874=new Lights();
scene_lights_874.add(0.0,scene_CY_863,36.0,$get3878(scene_C_870,5.0),0.85,0.32);
scene_lights_874.add(0.0,scene_CY_863,14.0,WHITE,0.75,0.08);
scene_stars_876=$from3881(14.0,scene_fn881);
scene_motes_889=$from3884(7.0,scene_fn892);
scene_t_894=0.0;
return $object3885(scene_fn898,scene_fn904);
return changetype<Record3094>(0);}
function scene_fn881(scene___882:f64=NaN,scene_i_883:f64=NaN):Record2958{let scene_a_885:f64=(f64((f64(((f64(scene_i_883) / f64(14.0)))) * f64(TAU))) + f64(scene_R_872.range(-(0.2),0.2)));let scene_sp_887:f64=(f64(scene_R_872.range(145.0,225.0)) * f64(((((f64(scene_i_883) % f64(3.0)) == 0.0)?1.12:0.85))));
return $object3886(0.0,scene_CY_863,scene_a_885,scene_sp_887,(f64(((truth((f64(scene_i_883) % f64(2.0)))?1.0:-(1.0)))) * f64(scene_R_872.range(2.5,5.0))),scene_R_872.range(0.75,1.15),0.0,(((f64(scene_i_883) % f64(3.0)) == 0.0)?2.6:scene_R_872.range(1.2,2.0)),[],(((f64(scene_i_883) % f64(4.0)) == 0.0)?WHITE:(truth((f64(scene_i_883) % f64(2.0)))?$get3887(scene_C_870,6.0):$get3888(scene_C_870,5.0))),scene_R_872.range(0.0,TAU));
return changetype<Record2958>(0);}
function scene_fn892():Record3044{return ($object3889(scene_R_872.range(-(8.0),8.0),(f64(scene_CY_863) + f64(scene_R_872.range(-(4.0),6.0))),-(scene_R_872.range(12.0,30.0)),scene_R_872.range(0.5,0.9),scene_R_872.range(0.05,0.25),scene_R_872.range(0.0,TAU)));
return changetype<Record3044>(0);}
function scene_fn898(scene_dt_899:f64=NaN):void{(scene_t_894 += scene_dt_899);
{const $items3890=scene_stars_876;for(let $i3891:i32=0;$i3891<$items3890.length;$i3891++){let scene_s_901:Record2958=$items3890[$i3891];{if((scene_s_901.v_age > f64(scene_s_901.v_life)))continue;
(scene_s_901.v_age += scene_dt_899);
scene_s_901.v_tr.unshift([scene_s_901.v_x,scene_s_901.v_y]);
if((scene_s_901.v_tr.length > f64(4.0)))scene_s_901.v_tr.pop();
(scene_s_901.v_a += (f64((f64(scene_s_901.v_turn) * f64(scene_dt_899))) * f64(Math.max(0.0,(f64(1.0) - f64((f64(scene_s_901.v_age) * f64(1.5))))))));
(scene_s_901.v_sp -= (f64((f64(scene_s_901.v_sp) * f64(4.3))) * f64(scene_dt_899)));
(scene_s_901.v_x += (f64((f64(cos(scene_s_901.v_a)) * f64(scene_s_901.v_sp))) * f64(scene_dt_899)));
(scene_s_901.v_y += (f64((f64((f64(sin(scene_s_901.v_a)) * f64(scene_s_901.v_sp))) * f64(scene_dt_899))) + f64((f64((f64(6.0) * f64(scene_s_901.v_age))) * f64(scene_dt_899)))));
if((scene_s_901.v_y > f64(-(2.0))))((((scene_s_901.v_y = -(2.0))) , ((scene_s_901.v_a = -(Math.abs(scene_s_901.v_a))))) , ((scene_s_901.v_sp *= 0.5)));}}}
scene_lights_874.update(scene_dt_899);}
function scene_fn904($arg0:Writer=changetype<Writer>(0)):void{scene_p_905=$arg0;if((scene_t_894 < f64(0.07)))scene_p_905.circle(0.0,scene_CY_863,(f64((f64(5.5) * f64(((f64(1.0) - f64((f64(scene_t_894) / f64(0.07)))))))) + f64(1.0)),WHITE);
if((scene_t_894 < f64(0.16))){scene_k_907=(f64(1.0) - f64((f64(scene_t_894) / f64(0.16))));let scene_L_909:f64=(f64((f64(26.0) * f64(ease_outCubic(Math.min(1.0,(f64((f64(scene_t_894) / f64(0.03))) + f64(0.4))))))) * f64(scene_k_907));
{const $items3894=[[1.0,0.0,1.0],[-(1.0),0.0,1.0],[0.0,1.0,0.6],[0.0,-(1.0),0.6]];for(let $i3895:i32=0;$i3895<$items3894.length;$i3895++){const $bind3896:Array<f64>=$items3894[$i3895];let scene_dx_912:f64=$bind3896[0];let scene_dy_914:f64=$bind3896[1];let scene_l_916:f64=$bind3896[2];scene_p_905.lineBoth(0.0,scene_CY_863,(f64((f64(scene_dx_912) * f64(scene_L_909))) * f64(scene_l_916)),(f64(scene_CY_863) + f64((f64((f64(scene_dy_914) * f64(scene_L_909))) * f64(scene_l_916)))),scene_fn920,scene_fn925);}}
scene_p_905.glow(0.0,scene_CY_863,(f64((f64(20.0) * f64(scene_k_907))) + f64(4.0)),$get3897(scene_C_870,5.0),(f64(0.6) * f64(scene_k_907)));}
let scene_u1_928:f64=(f64(scene_t_894) / f64(0.32));
if((scene_u1_928 < f64(1.0))){let scene_r_930:f64=(f64(3.0) + f64((f64(23.0) * f64(ease_outExpo(scene_u1_928)))));
scene_p_905.ring(0.0,scene_CY_863,scene_r_930,1.0,((scene_u1_928 < f64(0.3))?WHITE:$get3898(scene_C_870,6.0)),(f64(1.3) - f64((f64(scene_u1_928) * f64(1.2)))));
scene_p_905.glowRing(0.0,scene_CY_863,scene_r_930,4.0,$get3899(scene_C_870,5.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_u1_928))))));}
let scene_u2_932:f64=(f64(((f64(scene_t_894) - f64(0.04)))) / f64(0.5));
if(($logical3900=(scene_u2_932 > f64(0.0)),$logical3900?(scene_u2_932 < f64(1.0)):false)){let scene_r_934:f64=(f64(2.0) + f64((f64(16.0) * f64(ease_outCubic(scene_u2_932)))));
scene_p_905.ring(0.0,scene_CY_863,scene_r_934,Math.max(1.0,(f64(2.6) * f64(((f64(1.0) - f64(scene_u2_932)))))),$get3901(scene_C_870,5.0),(f64(1.0) - f64(scene_u2_932)));}
{const $items3902=scene_stars_876;for(let $i3903:i32=0;$i3903<$items3902.length;$i3903++){let scene_s_936:Record2958=$items3902[$i3903];{if((scene_s_936.v_age > f64(scene_s_936.v_life)))continue;
scene_k_938=(f64(1.0) - f64((f64(scene_s_936.v_age) / f64(scene_s_936.v_life))));let scene_tw_940:f64=(f64(0.65) + f64((f64(0.35) * f64(sin((f64((f64(scene_s_936.v_age) * f64(26.0))) + f64(scene_s_936.v_ph)))))));
$array3904((scene_s_936.v_tr)!,scene_fn945);
if(($logical3905=(scene_k_938 < f64(0.3)),$logical3905?(sin((f64((f64(scene_s_936.v_age) * f64(40.0))) + f64(scene_s_936.v_ph))) < f64(0.0)):false))continue;
shared_glint_833(scene_p_905,scene_s_936.v_x,scene_s_936.v_y,round((f64((f64(scene_s_936.v_size) * f64(scene_tw_940))) * f64(Math.min(1.0,(f64(scene_k_938) * f64(2.5)))))),scene_s_936.v_c,(f64(0.45) * f64(scene_k_938)));}}}
{const $items3906=scene_motes_889;for(let $i3907:i32=0;$i3907<$items3906.length;$i3907++){let scene_m_952:Record3044=$items3906[$i3907];{let scene_a_954:f64=(f64(scene_t_894) - f64(scene_m_952.v_d));
if(($logical3908=(scene_a_954 < f64(0.0)),$logical3908?true:(scene_a_954 > f64(scene_m_952.v_life))))continue;
let scene_k_956:f64=(f64(1.0) - f64((f64(scene_a_954) / f64(scene_m_952.v_life))));let scene_x_958:f64=(f64(scene_m_952.v_x) + f64((f64(sin((f64((f64(scene_a_954) * f64(6.0))) + f64(scene_m_952.v_w)))) * f64(1.5))));let scene_y_960:f64=(f64(scene_m_952.v_y) + f64((f64(scene_m_952.v_vy) * f64(scene_a_954))));
scene_p_905.dot(scene_x_958,scene_y_960,((scene_k_956 > f64(0.5))?$get3909(scene_C_870,6.0):$get3910(scene_C_870,5.0)),(f64(scene_k_956) * f64(1.5)));
scene_p_905.glow((f64(scene_x_958) + f64(0.5)),(f64(scene_y_960) + f64(0.5)),3.0,$get3911(scene_C_870,5.0),(f64(0.3) * f64(scene_k_956)));}}}
scene_lights_874.draw();}
function scene_fn920(scene_u_921:f64=NaN):f64{return (((scene_u_921 < f64(0.3))?WHITE:((scene_u_921 < f64(0.65))?$get3912(scene_C_870,6.0):$get3913(scene_C_870,5.0))));
return NaN;}
function scene_fn925(scene_u_926:f64=NaN):f64{return (f64((((scene_u_926 < f64(0.5))?1.0:(f64(((f64(1.0) - f64(scene_u_926)))) * f64(2.0))))) * f64(((f64(0.5) + f64(scene_k_907)))));
return NaN;}
function scene_fn945($arg0:Array<f64>=changetype<Array<f64>>(0),scene_i_950:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind3914:Array<f64>=$arg0;let scene_x_947:f64=$bind3914[0];let scene_y_949:f64=$bind3914[1];return ($logical3917=(scene_i_950 > f64(0.0)),$logical3917?scene_p_905.dot(scene_x_947,scene_y_949,((scene_i_950 < f64(2.0))?$get3915(scene_C_870,5.0):$get3916(scene_C_870,4.0)),(f64((f64(((f64(1.0) - f64((f64(scene_i_950) / f64(4.0)))))) * f64(scene_k_938))) * f64(1.4))):$logical3917);}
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
let support_PF_612:Record1525=$object3918(1.0,2.0,4.0);
let support_B_614:Record1537=$object3919(0.0,1.0,2.0);
let scene_CY_863:f64=-(30.0);
function $array3830(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3831():Record470{const r=new Record470();return r;}
function $get3833(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3834(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3836(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3840(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push3841(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3842():Record511{const r=new Record511();return r;}
function $get3844(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3846(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object3848(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3851(a0:f64):Record1448{const r=new Record1448();r.v_length=a0;return r;}
function $from3853(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3855(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3857(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3859(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3860(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3864():Record2368{const r=new Record2368();return r;}
function $array3865(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3874(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3879(a0:f64):Record2919{const r=new Record2919();r.v_length=a0;return r;}
function $from3881(n:f64,cb:((a0:f64,a1:f64)=>Record2958)):Array<Record2958>{const out=new Array<Record2958>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object3882(a0:f64):Record3038{const r=new Record3038();r.v_length=a0;return r;}
function $from3884(n:f64,cb:(()=>Record3044)):Array<Record3044>{const out=new Array<Record3044>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $object3885(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record3094{const r=new Record3094();r.v_update=a0;r.v_draw=a1;return r;}
function $get3887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3886(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Array<Array<f64>>,a9:f64,a10:f64):Record2958{const r=new Record2958();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_sp=a3;r.v_turn=a4;r.v_life=a5;r.v_age=a6;r.v_size=a7;r.v_tr=a8;r.v_c=a9;r.v_ph=a10;return r;}
function $object3889(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3044{const r=new Record3044();r.v_x=a0;r.v_y=a1;r.v_vy=a2;r.v_life=a3;r.v_d=a4;r.v_w=a5;return r;}
function $get3897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3898(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3899(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3904(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get3909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3910(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3911(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3918(a0:f64,a1:f64,a2:f64):Record1525{const r=new Record1525();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3919(a0:f64,a1:f64,a2:f64):Record1537{const r=new Record1537();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3921(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1582|null,a12:f64,a13:f64):Record1582|null{const r=new Record1582();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3923(a:Array<Record1582|null>,i:f64):Record1582|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array3930(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3934(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3937():Record1547{const r=new Record1547();return r;}
let savedFx:Record3094=changetype<Record3094>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record961();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_861(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
