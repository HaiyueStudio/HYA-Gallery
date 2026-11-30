// Native port of arcane/blink-out; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1499{v_length:f64=NaN;}
class Record2419{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1011{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3045{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3147{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1633|null>=changetype<Array<Record1633|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1598=$object4557()){(this.v_list = []);
(this.v_ground = ($nullish4558=support_opts_622.v_ground,($nullish4558==null?(support_fn625):$nullish4558)));}
add(support_b_632:Record1633|null=null):void{let support_life_634:f64=($nullish4540=support_b_632!.v_life,(isNaN($nullish4540)?1.0:$nullish4540));
this.v_list.push($object4541(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1633|null=$get4543(this.v_list,support_i_646);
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
if(($logical4545=($logical4544=(support_b_648!.v_g <= f64(0.0)),$logical4544?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4545?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4546=(support_b_648!.v_bounce > f64(0.0)),$logical4546?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4547=this.v_list;for(let $i4548:i32=0;$i4548<$items4547.length;$i4548++){let support_b_660:Record1633|null=$items4547[$i4548];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4550(((($nullish4551=support_b_660!.v_ramp,($nullish4551==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4551))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4552(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4553(support_R_670,(f64(support_n_672) - f64(1.0))):$get4554(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4555(support_R_670,(f64(support_n_672) - f64(3.0))):$get4556(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1576{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1588{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1633{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1598{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4419:bool=false;
let $logical4428:f64=NaN;
let $logical4429:f64=NaN;
let $logical4448:bool=false;
let $nullish4456:f64=NaN;
let $nullish4457:f64=NaN;
let $logical4458:bool=false;
let $logical4459:bool=false;
let $logical4460:bool=false;
let $logical4461:bool=false;
let $logical4463:bool=false;
let $logical4465:bool=false;
let $logical4466:bool=false;
let $logical4470:bool=false;
let $logical4484:bool=false;
let $logical4485:bool=false;
let $logical4486:bool=false;
let $logical4488:bool=false;
let $logical4489:bool=false;
let $logical4490:f64=NaN;
let $logical4493:bool=false;
let $logical4495:bool=false;
let $logical4503:bool=false;
let $logical4508:bool=false;
let $logical4515:f64=NaN;
let $logical4516:f64=NaN;
let $logical4517:f64=NaN;
let $logical4518:f64=NaN;
let $logical4519:bool=false;
let $logical4530:bool=false;
let $logical4531:bool=false;
let $logical4535:bool=false;
let $nullish4540:f64=NaN;
let $logical4544:bool=false;
let $logical4545:bool=false;
let $logical4546:bool=false;
let $nullish4549:Array<f64>=changetype<Array<f64>>(0);
let $nullish4551:Array<f64>=changetype<Array<f64>>(0);
let $nullish4558:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_popped_925:bool=false;
let scene_out_923:bool=false;
let scene_t_921:f64=NaN;
let scene_inside_912:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_COLS_910:Array<f64>=changetype<Array<f64>>(0);
let scene_my_908:f64=NaN;
let scene_mx_906:f64=NaN;
let scene_lights_904:Lights=changetype<Lights>(0);
let scene_ps_899:Particles=changetype<Particles>(0);
let scene_sh_897:Uint8Array=changetype<Uint8Array>(0);
let scene_A_895:MaskActor=changetype<MaskActor>(0);
let scene_R_893:Rng=changetype<Rng>(0);
let scene_C_891:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4419=(numbers_t_412 <= f64(numbers_t0_413)),$logical4419?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4420((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4421()):Array<Array<f64>|null>{const $bind4422:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4422.v_jag)?0.22:$bind4422.v_jag);let shape_depth_482:f64=(isNaN($bind4422.v_depth)?5.0:$bind4422.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4423(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4425:Array<f64>|null=$get4424(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4425![0];let shape_ay_495:f64=$bind4425![1];const $bind4427:Array<f64>|null=$get4426(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4427![0];let shape_by_500:f64=$bind4427![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4431(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4428=shape_L_506,truth($logical4428)?$logical4428:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4429=shape_L_506,truth($logical4429)?$logical4429:1.0)))))) * f64(shape_off_508))))],$get4430(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4432()):Array<Array<Array<f64>|null>>{const $bind4433:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4433.v_count)?3.0:$bind4433.v_count);let shape_len_520:f64=(isNaN($bind4433.v_len)?20.0:$bind4433.v_len);let shape_jag_522:f64=(isNaN($bind4433.v_jag)?0.3:$bind4433.v_jag);let shape_spread_524:f64=(isNaN($bind4433.v_spread)?0.9:$bind4433.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4435:Array<f64>|null=$get4434(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4435![0];let shape_y_535:f64=$bind4435![1];const $bind4437:Array<f64>|null=$get4436(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4437![0];let shape_py_540:f64=$bind4437![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4438(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4443(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4445((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4446(support_R_704,(f64(support_n_706) - f64(2.0))):$get4447(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4448=(support_r_736 <= f64(0.0)),$logical4448?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4449((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4450(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4451(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4452(support_R_747,(f64(support_n_749) - f64(3.0))):$get4453(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2419=$object4454()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4455((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4456=support_opts_783.v_a,(isNaN($nullish4456)?1.0:$nullish4456));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4457=support_opts_783.v_glint,(isNaN($nullish4457)?-(1.0):$nullish4457));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4461=($logical4459=($logical4458=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4458?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4459?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4461?true:(($logical4460=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4460?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4462(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4463=(support_glint_802 >= f64(0.0)),$logical4463?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4464(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4466=($logical4465=(support_u_813 >= f64(0.0)),$logical4465?(support_u_813 <= f64(1.0)):false),$logical4466?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shades_833(shared_A_840:MaskActor=changetype<MaskActor>(0)):Uint8Array{let shared_s_842:Uint8Array=new Uint8Array(i32((f64(shared_A_840.w) * f64(shared_A_840.h))));
{let shared_i_844:f64=0.0;for(;(shared_i_844 < f64(shared_s_842.length));shared_i_844++)if(truth($get4467(shared_A_840.mask.data,shared_i_844)))shared_s_842[i32(shared_i_844)]=u8(((shared_A_840.pixels!=null)?(((luma($get4468(shared_A_840.pixels,shared_i_844)) < f64(0.24))?1.0:((luma($get4469(shared_A_840.pixels,shared_i_844)) < f64(0.62))?2.0:3.0))):2.0));}
return shared_s_842;
return changetype<Uint8Array>(0);}
function shared_squeezed_835(shared_p_855:Writer=changetype<Writer>(0),shared_A_856:MaskActor=changetype<MaskActor>(0),shared_sh_857:Uint8Array=changetype<Uint8Array>(0),shared_sx_858:f64=NaN,shared_body_859:f64=NaN,shared_edge_860:f64=NaN,shared_a_861:f64=1.0,shared_dx_862:f64=0.0):void{if((shared_sx_858 <= f64(0.02)))return;
let shared_cx_864:f64=(f64(shared_A_856.x) + f64((f64(shared_A_856.w) / f64(2.0))));let shared_half_866:f64=(f64((f64(shared_A_856.w) / f64(2.0))) + f64(1.0));
{let shared_y_868:f64=0.0;for(;(shared_y_868 < f64(shared_A_856.h));shared_y_868++){let shared_x_870:f64=Math.floor((f64(shared_cx_864) - f64((f64(shared_half_866) * f64(shared_sx_858)))));for(;(shared_x_870 <= f64(Math.ceil((f64(shared_cx_864) + f64((f64(shared_half_866) * f64(shared_sx_858)))))));shared_x_870++){let shared_i_872:f64=(f64(round((f64((f64(shared_cx_864) + f64((f64(((f64((f64(shared_x_870) + f64(0.5))) - f64(shared_cx_864)))) / f64(shared_sx_858))))) - f64(0.5)))) - f64(shared_A_856.x));let shared_v_874:f64=(($logical4470=(shared_i_872 < f64(0.0)),$logical4470?true:(shared_i_872 >= f64(shared_A_856.w)))?0.0:$get4471(shared_sh_857,(f64((f64(shared_y_868) * f64(shared_A_856.w))) + f64(shared_i_872))));
if(truth(shared_v_874))shared_p_855.dot((f64(shared_x_870) + f64(shared_dx_862)),(f64(shared_A_856.y) + f64(shared_y_868)),((shared_v_874 == 1.0)?shared_edge_860:shared_body_859),shared_a_861);}}}}
function scene_create_876(scene_o_889:Record1011=changetype<Record1011>(0)):Record3147{scene_C_891=fit(scene_o_889.v_palette,8.0);scene_R_893=new Rng(scene_o_889.v_seed);scene_A_895=scene_o_889.v_actor;scene_sh_897=shared_shades_833(scene_A_895);
scene_ps_899=new Particles(scene_R_893,scene_fn902,[WHITE,$get4476(scene_C_891,6.0),$get4477(scene_C_891,5.0),$get4478(scene_C_891,4.0)],0);scene_lights_904=new Lights();
scene_mx_906=(f64(scene_A_895.x) + f64((f64(scene_A_895.w) / f64(2.0))));scene_my_908=(f64(scene_A_895.y) + f64((f64(scene_A_895.h) * f64(0.55))));scene_COLS_910=[WHITE,$get4479(scene_C_891,6.0),$get4480(scene_C_891,6.0),$get4481(scene_C_891,5.0),$get4482(scene_C_891,4.0)];
scene_inside_912=scene_fn917;
scene_t_921=0.0;scene_out_923=false;scene_popped_925=false;
return $object4483(scene_fn929,scene_fn965,scene_fn982);
return changetype<Record3147>(0);}
function scene_fn902($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn917(scene_x_918:f64=NaN,scene_y_919:f64=NaN):f64{return ($logical4488=($logical4486=($logical4485=($logical4484=(scene_x_918 >= f64(0.0)),$logical4484?(scene_y_919 >= f64(0.0)):false),$logical4485?(scene_x_918 < f64(scene_A_895.w)):false),$logical4486?(scene_y_919 < f64(scene_A_895.h)):false),$logical4488?$get4487(scene_A_895.mask.data,(f64((f64(scene_y_919) * f64(scene_A_895.w))) + f64(scene_x_918))):0.0);
return NaN;}
function scene_fn929(scene_dt_930:f64=NaN):void{(scene_t_921 += scene_dt_930);
if(($logical4489=(scene_t_921 < f64((f64(scene_OUT_878) - f64(0.04)))),$logical4489?scene_R_893.chance(0.7):false)){let scene_a_932:f64=scene_R_893.range(0.0,TAU);let scene_D_934:f64=scene_R_893.range(22.0,44.0);let scene_T_936:f64=scene_R_893.range(0.12,0.18);let scene_v_938:f64=(f64(((f64(scene_D_934) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_936)))) - f64(1.0)))));
let scene_x_940:f64=(f64(scene_mx_906) + f64((f64(cos(scene_a_932)) * f64(scene_D_934))));let scene_y_942:f64=Math.min(-(2.0),(f64(scene_my_908) + f64((f64(sin(scene_a_932)) * f64(scene_D_934)))));let scene_l_944:f64=($logical4490=hypot((f64(scene_x_940) - f64(scene_mx_906)),(f64(scene_y_942) - f64(scene_my_908))),truth($logical4490)?$logical4490:1.0);
scene_ps_899.spawn(2.0,scene_x_940,scene_y_942,(f64(((f64(((f64(scene_mx_906) - f64(scene_x_940)))) / f64(scene_l_944)))) * f64(scene_v_938)),(f64(((f64(((f64(scene_my_908) - f64(scene_y_942)))) / f64(scene_l_944)))) * f64(scene_v_938)),scene_T_936,(scene_R_893.chance(0.5)?$get4491(scene_C_891,6.0):$get4492(scene_C_891,5.0)));}
if(($logical4493=!(scene_out_923),$logical4493?(scene_t_921 >= f64(scene_OUT_878)):false)){(scene_out_923 = true);
scene_lights_904.add(scene_mx_906,(f64(scene_my_908) - f64(6.0)),54.0,$get4494(scene_C_891,5.0),0.9,0.3);
scene_lights_904.add(scene_mx_906,scene_my_908,26.0,WHITE,0.8,0.1);}
if(($logical4495=!(scene_popped_925),$logical4495?(scene_t_921 >= f64(scene_POP_884)):false)){(scene_popped_925 = true);
scene_lights_904.add(scene_mx_906,(f64(scene_my_908) - f64(6.0)),58.0,$get4496(scene_C_891,5.0),0.9,0.35);
scene_lights_904.add(scene_mx_906,scene_my_908,24.0,WHITE,0.9,0.08);
{let scene_i_946:f64=0.0;for(;(scene_i_946 < f64(110.0));scene_i_946++){let scene_y_948:f64=(f64(scene_A_895.y) + f64(scene_R_893.range(2.0,(f64(scene_A_895.h) - f64(2.0)))));let scene_s_950:f64=scene_R_893.sign();
scene_ps_899.spawn(7.0,(f64(scene_mx_906) + f64(scene_R_893.range(-(1.0),1.0))),scene_y_948,(f64(scene_s_950) * f64(scene_R_893.range(25.0,105.0))),scene_R_893.range(-(70.0),10.0),scene_R_893.range(0.5,0.95),scene_COLS_910[i32(Math.floor(scene_R_893.next()*scene_COLS_910.length))],(scene_R_893.chance(0.3)?2.0:1.0));}}
{let scene_i_952:f64=0.0;for(;(scene_i_952 < f64(18.0));scene_i_952++){let scene_a_954:f64=scene_R_893.range(0.0,TAU);let scene_sp_956:f64=scene_R_893.range(80.0,240.0);
scene_ps_899.spawn(0.0,scene_mx_906,scene_my_908,(f64(cos(scene_a_954)) * f64(scene_sp_956)),(f64((f64(sin(scene_a_954)) * f64(scene_sp_956))) - f64(40.0)),scene_R_893.range(0.2,0.5));}}
{let scene_i_958:f64=0.0;for(;(scene_i_958 < f64(14.0));scene_i_958++){let scene_a_960:f64=scene_R_893.range(0.0,TAU);let scene_sp_962:f64=scene_R_893.range(20.0,110.0);
scene_ps_899.spawn((truth((f64(scene_i_958) % f64(2.0)))?6.0:1.0),scene_mx_906,scene_my_908,(f64(cos(scene_a_960)) * f64(scene_sp_962)),(f64((f64((f64(sin(scene_a_960)) * f64(scene_sp_962))) * f64(0.8))) - f64(20.0)),scene_R_893.range(0.4,0.9),[WHITE,$get4499(scene_C_891,6.0),$get4500(scene_C_891,5.0)][i32(Math.floor(scene_R_893.next()*[WHITE,$get4501(scene_C_891,6.0),$get4502(scene_C_891,5.0)].length))],scene_R_893.range(0.8,1.8));}}}
scene_ps_899.update(scene_dt_930);
scene_lights_904.update(scene_dt_930);}
function scene_fn965(scene_p_966:Writer=changetype<Writer>(0)):void{if(($logical4503=(scene_t_921 > f64(scene_POP_884)),$logical4503?(scene_t_921 < f64((f64(scene_POP_884) + f64(0.6)))):false)){let scene_k_968:f64=(f64(0.5) * f64(((f64(1.0) - f64((f64(((f64(scene_t_921) - f64(scene_POP_884)))) / f64(0.6)))))));
{let scene_y_970:f64=0.0;for(;(scene_y_970 < f64(scene_A_895.h));scene_y_970++){let scene_x_972:f64=0.0;for(;(scene_x_972 < f64(scene_A_895.w));scene_x_972++)if(truth($get4504(scene_sh_897,(f64((f64(scene_y_970) * f64(scene_A_895.w))) + f64(scene_x_972)))))scene_p_966.blend((f64(scene_A_895.x) + f64(scene_x_972)),(f64(scene_A_895.y) + f64(scene_y_970)),(($get4505(scene_sh_897,(f64((f64(scene_y_970) * f64(scene_A_895.w))) + f64(scene_x_972))) == 1.0)?$get4506(scene_C_891,3.0):$get4507(scene_C_891,4.0)),scene_k_968);}}}
let scene_k_974:f64=(f64(((f64(scene_t_921) - f64(scene_POP_884)))) / f64(0.5));
if(($logical4508=(scene_k_974 >= f64(0.0)),$logical4508?(scene_k_974 < f64(1.0)):false))support_band_606(scene_p_966,0.0,0.0,(f64(4.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_974))))),0.2,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_974)))))),(f64(1.15) - f64(scene_k_974)),[$get4509(scene_C_891,3.0),$get4510(scene_C_891,5.0),$get4511(scene_C_891,6.0),WHITE],scene_fn978,(scene_k_974 < f64(0.25)));
if((scene_t_921 < f64((f64(scene_POP_884) + f64(0.3)))))scene_p_966.glow(0.0,-(1.0),26.0,$get4512(scene_C_891,5.0),(f64(0.3) * f64((((scene_t_921 < f64(scene_OUT_878))?(f64(scene_t_921) / f64(scene_OUT_878)):(f64(1.0) - f64(clamp((f64(((f64(scene_t_921) - f64(scene_POP_884)))) / f64(0.3))))))))));}
function scene_fn978(scene_g_979:f64=NaN):bool{return (sin(scene_g_979) < f64(0.0));
return false;}
function scene_fn982(scene_p_983:Writer=changetype<Writer>(0)):void{let scene_f_985:f64=Math.floor((f64(scene_t_921) * f64(30.0)));
if((scene_t_921 < f64(scene_OUT_878))){let scene_k_987:f64=(f64(scene_t_921) / f64(scene_OUT_878));
{let scene_y_989:f64=0.0;for(;(scene_y_989 < f64(scene_A_895.h));scene_y_989++){let scene_x_991:f64=0.0;for(;(scene_x_991 < f64(scene_A_895.w));scene_x_991++){if(truth(scene_inside_912(scene_x_991,scene_y_989))){scene_p_983.light((f64(scene_A_895.x) + f64(scene_x_991)),(f64(scene_A_895.y) + f64(scene_y_989)),$get4513(scene_C_891,6.0),(f64((f64(scene_k_987) * f64(scene_k_987))) * f64(((($get4514(scene_sh_897,(f64((f64(scene_y_989) * f64(scene_A_895.w))) + f64(scene_x_991))) == 1.0)?0.3:0.75)))));}else if(($logical4518=(($logical4517=($logical4516=($logical4515=scene_inside_912((f64(scene_x_991) - f64(1.0)),scene_y_989),truth($logical4515)?$logical4515:scene_inside_912((f64(scene_x_991) + f64(1.0)),scene_y_989)),truth($logical4516)?$logical4516:scene_inside_912(scene_x_991,(f64(scene_y_989) - f64(1.0)))),truth($logical4517)?$logical4517:scene_inside_912(scene_x_991,(f64(scene_y_989) + f64(1.0))))),truth($logical4518)?(rand(scene_x_991,scene_y_989,scene_f_985) < f64((f64(0.25) + f64((f64(0.65) * f64(scene_k_987)))))):false))scene_p_983.px((f64(scene_A_895.x) + f64(scene_x_991)),(f64(scene_A_895.y) + f64(scene_y_989)),(($logical4519=(scene_k_987 > f64(0.6)),$logical4519?(rand(scene_x_991,scene_y_989,7.0) < f64(0.5)):false)?WHITE:$get4520(scene_C_891,6.0)));}}}
scene_p_983.glow(scene_mx_906,scene_my_908,30.0,$get4521(scene_C_891,5.0),(f64(0.5) * f64(scene_k_987)));}else if((scene_t_921 < f64((f64(scene_OUT_878) + f64(0.05))))){shared_squeezed_835(scene_p_983,scene_A_895,scene_sh_897,1.0,WHITE,$get4522(scene_C_891,6.0));
scene_p_983.glow(scene_mx_906,scene_my_908,40.0,$get4523(scene_C_891,5.0),0.8);}else if((scene_t_921 < f64((f64(scene_OUT_878) + f64(scene_SQUEEZE_880))))){let scene_q_993:f64=ease_inCubic((f64(((f64((f64(scene_t_921) - f64(scene_OUT_878))) - f64(0.05)))) / f64(((f64(scene_SQUEEZE_880) - f64(0.05))))));
shared_squeezed_835(scene_p_983,scene_A_895,scene_sh_897,(f64(1.0) - f64(scene_q_993)),WHITE,$get4524(scene_C_891,6.0));
scene_p_983.glow(scene_mx_906,scene_my_908,34.0,$get4525(scene_C_891,5.0),0.8);}else if((scene_t_921 < f64(scene_POP_884))){let scene_q_995:f64=(f64(((f64((f64(scene_t_921) - f64(scene_OUT_878))) - f64(scene_SQUEEZE_880)))) / f64(scene_COLLAPSE_882));let scene_hh_997:f64=(f64(((f64((f64(scene_A_895.h) / f64(2.0))) + f64(2.0)))) * f64(((f64(1.0) - f64(ease_inQuad(scene_q_995))))));
{let scene_y_999:f64=(f64(-(scene_hh_997)) - f64(3.0));for(;(scene_y_999 <= f64((f64(scene_hh_997) + f64(3.0))));scene_y_999++)scene_p_983.dot(scene_mx_906,(f64(scene_my_908) + f64(scene_y_999)),((Math.abs(scene_y_999) < f64(scene_hh_997))?WHITE:$get4526(scene_C_891,6.0)),((Math.abs(scene_y_999) < f64(scene_hh_997))?1.0:0.7));}
if((scene_hh_997 > f64(4.0))){let scene_y_1001:f64=(f64(-(scene_hh_997)) * f64(0.7));for(;(scene_y_1001 <= f64((f64(scene_hh_997) * f64(0.7))));scene_y_1001++)((scene_p_983.dot((f64(scene_mx_906) - f64(1.0)),(f64(scene_my_908) + f64(scene_y_1001)),$get4527(scene_C_891,5.0),0.6) , scene_p_983.dot((f64(scene_mx_906) + f64(1.0)),(f64(scene_my_908) + f64(scene_y_1001)),$get4528(scene_C_891,5.0),0.6)));}
scene_p_983.glow(scene_mx_906,scene_my_908,30.0,$get4529(scene_C_891,5.0),0.9);
scene_p_983.glow(scene_mx_906,scene_my_908,8.0,WHITE,0.5);}
if(($logical4530=(scene_t_921 >= f64(scene_POP_884)),$logical4530?(scene_t_921 < f64((f64(scene_POP_884) + f64(0.22)))):false)){let scene_q_1003:f64=(f64(((f64(scene_t_921) - f64(scene_POP_884)))) / f64(0.22));
support_flare_604(scene_p_983,scene_mx_906,scene_my_908,(f64((f64(22.0) * f64(pow((f64(1.0) - f64(scene_q_1003)),1.5)))) + f64(2.0)),(f64(1.0) - f64(scene_q_1003)),scene_C_891);
if((scene_q_1003 < f64(0.3)))scene_p_983.circle(scene_mx_906,scene_my_908,(f64((f64(4.0) * f64(((f64(1.0) - f64((f64(scene_q_1003) / f64(0.3)))))))) + f64(1.0)),WHITE);}
let scene_k_1005:f64=(f64(((f64(scene_t_921) - f64(scene_POP_884)))) / f64(0.5));
if(($logical4531=(scene_k_1005 >= f64(0.0)),$logical4531?(scene_k_1005 < f64(1.0)):false))support_band_606(scene_p_983,0.0,0.0,(f64(4.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_1005))))),0.2,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1005)))))),(f64(1.15) - f64(scene_k_1005)),[$get4532(scene_C_891,3.0),$get4533(scene_C_891,5.0),$get4534(scene_C_891,6.0),WHITE],scene_fn1009,(scene_k_1005 < f64(0.25)));
if(($logical4535=(scene_t_921 > f64(scene_POP_884)),$logical4535?(scene_t_921 < f64((f64(scene_POP_884) + f64(0.3)))):false))sparkle(scene_p_983,scene_mx_906,(f64(scene_my_908) - f64(1.0)),3.0,$get4536(scene_C_891,6.0),$get4537(scene_C_891,5.0),(f64(0.3) * f64(((f64(1.0) - f64((f64(((f64(scene_t_921) - f64(scene_POP_884)))) / f64(0.3))))))));
scene_ps_899.draw();
scene_lights_904.draw();}
function scene_fn1009(scene_g_1010:f64=NaN):bool{return (sin(scene_g_1010) >= f64(0.0));
return false;}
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
let support_PF_612:Record1576=$object4538(1.0,2.0,4.0);
let support_B_614:Record1588=$object4539(0.0,1.0,2.0);
let scene_OUT_878:f64=0.32;let scene_SQUEEZE_880:f64=0.12;let scene_COLLAPSE_882:f64=0.08;let scene_POP_884:f64=(f64((f64(scene_OUT_878) + f64(scene_SQUEEZE_880))) + f64(scene_COLLAPSE_882));
function $array4420(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4421():Record470{const r=new Record470();return r;}
function $get4423(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4424(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4426(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4430(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4431(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4432():Record511{const r=new Record511();return r;}
function $get4434(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4436(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4438(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4441(a0:f64):Record1499{const r=new Record1499();r.v_length=a0;return r;}
function $from4443(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4445(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4449(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4454():Record2419{const r=new Record2419();return r;}
function $array4455(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4467(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4468(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4469(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4471(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4475(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4472(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3045{const r=new Record3045();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4477(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4478(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4479(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4480(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4481(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4483(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3147{const r=new Record3147();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4487(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4496(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4497(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4499(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4501(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4502(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4504(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4505(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4510(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4514(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4520(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4521(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4533(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4534(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4536(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4537(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4538(a0:f64,a1:f64,a2:f64):Record1576{const r=new Record1576();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4539(a0:f64,a1:f64,a2:f64):Record1588{const r=new Record1588();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4541(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1633|null,a12:f64,a13:f64):Record1633|null{const r=new Record1633();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4543(a:Array<Record1633|null>,i:f64):Record1633|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4550(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4554(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4556(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4557():Record1598{const r=new Record1598();return r;}
let savedFx:Record3147=changetype<Record3147>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1011();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_876(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
