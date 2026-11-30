// Native port of arcane/arcane-missiles; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1538{v_length:f64=NaN;}
class Record2458{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1050{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2890{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record935{v_x:f64=NaN;v_y:f64=NaN;v_tw:f64=NaN;v_trail:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_hit:f64=NaN;v_t0:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_on:bool=false;has_v_on:bool=false;v_tx:f64=NaN;v_ty:f64=NaN;v_acc:f64=NaN;}
class Record3795{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3017{v_t:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;}
class support_Class616{v_list:Array<Record1672|null>=changetype<Array<Record1672|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1637=$object4741()){(this.v_list = []);
(this.v_ground = ($nullish4742=support_opts_622.v_ground,($nullish4742==null?(support_fn625):$nullish4742)));}
add(support_b_632:Record1672|null=null):void{let support_life_634:f64=($nullish4724=support_b_632!.v_life,(isNaN($nullish4724)?1.0:$nullish4724));
this.v_list.push($object4725(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1672|null=$get4727(this.v_list,support_i_646);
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
if(($logical4729=($logical4728=(support_b_648!.v_g <= f64(0.0)),$logical4728?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4729?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4730=(support_b_648!.v_bounce > f64(0.0)),$logical4730?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4731=this.v_list;for(let $i4732:i32=0;$i4732<$items4731.length;$i4732++){let support_b_660:Record1672|null=$items4731[$i4732];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4734(((($nullish4735=support_b_660!.v_ramp,($nullish4735==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4735))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4736(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4737(support_R_670,(f64(support_n_672) - f64(1.0))):$get4738(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4739(support_R_670,(f64(support_n_672) - f64(3.0))):$get4740(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1615{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1627{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1672{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1637{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4603:bool=false;
let $logical4612:f64=NaN;
let $logical4613:f64=NaN;
let $logical4632:bool=false;
let $nullish4640:f64=NaN;
let $nullish4641:f64=NaN;
let $logical4642:bool=false;
let $logical4643:bool=false;
let $logical4644:bool=false;
let $logical4645:bool=false;
let $logical4647:bool=false;
let $logical4649:bool=false;
let $logical4650:bool=false;
let $logical4661:bool=false;
let $logical4666:f64=NaN;
let $logical4692:bool=false;
let $logical4695:f64=NaN;
let $logical4700:bool=false;
let $logical4717:bool=false;
let $nullish4724:f64=NaN;
let $logical4728:bool=false;
let $logical4729:bool=false;
let $logical4730:bool=false;
let $nullish4733:Array<f64>=changetype<Array<f64>>(0);
let $nullish4735:Array<f64>=changetype<Array<f64>>(0);
let $nullish4742:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_878:f64=NaN;
let scene_pops_876:Array<Record3017>=changetype<Array<Record3017>>(0);
let scene_bolts_865:Array<Record935>=changetype<Array<Record935>>(0);
let scene_lights_861:Lights=changetype<Lights>(0);
let scene_ps_856:Particles=changetype<Particles>(0);
let scene_R_854:Rng=changetype<Rng>(0);
let scene_C_852:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4603=(numbers_t_412 <= f64(numbers_t0_413)),$logical4603?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4604((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4605()):Array<Array<f64>|null>{const $bind4606:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4606.v_jag)?0.22:$bind4606.v_jag);let shape_depth_482:f64=(isNaN($bind4606.v_depth)?5.0:$bind4606.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4607(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4609:Array<f64>|null=$get4608(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4609![0];let shape_ay_495:f64=$bind4609![1];const $bind4611:Array<f64>|null=$get4610(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4611![0];let shape_by_500:f64=$bind4611![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4615(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4612=shape_L_506,truth($logical4612)?$logical4612:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4613=shape_L_506,truth($logical4613)?$logical4613:1.0)))))) * f64(shape_off_508))))],$get4614(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4616()):Array<Array<Array<f64>|null>>{const $bind4617:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4617.v_count)?3.0:$bind4617.v_count);let shape_len_520:f64=(isNaN($bind4617.v_len)?20.0:$bind4617.v_len);let shape_jag_522:f64=(isNaN($bind4617.v_jag)?0.3:$bind4617.v_jag);let shape_spread_524:f64=(isNaN($bind4617.v_spread)?0.9:$bind4617.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4619:Array<f64>|null=$get4618(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4619![0];let shape_y_535:f64=$bind4619![1];const $bind4621:Array<f64>|null=$get4620(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4621![0];let shape_py_540:f64=$bind4621![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4622(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4627(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4629((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4630(support_R_704,(f64(support_n_706) - f64(2.0))):$get4631(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4632=(support_r_736 <= f64(0.0)),$logical4632?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4633((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4634(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4635(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4636(support_R_747,(f64(support_n_749) - f64(3.0))):$get4637(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2458=$object4638()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4639((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4640=support_opts_783.v_a,(isNaN($nullish4640)?1.0:$nullish4640));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4641=support_opts_783.v_glint,(isNaN($nullish4641)?-(1.0):$nullish4641));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4645=($logical4643=($logical4642=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4642?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4643?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4645?true:(($logical4644=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4644?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4646(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4647=(support_glint_802 >= f64(0.0)),$logical4647?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4648(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4650=($logical4649=(support_u_813 >= f64(0.0)),$logical4649?(support_u_813 <= f64(1.0)):false),$logical4650?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_create_833(scene_o_850:Record1050=changetype<Record1050>(0)):Record3795{scene_C_852=fit(scene_o_850.v_palette,8.0);scene_R_854=new Rng(scene_o_850.v_seed);
scene_ps_856=new Particles(scene_R_854,scene_fn859,[WHITE,$get4655(scene_C_852,6.0),$get4656(scene_C_852,5.0),$get4657(scene_C_852,4.0)],0);scene_lights_861=new Lights();
let scene_fan_863:Array<f64>=[-(1.05),0.7,-(0.5),1.1,-(1.4)];
scene_bolts_865=$array4658((scene_fan_863)!,scene_fn870);
scene_pops_876=[];
scene_t_878=0.0;
scene_ribbon_880
scene_head_934
scene_pop_952
scene_lock_976
return $object4659(scene_fn1000,scene_fn1032,scene_fn1040);
return changetype<Record3795>(0);}
function scene_fn859($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn870(scene_a_871:f64=NaN,scene_i_872:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record935{(scene_a_871 += scene_R_854.range(-(0.12),0.12));
let scene_sp_874:f64=scene_R_854.range(130.0,165.0);
return $object4660((f64(0.05) + f64((f64(scene_i_872) * f64(0.1)))),scene_HX_835,scene_HY_837,(f64(cos(scene_a_871)) * f64(scene_sp_874)),(f64(sin(scene_a_871)) * f64(scene_sp_874)),[],-(1.0),false,(f64(scene_TX_839) + f64(scene_R_854.range(-(3.0),3.0))),(f64(scene_TY_841) + f64(scene_R_854.range(-(6.0),6.0))),scene_R_854.range(0.0,TAU),0.0);
return changetype<Record935>(0);}
function scene_ribbon_880(scene_p_885:Writer=changetype<Writer>(0),scene_b_886:Record935=changetype<Record935>(0)):void{let scene_pts_888:Array<Array<f64>|null>=scene_b_886.v_trail;let scene_n_890:f64=scene_pts_888.length;let scene_fade_892:f64=((scene_b_886.v_hit < f64(0.0))?1.0:(f64(1.0) - f64(clamp((f64(((f64(scene_t_878) - f64(scene_b_886.v_hit)))) / f64(0.16))))));
if(($logical4661=(scene_n_890 < f64(2.0)),$logical4661?true:(scene_fade_892 <= f64(0.0))))return;
{let scene_i_894:f64=0.0;for(;(scene_i_894 < f64((f64(scene_n_890) - f64(1.0))));scene_i_894++){const $bind4663:Array<f64>|null=$get4662(scene_pts_888,scene_i_894);let scene_x0_897:f64=$bind4663![0];let scene_y0_899:f64=$bind4663![1];const $bind4665:Array<f64>|null=$get4664(scene_pts_888,(f64(scene_i_894) + f64(1.0)));let scene_x1_902:f64=$bind4665![0];let scene_y1_904:f64=$bind4665![1];let scene_L_906:f64=($logical4666=hypot((f64(scene_x1_902) - f64(scene_x0_897)),(f64(scene_y1_904) - f64(scene_y0_899))),truth($logical4666)?$logical4666:1.0);let scene_nx_908:f64=(f64(-(((f64(scene_y1_904) - f64(scene_y0_899))))) / f64(scene_L_906));let scene_ny_910:f64=(f64(((f64(scene_x1_902) - f64(scene_x0_897)))) / f64(scene_L_906));
{let scene_d_912:f64=0.0;for(;(scene_d_912 < f64(scene_L_906));(scene_d_912 += 0.5)){let scene_u_914:f64=(f64(((f64(scene_i_894) + f64((f64(scene_d_912) / f64(scene_L_906)))))) / f64(((f64(scene_n_890) - f64(1.0)))));let scene_x_916:f64=(f64(scene_x0_897) + f64((f64(((f64(((f64(scene_x1_902) - f64(scene_x0_897)))) * f64(scene_d_912)))) / f64(scene_L_906))));let scene_y_918:f64=(f64(scene_y0_899) + f64((f64(((f64(((f64(scene_y1_904) - f64(scene_y0_899)))) * f64(scene_d_912)))) / f64(scene_L_906))));let scene_a_920:f64=(f64((f64(((f64(1.0) - f64(scene_u_914)))) * f64(1.7))) * f64(scene_fade_892));
let scene_w_922:f64=(f64((f64(2.6) * f64(pow((f64(1.0) - f64(scene_u_914)),0.8)))) + f64(0.3));
{let scene_q_924:f64=-(scene_w_922);for(;(scene_q_924 <= f64(scene_w_922));(scene_q_924 += 0.5)){let scene_v_926:f64=(f64(Math.abs(scene_q_924)) / f64(scene_w_922));
scene_p_885.dot((f64(scene_x_916) + f64((f64(scene_nx_908) * f64(scene_q_924)))),(f64(scene_y_918) + f64((f64(scene_ny_910) * f64(scene_q_924)))),((scene_v_926 < f64(0.35))?(((scene_u_914 < f64(0.25))?WHITE:$get4667(scene_C_852,6.0))):((scene_v_926 < f64(0.7))?(((scene_u_914 < f64(0.4))?$get4668(scene_C_852,6.0):$get4669(scene_C_852,5.0))):((scene_u_914 < f64(0.5))?$get4670(scene_C_852,5.0):$get4671(scene_C_852,4.0)))),(f64(scene_a_920) * f64((((scene_v_926 < f64(0.7))?1.0:0.75)))));}}
{const $items4672=[0.0,Math.PI];for(let $i4673:i32=0;$i4673<$items4672.length;$i4673++){let scene_s_928:f64=$items4672[$i4673];{let scene_ph_930:f64=(f64((f64((f64((f64(scene_u_914) * f64(10.0))) - f64((f64(scene_t_878) * f64(26.0))))) + f64(scene_b_886.v_tw))) + f64(scene_s_928));let scene_off_932:f64=(f64(sin(scene_ph_930)) * f64(((f64(scene_w_922) + f64(1.4)))));
if((cos(scene_ph_930) > f64(-(0.2))))scene_p_885.dot((f64(scene_x_916) + f64((f64(scene_nx_908) * f64(scene_off_932)))),(f64(scene_y_918) + f64((f64(scene_ny_910) * f64(scene_off_932)))),((cos(scene_ph_930) > f64(0.4))?(((scene_u_914 < f64(0.35))?WHITE:$get4674(scene_C_852,6.0))):$get4675(scene_C_852,4.0)),scene_a_920);}}}}}
if(((f64(scene_i_894) % f64(3.0)) == 0.0))scene_p_885.glow(scene_x0_897,scene_y0_899,(f64((f64(9.0) * f64(((f64(1.0) - f64((f64(scene_i_894) / f64(scene_n_890)))))))) + f64(3.0)),$get4676(scene_C_852,5.0),(f64((f64(0.3) * f64(((f64(1.0) - f64((f64(scene_i_894) / f64(scene_n_890)))))))) * f64(scene_fade_892)));}}}
function scene_head_934(scene_p_939:Writer=changetype<Writer>(0),scene_b_940:Record935=changetype<Record935>(0)):void{let scene_x_942:f64=scene_b_940.v_x;let scene_y_944:f64=scene_b_940.v_y;
{let scene_i_946:f64=0.0;for(;(scene_i_946 < f64(4.0));scene_i_946++){let scene_a_948:f64=(f64((f64((f64(scene_t_878) * f64(24.0))) + f64((f64(((f64(scene_i_946) * f64(TAU)))) / f64(4.0))))) + f64(scene_b_940.v_tw));let scene_l_950:f64=(f64(5.5) + f64((f64(1.5) * f64(sin((f64((f64(scene_t_878) * f64(50.0))) + f64(scene_i_946)))))));
scene_p_939.line((f64(scene_x_942) + f64((f64(cos(scene_a_948)) * f64(3.2)))),(f64(scene_y_944) + f64((f64(sin(scene_a_948)) * f64(3.2)))),(f64(scene_x_942) + f64((f64(cos(scene_a_948)) * f64(scene_l_950)))),(f64(scene_y_944) + f64((f64(sin(scene_a_948)) * f64(scene_l_950)))),$get4677(scene_C_852,6.0));}}
scene_p_939.circle(scene_x_942,scene_y_944,3.8,$get4678(scene_C_852,4.0));
scene_p_939.circle(scene_x_942,scene_y_944,3.0,$get4679(scene_C_852,5.0));
scene_p_939.circle(scene_x_942,scene_y_944,2.1,$get4680(scene_C_852,6.0));
scene_p_939.circle(scene_x_942,scene_y_944,1.2,WHITE);
scene_p_939.glow(scene_x_942,scene_y_944,24.0,$get4681(scene_C_852,5.0),0.6);
scene_p_939.glow(scene_x_942,scene_y_944,7.0,WHITE,0.4);}
function scene_pop_952(scene_p_959:Writer=changetype<Writer>(0),scene_q_960:f64=NaN,scene_x_961:f64=NaN,scene_y_962:f64=NaN):void{if((scene_q_960 < f64(0.16))){let scene_r_964:f64=(f64((f64(9.0) * f64(((f64(1.0) - f64((f64(scene_q_960) / f64(0.16)))))))) + f64(1.5));
scene_p_959.circle(scene_x_961,scene_y_962,(f64(scene_r_964) + f64(1.5)),$get4682(scene_C_852,5.0));
scene_p_959.circle(scene_x_961,scene_y_962,scene_r_964,WHITE);}
if((scene_q_960 < f64(0.4))){let scene_l_966:f64=(f64((f64(15.0) * f64(((f64(1.0) - f64((f64(scene_q_960) / f64(0.4)))))))) + f64(3.0));
{let scene_d_968:f64=-(scene_l_966);for(;(scene_d_968 <= f64(scene_l_966));scene_d_968++){let scene_a_970:f64=(f64(Math.abs(scene_d_968)) / f64(scene_l_966));let scene_c_972:f64=((scene_a_970 < f64(0.3))?WHITE:((scene_a_970 < f64(0.65))?$get4683(scene_C_852,6.0):$get4684(scene_C_852,5.0)));
scene_p_959.dot((f64(scene_x_961) + f64(scene_d_968)),scene_y_962,scene_c_972,(f64(1.15) - f64(scene_a_970)));
scene_p_959.dot(scene_x_961,(f64(scene_y_962) + f64((f64(scene_d_968) * f64(0.7)))),scene_c_972,(f64(1.15) - f64(scene_a_970)));}}}
let scene_rr_974:f64=(f64(3.0) + f64((f64(18.0) * f64(ease_outCubic(scene_q_960)))));
scene_p_959.ring(scene_x_961,scene_y_962,(f64(scene_rr_974) + f64(0.5)),Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_q_960)))))),((scene_q_960 < f64(0.3))?WHITE:$get4685(scene_C_852,6.0)),(f64(1.2) - f64(scene_q_960)));}
function scene_lock_976(scene_p_980:Writer=changetype<Writer>(0)):void{let scene_k_982:f64=(f64(smooth(0.0,0.22,scene_t_878)) * f64(((f64(1.0) - f64(smooth(1.15,1.45,scene_t_878))))));
if((scene_k_982 <= f64(0.0)))return;
let scene_kick_984:f64=0.0;
{const $items4686=scene_pops_876;for(let $i4687:i32=0;$i4687<$items4686.length;$i4687++){let scene_q_986:Record3017=$items4686[$i4687];(scene_kick_984 = Math.max(scene_kick_984,exp(-((pow(((f64(((f64(scene_t_878) - f64(scene_q_986.v_t)))) / f64(0.06))),2.0))))));}}
let scene_r_988:f64=(f64((f64(9.0) + f64((f64(10.0) * f64(((f64(1.0) - f64(ease_outCubic(smooth(0.0,0.22,scene_t_878)))))))))) + f64((f64(3.0) * f64(scene_kick_984))));let scene_spin_990:f64=(f64(scene_t_878) * f64(1.5));
{let scene_i_992:f64=0.0;for(;(scene_i_992 < f64(4.0));scene_i_992++){let scene_a0_994:f64=(f64((f64(scene_spin_990) + f64((f64(((f64(scene_i_992) * f64(TAU)))) / f64(4.0))))) - f64(0.38));
{let scene_a_996:f64=scene_a0_994;for(;(scene_a_996 <= f64((f64(scene_a0_994) + f64(0.76))));(scene_a_996 += 0.06))scene_p_980.dot((f64(scene_TX_839) + f64((f64(cos(scene_a_996)) * f64(scene_r_988)))),(f64(scene_TY_841) + f64((f64(sin(scene_a_996)) * f64(scene_r_988)))),((scene_kick_984 > f64(0.4))?WHITE:$get4688(scene_C_852,5.0)),scene_k_982);}}}
scene_p_980.glow(scene_TX_839,scene_TY_841,12.0,$get4689(scene_C_852,4.0),(f64(0.2) * f64(scene_k_982)));}
function scene_fn1000(scene_dt_1001:f64=NaN):void{(scene_t_878 += scene_dt_1001);
{const $items4690=scene_bolts_865;for(let $i4691:i32=0;$i4691<$items4690.length;$i4691++){let scene_b_1003:Record935=$items4690[$i4691];{if(($logical4692=(scene_t_878 < f64(scene_b_1003.v_t0)),$logical4692?true:(scene_b_1003.v_hit >= f64(0.0))))continue;
if(!(scene_b_1003.v_on)){(scene_b_1003.v_on = true);
scene_lights_861.add(scene_HX_835,scene_HY_837,28.0,$get4693(scene_C_852,5.0),0.7,0.14);
{let scene_i_1005:f64=0.0;for(;(scene_i_1005 < f64(4.0));scene_i_1005++)scene_ps_856.spawn(1.0,scene_HX_835,scene_HY_837,(f64(cos((f64(atan2(scene_b_1003.v_vy,scene_b_1003.v_vx)) + f64(scene_R_854.range(-(0.6),0.6))))) * f64(scene_R_854.range(60.0,140.0))),(f64(sin((f64(atan2(scene_b_1003.v_vy,scene_b_1003.v_vx)) + f64(scene_R_854.range(-(0.6),0.6))))) * f64(scene_R_854.range(60.0,140.0))),scene_R_854.range(0.12,0.25),$get4694(scene_C_852,6.0),0.6);}}
let scene_age_1007:f64=(f64(scene_t_878) - f64(scene_b_1003.v_t0));let scene_dx_1009:f64=(f64(scene_b_1003.v_tx) - f64(scene_b_1003.v_x));let scene_dy_1011:f64=(f64(scene_b_1003.v_ty) - f64(scene_b_1003.v_y));let scene_d_1013:f64=($logical4695=hypot(scene_dx_1009,scene_dy_1011),truth($logical4695)?$logical4695:1.0);
let scene_sp_1015:f64=(f64(150.0) + f64((f64((f64(560.0) * f64(scene_age_1007))) * f64(scene_age_1007))));let scene_steer_1017:f64=Math.min(1.0,(f64(((f64(1.4) + f64((f64(15.0) * f64(scene_age_1007)))))) * f64(scene_dt_1001)));
(scene_b_1003.v_vx += (f64(((f64((f64(((f64(scene_dx_1009) / f64(scene_d_1013)))) * f64(scene_sp_1015))) - f64(scene_b_1003.v_vx)))) * f64(scene_steer_1017)));
(scene_b_1003.v_vy += (f64(((f64((f64(((f64(scene_dy_1011) / f64(scene_d_1013)))) * f64(scene_sp_1015))) - f64(scene_b_1003.v_vy)))) * f64(scene_steer_1017)));
(scene_b_1003.v_x += (f64(scene_b_1003.v_vx) * f64(scene_dt_1001)));
(scene_b_1003.v_y += (f64(scene_b_1003.v_vy) * f64(scene_dt_1001)));
scene_b_1003.v_trail.unshift([scene_b_1003.v_x,scene_b_1003.v_y]);
if((scene_b_1003.v_trail.length > f64(scene_TRAIL_845)))scene_b_1003.v_trail.pop();
if((((scene_b_1003.v_acc += scene_dt_1001)) > f64(0.012))){(scene_b_1003.v_acc = 0.0);
if(scene_R_854.chance(0.6))scene_ps_856.spawn(1.0,scene_b_1003.v_x,scene_b_1003.v_y,(f64((f64(-(scene_b_1003.v_vx)) * f64(0.08))) + f64(scene_R_854.range(-(25.0),25.0))),(f64((f64(-(scene_b_1003.v_vy)) * f64(0.08))) + f64(scene_R_854.range(-(25.0),25.0))),scene_R_854.range(0.2,0.4),(scene_R_854.chance(0.5)?$get4698(scene_C_852,6.0):$get4699(scene_C_852,5.0)),0.55);}
if(($logical4700=(scene_d_1013 < f64(3.0)),$logical4700?true:(scene_age_1007 > f64(1.3)))){(scene_b_1003.v_hit = scene_t_878);
scene_pops_876.push($object4701(scene_t_878,scene_b_1003.v_x,scene_b_1003.v_y));
scene_lights_861.add(scene_b_1003.v_x,scene_b_1003.v_y,70.0,$get4703(scene_C_852,5.0),0.9,0.3);
scene_lights_861.add(scene_b_1003.v_x,scene_b_1003.v_y,24.0,WHITE,0.85,0.09);
{let scene_i_1019:f64=0.0;for(;(scene_i_1019 < f64(16.0));scene_i_1019++){let scene_a_1021:f64=scene_R_854.range(0.0,TAU);let scene_v_1023:f64=scene_R_854.range(80.0,230.0);
scene_ps_856.spawn(0.0,scene_b_1003.v_x,scene_b_1003.v_y,(f64(cos(scene_a_1021)) * f64(scene_v_1023)),(f64((f64(sin(scene_a_1021)) * f64(scene_v_1023))) - f64(40.0)),scene_R_854.range(0.15,0.45));}}
{let scene_i_1025:f64=0.0;for(;(scene_i_1025 < f64(7.0));scene_i_1025++){let scene_a_1027:f64=scene_R_854.range(-(Math.PI),0.3);let scene_v_1029:f64=scene_R_854.range(40.0,140.0);
scene_ps_856.spawn((truth((f64(scene_i_1025) % f64(2.0)))?6.0:1.0),scene_b_1003.v_x,scene_b_1003.v_y,(f64(cos(scene_a_1027)) * f64(scene_v_1029)),(f64(sin(scene_a_1027)) * f64(scene_v_1029)),scene_R_854.range(0.25,0.48),[WHITE,$get4706(scene_C_852,6.0),$get4707(scene_C_852,5.0)][i32(Math.floor(scene_R_854.next()*[WHITE,$get4708(scene_C_852,6.0),$get4709(scene_C_852,5.0)].length))],scene_R_854.range(0.8,1.6));}}}}}}
scene_ps_856.update(scene_dt_1001);
scene_lights_861.update(scene_dt_1001);}
function scene_fn1032(scene_p_1033:Writer=changetype<Writer>(0)):void{{const $items4710=scene_pops_876;for(let $i4711:i32=0;$i4711<$items4710.length;$i4711++){let scene_q_1035:Record3017=$items4710[$i4711];{let scene_k_1037:f64=(f64(1.0) - f64(clamp((f64(((f64(scene_t_878) - f64(scene_q_1035.v_t)))) / f64(0.5)))));
if((scene_k_1037 > f64(0.0)))scene_p_1033.glow(scene_q_1035.v_x,-(1.0),22.0,$get4712(scene_C_852,5.0),(f64((f64(0.25) * f64(scene_k_1037))) * f64(scene_k_1037)));}}}}
function scene_fn1040(scene_p_1041:Writer=changetype<Writer>(0)):void{scene_lock_976(scene_p_1041);
{const $items4713=scene_bolts_865;for(let $i4714:i32=0;$i4714<$items4713.length;$i4714++){let scene_b_1043:Record935=$items4713[$i4714];if(scene_b_1043.v_on)scene_ribbon_880(scene_p_1041,scene_b_1043);}}
{const $items4715=scene_bolts_865;for(let $i4716:i32=0;$i4716<$items4715.length;$i4716++){let scene_b_1045:Record935=$items4715[$i4716];if(($logical4717=scene_b_1045.v_on,$logical4717?(scene_b_1045.v_hit < f64(0.0)):false))scene_head_934(scene_p_1041,scene_b_1045);}}
{const $items4718=scene_pops_876;for(let $i4719:i32=0;$i4719<$items4718.length;$i4719++){let scene_q_1047:Record3017=$items4718[$i4719];{let scene_k_1049:f64=(f64(((f64(scene_t_878) - f64(scene_q_1047.v_t)))) / f64(0.35));
if((scene_k_1049 < f64(1.0)))scene_pop_952(scene_p_1041,scene_k_1049,scene_q_1047.v_x,scene_q_1047.v_y);}}}
if((scene_t_878 < f64(0.55)))sparkle(scene_p_1041,scene_HX_835,scene_HY_837,(f64(3.0) + f64((f64(2.0) * f64(sin((f64(scene_t_878) * f64(40.0))))))),$get4720(scene_C_852,6.0),$get4721(scene_C_852,5.0),(f64(0.45) * f64(((f64(1.0) - f64((f64(scene_t_878) / f64(0.55))))))));
scene_ps_856.draw();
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
let support_PF_612:Record1615=$object4722(1.0,2.0,4.0);
let support_B_614:Record1627=$object4723(0.0,1.0,2.0);
let scene_HX_835:f64=15.0;let scene_HY_837:f64=-(24.0);let scene_TX_839:f64=152.0;let scene_TY_841:f64=-(22.0);let scene_N_843:f64=5.0;let scene_TRAIL_845:f64=18.0;
function $array4604(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4605():Record470{const r=new Record470();return r;}
function $get4607(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4608(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4610(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4614(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4615(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4616():Record511{const r=new Record511();return r;}
function $get4618(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4620(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4622(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4625(a0:f64):Record1538{const r=new Record1538();r.v_length=a0;return r;}
function $from4627(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4629(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4631(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4633(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4638():Record2458{const r=new Record2458();return r;}
function $array4639(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4646(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4651(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2890{const r=new Record2890();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4657(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4658(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record935)):Array<Record935>{const out=new Array<Record935>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4659(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3795{const r=new Record3795();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object4660(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:Array<Array<f64>|null>,a6:f64,a7:bool,a8:f64,a9:f64,a10:f64,a11:f64):Record935{const r=new Record935();r.v_t0=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_trail=a5;r.v_hit=a6;r.v_on=a7;r.has_v_on=true;r.v_tx=a8;r.v_ty=a9;r.v_tw=a10;r.v_acc=a11;return r;}
function $get4662(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4664(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4668(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4669(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4670(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4671(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4674(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4675(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4676(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4677(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4678(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4679(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4680(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4681(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4682(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4683(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4684(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4685(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4688(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4689(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4693(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4694(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4701(a0:f64,a1:f64,a2:f64):Record3017{const r=new Record3017();r.v_t=a0;r.v_x=a1;r.v_y=a2;return r;}
function $get4703(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4704(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4707(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4722(a0:f64,a1:f64,a2:f64):Record1615{const r=new Record1615();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4723(a0:f64,a1:f64,a2:f64):Record1627{const r=new Record1627();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4725(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1672|null,a12:f64,a13:f64):Record1672|null{const r=new Record1672();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4727(a:Array<Record1672|null>,i:f64):Record1672|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4734(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4741():Record1637{const r=new Record1637();return r;}
let savedFx:Record3795=changetype<Record3795>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1050();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_833(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
