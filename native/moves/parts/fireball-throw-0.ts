// Native port of arcane/spell-charge; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from "./../../magic/runtime";
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1802{v_length:f64=NaN;}
class Record2722{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record907{v_jag:f64=NaN;v_forks:f64=NaN;v_forkLen:f64=NaN;}
class Record3566{v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_w:f64=NaN;}
class Record949{v_halo:f64=NaN;v_body:f64=NaN;v_core:f64=NaN;v_glow:f64=NaN;}
class Record1314{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1936|null>=changetype<Array<Record1936|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1901=$object5555()){(this.v_list = []);
(this.v_ground = ($nullish5556=support_opts_622.v_ground,($nullish5556==null?(support_fn625):$nullish5556)));}
add(support_b_632:Record1936|null=null):void{let support_life_634:f64=($nullish5538=support_b_632!.v_life,(isNaN($nullish5538)?1.0:$nullish5538));
this.v_list.push($object5539(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1936|null=$get5541(this.v_list,support_i_646);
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
if(($logical5543=($logical5542=(support_b_648!.v_g <= f64(0.0)),$logical5542?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5543?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5544=(support_b_648!.v_bounce > f64(0.0)),$logical5544?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5545=this.v_list;for(let $i5546:i32=0;$i5546<$items5545.length;$i5546++){let support_b_660:Record1936|null=$items5545[$i5546];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5548(((($nullish5549=support_b_660!.v_ramp,($nullish5549==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5549))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5550(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5551(support_R_670,(f64(support_n_672) - f64(1.0))):$get5552(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5553(support_R_670,(f64(support_n_672) - f64(3.0))):$get5554(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1879{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1891{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record3807{v_length:f64=NaN;}
class Record1936{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1901{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5409:bool=false;
let $logical5418:f64=NaN;
let $logical5419:f64=NaN;
let $logical5438:bool=false;
let $nullish5446:f64=NaN;
let $nullish5447:f64=NaN;
let $logical5448:bool=false;
let $logical5449:bool=false;
let $logical5450:bool=false;
let $logical5451:bool=false;
let $logical5453:bool=false;
let $logical5455:bool=false;
let $logical5456:bool=false;
let $logical5457:f64=NaN;
let $logical5458:f64=NaN;
let $logical5463:bool=false;
let $logical5480:bool=false;
let $logical5481:bool=false;
let $logical5500:bool=false;
let $nullish5538:f64=NaN;
let $logical5542:bool=false;
let $logical5543:bool=false;
let $logical5544:bool=false;
let $nullish5547:Array<f64>=changetype<Array<f64>>(0);
let $nullish5549:Array<f64>=changetype<Array<f64>>(0);
let $nullish5556:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_spin_1237:f64=NaN;
let scene_d0_1235:f64=NaN;
let scene_a0_1233:f64=NaN;
let scene_spin_1194:f64=NaN;
let scene_d0_1192:f64=NaN;
let scene_a0_1190:f64=NaN;
let scene_y_1174:f64=NaN;
let scene_x_1172:f64=NaN;
let scene_r_1168:f64=NaN;
let scene_C_1156:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1152:Writer=changetype<Writer>(0);
let scene_i_1075:f64=NaN;
let scene_C_1068:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1052:f64=NaN;
let shared_glowK_959:f64=NaN;
let shared_k_958:f64=NaN;
let shared_cols_957:Record949=changetype<Record949>(0);
let shared_paths_956:Array<Record3566|null>=changetype<Array<Record3566|null>>(0);
let shared_p_955:Writer=changetype<Writer>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5409=(numbers_t_412 <= f64(numbers_t0_413)),$logical5409?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5410((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Rng=changetype<Rng>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5411()):Array<Array<f64>|null>{const $bind5412:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5412.v_jag)?0.22:$bind5412.v_jag);let shape_depth_482:f64=(isNaN($bind5412.v_depth)?5.0:$bind5412.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5413(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5415:Array<f64>|null=$get5414(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5415![0];let shape_ay_495:f64=$bind5415![1];const $bind5417:Array<f64>|null=$get5416(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5417![0];let shape_by_500:f64=$bind5417![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5421(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5418=shape_L_506,truth($logical5418)?$logical5418:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5419=shape_L_506,truth($logical5419)?$logical5419:1.0)))))) * f64(shape_off_508))))],$get5420(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Rng=changetype<Rng>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5422()):Array<Array<Array<f64>|null>>{const $bind5423:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5423.v_count)?3.0:$bind5423.v_count);let shape_len_520:f64=(isNaN($bind5423.v_len)?20.0:$bind5423.v_len);let shape_jag_522:f64=(isNaN($bind5423.v_jag)?0.3:$bind5423.v_jag);let shape_spread_524:f64=(isNaN($bind5423.v_spread)?0.9:$bind5423.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5425:Array<f64>|null=$get5424(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5425![0];let shape_y_535:f64=$bind5425![1];const $bind5427:Array<f64>|null=$get5426(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5427![0];let shape_py_540:f64=$bind5427![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.next() < f64(0.5))?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5428(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5433(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5435((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5436(support_R_704,(f64(support_n_706) - f64(2.0))):$get5437(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5438=(support_r_736 <= f64(0.0)),$logical5438?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5439((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5440(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5441(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5442(support_R_747,(f64(support_n_749) - f64(3.0))):$get5443(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2722=$object5444()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5445((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5446=support_opts_783.v_a,(isNaN($nullish5446)?1.0:$nullish5446));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5447=support_opts_783.v_glint,(isNaN($nullish5447)?-(1.0):$nullish5447));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5451=($logical5449=($logical5448=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5448?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5449?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5451?true:(($logical5450=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5450?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5452(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5453=(support_glint_802 >= f64(0.0)),$logical5453?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5454(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5456=($logical5455=(support_u_813 >= f64(0.0)),$logical5455?(support_u_813 <= f64(1.0)):false),$logical5456?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_mote_833(shared_p_853:Writer=changetype<Writer>(0),shared_x_854:f64=NaN,shared_y_855:f64=NaN,shared_vx_856:f64=NaN,shared_vy_857:f64=NaN,shared_c_858:f64=NaN,shared_size_859:f64=1.0,shared_k_860:f64=1.0,shared_glow_861:f64=0.4):void{let shared_sp_863:f64=($logical5457=hypot(shared_vx_856,shared_vy_857),truth($logical5457)?$logical5457:1.0);let shared_ux_865:f64=(f64(shared_vx_856) / f64(shared_sp_863));let shared_uy_867:f64=(f64(shared_vy_857) / f64(shared_sp_863));let shared_len_869:f64=(f64(Math.min(16.0,(f64(0.5) + f64((f64(shared_sp_863) * f64(0.026)))))) * f64(shared_size_859));let shared_a_871:f64=((shared_k_860 < f64(0.35))?(f64(shared_k_860) / f64(0.35)):1.0);
if((shared_len_869 > f64(1.2)))shared_p_853.line((f64(shared_x_854) - f64((f64(shared_ux_865) * f64(shared_len_869)))),(f64(shared_y_855) - f64((f64(shared_uy_867) * f64(shared_len_869)))),(f64(shared_x_854) - f64((f64((f64(shared_ux_865) * f64(shared_len_869))) * f64(0.35)))),(f64(shared_y_855) - f64((f64((f64(shared_uy_867) * f64(shared_len_869))) * f64(0.35)))),scale(shared_c_858,0.55),shared_a_871);
shared_p_853.line((f64(shared_x_854) - f64((f64((f64(shared_ux_865) * f64(shared_len_869))) * f64(0.4)))),(f64(shared_y_855) - f64((f64((f64(shared_uy_867) * f64(shared_len_869))) * f64(0.4)))),shared_x_854,shared_y_855,shared_c_858,shared_a_871);
if((shared_glow_861 > f64(0.0)))shared_p_853.glow(shared_x_854,shared_y_855,(f64(2.5) + f64(shared_size_859)),shared_c_858,(f64(shared_glow_861) * f64(shared_k_860)));}
function shared_streak_835(shared_p_883:Writer=changetype<Writer>(0),shared_x_884:f64=NaN,shared_y_885:f64=NaN,shared_vx_886:f64=NaN,shared_vy_887:f64=NaN,shared_c_888:f64=NaN,shared_a_889:f64=1.0,shared_maxLen_890:f64=7.0,shared_glow_891:f64=0.4):void{let shared_sp_893:f64=($logical5458=hypot(shared_vx_886,shared_vy_887),truth($logical5458)?$logical5458:1.0);let shared_ux_895:f64=(f64(shared_vx_886) / f64(shared_sp_893));let shared_uy_897:f64=(f64(shared_vy_887) / f64(shared_sp_893));let shared_L_899:f64=clamp((f64(shared_sp_893) / f64(30.0)),1.0,shared_maxLen_890);
{let shared_d_901:f64=shared_L_899;for(;(shared_d_901 >= f64(0.0));(shared_d_901 -= 0.5))shared_p_883.dot((f64(shared_x_884) - f64((f64(shared_ux_895) * f64(shared_d_901)))),(f64(shared_y_885) - f64((f64(shared_uy_897) * f64(shared_d_901)))),((shared_d_901 < f64(1.0))?WHITE:((shared_d_901 < f64((f64(shared_L_899) * f64(0.5))))?shared_c_888:scale(shared_c_888,0.6))),(f64((((shared_d_901 < f64((f64(shared_L_899) * f64(0.5))))?1.0:(f64(1.2) - f64((f64(shared_d_901) / f64(shared_L_899))))))) * f64(shared_a_889)));}
if((shared_glow_891 > f64(0.0)))shared_p_883.glow(shared_x_884,shared_y_885,4.0,shared_c_888,(f64(shared_glow_891) * f64(shared_a_889)));}
function shared_arc_837(shared_r_911:Rng=changetype<Rng>(0),shared_x0_912:f64=NaN,shared_y0_913:f64=NaN,shared_x1_914:f64=NaN,shared_y1_915:f64=NaN,$arg5:Record907=$object5459()):Array<Record3566|null>{const $bind5460:Record907=$arg5;let shared_jag_917:f64=(isNaN($bind5460.v_jag)?0.3:$bind5460.v_jag);let shared_forks_919:f64=(isNaN($bind5460.v_forks)?1.0:$bind5460.v_forks);let shared_forkLen_921:f64=(isNaN($bind5460.v_forkLen)?0.5:$bind5460.v_forkLen);let shared_L_923:f64=hypot((f64(shared_x1_914) - f64(shared_x0_912)),(f64(shared_y1_915) - f64(shared_y0_913)));let shared_depth_925:f64=Math.max(1.0,Math.min(5.0,round(Math.log2((f64(shared_L_923) / f64(1.5))))));let shared_main_927:Array<Array<f64>|null>=shape_bolt_456(shared_r_911,shared_x0_912,shared_y0_913,shared_x1_914,shared_y1_915,$object5461(shared_jag_917,shared_depth_925));
let shared_out_929:Array<Record3566|null>=[$object5462(shared_main_927,1.0)];
{let shared_k_931:f64=0.0;for(;($logical5463=(shared_k_931 < f64(shared_forks_919)),$logical5463?(shared_main_927.length > f64(3.0)):false);shared_k_931++){if((shared_r_911.next() > f64(0.7)))continue;
let shared_i_933:f64=(f64(1.0) + f64(Math.floor((f64(shared_r_911.next()) * f64(((f64(shared_main_927.length) - f64(2.0))))))));const $bind5465:Array<f64>|null=$get5464(shared_main_927,shared_i_933);let shared_x_936:f64=$bind5465![0];let shared_y_938:f64=$bind5465![1];const $bind5467:Array<f64>|null=$get5466(shared_main_927,(f64(shared_i_933) - f64(1.0)));let shared_px_941:f64=$bind5467![0];let shared_py_943:f64=$bind5467![1];
let shared_a_945:f64=(f64(atan2((f64(shared_y_938) - f64(shared_py_943)),(f64(shared_x_936) - f64(shared_px_941)))) + f64((f64((((shared_r_911.next() < f64(0.5))?-(1.0):1.0))) * f64(((f64(0.4) + f64((f64(shared_r_911.next()) * f64(0.6)))))))));let shared_l_947:f64=(f64((f64((f64(shared_L_923) * f64(shared_forkLen_921))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shared_r_911.next())))))))) * f64(((f64(1.0) - f64((f64(shared_i_933) / f64(shared_main_927.length)))))));
if((shared_l_947 > f64(1.5)))shared_out_929.push($object5468(shape_bolt_456(shared_r_911,shared_x_936,shared_y_938,(f64(shared_x_936) + f64((f64(cos(shared_a_945)) * f64(shared_l_947)))),(f64(shared_y_938) + f64((f64(sin(shared_a_945)) * f64(shared_l_947)))),$object5469((f64(shared_jag_917) * f64(1.1)),Math.max(1.0,(f64(shared_depth_925) - f64(2.0))))),0.55));}}
return shared_out_929;
return changetype<Array<Record3566|null>>(0);}
function shared_drawArc_839($arg0:Writer=changetype<Writer>(0),$arg1:Array<Record3566|null>=changetype<Array<Record3566|null>>(0),$arg2:Record949=changetype<Record949>(0),$arg3:f64=1.0,$arg4:f64=0.5):void{shared_p_955=$arg0;shared_paths_956=$arg1;shared_cols_957=$arg2;shared_k_958=$arg3;shared_glowK_959=$arg4;let shared_steps_961:((a0:((a0:f64,a1:f64,a2:Record3566|null,a3:f64,a4:bool)=>void))=>void)=shared_fn965;
if((shared_k_958 > f64(0.45)))shared_steps_961(shared_fn990);
if((shared_k_958 > f64(0.25)))shared_steps_961(shared_fn1004);
shared_steps_961(shared_fn1015);}
function shared_fn965(shared_fn_966:((a0:f64,a1:f64,a2:Record3566|null,a3:f64,a4:bool)=>void)=changetype<((a0:f64,a1:f64,a2:Record3566|null,a3:f64,a4:bool)=>void)>(0)):void{{const $items5471=shared_paths_956;for(let $i5472:i32=0;$i5472<$items5471.length;$i5472++){let shared_path_968:Record3566|null=$items5471[$i5472];{let shared_i_970:f64=0.0;for(;(shared_i_970 < f64((f64(shared_path_968!.v_pts.length) - f64(1.0))));shared_i_970++){const $bind5474:Array<f64>|null=$get5473(shared_path_968!.v_pts,shared_i_970);let shared_ax_973:f64=$bind5474![0];let shared_ay_975:f64=$bind5474![1];const $bind5476:Array<f64>|null=$get5475(shared_path_968!.v_pts,(f64(shared_i_970) + f64(1.0)));let shared_bx_978:f64=$bind5476![0];let shared_by_980:f64=$bind5476![1];let shared_l_982:f64=Math.max(1.0,hypot((f64(shared_bx_978) - f64(shared_ax_973)),(f64(shared_by_980) - f64(shared_ay_975))));
{let shared_d_984:f64=0.0;for(;(shared_d_984 <= f64(shared_l_982));(shared_d_984 += 0.5))shared_fn_966((f64(shared_ax_973) + f64((f64(((f64(((f64(shared_bx_978) - f64(shared_ax_973)))) * f64(shared_d_984)))) / f64(shared_l_982)))),(f64(shared_ay_975) + f64((f64(((f64(((f64(shared_by_980) - f64(shared_ay_975)))) * f64(shared_d_984)))) / f64(shared_l_982)))),shared_path_968,shared_i_970,(shared_d_984 == 0.0));}}}}}}
function shared_fn990(shared_x_991:f64=NaN,shared_y_992:f64=NaN,shared_path_993:Record3566|null=null,$arg3:f64=NaN,$arg4:bool=false):void{if((shared_path_993!.v_w >= f64(1.0))){const $items5477=shared_CROSS_841;for(let $i5478:i32=0;$i5478<$items5477.length;$i5478++){const $bind5479:Array<f64>=$items5477[$i5478];let shared_dx_996:f64=$bind5479[0];let shared_dy_998:f64=$bind5479[1];shared_p_955.dot((f64(shared_x_991) + f64((f64(shared_dx_996) * f64(1.5)))),(f64(shared_y_992) + f64((f64(shared_dy_998) * f64(1.5)))),shared_cols_957.v_halo,(f64(((f64(shared_k_958) - f64(0.45)))) * f64(1.6)));}}}
function shared_fn1004(shared_x_1005:f64=NaN,shared_y_1006:f64=NaN,shared_path_1007:Record3566|null=null,$arg3:f64=NaN,$arg4:bool=false):void{if((shared_path_1007!.v_w > f64(0.4)))((shared_p_955.dot((f64(shared_x_1005) + f64(1.0)),shared_y_1006,shared_cols_957.v_body) , shared_p_955.dot(shared_x_1005,(f64(shared_y_1006) + f64(1.0)),shared_cols_957.v_body)));}
function shared_fn1015(shared_x_1016:f64=NaN,shared_y_1017:f64=NaN,shared_path_1018:Record3566|null=null,shared_i_1019:f64=NaN,shared_first_1020:bool=false):void{shared_p_955.px(shared_x_1016,shared_y_1017,(($logical5480=(shared_path_1018!.v_w >= f64(1.0)),$logical5480?(shared_k_958 > f64(0.3)):false)?shared_cols_957.v_core:shared_cols_957.v_body));
if(($logical5481=shared_first_1020,$logical5481?((f64(shared_i_1019) % f64(3.0)) == 0.0):false))shared_p_955.glow(shared_x_1016,shared_y_1017,(f64((((shared_path_1018!.v_w >= f64(1.0))?9.0:5.0))) * f64(((f64(0.5) + f64((f64(shared_k_958) * f64(0.5))))))),shared_cols_957.v_glow,(f64((f64(shared_glowK_959) * f64(shared_k_958))) * f64(shared_path_1018!.v_w)));}
function scene_fn1043(scene___1044:f64=NaN,scene_k_1045:f64=NaN):f64{return (f64((f64(((f64(scene_k_1045) * f64(scene_D_1028)))) / f64(scene_RINGS_1034))) + f64(scene_RT_1036));
return NaN;}
function scene_fn1051($arg0:f64=NaN):f64{scene_t_1052=$arg0;return $variadic5482($array5483((scene_landings_1038)!,scene_fn1056));
return NaN;}
function scene_fn1056(scene_l_1057:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return ((f64(((f64(((f64(((f64(scene_t_1052) - f64(scene_l_1057)))) % f64(scene_D_1028)))) + f64(scene_D_1028)))) % f64(scene_D_1028)));
return NaN;}
function scene_orb_1022(scene_p_1067:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_x_1069:f64=NaN,scene_y_1070:f64=NaN,scene_r_1071:f64=NaN,scene_t_1072:f64=NaN,scene_ph_1073:f64=NaN):void{scene_C_1068=$arg1;{scene_i_1075=0.0;for(;(scene_i_1075 < f64(8.0));scene_i_1075++){let scene_a_1077:f64=(f64((f64(((f64(scene_i_1075) / f64(8.0)))) * f64(TAU))) + f64((f64((f64(scene_ph_1073) * f64(((f64(TAU) / f64(8.0)))))) * f64(3.0))));let scene_l_1079:f64=(f64(((f64(1.5) + f64((f64(4.5) * f64(Math.abs(loopNoise(scene_ph_1073,3.0,(f64((f64(scene_i_1075) * f64(7.0))) + f64(1.0)))))))))) * f64(((truth((f64(scene_i_1075) % f64(2.0)))?0.7:1.0))));
let scene_x0_1081:f64=(f64(scene_x_1069) + f64((f64(cos(scene_a_1077)) * f64(((f64(scene_r_1071) + f64(1.2)))))));let scene_y0_1083:f64=(f64(scene_y_1070) + f64((f64(sin(scene_a_1077)) * f64(((f64(scene_r_1071) + f64(1.2)))))));
scene_p_1067.lineBoth(scene_x0_1081,scene_y0_1083,(f64(scene_x0_1081) + f64((f64(cos(scene_a_1077)) * f64(scene_l_1079)))),(f64(scene_y0_1083) + f64((f64(sin(scene_a_1077)) * f64(scene_l_1079)))),scene_fn1087,scene_fn1092);}}
scene_p_1067.circle(scene_x_1069,scene_y_1070,(f64(scene_r_1071) + f64(1.3)),$get5484(scene_C_1068,4.0));
scene_p_1067.circle(scene_x_1069,scene_y_1070,(f64(scene_r_1071) + f64(0.3)),$get5485(scene_C_1068,5.0));
scene_p_1067.circle((f64(scene_x_1069) - f64((f64(scene_r_1071) * f64(0.12)))),(f64(scene_y_1070) - f64((f64(scene_r_1071) * f64(0.12)))),(f64(scene_r_1071) * f64(0.8)),$get5486(scene_C_1068,6.0));
scene_p_1067.circle(scene_x_1069,scene_y_1070,(f64(scene_r_1071) * f64(0.5)),WHITE);
let scene_R_1095:Rng=rng(Math.floor((f64(scene_t_1072) * f64(15.0))),77.0);
{let scene_i_1097:f64=0.0;for(;(scene_i_1097 < f64(3.0));scene_i_1097++){let scene_a_1099:f64=scene_R_1095.range(0.0,TAU);let scene_pts_1101:Array<Array<f64>|null>=$get5487(shared_arc_837(scene_R_1095,(f64(scene_x_1069) + f64((f64((f64(cos(scene_a_1099)) * f64(scene_r_1071))) * f64(0.4)))),(f64(scene_y_1070) + f64((f64((f64(sin(scene_a_1099)) * f64(scene_r_1071))) * f64(0.4)))),(f64(scene_x_1069) + f64((f64(cos((f64(scene_a_1099) + f64(scene_R_1095.range(-(0.6),0.6))))) * f64(((f64(scene_r_1071) + f64(0.6))))))),(f64(scene_y_1070) + f64((f64(sin((f64(scene_a_1099) + f64(scene_R_1095.range(-(0.6),0.6))))) * f64(((f64(scene_r_1071) + f64(0.6))))))),$object5488(0.45,0.0)),0.0)!.v_pts;
scene_p_1067.polylineColor(changetype<Array<Array<f64>>>(scene_pts_1101),scene_fn1105);}}
scene_p_1067.px((f64(scene_x_1069) - f64((f64(scene_r_1071) * f64(0.5)))),(f64(scene_y_1070) - f64((f64(scene_r_1071) * f64(0.62)))),WHITE);}
function scene_fn1087(scene_u_1088:f64=NaN):f64{return (((scene_u_1088 < f64(0.4))?$get5489(scene_C_1068,6.0):(truth((f64(scene_i_1075) % f64(2.0)))?$get5490(scene_C_1068,4.0):$get5491(scene_C_1068,5.0))));
return NaN;}
function scene_fn1092(scene_u_1093:f64=NaN):f64{return (((scene_u_1093 < f64(0.6))?1.0:(f64(1.6) - f64(scene_u_1093))));
return NaN;}
function scene_fn1105(scene_u_1106:f64=NaN):f64{return (((scene_u_1106 < f64(0.6))?WHITE:$get5492(scene_C_1068,6.0)));
return NaN;}
function scene_ringAt_1024(scene_p_1117:Writer=changetype<Writer>(0),scene_C_1118:Array<f64>=changetype<Array<f64>>(0),scene_x_1119:f64=NaN,scene_y_1120:f64=NaN,scene_rr_1121:f64=NaN,scene_sy_1122:f64=NaN,scene_rot_1123:f64=NaN,scene_q_1124:f64=NaN):void{let scene_n_1126:f64=Math.ceil((f64((f64(scene_rr_1121) * f64(TAU))) * f64(1.4)));let scene_c_1128:f64=cos(scene_rot_1123);let scene_s_1130:f64=sin(scene_rot_1123);
let scene_col_1132:f64=((scene_q_1124 > f64(0.85))?WHITE:((scene_q_1124 > f64(0.55))?$get5493(scene_C_1118,6.0):$get5494(scene_C_1118,5.0)));let scene_a_1134:f64=Math.min(1.0,(f64(scene_q_1124) * f64(3.0)));
{let scene_j_1136:f64=0.0;for(;(scene_j_1136 < f64(scene_n_1126));scene_j_1136++){let scene_g_1138:f64=(f64(((f64(scene_j_1136) / f64(scene_n_1126)))) * f64(TAU));let scene_lx_1140:f64=(f64(cos(scene_g_1138)) * f64(scene_rr_1121));let scene_ly_1142:f64=(f64((f64(sin(scene_g_1138)) * f64(scene_rr_1121))) * f64(scene_sy_1122));let scene_px_1144:f64=(f64((f64(scene_x_1119) + f64((f64(scene_lx_1140) * f64(scene_c_1128))))) - f64((f64(scene_ly_1142) * f64(scene_s_1130))));let scene_py_1146:f64=(f64((f64(scene_y_1120) + f64((f64(scene_lx_1140) * f64(scene_s_1130))))) + f64((f64(scene_ly_1142) * f64(scene_c_1128))));
if((scene_py_1146 > f64(-(0.5))))continue;
scene_p_1117.dot(scene_px_1144,scene_py_1146,scene_col_1132,scene_a_1134);
if(((f64(scene_j_1136) % f64(10.0)) == 0.0))scene_p_1117.glow(scene_px_1144,scene_py_1146,5.0,$get5495(scene_C_1118,5.0),(f64(0.12) * f64(scene_a_1134)));}}}
function scene_draw_1026($arg0:Writer=changetype<Writer>(0),scene_t_1153:f64=NaN,scene_o_1154:Record1314=changetype<Record1314>(0)):void{scene_p_1152=$arg0;scene_C_1156=fit(scene_o_1154.v_palette,8.0);let scene_ph_1158:f64=(f64(scene_t_1153) / f64(scene_D_1028));let scene_S_1160:f64=scene_o_1154.v_seed;let scene_f_1162:f64=Math.floor((f64(scene_t_1153) * f64(30.0)));
let scene_since_1164:f64=scene_sinceLast_1047(scene_t_1153);let scene_swell_1166:f64=(f64(exp(-((pow(((f64(scene_since_1164) / f64(0.07))),2.0))))) + f64((f64(0.5) * f64(exp(-((pow(((f64(scene_since_1164) / f64(0.18))),2.0))))))));
scene_r_1168=(f64((f64(6.1) + f64((f64(0.5) * f64(sin((f64((f64(scene_ph_1158) * f64(TAU))) * f64(4.0)))))))) + f64((f64(1.4) * f64(scene_swell_1166))));
let scene_jit_1170:f64=((scene_swell_1166 > f64(0.4))?((truth((f64(scene_f_1162) % f64(2.0)))?1.0:-(1.0))):0.0);scene_x_1172=(f64(scene_HX_1030) + f64(scene_jit_1170));scene_y_1174=scene_HY_1032;
$cycle5496(scene_t_1153,scene_D_1028,110.0,(f64((f64(scene_S_1160) * f64(3.0))) + f64(1.0)),scene_fn1178,scene_fn1185);
$cycle5497(scene_t_1153,scene_D_1028,56.0,(f64((f64(scene_S_1160) * f64(3.0))) + f64(2.0)),scene_fn1221,scene_fn1228);
{let scene_k_1264:f64=0.0;for(;(scene_k_1264 < f64(scene_RINGS_1034));scene_k_1264++){const $items5498=[-(scene_D_1028),0.0];for(let $i5499:i32=0;$i5499<$items5498.length;$i5499++){let scene_off_1266:f64=$items5498[$i5499];{let scene_q_1268:f64=(f64(((f64((f64(scene_t_1153) - f64((f64(((f64(scene_k_1264) * f64(scene_D_1028)))) / f64(scene_RINGS_1034))))) - f64(scene_off_1266)))) / f64(scene_RT_1036));
if(($logical5500=(scene_q_1268 < f64(0.0)),$logical5500?true:(scene_q_1268 >= f64(1.0))))continue;
let scene_rr_1270:f64=(f64((f64(scene_r_1168) + f64(1.5))) + f64((f64(22.0) * f64(((f64(1.0) - f64(ease_inQuad(scene_q_1268))))))));let scene_shape_1272:Array<f64>|null=$get5501([[1.0,0.0],[0.38,0.55],[1.0,0.0],[0.42,-(0.7)]],scene_k_1264);
scene_ringAt_1024(scene_p_1152,scene_C_1156,scene_x_1172,scene_y_1174,scene_rr_1270,$get5502(scene_shape_1272,0.0),$get5503(scene_shape_1272,1.0),scene_q_1268);}}}}
scene_orb_1022(scene_p_1152,scene_C_1156,scene_x_1172,scene_y_1174,scene_r_1168,scene_t_1153,scene_ph_1158);
let scene_w_1274:f64=Math.floor((f64(scene_f_1162) / f64(2.0)));let scene_Rw_1276:Rng=rng(scene_S_1160,scene_w_1274,3.0);let scene_n_1278:f64=(f64((((scene_Rw_1276.next() < f64(0.6))?1.0:0.0))) + f64((((scene_swell_1166 > f64(0.3))?1.0:0.0))));let scene_fresh_1280:f64=(((f64(scene_f_1162) % f64(2.0)) == 0.0)?0.8:0.4);
{let scene_i_1282:f64=0.0;for(;(scene_i_1282 < f64(scene_n_1278));scene_i_1282++){let scene_a_1284:f64=scene_Rw_1276.range(0.0,TAU);let scene_L_1286:f64=(f64(scene_Rw_1276.range(5.0,10.0)) * f64(((f64(1.0) + f64((f64(scene_swell_1166) * f64(0.4)))))));let scene_a1_1288:f64=(f64(scene_a_1284) + f64(scene_Rw_1276.range(-(0.5),0.5)));
let scene_x0_1290:f64=(f64(scene_x_1172) + f64((f64(cos(scene_a_1284)) * f64(((f64(scene_r_1168) + f64(0.5)))))));let scene_y0_1292:f64=(f64(scene_y_1174) + f64((f64(sin(scene_a_1284)) * f64(((f64(scene_r_1168) + f64(0.5)))))));let scene_x1_1294:f64=(f64(scene_x0_1290) + f64((f64(cos(scene_a1_1288)) * f64(scene_L_1286))));let scene_y1_1296:f64=Math.min(-(2.0),(f64(scene_y0_1292) + f64((f64(sin(scene_a1_1288)) * f64(scene_L_1286)))));
shared_drawArc_839(scene_p_1152,shared_arc_837(scene_Rw_1276,scene_x0_1290,scene_y0_1292,scene_x1_1294,scene_y1_1296,$object5504(0.35,((scene_Rw_1276.next() < f64(0.5))?1.0:0.0))),$object5505(WHITE,$get5506(scene_C_1156,5.0),$get5507(scene_C_1156,3.0),$get5508(scene_C_1156,5.0)),scene_fresh_1280,0.3);}}
$cycle5509(scene_t_1153,scene_D_1028,7.0,(f64((f64(scene_S_1160) * f64(3.0))) + f64(4.0)),0.22,scene_fn1302);
if((scene_since_1164 < f64(0.07)))sparkle(scene_p_1152,scene_x_1172,scene_y_1174,(f64(4.0) + f64((f64(6.0) * f64(((f64(1.0) - f64((f64(scene_since_1164) / f64(0.07))))))))),$get5510(scene_C_1156,6.0),$get5511(scene_C_1156,5.0),0.5);
let scene_pulse_1313:f64=(f64((f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(scene_ph_1158) * f64(TAU))) * f64(4.0)))))))) + f64((f64(0.2) * f64(scene_swell_1166))));
scene_p_1152.glow(scene_x_1172,scene_y_1174,46.0,$get5512(scene_C_1156,4.0),(f64(0.26) * f64(scene_pulse_1313)));
scene_p_1152.glowRing(scene_x_1172,scene_y_1174,(f64(scene_r_1168) + f64(3.0)),8.0,$get5513(scene_C_1156,5.0),(f64(0.3) * f64(scene_pulse_1313)));
scene_p_1152.glow(scene_x_1172,scene_y_1174,scene_r_1168,$get5514(scene_C_1156,6.0),0.12);
scene_p_1152.glow(scene_HX_1030,-(1.0),22.0,$get5515(scene_C_1156,5.0),(f64(0.16) * f64(scene_pulse_1313)));}
function scene_fn1178(scene_g_1179:Rng=changetype<Rng>(0)):f64{return scene_g_1179.range(0.2,0.34);
return NaN;}
function scene_fn1185(scene_age_1186:f64=NaN,scene_life_1187:f64=NaN,scene_R_1188:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_a0_1190=scene_R_1188.range(2.8,5.75);scene_d0_1192=scene_R_1188.range(20.0,52.0);scene_spin_1194=scene_R_1188.range(0.6,1.3);
let scene_pos_1196:((a0:f64)=>Array<f64>)=scene_fn1200;
let scene_q_1207:f64=(f64(scene_age_1186) / f64(scene_life_1187));const $bind5516:Array<f64>=scene_pos_1196(scene_q_1207);let scene_px_1210:f64=$bind5516[0];let scene_py_1212:f64=$bind5516[1];const $bind5517:Array<f64>=scene_pos_1196(Math.min(1.0,(f64(scene_q_1207) + f64(0.02))));let scene_qx_1215:f64=$bind5517[0];let scene_qy_1217:f64=$bind5517[1];
shared_streak_835(scene_p_1152,scene_px_1210,scene_py_1212,(f64(((f64(scene_qx_1215) - f64(scene_px_1210)))) / f64(((f64(0.02) * f64(scene_life_1187))))),(f64(((f64(scene_qy_1217) - f64(scene_py_1212)))) / f64(((f64(0.02) * f64(scene_life_1187))))),(scene_R_1188.chance(0.55)?$get5518(scene_C_1156,6.0):$get5519(scene_C_1156,5.0)),(f64(Math.min(1.0,(f64(scene_q_1207) * f64(4.0)))) * f64(((f64(1.0) - f64(smooth(0.9,1.0,scene_q_1207)))))),7.0,(f64(0.4) * f64(((f64(1.0) - f64(smooth(0.6,0.9,scene_q_1207)))))));}
function scene_fn1200(scene_q_1201:f64=NaN):Array<f64>{let scene_a_1203:f64=(f64(scene_a0_1190) + f64((f64((f64(scene_spin_1194) * f64(scene_q_1201))) * f64(scene_q_1201))));let scene_d_1205:f64=(f64((f64(scene_d0_1192) * f64(((f64(1.0) - f64((f64(scene_q_1201) * f64(scene_q_1201)))))))) + f64(scene_r_1168));
return [(f64(scene_HX_1030) + f64((f64(cos(scene_a_1203)) * f64(scene_d_1205)))),(f64(scene_HY_1032) + f64((f64((f64(sin(scene_a_1203)) * f64(scene_d_1205))) * f64(0.92))))];
return changetype<Array<f64>>(0);}
function scene_fn1221(scene_g_1222:Rng=changetype<Rng>(0)):f64{return scene_g_1222.range(0.4,0.7);
return NaN;}
function scene_fn1228(scene_age_1229:f64=NaN,scene_life_1230:f64=NaN,scene_R_1231:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_a0_1233=scene_R_1231.range(2.6,5.2);scene_d0_1235=scene_R_1231.range(12.0,32.0);scene_spin_1237=scene_R_1231.range(1.0,2.2);let scene_size_1239:f64=scene_R_1231.range(0.6,1.0);
let scene_pos_1241:((a0:f64)=>Array<f64>)=scene_fn1245;
let scene_q_1252:f64=(f64(scene_age_1229) / f64(scene_life_1230));const $bind5520:Array<f64>=scene_pos_1241(scene_q_1252);let scene_px_1255:f64=$bind5520[0];let scene_py_1257:f64=$bind5520[1];const $bind5521:Array<f64>=scene_pos_1241(Math.min(1.0,(f64(scene_q_1252) + f64(0.02))));let scene_qx_1260:f64=$bind5521[0];let scene_qy_1262:f64=$bind5521[1];
shared_mote_833(scene_p_1152,scene_px_1255,scene_py_1257,(f64(((f64(scene_qx_1260) - f64(scene_px_1255)))) / f64(((f64(0.02) * f64(scene_life_1230))))),(f64(((f64(scene_qy_1262) - f64(scene_py_1257)))) / f64(((f64(0.02) * f64(scene_life_1230))))),[$get5525(scene_C_1156,5.0),$get5526(scene_C_1156,6.0),$get5527(scene_C_1156,6.0),WHITE][i32(Math.floor(scene_R_1231.next()*[$get5528(scene_C_1156,5.0),$get5529(scene_C_1156,6.0),$get5530(scene_C_1156,6.0),WHITE].length))],scene_size_1239,(f64(Math.min(1.0,(f64(scene_q_1252) * f64(3.0)))) * f64((((scene_q_1252 > f64(0.9))?(f64(((f64(1.0) - f64(scene_q_1252)))) / f64(0.1)):1.0)))),(f64(0.3) * f64(((f64(1.0) - f64(smooth(0.55,0.85,scene_q_1252)))))));}
function scene_fn1245(scene_q_1246:f64=NaN):Array<f64>{let scene_a_1248:f64=(f64(scene_a0_1233) + f64((f64(scene_spin_1237) * f64(scene_q_1246))));let scene_d_1250:f64=(f64((f64(scene_d0_1235) * f64(((f64(1.0) - f64(ease_inQuad(scene_q_1246))))))) + f64(scene_r_1168));
return [(f64(scene_HX_1030) + f64((f64(cos(scene_a_1248)) * f64(scene_d_1250)))),(f64(scene_HY_1032) + f64((f64(sin(scene_a_1248)) * f64(scene_d_1250))))];
return changetype<Array<f64>>(0);}
function scene_fn1302(scene_age_1303:f64=NaN,scene_life_1304:f64=NaN,scene_R_1305:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_a_1307:f64=scene_R_1305.range(0.0,TAU);let scene_d_1309:f64=scene_R_1305.range((f64(scene_r_1168) + f64(5.0)),(f64(scene_r_1168) + f64(15.0)));let scene_k_1311:f64=sin((f64(((f64(scene_age_1303) / f64(scene_life_1304)))) * f64(Math.PI)));
sparkle(scene_p_1152,(f64(scene_x_1172) + f64((f64(cos(scene_a_1307)) * f64(scene_d_1309)))),(f64(scene_y_1174) + f64((f64((f64(sin(scene_a_1307)) * f64(scene_d_1309))) * f64(0.9)))),(f64(1.0) + f64((f64(2.5) * f64(scene_k_1311)))),$get5531(scene_C_1156,6.0),$get5532(scene_C_1156,4.0),(f64(0.4) * f64(scene_k_1311)));}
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
let support_PF_612:Record1879=$object5533(1.0,2.0,4.0);
let support_B_614:Record1891=$object5534(0.0,1.0,2.0);
let shared_CROSS_841:Array<Array<f64>>=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];
let scene_D_1028:f64=1.6;let scene_HX_1030:f64=15.0;let scene_HY_1032:f64=-(22.0);let scene_RINGS_1034:f64=4.0;let scene_RT_1036:f64=0.5;
let scene_landings_1038:Array<f64>=$from5537(scene_RINGS_1034,scene_fn1043);
let scene_sinceLast_1047:((a0:f64)=>f64)=scene_fn1051;
function $array5410(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5411():Record470{const r=new Record470();return r;}
function $get5413(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5414(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5416(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5420(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5421(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5422():Record511{const r=new Record511();return r;}
function $get5424(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5426(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5428(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5431(a0:f64):Record1802{const r=new Record1802();r.v_length=a0;return r;}
function $from5433(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5435(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5439(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5444():Record2722{const r=new Record2722();return r;}
function $array5445(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5459():Record907{const r=new Record907();return r;}
function $object5461(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5462(a0:Array<Array<f64>|null>,a1:f64):Record3566|null{const r=new Record3566();r.v_pts=a0;r.v_w=a1;return r;}
function $get5464(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5466(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5469(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5468(a0:Array<Array<f64>|null>,a1:f64):Record3566|null{const r=new Record3566();r.v_pts=a0;r.v_w=a1;return r;}
function $get5473(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5475(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $variadic5482(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $array5483(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get5484(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5485(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5486(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5487(a:Array<Record3566|null>,i:f64):Record3566|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5488(a0:f64,a1:f64):Record907{const r=new Record907();r.v_jag=a0;r.v_forks=a1;return r;}
function $get5489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5490(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5496(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle5497(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5501(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5502(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5503(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5504(a0:f64,a1:f64):Record907{const r=new Record907();r.v_jag=a0;r.v_forks=a1;return r;}
function $get5506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5505(a0:f64,a1:f64,a2:f64,a3:f64):Record949{const r=new Record949();r.v_core=a0;r.v_body=a1;r.v_halo=a2;r.v_glow=a3;return r;}
function $cycle5509(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5510(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5518(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5519(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5530(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5531(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5533(a0:f64,a1:f64,a2:f64):Record1879{const r=new Record1879();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5534(a0:f64,a1:f64,a2:f64):Record1891{const r=new Record1891();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5535(a0:f64):Record3807{const r=new Record3807();r.v_length=a0;return r;}
function $from5537(n:f64,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5539(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1936|null,a12:f64,a13:f64):Record1936|null{const r=new Record1936();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5541(a:Array<Record1936|null>,i:f64):Record1936|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5548(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5554(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5555():Record1901{const r=new Record1901();return r;}

export function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{const o=new Record1314();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];if(layer==0)scene_draw_1026(canvas,time%1.6,o);}
