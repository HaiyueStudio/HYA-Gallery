// Native port of arcane/time-stop; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1610{v_length:f64=NaN;}
class Record2530{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1123{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3099{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3124{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3138{v_length:f64=NaN;}
class Record3144{v_a:f64=NaN;v_r:f64=NaN;v_w:f64=NaN;v_tilt:f64=NaN;v_c:f64=NaN;}
class Record3783{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1744{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class616{v_list:Array<Record1744|null>=changetype<Array<Record1744|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record3124=$object5383()){(this.v_list = []);
(this.v_ground = ($nullish5384=support_opts_622.v_ground,($nullish5384==null?(support_fn625):$nullish5384)));}
add(support_b_632:Record1744|null=null):void{let support_life_634:f64=($nullish5366=support_b_632!.v_life,(isNaN($nullish5366)?1.0:$nullish5366));
this.v_list.push($object5367(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1744|null=$get5369(this.v_list,support_i_646);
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
if(($logical5371=($logical5370=(support_b_648!.v_g <= f64(0.0)),$logical5370?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5371?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5372=(support_b_648!.v_bounce > f64(0.0)),$logical5372?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5373=this.v_list;for(let $i5374:i32=0;$i5374<$items5373.length;$i5374++){let support_b_660:Record1744|null=$items5373[$i5374];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5376(((($nullish5377=support_b_660!.v_ramp,($nullish5377==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5377))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5378(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5379(support_R_670,(f64(support_n_672) - f64(1.0))):$get5380(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5381(support_R_670,(f64(support_n_672) - f64(3.0))):$get5382(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1687{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1699{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5207:bool=false;
let $logical5216:f64=NaN;
let $logical5217:f64=NaN;
let $logical5236:bool=false;
let $nullish5244:f64=NaN;
let $nullish5245:f64=NaN;
let $logical5246:bool=false;
let $logical5247:bool=false;
let $logical5248:bool=false;
let $logical5249:bool=false;
let $logical5251:bool=false;
let $logical5253:bool=false;
let $logical5254:bool=false;
let $logical5278:bool=false;
let $logical5279:bool=false;
let $logical5296:bool=false;
let $logical5304:bool=false;
let $logical5309:bool=false;
let $logical5310:bool=false;
let $logical5312:f64=NaN;
let $logical5344:bool=false;
let $logical5345:bool=false;
let $logical5358:bool=false;
let $nullish5366:f64=NaN;
let $logical5370:bool=false;
let $logical5371:bool=false;
let $logical5372:bool=false;
let $nullish5375:Array<f64>=changetype<Array<f64>>(0);
let $nullish5377:Array<f64>=changetype<Array<f64>>(0);
let $nullish5384:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_K_962:Array<f64>=changetype<Array<f64>>(0);
let scene_frozen_952:bool=false;
let scene_shattered_950:bool=false;
let scene_ticked_948:f64=NaN;
let scene_tc_946:f64=NaN;
let scene_t_944:f64=NaN;
let scene_walk_923:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)>(0);
let scene_cracks_921:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_iy_919:f64=NaN;
let scene_ix_917:f64=NaN;
let scene_motes_908:Array<Record3144>=changetype<Array<Record3144>>(0);
let scene_lights_906:Lights=changetype<Lights>(0);
let scene_bits_901:support_Class616=changetype<support_Class616>(0);
let scene_ps_896:Particles=changetype<Particles>(0);
let scene_G_887:Array<f64>=changetype<Array<f64>>(0);
let scene_R_885:Rng=changetype<Rng>(0);
let scene_C_883:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5207=(numbers_t_412 <= f64(numbers_t0_413)),$logical5207?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5208((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5209()):Array<Array<f64>|null>{const $bind5210:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5210.v_jag)?0.22:$bind5210.v_jag);let shape_depth_482:f64=(isNaN($bind5210.v_depth)?5.0:$bind5210.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5211(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5213:Array<f64>|null=$get5212(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5213![0];let shape_ay_495:f64=$bind5213![1];const $bind5215:Array<f64>|null=$get5214(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5215![0];let shape_by_500:f64=$bind5215![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5219(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5216=shape_L_506,truth($logical5216)?$logical5216:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5217=shape_L_506,truth($logical5217)?$logical5217:1.0)))))) * f64(shape_off_508))))],$get5218(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5220()):Array<Array<Array<f64>|null>>{const $bind5221:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5221.v_count)?3.0:$bind5221.v_count);let shape_len_520:f64=(isNaN($bind5221.v_len)?20.0:$bind5221.v_len);let shape_jag_522:f64=(isNaN($bind5221.v_jag)?0.3:$bind5221.v_jag);let shape_spread_524:f64=(isNaN($bind5221.v_spread)?0.9:$bind5221.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5223:Array<f64>|null=$get5222(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5223![0];let shape_y_535:f64=$bind5223![1];const $bind5225:Array<f64>|null=$get5224(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5225![0];let shape_py_540:f64=$bind5225![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5226(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5231(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5233((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5234(support_R_704,(f64(support_n_706) - f64(2.0))):$get5235(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5236=(support_r_736 <= f64(0.0)),$logical5236?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5237((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5238(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5239(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5240(support_R_747,(f64(support_n_749) - f64(3.0))):$get5241(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2530=$object5242()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5243((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5244=support_opts_783.v_a,(isNaN($nullish5244)?1.0:$nullish5244));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5245=support_opts_783.v_glint,(isNaN($nullish5245)?-(1.0):$nullish5245));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5249=($logical5247=($logical5246=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5246?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5247?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5249?true:(($logical5248=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5248?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5250(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5251=(support_glint_802 >= f64(0.0)),$logical5251?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5252(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5254=($logical5253=(support_u_813 >= f64(0.0)),$logical5253?(support_u_813 <= f64(1.0)):false),$logical5254?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_hand_833(scene_t_856:f64=NaN):f64{let scene_a_858:f64=0.0;
{const $items5255=scene_TICKS_851;for(let $i5256:i32=0;$i5256<$items5255.length;$i5256++){let scene_tk_860:f64=$items5255[$i5256];if((scene_t_856 > f64(scene_tk_860)))(scene_a_858 += ease_outBack(clamp((f64(((f64(scene_t_856) - f64(scene_tk_860)))) / f64(0.07))),3.0));}}
return (f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_a_858) * f64(((f64(TAU) / f64(12.0)))))));
return NaN;}
function scene_fn866(scene_t_867:f64=NaN):f64{return (((scene_t_867 < f64(scene_OPEN_843))?1.0:pow(Math.max(0.0,(f64(1.0) - f64((f64(((f64(scene_t_867) - f64(scene_OPEN_843)))) / f64(((f64(scene_FREEZE_845) - f64(scene_OPEN_843)))))))),1.6)));
return NaN;}
function scene_clockTime_835(scene_t_872:f64=NaN):f64{let scene_s_874:f64=0.0;
{let scene_u_876:f64=0.0;for(;(scene_u_876 < f64(Math.min(scene_t_872,scene_FREEZE_845)));(scene_u_876 += (f64(1.0) / f64(120.0))))(scene_s_874 += (f64(scene_flow_862(scene_u_876)) / f64(120.0)));}
return scene_s_874;
return NaN;}
function scene_create_837(scene_o_881:Record1123=changetype<Record1123>(0)):Record3783{scene_C_883=fit(scene_o_881.v_palette,8.0);scene_R_885=new Rng(scene_o_881.v_seed);
scene_G_887=$array5257((scene_C_883)!,scene_fn891);
scene_ps_896=new Particles(scene_R_885,scene_fn899,[WHITE,$get5262(scene_C_883,6.0),$get5263(scene_C_883,5.0),$get5264(scene_C_883,4.0)],0);scene_bits_901=new support_Class616($object5265(scene_fn904));scene_lights_906=new Lights();
scene_motes_908=$from5268(14.0,scene_fn913);
scene_ix_917=scene_R_885.range(-(6.0),6.0);scene_iy_919=scene_R_885.range(-(6.0),6.0);scene_cracks_921=[];
scene_walk_923=scene_fn931;
{let scene_i_942:f64=0.0;for(;(scene_i_942 < f64(7.0));scene_i_942++)scene_walk_923(scene_ix_917,scene_iy_919,(f64((f64(((f64(scene_i_942) / f64(7.0)))) * f64(TAU))) + f64(scene_R_885.range(-(0.3),0.3))),16.0,0.0);}
scene_t_944=0.0;scene_tc_946=0.0;scene_ticked_948=0.0;scene_shattered_950=false;scene_frozen_952=false;
scene_face_954
return $object5269(scene_fn1014,scene_fn1064,scene_fn1074);
scene_drawMote_1096
return changetype<Record3783>(0);}
function scene_fn891(scene_c_892:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{let scene_l_894:f64=(f64(luma(scene_c_892)) * f64(255.0));
return rgb((f64(scene_l_894) * f64(0.92)),(f64(scene_l_894) * f64(0.96)),Math.min(255.0,(f64(scene_l_894) * f64(1.06))));
return NaN;}
function scene_fn899($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn904($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn913(scene___914:f64=NaN,scene_i_915:f64=NaN):Record3144{return ($object5270(scene_R_885.range(0.0,TAU),(f64(scene_RC_841) + f64(scene_R_885.range(5.0,14.0))),(f64(scene_R_885.range(1.4,2.6)) * f64(((truth((f64(scene_i_915) % f64(2.0)))?1.0:-(1.0))))),scene_R_885.range(-(0.5),0.5),[WHITE,$get5273(scene_C_883,6.0),$get5274(scene_C_883,5.0)][i32(Math.floor(scene_R_885.next()*[WHITE,$get5275(scene_C_883,6.0),$get5276(scene_C_883,5.0)].length))]));
return changetype<Record3144>(0);}
function scene_fn931(scene_x_932:f64=NaN,scene_y_933:f64=NaN,scene_a_934:f64=NaN,scene_len_935:f64=NaN,scene_depth_936:f64=NaN):void{let scene_pts_938:Array<Array<f64>|null>=[[scene_x_932,scene_y_933]];
{let scene_s_940:f64=0.0;for(;(scene_s_940 < f64(scene_len_935));scene_s_940++){(scene_a_934 += scene_R_885.range(-(0.55),0.55));
(scene_x_932 += (f64(cos(scene_a_934)) * f64(scene_R_885.range(1.6,2.6))));
(scene_y_933 += (f64(sin(scene_a_934)) * f64(scene_R_885.range(1.6,2.6))));
if((hypot(scene_x_932,scene_y_933) > f64((f64(scene_RC_841) - f64(0.5)))))break;
scene_pts_938.push([scene_x_932,scene_y_933]);
if(($logical5279=($logical5278=(scene_depth_936 < f64(1.0)),$logical5278?(scene_pts_938.length > f64(3.0)):false),$logical5279?scene_R_885.chance(0.14):false))scene_walk_923(scene_x_932,scene_y_933,(f64(scene_a_934) + f64((f64(scene_R_885.sign()) * f64(scene_R_885.range(0.6,1.1))))),(f64(scene_len_935) / f64(2.0)),(f64(scene_depth_936) + f64(1.0)));}}
scene_cracks_921.push(scene_pts_938);}
function scene_face_954(scene_p_961:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_s_963:f64=NaN,scene_cracked_964:f64=NaN):void{scene_K_962=$arg1;let scene_cy_966:f64=scene_CY_839;let scene_r_968:f64=(f64(scene_RC_841) * f64(scene_s_963));
if((scene_r_968 < f64(1.0)))return;
scene_p_961.discAlpha(0.0,scene_cy_966,scene_r_968,$get5281(scene_K_962,1.0),scene_fn972);
scene_p_961.ring(0.0,scene_cy_966,(f64(scene_r_968) + f64(0.5)),1.0,$get5282(scene_K_962,6.0));
scene_p_961.ring(0.0,scene_cy_966,(f64(scene_r_968) - f64(1.5)),1.0,$get5283(scene_K_962,4.0));
scene_p_961.ring(0.0,scene_cy_966,(f64(scene_r_968) + f64(2.0)),1.0,$get5284(scene_K_962,3.0),0.6);
{let scene_i_975:f64=0.0;for(;(scene_i_975 < f64(60.0));scene_i_975++){let scene_a_977:f64=(f64(((f64(scene_i_975) / f64(60.0)))) * f64(TAU));
if(truth((f64(scene_i_975) % f64(5.0))))scene_p_961.dot((f64(cos(scene_a_977)) * f64(((f64(scene_r_968) - f64(3.5))))),(f64(scene_cy_966) + f64((f64(sin(scene_a_977)) * f64(((f64(scene_r_968) - f64(3.5))))))),$get5285(scene_K_962,4.0),0.8);else {let scene_q_979:bool=((f64(scene_i_975) % f64(15.0)) == 0.0);let scene_r0_981:f64=(f64(scene_r_968) - f64(((scene_q_979?8.0:6.5))));
scene_p_961.line((f64(cos(scene_a_977)) * f64(scene_r0_981)),(f64(scene_cy_966) + f64((f64(sin(scene_a_977)) * f64(scene_r0_981)))),(f64(cos(scene_a_977)) * f64(((f64(scene_r_968) - f64(3.0))))),(f64(scene_cy_966) + f64((f64(sin(scene_a_977)) * f64(((f64(scene_r_968) - f64(3.0))))))),(scene_q_979?$get5286(scene_K_962,7.0):$get5287(scene_K_962,6.0)));}}}
scene_p_961.ring(0.0,scene_cy_966,(f64(scene_r_968) * f64(0.3)),1.0,$get5288(scene_K_962,4.0),0.8);
let scene_ha_983:f64=(f64((f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(scene_hand_833(scene_t_944)) + f64((f64(Math.PI) / f64(2.0)))))) / f64(12.0))))) + f64(0.9));let scene_sa_985:f64=(f64(scene_hand_833(scene_t_944)) + f64(((scene_frozen_952?(f64(sin((f64(scene_t_944) * f64(70.0)))) * f64(0.012)):0.0))));
scene_p_961.beamColor(0.0,scene_cy_966,(f64((f64(cos(scene_ha_983)) * f64(scene_r_968))) * f64(0.48)),(f64(scene_cy_966) + f64((f64((f64(sin(scene_ha_983)) * f64(scene_r_968))) * f64(0.48)))),2.6,scene_fn990);
scene_p_961.lineFn((f64(-(cos(scene_sa_985))) * f64(5.0)),(f64(scene_cy_966) - f64((f64(sin(scene_sa_985)) * f64(5.0)))),(f64(cos(scene_sa_985)) * f64(((f64(scene_r_968) - f64(4.0))))),(f64(scene_cy_966) + f64((f64(sin(scene_sa_985)) * f64(((f64(scene_r_968) - f64(4.0))))))),scene_fn996);
scene_p_961.line((f64((f64(-(cos(scene_sa_985))) * f64(5.0))) + f64(0.5)),(f64(scene_cy_966) - f64((f64(sin(scene_sa_985)) * f64(5.0)))),(f64(-(cos(scene_sa_985))) * f64(2.0)),(f64(scene_cy_966) - f64((f64(sin(scene_sa_985)) * f64(2.0)))),$get5289(scene_K_962,5.0));
scene_p_961.circle(0.0,scene_cy_966,2.2,$get5290(scene_K_962,5.0));
scene_p_961.circle(0.0,scene_cy_966,1.2,$get5291(scene_K_962,7.0));
if((scene_cracked_964 > f64(0.0))){const $items5292=scene_cracks_921;for(let $i5293:i32=0;$i5293<$items5292.length;$i5293++){let scene_pts_999:Array<Array<f64>|null>=$items5292[$i5293];{let scene_i_1001:f64=0.0;let scene_n_1003:f64=Math.floor((f64(scene_pts_999.length) * f64(scene_cracked_964)));for(;(scene_i_1001 < f64(scene_n_1003));scene_i_1001++){const $bind5295:Array<f64>|null=$get5294(scene_pts_999,scene_i_1001);let scene_x_1006:f64=$bind5295![0];let scene_y_1008:f64=$bind5295![1];let scene_fresh_1010:bool=($logical5296=(scene_i_1001 > f64((f64(scene_n_1003) - f64(3.0)))),$logical5296?(scene_cracked_964 < f64(1.0)):false);
scene_p_961.px(scene_x_1006,(f64(scene_cy_966) + f64(scene_y_1008)),(scene_fresh_1010?WHITE:$get5297(scene_K_962,7.0)));
if(!(scene_fresh_1010))scene_p_961.px(scene_x_1006,(f64((f64(scene_cy_966) + f64(scene_y_1008))) - f64(1.0)),$get5298(scene_K_962,2.0));}}}}}
function scene_fn972(scene_d_973:f64=NaN,$arg1:f64=NaN):f64{return (f64(0.3) + f64((f64((f64(0.35) * f64(scene_d_973))) * f64(scene_d_973))));
return NaN;}
function scene_fn990(scene_u_991:f64=NaN,scene_v_992:f64=NaN):f64{return (((scene_v_992 < f64(0.5))?$get5299(scene_K_962,6.0):$get5300(scene_K_962,4.0)));
return NaN;}
function scene_fn996(scene_u_997:f64=NaN):f64{return (((scene_u_997 > f64(0.75))?$get5301(scene_K_962,7.0):$get5302(scene_K_962,6.0)));
return NaN;}
function scene_fn1014(scene_dt_1015:f64=NaN):void{(scene_t_944 += scene_dt_1015);
(scene_tc_946 = scene_clockTime_835(scene_t_944));
while(($logical5304=(scene_ticked_948 < f64(scene_TICKS_851.length)),$logical5304?(scene_t_944 >= f64($get5303(scene_TICKS_851,scene_ticked_948))):false)){scene_ticked_948++;
let scene_a_1017:f64=scene_hand_833((f64(scene_t_944) + f64(0.1)));
scene_lights_906.add((f64(cos(scene_a_1017)) * f64(((f64(scene_RC_841) - f64(4.0))))),(f64(scene_CY_839) + f64((f64(sin(scene_a_1017)) * f64(((f64(scene_RC_841) - f64(4.0))))))),22.0,$get5305(scene_C_883,6.0),0.6,0.12);
{let scene_i_1019:f64=0.0;for(;(scene_i_1019 < f64(3.0));scene_i_1019++)scene_ps_896.spawn(6.0,(f64(cos(scene_a_1017)) * f64(((f64(scene_RC_841) + f64(1.0))))),(f64(scene_CY_839) + f64((f64(sin(scene_a_1017)) * f64(((f64(scene_RC_841) + f64(1.0))))))),(f64((f64(cos(scene_a_1017)) * f64(30.0))) + f64(scene_R_885.range(-(15.0),15.0))),(f64((f64(sin(scene_a_1017)) * f64(30.0))) + f64(scene_R_885.range(-(15.0),15.0))),scene_R_885.range(0.2,0.4),[WHITE,$get5307(scene_C_883,6.0)][i32(Math.floor(scene_R_885.next()*[WHITE,$get5308(scene_C_883,6.0)].length))],scene_R_885.range(0.7,1.3));}}
if(($logical5309=!(scene_frozen_952),$logical5309?(scene_t_944 >= f64(scene_FREEZE_845)):false)){(scene_frozen_952 = true);
scene_lights_906.add(0.0,scene_CY_839,70.0,WHITE,0.7,0.2);}
if(($logical5310=!(scene_shattered_950),$logical5310?(scene_t_944 >= f64(scene_SHATTER_849)):false)){(scene_shattered_950 = true);
scene_lights_906.add(0.0,scene_CY_839,80.0,WHITE,0.8,0.16);
scene_lights_906.add(0.0,scene_CY_839,100.0,$get5311(scene_C_883,5.0),0.6,0.6);
{let scene_i_1021:f64=0.0;for(;(scene_i_1021 < f64(64.0));scene_i_1021++){let scene_a_1023:f64=scene_R_885.range(0.0,TAU);let scene_d_1025:f64=scene_R_885.range(0.0,scene_RC_841);let scene_x_1027:f64=(f64(cos(scene_a_1023)) * f64(scene_d_1025));let scene_y_1029:f64=(f64(scene_CY_839) + f64((f64(sin(scene_a_1023)) * f64(scene_d_1025))));let scene_sp_1031:f64=scene_R_885.range(40.0,140.0);
let scene_dx_1033:f64=(f64(scene_x_1027) - f64(scene_ix_917));let scene_dy_1035:f64=(f64((f64(scene_y_1029) - f64(scene_CY_839))) - f64(scene_iy_919));let scene_l_1037:f64=($logical5312=hypot(scene_dx_1033,scene_dy_1035),truth($logical5312)?$logical5312:1.0);
scene_bits_901.add($object5313(support_B_614.v_SHARD,scene_x_1027,scene_y_1029,(f64((f64(((f64(scene_dx_1033) / f64(scene_l_1037)))) * f64(scene_sp_1031))) + f64(scene_R_885.range(-(25.0),25.0))),(f64((f64((f64(((f64(scene_dy_1035) / f64(scene_l_1037)))) * f64(scene_sp_1031))) * f64(0.7))) - f64(scene_R_885.range(40.0,120.0))),0.9,0.5,0.25,scene_R_885.range(0.8,1.15),scene_R_885.range(0.0,TAU),scene_R_885.range(-(22.0),22.0),scene_R_885.range(1.5,3.6),[$get5318(scene_G_887,7.0),$get5319(scene_G_887,6.0),$get5320(scene_G_887,6.0),$get5321(scene_G_887,5.0)][i32(Math.floor(scene_R_885.next()*[$get5322(scene_G_887,7.0),$get5323(scene_G_887,6.0),$get5324(scene_G_887,6.0),$get5325(scene_G_887,5.0)].length))]));}}
{let scene_i_1039:f64=0.0;for(;(scene_i_1039 < f64(10.0));scene_i_1039++){let scene_a_1041:f64=scene_R_885.range(0.0,TAU);let scene_sp_1043:f64=scene_R_885.range(40.0,110.0);
scene_bits_901.add($object5326(support_B_614.v_CHUNK,(f64((f64(cos(scene_a_1041)) * f64(scene_RC_841))) * f64(0.6)),(f64(scene_CY_839) + f64((f64((f64(sin(scene_a_1041)) * f64(scene_RC_841))) * f64(0.6)))),(f64(cos(scene_a_1041)) * f64(scene_sp_1043)),(f64((f64((f64(sin(scene_a_1041)) * f64(scene_sp_1043))) * f64(0.6))) - f64(scene_R_885.range(60.0,130.0))),1.0,0.4,0.3,scene_R_885.range(0.9,1.15),scene_R_885.range(0.0,TAU),scene_R_885.range(-(14.0),14.0),scene_R_885.range(1.6,3.0),[$get5327(scene_G_887,1.0),$get5328(scene_G_887,3.0),$get5329(scene_G_887,4.0),$get5330(scene_G_887,6.0),$get5331(scene_G_887,7.0)]));}}
{let scene_i_1045:f64=0.0;for(;(scene_i_1045 < f64(26.0));scene_i_1045++){let scene_a_1047:f64=scene_R_885.range(0.0,TAU);let scene_sp_1049:f64=scene_R_885.range(30.0,110.0);
scene_ps_896.spawn((truth((f64(scene_i_1045) % f64(2.0)))?6.0:1.0),0.0,scene_CY_839,(f64(cos(scene_a_1047)) * f64(scene_sp_1049)),(f64(sin(scene_a_1047)) * f64(scene_sp_1049)),scene_R_885.range(0.4,0.8),[WHITE,$get5334(scene_C_883,6.0),$get5335(scene_C_883,5.0)][i32(Math.floor(scene_R_885.next()*[WHITE,$get5336(scene_C_883,6.0),$get5337(scene_C_883,5.0)].length))],scene_R_885.range(0.8,1.8));}}
{let scene_i_1051:f64=0.0;for(;(scene_i_1051 < f64(18.0));scene_i_1051++){let scene_a_1053:f64=scene_R_885.range(0.0,TAU);let scene_sp_1055:f64=scene_R_885.range(90.0,200.0);
scene_ps_896.spawn(0.0,0.0,scene_CY_839,(f64(cos(scene_a_1053)) * f64(scene_sp_1055)),(f64(sin(scene_a_1053)) * f64(scene_sp_1055)),scene_R_885.range(0.2,0.45));}}
{let scene_i_1057:f64=0.0;for(;(scene_i_1057 < f64(12.0));scene_i_1057++){let scene_a_1059:f64=scene_R_885.range(0.0,TAU);let scene_d_1061:f64=scene_R_885.range(0.0,(f64(scene_RC_841) * f64(0.8)));
scene_ps_896.spawn(4.0,(f64(cos(scene_a_1059)) * f64(scene_d_1061)),(f64(scene_CY_839) + f64((f64(sin(scene_a_1059)) * f64(scene_d_1061)))),(f64(cos(scene_a_1059)) * f64(scene_R_885.range(10.0,40.0))),(f64((f64(sin(scene_a_1059)) * f64(scene_R_885.range(10.0,30.0)))) - f64(scene_R_885.range(5.0,20.0))),scene_R_885.range(0.6,1.0),(scene_R_885.chance(0.5)?$get5338(scene_G_887,5.0):$get5339(scene_C_883,4.0)),scene_R_885.range(3.0,6.0));}}}
scene_bits_901.update(scene_dt_1015);
scene_ps_896.update(scene_dt_1015);
scene_lights_906.update(scene_dt_1015);}
function scene_fn1064(scene_p_1065:Writer=changetype<Writer>(0)):void{let scene_k_1067:f64=(f64(smooth(0.0,scene_OPEN_843,scene_t_944)) * f64(((f64(1.0) - f64(smooth(scene_SHATTER_849,(f64(scene_SHATTER_849) + f64(0.5)),scene_t_944))))));let scene_cold_1069:bool=(scene_t_944 >= f64(scene_FREEZE_845));
if((scene_k_1067 > f64(0.0)))scene_p_1065.glow(0.0,-(1.0),40.0,(scene_cold_1069?$get5340(scene_G_887,5.0):$get5341(scene_C_883,4.0)),(f64(0.25) * f64(scene_k_1067)));
if((scene_t_944 < f64(scene_SHATTER_849))){const $items5342=scene_motes_908;for(let $i5343:i32=0;$i5343<$items5342.length;$i5343++){let scene_m_1071:Record3144=$items5342[$i5343];scene_drawMote_1096(scene_p_1065,scene_m_1071,true);}}}
function scene_fn1074(scene_p_1075:Writer=changetype<Writer>(0)):void{let scene_cold_1077:bool=(scene_t_944 >= f64(scene_FREEZE_845));let scene_s_1079:f64=((scene_t_944 < f64(scene_OPEN_843))?ease_outBack((f64(scene_t_944) / f64(scene_OPEN_843)),2.6):1.0);
if((scene_t_944 < f64(scene_SHATTER_849))){let scene_white_1081:bool=($logical5345=(($logical5344=(scene_t_944 >= f64(scene_FREEZE_845)),$logical5344?(scene_t_944 < f64((f64(scene_FREEZE_845) + f64(0.06)))):false)),$logical5345?true:(scene_t_944 >= f64((f64(scene_SHATTER_849) - f64(0.05)))));
scene_face_954(scene_p_1075,(scene_white_1081?$array5346((scene_G_887)!,scene_fn1084):(scene_cold_1077?scene_G_887:scene_C_883)),scene_s_1079,clamp((f64(((f64(scene_t_944) - f64(scene_CRACK_847)))) / f64(0.18))));
scene_p_1075.glow(0.0,scene_CY_839,(f64(scene_RC_841) * f64(1.9)),(scene_cold_1077?$get5347(scene_G_887,5.0):$get5348(scene_C_883,4.0)),(f64(0.32) * f64(scene_s_1079)));
scene_p_1075.glowRing(0.0,scene_CY_839,scene_RC_841,7.0,(scene_cold_1077?$get5349(scene_G_887,6.0):$get5350(scene_C_883,5.0)),(f64(0.28) * f64(scene_s_1079)));
{const $items5351=scene_motes_908;for(let $i5352:i32=0;$i5352<$items5351.length;$i5352++){let scene_m_1086:Record3144=$items5351[$i5352];scene_drawMote_1096(scene_p_1075,scene_m_1086,false);}}}
if((scene_t_944 < f64(0.35))){let scene_q_1088:f64=(f64(scene_t_944) / f64(0.35));
scene_p_1075.ring(0.0,scene_CY_839,(f64(scene_RC_841) * f64(((f64(0.4) + f64((f64(1.2) * f64(ease_outCubic(scene_q_1088)))))))),Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_q_1088)))))),((scene_q_1088 < f64(0.3))?WHITE:$get5353(scene_C_883,6.0)),(f64(1.2) - f64(scene_q_1088)));
if((scene_q_1088 < f64(0.5)))support_flare_604(scene_p_1075,0.0,scene_CY_839,(f64((f64(26.0) * f64(((f64(1.0) - f64((f64(scene_q_1088) * f64(2.0)))))))) + f64(2.0)),(f64(1.0) - f64((f64(scene_q_1088) * f64(2.0)))),scene_C_883);}
if((scene_t_944 < f64(scene_SHATTER_849))){const $items5354=scene_TICKS_851;for(let $i5355:i32=0;$i5355<$items5354.length;$i5355++){let scene_tk_1090:f64=$items5354[$i5355];{if((scene_t_944 < f64(scene_tk_1090)))continue;
let scene_q_1092:f64=(f64(((f64(scene_tc_946) - f64(scene_clockTime_835(scene_tk_1090))))) / f64(0.32));
if((scene_q_1092 >= f64(1.0)))continue;
scene_p_1075.ring(0.0,scene_CY_839,(f64((f64(scene_RC_841) + f64(3.0))) + f64((f64(24.0) * f64(ease_outCubic(scene_q_1092))))),1.0,(scene_cold_1077?$get5356(scene_G_887,5.0):$get5357(scene_C_883,5.0)),(f64(((scene_cold_1077?0.6:0.8))) * f64(pow((f64(1.0) - f64(scene_q_1092)),1.6))));}}}
if(($logical5358=(scene_t_944 >= f64(scene_SHATTER_849)),$logical5358?(scene_t_944 < f64((f64(scene_SHATTER_849) + f64(0.2)))):false)){let scene_q_1094:f64=(f64(((f64(scene_t_944) - f64(scene_SHATTER_849)))) / f64(0.2));
support_flare_604(scene_p_1075,0.0,scene_CY_839,(f64((f64(34.0) * f64(((f64(1.0) - f64(scene_q_1094)))))) + f64(2.0)),(f64(1.0) - f64(scene_q_1094)),scene_C_883);
scene_p_1075.ring(0.0,scene_CY_839,(f64(scene_RC_841) + f64((f64(30.0) * f64(ease_outCubic(scene_q_1094))))),Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_q_1094)))))),WHITE,(f64(1.2) - f64(scene_q_1094)));}
scene_bits_901.draw(scene_p_1075);
scene_ps_896.draw();
scene_lights_906.draw();}
function scene_fn1084($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return WHITE;
return NaN;}
function scene_drawMote_1096(scene_p_1102:Writer=changetype<Writer>(0),scene_m_1103:Record3144=changetype<Record3144>(0),scene_back_1104:bool=false):void{let scene_a_1106:f64=(f64(scene_m_1103.v_a) + f64((f64(scene_m_1103.v_w) * f64(scene_tc_946))));let scene_z_1108:f64=sin(scene_a_1106);
if(((scene_z_1108 < f64(0.0)) != scene_back_1104))return;
let scene_x_1110:f64=(f64(cos(scene_a_1106)) * f64(scene_m_1103.v_r));let scene_y_1112:f64=(f64((f64(scene_CY_839) + f64((f64((f64(cos(scene_a_1106)) * f64(scene_m_1103.v_r))) * f64(scene_m_1103.v_tilt))))) + f64((f64((f64(scene_z_1108) * f64(scene_m_1103.v_r))) * f64(0.3))));let scene_cold_1114:bool=(scene_t_944 >= f64(scene_FREEZE_845));let scene_v_1116:f64=(f64(scene_flow_862(scene_t_944)) * f64(scene_m_1103.v_w));
let scene_c_1118:f64=(scene_cold_1114?$get5359(scene_G_887,6.0):scene_m_1103.v_c);
scene_p_1102.dot(scene_x_1110,scene_y_1112,scene_c_1118,(scene_back_1104?0.6:1.0));
if((Math.abs(scene_v_1116) > f64(0.2))){let scene_k_1120:f64=1.0;for(;(scene_k_1120 <= f64(3.0));scene_k_1120++){let scene_b_1122:f64=(f64(scene_a_1106) - f64((f64((f64((f64(Math.sign(scene_m_1103.v_w)) * f64(scene_k_1120))) * f64(0.05))) * f64(Math.min(1.0,Math.abs(scene_v_1116))))));
scene_p_1102.dot((f64(cos(scene_b_1122)) * f64(scene_m_1103.v_r)),(f64((f64(scene_CY_839) + f64((f64((f64(cos(scene_b_1122)) * f64(scene_m_1103.v_r))) * f64(scene_m_1103.v_tilt))))) + f64((f64((f64(sin(scene_b_1122)) * f64(scene_m_1103.v_r))) * f64(0.3)))),((scene_k_1120 < f64(2.0))?$get5360(scene_C_883,5.0):$get5361(scene_C_883,4.0)),(f64(((scene_back_1104?0.5:0.9))) * f64(((f64(1.0) - f64((f64(scene_k_1120) / f64(4.0))))))));}}
if(!(scene_back_1104))scene_p_1102.glow(scene_x_1110,scene_y_1112,5.0,(scene_cold_1114?$get5362(scene_G_887,6.0):$get5363(scene_C_883,6.0)),0.3);}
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
let support_PF_612:Record1687=$object5364(1.0,2.0,4.0);
let support_B_614:Record1699=$object5365(0.0,1.0,2.0);
let scene_CY_839:f64=-(42.0);let scene_RC_841:f64=26.0;let scene_OPEN_843:f64=0.3;let scene_FREEZE_845:f64=1.75;let scene_CRACK_847:f64=2.2;let scene_SHATTER_849:f64=2.42;
let scene_TICKS_851:Array<f64>=[0.36,0.46,0.57,0.7,0.85,1.03,1.24,1.49];
let scene_flow_862:((a0:f64)=>f64)=scene_fn866;
function $array5208(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5209():Record470{const r=new Record470();return r;}
function $get5211(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5212(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5214(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5218(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5219(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5220():Record511{const r=new Record511();return r;}
function $get5222(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5224(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5226(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5229(a0:f64):Record1610{const r=new Record1610();r.v_length=a0;return r;}
function $from5231(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5233(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5234(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5235(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5237(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5238(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5239(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5240(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5241(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5242():Record2530{const r=new Record2530();return r;}
function $array5243(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5250(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5252(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5257(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get5259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5260(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5261(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5258(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3099{const r=new Record3099();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5262(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5263(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5264(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5265(a0:((a0:f64)=>f64)):Record3124{const r=new Record3124();r.v_ground=a0;return r;}
function $object5266(a0:f64):Record3138{const r=new Record3138();r.v_length=a0;return r;}
function $from5268(n:f64,cb:((a0:f64,a1:f64)=>Record3144)):Array<Record3144>{const out=new Array<Record3144>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5269(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3783{const r=new Record3783();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5271(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5272(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5273(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5274(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5275(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5276(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5270(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3144{const r=new Record3144();r.v_a=a0;r.v_r=a1;r.v_w=a2;r.v_tilt=a3;r.v_c=a4;return r;}
function $get5281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5284(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5285(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5287(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5288(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5289(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5290(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5291(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5294(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5297(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5298(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5299(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5300(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5319(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5313(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1744|null{const r=new Record1744();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get5327(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5326(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record1744|null{const r=new Record1744();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_ramp=a12;return r;}
function $get5332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5336(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5346(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get5347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5353(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5364(a0:f64,a1:f64,a2:f64):Record1687{const r=new Record1687();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5365(a0:f64,a1:f64,a2:f64):Record1699{const r=new Record1699();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5367(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1744|null,a12:f64,a13:f64):Record1744|null{const r=new Record1744();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5369(a:Array<Record1744|null>,i:f64):Record1744|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5376(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5380(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5383():Record3124{const r=new Record3124();return r;}
let savedFx:Record3783=changetype<Record3783>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1123();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_837(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
