// Native port of arcane/star-fall; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1489{v_length:f64=NaN;}
class Record2409{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1002{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2837{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record2867{v_length:f64=NaN;}
class Record892{v_t0:f64=NaN;v_T:f64=NaN;v_sx:f64=NaN;v_x:f64=NaN;v_sy:f64=NaN;v_y:f64=NaN;v_big:bool=false;has_v_big:bool=false;v_ph:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;}
class Record3405{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record939{v_t:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_big:bool=false;has_v_big:bool=false;}
class support_Class616{v_list:Array<Record1623|null>=changetype<Array<Record1623|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1588=$object4246()){(this.v_list = []);
(this.v_ground = ($nullish4247=support_opts_622.v_ground,($nullish4247==null?(support_fn625):$nullish4247)));}
add(support_b_632:Record1623|null=null):void{let support_life_634:f64=($nullish4229=support_b_632!.v_life,(isNaN($nullish4229)?1.0:$nullish4229));
this.v_list.push($object4230(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1623|null=$get4232(this.v_list,support_i_646);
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
if(($logical4234=($logical4233=(support_b_648!.v_g <= f64(0.0)),$logical4233?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4234?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4235=(support_b_648!.v_bounce > f64(0.0)),$logical4235?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4236=this.v_list;for(let $i4237:i32=0;$i4237<$items4236.length;$i4237++){let support_b_660:Record1623|null=$items4236[$i4237];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4239(((($nullish4240=support_b_660!.v_ramp,($nullish4240==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4240))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4241(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4242(support_R_670,(f64(support_n_672) - f64(1.0))):$get4243(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4244(support_R_670,(f64(support_n_672) - f64(3.0))):$get4245(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1566{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1578{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1623{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1588{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4113:bool=false;
let $logical4122:f64=NaN;
let $logical4123:f64=NaN;
let $logical4142:bool=false;
let $nullish4150:f64=NaN;
let $nullish4151:f64=NaN;
let $logical4152:bool=false;
let $logical4153:bool=false;
let $logical4154:bool=false;
let $logical4155:bool=false;
let $logical4157:bool=false;
let $logical4159:bool=false;
let $logical4160:bool=false;
let $swap4173:Array<f64>=changetype<Array<f64>>(0);
let $logical4189:bool=false;
let $logical4195:bool=false;
let $logical4223:bool=false;
let $logical4226:bool=false;
let $nullish4229:f64=NaN;
let $logical4233:bool=false;
let $logical4234:bool=false;
let $logical4235:bool=false;
let $nullish4238:Array<f64>=changetype<Array<f64>>(0);
let $nullish4240:Array<f64>=changetype<Array<f64>>(0);
let $nullish4247:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_far_946:bool=false;
let scene_at_891:((a0:Record892,a1:f64)=>Array<f64>)=changetype<((a0:Record892,a1:f64)=>Array<f64>)>(0);
let scene_t_889:f64=NaN;
let scene_hits_887:Array<Record939>=changetype<Array<Record939>>(0);
let scene_stars_874:Array<Record892>=changetype<Array<Record892>>(0);
let scene_lights_859:Lights=changetype<Lights>(0);
let scene_ps_854:Particles=changetype<Particles>(0);
let scene_R_852:Rng=changetype<Rng>(0);
let scene_C_850:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4113=(numbers_t_412 <= f64(numbers_t0_413)),$logical4113?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4114((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4115()):Array<Array<f64>|null>{const $bind4116:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4116.v_jag)?0.22:$bind4116.v_jag);let shape_depth_482:f64=(isNaN($bind4116.v_depth)?5.0:$bind4116.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4117(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4119:Array<f64>|null=$get4118(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4119![0];let shape_ay_495:f64=$bind4119![1];const $bind4121:Array<f64>|null=$get4120(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4121![0];let shape_by_500:f64=$bind4121![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4125(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4122=shape_L_506,truth($logical4122)?$logical4122:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4123=shape_L_506,truth($logical4123)?$logical4123:1.0)))))) * f64(shape_off_508))))],$get4124(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4126()):Array<Array<Array<f64>|null>>{const $bind4127:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4127.v_count)?3.0:$bind4127.v_count);let shape_len_520:f64=(isNaN($bind4127.v_len)?20.0:$bind4127.v_len);let shape_jag_522:f64=(isNaN($bind4127.v_jag)?0.3:$bind4127.v_jag);let shape_spread_524:f64=(isNaN($bind4127.v_spread)?0.9:$bind4127.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4129:Array<f64>|null=$get4128(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4129![0];let shape_y_535:f64=$bind4129![1];const $bind4131:Array<f64>|null=$get4130(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4131![0];let shape_py_540:f64=$bind4131![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4132(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4137(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4139((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4140(support_R_704,(f64(support_n_706) - f64(2.0))):$get4141(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4142=(support_r_736 <= f64(0.0)),$logical4142?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4143((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4144(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4145(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4146(support_R_747,(f64(support_n_749) - f64(3.0))):$get4147(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2409=$object4148()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4149((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4150=support_opts_783.v_a,(isNaN($nullish4150)?1.0:$nullish4150));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4151=support_opts_783.v_glint,(isNaN($nullish4151)?-(1.0):$nullish4151));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4155=($logical4153=($logical4152=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4152?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4153?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4155?true:(($logical4154=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4154?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4156(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4157=(support_glint_802 >= f64(0.0)),$logical4157?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4158(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4160=($logical4159=(support_u_813 >= f64(0.0)),$logical4159?(support_u_813 <= f64(1.0)):false),$logical4160?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_create_833(scene_o_848:Record1002=changetype<Record1002>(0)):Record3405{scene_C_850=fit(scene_o_848.v_palette,8.0);scene_R_852=new Rng(scene_o_848.v_seed);
scene_ps_854=new Particles(scene_R_852,scene_fn857,[WHITE,$get4165(scene_C_850,6.0),$get4166(scene_C_850,5.0),$get4167(scene_C_850,4.0)],0);scene_lights_859=new Lights();
let scene_xs_861:Array<f64>=$from4170(scene_N_835,scene_fn866);
{let scene_i_870:f64=(f64(scene_N_835) - f64(1.0));for(;(scene_i_870 > f64(0.0));scene_i_870--){let scene_j_872:f64=scene_R_852.int(0.0,scene_i_870);
($swap4173=[$get4171(scene_xs_861,scene_j_872),$get4172(scene_xs_861,scene_i_870)],scene_xs_861[i32(scene_i_870)]=$swap4173[0],scene_xs_861[i32(scene_j_872)]=$swap4173[1]);}}
scene_stars_874=$array4174((scene_xs_861)!,scene_fn879);
scene_hits_887=[];
scene_t_889=0.0;
scene_at_891=scene_fn896;
scene_star_904
scene_hit_937
return $object4175(scene_fn957,scene_fn978,scene_fn994);
return changetype<Record3405>(0);}
function scene_fn857($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn866(scene___867:f64=NaN,scene_i_868:f64=NaN):f64{return (f64(-(scene_SPREAD_837)) + f64((f64(((f64((f64(((f64(scene_i_868) + f64(scene_R_852.range(0.2,0.8))))) * f64(2.0))) * f64(scene_SPREAD_837)))) / f64(scene_N_835))));
return NaN;}
function scene_fn879(scene_x_880:f64=NaN,scene_i_881:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record892{let scene_y_883:f64=scene_R_852.range(-(3.0),2.0);let scene_h_885:f64=(f64(scene_H_839) * f64(scene_R_852.range(0.85,1.0)));
return $object4176(scene_x_880,scene_y_883,(f64(scene_x_880) - f64((f64(scene_h_885) * f64(scene_SLANT_841)))),(f64(scene_y_883) - f64(scene_h_885)),(f64((f64(0.04) + f64((f64(scene_i_881) * f64(0.105))))) + f64(scene_R_852.range(0.0,0.05))),scene_R_852.range(0.3,0.4),false,scene_R_852.chance(0.35),scene_R_852.range(0.0,TAU));
return changetype<Record892>(0);}
function scene_fn896(scene_s_897:Record892=changetype<Record892>(0),scene_tt_898:f64=NaN):Array<f64>{let scene_q_900:f64=clamp((f64(((f64(scene_tt_898) - f64(scene_s_897.v_t0)))) / f64(scene_s_897.v_T)));let scene_e_902:f64=(f64(scene_q_900) * f64(((f64(0.35) + f64((f64(0.65) * f64(scene_q_900)))))));
return [(f64(scene_s_897.v_sx) + f64((f64(((f64(scene_s_897.v_x) - f64(scene_s_897.v_sx)))) * f64(scene_e_902)))),(f64(scene_s_897.v_sy) + f64((f64(((f64(scene_s_897.v_y) - f64(scene_s_897.v_sy)))) * f64(scene_e_902)))),scene_q_900];
return changetype<Array<f64>>(0);}
function scene_star_904(scene_p_909:Writer=changetype<Writer>(0),scene_s_910:Record892=changetype<Record892>(0)):f64{const $bind4177:Array<f64>=scene_at_891(scene_s_910,scene_t_889);let scene_x_913:f64=$bind4177[0];let scene_y_915:f64=$bind4177[1];let scene_q_917:f64=$bind4177[2];
let scene_n_919:f64=20.0;
{let scene_k_921:f64=scene_n_919;for(;(scene_k_921 >= f64(1.0));scene_k_921--){const $bind4178:Array<f64>=scene_at_891(scene_s_910,(f64(scene_t_889) - f64((f64(((f64(scene_k_921) * f64(scene_TRAIL_843)))) / f64(scene_n_919)))));let scene_ax_924:f64=$bind4178[0];let scene_ay_926:f64=$bind4178[1];const $bind4179:Array<f64>=scene_at_891(scene_s_910,(f64(scene_t_889) - f64((f64(((f64(((f64(scene_k_921) - f64(1.0)))) * f64(scene_TRAIL_843)))) / f64(scene_n_919)))));let scene_bx_929:f64=$bind4179[0];let scene_by_931:f64=$bind4179[1];let scene_u_933:f64=(f64(scene_k_921) / f64(scene_n_919));
if(((f64(scene_t_889) - f64((f64(((f64(scene_k_921) * f64(scene_TRAIL_843)))) / f64(scene_n_919)))) < f64(scene_s_910.v_t0)))continue;
let scene_c_935:f64=((scene_u_933 < f64(0.15))?WHITE:((scene_u_933 < f64(0.4))?$get4180(scene_C_850,6.0):((scene_u_933 < f64(0.7))?$get4181(scene_C_850,5.0):$get4182(scene_C_850,4.0))));
if((scene_u_933 < f64(((scene_s_910.v_big?0.55:0.35)))))scene_p_909.line((f64(scene_ax_924) + f64(1.0)),scene_ay_926,(f64(scene_bx_929) + f64(1.0)),scene_by_931,((scene_u_933 < f64(0.2))?$get4183(scene_C_850,6.0):$get4184(scene_C_850,5.0)),(f64(1.1) - f64((f64(scene_u_933) * f64(1.4)))));
scene_p_909.line(scene_ax_924,scene_ay_926,scene_bx_929,scene_by_931,scene_c_935,(f64(1.3) - f64(scene_u_933)));
if(((f64(scene_k_921) % f64(3.0)) == 0.0))scene_p_909.glow(scene_ax_924,scene_ay_926,(f64((f64(7.0) * f64(((f64(1.0) - f64(scene_u_933)))))) + f64(2.0)),$get4185(scene_C_850,5.0),(f64(0.3) * f64(((f64(1.0) - f64(scene_u_933))))));}}
if(scene_s_910.v_big)support_flare_604(scene_p_909,scene_x_913,scene_y_915,(f64(7.0) + f64((f64(1.5) * f64(sin((f64((f64(scene_t_889) * f64(40.0))) + f64(scene_s_910.v_ph))))))),0.8,scene_C_850);else sparkle(scene_p_909,scene_x_913,scene_y_915,(f64(3.5) + f64(sin((f64((f64(scene_t_889) * f64(40.0))) + f64(scene_s_910.v_ph))))),$get4186(scene_C_850,6.0),$get4187(scene_C_850,5.0),0.6);
scene_p_909.circle(scene_x_913,scene_y_915,(scene_s_910.v_big?1.6:1.1),WHITE);
scene_p_909.glow(scene_x_913,scene_y_915,(scene_s_910.v_big?18.0:13.0),$get4188(scene_C_850,5.0),0.6);
scene_p_909.glow(scene_x_913,scene_y_915,5.0,WHITE,0.35);
return scene_q_917;
return NaN;}
function scene_hit_937(scene_p_944:Writer=changetype<Writer>(0),scene_h_945:Record939=changetype<Record939>(0),$arg2:bool=false):void{scene_far_946=$arg2;let scene_k_948:f64=(f64(((f64(scene_t_889) - f64(scene_h_945.v_t)))) / f64(0.45));
if(($logical4189=(scene_k_948 < f64(0.0)),$logical4189?true:(scene_k_948 >= f64(1.0))))return;
support_band_606(scene_p_944,scene_h_945.v_x,scene_h_945.v_y,(f64(3.0) + f64((f64(((scene_h_945.v_big?22.0:16.0))) * f64(ease_outCubic(scene_k_948))))),0.26,Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_k_948)))))),(f64(1.15) - f64(scene_k_948)),[$get4190(scene_C_850,3.0),$get4191(scene_C_850,5.0),$get4192(scene_C_850,6.0),WHITE],scene_fn952,(scene_k_948 < f64(0.2)));}
function scene_fn952(scene_g_953:f64=NaN):bool{return ((sin(scene_g_953) < f64(0.0)) == scene_far_946);
return false;}
function scene_fn957(scene_dt_958:f64=NaN):void{(scene_t_889 += scene_dt_958);
{const $items4193=scene_stars_874;for(let $i4194:i32=0;$i4194<$items4193.length;$i4194++){let scene_s_960:Record892=$items4193[$i4194];{if(($logical4195=(scene_t_889 < f64(scene_s_960.v_t0)),$logical4195?true:scene_s_960.v_landed))continue;
const $bind4196:Array<f64>=scene_at_891(scene_s_960,scene_t_889);let scene_x_963:f64=$bind4196[0];let scene_y_965:f64=$bind4196[1];let scene_q_967:f64=$bind4196[2];
if(scene_R_852.chance(0.55))scene_ps_854.spawn(6.0,(f64(scene_x_963) + f64(scene_R_852.range(-(1.5),1.5))),(f64(scene_y_965) + f64(scene_R_852.range(-(1.5),1.5))),scene_R_852.range(-(12.0),12.0),scene_R_852.range(-(8.0),4.0),scene_R_852.range(0.35,0.7),[WHITE,$get4199(scene_C_850,6.0),$get4200(scene_C_850,5.0)][i32(Math.floor(scene_R_852.next()*[WHITE,$get4201(scene_C_850,6.0),$get4202(scene_C_850,5.0)].length))],(scene_R_852.chance(0.7)?scene_R_852.range(0.4,0.9):scene_R_852.range(1.2,1.8)));
if((scene_q_967 >= f64(1.0))){(scene_s_960.v_landed = true);
scene_hits_887.push($object4203(scene_s_960.v_x,scene_s_960.v_y,scene_t_889,scene_s_960.v_big));
scene_lights_859.add(scene_s_960.v_x,(f64(scene_s_960.v_y) - f64(12.0)),(scene_s_960.v_big?46.0:38.0),$get4205(scene_C_850,5.0),0.9,0.32);
scene_lights_859.add(scene_s_960.v_x,(f64(scene_s_960.v_y) - f64(3.0)),16.0,WHITE,0.8,0.08);
{let scene_i_969:f64=0.0;for(;(scene_i_969 < f64(((scene_s_960.v_big?14.0:9.0))));scene_i_969++){let scene_a_971:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_852.range(-(1.35),1.35)));let scene_sp_973:f64=scene_R_852.range(50.0,150.0);
scene_ps_854.spawn(0.0,scene_s_960.v_x,Math.min(-(1.0),(f64(scene_s_960.v_y) - f64(1.0))),(f64(cos(scene_a_971)) * f64(scene_sp_973)),(f64(sin(scene_a_971)) * f64(scene_sp_973)),scene_R_852.range(0.2,0.5));}}
{let scene_i_975:f64=0.0;for(;(scene_i_975 < f64(4.0));scene_i_975++)scene_ps_854.spawn(6.0,(f64(scene_s_960.v_x) + f64(scene_R_852.range(-(4.0),4.0))),(f64(scene_s_960.v_y) - f64(scene_R_852.range(2.0,8.0))),scene_R_852.range(-(15.0),15.0),-(scene_R_852.range(10.0,35.0)),scene_R_852.range(0.4,0.8),[WHITE,$get4207(scene_C_850,6.0)][i32(Math.floor(scene_R_852.next()*[WHITE,$get4208(scene_C_850,6.0)].length))],scene_R_852.range(0.8,2.0));}}}}}
scene_ps_854.update(scene_dt_958);
scene_lights_859.update(scene_dt_958);}
function scene_fn978(scene_p_979:Writer=changetype<Writer>(0)):void{let scene_k_981:f64=(f64(clamp((f64(scene_t_889) / f64(0.3)))) * f64(((f64(1.0) - f64(clamp((f64(((f64(scene_t_889) - f64(1.7)))) / f64(0.7))))))));
if((scene_k_981 > f64(0.0))){const $items4209=[-(36.0),0.0,36.0];for(let $i4210:i32=0;$i4210<$items4209.length;$i4210++){let scene_x_983:f64=$items4209[$i4210];scene_p_979.glow(scene_x_983,-(1.0),40.0,$get4211(scene_C_850,4.0),(f64(0.14) * f64(scene_k_981)));}}
{const $items4212=scene_hits_887;for(let $i4213:i32=0;$i4213<$items4212.length;$i4213++){let scene_h_985:Record939=$items4212[$i4213];scene_hit_937(scene_p_979,scene_h_985,true);}}
{const $items4214=scene_hits_887;for(let $i4215:i32=0;$i4215<$items4214.length;$i4215++){let scene_h_987:Record939=$items4214[$i4215];{let scene_k2_989:f64=(f64(1.0) - f64((f64(((f64(scene_t_889) - f64(scene_h_987.v_t)))) / f64(0.7))));
if((scene_k2_989 <= f64(0.0)))continue;
scene_p_979.dot(scene_h_987.v_x,scene_h_987.v_y,((scene_k2_989 > f64(0.6))?WHITE:$get4216(scene_C_850,6.0)),(f64(scene_k2_989) * f64(1.5)));
{const $items4217=[-(1.0),1.0];for(let $i4218:i32=0;$i4218<$items4217.length;$i4218++){let scene_dx_991:f64=$items4217[$i4218];scene_p_979.dot((f64(scene_h_987.v_x) + f64(scene_dx_991)),scene_h_987.v_y,$get4219(scene_C_850,5.0),(f64(scene_k2_989) * f64(1.2)));}}
scene_p_979.glow(scene_h_987.v_x,(f64(scene_h_987.v_y) - f64(1.0)),10.0,$get4220(scene_C_850,5.0),(f64(0.35) * f64(scene_k2_989)));}}}
scene_ps_854.draw(1);}
function scene_fn994(scene_p_995:Writer=changetype<Writer>(0)):void{{const $items4221=scene_stars_874;for(let $i4222:i32=0;$i4222<$items4221.length;$i4222++){let scene_s_997:Record892=$items4221[$i4222];if(($logical4223=(scene_t_889 >= f64(scene_s_997.v_t0)),$logical4223?!(scene_s_997.v_landed):false))scene_star_904(scene_p_995,scene_s_997);}}
{const $items4224=scene_hits_887;for(let $i4225:i32=0;$i4225<$items4224.length;$i4225++){let scene_h_999:Record939=$items4224[$i4225];{scene_hit_937(scene_p_995,scene_h_999,false);
let scene_k_1001:f64=(f64(((f64(scene_t_889) - f64(scene_h_999.v_t)))) / f64(0.22));
if(($logical4226=(scene_k_1001 < f64(0.0)),$logical4226?true:(scene_k_1001 >= f64(1.0))))continue;
if((scene_k_1001 < f64(0.35)))scene_p_995.circle(scene_h_999.v_x,(f64(scene_h_999.v_y) - f64(2.0)),(f64((f64(5.0) * f64(((f64(1.0) - f64((f64(scene_k_1001) / f64(0.35)))))))) + f64(1.0)),WHITE);
support_flare_604(scene_p_995,scene_h_999.v_x,(f64(scene_h_999.v_y) - f64(2.0)),(f64((f64(((scene_h_999.v_big?16.0:12.0))) * f64(pow((f64(1.0) - f64(scene_k_1001)),1.5)))) + f64(2.0)),(f64(1.0) - f64(scene_k_1001)),scene_C_850);}}}
scene_ps_854.draw(0);
scene_lights_859.draw();}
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
let support_PF_612:Record1566=$object4227(1.0,2.0,4.0);
let support_B_614:Record1578=$object4228(0.0,1.0,2.0);
let scene_N_835:f64=11.0;let scene_SPREAD_837:f64=46.0;let scene_H_839:f64=124.0;let scene_SLANT_841:f64=0.38;let scene_TRAIL_843:f64=0.17;
function $array4114(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4115():Record470{const r=new Record470();return r;}
function $get4117(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4118(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4120(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4124(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4125(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4126():Record511{const r=new Record511();return r;}
function $get4128(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4130(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4132(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4135(a0:f64):Record1489{const r=new Record1489();r.v_length=a0;return r;}
function $from4137(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4139(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4140(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4141(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4143(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4144(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4145(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4146(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4147(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4148():Record2409{const r=new Record2409();return r;}
function $array4149(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4156(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4162(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4161(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2837{const r=new Record2837();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4168(a0:f64):Record2867{const r=new Record2867();r.v_length=a0;return r;}
function $from4170(n:f64,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get4171(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4172(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4174(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record892)):Array<Record892>{const out=new Array<Record892>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object4175(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3405{const r=new Record3405();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object4176(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:bool,a8:f64):Record892{const r=new Record892();r.v_x=a0;r.v_y=a1;r.v_sx=a2;r.v_sy=a3;r.v_t0=a4;r.v_T=a5;r.v_landed=a6;r.has_v_landed=true;r.v_big=a7;r.has_v_big=true;r.v_ph=a8;return r;}
function $get4180(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4181(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4182(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4183(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4184(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4191(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4192(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4197(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4198(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4199(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4201(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4203(a0:f64,a1:f64,a2:f64,a3:bool):Record939{const r=new Record939();r.v_x=a0;r.v_y=a1;r.v_t=a2;r.v_big=a3;r.has_v_big=true;return r;}
function $get4205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4206(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4207(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4208(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4211(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4219(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4220(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4227(a0:f64,a1:f64,a2:f64):Record1566{const r=new Record1566();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4228(a0:f64,a1:f64,a2:f64):Record1578{const r=new Record1578();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4230(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1623|null,a12:f64,a13:f64):Record1623|null{const r=new Record1623();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4232(a:Array<Record1623|null>,i:f64):Record1623|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4239(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4241(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4242(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4243(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4244(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4245(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4246():Record1588{const r=new Record1588();return r;}
let savedFx:Record3405=changetype<Record3405>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1002();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_833(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
