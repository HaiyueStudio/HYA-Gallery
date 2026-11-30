// Native port of holy/halo; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1439{v_length:f64=NaN;}
class Record2359{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record951{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1573|null>=changetype<Array<Record1573|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1538=$object3606()){(this.v_list = []);
(this.v_ground = ($nullish3607=support_opts_622.v_ground,($nullish3607==null?(support_fn625):$nullish3607)));}
add(support_b_632:Record1573|null=null):void{let support_life_634:f64=($nullish3589=support_b_632!.v_life,(isNaN($nullish3589)?1.0:$nullish3589));
this.v_list.push($object3590(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1573|null=$get3592(this.v_list,support_i_646);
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
if(($logical3594=($logical3593=(support_b_648!.v_g <= f64(0.0)),$logical3593?true:(support_b_648!.v_y < f64(support_floor_650))),$logical3594?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical3595=(support_b_648!.v_bounce > f64(0.0)),$logical3595?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items3596=this.v_list;for(let $i3597:i32=0;$i3597<$items3596.length;$i3597++){let support_b_660:Record1573|null=$items3596[$i3597];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array3599(((($nullish3600=support_b_660!.v_ramp,($nullish3600==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish3600))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get3601(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get3602(support_R_670,(f64(support_n_672) - f64(1.0))):$get3603(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get3604(support_R_670,(f64(support_n_672) - f64(3.0))):$get3605(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1516{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1528{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1573{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1538{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical3518:bool=false;
let $logical3527:f64=NaN;
let $logical3528:f64=NaN;
let $logical3547:bool=false;
let $nullish3555:f64=NaN;
let $nullish3556:f64=NaN;
let $logical3557:bool=false;
let $logical3558:bool=false;
let $logical3559:bool=false;
let $logical3560:bool=false;
let $logical3562:bool=false;
let $logical3564:bool=false;
let $logical3565:bool=false;
let $logical3567:bool=false;
let $logical3570:f64=NaN;
let $nullish3589:f64=NaN;
let $logical3593:bool=false;
let $logical3594:bool=false;
let $logical3595:bool=false;
let $nullish3598:Array<f64>=changetype<Array<f64>>(0);
let $nullish3600:Array<f64>=changetype<Array<f64>>(0);
let $nullish3607:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_y0_866:f64=NaN;
let scene_C_858:Array<f64>=changetype<Array<f64>>(0);
let scene_p_854:Writer=changetype<Writer>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical3518=(numbers_t_412 <= f64(numbers_t0_413)),$logical3518?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array3519((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object3520()):Array<Array<f64>|null>{const $bind3521:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind3521.v_jag)?0.22:$bind3521.v_jag);let shape_depth_482:f64=(isNaN($bind3521.v_depth)?5.0:$bind3521.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get3522(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind3524:Array<f64>|null=$get3523(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind3524![0];let shape_ay_495:f64=$bind3524![1];const $bind3526:Array<f64>|null=$get3525(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind3526![0];let shape_by_500:f64=$bind3526![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push3530(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical3527=shape_L_506,truth($logical3527)?$logical3527:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical3528=shape_L_506,truth($logical3528)?$logical3528:1.0)))))) * f64(shape_off_508))))],$get3529(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object3531()):Array<Array<Array<f64>|null>>{const $bind3532:Record511=$arg2;let shape_count_518:f64=(isNaN($bind3532.v_count)?3.0:$bind3532.v_count);let shape_len_520:f64=(isNaN($bind3532.v_len)?20.0:$bind3532.v_len);let shape_jag_522:f64=(isNaN($bind3532.v_jag)?0.3:$bind3532.v_jag);let shape_spread_524:f64=(isNaN($bind3532.v_spread)?0.9:$bind3532.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind3534:Array<f64>|null=$get3533(shape_path_516,shape_i_530);let shape_x_533:f64=$bind3534![0];let shape_y_535:f64=$bind3534![1];const $bind3536:Array<f64>|null=$get3535(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind3536![0];let shape_py_540:f64=$bind3536![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object3537(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from3542(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array3544((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get3545(support_R_704,(f64(support_n_706) - f64(2.0))):$get3546(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical3547=(support_r_736 <= f64(0.0)),$logical3547?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array3548((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get3549(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get3550(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get3551(support_R_747,(f64(support_n_749) - f64(3.0))):$get3552(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2359=$object3553()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array3554((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish3555=support_opts_783.v_a,(isNaN($nullish3555)?1.0:$nullish3555));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish3556=support_opts_783.v_glint,(isNaN($nullish3556)?-(1.0):$nullish3556));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical3560=($logical3558=($logical3557=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical3557?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical3558?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical3560?true:(($logical3559=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical3559?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get3561(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical3562=(support_glint_802 >= f64(0.0)),$logical3562?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get3563(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical3565=($logical3564=(support_u_813 >= f64(0.0)),$logical3564?(support_u_813 <= f64(1.0)):false),$logical3565?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_fn846(scene_a_847:f64=NaN,scene_b_848:f64=NaN):f64{return Math.abs((f64((f64(((f64((f64(((f64((f64(scene_a_847) - f64(scene_b_848))) + f64(Math.PI)))) % f64(TAU))) + f64(TAU)))) % f64(TAU))) - f64(Math.PI)));
return NaN;}
function scene_draw_833($arg0:Writer=changetype<Writer>(0),scene_t_855:f64=NaN,scene_o_856:Record951=changetype<Record951>(0)):void{scene_p_854=$arg0;scene_C_858=fit(scene_o_856.v_palette,8.0);let scene_T_860:f64=2.0;let scene_ph_862:f64=(f64(((f64(scene_t_855) / f64(scene_T_860)))) * f64(TAU));let scene_A_864:MaskActor=scene_o_856.v_actor;
scene_y0_866=(f64(scene_HY_835) + f64((((sin(scene_ph_862) > f64(0.55))?-(1.0):0.0))));let scene_gl_868:f64=(f64((f64(Math.PI) / f64(2.0))) + f64(scene_ph_862));
if((scene_A_864!=null)){let scene_m_870:MaskBits=scene_A_864.mask;
{let scene_i_872:f64=0.0;for(;(scene_i_872 < f64(scene_m_870.w));scene_i_872++){let scene_j_874:f64=0.0;for(;(scene_j_874 < f64(Math.min(scene_m_870.h,9.0)));scene_j_874++){let scene_c_876:f64=$get3566(scene_A_864.pixels,(f64((f64(scene_j_874) * f64(scene_m_870.w))) + f64(scene_i_872)));
if(($logical3567=!(truth(scene_c_876)),$logical3567?true:(luma(scene_c_876) < f64(0.15))))continue;
let scene_x_878:f64=(f64(scene_A_864.x) + f64(scene_i_872));let scene_y_880:f64=(f64(scene_A_864.y) + f64(scene_j_874));
scene_p_854.px(scene_x_878,scene_y_880,mix(scene_c_876,$get3568(scene_C_858,6.0),0.45));
let scene_c2_882:f64=$get3569(scene_A_864.pixels,(f64((f64(((f64(scene_j_874) + f64(1.0)))) * f64(scene_m_870.w))) + f64(scene_i_872)));
if(($logical3570=scene_c2_882,truth($logical3570)?(luma(scene_c2_882) >= f64(0.15)):false))scene_p_854.px(scene_x_878,(f64(scene_y_880) + f64(1.0)),mix(scene_c2_882,$get3571(scene_C_858,5.0),0.18));
{let scene_d_884:f64=0.0;for(;(scene_d_884 <= f64(4.0));scene_d_884++)scene_p_854.light(scene_x_878,(f64(scene_y_880) + f64(scene_d_884)),$get3572(scene_C_858,4.0),(f64(0.3) * f64(((f64(1.0) - f64((f64(scene_d_884) / f64(5.0))))))));}
break;}}}}
{let scene_j_886:f64=0.0;let scene_n_888:f64=92.0;for(;(scene_j_886 < f64(scene_n_888));scene_j_886++){let scene_g_890:f64=(f64(((f64(scene_j_886) / f64(scene_n_888)))) * f64(TAU));let scene_x_892:f64=(f64(cos(scene_g_890)) * f64(scene_RX_837));let scene_y_894:f64=(f64(scene_y0_866) + f64((f64(sin(scene_g_890)) * f64(scene_RY_839))));let scene_near_896:bool=(sin(scene_g_890) >= f64(0.0));
let scene_shimmer_898:bool=(sin((f64((f64(scene_g_890) * f64(3.0))) - f64((f64(scene_ph_862) * f64(2.0))))) > f64(0.7));let scene_hot_900:bool=(scene_apart_841(scene_g_890,scene_gl_868) < f64(0.3));
if(scene_near_896){scene_p_854.px(scene_x_892,scene_y_894,(scene_hot_900?WHITE:(scene_shimmer_898?WHITE:$get3573(scene_C_858,6.0))));
scene_p_854.px(scene_x_892,(f64(scene_y_894) + f64(1.0)),(scene_hot_900?$get3574(scene_C_858,6.0):$get3575(scene_C_858,4.0)));}else scene_p_854.dot(scene_x_892,scene_y_894,(scene_hot_900?WHITE:(scene_shimmer_898?$get3576(scene_C_858,6.0):$get3577(scene_C_858,5.0))),0.9);}}
scene_p_854.glow(0.0,scene_y0_866,20.0,$get3578(scene_C_858,4.0),0.4);
scene_p_854.glow(0.0,(f64(scene_y0_866) + f64(1.0)),9.0,WHITE,0.16);
let scene_gx_902:f64=(f64(cos(scene_gl_868)) * f64(scene_RX_837));let scene_gy_904:f64=(f64(scene_y0_866) + f64((f64(sin(scene_gl_868)) * f64(scene_RY_839))));
if((sin(scene_gl_868) > f64(-(0.2))))sparkle(scene_p_854,scene_gx_902,(f64(scene_gy_904) + f64(0.5)),(f64(1.5) + f64((f64(2.5) * f64(Math.max(0.0,sin(scene_gl_868)))))),WHITE,$get3579(scene_C_858,6.0),0.45);else scene_p_854.glow(scene_gx_902,scene_gy_904,5.0,$get3580(scene_C_858,6.0),0.3);
scene_p_854.glowLine(0.0,(f64(scene_y0_866) + f64(2.0)),0.0,(f64(scene_y0_866) + f64(9.0)),9.0,$get3581(scene_C_858,4.0),0.16);
$cycle3582(scene_t_855,scene_T_860,6.0,(f64(scene_o_856.v_seed) + f64(3.0)),scene_fn908,scene_fn915);
$cycle3583(scene_t_855,scene_T_860,16.0,scene_o_856.v_seed,scene_fn928,scene_fn935);}
function scene_fn908(scene_g_909:Rng=changetype<Rng>(0)):f64{return scene_g_909.range(0.3,0.5);
return NaN;}
function scene_fn915(scene_age_916:f64=NaN,scene_life_917:f64=NaN,scene_R_918:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_g_920:f64=scene_R_918.range(0.0,TAU);let scene_d_922:f64=scene_R_918.range(1.1,1.5);let scene_k_924:f64=sin((f64(((f64(scene_age_916) / f64(scene_life_917)))) * f64(Math.PI)));
sparkle(scene_p_854,(f64((f64(cos(scene_g_920)) * f64(scene_RX_837))) * f64(scene_d_922)),(f64((f64(scene_y0_866) + f64((f64((f64(sin(scene_g_920)) * f64(scene_RY_839))) * f64(scene_d_922))))) - f64(scene_R_918.range(1.0,4.0))),(f64(1.0) + f64((f64(2.0) * f64(scene_k_924)))),WHITE,$get3584(scene_C_858,6.0),(f64(0.4) * f64(scene_k_924)));}
function scene_fn928(scene_g_929:Rng=changetype<Rng>(0)):f64{return scene_g_929.range(0.8,1.5);
return NaN;}
function scene_fn935(scene_age_936:f64=NaN,scene_life_937:f64=NaN,scene_R_938:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_g_940:f64=scene_R_938.range(0.0,TAU);let scene_u_942:f64=(f64(scene_age_936) / f64(scene_life_937));let scene_x_944:f64=(f64((f64((f64(cos(scene_g_940)) * f64(scene_RX_837))) * f64(scene_R_938.range(0.8,1.0)))) + f64((f64(sin((f64((f64(scene_u_942) * f64(5.0))) + f64(scene_g_940)))) * f64(1.2))));let scene_y_946:f64=(f64((f64((f64(scene_y0_866) + f64((f64(sin(scene_g_940)) * f64(scene_RY_839))))) + f64(1.0))) + f64((f64(scene_u_942) * f64(scene_R_938.range(7.0,14.0)))));
let scene_tw_948:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_age_936) * f64(18.0))) + f64((f64(scene_g_940) * f64(7.0)))))))));let scene_k_950:f64=(f64(sin((f64(scene_u_942) * f64(Math.PI)))) * f64(scene_tw_948));
scene_p_854.dot(scene_x_944,scene_y_946,((scene_tw_948 > f64(0.85))?WHITE:$get3585(scene_C_858,6.0)),Math.min(1.0,(f64(scene_k_950) * f64(1.5))));
scene_p_854.light(scene_x_944,scene_y_946,$get3586(scene_C_858,5.0),(f64(0.5) * f64(scene_k_950)));}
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
let support_PF_612:Record1516=$object3587(1.0,2.0,4.0);
let support_B_614:Record1528=$object3588(0.0,1.0,2.0);
let scene_HY_835:f64=-(46.0);let scene_RX_837:f64=9.5;let scene_RY_839:f64=2.6;
let scene_apart_841:((a0:f64,a1:f64)=>f64)=scene_fn846;
function $array3519(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object3520():Record470{const r=new Record470();return r;}
function $get3522(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3523(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3525(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3529(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push3530(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object3531():Record511{const r=new Record511();return r;}
function $get3533(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get3535(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object3537(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object3540(a0:f64):Record1439{const r=new Record1439();r.v_length=a0;return r;}
function $from3542(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array3544(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array3548(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3549(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3553():Record2359{const r=new Record2359();return r;}
function $array3554(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3566(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3568(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3569(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle3582(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle3583(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get3584(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3587(a0:f64,a1:f64,a2:f64):Record1516{const r=new Record1516();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object3588(a0:f64,a1:f64,a2:f64):Record1528{const r=new Record1528();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object3590(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1573|null,a12:f64,a13:f64):Record1573|null{const r=new Record1573();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get3592(a:Array<Record1573|null>,i:f64):Record1573|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array3599(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get3601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3604(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get3605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object3606():Record1538{const r=new Record1538();return r;}

export function drawNative(time:f64):void{const o=new Record951();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_draw_833(canvas,time%2,o);}
