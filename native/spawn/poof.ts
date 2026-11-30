// Native port of spawn/poof; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1490{v_length:f64=NaN;}
class Record2410{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1000{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stars:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record2840{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record912{v_max:f64=NaN;v_life:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_y:f64=NaN;v_x:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_delay:f64=NaN;}
class Record3160{v_a:f64=NaN;v_r1:f64=NaN;v_d:f64=NaN;}
class Record3708{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1624|null>=changetype<Array<Record1624|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1589=$object4424()){(this.v_list = []);
(this.v_ground = ($nullish4425=support_opts_622.v_ground,($nullish4425==null?(support_fn625):$nullish4425)));}
add(support_b_632:Record1624|null=null):void{let support_life_634:f64=($nullish4407=support_b_632!.v_life,(isNaN($nullish4407)?1.0:$nullish4407));
this.v_list.push($object4408(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1624|null=$get4410(this.v_list,support_i_646);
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
if(($logical4412=($logical4411=(support_b_648!.v_g <= f64(0.0)),$logical4411?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4412?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4413=(support_b_648!.v_bounce > f64(0.0)),$logical4413?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4414=this.v_list;for(let $i4415:i32=0;$i4415<$items4414.length;$i4415++){let support_b_660:Record1624|null=$items4414[$i4415];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4417(((($nullish4418=support_b_660!.v_ramp,($nullish4418==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4418))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4419(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4420(support_R_670,(f64(support_n_672) - f64(1.0))):$get4421(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4422(support_R_670,(f64(support_n_672) - f64(3.0))):$get4423(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1567{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1579{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1624{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1589{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4298:bool=false;
let $logical4307:f64=NaN;
let $logical4308:f64=NaN;
let $logical4327:bool=false;
let $nullish4335:f64=NaN;
let $nullish4336:f64=NaN;
let $logical4337:bool=false;
let $logical4338:bool=false;
let $logical4339:bool=false;
let $logical4340:bool=false;
let $logical4342:bool=false;
let $logical4344:bool=false;
let $logical4345:bool=false;
let $logical4387:bool=false;
let $logical4388:bool=false;
let $logical4398:bool=false;
let $logical4402:bool=false;
let $nullish4407:f64=NaN;
let $logical4411:bool=false;
let $logical4412:bool=false;
let $logical4413:bool=false;
let $nullish4416:Array<f64>=changetype<Array<f64>>(0);
let $nullish4418:Array<f64>=changetype<Array<f64>>(0);
let $nullish4425:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_drawBall_926:((a0:Writer,a1:Record912|null,a2:string)=>void)=changetype<((a0:Writer,a1:Record912|null,a2:string)=>void)>(0);
let scene_radius_911:((a0:Record912|null)=>f64)=changetype<((a0:Record912|null)=>f64)>(0);
let scene_t_909:f64=NaN;
let scene_lines_859:Array<Record3160>=changetype<Array<Record3160>>(0);
let scene_balls_857:Array<Record912|null>=changetype<Array<Record912|null>>(0);
let scene_lights_855:Lights=changetype<Lights>(0);
let scene_ps_853:Particles=changetype<Particles>(0);
let scene_C_842:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4298=(numbers_t_412 <= f64(numbers_t0_413)),$logical4298?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4299((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4300()):Array<Array<f64>|null>{const $bind4301:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4301.v_jag)?0.22:$bind4301.v_jag);let shape_depth_482:f64=(isNaN($bind4301.v_depth)?5.0:$bind4301.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4302(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4304:Array<f64>|null=$get4303(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4304![0];let shape_ay_495:f64=$bind4304![1];const $bind4306:Array<f64>|null=$get4305(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4306![0];let shape_by_500:f64=$bind4306![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4310(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4307=shape_L_506,truth($logical4307)?$logical4307:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4308=shape_L_506,truth($logical4308)?$logical4308:1.0)))))) * f64(shape_off_508))))],$get4309(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4311()):Array<Array<Array<f64>|null>>{const $bind4312:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4312.v_count)?3.0:$bind4312.v_count);let shape_len_520:f64=(isNaN($bind4312.v_len)?20.0:$bind4312.v_len);let shape_jag_522:f64=(isNaN($bind4312.v_jag)?0.3:$bind4312.v_jag);let shape_spread_524:f64=(isNaN($bind4312.v_spread)?0.9:$bind4312.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4314:Array<f64>|null=$get4313(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4314![0];let shape_y_535:f64=$bind4314![1];const $bind4316:Array<f64>|null=$get4315(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4316![0];let shape_py_540:f64=$bind4316![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4317(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4322(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4324((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4325(support_R_704,(f64(support_n_706) - f64(2.0))):$get4326(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4327=(support_r_736 <= f64(0.0)),$logical4327?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4328((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4329(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4330(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4331(support_R_747,(f64(support_n_749) - f64(3.0))):$get4332(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2410=$object4333()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4334((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4335=support_opts_783.v_a,(isNaN($nullish4335)?1.0:$nullish4335));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4336=support_opts_783.v_glint,(isNaN($nullish4336)?-(1.0):$nullish4336));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4340=($logical4338=($logical4337=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4337?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4338?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4340?true:(($logical4339=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4339?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4341(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4342=(support_glint_802 >= f64(0.0)),$logical4342?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4343(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4345=($logical4344=(support_u_813 >= f64(0.0)),$logical4344?(support_u_813 <= f64(1.0)):false),$logical4345?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_create_833(scene_o_840:Record1000=changetype<Record1000>(0)):Record3708{scene_C_842=fit(scene_o_840.v_palette,6.0);let scene_S_844:Array<f64>=fit(scene_o_840.v_stars,3.0);let scene_R_846:Rng=new Rng(scene_o_840.v_seed);let scene_floor_848:((a0:f64)=>f64)=scene_fn851;
scene_ps_853=new Particles(scene_R_846,scene_floor_848,[WHITE,$get4350(scene_S_844,1.0),$get4351(scene_S_844,0.0),$get4352(scene_C_842,2.0)],0);scene_lights_855=new Lights();
scene_balls_857=[];scene_lines_859=[];
let scene_ring_861:f64=9.0;
{let scene_i_863:f64=0.0;for(;(scene_i_863 < f64(scene_ring_861));scene_i_863++){let scene_a_865:f64=(f64((f64(((f64(scene_i_863) / f64(scene_ring_861)))) * f64(TAU))) + f64(scene_R_846.range(-(0.2),0.2)));let scene_sp_867:f64=scene_R_846.range(95.0,140.0);let scene_r_869:f64=scene_R_846.range(5.0,7.0);
scene_balls_857.push($object4353((f64(cos(scene_a_865)) * f64(3.0)),(f64(scene_CY_835) + f64((f64(sin(scene_a_865)) * f64(3.0)))),(f64(cos(scene_a_865)) * f64(scene_sp_867)),(f64((f64((f64(sin(scene_a_865)) * f64(scene_sp_867))) * f64(0.8))) - f64(12.0)),(f64(scene_r_869) * f64(0.5)),scene_r_869,scene_R_846.range(0.7,1.05),scene_R_846.range(0.0,0.03)));}}
{let scene_i_871:f64=0.0;for(;(scene_i_871 < f64(5.0));scene_i_871++){let scene_a_873:f64=scene_R_846.range(0.0,TAU);let scene_sp_875:f64=scene_R_846.range(20.0,60.0);
scene_balls_857.push($object4355((f64(cos(scene_a_873)) * f64(2.0)),(f64(scene_CY_835) + f64((f64(sin(scene_a_873)) * f64(2.0)))),(f64(cos(scene_a_873)) * f64(scene_sp_875)),(f64((f64(sin(scene_a_873)) * f64(scene_sp_875))) - f64(16.0)),4.0,scene_R_846.range(6.5,8.5),scene_R_846.range(0.85,1.2),scene_R_846.range(0.02,0.06)));}}
{let scene_i_877:f64=0.0;for(;(scene_i_877 < f64(7.0));scene_i_877++){let scene_a_879:f64=scene_R_846.range(0.0,TAU);let scene_sp_881:f64=scene_R_846.range(170.0,240.0);let scene_r_883:f64=scene_R_846.range(2.2,3.6);
scene_balls_857.push($object4357((f64(cos(scene_a_879)) * f64(4.0)),(f64(scene_CY_835) + f64((f64(sin(scene_a_879)) * f64(4.0)))),(f64(cos(scene_a_879)) * f64(scene_sp_881)),(f64((f64((f64(sin(scene_a_879)) * f64(scene_sp_881))) * f64(0.75))) - f64(10.0)),(f64(scene_r_883) * f64(0.6)),scene_r_883,scene_R_846.range(0.32,0.5),scene_R_846.range(0.01,0.04)));}}
{const $items4359=scene_balls_857;for(let $i4360:i32=0;$i4360<$items4359.length;$i4360++){let scene_b_885:Record912|null=$items4359[$i4360];(scene_b_885!.v_max = scene_b_885!.v_life);}}
{let scene_i_887:f64=0.0;for(;(scene_i_887 < f64(12.0));scene_i_887++){let scene_a_889:f64=(f64((f64((f64(((f64(scene_i_887) / f64(12.0)))) * f64(TAU))) + f64(scene_R_846.range(-(0.12),0.12)))) + f64(0.13));let scene_sa_891:f64=sin(scene_a_889);
scene_lines_859.push($object4361(scene_a_889,Math.min(scene_R_846.range(24.0,34.0),((scene_sa_891 > f64(0.1))?(f64(((f64(-(2.0)) - f64(scene_CY_835)))) / f64(scene_sa_891)):99.0)),scene_R_846.range(0.0,0.04)));}}
{let scene_i_893:f64=0.0;for(;(scene_i_893 < f64(7.0));scene_i_893++){let scene_a_895:f64=scene_R_846.range(-(Math.PI),0.3);let scene_sp_897:f64=scene_R_846.range(70.0,125.0);
scene_ps_853.spawn(6.0,(f64(cos(scene_a_895)) * f64(6.0)),(f64(scene_CY_835) + f64((f64(sin(scene_a_895)) * f64(6.0)))),(f64(cos(scene_a_895)) * f64(scene_sp_897)),(f64((f64(sin(scene_a_895)) * f64(scene_sp_897))) - f64(30.0)),scene_R_846.range(0.55,0.95),[$get4367(scene_S_844,2.0),$get4368(scene_S_844,1.0),$get4369(scene_S_844,1.0),$get4370(scene_S_844,0.0)][i32(Math.floor(scene_R_846.next()*[$get4371(scene_S_844,2.0),$get4372(scene_S_844,1.0),$get4373(scene_S_844,1.0),$get4374(scene_S_844,0.0)].length))],scene_R_846.range(1.3,2.4),scene_R_846.range(0.02,0.1));}}
{let scene_i_899:f64=0.0;for(;(scene_i_899 < f64(10.0));scene_i_899++){let scene_a_901:f64=scene_R_846.range(0.0,TAU);let scene_sp_903:f64=scene_R_846.range(40.0,110.0);
scene_ps_853.spawn(6.0,(f64(cos(scene_a_901)) * f64(5.0)),(f64(scene_CY_835) + f64((f64(sin(scene_a_901)) * f64(5.0)))),(f64(cos(scene_a_901)) * f64(scene_sp_903)),(f64((f64(sin(scene_a_901)) * f64(scene_sp_903))) - f64(20.0)),scene_R_846.range(0.3,0.6),[WHITE,$get4376(scene_S_844,1.0)][i32(Math.floor(scene_R_846.next()*[WHITE,$get4377(scene_S_844,1.0)].length))],0.6,scene_R_846.range(0.0,0.08));}}
{let scene_i_905:f64=0.0;for(;(scene_i_905 < f64(6.0));scene_i_905++){let scene_s_907:f64=scene_R_846.sign();
scene_ps_853.spawn(5.0,(f64(scene_s_907) * f64(scene_R_846.range(1.0,6.0))),-(1.0),(f64(scene_s_907) * f64(scene_R_846.range(25.0,70.0))),-(scene_R_846.range(2.0,10.0)),scene_R_846.range(0.4,0.7),$get4378(scene_C_842,2.0),scene_R_846.range(1.6,3.0),scene_R_846.range(0.02,0.08));}}
scene_lights_855.add(0.0,scene_CY_835,46.0,$get4379(scene_C_842,4.0),0.8,0.4);
scene_lights_855.add(0.0,scene_CY_835,22.0,WHITE,0.8,0.1);
scene_t_909=0.0;
scene_radius_911=scene_fn915;
scene_drawBall_926=scene_fn931;
return $object4380(scene_fn952,scene_fn960,scene_fn966);
return changetype<Record3708>(0);}
function scene_fn851($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn915(scene_b_916:Record912|null=null):f64{let scene_age_918:f64=(f64(scene_b_916!.v_max) - f64(scene_b_916!.v_life));let scene_u_920:f64=(f64(scene_age_918) / f64(scene_b_916!.v_max));
let scene_grow_922:f64=(f64(scene_b_916!.v_r0) + f64((f64(((f64(scene_b_916!.v_r1) - f64(scene_b_916!.v_r0)))) * f64(ease_outBack(clamp((f64(scene_age_918) / f64(0.22))),2.0)))));let scene_breathe_924:f64=(f64(1.0) + f64((f64(0.06) * f64(sin((f64((f64(scene_age_918) * f64(14.0))) + f64(scene_b_916!.v_r1)))))));
return (f64((f64(scene_grow_922) * f64(scene_breathe_924))) * f64((((scene_u_920 < f64(0.62))?1.0:(f64(1.0) - f64(ease_inBack(clamp((f64(((f64(scene_u_920) - f64(0.62)))) / f64(0.38))),1.4)))))));
return NaN;}
function scene_fn931(scene_p_932:Writer=changetype<Writer>(0),scene_b_933:Record912|null=null,scene_layer_934:string=""):void{let scene_age_936:f64=(f64(scene_b_933!.v_max) - f64(scene_b_933!.v_life));let scene_r_938:f64=scene_radius_911(scene_b_933);let scene_a_940:f64=Math.min(1.0,(f64(scene_age_936) * f64(20.0)));let scene_lit_942:bool=(scene_age_936 < f64(0.12));
if((scene_r_938 < f64(0.6)))return;
let scene_hy_944:f64=(f64(((f64((f64(scene_b_933!.v_y) - f64(scene_CY_835))) + f64(6.0)))) / f64(14.0));let scene_lo_946:bool=(scene_hy_944 > f64(0.4));let scene_hi_948:bool=(scene_hy_944 < f64(-(0.3)));
if((scene_layer_934 == "shade"))scene_p_932.disc((f64(scene_b_933!.v_x) + f64((f64(scene_r_938) * f64(0.16)))),(f64(scene_b_933!.v_y) + f64((f64(scene_r_938) * f64(0.2)))),scene_r_938,(scene_lit_942?$get4381(scene_C_842,3.0):(scene_lo_946?$get4382(scene_C_842,1.0):$get4383(scene_C_842,2.0))),(f64(0.8) * f64(scene_a_940)));else if((scene_layer_934 == "body"))scene_p_932.disc((f64(scene_b_933!.v_x) - f64((f64(scene_r_938) * f64(0.06)))),(f64(scene_b_933!.v_y) - f64((f64(scene_r_938) * f64(0.08)))),(f64(scene_r_938) * f64(0.86)),(scene_lit_942?$get4384(scene_C_842,4.0):(scene_lo_946?$get4385(scene_C_842,2.0):$get4386(scene_C_842,3.0))),(f64(0.88) * f64(scene_a_940)));else if(($logical4387=!(scene_lo_946),$logical4387?true:scene_lit_942)){scene_p_932.disc((f64(scene_b_933!.v_x) - f64((f64(scene_r_938) * f64(0.28)))),(f64(scene_b_933!.v_y) - f64((f64(scene_r_938) * f64(0.34)))),(f64(scene_r_938) * f64(0.42)),(($logical4388=scene_lit_942,$logical4388?true:scene_hi_948)?WHITE:$get4389(scene_C_842,4.0)),(f64(0.85) * f64(scene_a_940)));
if((scene_age_936 < f64(0.25)))scene_p_932.disc((f64(scene_b_933!.v_x) - f64((f64(scene_r_938) * f64(0.3)))),(f64(scene_b_933!.v_y) - f64((f64(scene_r_938) * f64(0.38)))),(f64(scene_r_938) * f64(0.2)),WHITE,(f64((f64(0.9) * f64(scene_a_940))) * f64(((f64(1.0) - f64((f64(scene_age_936) / f64(0.25))))))));}}
function scene_fn952(scene_dt_953:f64=NaN):void{(scene_t_909 += scene_dt_953);
{let scene_i_955:f64=(f64(scene_balls_857.length) - f64(1.0));for(;(scene_i_955 >= f64(0.0));scene_i_955--){let scene_b_957:Record912|null=$get4390(scene_balls_857,scene_i_955);
if((scene_b_957!.v_delay > f64(0.0))){(scene_b_957!.v_delay -= scene_dt_953);
continue;}
if((((scene_b_957!.v_life -= scene_dt_953)) <= f64(0.0))){if((scene_b_957!.v_r1 > f64(4.0)))scene_ps_853.spawn(6.0,scene_b_957!.v_x,scene_b_957!.v_y,0.0,-(8.0),0.22,WHITE,0.6);
scene_balls_857.splice(i32(scene_i_955),i32(1.0));
continue;}
(scene_b_957!.v_vx -= (f64((f64(scene_b_957!.v_vx) * f64(7.0))) * f64(scene_dt_953)));
(scene_b_957!.v_vy -= (f64((f64((f64(scene_b_957!.v_vy) * f64(7.0))) * f64(scene_dt_953))) + f64((f64(30.0) * f64(scene_dt_953)))));
(scene_b_957!.v_x += (f64(scene_b_957!.v_vx) * f64(scene_dt_953)));
(scene_b_957!.v_y = Math.min((f64(scene_b_957!.v_y) + f64((f64(scene_b_957!.v_vy) * f64(scene_dt_953)))),(f64(-(scene_radius_911(scene_b_957))) * f64(0.7))));}}
scene_ps_853.update(scene_dt_953);
scene_lights_855.update(scene_dt_953);}
function scene_fn960(scene_p_961:Writer=changetype<Writer>(0)):void{let scene_s_963:f64=(f64(1.0) - f64(smooth(0.1,0.9,scene_t_909)));
if((scene_s_963 > f64(0.0)))scene_p_961.glow(0.0,-(1.0),26.0,$get4391(scene_C_842,4.0),(f64(0.25) * f64(scene_s_963)));
scene_ps_853.draw(1);}
function scene_fn966(scene_p_967:Writer=changetype<Writer>(0)):void{let scene_live_969:Array<Record912|null>=$array4392((scene_balls_857)!,scene_fn973);
{const $items4393=["shade","body","cap"];for(let $i4394:i32=0;$i4394<$items4393.length;$i4394++){let scene_layer_976:string=$items4393[$i4394];{const $items4395=scene_live_969;for(let $i4396:i32=0;$i4396<$items4395.length;$i4396++){let scene_b_978:Record912|null=$items4395[$i4396];scene_drawBall_926(scene_p_967,scene_b_978,scene_layer_976);}}}}
if((scene_t_909 < f64(0.07))){let scene_k_980:f64=(f64(scene_t_909) / f64(0.07));
scene_p_967.circle(0.0,scene_CY_835,(f64(9.0) + f64((f64(3.0) * f64(scene_k_980)))),$get4397(scene_C_842,4.0));
scene_p_967.circle(0.0,scene_CY_835,(f64(7.0) + f64((f64(3.0) * f64(scene_k_980)))),WHITE);
support_flare_604(scene_p_967,0.0,scene_CY_835,(f64(20.0) * f64(((f64(1.0) - f64((f64(scene_k_980) * f64(0.5))))))),(f64(1.0) - f64(scene_k_980)),scene_C_842);}
let scene_rk_982:f64=(f64(((f64(scene_t_909) - f64(0.03)))) / f64(0.2));
if(($logical4398=(scene_rk_982 > f64(0.0)),$logical4398?(scene_rk_982 < f64(1.0)):false))scene_p_967.ring(0.0,scene_CY_835,(f64(8.0) + f64((f64(18.0) * f64(ease_outCubic(scene_rk_982))))),Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_rk_982)))))),((scene_rk_982 < f64(0.3))?WHITE:$get4399(scene_C_842,4.0)),(f64(1.1) - f64(scene_rk_982)));
{const $items4400=scene_lines_859;for(let $i4401:i32=0;$i4401<$items4400.length;$i4401++){let scene_l_984:Record3160=$items4400[$i4401];{let scene_u_986:f64=(f64(((f64(scene_t_909) - f64(scene_l_984.v_d)))) / f64(0.2));
if(($logical4402=(scene_u_986 <= f64(0.0)),$logical4402?true:(scene_u_986 >= f64(1.0))))continue;
let scene_head_988:f64=(f64(8.0) + f64((f64(((f64(scene_l_984.v_r1) - f64(8.0)))) * f64(ease_outExpo(clamp((f64(scene_u_986) / f64(0.6))))))));let scene_tail_990:f64=(f64(8.0) + f64((f64(((f64(scene_l_984.v_r1) - f64(8.0)))) * f64(ease_inCubic(scene_u_986)))));let scene_ca_992:f64=cos(scene_l_984.v_a);let scene_sa_994:f64=sin(scene_l_984.v_a);
scene_p_967.lineFn((f64(scene_ca_992) * f64(scene_tail_990)),(f64(scene_CY_835) + f64((f64(scene_sa_994) * f64(scene_tail_990)))),(f64(scene_ca_992) * f64(scene_head_988)),(f64(scene_CY_835) + f64((f64(scene_sa_994) * f64(scene_head_988)))),scene_fn998);
scene_p_967.glowLine((f64(scene_ca_992) * f64(scene_tail_990)),(f64(scene_CY_835) + f64((f64(scene_sa_994) * f64(scene_tail_990)))),(f64(scene_ca_992) * f64(scene_head_988)),(f64(scene_CY_835) + f64((f64(scene_sa_994) * f64(scene_head_988)))),3.0,$get4403(scene_C_842,4.0),0.25);}}}
scene_ps_853.draw(0);
scene_lights_855.draw();}
function scene_fn973(scene_b_974:Record912|null=null,$arg1:f64=NaN,$arg2:Array<Record912|null>=changetype<Array<Record912|null>>(0)):bool{return (scene_b_974!.v_delay <= f64(0.0));
return false;}
function scene_fn998(scene_v_999:f64=NaN):f64{return (((scene_v_999 > f64(0.6))?WHITE:$get4404(scene_C_842,4.0)));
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
let support_PF_612:Record1567=$object4405(1.0,2.0,4.0);
let support_B_614:Record1579=$object4406(0.0,1.0,2.0);
let scene_CY_835:f64=-(17.0);
function $array4299(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4300():Record470{const r=new Record470();return r;}
function $get4302(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4303(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4305(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4309(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4310(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4311():Record511{const r=new Record511();return r;}
function $get4313(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4315(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4317(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4320(a0:f64):Record1490{const r=new Record1490();r.v_length=a0;return r;}
function $from4322(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4324(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4328(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4333():Record2410{const r=new Record2410();return r;}
function $array4334(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4346(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record2840{const r=new Record2840();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4353(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record912|null{const r=new Record912();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_delay=a7;return r;}
function $object4355(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record912|null{const r=new Record912();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_delay=a7;return r;}
function $object4357(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record912|null{const r=new Record912();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_delay=a7;return r;}
function $object4361(a0:f64,a1:f64,a2:f64):Record3160{const r=new Record3160();r.v_a=a0;r.v_r1=a1;r.v_d=a2;return r;}
function $get4363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4380(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3708{const r=new Record3708();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4384(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4390(a:Array<Record912|null>,i:f64):Record912|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4392(a:Array<Record912|null>,cb:((a0:Record912|null,a1:f64,a2:Array<Record912|null>)=>bool)):Array<Record912|null>{const out=new Array<Record912|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get4397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4405(a0:f64,a1:f64,a2:f64):Record1567{const r=new Record1567();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4406(a0:f64,a1:f64,a2:f64):Record1579{const r=new Record1579();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4408(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1624|null,a12:f64,a13:f64):Record1624|null{const r=new Record1624();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4410(a:Array<Record1624|null>,i:f64):Record1624|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4417(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4424():Record1589{const r=new Record1589();return r;}
let savedFx:Record3708=changetype<Record3708>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1000();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_stars=[f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_833(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
