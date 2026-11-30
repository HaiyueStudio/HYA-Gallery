// Native port of holy/heal-aoe; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1643{v_length:f64=NaN;}
class Record2563{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1154{v_palette:Array<f64>=changetype<Array<f64>>(0);v_reach:f64=NaN;v_seed:f64=NaN;}
class Record3338{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3409{v_length:f64=NaN;}
class Record3439{v_x:f64=NaN;v_z:f64=NaN;v_t0:f64=NaN;v_rise:f64=NaN;v_life:f64=NaN;v_sway:f64=NaN;v_L:f64=NaN;v_thick:f64=NaN;v_popped:bool=false;has_v_popped:bool=false;}
class Record3514{v_length:f64=NaN;}
class Record3520{v_a:f64=NaN;v_w:f64=NaN;}
class Record4349{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1777|null>=changetype<Array<Record1777|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1742=$object5400()){(this.v_list = []);
(this.v_ground = ($nullish5401=support_opts_622.v_ground,($nullish5401==null?(support_fn625):$nullish5401)));}
add(support_b_632:Record1777|null=null):void{let support_life_634:f64=($nullish5383=support_b_632!.v_life,(isNaN($nullish5383)?1.0:$nullish5383));
this.v_list.push($object5384(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1777|null=$get5386(this.v_list,support_i_646);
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
if(($logical5388=($logical5387=(support_b_648!.v_g <= f64(0.0)),$logical5387?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5388?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5389=(support_b_648!.v_bounce > f64(0.0)),$logical5389?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5390=this.v_list;for(let $i5391:i32=0;$i5391<$items5390.length;$i5391++){let support_b_660:Record1777|null=$items5390[$i5391];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5393(((($nullish5394=support_b_660!.v_ramp,($nullish5394==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5394))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5395(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5396(support_R_670,(f64(support_n_672) - f64(1.0))):$get5397(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5398(support_R_670,(f64(support_n_672) - f64(3.0))):$get5399(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1720{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1732{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1777{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1742{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5249:bool=false;
let $logical5258:f64=NaN;
let $logical5259:f64=NaN;
let $logical5278:bool=false;
let $nullish5286:f64=NaN;
let $nullish5287:f64=NaN;
let $logical5288:bool=false;
let $logical5289:bool=false;
let $logical5290:bool=false;
let $logical5291:bool=false;
let $logical5293:bool=false;
let $logical5295:bool=false;
let $logical5296:bool=false;
let $logical5297:((a0:f64)=>bool)|null=null;
let $logical5298:bool=false;
let $logical5299:bool=false;
let $logical5300:bool=false;
let $logical5301:f64=NaN;
let $logical5303:bool=false;
let $logical5306:bool=false;
let $logical5307:bool=false;
let $logical5310:bool=false;
let $logical5313:bool=false;
let $logical5314:bool=false;
let $logical5315:bool=false;
let $logical5316:bool=false;
let $logical5317:bool=false;
let $logical5318:bool=false;
let $logical5319:bool=false;
let $logical5336:bool=false;
let $logical5338:bool=false;
let $logical5348:bool=false;
let $logical5349:bool=false;
let $logical5351:bool=false;
let $logical5352:bool=false;
let $logical5359:bool=false;
let $logical5360:f64=NaN;
let $logical5363:bool=false;
let $logical5369:bool=false;
let $logical5371:bool=false;
let $logical5372:bool=false;
let $logical5376:bool=false;
let $nullish5383:f64=NaN;
let $logical5387:bool=false;
let $logical5388:bool=false;
let $logical5389:bool=false;
let $nullish5392:Array<f64>=changetype<Array<f64>>(0);
let $nullish5394:Array<f64>=changetype<Array<f64>>(0);
let $nullish5401:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_fr_980:f64=NaN;
let scene_released_972:bool=false;
let scene_t_970:f64=NaN;
let scene_riders_961:Array<Record3520>=changetype<Array<Record3520>>(0);
let scene_sites_946:Array<Record3439>=changetype<Array<Record3439>>(0);
let scene_passed_939:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_front_932:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lights_930:Lights=changetype<Lights>(0);
let scene_ps_925:Particles=changetype<Particles>(0);
let scene_R_923:Rng=changetype<Rng>(0);
let scene_REACH_921:f64=NaN;
let scene_C_919:Array<f64>=changetype<Array<f64>>(0);
let shared_w_889:f64=NaN;
let shared_L_877:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5249=(numbers_t_412 <= f64(numbers_t0_413)),$logical5249?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5250((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5251()):Array<Array<f64>|null>{const $bind5252:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5252.v_jag)?0.22:$bind5252.v_jag);let shape_depth_482:f64=(isNaN($bind5252.v_depth)?5.0:$bind5252.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5253(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5255:Array<f64>|null=$get5254(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5255![0];let shape_ay_495:f64=$bind5255![1];const $bind5257:Array<f64>|null=$get5256(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5257![0];let shape_by_500:f64=$bind5257![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5261(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5258=shape_L_506,truth($logical5258)?$logical5258:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5259=shape_L_506,truth($logical5259)?$logical5259:1.0)))))) * f64(shape_off_508))))],$get5260(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5262()):Array<Array<Array<f64>|null>>{const $bind5263:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5263.v_count)?3.0:$bind5263.v_count);let shape_len_520:f64=(isNaN($bind5263.v_len)?20.0:$bind5263.v_len);let shape_jag_522:f64=(isNaN($bind5263.v_jag)?0.3:$bind5263.v_jag);let shape_spread_524:f64=(isNaN($bind5263.v_spread)?0.9:$bind5263.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5265:Array<f64>|null=$get5264(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5265![0];let shape_y_535:f64=$bind5265![1];const $bind5267:Array<f64>|null=$get5266(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5267![0];let shape_py_540:f64=$bind5267![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5268(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5273(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5275((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5276(support_R_704,(f64(support_n_706) - f64(2.0))):$get5277(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)|null=support_fn744,support_hot_745:bool=false):void{if(($logical5278=(support_r_736 <= f64(0.0)),$logical5278?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5279((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741!(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5280(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5281(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5282(support_R_747,(f64(support_n_749) - f64(3.0))):$get5283(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2563=$object5284()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5285((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5286=support_opts_783.v_a,(isNaN($nullish5286)?1.0:$nullish5286));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5287=support_opts_783.v_glint,(isNaN($nullish5287)?-(1.0):$nullish5287));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5291=($logical5289=($logical5288=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5288?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5289?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5291?true:(($logical5290=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5290?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5292(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5293=(support_glint_802 >= f64(0.0)),$logical5293?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5294(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5296=($logical5295=(support_u_813 >= f64(0.0)),$logical5295?(support_u_813 <= f64(1.0)):false),$logical5296?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_oval_FN_833(shared_p_846:Writer=changetype<Writer>(0),shared_cx_847:f64=NaN,shared_cy_848:f64=NaN,shared_rx_849:f64=NaN,shared_ry_850:f64=NaN,shared_c_851:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_852:f64=1.0,shared_keep_853:((a0:f64)=>bool)|null=null):void{if((shared_rx_849 < f64(0.5)))return;
let shared_n_855:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_849,shared_ry_850)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_857:bool=true;let shared_fa_859:bool=false;
{let shared_j_861:f64=0.0;for(;(shared_j_861 < f64(shared_n_855));shared_j_861++){let shared_g_863:f64=(f64(((f64(shared_j_861) / f64(shared_n_855)))) * f64(TAU));
if(($logical5297=shared_keep_853,(changetype<usize>($logical5297)!=0)?!(shared_keep_853!(shared_g_863)):false))continue;
shared_p_846.dot((f64(shared_cx_847) + f64((f64(cos(shared_g_863)) * f64(shared_rx_849)))),(f64(shared_cy_848) + f64((f64(sin(shared_g_863)) * f64(shared_ry_850)))),shared_c_851(shared_g_863),shared_a_852);}}}
function shared_plus_835(shared_p_874:Writer=changetype<Writer>(0),shared_x_875:f64=NaN,shared_y_876:f64=NaN,$arg3:f64=NaN,shared_th_878:f64=NaN,shared_R_879:Array<f64>=changetype<Array<f64>>(0),shared_a_880:f64=1.0,shared_glint_881:bool=false):void{shared_L_877=$arg3;let shared_n_883:f64=shared_R_879.length;let shared_X_885:f64=round(shared_x_875);let shared_Y_887:f64=round(shared_y_876);shared_w_889=((shared_th_878 > f64(1.0))?1.0:0.0);
let shared_ins_891:((a0:f64,a1:f64)=>bool)=shared_fn896;
{let shared_j_900:f64=(f64(-(shared_L_877)) - f64(1.0));for(;(shared_j_900 <= f64((f64(shared_L_877) + f64(1.0))));shared_j_900++){let shared_i_902:f64=(f64(-(shared_L_877)) - f64(1.0));for(;(shared_i_902 <= f64((f64(shared_L_877) + f64(1.0))));shared_i_902++){if(!(shared_ins_891(shared_i_902,shared_j_900))){if(($logical5301=shared_w_889,truth($logical5301)?(($logical5300=($logical5299=($logical5298=shared_ins_891((f64(shared_i_902) - f64(1.0)),shared_j_900),$logical5298?true:shared_ins_891((f64(shared_i_902) + f64(1.0)),shared_j_900)),$logical5299?true:shared_ins_891(shared_i_902,(f64(shared_j_900) - f64(1.0)))),$logical5300?true:shared_ins_891(shared_i_902,(f64(shared_j_900) + f64(1.0))))):false))shared_p_874.dot((f64(shared_X_885) + f64(shared_i_902)),(f64(shared_Y_887) + f64(shared_j_900)),$get5302(shared_R_879,Math.max(0.0,(f64(shared_n_883) - f64(6.0)))),(f64(shared_a_880) * f64(0.9)));
continue;}
let shared_c_904:f64=NaN;
if(!(truth(shared_w_889)))(shared_c_904 = (($logical5303=(shared_i_902 == 0.0),$logical5303?(shared_j_900 == 0.0):false)?WHITE:(((f64(Math.abs(shared_i_902)) + f64(Math.abs(shared_j_900))) >= f64(shared_L_877))?$get5304(shared_R_879,(f64(shared_n_883) - f64(3.0))):$get5305(shared_R_879,(f64(shared_n_883) - f64(2.0))))));else if(($logical5306=(shared_i_902 == 0.0),$logical5306?(shared_j_900 == 0.0):false))(shared_c_904 = WHITE);else if(($logical5307=(shared_i_902 == 0.0),$logical5307?true:(shared_j_900 == 0.0)))(shared_c_904 = (((f64(Math.abs(shared_i_902)) + f64(Math.abs(shared_j_900))) < f64(shared_L_877))?$get5308(shared_R_879,(f64(shared_n_883) - f64(2.0))):$get5309(shared_R_879,(f64(shared_n_883) - f64(3.0)))));else (shared_c_904 = (($logical5310=(shared_i_902 < f64(0.0)),$logical5310?true:(shared_j_900 < f64(0.0)))?$get5311(shared_R_879,(f64(shared_n_883) - f64(3.0))):$get5312(shared_R_879,(f64(shared_n_883) - f64(5.0)))));
if(($logical5316=shared_glint_881,$logical5316?(($logical5315=(($logical5313=(shared_i_902 == 0.0),$logical5313?(shared_j_900 == -(shared_L_877)):false)),$logical5315?true:(($logical5314=(shared_i_902 == -(shared_L_877)),$logical5314?(shared_j_900 == 0.0):false)))):false))(shared_c_904 = WHITE);
shared_p_874.dot((f64(shared_X_885) + f64(shared_i_902)),(f64(shared_Y_887) + f64(shared_j_900)),shared_c_904,shared_a_880);}}}}
function shared_fn896(shared_i_897:f64=NaN,shared_j_898:f64=NaN):bool{return ($logical5319=(($logical5317=(Math.abs(shared_i_897) <= f64(shared_w_889)),$logical5317?(Math.abs(shared_j_898) <= f64(shared_L_877)):false)),$logical5319?true:(($logical5318=(Math.abs(shared_j_898) <= f64(shared_w_889)),$logical5318?(Math.abs(shared_i_897) <= f64(shared_L_877)):false)));
return false;}
function scene_create_906(scene_o_917:Record1154=changetype<Record1154>(0)):Record4349{scene_C_919=fit(scene_o_917.v_palette,8.0);scene_REACH_921=scene_o_917.v_reach;scene_R_923=new Rng(scene_o_917.v_seed);
scene_ps_925=new Particles(scene_R_923,scene_fn928,[WHITE,$get5324(scene_C_919,6.0),$get5325(scene_C_919,5.0),$get5326(scene_C_919,4.0)],0);
scene_lights_930=new Lights();
scene_front_932=scene_fn936;
scene_passed_939=scene_fn943;
scene_sites_946=$from5329(26.0,scene_fn951);
scene_riders_961=$from5332(14.0,scene_fn966);
scene_t_970=0.0;scene_released_972=false;
scene_wash_974
scene_ring_997
scene_sprouts_1058
return $object5333(scene_fn1095,scene_fn1131,scene_fn1135);
return changetype<Record4349>(0);}
function scene_fn928($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn936(scene_tt_937:f64=NaN):f64{return (((scene_tt_937 < f64(scene_SEED_910))?0.0:(f64(scene_REACH_921) * f64(ease_outCubic(numbers_seg_394(scene_tt_937,scene_SEED_910,(f64(scene_SEED_910) + f64(scene_ROLL_912))))))));
return NaN;}
function scene_fn943(scene_d_944:f64=NaN):f64{return (f64(scene_SEED_910) + f64((f64(scene_ROLL_912) * f64(((f64(1.0) - f64(Math.cbrt((f64(1.0) - f64(Math.min(0.999,(f64(scene_d_944) / f64(scene_REACH_921)))))))))))));
return NaN;}
function scene_fn951(scene___952:f64=NaN,scene_i_953:f64=NaN):Record3439{let scene_a_955:f64=scene_R_923.range(0.0,TAU);let scene_d_957:f64=(f64(scene_REACH_921) * f64(Math.sqrt(scene_R_923.range(0.04,0.92))));let scene_big_959:bool=((f64(scene_i_953) % f64(5.0)) < f64(2.0));
return $object5334((f64(cos(scene_a_955)) * f64(scene_d_957)),(f64(sin(scene_a_955)) * f64(scene_d_957)),(f64(scene_passed_939(scene_d_957)) + f64(scene_R_923.range(0.0,0.06))),scene_R_923.range(18.0,34.0),scene_R_923.range(0.9,1.3),scene_R_923.range(0.0,TAU),(scene_big_959?(f64(3.0) + f64(((((f64(scene_i_953) % f64(5.0)) == 0.0)?1.0:0.0)))):(((f64(scene_i_953) % f64(5.0)) == 2.0)?1.0:2.0)),(scene_big_959?3.0:1.0),false);
return changetype<Record3439>(0);}
function scene_fn966(scene___967:f64=NaN,scene_i_968:f64=NaN):Record3520{return ($object5335((f64((f64(((f64(scene_i_968) / f64(14.0)))) * f64(TAU))) + f64(scene_R_923.range(-(0.2),0.2))),(f64(scene_R_923.range(0.6,1.1)) * f64(((truth((f64(scene_i_968) % f64(2.0)))?1.0:-(1.0)))))));
return changetype<Record3520>(0);}
function scene_wash_974(scene_p_978:Writer=changetype<Writer>(0)):void{scene_fr_980=scene_front_932(scene_t_970);
if(($logical5336=(scene_fr_980 < f64(2.0)),$logical5336?true:(scene_t_970 > f64(2.6))))return;
scene_p_978.shade((f64(-(scene_fr_980)) - f64(1.0)),(f64((f64(-(scene_fr_980)) * f64(scene_SY_908))) - f64(1.0)),(f64(scene_fr_980) + f64(1.0)),(f64((f64(scene_fr_980) * f64(scene_SY_908))) + f64(1.0)),scene_fn986);}
function scene_fn986(scene_x_987:f64=NaN,scene_y_988:f64=NaN,scene_out_989:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_991:f64=hypot(scene_x_987,(f64(scene_y_988) / f64(scene_SY_908)));
if((scene_d_991 > f64(scene_fr_980)))return NaN;
let scene_age_993:f64=(f64(scene_t_970) - f64(scene_passed_939(scene_d_991)));let scene_k_995:f64=(f64((f64(exp((f64(-(scene_age_993)) / f64(0.35)))) * f64(smooth(scene_fr_980,(f64(scene_fr_980) - f64(6.0)),scene_d_991)))) * f64(((f64(1.0) - f64(smooth(1.4,1.9,scene_t_970))))));
if((scene_k_995 < f64(0.04)))return NaN;
(scene_out_989.l = $get5337(scene_C_919,4.0));
(scene_out_989.k = (f64(0.32) * f64(scene_k_995)));
return NaN;}
function scene_ring_997(scene_p_1002:Writer=changetype<Writer>(0),scene_back_1003:bool=false):void{if((scene_t_970 < f64(scene_SEED_910)))return;
let scene_u_1005:f64=numbers_seg_394(scene_t_970,scene_SEED_910,(f64((f64(scene_SEED_910) + f64(scene_ROLL_912))) + f64(0.25)));let scene_fr_1007:f64=scene_front_932(scene_t_970);let scene_k_1009:f64=((scene_u_1005 < f64(0.7))?1.0:(f64(((f64(1.0) - f64(scene_u_1005)))) / f64(0.3)));
if((scene_k_1009 <= f64(0.0)))return;
let scene_keep_1011:((a0:f64)=>bool)|null=(scene_back_1003?scene_fn1015:scene_fn1020);
support_band_606(scene_p_1002,0.0,0.0,scene_fr_1007,scene_SY_908,Math.max(2.0,(f64(7.0) * f64(((f64(1.0) - f64((f64(scene_u_1005) * f64(0.7)))))))),scene_k_1009,scene_C_919.slice(i32(2.0)),scene_keep_1011,(scene_t_970 < f64((f64(scene_SEED_910) + f64(0.08)))));
shared_oval_FN_833(scene_p_1002,0.0,0.0,(f64(scene_fr_1007) + f64(1.0)),(f64(((f64(scene_fr_1007) + f64(1.0)))) * f64(scene_SY_908)),scene_fn1025,(f64(scene_k_1009) * f64(((scene_back_1003?0.7:1.0)))),scene_keep_1011);
{let scene_j_1028:f64=0.0;let scene_n_1030:f64=Math.ceil((f64(scene_fr_1007) * f64(0.9)));for(;(scene_j_1028 < f64(scene_n_1030));scene_j_1028++){let scene_g_1032:f64=(f64(((f64(scene_j_1028) / f64(scene_n_1030)))) * f64(TAU));let scene_near_1034:bool=(sin(scene_g_1032) >= f64(0.0));
if(($logical5338=(scene_near_1034 == scene_back_1003),$logical5338?true:(rand(scene_j_1028,Math.floor((f64(scene_t_970) * f64(20.0)))) > f64(0.45))))continue;
let scene_x_1036:f64=(f64(cos(scene_g_1032)) * f64(scene_fr_1007));let scene_y_1038:f64=(f64((f64(sin(scene_g_1032)) * f64(scene_fr_1007))) * f64(scene_SY_908));let scene_h_1040:f64=(f64((f64(((f64(1.0) + f64((f64(rand(scene_j_1028,7.0)) * f64(4.0)))))) * f64(scene_k_1009))) * f64(((scene_near_1034?1.0:0.6))));
{let scene_i_1042:f64=1.0;for(;(scene_i_1042 <= f64(scene_h_1040));scene_i_1042++)scene_p_1002.dot(scene_x_1036,(f64(scene_y_1038) - f64(scene_i_1042)),((scene_i_1042 > f64((f64(scene_h_1040) - f64(1.0))))?WHITE:$get5339(scene_C_919,6.0)),(f64(scene_k_1009) * f64(((f64(1.2) - f64((f64(scene_i_1042) / f64(((f64(scene_h_1040) + f64(1.0)))))))))));}}}
{const $items5340=scene_riders_961;for(let $i5341:i32=0;$i5341<$items5340.length;$i5341++){let scene_r_1044:Record3520=$items5340[$i5341];{let scene_g_1046:f64=(f64(scene_r_1044.v_a) + f64((f64((f64(scene_r_1044.v_w) * f64(((f64(scene_t_970) - f64(scene_SEED_910)))))) * f64(2.2))));let scene_near_1048:bool=(sin(scene_g_1046) >= f64(0.0));
if((scene_near_1048 == scene_back_1003))continue;
let scene_x_1050:f64=(f64(cos(scene_g_1046)) * f64(scene_fr_1007));let scene_y_1052:f64=(f64((f64(sin(scene_g_1046)) * f64(scene_fr_1007))) * f64(scene_SY_908));
if(scene_near_1048)sparkle(scene_p_1002,scene_x_1050,(f64(scene_y_1052) - f64(1.0)),(f64(2.0) + f64((((sin((f64((f64(scene_t_970) * f64(9.0))) + f64((f64(scene_r_1044.v_a) * f64(5.0))))) > f64(0.3))?1.0:0.0)))),WHITE,$get5342(scene_C_919,6.0),(f64(0.35) * f64(scene_k_1009)));else scene_p_1002.dot(scene_x_1050,scene_y_1052,$get5343(scene_C_919,6.0),scene_k_1009);}}}
if(!(scene_back_1003)){let scene_i_1054:f64=0.0;for(;(scene_i_1054 < f64(8.0));scene_i_1054++){let scene_g_1056:f64=(f64(((f64(scene_i_1054) / f64(8.0)))) * f64(TAU));
scene_p_1002.glow((f64(cos(scene_g_1056)) * f64(scene_fr_1007)),(f64((f64((f64(sin(scene_g_1056)) * f64(scene_fr_1007))) * f64(scene_SY_908))) - f64(2.0)),16.0,$get5344(scene_C_919,4.0),(f64(0.22) * f64(scene_k_1009)));}}}
function scene_fn1015(scene_g_1016:f64=NaN):bool{return (sin(scene_g_1016) < f64(0.0));
return false;}
function scene_fn1020(scene_g_1021:f64=NaN):bool{return (sin(scene_g_1021) >= f64(0.0));
return false;}
function scene_fn1025(scene_g_1026:f64=NaN):f64{return (((sin(scene_g_1026) > f64(0.3))?WHITE:$get5345(scene_C_919,6.0)));
return NaN;}
function scene_sprouts_1058(scene_p_1063:Writer=changetype<Writer>(0),scene_back_1064:bool=false):void{{const $items5346=scene_sites_946;for(let $i5347:i32=0;$i5347<$items5346.length;$i5347++){let scene_s_1066:Record3439=$items5346[$i5347];{let scene_a_1068:f64=(f64(scene_t_970) - f64(scene_s_1066.v_t0));
if(($logical5349=($logical5348=(scene_a_1068 < f64(0.0)),$logical5348?true:(scene_a_1068 > f64(scene_s_1066.v_life))),$logical5349?true:((scene_s_1066.v_z < f64(0.0)) != scene_back_1064)))continue;
let scene_u_1070:f64=(f64(scene_a_1068) / f64(scene_s_1066.v_life));let scene_h_1072:f64=(f64(scene_s_1066.v_rise) * f64(ease_outCubic(scene_u_1070)));let scene_x_1074:f64=(f64(scene_s_1066.v_x) + f64((f64((f64(sin((f64((f64(scene_a_1068) * f64(4.0))) + f64(scene_s_1066.v_sway)))) * f64(1.5))) * f64(scene_u_1070))));let scene_y_1076:f64=(f64((f64((f64(scene_s_1066.v_z) * f64(scene_SY_908))) - f64(2.0))) - f64(scene_h_1072));
let scene_pop_1078:f64=ease_outBack(clamp((f64(scene_a_1068) / f64(0.12))),2.6);let scene_end_1080:f64=(f64(scene_s_1066.v_life) - f64(0.15));let scene_L_1082:f64=Math.max(1.0,round((f64((f64(scene_s_1066.v_L) * f64(scene_pop_1078))) - f64(((scene_back_1064?1.0:0.0))))));
if((scene_a_1068 < f64(0.04)))sparkle(scene_p_1063,scene_x_1074,scene_y_1076,3.0,WHITE,$get5350(scene_C_919,6.0),0.5);else if((scene_a_1068 < f64(scene_end_1080)))shared_plus_835(scene_p_1063,scene_x_1074,scene_y_1076,scene_L_1082,(($logical5351=scene_back_1064,$logical5351?(scene_L_1082 < f64(3.0)):false)?1.0:scene_s_1066.v_thick),(scene_back_1064?scene_C_919.slice(i32(0.0),i32(7.0)):scene_C_919),(scene_back_1064?0.8:1.0),($logical5352=!(scene_back_1064),$logical5352?(sin((f64((f64(scene_a_1068) * f64(12.0))) + f64((f64(scene_s_1066.v_sway) * f64(3.0))))) > f64(0.8)):false));else {let scene_v_1084:f64=(f64(((f64(scene_a_1068) - f64(scene_end_1080)))) / f64(0.15));
{const $items5353=[[1.0,1.0],[1.0,-(1.0)],[-(1.0),1.0],[-(1.0),-(1.0)]];for(let $i5354:i32=0;$i5354<$items5353.length;$i5354++){const $bind5355:Array<f64>=$items5353[$i5354];let scene_dx_1087:f64=$bind5355[0];let scene_dy_1089:f64=$bind5355[1];scene_p_1063.dot((f64(scene_x_1074) + f64((f64(scene_dx_1087) * f64(((f64(2.0) + f64((f64(scene_v_1084) * f64(5.0))))))))),(f64((f64(scene_y_1076) + f64((f64(scene_dy_1089) * f64(((f64(2.0) + f64((f64(scene_v_1084) * f64(5.0)))))))))) - f64((f64(scene_v_1084) * f64(2.0)))),((scene_v_1084 < f64(0.4))?WHITE:$get5356(scene_C_919,6.0)),(f64(1.0) - f64(scene_v_1084)));}}}
if((scene_u_1070 < f64(0.5))){let scene_j_1091:f64=1.0;for(;(scene_j_1091 < f64((f64(scene_h_1072) * f64(((f64(1.0) - f64((f64(scene_u_1070) * f64(2.0)))))))));(scene_j_1091 += 1.5))scene_p_1063.dot(scene_s_1066.v_x,(f64((f64((f64((f64((f64(scene_s_1066.v_z) * f64(scene_SY_908))) - f64(2.0))) - f64(scene_h_1072))) + f64(scene_j_1091))) + f64(3.0)),$get5357(scene_C_919,5.0),(f64((f64(((f64(1.0) - f64((f64(scene_j_1091) / f64(scene_h_1072)))))) * f64(((f64(1.0) - f64((f64(scene_u_1070) * f64(2.0)))))))) * f64(((scene_back_1064?0.5:0.8)))));}
scene_p_1063.glow(scene_x_1074,scene_y_1076,(f64(7.0) + f64((f64(scene_L_1082) * f64(2.0)))),$get5358(scene_C_919,5.0),(f64(((scene_back_1064?0.2:0.34))) * f64((((scene_a_1068 < f64(scene_end_1080))?1.0:(f64(1.0) - f64((f64(((f64(scene_a_1068) - f64(scene_end_1080)))) / f64(0.15)))))))));}}}}
function scene_fn1095(scene_dt_1096:f64=NaN):void{(scene_t_970 += scene_dt_1096);
if(($logical5359=(scene_t_970 < f64((f64(scene_SEED_910) - f64(0.04)))),$logical5359?scene_R_923.chance(0.7):false)){let scene_a_1098:f64=scene_R_923.range(0.0,TAU);let scene_D_1100:f64=scene_R_923.range(24.0,48.0);let scene_x_1102:f64=(f64(cos(scene_a_1098)) * f64(scene_D_1100));let scene_y_1104:f64=(f64((f64((f64(sin(scene_a_1098)) * f64(scene_D_1100))) * f64(scene_SY_908))) - f64(scene_R_923.range(1.0,8.0)));
let scene_T_1106:f64=scene_R_923.range(0.16,0.24);let scene_l_1108:f64=($logical5360=hypot(scene_x_1102,(f64(scene_y_1104) + f64(3.0))),truth($logical5360)?$logical5360:1.0);let scene_v_1110:f64=(f64(((f64(scene_l_1108) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1106)))) - f64(1.0)))));
scene_ps_925.spawn(2.0,scene_x_1102,scene_y_1104,(f64(((f64(-(scene_x_1102)) / f64(scene_l_1108)))) * f64(scene_v_1110)),(f64(((f64(((f64(-(3.0)) - f64(scene_y_1104)))) / f64(scene_l_1108)))) * f64(scene_v_1110)),scene_T_1106,(scene_R_923.chance(0.5)?$get5361(scene_C_919,6.0):$get5362(scene_C_919,5.0)));}
if(($logical5363=!(scene_released_972),$logical5363?(scene_t_970 >= f64(scene_SEED_910)):false)){(scene_released_972 = true);
scene_lights_930.add(0.0,-(16.0),76.0,$get5364(scene_C_919,5.0),0.85,0.55);
scene_lights_930.add(0.0,-(6.0),28.0,WHITE,0.8,0.12);
{let scene_i_1112:f64=0.0;for(;(scene_i_1112 < f64(10.0));scene_i_1112++)scene_ps_925.spawn(1.0,scene_R_923.range(-(2.0),2.0),-(scene_R_923.range(2.0,10.0)),scene_R_923.range(-(25.0),25.0),-(scene_R_923.range(80.0,170.0)),scene_R_923.range(0.3,0.6),(scene_R_923.chance(0.5)?WHITE:$get5365(scene_C_919,6.0)),scene_R_923.range(0.6,1.0));}
{let scene_i_1114:f64=0.0;for(;(scene_i_1114 < f64(16.0));scene_i_1114++){let scene_a_1116:f64=scene_R_923.range((f64(Math.PI) * f64(1.05)),(f64(Math.PI) * f64(1.95)));let scene_sp_1118:f64=scene_R_923.range(40.0,120.0);
scene_ps_925.spawn(6.0,0.0,-(3.0),(f64(cos(scene_a_1116)) * f64(scene_sp_1118)),(f64(sin(scene_a_1116)) * f64(scene_sp_1118)),scene_R_923.range(0.4,0.8),(scene_R_923.chance(0.5)?WHITE:$get5366(scene_C_919,6.0)),scene_R_923.range(0.6,2.0));}}}
{const $items5367=scene_sites_946;for(let $i5368:i32=0;$i5368<$items5367.length;$i5368++){let scene_s_1120:Record3439=$items5367[$i5368];if(($logical5369=!(scene_s_1120.v_popped),$logical5369?(scene_t_970 >= f64(scene_s_1120.v_t0)):false)){(scene_s_1120.v_popped = true);
{let scene_i_1122:f64=0.0;for(;(scene_i_1122 < f64(3.0));scene_i_1122++)scene_ps_925.spawn(6.0,(f64(scene_s_1120.v_x) + f64(scene_R_923.range(-(3.0),3.0))),(f64((f64(scene_s_1120.v_z) * f64(scene_SY_908))) - f64(1.0)),scene_R_923.range(-(10.0),10.0),-(scene_R_923.range(15.0,40.0)),scene_R_923.range(0.3,0.6),(scene_R_923.chance(0.5)?WHITE:$get5370(scene_C_919,6.0)),scene_R_923.range(0.5,1.2),0.0,((scene_s_1120.v_z < f64(0.0))?4.0:0.0));}}}}
if(($logical5372=($logical5371=(scene_t_970 > f64((f64(scene_SEED_910) + f64(0.1)))),$logical5371?(scene_t_970 < f64(1.9)):false),$logical5372?scene_R_923.chance(0.35):false)){let scene_fr_1124:f64=scene_front_932(scene_t_970);let scene_a_1126:f64=scene_R_923.range(0.0,TAU);let scene_d_1128:f64=(f64(scene_fr_1124) * f64(Math.sqrt(scene_R_923.next())));
scene_ps_925.spawn(7.0,(f64(cos(scene_a_1126)) * f64(scene_d_1128)),(f64((f64((f64(sin(scene_a_1126)) * f64(scene_d_1128))) * f64(scene_SY_908))) - f64(1.0)),scene_R_923.range(-(5.0),5.0),-(scene_R_923.range(10.0,30.0)),scene_R_923.range(0.5,1.0),$get5373(scene_C_919,5.0),1.0,0.0,((sin(scene_a_1126) < f64(0.0))?4.0:0.0));}
scene_ps_925.update(scene_dt_1096);
scene_lights_930.update(scene_dt_1096);}
function scene_fn1131(scene_p_1132:Writer=changetype<Writer>(0)):void{scene_wash_974(scene_p_1132);
scene_ring_997(scene_p_1132,true);
scene_sprouts_1058(scene_p_1132,true);
scene_ps_925.draw(1);}
function scene_fn1135(scene_p_1136:Writer=changetype<Writer>(0)):void{scene_ring_997(scene_p_1136,false);
if((scene_t_970 < f64(scene_SEED_910))){let scene_k_1138:f64=(f64(scene_t_970) / f64(scene_SEED_910));
sparkle(scene_p_1136,0.0,-(3.0),(f64(2.0) + f64((f64((f64(4.0) * f64(scene_k_1138))) * f64(scene_k_1138)))),WHITE,$get5374(scene_C_919,6.0),(f64(0.3) + f64((f64(0.4) * f64(scene_k_1138)))));
scene_p_1136.glow(0.0,-(3.0),(f64(10.0) + f64((f64(16.0) * f64(scene_k_1138)))),$get5375(scene_C_919,4.0),(f64(0.5) * f64(scene_k_1138)));}else if((scene_t_970 < f64((f64(scene_SEED_910) + f64(0.2)))))support_flare_604(scene_p_1136,0.0,-(3.0),(f64(22.0) * f64(pow((f64(1.0) - f64((f64(((f64(scene_t_970) - f64(scene_SEED_910)))) / f64(0.2)))),1.5))),(f64(1.0) - f64((f64(((f64(scene_t_970) - f64(scene_SEED_910)))) / f64(0.2)))),scene_C_919.slice(i32(3.0)));
let scene_g_1140:f64=numbers_seg_394(scene_t_970,scene_SEED_910,(f64(scene_SEED_910) + f64(0.5)));
if(($logical5376=(scene_g_1140 > f64(0.0)),$logical5376?(scene_g_1140 < f64(1.0)):false)){let scene_top_1142:f64=(f64((f64(-(4.0)) - f64((f64(46.0) * f64(ease_outCubic(Math.min(1.0,(f64(scene_g_1140) * f64(2.2))))))))) - f64((f64(10.0) * f64(scene_g_1140))));let scene_bot_1144:f64=(f64(-(2.0)) - f64((f64(50.0) * f64(ease_inQuad(numbers_seg_394(scene_g_1140,0.35,1.0))))));let scene_w_1146:f64=(f64(1.0) + f64((f64(2.4) * f64(((f64(1.0) - f64(scene_g_1140)))))));
if(((f64(scene_bot_1144) - f64(scene_top_1142)) > f64(2.0))){scene_p_1136.beamColor(0.0,scene_bot_1144,0.0,scene_top_1142,(f64(scene_w_1146) * f64(2.0)),scene_fn1151);
scene_p_1136.glowLine(0.0,scene_bot_1144,0.0,scene_top_1142,12.0,$get5377(scene_C_919,5.0),(f64(0.55) * f64(((f64(1.0) - f64(scene_g_1140))))));
sparkle(scene_p_1136,0.0,scene_top_1142,(f64((f64(4.0) * f64(((f64(1.0) - f64(scene_g_1140)))))) + f64(1.0)),WHITE,$get5378(scene_C_919,6.0),(f64(0.5) * f64(((f64(1.0) - f64(scene_g_1140))))));}}
scene_sprouts_1058(scene_p_1136,false);
scene_ps_925.draw(0);
scene_lights_930.draw();}
function scene_fn1151(scene_u_1152:f64=NaN,scene_v_1153:f64=NaN):f64{return (((scene_v_1153 < f64(0.45))?WHITE:((scene_u_1152 > f64(0.8))?$get5379(scene_C_919,5.0):$get5380(scene_C_919,6.0))));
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
let support_PF_612:Record1720=$object5381(1.0,2.0,4.0);
let support_B_614:Record1732=$object5382(0.0,1.0,2.0);
let scene_SY_908:f64=0.2;let scene_SEED_910:f64=0.3;let scene_ROLL_912:f64=1.0;
function $array5250(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5251():Record470{const r=new Record470();return r;}
function $get5253(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5254(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5256(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5260(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5261(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5262():Record511{const r=new Record511();return r;}
function $get5264(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5266(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5268(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5271(a0:f64):Record1643{const r=new Record1643();r.v_length=a0;return r;}
function $from5273(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5275(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5276(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5277(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5279(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5280(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5284():Record2563{const r=new Record2563();return r;}
function $array5285(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5292(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5294(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5320(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3338{const r=new Record3338();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5327(a0:f64):Record3409{const r=new Record3409();r.v_length=a0;return r;}
function $from5329(n:f64,cb:((a0:f64,a1:f64)=>Record3439)):Array<Record3439>{const out=new Array<Record3439>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5330(a0:f64):Record3514{const r=new Record3514();r.v_length=a0;return r;}
function $from5332(n:f64,cb:((a0:f64,a1:f64)=>Record3520)):Array<Record3520>{const out=new Array<Record3520>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5333(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4349{const r=new Record4349();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5334(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:bool):Record3439{const r=new Record3439();r.v_x=a0;r.v_z=a1;r.v_t0=a2;r.v_rise=a3;r.v_life=a4;r.v_sway=a5;r.v_L=a6;r.v_thick=a7;r.v_popped=a8;r.has_v_popped=true;return r;}
function $object5335(a0:f64,a1:f64):Record3520{const r=new Record3520();r.v_a=a0;r.v_w=a1;return r;}
function $get5337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5380(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5381(a0:f64,a1:f64,a2:f64):Record1720{const r=new Record1720();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5382(a0:f64,a1:f64,a2:f64):Record1732{const r=new Record1732();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5384(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1777|null,a12:f64,a13:f64):Record1777|null{const r=new Record1777();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5386(a:Array<Record1777|null>,i:f64):Record1777|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5393(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5400():Record1742{const r=new Record1742();return r;}
let savedFx:Record4349=changetype<Record4349>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1154();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_reach=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_906(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
