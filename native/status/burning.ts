// Native port of status/burning; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1872{v_length:f64=NaN;}
class Record2792{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3554{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_up:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record4681{v_list:Array<Record4446|null>=changetype<Array<Record4446|null>>(0);v_scorch:Array<Array<Record4654>|null>=changetype<Array<Array<Record4654>|null>>(0);}
class Record4446{v_at:Array<f64>|null=null;v_side:f64=NaN;v_n:f64=NaN;v_h:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_tongues:Array<Record4480>=changetype<Array<Record4480>>(0);}
class Record4654{v_x:f64=NaN;v_y:f64=NaN;v_r:f64=NaN;}
class Record4480{v_dx:f64=NaN;v_h:f64=NaN;v_n:f64=NaN;}
class Record4473{v_length:f64=NaN;}
class Record1379{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_char:Array<f64>=changetype<Array<f64>>(0);v_smoke:f64=NaN;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record2006|null>=changetype<Array<Record2006|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1971=$object6006()){(this.v_list = []);
(this.v_ground = ($nullish6007=support_opts_622.v_ground,($nullish6007==null?(support_fn625):$nullish6007)));}
add(support_b_632:Record2006|null=null):void{let support_life_634:f64=($nullish5989=support_b_632!.v_life,(isNaN($nullish5989)?1.0:$nullish5989));
this.v_list.push($object5990(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2006|null=$get5992(this.v_list,support_i_646);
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
if(($logical5994=($logical5993=(support_b_648!.v_g <= f64(0.0)),$logical5993?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5994?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5995=(support_b_648!.v_bounce > f64(0.0)),$logical5995?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5996=this.v_list;for(let $i5997:i32=0;$i5997<$items5996.length;$i5997++){let support_b_660:Record2006|null=$items5996[$i5997];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5999(((($nullish6000=support_b_660!.v_ramp,($nullish6000==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6000))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6001(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6002(support_R_670,(f64(support_n_672) - f64(1.0))):$get6003(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6004(support_R_670,(f64(support_n_672) - f64(3.0))):$get6005(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1949{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1961{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2006{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1971{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5810:bool=false;
let $logical5819:f64=NaN;
let $logical5820:f64=NaN;
let $logical5839:bool=false;
let $nullish5847:f64=NaN;
let $nullish5848:f64=NaN;
let $logical5849:bool=false;
let $logical5850:bool=false;
let $logical5851:bool=false;
let $logical5852:bool=false;
let $logical5854:bool=false;
let $logical5856:bool=false;
let $logical5857:bool=false;
let $logical5859:bool=false;
let $logical5866:bool=false;
let $logical5867:bool=false;
let $logical5868:bool=false;
let $logical5869:f64=NaN;
let $logical5873:bool=false;
let $logical5874:bool=false;
let $logical5875:bool=false;
let $logical5877:bool=false;
let $logical5883:bool=false;
let $logical5886:f64=NaN;
let $logical5887:bool=false;
let $nullish5900:Array<f64>|null=null;
let $logical5920:f64=NaN;
let $logical5922:bool=false;
let $logical5923:bool=false;
let $logical5941:bool=false;
let $logical5942:bool=false;
let $logical5943:bool=false;
let $nullish5989:f64=NaN;
let $logical5993:bool=false;
let $logical5994:bool=false;
let $logical5995:bool=false;
let $nullish5998:Array<f64>=changetype<Array<f64>>(0);
let $nullish6000:Array<f64>=changetype<Array<f64>>(0);
let $nullish6007:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_list_1294:Array<Record4446|null>=changetype<Array<Record4446|null>>(0);
let scene_F_1285:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1281:Writer=changetype<Writer>(0);
let scene_list_1253:Array<Record4446|null>=changetype<Array<Record4446|null>>(0);
let scene_smokeC_1250:f64=NaN;
let scene_flick_1237:f64=NaN;
let scene_fl_1235:f64=NaN;
let scene_F_1231:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1227:Writer=changetype<Writer>(0);
let scene_lum_1191:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_sp_1189:Record4446|null=null;
let scene_tick_1182:f64=NaN;
let scene_i_1168:f64=NaN;
let scene_sp_1167:Record4446|null=null;
let scene_list_1161:Array<Record4446|null>=changetype<Array<Record4446|null>>(0);
let scene_R_1111:Rng=changetype<Rng>(0);
let scene_W_1109:f64=NaN;
let scene_H_1107:f64=NaN;
let scene_S_1105:Record3554|null=null;
let scene_seed_1101:f64=NaN;
let scene_a_1100:MaskActor=changetype<MaskActor>(0);
let shared_data_861:Uint8Array=changetype<Uint8Array>(0);
let shared_h_859:f64=NaN;
let shared_w_857:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5810=(numbers_t_412 <= f64(numbers_t0_413)),$logical5810?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5811((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5812()):Array<Array<f64>|null>{const $bind5813:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5813.v_jag)?0.22:$bind5813.v_jag);let shape_depth_482:f64=(isNaN($bind5813.v_depth)?5.0:$bind5813.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5814(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5816:Array<f64>|null=$get5815(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5816![0];let shape_ay_495:f64=$bind5816![1];const $bind5818:Array<f64>|null=$get5817(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5818![0];let shape_by_500:f64=$bind5818![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5822(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5819=shape_L_506,truth($logical5819)?$logical5819:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5820=shape_L_506,truth($logical5820)?$logical5820:1.0)))))) * f64(shape_off_508))))],$get5821(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5823()):Array<Array<Array<f64>|null>>{const $bind5824:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5824.v_count)?3.0:$bind5824.v_count);let shape_len_520:f64=(isNaN($bind5824.v_len)?20.0:$bind5824.v_len);let shape_jag_522:f64=(isNaN($bind5824.v_jag)?0.3:$bind5824.v_jag);let shape_spread_524:f64=(isNaN($bind5824.v_spread)?0.9:$bind5824.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5826:Array<f64>|null=$get5825(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5826![0];let shape_y_535:f64=$bind5826![1];const $bind5828:Array<f64>|null=$get5827(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5828![0];let shape_py_540:f64=$bind5828![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5829(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5834(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5836((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5837(support_R_704,(f64(support_n_706) - f64(2.0))):$get5838(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5839=(support_r_736 <= f64(0.0)),$logical5839?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5840((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5841(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5842(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5843(support_R_747,(f64(support_n_749) - f64(3.0))):$get5844(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2792=$object5845()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5846((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5847=support_opts_783.v_a,(isNaN($nullish5847)?1.0:$nullish5847));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5848=support_opts_783.v_glint,(isNaN($nullish5848)?-(1.0):$nullish5848));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5852=($logical5850=($logical5849=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5849?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5850?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5852?true:(($logical5851=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5851?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5853(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5854=(support_glint_802 >= f64(0.0)),$logical5854?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5855(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5857=($logical5856=(support_u_813 >= f64(0.0)),$logical5856?(support_u_813 <= f64(1.0)):false),$logical5857?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_850:MaskActor=changetype<MaskActor>(0)):Record3554|null{let shared_m_852:MaskBits=shared_a_850.mask;
let shared_s_854:Record3554|null=(shared_SHAPES_845.has(shared_m_852)?shared_SHAPES_845.get(shared_m_852):null);
if((shared_s_854!=null))return shared_s_854;
const $bind5858:MaskBits=shared_m_852;shared_w_857=$bind5858.w;shared_h_859=$bind5858.h;shared_data_861=$bind5858.data;let shared_on_863:((a0:f64,a1:f64)=>bool)=shared_fn868;
let shared_body_872:Array<Array<f64>|null>=[];let shared_up_874:Array<Array<f64>|null>=[];let shared_side_876:Array<Array<f64>>=[];let shared_outline_878:Array<Array<f64>>=[];let shared_top_880:Array<f64>=[];let shared_rows_882:Array<Array<f64>|null>=[];
{let shared_x_884:f64=0.0;for(;(shared_x_884 < f64(shared_w_857));shared_x_884++){let shared_y_886:f64=0.0;
while(($logical5859=(shared_y_886 < f64(shared_h_859)),$logical5859?!(shared_on_863(shared_x_884,shared_y_886)):false))shared_y_886++;
shared_top_880.push(((shared_y_886 < f64(shared_h_859))?shared_y_886:-(1.0)));}}
{let shared_y_888:f64=0.0;for(;(shared_y_888 < f64(shared_h_859));shared_y_888++){let shared_l_890:f64=-(1.0);let shared_r_892:f64=-(1.0);
{let shared_x_894:f64=0.0;for(;(shared_x_894 < f64(shared_w_857));shared_x_894++){if(!(shared_on_863(shared_x_894,shared_y_888)))continue;
if((shared_l_890 < f64(0.0)))(shared_l_890 = shared_x_894);
(shared_r_892 = shared_x_894);
shared_body_872.push([shared_x_894,shared_y_888]);
if(!(shared_on_863(shared_x_894,(f64(shared_y_888) - f64(1.0)))))shared_up_874.push([shared_x_894,shared_y_888]);
if(!(shared_on_863((f64(shared_x_894) - f64(1.0)),shared_y_888)))shared_side_876.push([shared_x_894,shared_y_888,-(1.0)]);
if(!(shared_on_863((f64(shared_x_894) + f64(1.0)),shared_y_888)))shared_side_876.push([shared_x_894,shared_y_888,1.0]);}}
shared_rows_882.push([shared_l_890,shared_r_892]);}}
{let shared_y_896:f64=-(1.0);for(;(shared_y_896 <= f64(shared_h_859));shared_y_896++){let shared_x_898:f64=-(1.0);for(;(shared_x_898 <= f64(shared_w_857));shared_x_898++){if(shared_on_863(shared_x_898,shared_y_896))continue;
let shared_nx_900:f64=0.0;let shared_ny_902:f64=0.0;
{let shared_dy_904:f64=-(1.0);for(;(shared_dy_904 <= f64(1.0));shared_dy_904++){let shared_dx_906:f64=-(1.0);for(;(shared_dx_906 <= f64(1.0));shared_dx_906++)if(shared_on_863((f64(shared_x_898) + f64(shared_dx_906)),(f64(shared_y_896) + f64(shared_dy_904))))(((shared_nx_900 -= shared_dx_906)) , ((shared_ny_902 -= shared_dy_904)));}}
if(($logical5868=($logical5867=($logical5866=shared_on_863((f64(shared_x_898) - f64(1.0)),shared_y_896),$logical5866?true:shared_on_863((f64(shared_x_898) + f64(1.0)),shared_y_896)),$logical5867?true:shared_on_863(shared_x_898,(f64(shared_y_896) - f64(1.0)))),$logical5868?true:shared_on_863(shared_x_898,(f64(shared_y_896) + f64(1.0))))){let shared_l_908:f64=($logical5869=hypot(shared_nx_900,shared_ny_902),truth($logical5869)?$logical5869:1.0);
shared_outline_878.push([shared_x_898,shared_y_896,(f64(shared_nx_900) / f64(shared_l_908)),(f64(shared_ny_902) / f64(shared_l_908))]);}}}}
(shared_s_854 = $object5871(shared_w_857,shared_h_859,shared_on_863,shared_body_872,shared_up_874,shared_side_876,shared_outline_878,shared_top_880,shared_rows_882));
shared_SHAPES_845.set(shared_m_852,shared_s_854);
return shared_s_854;
return null;}
function shared_fn868(shared_x_869:f64=NaN,shared_y_870:f64=NaN):bool{return ($logical5877=($logical5875=($logical5874=($logical5873=(shared_x_869 >= f64(0.0)),$logical5873?(shared_y_870 >= f64(0.0)):false),$logical5874?(shared_x_869 < f64(shared_w_857)):false),$logical5875?(shared_y_870 < f64(shared_h_859)):false),$logical5877?($get5876(shared_data_861,(f64((f64(shared_y_870) * f64(shared_w_857))) + f64(shared_x_869))) > f64(0.0)):false);
return false;}
function shared_fn916(shared_a_917:MaskActor=changetype<MaskActor>(0),shared_x_918:f64=NaN,shared_y_919:f64=NaN):f64{return (((shared_a_917.pixels!=null)?$get5878(shared_a_917.pixels,(f64((f64(shared_y_919) * f64(shared_a_917.mask.w))) + f64(shared_x_918))):(truth($get5879(shared_a_917.mask.data,(f64((f64(shared_y_919) * f64(shared_a_917.mask.w))) + f64(shared_x_918))))?4285229931.0:0.0)));
return NaN;}
function shared_wnoise_835(shared_x_926:f64=NaN,shared_P_927:f64=NaN,shared_seed_928:f64=0.0):f64{let shared_i_930:f64=Math.floor(shared_x_926);let shared_f_932:f64=(f64(shared_x_926) - f64(shared_i_930));let shared_u_934:f64=(f64((f64(shared_f_932) * f64(shared_f_932))) * f64(((f64(3.0) - f64((f64(2.0) * f64(shared_f_932)))))));
let shared_a_936:f64=rand(wrap(shared_i_930,shared_P_927),shared_seed_928);let shared_b_938:f64=rand(wrap((f64(shared_i_930) + f64(1.0)),shared_P_927),shared_seed_928);
return (f64((f64(((f64(shared_a_936) + f64((f64(((f64(shared_b_938) - f64(shared_a_936)))) * f64(shared_u_934)))))) * f64(2.0))) - f64(1.0));
return NaN;}
function shared_tnoise_837(shared_t_947:f64=NaN,shared_D_948:f64=NaN,shared_f_949:f64=NaN,shared_seed_950:f64=0.0,shared_off_951:f64=0.0):f64{let shared_P_953:f64=Math.max(2.0,round((f64(shared_f_949) * f64(shared_D_948))));
return shared_wnoise_835((f64((f64(((f64(shared_t_947) / f64(shared_D_948)))) * f64(shared_P_953))) + f64(shared_off_951)),shared_P_953,shared_seed_950);
return NaN;}
function shared_fn962(shared_v_963:f64=NaN,shared_g_964:f64=NaN,shared_d_965:f64=NaN,shared_a_966:f64=NaN):f64{return (((shared_d_965 > f64(0.0))?(f64((f64(((f64(shared_g_964) / f64(shared_d_965)))) * f64(shared_a_966))) + f64((f64(((f64(((f64(shared_v_963) - f64((f64(shared_g_964) / f64(shared_d_965)))))) * f64(((f64(1.0) - f64(exp((f64(-(shared_d_965)) * f64(shared_a_966)))))))))) / f64(shared_d_965)))):(f64((f64(shared_v_963) * f64(shared_a_966))) + f64((f64((f64((f64(0.5) * f64(shared_g_964))) * f64(shared_a_966))) * f64(shared_a_966))))));
return NaN;}
function shared_tongue_839(shared_p_982:Writer=changetype<Writer>(0),shared_x_983:f64=NaN,shared_y_984:f64=NaN,shared_h_985:f64=NaN,shared_w_986:f64=NaN,shared_sx_987:f64=NaN,shared_F_988:Array<f64>=changetype<Array<f64>>(0),shared_t_989:f64=NaN,shared_D_990:f64=NaN,shared_n_991:f64=NaN,shared_layers_992:Array<Array<f64>>=shared_LAYERS_968):void{if((shared_h_985 < f64(1.0)))return;
{const $items5880=shared_layers_992;for(let $i5881:i32=0;$i5881<$items5880.length;$i5881++){const $bind5882:Array<f64>=$items5880[$i5881];let shared_lw_995:f64=$bind5882[0];let shared_lh_997:f64=$bind5882[1];let shared_ri_999:f64=$bind5882[2];{if(($logical5883=(shared_ri_999 == 0.0),$logical5883?(shared_h_985 < f64(4.0)):false))continue;
let shared_H_1001:f64=(f64(shared_h_985) * f64(shared_lh_997));let shared_col_1003:f64=$get5884(shared_F_988,shared_ri_999);
{let shared_r_1005:f64=0.0;for(;(shared_r_1005 <= f64(shared_H_1001));shared_r_1005++){let shared_u_1007:f64=(f64(shared_r_1005) / f64(Math.max(1.0,shared_H_1001)));
let shared_half_1009:f64=(f64((f64((f64((f64(shared_w_986) * f64(shared_lw_995))) * f64(pow((f64(1.0) - f64(shared_u_1007)),0.85)))) * f64(Math.min(1.0,(f64(((f64(shared_r_1005) + f64(1.5)))) / f64(3.5)))))) + f64((f64(shared_tnoise_837(shared_t_989,shared_D_990,9.0,shared_n_991,(f64(shared_r_1005) * f64(0.45)))) * f64(0.5))));
if((shared_half_1009 < f64(0.3)))continue;
let shared_cx_1011:f64=(f64((f64(shared_x_983) + f64((f64((f64((f64(shared_sx_987) * f64(shared_u_1007))) * f64(shared_u_1007))) * f64(shared_lh_997))))) + f64((f64((f64(shared_tnoise_837(shared_t_989,shared_D_990,4.0,(f64(shared_n_991) + f64(7.0)),(f64(shared_r_1005) * f64(0.2)))) * f64(shared_u_1007))) * f64(1.1))));
{let shared_px_1013:f64=round((f64(shared_cx_1011) - f64(shared_half_1009)));for(;(shared_px_1013 <= f64(round((f64(shared_cx_1011) + f64(shared_half_1009)))));shared_px_1013++)shared_p_982.px(shared_px_1013,round((f64(shared_y_984) - f64(shared_r_1005))),shared_col_1003);}}}}}}}
function shared_fn1020(shared_r_1021:Array<f64>=changetype<Array<f64>>(0),shared_t_1022:f64=NaN):f64{return $get5885(shared_r_1021,Math.min((f64(shared_r_1021.length) - f64(1.0)),Math.max(0.0,Math.floor((f64(shared_t_1022) * f64(shared_r_1021.length))))));
return NaN;}
function shared_smoke_841(shared_p_1033:Writer=changetype<Writer>(0),shared_x_1034:f64=NaN,shared_y_1035:f64=NaN,shared_size_1036:f64=NaN,shared_u_1037:f64=NaN,shared_col_1038:f64=NaN,shared_k_1039:f64=1.0,shared_warm_1040:f64=0.0):void{let shared_r_1042:f64=(f64(shared_size_1036) * f64(((f64((f64(0.65) + f64((f64(Math.min(1.0,(f64(shared_u_1037) * f64(2.5)))) * f64(0.45))))) + f64((f64(shared_u_1037) * f64(0.4)))))));
let shared_a_1044:f64=(f64((f64((f64(Math.min(1.0,(f64(shared_u_1037) * f64(12.0)))) * f64(Math.min(1.0,(f64(((f64(1.0) - f64(shared_u_1037)))) * f64(2.4)))))) * f64(0.58))) * f64(shared_k_1039));
if((shared_a_1044 <= f64(0.01)))return;
let shared_c_1046:f64=(truth(shared_col_1038)?mix(shared_col_1038,shared_rampAt_1015(SMOKE_RAMP,shared_u_1037),shared_u_1037):shared_rampAt_1015(SMOKE_RAMP,(f64(shared_u_1037) * f64(1.05))));
shared_p_1033.disc(shared_x_1034,shared_y_1035,shared_r_1042,shared_c_1046,(f64(shared_a_1044) * f64(0.45)));
shared_p_1033.disc((f64(shared_x_1034) + f64((f64(shared_r_1042) * f64(0.05)))),(f64(shared_y_1035) + f64((f64(shared_r_1042) * f64(0.06)))),(f64(shared_r_1042) * f64(0.74)),shared_c_1046,(f64(shared_a_1044) * f64(0.62)));
if(($logical5886=shared_warm_1040,truth($logical5886)?(shared_u_1037 < f64(0.6)):false))shared_p_1033.disc((f64(shared_x_1034) + f64((f64(shared_r_1042) * f64(0.1)))),(f64(shared_y_1035) + f64((f64(shared_r_1042) * f64(0.3)))),(f64(shared_r_1042) * f64(0.56)),mix(shared_c_1046,shared_warm_1040,0.5),(f64((f64(shared_a_1044) * f64(0.7))) * f64(((f64(1.0) - f64((f64(shared_u_1037) / f64(0.6))))))));
if((shared_u_1037 < f64(0.5)))shared_p_1033.disc((f64(shared_x_1034) - f64((f64(shared_r_1042) * f64(0.22)))),(f64(shared_y_1035) - f64((f64(shared_r_1042) * f64(0.3)))),(f64(shared_r_1042) * f64(0.5)),mix(shared_c_1046,WHITE,0.12),(f64((f64(shared_a_1044) * f64(0.4))) * f64(((f64(1.0) - f64((f64(shared_u_1037) * f64(2.0))))))));}
function shared_ember_843(shared_p_1056:Writer=changetype<Writer>(0),shared_x_1057:f64=NaN,shared_y_1058:f64=NaN,shared_u_1059:f64=NaN,shared_E_1060:Array<f64>=changetype<Array<f64>>(0),shared_ph_1061:f64=NaN,shared_k_1062:f64=1.0):void{let shared_left_1064:f64=(f64(1.0) - f64(shared_u_1059));
if(($logical5887=(shared_left_1064 < f64(0.22)),$logical5887?(sin((f64(shared_ph_1061) * f64(40.0))) < f64(0.0)):false))return;
let shared_c_1066:f64=((shared_left_1064 > f64(0.5))?(((sin((f64(shared_ph_1061) * f64(22.0))) > f64(-(0.2)))?$get5888(shared_E_1060,0.0):$get5889(shared_E_1060,1.0))):((shared_left_1064 > f64(0.22))?$get5890(shared_E_1060,1.0):$get5891(shared_E_1060,2.0)));
shared_p_1056.px(shared_x_1057,shared_y_1058,shared_c_1066);
shared_p_1056.glow(shared_x_1057,shared_y_1058,3.0,shared_c_1066,(f64((f64(0.32) * f64(shared_left_1064))) * f64(shared_k_1062)));}
function scene_fn1084(scene_t_1085:f64=NaN):f64{return ((f64(((f64(((f64(scene_t_1085) % f64(scene_TICK_1076)))) + f64(scene_TICK_1076)))) % f64(scene_TICK_1076)));
return NaN;}
function scene_fn1091(scene_t_1092:f64=NaN):f64{return exp((f64(-(scene_since_1080(scene_t_1092))) / f64(0.12)));
return NaN;}
function scene_spots_1068($arg0:MaskActor=changetype<MaskActor>(0),$arg1:f64=NaN):Record4681|null{scene_a_1100=$arg0;scene_seed_1101=$arg1;let scene_s_1103:Map<f64,Record4681|null>|null=(scene_SPOTS_1094.has(scene_a_1100.mask)?scene_SPOTS_1094.get(scene_a_1100.mask):null);
if(!((scene_s_1103!=null)))scene_SPOTS_1094.set(scene_a_1100.mask,((scene_s_1103 = new Map<f64,Record4681|null>())));
if(scene_s_1103!.has(scene_seed_1101))return (scene_s_1103!.has(scene_seed_1101)?scene_s_1103!.get(scene_seed_1101):null);
scene_S_1105=shared_shape_833(scene_a_1100);scene_H_1107=scene_S_1105!.v_h;scene_W_1109=scene_S_1105!.v_w;scene_R_1111=new Rng((f64((f64(scene_seed_1101) * f64(13.0))) + f64(5.0)));
let scene_at_1113:((a0:f64,a1:f64)=>Array<f64>|null)=scene_fn1118;
let scene_hair_1129:Array<f64>|null=$get5894(stableSort<Array<f64>|null>((($array5896((scene_S_1105!.v_up)!,scene_fn1133))!),scene_fn1140),0.0);
let scene_shoulder_1144:Array<f64>|null=($nullish5900=$get5897(stableSort<Array<f64>|null>((($array5899((scene_S_1105!.v_up)!,scene_fn1148))!),scene_fn1157),0.0),($nullish5900==null?scene_at_1113(0.5,1.0):$nullish5900));
scene_list_1161=$array5905(([$object5906(scene_hair_1129,-(1.0),3.0,4.5),$object5907(scene_shoulder_1144,1.0,2.0,4.0),$object5908(scene_at_1113(0.62,-(1.0)),-(1.0),2.0,3.5),$object5909(scene_at_1113(0.6,1.0),1.0,2.0,3.5)])!,scene_fn1166);
let scene_scorch_1177:Array<Array<Record4654>|null>=$array5910(([0.0,1.0])!,scene_fn1181);
let scene_out_1221:Record4681|null=$object5911(scene_list_1161,scene_scorch_1177);
scene_s_1103!.set(scene_seed_1101,scene_out_1221);
return scene_out_1221;
return null;}
function scene_fn1118(scene_q_1119:f64=NaN,scene_side_1120:f64=NaN):Array<f64>|null{let scene_my_1122:f64=round((f64(scene_H_1107) * f64(scene_q_1119)));const $bind5914:Array<f64>|null=$get5913(scene_S_1105!.v_rows,scene_my_1122);let scene_l_1125:f64=$bind5914![0];let scene_r_1127:f64=$bind5914![1];
return [((scene_side_1120 < f64(0.0))?scene_l_1125:scene_r_1127),scene_my_1122];
return null;}
function scene_fn1133($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind5915:Array<f64>|null=$arg0;let scene_x_1135:f64=$bind5915![0];return (scene_x_1135 < f64((f64(scene_W_1109) * f64(0.42))));
return false;}
function scene_fn1140(scene_p_1141:Array<f64>|null=null,scene_q_1142:Array<f64>|null=null):f64{return ($logical5920=(f64($get5916(scene_p_1141,1.0)) - f64($get5917(scene_q_1142,1.0))),truth($logical5920)?$logical5920:(f64($get5918(scene_p_1141,0.0)) - f64($get5919(scene_q_1142,0.0))));
return NaN;}
function scene_fn1148($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind5921:Array<f64>|null=$arg0;let scene_x_1150:f64=$bind5921![0];let scene_y_1152:f64=$bind5921![1];return ($logical5923=($logical5922=(scene_x_1150 > f64((f64(scene_W_1109) / f64(2.0)))),$logical5922?(scene_y_1152 > f64((f64(scene_H_1107) * f64(0.4)))):false),$logical5923?(scene_y_1152 < f64((f64(scene_H_1107) * f64(0.62)))):false);
return false;}
function scene_fn1157(scene_p_1158:Array<f64>|null=null,scene_q_1159:Array<f64>|null=null):f64{return (f64($get5924(scene_p_1158,1.0)) - f64($get5925(scene_q_1159,1.0)));
return NaN;}
function scene_fn1166($arg0:Record4446|null=null,$arg1:f64=NaN,$arg2:Array<Record4446|null>=changetype<Array<Record4446|null>>(0)):Record4446|null{scene_sp_1167=$arg0;scene_i_1168=$arg1;return ($object5926(scene_sp_1167,(f64((f64(scene_a_1100.x) + f64($get5927(scene_sp_1167!.v_at,0.0)))) + f64(0.5)),(f64((f64(scene_a_1100.y) + f64($get5928(scene_sp_1167!.v_at,1.0)))) + f64(1.5)),$from5931(scene_sp_1167!.v_n,scene_fn1173)));
return null;}
function scene_fn1173(scene___1174:f64=NaN,scene_j_1175:f64=NaN):Record4480{return ($object5932((f64((f64(((f64(scene_j_1175) - f64((f64(((f64(scene_sp_1167!.v_n) - f64(1.0)))) / f64(2.0)))))) * f64(1.6))) + f64(scene_R_1111.range(-(0.4),0.4))),(f64(scene_sp_1167!.v_h) * f64(scene_R_1111.range(0.8,1.2))),(f64((f64((f64(scene_i_1168) * f64(17.0))) + f64((f64(scene_j_1175) * f64(5.0))))) + f64(scene_seed_1101))));
return changetype<Record4480>(0);}
function scene_fn1181($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<Record4654>|null{scene_tick_1182=$arg0;return $array5933(([0.0,1.0])!,scene_fn1186);
return null;}
function scene_fn1186(scene_k_1187:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record4654{scene_sp_1189=$get5934(scene_list_1161,(f64(((f64((f64((f64(scene_tick_1182) * f64(2.0))) + f64(scene_k_1187))) + f64(1.0)))) % f64(scene_list_1161.length)));scene_lum_1191=scene_fn1196;
let scene_cand_1200:Array<Array<f64>|null>=$array5935((scene_S_1105!.v_body)!,scene_fn1204);
if(!(truth(scene_cand_1200.length)))(scene_cand_1200 = $array5936((scene_S_1105!.v_body)!,scene_fn1212));
const $bind5938:Array<f64>|null=$get5937(scene_cand_1200,Math.floor((f64(scene_R_1111.next()) * f64(scene_cand_1200.length))));let scene_x_1217:f64=$bind5938![0];let scene_y_1219:f64=$bind5938![1];
return $object5939((f64((f64(scene_a_1100.x) + f64(scene_x_1217))) + f64(0.5)),(f64((f64(scene_a_1100.y) + f64(scene_y_1219))) + f64(0.5)),scene_R_1111.range(3.2,4.4));
return changetype<Record4654>(0);}
function scene_fn1196(scene_x_1197:f64=NaN,scene_y_1198:f64=NaN):f64{return luma(shared_colorAt_910(scene_a_1100,scene_x_1197,scene_y_1198));
return NaN;}
function scene_fn1204($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind5940:Array<f64>|null=$arg0;let scene_x_1206:f64=$bind5940![0];let scene_y_1208:f64=$bind5940![1];return ($logical5943=($logical5942=($logical5941=(hypot((f64((f64((f64(scene_a_1100.x) + f64(scene_x_1206))) + f64(0.5))) - f64(scene_sp_1189!.v_x)),(f64((f64((f64(scene_a_1100.y) + f64(scene_y_1208))) + f64(0.5))) - f64(scene_sp_1189!.v_y))) < f64(9.0)),$logical5941?(scene_y_1208 > f64((f64(scene_H_1107) * f64(0.42)))):false),$logical5942?(scene_lum_1191(scene_x_1206,scene_y_1208) > f64(0.3)):false),$logical5943?(scene_lum_1191(scene_x_1206,scene_y_1208) < f64(0.6)):false);
return false;}
function scene_fn1212($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind5944:Array<f64>|null=$arg0;let scene_y_1214:f64=$bind5944![1];return (scene_y_1214 > f64((f64(scene_H_1107) * f64(0.45))));
return false;}
function scene_drawBack_1070($arg0:Writer=changetype<Writer>(0),scene_t_1228:f64=NaN,scene_o_1229:Record1379=changetype<Record1379>(0)):void{scene_p_1227=$arg0;scene_F_1231=fit(scene_o_1229.v_palette,9.0).reverse();let scene_a_1233:MaskActor=scene_o_1229.v_actor;scene_fl_1235=scene_flare_1087(scene_t_1228);scene_flick_1237=(f64(0.8) + f64((f64(0.2) * f64(shared_tnoise_837(scene_t_1228,scene_D_1074,7.5,3.0)))));
scene_p_1227.shade(-(30.0),-(3.0),30.0,7.0,scene_fn1243);
scene_smokeC_1250=mix(hex(scene_o_1229.v_smoke),$get5946(scene_F_1231,6.0),0.2);const $bind5947:Record4681|null=scene_spots_1068(scene_a_1233,scene_o_1229.v_seed);scene_list_1253=$bind5947!.v_list;
$cycle5948(scene_t_1228,scene_D_1074,16.0,(f64(scene_o_1229.v_seed) + f64(4.0)),scene_fn1257,scene_fn1265);}
function scene_fn1243(scene_x_1244:f64=NaN,scene_y_1245:f64=NaN,scene_out_1246:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1248:f64=hypot((f64(scene_x_1244) / f64(26.0)),(f64(((f64(scene_y_1245) - f64(0.5)))) / f64(4.5)));
if((scene_d_1248 < f64(1.0)))(((scene_out_1246.l = mix($get5949(scene_F_1231,3.0),$get5950(scene_F_1231,4.0),0.5))) , ((scene_out_1246.k = (f64((f64((f64(((f64(0.16) + f64((f64(0.22) * f64(scene_fl_1235)))))) * f64(scene_flick_1237))) * f64(((f64(1.0) - f64(scene_d_1248)))))) * f64(((f64(1.0) - f64(scene_d_1248))))))));
return NaN;}
function scene_fn1257(scene_r_1258:Rng=changetype<Rng>(0)):f64{return scene_r_1258.range(0.8,1.2);
return NaN;}
function scene_fn1265(scene_age_1266:f64=NaN,scene_life_1267:f64=NaN,scene_r_1268:Rng=changetype<Rng>(0),scene_i_1269:f64=NaN):void{let scene_sp_1271:Record4446|null=$get5951(scene_list_1253,(f64(scene_i_1269) % f64(scene_list_1253.length)));let scene_x_1273:f64=(f64((f64(scene_sp_1271!.v_x) + f64(shared_travel_955((f64(scene_WIND_1078) * f64(0.6)),(f64(scene_WIND_1078) * f64(0.5)),0.8,scene_age_1266)))) + f64((f64(sin((f64((f64(scene_age_1266) * f64(4.0))) + f64(scene_i_1269)))) * f64(1.2))));let scene_y_1275:f64=(f64((f64(scene_sp_1271!.v_y) - f64(3.0))) - f64(shared_travel_955(18.0,6.0,1.0,scene_age_1266)));
shared_smoke_841(scene_p_1227,scene_x_1273,scene_y_1275,scene_r_1268.range(1.1,1.9),(f64(scene_age_1266) / f64(scene_life_1267)),scene_smokeC_1250,0.9);}
function scene_draw_1072($arg0:Writer=changetype<Writer>(0),scene_t_1282:f64=NaN,scene_o_1283:Record1379=changetype<Record1379>(0)):void{scene_p_1281=$arg0;scene_F_1285=fit(scene_o_1283.v_palette,9.0).reverse();let scene_CH_1287:Array<f64>=fit(scene_o_1283.v_char,3.0);let scene_a_1289:MaskActor=scene_o_1283.v_actor;let scene_S_1291:Record3554|null=shared_shape_833(scene_a_1289);const $bind5953:Record4681|null=scene_spots_1068(scene_a_1289,scene_o_1283.v_seed);scene_list_1294=$bind5953!.v_list;let scene_scorch_1296:Array<Array<Record4654>|null>=$bind5953!.v_scorch;
let scene_ph_1298:f64=scene_since_1080(scene_t_1282);let scene_tick_1300:f64=(f64(Math.floor((f64(scene_t_1282) / f64(scene_TICK_1076)))) % f64(2.0));let scene_fl_1302:f64=scene_flare_1087(scene_t_1282);
if((scene_ph_1298 < f64(0.034))){const $items5954=scene_S_1291!.v_body;for(let $i5955:i32=0;$i5955<$items5954.length;$i5955++){const $bind5956:Array<f64>|null=$items5954[$i5955];let scene_mx_1305:f64=$bind5956![0];let scene_my_1307:f64=$bind5956![1];scene_p_1281.px((f64(scene_a_1289.x) + f64(scene_mx_1305)),(f64(scene_a_1289.y) + f64(scene_my_1307)),WHITE);}}else if((scene_ph_1298 < f64(0.22))){let scene_k_1309:f64=(f64(1.0) - f64((f64(((f64(scene_ph_1298) - f64(0.034)))) / f64(0.186))));
{const $items5957=scene_S_1291!.v_body;for(let $i5958:i32=0;$i5958<$items5957.length;$i5958++){const $bind5959:Array<f64>|null=$items5957[$i5958];let scene_mx_1312:f64=$bind5959![0];let scene_my_1314:f64=$bind5959![1];scene_p_1281.blend((f64(scene_a_1289.x) + f64(scene_mx_1312)),(f64(scene_a_1289.y) + f64(scene_my_1314)),$get5960(scene_F_1285,4.0),(f64(0.55) * f64(scene_k_1309)));}}}
{const $items5961=$get5963(scene_scorch_1296,scene_tick_1300)!;for(let $i5962:i32=0;$i5962<$items5961.length;$i5962++){let scene_sc_1316:Record4654=$items5961[$i5962];{let scene_grow_1318:f64=clamp((f64(scene_ph_1298) / f64(0.14)));let scene_fade_1320:f64=(f64(1.0) - f64(clamp((f64(((f64(scene_ph_1298) - f64(0.25)))) / f64(0.33)))));let scene_r_1322:f64=(f64(scene_sc_1316.v_r) * f64(((f64(0.4) + f64((f64(0.6) * f64(scene_grow_1318)))))));
if((scene_fade_1320 <= f64(0.0)))continue;
{const $items5964=scene_S_1291!.v_body;for(let $i5965:i32=0;$i5965<$items5964.length;$i5965++){const $bind5966:Array<f64>|null=$items5964[$i5965];let scene_mx_1325:f64=$bind5966![0];let scene_my_1327:f64=$bind5966![1];{let scene_x_1329:f64=(f64((f64(scene_a_1289.x) + f64(scene_mx_1325))) + f64(0.5));let scene_y_1331:f64=(f64((f64(scene_a_1289.y) + f64(scene_my_1327))) + f64(0.5));let scene_d_1333:f64=(f64(hypot((f64(scene_x_1329) - f64(scene_sc_1316.v_x)),(f64(((f64(scene_y_1331) - f64(scene_sc_1316.v_y)))) * f64(1.2)))) + f64((f64(rand(scene_mx_1325,scene_my_1327,7.0)) * f64(0.9))));
if((scene_d_1333 > f64(scene_r_1322)))continue;
let scene_edge_1335:bool=(scene_d_1333 > f64((f64(scene_r_1322) - f64(1.0))));
if(scene_edge_1335)scene_p_1281.dot((f64(scene_x_1329) - f64(0.5)),(f64(scene_y_1331) - f64(0.5)),((rand(scene_mx_1325,scene_my_1327,Math.floor((f64(scene_t_1282) * f64(20.0)))) < f64(0.5))?$get5967(scene_F_1285,3.0):$get5968(scene_F_1285,4.0)),(f64(scene_fade_1320) * f64(1.2)));else scene_p_1281.dot((f64(scene_x_1329) - f64(0.5)),(f64(scene_y_1331) - f64(0.5)),((scene_d_1333 < f64((f64(scene_r_1322) * f64(0.5))))?$get5969(scene_CH_1287,0.0):$get5970(scene_CH_1287,1.0)),(f64(scene_fade_1320) * f64(1.1)));}}}
scene_p_1281.glow(scene_sc_1316.v_x,scene_sc_1316.v_y,6.0,$get5971(scene_F_1285,4.0),(f64(0.3) * f64(scene_fade_1320)));}}}
{const $items5972=scene_list_1294;for(let $i5973:i32=0;$i5973<$items5972.length;$i5973++){let scene_sp_1337:Record4446|null=$items5972[$i5973];{{const $items5974=scene_sp_1337!.v_tongues;for(let $i5975:i32=0;$i5975<$items5974.length;$i5975++){let scene_tg_1339:Record4480=$items5974[$i5975];{let scene_h_1341:f64=(f64((f64(scene_tg_1339.v_h) * f64(((f64(0.85) + f64((f64(0.25) * f64(shared_tnoise_837(scene_t_1282,scene_D_1074,5.0,scene_tg_1339.v_n))))))))) * f64(((f64(1.0) + f64((f64(1.6) * f64(scene_fl_1302)))))));
shared_tongue_839(scene_p_1281,(f64(scene_sp_1337!.v_x) + f64(scene_tg_1339.v_dx)),scene_sp_1337!.v_y,scene_h_1341,(f64(1.1) + f64((f64(0.3) * f64(scene_fl_1302)))),(f64((f64((f64((f64(scene_WIND_1078) * f64(0.08))) * f64(scene_h_1341))) / f64(4.0))) + f64((f64(shared_tnoise_837(scene_t_1282,scene_D_1074,3.0,(f64(scene_tg_1339.v_n) + f64(9.0)))) * f64(0.8)))),scene_F_1285,scene_t_1282,scene_D_1074,scene_tg_1339.v_n);}}}
scene_p_1281.glow(scene_sp_1337!.v_x,(f64(scene_sp_1337!.v_y) - f64(2.0)),(f64(9.0) + f64((f64(6.0) * f64(scene_fl_1302)))),$get5976(scene_F_1285,4.0),(f64(0.22) + f64((f64(0.35) * f64(scene_fl_1302)))));}}}
$cycle5977(scene_t_1282,scene_D_1074,20.0,(f64(scene_o_1283.v_seed) + f64(6.0)),scene_fn1345,scene_fn1353);
if((scene_ph_1298 < f64(0.3))){const $items5978=scene_list_1294;for(let $i5979:i32=0;$i5979<$items5978.length;$i5979++){let scene_k_1366:f64=f64($i5979);let scene_sp_1368:Record4446|null=$items5978[$i5979];{let scene_j_1370:f64=0.0;for(;(scene_j_1370 < f64(4.0));scene_j_1370++){let scene_an_1372:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(rand(scene_k_1366,scene_j_1370,scene_tick_1300)) - f64(0.5)))) * f64(2.2))));let scene_v_1374:f64=(f64(50.0) + f64((f64(50.0) * f64(rand(scene_k_1366,scene_j_1370,2.0)))));let scene_x_1376:f64=(f64(scene_sp_1368!.v_x) + f64((f64(cos(scene_an_1372)) * f64(shared_travel_955(scene_v_1374,0.0,3.0,scene_ph_1298)))));let scene_y_1378:f64=(f64((f64((f64(scene_sp_1368!.v_y) - f64(2.0))) + f64((f64(sin(scene_an_1372)) * f64(shared_travel_955(scene_v_1374,0.0,3.0,scene_ph_1298)))))) + f64((f64((f64(60.0) * f64(scene_ph_1298))) * f64(scene_ph_1298))));
scene_p_1281.px(scene_x_1376,scene_y_1378,((scene_ph_1298 < f64(0.12))?$get5980(scene_F_1285,1.0):$get5981(scene_F_1285,3.0)));
scene_p_1281.light(scene_x_1376,scene_y_1378,$get5982(scene_F_1285,3.0),(f64(0.4) * f64(((f64(1.0) - f64((f64(scene_ph_1298) / f64(0.3))))))));}}}}}
function scene_fn1345(scene_r_1346:Rng=changetype<Rng>(0)):f64{return scene_r_1346.range(0.5,0.9);
return NaN;}
function scene_fn1353(scene_age_1354:f64=NaN,scene_life_1355:f64=NaN,scene_r_1356:Rng=changetype<Rng>(0),scene_i_1357:f64=NaN):void{let scene_sp_1359:Record4446|null=$get5983(scene_list_1294,(f64(scene_i_1357) % f64(scene_list_1294.length)));let scene_x_1361:f64=(f64((f64((f64(scene_sp_1359!.v_x) + f64(scene_r_1356.range(-(1.5),1.5)))) + f64(shared_travel_955((f64(scene_WIND_1078) + f64(scene_r_1356.range(-(10.0),6.0))),(f64(scene_WIND_1078) * f64(0.6)),1.2,scene_age_1354)))) + f64((f64((f64(sin((f64((f64(scene_age_1354) * f64(9.0))) + f64(scene_i_1357)))) * f64(1.2))) * f64(scene_age_1354))));
let scene_y_1363:f64=(f64((f64(scene_sp_1359!.v_y) - f64(2.0))) + f64(shared_travel_955(-(scene_r_1356.range(25.0,55.0)),-(18.0),1.4,scene_age_1354)));
shared_ember_843(scene_p_1281,scene_x_1361,scene_y_1363,(f64(scene_age_1354) / f64(scene_life_1355)),[$get5984(scene_F_1285,1.0),$get5985(scene_F_1285,3.0),$get5986(scene_F_1285,5.0)],(f64(scene_age_1354) + f64(scene_i_1357)));}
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
let support_PF_612:Record1949=$object5987(1.0,2.0,4.0);
let support_B_614:Record1961=$object5988(0.0,1.0,2.0);
let shared_SHAPES_845:Map<MaskBits,Record3554|null>=new Map<MaskBits,Record3554|null>();
let shared_colorAt_910:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn916;
let shared_travel_955:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=shared_fn962;
let shared_LAYERS_968:Array<Array<f64>>=[[1.0,1.0,6.0],[0.76,0.86,4.0],[0.54,0.68,2.0],[0.3,0.42,0.0]];
let shared_rampAt_1015:((a0:Array<f64>,a1:f64)=>f64)=shared_fn1020;
let scene_D_1074:f64=1.2;let scene_TICK_1076:f64=0.6;let scene_WIND_1078:f64=-(14.0);
let scene_since_1080:((a0:f64)=>f64)=scene_fn1084;
let scene_flare_1087:((a0:f64)=>f64)=scene_fn1091;
let scene_SPOTS_1094:Map<MaskBits,Map<f64,Record4681|null>|null>=new Map<MaskBits,Map<f64,Record4681|null>|null>();
function $array5811(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5812():Record470{const r=new Record470();return r;}
function $get5814(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5815(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5817(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5821(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5822(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5823():Record511{const r=new Record511();return r;}
function $get5825(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5827(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5829(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5832(a0:f64):Record1872{const r=new Record1872();r.v_length=a0;return r;}
function $from5834(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5836(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5840(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5845():Record2792{const r=new Record2792();return r;}
function $array5846(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5871(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>|null>,a4:Array<Array<f64>|null>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>|null>):Record3554|null{const r=new Record3554();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get5876(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5878(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5879(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5894(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5895(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array5896(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get5897(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5898(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array5899(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object5901(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $object5902(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $object5903(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $object5904(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $array5905(a:Array<Record4446|null>,cb:((a0:Record4446|null,a1:f64,a2:Array<Record4446|null>)=>Record4446|null)):Array<Record4446|null>{const out=new Array<Record4446|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5906(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $object5907(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $object5908(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $object5909(a0:Array<f64>|null,a1:f64,a2:f64,a3:f64):Record4446|null{const r=new Record4446();r.v_at=a0;r.v_side=a1;r.v_n=a2;r.v_h=a3;return r;}
function $array5910(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<Record4654>|null)):Array<Array<Record4654>|null>{const out=new Array<Array<Record4654>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object5911(a0:Array<Record4446|null>,a1:Array<Array<Record4654>|null>):Record4681|null{const r=new Record4681();r.v_list=a0;r.v_scorch=a1;return r;}
function $get5913(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5916(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5917(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5918(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5919(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5924(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5925(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5927(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5928(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5929(a0:f64):Record4473{const r=new Record4473();r.v_length=a0;return r;}
function $from5931(n:f64,cb:((a0:f64,a1:f64)=>Record4480)):Array<Record4480>{const out=new Array<Record4480>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5926(a0:Record4446|null,a1:f64,a2:f64,a3:Array<Record4480>):Record4446|null{const r=new Record4446();if(a0!.v_at!=null){r.v_at=a0!.v_at;}if(!isNaN(a0!.v_side)){r.v_side=a0!.v_side;}if(!isNaN(a0!.v_n)){r.v_n=a0!.v_n;}if(!isNaN(a0!.v_h)){r.v_h=a0!.v_h;}if(!isNaN(a0!.v_x)){r.v_x=a0!.v_x;}if(!isNaN(a0!.v_y)){r.v_y=a0!.v_y;}if(a0!.v_tongues!=null){r.v_tongues=a0!.v_tongues;}r.v_x=a1;r.v_y=a2;r.v_tongues=a3;return r;}
function $object5932(a0:f64,a1:f64,a2:f64):Record4480{const r=new Record4480();r.v_dx=a0;r.v_h=a1;r.v_n=a2;return r;}
function $array5933(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record4654)):Array<Record4654>|null{const out=new Array<Record4654>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get5934(a:Array<Record4446|null>,i:f64):Record4446|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5935(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array5936(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get5937(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5939(a0:f64,a1:f64,a2:f64):Record4654{const r=new Record4654();r.v_x=a0;r.v_y=a1;r.v_r=a2;return r;}
function $get5946(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5948(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5949(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5950(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5951(a:Array<Record4446|null>,i:f64):Record4446|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5960(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5963(a:Array<Array<Record4654>|null>,i:f64):Array<Record4654>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5977(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5983(a:Array<Record4446|null>,i:f64):Record4446|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5987(a0:f64,a1:f64,a2:f64):Record1949{const r=new Record1949();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5988(a0:f64,a1:f64,a2:f64):Record1961{const r=new Record1961();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5990(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2006|null,a12:f64,a13:f64):Record2006|null{const r=new Record2006();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5992(a:Array<Record2006|null>,i:f64):Record2006|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5999(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6006():Record1971{const r=new Record1971();return r;}

export function drawNative(time:f64):void{const o=new Record1379();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_char=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_smoke=PARAM[28];o.v_seed=PARAM[1];scene_drawBack_1070(canvas,time%1.2,o);scene_draw_1072(canvas,time%1.2,o);}
