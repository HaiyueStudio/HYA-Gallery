// Native port of spawn/respawn-beam; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1595{v_length:f64=NaN;}
class Record2515{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3058{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;v_c:f64=NaN;v_edge:bool=false;has_v_edge:bool=false;}
class Record877{v_h:f64=NaN;v_w:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_x:f64=NaN;v_y:f64=NaN;v_list:Array<Record3058|null>=changetype<Array<Record3058|null>>(0);v_cell:((a0:f64,a1:f64)=>Record3058|null)=changetype<((a0:f64,a1:f64)=>Record3058|null)>(0);}
class Record3239{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;}
class Record1105{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_width:f64=NaN;v_seed:f64=NaN;}
class Record3324{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3353{v_length:f64=NaN;}
class Record3359{v_o:f64=NaN;v_f:f64=NaN;v_w:f64=NaN;}
class Record3529{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1729|null>=changetype<Array<Record1729|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1694=$object5391()){(this.v_list = []);
(this.v_ground = ($nullish5392=support_opts_622.v_ground,($nullish5392==null?(support_fn625):$nullish5392)));}
add(support_b_632:Record1729|null=null):void{let support_life_634:f64=($nullish5374=support_b_632!.v_life,(isNaN($nullish5374)?1.0:$nullish5374));
this.v_list.push($object5375(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1729|null=$get5377(this.v_list,support_i_646);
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
if(($logical5379=($logical5378=(support_b_648!.v_g <= f64(0.0)),$logical5378?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5379?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5380=(support_b_648!.v_bounce > f64(0.0)),$logical5380?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5381=this.v_list;for(let $i5382:i32=0;$i5382<$items5381.length;$i5382++){let support_b_660:Record1729|null=$items5381[$i5382];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5384(((($nullish5385=support_b_660!.v_ramp,($nullish5385==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5385))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5386(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5387(support_R_670,(f64(support_n_672) - f64(1.0))):$get5388(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5389(support_R_670,(f64(support_n_672) - f64(3.0))):$get5390(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1672{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1684{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1729{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1694{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5225:bool=false;
let $logical5234:f64=NaN;
let $logical5235:f64=NaN;
let $logical5254:bool=false;
let $nullish5262:f64=NaN;
let $nullish5263:f64=NaN;
let $logical5264:bool=false;
let $logical5265:bool=false;
let $logical5266:bool=false;
let $logical5267:bool=false;
let $logical5269:bool=false;
let $logical5271:bool=false;
let $logical5272:bool=false;
let $logical5277:bool=false;
let $logical5278:bool=false;
let $logical5279:bool=false;
let $logical5282:bool=false;
let $logical5283:bool=false;
let $logical5284:bool=false;
let $logical5286:bool=false;
let $logical5288:bool=false;
let $logical5289:bool=false;
let $logical5290:bool=false;
let $logical5291:bool=false;
let $logical5306:bool=false;
let $logical5309:bool=false;
let $logical5316:bool=false;
let $logical5317:bool=false;
let $logical5318:bool=false;
let $logical5319:bool=false;
let $logical5329:bool=false;
let $logical5336:bool=false;
let $logical5350:bool=false;
let $logical5352:bool=false;
let $logical5353:bool=false;
let $logical5356:bool=false;
let $logical5359:bool=false;
let $logical5363:bool=false;
let $logical5368:bool=false;
let $nullish5374:f64=NaN;
let $logical5378:bool=false;
let $logical5379:bool=false;
let $logical5380:bool=false;
let $nullish5383:Array<f64>=changetype<Array<f64>>(0);
let $nullish5385:Array<f64>=changetype<Array<f64>>(0);
let $nullish5392:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_sk_1058:f64=NaN;
let scene_bottom_969:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_width_962:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_DROP_960:f64=NaN;
let scene_finished_958:bool=false;
let scene_slammed_956:bool=false;
let scene_t_954:f64=NaN;
let scene_rowT_947:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_scanY_940:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_strands_931:Array<Record3359>=changetype<Array<Record3359>>(0);
let scene_lights_929:Lights=changetype<Lights>(0);
let scene_ps_927:Particles=changetype<Particles>(0);
let scene_TOPY_925:f64=NaN;
let scene_H_923:f64=NaN;
let scene_top_921:f64=NaN;
let scene_rim_919:Array<Record3239>=changetype<Array<Record3239>>(0);
let scene_body_917:Record877=changetype<Record877>(0);
let scene_BW_915:f64=NaN;
let scene_R_908:Rng=changetype<Rng>(0);
let scene_C_906:Array<f64>=changetype<Array<f64>>(0);
let scene_o_904:Record1105=changetype<Record1105>(0);
let shared_on_852:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_cells_850:Array<Record3058|null>=changetype<Array<Record3058|null>>(0);
let shared_m_844:MaskBits=changetype<MaskBits>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5225=(numbers_t_412 <= f64(numbers_t0_413)),$logical5225?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5226((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5227()):Array<Array<f64>|null>{const $bind5228:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5228.v_jag)?0.22:$bind5228.v_jag);let shape_depth_482:f64=(isNaN($bind5228.v_depth)?5.0:$bind5228.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5229(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5231:Array<f64>|null=$get5230(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5231![0];let shape_ay_495:f64=$bind5231![1];const $bind5233:Array<f64>|null=$get5232(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5233![0];let shape_by_500:f64=$bind5233![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5237(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5234=shape_L_506,truth($logical5234)?$logical5234:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5235=shape_L_506,truth($logical5235)?$logical5235:1.0)))))) * f64(shape_off_508))))],$get5236(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5238()):Array<Array<Array<f64>|null>>{const $bind5239:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5239.v_count)?3.0:$bind5239.v_count);let shape_len_520:f64=(isNaN($bind5239.v_len)?20.0:$bind5239.v_len);let shape_jag_522:f64=(isNaN($bind5239.v_jag)?0.3:$bind5239.v_jag);let shape_spread_524:f64=(isNaN($bind5239.v_spread)?0.9:$bind5239.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5241:Array<f64>|null=$get5240(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5241![0];let shape_y_535:f64=$bind5241![1];const $bind5243:Array<f64>|null=$get5242(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5243![0];let shape_py_540:f64=$bind5243![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5244(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5249(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5251((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5252(support_R_704,(f64(support_n_706) - f64(2.0))):$get5253(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5254=(support_r_736 <= f64(0.0)),$logical5254?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5255((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5256(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5257(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5258(support_R_747,(f64(support_n_749) - f64(3.0))):$get5259(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2515=$object5260()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5261((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5262=support_opts_783.v_a,(isNaN($nullish5262)?1.0:$nullish5262));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5263=support_opts_783.v_glint,(isNaN($nullish5263)?-(1.0):$nullish5263));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5267=($logical5265=($logical5264=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5264?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5265?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5267?true:(($logical5266=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5266?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5268(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5269=(support_glint_802 >= f64(0.0)),$logical5269?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5270(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5272=($logical5271=(support_u_813 >= f64(0.0)),$logical5271?(support_u_813 <= f64(1.0)):false),$logical5272?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_bodyOf_833(shared_actor_841:MaskActor=changetype<MaskActor>(0),shared_C_842:Array<f64>=changetype<Array<f64>>(0)):Record877{shared_m_844=shared_actor_841.mask;let shared_px_846:Uint32Array=shared_actor_841.pixels;let shared_list_848:Array<Record3058|null>=[];shared_cells_850=new Array<Record3058|null>(i32((f64(shared_m_844.w) * f64(shared_m_844.h)))).fill(null);
shared_on_852=shared_fn857;
{let shared_my_861:f64=0.0;for(;(shared_my_861 < f64(shared_m_844.h));shared_my_861++){let shared_mx_863:f64=0.0;for(;(shared_mx_863 < f64(shared_m_844.w));shared_mx_863++){if(!(shared_on_852(shared_mx_863,shared_my_861)))continue;
let shared_own_865:f64=$get5274(shared_px_846,(f64((f64(shared_my_861) * f64(shared_m_844.w))) + f64(shared_mx_863)));
let shared_c_867:f64=(truth(shared_own_865)?hex(shared_own_865):$get5275(shared_C_842,Math.max(1.0,Math.min((f64(shared_C_842.length) - f64(2.0)),round((f64(((f64(shared_C_842.length) - f64(2.0)))) * f64(((f64(0.85) - f64((f64(((f64(shared_my_861) / f64(shared_m_844.h)))) * f64(0.5))))))))))));
let shared_b_869:Record3058|null=$object5276((f64(shared_actor_841.x) + f64(shared_mx_863)),(f64(shared_actor_841.y) + f64(shared_my_861)),shared_mx_863,shared_my_861,shared_c_867,($logical5279=($logical5278=($logical5277=!(shared_on_852((f64(shared_mx_863) - f64(1.0)),shared_my_861)),$logical5277?true:!(shared_on_852((f64(shared_mx_863) + f64(1.0)),shared_my_861))),$logical5278?true:!(shared_on_852(shared_mx_863,(f64(shared_my_861) - f64(1.0))))),$logical5279?true:!(shared_on_852(shared_mx_863,(f64(shared_my_861) + f64(1.0))))));
shared_list_848.push(shared_b_869);
(shared_cells_850[i32((f64((f64(shared_my_861) * f64(shared_m_844.w))) + f64(shared_mx_863)))] = shared_b_869);}}}
return $object5281(shared_list_848,shared_m_844.w,shared_m_844.h,shared_actor_841.x,shared_actor_841.y,shared_on_852,shared_fn874);
return changetype<Record877>(0);}
function shared_fn857(shared_mx_858:f64=NaN,shared_my_859:f64=NaN):bool{return ($logical5286=($logical5284=($logical5283=($logical5282=(shared_mx_858 >= f64(0.0)),$logical5282?(shared_my_859 >= f64(0.0)):false),$logical5283?(shared_mx_858 < f64(shared_m_844.w)):false),$logical5284?(shared_my_859 < f64(shared_m_844.h)):false),$logical5286?!(!(truth($get5285(shared_m_844.data,(f64((f64(shared_my_859) * f64(shared_m_844.w))) + f64(shared_mx_858)))))):false);
return false;}
function shared_fn874(shared_mx_875:f64=NaN,shared_my_876:f64=NaN):Record3058|null{return ((shared_on_852(shared_mx_875,shared_my_876)?$get5287(shared_cells_850,(f64((f64(shared_my_876) * f64(shared_m_844.w))) + f64(shared_mx_875))):null));
return null;}
function shared_rimOf_835(shared_body_881:Record877=changetype<Record877>(0)):Array<Record3239>{let shared_out_883:Array<Record3239>=[];
{let shared_my_885:f64=-(1.0);for(;(shared_my_885 <= f64(shared_body_881.v_h));shared_my_885++){let shared_mx_887:f64=-(1.0);for(;(shared_mx_887 <= f64(shared_body_881.v_w));shared_mx_887++)if(($logical5291=!(shared_body_881.v_on(shared_mx_887,shared_my_885)),$logical5291?(($logical5290=($logical5289=($logical5288=shared_body_881.v_on((f64(shared_mx_887) - f64(1.0)),shared_my_885),$logical5288?true:shared_body_881.v_on((f64(shared_mx_887) + f64(1.0)),shared_my_885)),$logical5289?true:shared_body_881.v_on(shared_mx_887,(f64(shared_my_885) - f64(1.0)))),$logical5290?true:shared_body_881.v_on(shared_mx_887,(f64(shared_my_885) + f64(1.0))))):false))shared_out_883.push($object5292((f64(shared_body_881.v_x) + f64(shared_mx_887)),(f64(shared_body_881.v_y) + f64(shared_my_885)),shared_mx_887,shared_my_885));}}
return shared_out_883;
return changetype<Array<Record3239>>(0);}
function scene_create_889($arg0:Record1105=changetype<Record1105>(0)):Record3529{scene_o_904=$arg0;scene_C_906=fit(scene_o_904.v_palette,7.0);scene_R_908=new Rng(scene_o_904.v_seed);let scene_floor_910:((a0:f64)=>f64)=scene_fn913;scene_BW_915=scene_o_904.v_width;
scene_body_917=shared_bodyOf_833(scene_o_904.v_actor,scene_C_906);scene_rim_919=shared_rimOf_835(scene_body_917);scene_top_921=scene_body_917.v_y;scene_H_923=scene_body_917.v_h;scene_TOPY_925=-(136.0);
scene_ps_927=new Particles(scene_R_908,scene_floor_910,[WHITE,$get5298(scene_C_906,5.0),$get5299(scene_C_906,4.0),$get5300(scene_C_906,3.0)],0);scene_lights_929=new Lights();
scene_strands_931=$from5303(6.0,scene_fn936);
scene_scanY_940=scene_fn944;
scene_rowT_947=scene_fn951;
scene_t_954=0.0;scene_slammed_956=false;scene_finished_958=false;
scene_DROP_960=0.07;
scene_width_962=scene_fn966;
scene_bottom_969=scene_fn973;
return $object5304(scene_fn978,scene_fn1010,scene_fn1053);
return changetype<Record3529>(0);}
function scene_fn913($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn936(scene___937:f64=NaN,scene_i_938:f64=NaN):Record3359{return ($object5305((f64((f64(rand(scene_i_938,1.0)) * f64(1.6))) - f64(0.8)),(f64(1.0) + f64((f64(rand(scene_i_938,2.0)) * f64(3.0)))),rand(scene_i_938,3.0)));
return changetype<Record3359>(0);}
function scene_fn944(scene_t_945:f64=NaN):f64{return (f64(-(ease_inOutSine(clamp((f64(((f64(scene_t_945) - f64(scene_WRITE0_893)))) / f64(scene_WRITE_895)))))) * f64(((f64(scene_H_923) + f64(2.0)))));
return NaN;}
function scene_fn951(scene_my_952:f64=NaN):f64{return (f64(scene_WRITE0_893) + f64((f64(((f64(scene_WRITE_895) * f64(Math.acos((f64(1.0) - f64((f64(2.0) * f64(clamp((f64(((f64(scene_H_923) - f64(scene_my_952)))) / f64(((f64(scene_H_923) + f64(2.0))))))))))))))) / f64(Math.PI))));
return NaN;}
function scene_fn966(scene_t_967:f64=NaN):f64{return (((scene_t_967 < f64((f64(scene_SLAM_891) - f64(scene_DROP_960))))?0.0:((scene_t_967 < f64(scene_SLAM_891))?(f64(scene_BW_915) * f64(0.6)):((scene_t_967 < f64(scene_LIFT_899))?(f64((f64(scene_BW_915) * f64(((f64(1.0) + f64((f64(0.4) * f64(exp((f64(-(((f64(scene_t_967) - f64(scene_SLAM_891))))) * f64(10.0))))))))))) * f64(((f64(0.92) + f64((f64(0.08) * f64(sin((f64(scene_t_967) * f64(40.0)))))))))):(f64(scene_BW_915) * f64(((f64(1.0) - f64(ease_outCubic(clamp((f64(((f64(scene_t_967) - f64(scene_LIFT_899)))) / f64(0.3)))))))))))));
return NaN;}
function scene_fn973(scene_t_974:f64=NaN):f64{return (((scene_t_974 < f64(scene_LIFT_899))?0.0:(f64(-(150.0)) * f64(ease_inCubic(clamp((f64(((f64(scene_t_974) - f64(scene_LIFT_899)))) / f64(0.4))))))));
return NaN;}
function scene_fn978(scene_dt_979:f64=NaN):void{(scene_t_954 += scene_dt_979);
if(($logical5306=(scene_t_954 < f64(scene_SLAM_891)),$logical5306?scene_R_908.chance(0.5):false)){let scene_s_981:f64=scene_R_908.sign();let scene_D_983:f64=scene_R_908.range(18.0,40.0);let scene_T_985:f64=scene_R_908.range(0.15,0.25);let scene_v_987:f64=(f64(((f64(scene_D_983) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_985)))) - f64(1.0)))));
scene_ps_927.spawn(2.0,(f64(scene_s_981) * f64(scene_D_983)),-(scene_R_908.range(0.0,3.0)),(f64(-(scene_s_981)) * f64(scene_v_987)),0.0,scene_T_985,(scene_R_908.chance(0.5)?$get5307(scene_C_906,5.0):$get5308(scene_C_906,4.0)));}
if(($logical5309=!(scene_slammed_956),$logical5309?(scene_t_954 >= f64(scene_SLAM_891)):false)){(scene_slammed_956 = true);
scene_lights_929.add(0.0,-(28.0),64.0,$get5310(scene_C_906,4.0),1.0,0.5);
scene_lights_929.add(0.0,-(52.0),80.0,$get5311(scene_C_906,5.0),1.1,0.4);
scene_lights_929.add(0.0,-(9.0),24.0,WHITE,0.9,0.12);
{let scene_i_989:f64=0.0;for(;(scene_i_989 < f64(40.0));scene_i_989++){let scene_s_991:f64=scene_R_908.sign();let scene_sp_993:f64=scene_R_908.range(60.0,135.0);
scene_ps_927.spawn(0.0,(f64(scene_s_991) * f64(scene_R_908.range(0.0,6.0))),-(1.0),(f64(scene_s_991) * f64(scene_sp_993)),-(scene_R_908.range(20.0,140.0)),scene_R_908.range(0.25,0.7));}}
{let scene_i_995:f64=0.0;for(;(scene_i_995 < f64(12.0));scene_i_995++)scene_ps_927.spawn(6.0,scene_R_908.range(-(scene_BW_915),scene_BW_915),-(scene_R_908.range(2.0,40.0)),scene_R_908.range(-(20.0),20.0),-(scene_R_908.range(20.0,70.0)),scene_R_908.range(0.5,1.0),[WHITE,$get5313(scene_C_906,5.0)][i32(Math.floor(scene_R_908.next()*[WHITE,$get5314(scene_C_906,5.0)].length))],scene_R_908.range(0.8,1.8));}
{let scene_i_997:f64=0.0;for(;(scene_i_997 < f64(8.0));scene_i_997++){let scene_s_999:f64=scene_R_908.sign();
scene_ps_927.spawn(5.0,(f64(scene_s_999) * f64(scene_R_908.range(4.0,10.0))),-(1.0),(f64(scene_s_999) * f64(scene_R_908.range(30.0,80.0))),-(scene_R_908.range(3.0,10.0)),scene_R_908.range(0.4,0.7),$get5315(scene_C_906,2.0),scene_R_908.range(1.5,3.0));}}}
if(($logical5317=($logical5316=(scene_t_954 > f64(scene_WRITE0_893)),$logical5316?(scene_t_954 < f64(scene_DONE_897)):false),$logical5317?scene_R_908.chance(0.45):false)){let scene_y_1001:f64=scene_scanY_940(scene_t_954);let scene_s_1003:f64=scene_R_908.sign();
scene_ps_927.spawn(0.0,(f64(scene_s_1003) * f64(scene_R_908.range(6.0,11.0))),scene_y_1001,(f64(scene_s_1003) * f64(scene_R_908.range(40.0,140.0))),scene_R_908.range(-(60.0),10.0),scene_R_908.range(0.15,0.35));}
if(($logical5319=($logical5318=(scene_t_954 > f64(scene_SLAM_891)),$logical5318?(scene_t_954 < f64((f64(scene_LIFT_899) + f64(0.2)))):false),$logical5319?scene_R_908.chance(0.6):false))scene_ps_927.spawn(6.0,(f64(scene_R_908.range(-(1.3),1.3)) * f64(scene_BW_915)),-(scene_R_908.range(0.0,90.0)),scene_R_908.range(-(6.0),6.0),-(scene_R_908.range(30.0,90.0)),scene_R_908.range(0.4,0.9),[WHITE,$get5323(scene_C_906,5.0),$get5324(scene_C_906,5.0),$get5325(scene_C_906,4.0)][i32(Math.floor(scene_R_908.next()*[WHITE,$get5326(scene_C_906,5.0),$get5327(scene_C_906,5.0),$get5328(scene_C_906,4.0)].length))],(scene_R_908.chance(0.3)?scene_R_908.range(1.0,1.8):0.6));
if(($logical5329=!(scene_finished_958),$logical5329?(scene_t_954 >= f64(scene_DONE_897)):false)){(scene_finished_958 = true);
scene_lights_929.add(0.0,(f64(scene_top_921) + f64((f64(scene_H_923) / f64(2.0)))),40.0,$get5330(scene_C_906,5.0),0.7,0.3);
{let scene_i_1005:f64=0.0;for(;(scene_i_1005 < f64(14.0));scene_i_1005++){let scene_c_1007:Record3239=scene_rim_919[i32(Math.floor(scene_R_908.next()*scene_rim_919.length))];
scene_ps_927.spawn(6.0,scene_c_1007.v_x,scene_c_1007.v_y,scene_R_908.range(-(25.0),25.0),-(scene_R_908.range(10.0,50.0)),scene_R_908.range(0.4,0.9),[WHITE,$get5332(scene_C_906,5.0)][i32(Math.floor(scene_R_908.next()*[WHITE,$get5333(scene_C_906,5.0)].length))],scene_R_908.range(0.8,1.8));}}}
scene_ps_927.update(scene_dt_979);
scene_lights_929.update(scene_dt_979);}
function scene_fn1010(scene_p_1011:Writer=changetype<Writer>(0)):void{let scene_w_1013:f64=scene_width_962(scene_t_954);let scene_b_1015:f64=scene_bottom_969(scene_t_954);
if((scene_t_954 < f64(scene_SLAM_891))){let scene_k_1017:f64=(f64(smooth(0.0,(f64(scene_SLAM_891) * f64(0.7)),scene_t_954)) * f64(((f64(1.0) - f64((f64(smooth((f64(scene_SLAM_891) - f64(scene_DROP_960)),scene_SLAM_891,scene_t_954)) * f64(0.5)))))));
{let scene_y_1019:f64=scene_TOPY_925;for(;(scene_y_1019 < f64(-(1.0)));(scene_y_1019 += 2.0))scene_p_1011.dot(0.0,(f64(scene_y_1019) + f64((f64((f64(i32(i64(((f64(scene_t_954) * f64(60.0)))))|i32(i64(0.0))))) % f64(2.0)))),$get5334(scene_C_906,5.0),(f64(scene_k_1017) * f64(((f64(0.35) + f64((f64(0.65) * f64(((f64(((f64(scene_y_1019) - f64(scene_TOPY_925)))) / f64(-(scene_TOPY_925))))))))))));}
support_band_606(scene_p_1011,0.0,0.0,(f64(10.0) - f64((f64(4.0) * f64(scene_k_1017)))),0.2,1.0,scene_k_1017,scene_C_906,scene_fn1023);
scene_p_1011.glow(0.0,-(2.0),16.0,$get5335(scene_C_906,4.0),(f64(0.4) * f64(scene_k_1017)));}
if((scene_w_1013 <= f64(0.2)))return;
let scene_yEnd_1026:f64=((scene_t_954 < f64(scene_SLAM_891))?(f64(scene_TOPY_925) + f64((f64(((f64(-(1.0)) - f64(scene_TOPY_925)))) * f64(ease_inCubic(clamp((f64(((f64((f64(scene_t_954) - f64(scene_SLAM_891))) + f64(scene_DROP_960)))) / f64(scene_DROP_960)))))))):(f64(-(1.0)) + f64(scene_b_1015)));
let scene_writing_1028:f64=(f64(smooth((f64(scene_WRITE0_893) - f64(0.05)),(f64(scene_WRITE0_893) + f64(0.1)),scene_t_954)) * f64(((f64(1.0) - f64(smooth(scene_DONE_897,scene_LIFT_899,scene_t_954))))));let scene_fill_1030:f64=(f64(0.2) - f64((f64(0.1) * f64(scene_writing_1028))));
{let scene_y_1032:f64=scene_TOPY_925;for(;(scene_y_1032 <= f64(scene_yEnd_1026));scene_y_1032++){{let scene_x_1034:f64=Math.floor(-(scene_w_1013));for(;(scene_x_1034 <= f64(Math.ceil(scene_w_1013)));scene_x_1034++){let scene_q_1036:f64=Math.abs((f64(((f64(scene_x_1034) + f64(0.5)))) / f64(scene_w_1013)));
if((scene_q_1036 > f64(1.0)))continue;
if((scene_q_1036 > f64(0.86))){scene_p_1011.dot(scene_x_1034,scene_y_1032,(($logical5336=(scene_q_1036 > f64(0.94)),$logical5336?(rand(scene_x_1034,scene_y_1032,f64(i32(i64(((f64(scene_t_954) * f64(30.0)))))|i32(i64(0.0)))) < f64(0.7)):false)?WHITE:$get5337(scene_C_906,5.0)),1.0);
continue;}
let scene_core_1038:f64=(f64(1.0) - f64(smooth((f64(scene_SLAM_891) + f64(0.06)),(f64(scene_WRITE0_893) + f64(0.08)),scene_t_954)));
if((scene_q_1036 < f64((f64(0.7) * f64(scene_core_1038))))){let scene_hot_1040:bool=(scene_q_1036 < f64((f64(0.35) * f64(scene_core_1038))));
{const $items5338=scene_strands_931;for(let $i5339:i32=0;$i5339<$items5338.length;$i5339++){let scene_s_1042:Record3359=$items5338[$i5339];if((Math.abs((f64((f64((f64(((f64(scene_x_1034) + f64(0.5)))) / f64(scene_w_1013))) - f64((f64(scene_s_1042.v_o) * f64(0.6))))) - f64((f64(0.05) * f64(sin((f64((f64((f64(scene_t_954) * f64(scene_s_1042.v_f))) * f64(3.0))) + f64((f64(scene_y_1032) * f64(0.05)))))))))) < f64(0.04)))(scene_hot_1040 = false);}}
scene_p_1011.px(scene_x_1034,scene_y_1032,(scene_hot_1040?WHITE:((scene_q_1036 < f64((f64(0.5) * f64(scene_core_1038))))?$get5340(scene_C_906,6.0):$get5341(scene_C_906,5.0))));
continue;}
let scene_a_1044:f64=(f64(scene_fill_1030) * f64(((f64(1.2) - f64(scene_q_1036)))));let scene_c_1046:f64=$get5342(scene_C_906,4.0);
{const $items5343=scene_strands_931;for(let $i5344:i32=0;$i5344<$items5343.length;$i5344++){let scene_s_1048:Record3359=$items5343[$i5344];if((Math.abs((f64((f64((f64(((f64(scene_x_1034) + f64(0.5)))) / f64(scene_w_1013))) - f64(scene_s_1048.v_o))) - f64((f64(0.06) * f64(sin((f64((f64(scene_t_954) * f64(scene_s_1048.v_f))) + f64((f64(scene_s_1048.v_o) * f64(7.0)))))))))) < f64((f64(0.045) + f64((f64(0.03) * f64(scene_s_1048.v_w)))))))(((scene_a_1044 = (f64(0.55) - f64((f64(0.25) * f64(scene_writing_1028)))))) , ((scene_c_1046 = $get5345(scene_C_906,5.0))));}}
scene_p_1011.blend(scene_x_1034,scene_y_1032,scene_c_1046,scene_a_1044);}}}}
if((scene_yEnd_1026 > f64((f64(scene_TOPY_925) + f64(24.0))))){const $items5346=[-(1.0),1.0];for(let $i5347:i32=0;$i5347<$items5346.length;$i5347++){let scene_s_1050:f64=$items5346[$i5347];scene_p_1011.glowLine((f64(scene_s_1050) * f64(scene_w_1013)),(f64(scene_TOPY_925) + f64(24.0)),(f64(scene_s_1050) * f64(scene_w_1013)),scene_yEnd_1026,6.0,$get5348(scene_C_906,4.0),0.3);}}
scene_p_1011.glow(0.0,-(5.0),(f64((f64(scene_w_1013) * f64(1.5))) + f64(6.0)),$get5349(scene_C_906,5.0),0.45);}
function scene_fn1023(scene_g_1024:f64=NaN):bool{return (sin(scene_g_1024) < f64(0.0));
return false;}
function scene_fn1053(scene_p_1054:Writer=changetype<Writer>(0)):void{let scene_w_1056:f64=scene_width_962(scene_t_954);
scene_sk_1058=(f64(((f64(scene_t_954) - f64(scene_SLAM_891)))) / f64(0.45));
if(($logical5350=(scene_sk_1058 > f64(0.0)),$logical5350?(scene_sk_1058 < f64(1.0)):false)){let scene_rx_1060:f64=(f64(14.0) + f64((f64(18.0) * f64(ease_outCubic(scene_sk_1058)))));let scene_ry_1062:f64=(f64(3.0) + f64((f64(1.5) * f64(scene_sk_1058))));
scene_p_1054.ellipseBoth(0.0,0.5,scene_rx_1060,scene_ry_1062,scene_fn1066,scene_fn1071);
scene_p_1054.glow(0.0,-(2.0),(f64(scene_rx_1060) * f64(1.3)),$get5351(scene_C_906,5.0),(f64(0.5) * f64(((f64(1.0) - f64(scene_sk_1058))))));}
{let scene_i_1074:f64=0.0;for(;(scene_i_1074 < f64(2.0));scene_i_1074++){let scene_k_1076:f64=(f64(((f64((f64(scene_t_954) - f64(scene_SLAM_891))) - f64((f64(0.08) * f64(scene_i_1074)))))) / f64(0.5));
if(($logical5352=(scene_k_1076 > f64(0.0)),$logical5352?(scene_k_1076 < f64(1.0)):false))support_band_606(scene_p_1054,0.0,0.0,(f64(8.0) + f64((f64(((truth(scene_i_1074)?22.0:34.0))) * f64(ease_outCubic(scene_k_1076))))),0.2,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1076)))))),(f64(1.15) - f64(scene_k_1076)),scene_C_906,scene_fn1079,(scene_k_1076 < f64(0.15)));}}
if(($logical5353=(scene_t_954 >= f64(scene_WRITE0_893)),$logical5353?(scene_t_954 < f64((f64(scene_DONE_897) + f64(0.05)))):false)){let scene_sy_1081:f64=scene_scanY_940(scene_t_954);let scene_fr_1083:f64=Math.floor((f64(scene_t_954) * f64(30.0)));
{const $items5354=scene_body_917.v_list;for(let $i5355:i32=0;$i5355<$items5354.length;$i5355++){let scene_b_1085:Record3058|null=$items5354[$i5355];{let scene_t0_1087:f64=scene_rowT_947(scene_b_1085!.v_my);let scene_age_1089:f64=(f64(scene_t_954) - f64(scene_t0_1087));
if((scene_age_1089 < f64(0.0)))continue;
let scene_glitch_1091:f64=(($logical5356=(scene_age_1089 < f64(0.12)),$logical5356?(rand(scene_b_1085!.v_my,scene_fr_1083,9.0) < f64(0.3)):false)?(((rand(scene_b_1085!.v_my,scene_fr_1083,4.0) < f64(0.5))?-(2.0):2.0)):0.0);
let scene_c_1093:f64=((scene_age_1089 < f64(0.05))?WHITE:((scene_age_1089 < f64(0.14))?$get5357(scene_C_906,5.0):((scene_age_1089 < f64(0.3))?mix(scene_b_1085!.v_c,$get5358(scene_C_906,5.0),(f64(0.5) * f64(((f64(1.0) - f64((f64(((f64(scene_age_1089) - f64(0.14)))) / f64(0.16)))))))):scene_b_1085!.v_c)));
scene_p_1054.px((f64(scene_b_1085!.v_x) + f64(scene_glitch_1091)),scene_b_1085!.v_y,(($logical5359=scene_b_1085!.v_edge,$logical5359?(scene_age_1089 < f64(0.3)):false)?$get5360(scene_C_906,6.0):scene_c_1093));}}}
if((scene_t_954 < f64(scene_DONE_897))){scene_p_1054.lineFn((f64(-(scene_w_1056)) - f64(2.0)),scene_sy_1081,(f64(scene_w_1056) + f64(2.0)),scene_sy_1081,scene_fn1097);
scene_p_1054.line(-(scene_w_1056),(f64(scene_sy_1081) + f64(1.0)),scene_w_1056,(f64(scene_sy_1081) + f64(1.0)),$get5361(scene_C_906,4.0),0.6);
scene_p_1054.glowLine(-(scene_w_1056),scene_sy_1081,scene_w_1056,scene_sy_1081,6.0,$get5362(scene_C_906,5.0),0.6);}}
let scene_fk_1100:f64=(f64(((f64(scene_t_954) - f64(scene_DONE_897)))) / f64(0.25));
if(($logical5363=(scene_fk_1100 > f64(0.0)),$logical5363?(scene_fk_1100 < f64(1.0)):false)){{const $items5364=scene_rim_919;for(let $i5365:i32=0;$i5365<$items5364.length;$i5365++){let scene_c_1102:Record3239=$items5364[$i5365];scene_p_1054.dot(scene_c_1102.v_x,scene_c_1102.v_y,((scene_fk_1100 < f64(0.4))?WHITE:$get5366(scene_C_906,5.0)),(f64(1.2) - f64(scene_fk_1100)));}}
sparkle(scene_p_1054,6.0,(f64(scene_top_921) + f64(6.0)),round((f64(6.0) * f64(((f64(1.0) - f64(scene_fk_1100)))))),WHITE,$get5367(scene_C_906,5.0),0.5);}
if((scene_w_1056 > f64(0.2))){let scene_yEnd_1104:f64=((scene_t_954 < f64(scene_SLAM_891))?(f64(scene_TOPY_925) + f64((f64(((f64(-(1.0)) - f64(scene_TOPY_925)))) * f64(ease_inCubic(clamp((f64(((f64((f64(scene_t_954) - f64(scene_SLAM_891))) + f64(scene_DROP_960)))) / f64(scene_DROP_960)))))))):(f64(-(1.0)) + f64(scene_bottom_969(scene_t_954))));
if(($logical5368=(scene_t_954 >= f64(scene_SLAM_891)),$logical5368?((f64(scene_t_954) - f64(scene_SLAM_891)) < f64(0.1)):false))scene_p_1054.glow(0.0,-(30.0),56.0,WHITE,(f64(0.6) * f64(((f64(1.0) - f64((f64(((f64(scene_t_954) - f64(scene_SLAM_891)))) / f64(0.1))))))));}
scene_ps_927.draw();
scene_lights_929.draw();}
function scene_fn1066(scene_d_1067:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1067 < f64(0.4))?WHITE:((scene_d_1067 < f64(0.7))?$get5369(scene_C_906,6.0):$get5370(scene_C_906,5.0))));
return NaN;}
function scene_fn1071(scene_d_1072:f64=NaN,$arg1:f64=NaN):f64{return (f64((f64(((f64(1.0) - f64(scene_sk_1058)))) * f64(1.4))) * f64(((f64(1.0) - f64((f64(scene_d_1072) * f64(scene_d_1072)))))));
return NaN;}
function scene_fn1079($arg0:f64=NaN):bool{return true;
return false;}
function scene_fn1097(scene_u_1098:f64=NaN):f64{return (((Math.abs((f64(scene_u_1098) - f64(0.5))) < f64(0.35))?WHITE:$get5371(scene_C_906,5.0)));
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
let support_PF_612:Record1672=$object5372(1.0,2.0,4.0);
let support_B_614:Record1684=$object5373(0.0,1.0,2.0);
let scene_SLAM_891:f64=0.32;let scene_WRITE0_893:f64=(f64(scene_SLAM_891) + f64(0.08));let scene_WRITE_895:f64=0.95;let scene_DONE_897:f64=(f64(scene_WRITE0_893) + f64(scene_WRITE_895));let scene_LIFT_899:f64=(f64(scene_DONE_897) + f64(0.12));
function $array5226(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5227():Record470{const r=new Record470();return r;}
function $get5229(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5230(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5232(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5236(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5237(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5238():Record511{const r=new Record511();return r;}
function $get5240(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5242(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5244(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5247(a0:f64):Record1595{const r=new Record1595();r.v_length=a0;return r;}
function $from5249(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5251(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5252(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5253(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5255(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5256(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5257(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5258(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5260():Record2515{const r=new Record2515();return r;}
function $array5261(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5270(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5274(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5275(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5276(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record3058|null{const r=new Record3058();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;r.v_c=a4;r.v_edge=a5;r.has_v_edge=true;return r;}
function $object5281(a0:Array<Record3058|null>,a1:f64,a2:f64,a3:f64,a4:f64,a5:((a0:f64,a1:f64)=>bool),a6:((a0:f64,a1:f64)=>Record3058|null)):Record877{const r=new Record877();r.v_list=a0;r.v_w=a1;r.v_h=a2;r.v_x=a3;r.v_y=a4;r.v_on=a5;r.v_cell=a6;return r;}
function $get5285(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5287(a:Array<Record3058|null>,i:f64):Record3058|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5292(a0:f64,a1:f64,a2:f64,a3:f64):Record3239{const r=new Record3239();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;return r;}
function $get5295(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5296(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5297(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5294(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3324{const r=new Record3324();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5298(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5299(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5300(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5301(a0:f64):Record3353{const r=new Record3353();r.v_length=a0;return r;}
function $from5303(n:f64,cb:((a0:f64,a1:f64)=>Record3359)):Array<Record3359>{const out=new Array<Record3359>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5304(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3529{const r=new Record3529();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5305(a0:f64,a1:f64,a2:f64):Record3359{const r=new Record3359();r.v_o=a0;r.v_f=a1;r.v_w=a2;return r;}
function $get5307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5313(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5327(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5372(a0:f64,a1:f64,a2:f64):Record1672{const r=new Record1672();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5373(a0:f64,a1:f64,a2:f64):Record1684{const r=new Record1684();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5375(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1729|null,a12:f64,a13:f64):Record1729|null{const r=new Record1729();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5377(a:Array<Record1729|null>,i:f64):Record1729|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5384(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5391():Record1694{const r=new Record1694();return r;}
let savedFx:Record3529=changetype<Record3529>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1105();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_width=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_889(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
