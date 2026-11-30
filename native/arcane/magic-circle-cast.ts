// Native port of arcane/magic-circle-cast; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1919{v_length:f64=NaN;}
class Record2839{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3529{}
class Record3535{v_tint:f64=NaN;v_a:f64=NaN;}
class Record3545{}
class Record3549{v_tint:f64=NaN;v_a:f64=NaN;}
class Record1432{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3824{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3873{v_length:f64=NaN;}
class Record3879{v_o:f64=NaN;v_w:f64=NaN;v_f:f64=NaN;}
class Record3978{v_p0:Array<f64>|null=null;v_p1:Array<f64>|null=null;v_t0:f64=NaN;v_dur:f64=NaN;}
class Record5435{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record2053|null>=changetype<Array<Record2053|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2018=$object7580()){(this.v_list = []);
(this.v_ground = ($nullish7581=support_opts_622.v_ground,($nullish7581==null?(support_fn625):$nullish7581)));}
add(support_b_632:Record2053|null=null):void{let support_life_634:f64=($nullish7563=support_b_632!.v_life,(isNaN($nullish7563)?1.0:$nullish7563));
this.v_list.push($object7564(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2053|null=$get7566(this.v_list,support_i_646);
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
if(($logical7568=($logical7567=(support_b_648!.v_g <= f64(0.0)),$logical7567?true:(support_b_648!.v_y < f64(support_floor_650))),$logical7568?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical7569=(support_b_648!.v_bounce > f64(0.0)),$logical7569?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items7570=this.v_list;for(let $i7571:i32=0;$i7571<$items7570.length;$i7571++){let support_b_660:Record2053|null=$items7570[$i7571];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array7573(((($nullish7574=support_b_660!.v_ramp,($nullish7574==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7574))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get7575(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get7576(support_R_670,(f64(support_n_672) - f64(1.0))):$get7577(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get7578(support_R_670,(f64(support_n_672) - f64(3.0))):$get7579(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1996{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2008{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2053{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2018{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7289:bool=false;
let $logical7298:f64=NaN;
let $logical7299:f64=NaN;
let $logical7318:bool=false;
let $nullish7326:f64=NaN;
let $nullish7327:f64=NaN;
let $logical7328:bool=false;
let $logical7329:bool=false;
let $logical7330:bool=false;
let $logical7331:bool=false;
let $logical7333:bool=false;
let $logical7335:bool=false;
let $logical7336:bool=false;
let $logical7338:((a0:f64)=>bool)|null=null;
let $logical7405:bool=false;
let $logical7410:((a0:f64)=>bool)|null=null;
let $logical7412:bool=false;
let $logical7414:bool=false;
let $logical7415:bool=false;
let $logical7423:bool=false;
let $logical7427:bool=false;
let $logical7431:bool=false;
let $logical7433:bool=false;
let $logical7440:bool=false;
let $logical7446:bool=false;
let $logical7447:bool=false;
let $nullish7460:Record3978|null=null;
let $logical7469:bool=false;
let $logical7470:bool=false;
let $logical7471:f64=NaN;
let $logical7474:bool=false;
let $logical7492:bool=false;
let $logical7493:bool=false;
let $logical7497:bool=false;
let $logical7505:bool=false;
let $logical7512:bool=false;
let $logical7513:bool=false;
let $logical7522:bool=false;
let $logical7526:bool=false;
let $logical7535:bool=false;
let $logical7543:bool=false;
let $logical7549:bool=false;
let $logical7556:bool=false;
let $nullish7563:f64=NaN;
let $logical7567:bool=false;
let $logical7568:bool=false;
let $logical7569:bool=false;
let $nullish7572:Array<f64>=changetype<Array<f64>>(0);
let $nullish7574:Array<f64>=changetype<Array<f64>>(0);
let $nullish7581:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_p_1410:Writer=changetype<Writer>(0);
let scene_far_1314:bool=false;
let scene_g_1194:f64=NaN;
let scene_chase_1175:((a0:f64)=>bool)|null=null;
let scene_when_1174:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_run_1187:f64=NaN;
let scene_a_1164:f64=NaN;
let scene_keep_1152:((a0:f64)=>bool)|null=null;
let scene_lvl_1150:f64=NaN;
let scene_p_1147:Writer=changetype<Writer>(0);
let scene_v1_1116:f64=NaN;
let scene_v0_1114:f64=NaN;
let scene_u1_1112:f64=NaN;
let scene_u0_1110:f64=NaN;
let scene_lvl_1105:f64=NaN;
let scene_dur_1104:f64=NaN;
let scene_t0_1103:f64=NaN;
let scene_p1_1102:Array<f64>|null=null;
let scene_p0_1101:Array<f64>|null=null;
let scene_a0_1044:f64=NaN;
let scene_lineA_1083:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lineCol_1074:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_out_1072:Array<bool>=changetype<Array<bool>>(0);
let scene_broke_1070:bool=false;
let scene_flashed_1068:bool=false;
let scene_t_1066:f64=NaN;
let scene_edges_1060:Array<Record3978|null>=changetype<Array<Record3978|null>>(0);
let scene_strands_1034:Array<Record3879>=changetype<Array<Record3879>>(0);
let scene_COL_1032:Array<f64>=changetype<Array<f64>>(0);
let scene_lights_1030:Lights=changetype<Lights>(0);
let scene_ps_1025:Particles=changetype<Particles>(0);
let scene_Rg_1023:Rng=changetype<Rng>(0);
let scene_S_1021:f64=NaN;
let scene_C_1019:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1017:Record1432=changetype<Record1432>(0);
let shared_ry_875:f64=NaN;
let shared_keep_869:((a0:f64)=>bool)|null=null;
let shared_a_868:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let shared_c_867:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let shared_r_865:f64=NaN;
let shared_cy_864:f64=NaN;
let shared_cx_863:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical7289=(numbers_t_412 <= f64(numbers_t0_413)),$logical7289?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7290((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object7291()):Array<Array<f64>|null>{const $bind7292:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind7292.v_jag)?0.22:$bind7292.v_jag);let shape_depth_482:f64=(isNaN($bind7292.v_depth)?5.0:$bind7292.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get7293(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind7295:Array<f64>|null=$get7294(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind7295![0];let shape_ay_495:f64=$bind7295![1];const $bind7297:Array<f64>|null=$get7296(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind7297![0];let shape_by_500:f64=$bind7297![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push7301(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical7298=shape_L_506,truth($logical7298)?$logical7298:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical7299=shape_L_506,truth($logical7299)?$logical7299:1.0)))))) * f64(shape_off_508))))],$get7300(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object7302()):Array<Array<Array<f64>|null>>{const $bind7303:Record511=$arg2;let shape_count_518:f64=(isNaN($bind7303.v_count)?3.0:$bind7303.v_count);let shape_len_520:f64=(isNaN($bind7303.v_len)?20.0:$bind7303.v_len);let shape_jag_522:f64=(isNaN($bind7303.v_jag)?0.3:$bind7303.v_jag);let shape_spread_524:f64=(isNaN($bind7303.v_spread)?0.9:$bind7303.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind7305:Array<f64>|null=$get7304(shape_path_516,shape_i_530);let shape_x_533:f64=$bind7305![0];let shape_y_535:f64=$bind7305![1];const $bind7307:Array<f64>|null=$get7306(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind7307![0];let shape_py_540:f64=$bind7307![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object7308(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from7313(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array7315((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get7316(support_R_704,(f64(support_n_706) - f64(2.0))):$get7317(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical7318=(support_r_736 <= f64(0.0)),$logical7318?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array7319((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get7320(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get7321(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get7322(support_R_747,(f64(support_n_749) - f64(3.0))):$get7323(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2839=$object7324()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array7325((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish7326=support_opts_783.v_a,(isNaN($nullish7326)?1.0:$nullish7326));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish7327=support_opts_783.v_glint,(isNaN($nullish7327)?-(1.0):$nullish7327));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical7331=($logical7329=($logical7328=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical7328?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical7329?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical7331?true:(($logical7330=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical7330?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get7332(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical7333=(support_glint_802 >= f64(0.0)),$logical7333?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get7334(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical7336=($logical7335=(support_u_813 >= f64(0.0)),$logical7335?(support_u_813 <= f64(1.0)):false),$logical7336?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_fn841(shared_v_842:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64(((f64(shared_v_842) + f64(0.5)))) / f64(16.0));
return NaN;}
function shared_fn849(shared_x_850:f64=NaN,shared_y_851:f64=NaN):f64{return $get7337(shared_BAYER_837,f64(i32(i64((f64(i32(i64((f64(i32(i64(Math.floor(shared_y_851)))&i32(i64(3.0))))))<<i32(i64(2.0))))))|i32(i64((f64(i32(i64(Math.floor(shared_x_850)))&i32(i64(3.0))))))));
return NaN;}
function shared_floorRing_FF_833(shared_p_862:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,shared_sy_866:f64=NaN,$arg5:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg6:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg7:((a0:f64)=>bool)|null=null):void{shared_cx_863=$arg1;shared_cy_864=$arg2;shared_r_865=$arg3;shared_c_867=$arg5;shared_a_868=$arg6;shared_keep_869=$arg7;if((shared_r_865 < f64(0.5)))return;
let shared_fc_871:bool=true;let shared_fa_873:bool=true;shared_ry_875=(f64(shared_r_865) * f64(shared_sy_866));
shared_p_862.shade((f64((f64(shared_cx_863) - f64(shared_r_865))) - f64(1.0)),(f64((f64(shared_cy_864) - f64(shared_ry_875))) - f64(1.0)),(f64((f64(shared_cx_863) + f64(shared_r_865))) + f64(1.0)),(f64((f64(shared_cy_864) + f64(shared_ry_875))) + f64(1.0)),shared_fn881);}
function shared_fn881(shared_x_882:f64=NaN,shared_y_883:f64=NaN,shared_o_884:PaintValue=changetype<PaintValue>(0)):f64{let shared_nx_886:f64=(f64(((f64(shared_x_882) - f64(shared_cx_863)))) / f64(shared_r_865));let shared_ny_888:f64=(f64(((f64(shared_y_883) - f64(shared_cy_864)))) / f64(Math.max(0.3,shared_ry_875)));let shared_d_890:f64=hypot(shared_nx_886,shared_ny_888);
if((shared_d_890 < f64(0.000001)))return NaN;
let shared_g_892:f64=(f64(hypot((f64(shared_nx_886) / f64(shared_r_865)),(f64(shared_ny_888) / f64(Math.max(0.3,shared_ry_875))))) / f64(shared_d_890));
if(((f64(Math.abs((f64(shared_d_890) - f64(1.0)))) / f64(shared_g_892)) > f64(0.5)))return NaN;
let shared_ang_894:f64=atan2(shared_ny_888,shared_nx_886);
if(($logical7338=shared_keep_869,(changetype<usize>($logical7338)!=0)?!(shared_keep_869!(shared_ang_894)):false))return NaN;
(shared_o_884.c = shared_c_867(shared_ang_894));
(shared_o_884.a = shared_a_868(shared_ang_894));
return NaN;}
function shared_glyph_835(shared_p_906:Writer=changetype<Writer>(0),shared_i_907:f64=NaN,shared_x_908:f64=NaN,shared_y_909:f64=NaN,shared_c_910:f64=NaN,shared_a_911:f64=1.0,shared_under_912:f64=0.0):void{let shared_g_914:Array<string>|null=$get7339(shared_GLYPHS_896,(f64(((f64(((f64(shared_i_907) % f64(shared_GLYPHS_896.length)))) + f64(shared_GLYPHS_896.length)))) % f64(shared_GLYPHS_896.length)));let shared_X_916:f64=(f64(round(shared_x_908)) - f64(1.0));let shared_Y_918:f64=(f64((f64(round(shared_y_909)) - f64(shared_g_914!.length))) + f64(1.0));
if(truth(shared_under_912))$sprite7342(shared_p_906,shared_g_914,$object7343(),shared_X_916,(f64(shared_Y_918) + f64(1.0)),$object7344(shared_under_912,shared_a_911));
$sprite7347(shared_p_906,shared_g_914,$object7348(),shared_X_916,shared_Y_918,$object7349(shared_c_910,shared_a_911));}
function scene_fn962(scene_a_963:f64=NaN):f64{return (f64(((f64(((f64(scene_a_963) % f64(TAU)))) + f64(TAU)))) % f64(TAU));
return NaN;}
function scene_fn969(scene_g_970:f64=NaN):f64{return Math.abs(atan2(sin((f64(scene_g_970) - f64((f64(Math.PI) / f64(2.0))))),cos((f64(scene_g_970) - f64((f64(Math.PI) / f64(2.0)))))));
return NaN;}
function scene_fn977(scene_g_978:f64=NaN,scene_w_979:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64($get7350(scene_w_979,0.0)) + f64((f64(((f64(scene_fromFront_965(scene_g_978)) / f64(Math.PI)))) * f64(((f64($get7351(scene_w_979,1.0)) - f64($get7352(scene_w_979,0.0))))))));
return NaN;}
function scene_fn985(scene_g_986:f64=NaN):f64{return (f64($get7353(scene_INNER_944,0.0)) + f64((f64(((f64(scene_wrap_958((f64(scene_g_986) + f64((f64(Math.PI) / f64(2.0)))))) / f64(TAU)))) * f64(((f64($get7354(scene_INNER_944,1.0)) - f64($get7355(scene_INNER_944,0.0))))))));
return NaN;}
function scene_fn992(scene_k_993:f64=NaN):f64{return (f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(((f64(scene_k_993) + f64(0.5)))) * f64(TAU)))) / f64(scene_NRUNE_938))));
return NaN;}
function scene_fn999(scene_k_1000:f64=NaN):f64{return (f64($get7356(scene_RUNES_948,0.0)) + f64((f64(((f64(scene_k_1000) * f64(((f64($get7357(scene_RUNES_948,1.0)) - f64($get7358(scene_RUNES_948,0.0)))))))) / f64(((f64(scene_NRUNE_938) - f64(1.0)))))));
return NaN;}
function scene_fn1006(scene_k_1007:f64=NaN):f64{return (f64((f64(scene_BREAK_952) + f64(0.2))) + f64((f64(scene_k_1007) * f64(0.08))));
return NaN;}
function scene_level_920(scene_t_1012:f64=NaN):f64{if((scene_t_1012 < f64($get7359(scene_RUNES_948,0.0))))return 0.55;
if((scene_t_1012 < f64(scene_FLASH_950)))return (f64(0.55) + f64((f64(0.4) * f64(smooth($get7360(scene_RUNES_948,0.0),scene_FLASH_950,scene_t_1012)))));
if((scene_t_1012 < f64((f64(scene_FLASH_950) + f64(0.07)))))return 1.2;
if((scene_t_1012 < f64(scene_BREAK_952)))return 0.92;
return (f64(0.92) * f64(((f64(1.0) - f64(smooth(scene_BREAK_952,scene_GONE_954,scene_t_1012))))));
return NaN;}
function scene_create_922($arg0:Record1432=changetype<Record1432>(0)):Record5435{scene_o_1017=$arg0;scene_C_1019=fit(scene_o_1017.v_palette,8.0);scene_S_1021=scene_o_1017.v_seed;scene_Rg_1023=new Rng(scene_S_1021);
scene_ps_1025=new Particles(scene_Rg_1023,scene_fn1028,[WHITE,$get7365(scene_C_1019,6.0),$get7366(scene_C_1019,5.0),$get7367(scene_C_1019,4.0)],0);scene_lights_1030=new Lights();
scene_COL_1032=[WHITE,$get7368(scene_C_1019,6.0),$get7369(scene_C_1019,5.0),$get7370(scene_C_1019,4.0),$get7371(scene_C_1019,3.0)];
scene_strands_1034=$from7374(9.0,scene_fn1037);
let scene_tri_1039:((a0:f64)=>Array<Array<f64>|null>)=scene_fn1043;
let scene_A_1056:Array<Array<f64>|null>=scene_tri_1039((f64(-(Math.PI)) / f64(2.0)));let scene_Bt_1058:Array<Array<f64>|null>=scene_tri_1039((f64(Math.PI) / f64(2.0)));scene_edges_1060=[];
{let scene_k_1062:f64=0.0;for(;(scene_k_1062 < f64(3.0));scene_k_1062++){const $items7375=[scene_A_1056,scene_Bt_1058];for(let $i7376:i32=0;$i7376<$items7375.length;$i7376++){let scene_T_1064:Array<Array<f64>|null>=$items7375[$i7376];scene_edges_1060.push($object7377($get7378(scene_T_1064,scene_k_1062),$get7379(scene_T_1064,(f64(((f64(scene_k_1062) + f64(1.0)))) % f64(3.0))),(f64($get7380(scene_STAR_946,0.0)) + f64((f64(((f64(scene_k_1062) * f64(((f64($get7381(scene_STAR_946,1.0)) - f64($get7382(scene_STAR_946,0.0)))))))) / f64(3.0)))),(f64(((f64($get7383(scene_STAR_946,1.0)) - f64($get7384(scene_STAR_946,0.0))))) / f64(3.0))));}}}
scene_t_1066=0.0;scene_flashed_1068=false;scene_broke_1070=false;
scene_out_1072=new Array<bool>(i32(scene_NRUNE_938)).fill(false);
scene_lineCol_1074=scene_fn1079;
scene_lineA_1083=scene_fn1087;
scene_planeLine_1090
scene_circle_1142
scene_runes_1219
scene_column_1249
scene_shock_1307
return $object7387(scene_fn1336,scene_fn1399,scene_fn1409);
return changetype<Record5435>(0);}
function scene_fn1028($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1037():Record3879{return ($object7388(scene_Rg_1023.range(-(0.85),0.85),scene_Rg_1023.range(0.04,0.1),scene_Rg_1023.range(1.0,3.0)));
return changetype<Record3879>(0);}
function scene_fn1043($arg0:f64=NaN):Array<Array<f64>|null>{scene_a0_1044=$arg0;return $array7390(($array7391(([0.0,1.0,2.0])!,scene_fn1048))!,scene_fn1053);
return changetype<Array<Array<f64>|null>>(0);}
function scene_fn1048(scene_k_1049:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64(scene_a0_1044) + f64((f64(((f64(scene_k_1049) * f64(TAU)))) / f64(3.0))));
return NaN;}
function scene_fn1053(scene_a_1054:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>|null{return [(f64(cos(scene_a_1054)) * f64(scene_RI_928)),(f64(sin(scene_a_1054)) * f64(scene_RI_928))];
return null;}
function scene_fn1079(scene_lvl_1080:f64=NaN,scene_age_1081:f64=NaN):f64{return (((scene_age_1081 < f64(0.05))?WHITE:((scene_age_1081 < f64(0.16))?$get7392(scene_C_1019,6.0):((scene_lvl_1080 > f64(1.0))?WHITE:((scene_lvl_1080 > f64(0.8))?$get7393(scene_C_1019,6.0):((scene_lvl_1080 > f64(0.45))?$get7394(scene_C_1019,5.0):((scene_lvl_1080 > f64(0.28))?$get7395(scene_C_1019,4.0):$get7396(scene_C_1019,3.0))))))));
return NaN;}
function scene_fn1087(scene_lvl_1088:f64=NaN):f64{return clamp((f64(scene_lvl_1088) / f64(0.3)));
return NaN;}
function scene_planeLine_1090(scene_p_1100:Writer=changetype<Writer>(0),$arg1:Array<f64>|null=null,$arg2:Array<f64>|null=null,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,scene_far_1106:bool=false):void{scene_p0_1101=$arg1;scene_p1_1102=$arg2;scene_t0_1103=$arg3;scene_dur_1104=$arg4;scene_lvl_1105=$arg5;let scene_s_1108:f64=clamp((f64(((f64(scene_t_1066) - f64(scene_t0_1103)))) / f64(scene_dur_1104)));
if((scene_s_1108 <= f64(0.0)))return;
scene_u0_1110=0.0;scene_u1_1112=scene_s_1108;
scene_v0_1114=$get7397(scene_p0_1101,1.0);scene_v1_1116=$get7398(scene_p1_1102,1.0);
if((((scene_v0_1114 < f64(0.0))) != ((scene_v1_1116 < f64(0.0))))){let scene_uc_1118:f64=(f64(scene_v0_1114) / f64(((f64(scene_v0_1114) - f64(scene_v1_1116)))));
if((((scene_v0_1114 < f64(0.0))) == scene_far_1106))(scene_u1_1112 = Math.min(scene_u1_1112,scene_uc_1118));else (scene_u0_1110 = scene_uc_1118);}else if((((scene_v0_1114 < f64(0.0))) != scene_far_1106))return;
if((scene_u1_1112 <= f64(scene_u0_1110)))return;
let scene_P_1120:((a0:f64)=>Array<f64>)=scene_fn1124;
const $bind7399:Array<f64>=scene_P_1120(scene_u0_1110);let scene_xa_1128:f64=$bind7399[0];let scene_ya_1130:f64=$bind7399[1];const $bind7400:Array<f64>=scene_P_1120(scene_u1_1112);let scene_xb_1133:f64=$bind7400[0];let scene_yb_1135:f64=$bind7400[1];
scene_p_1100.lineFn(scene_xa_1128,scene_ya_1130,scene_xb_1133,scene_yb_1135,scene_fn1139,scene_lineA_1083(scene_lvl_1105));}
function scene_fn1124(scene_u_1125:f64=NaN):Array<f64>{return [(f64($get7401(scene_p0_1101,0.0)) + f64((f64(((f64($get7402(scene_p1_1102,0.0)) - f64($get7403(scene_p0_1101,0.0))))) * f64(scene_u_1125)))),(f64(((f64(scene_v0_1114) + f64((f64(((f64(scene_v1_1116) - f64(scene_v0_1114)))) * f64(scene_u_1125)))))) * f64(scene_SY_932))];
return changetype<Array<f64>>(0);}
function scene_fn1139(scene_q_1140:f64=NaN):f64{return scene_lineCol_1074(scene_lvl_1105,(f64(scene_t_1066) - f64(((f64(scene_t0_1103) + f64((f64(((f64(scene_u0_1110) + f64((f64(((f64(scene_u1_1112) - f64(scene_u0_1110)))) * f64(scene_q_1140)))))) * f64(scene_dur_1104))))))));
return NaN;}
function scene_circle_1142($arg0:Writer=changetype<Writer>(0),scene_far_1148:bool=false):void{scene_p_1147=$arg0;if((scene_t_1066 >= f64(scene_GONE_954)))return;
scene_lvl_1150=scene_level_920(scene_t_1066);scene_keep_1152=(scene_far_1148?scene_fn1156:scene_fn1161);scene_a_1164=scene_lineA_1083(scene_lvl_1150);
let scene_ring_1166:((a0:f64,a1:((a0:f64)=>f64),a2:((a0:f64)=>bool)|null)=>void)=scene_fn1172;
scene_run_1187=(($logical7405=(scene_t_1066 > f64($get7404(scene_RUNES_948,0.0))),$logical7405?(scene_t_1066 < f64(scene_BREAK_952)):false)?(f64((f64(((f64(scene_t_1066) - f64($get7406(scene_RUNES_948,0.0))))) * f64(5.0))) + f64((f64(pow(((f64(scene_t_1066) - f64($get7407(scene_RUNES_948,0.0)))),2.0)) * f64(4.0)))):0.0);
let scene_chase_1189:((a0:f64)=>bool)|null=((scene_run_1187 == null)?null:scene_fn1193);
scene_ring_1166(scene_R_924,scene_fn1203,scene_chase_1189);
scene_ring_1166(scene_R2_926,scene_fn1208,null);
scene_ring_1166(scene_RI_928,scene_innerAt_981,null);
{let scene_j_1211:f64=0.0;for(;(scene_j_1211 < f64(32.0));scene_j_1211++){let scene_g_1213:f64=(f64(((f64(((f64(scene_j_1211) + f64(0.5)))) * f64(TAU)))) / f64(32.0));
if(((sin(scene_g_1213) < f64(0.0)) != scene_far_1148))continue;
let scene_when_1215:f64=(f64(scene_outerAt_972(scene_g_1213,scene_PEN2_942)) + f64(0.03));
if((scene_t_1066 < f64(scene_when_1215)))continue;
scene_p_1147.line((f64(cos(scene_g_1213)) * f64(scene_R2_926)),(f64((f64(sin(scene_g_1213)) * f64(scene_R2_926))) * f64(scene_SY_932)),(f64(cos(scene_g_1213)) * f64(scene_R_924)),(f64((f64(sin(scene_g_1213)) * f64(scene_R_924))) * f64(scene_SY_932)),scene_lineCol_1074(scene_lvl_1150,(f64(scene_t_1066) - f64(scene_when_1215))),(f64(scene_a_1164) * f64(((truth((f64(scene_j_1211) % f64(2.0)))?0.6:1.0)))));}}
{const $items7408=scene_edges_1060;for(let $i7409:i32=0;$i7409<$items7408.length;$i7409++){let scene_e_1217:Record3978|null=$items7408[$i7409];scene_planeLine_1090(scene_p_1147,scene_e_1217!.v_p0,scene_e_1217!.v_p1,scene_e_1217!.v_t0,scene_e_1217!.v_dur,scene_lvl_1150,scene_far_1148);}}}
function scene_fn1156(scene_g_1157:f64=NaN):bool{return (sin(scene_g_1157) < f64(0.0));
return false;}
function scene_fn1161(scene_g_1162:f64=NaN):bool{return (sin(scene_g_1162) >= f64(0.0));
return false;}
function scene_fn1172(scene_r_1173:f64=NaN,$arg1:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64)=>bool)|null=null):void{scene_when_1174=$arg1;scene_chase_1175=$arg2;return shared_floorRing_FF_833(scene_p_1147,0.0,0.0,scene_r_1173,scene_SY_932,scene_fn1179,scene_fn1184,scene_keep_1152);}
function scene_fn1179(scene_g_1180:f64=NaN):f64{return ((($logical7410=scene_chase_1175,(changetype<usize>($logical7410)!=0)?scene_chase_1175!(scene_g_1180):false)?WHITE:scene_lineCol_1074(scene_lvl_1150,(f64(scene_t_1066) - f64(scene_when_1174(scene_g_1180))))));
return NaN;}
function scene_fn1184(scene_g_1185:f64=NaN):f64{return (((scene_t_1066 < f64(scene_when_1174(scene_g_1185)))?0.0:scene_a_1164));
return NaN;}
function scene_fn1193($arg0:f64=NaN):bool{scene_g_1194=$arg0;return $array7411(([0.0,Math.PI])!,scene_fn1198);
return false;}
function scene_fn1198(scene_o_1199:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):bool{return (Math.abs(atan2(sin((f64((f64(scene_g_1194) - f64(scene_run_1187))) - f64(scene_o_1199))),cos((f64((f64(scene_g_1194) - f64(scene_run_1187))) - f64(scene_o_1199))))) < f64(0.22));
return false;}
function scene_fn1203(scene_g_1204:f64=NaN):f64{return scene_outerAt_972(scene_g_1204,scene_PEN_940);
return NaN;}
function scene_fn1208(scene_g_1209:f64=NaN):f64{return scene_outerAt_972(scene_g_1209,scene_PEN2_942);
return NaN;}
function scene_runes_1219(scene_p_1224:Writer=changetype<Writer>(0),scene_far_1225:bool=false):void{{let scene_k_1227:f64=0.0;for(;(scene_k_1227 < f64(scene_NRUNE_938));scene_k_1227++){let scene_g_1229:f64=scene_runeAngle_988(scene_k_1227);
if(((sin(scene_g_1229) < f64(0.0)) != scene_far_1225))continue;
let scene_x_1231:f64=(f64(cos(scene_g_1229)) * f64(scene_RR_930));let scene_y0_1233:f64=(f64((f64(sin(scene_g_1229)) * f64(scene_RR_930))) * f64(scene_SY_932));let scene_lit_1235:f64=(f64(scene_t_1066) - f64(scene_runeLit_995(scene_k_1227)));let scene_gone_1237:f64=clamp((f64(((f64(scene_t_1066) - f64(scene_runeOut_1002(scene_k_1227))))) / f64(0.25)));
if(($logical7412=(scene_t_1066 < f64(scene_innerAt_981(scene_g_1229))),$logical7412?true:(scene_gone_1237 >= f64(1.0))))continue;
if((scene_lit_1235 < f64(0.0))){shared_glyph_835(scene_p_1224,scene_k_1227,scene_x_1231,(f64(scene_y0_1233) - f64(1.0)),$get7413(scene_C_1019,3.0));
continue;}
let scene_rise_1239:f64=(f64(3.0) * f64(ease_outBack(clamp((f64(scene_lit_1235) / f64(0.2))),2.4)));let scene_bob_1241:f64=((scene_lit_1235 > f64(0.2))?(f64(sin((f64((f64(scene_t_1066) * f64(5.0))) + f64(scene_k_1227)))) * f64(0.5)):0.0);let scene_y_1243:f64=(f64((f64((f64(scene_y0_1233) - f64(1.0))) - f64(scene_rise_1239))) + f64(scene_bob_1241));
let scene_hot_1245:bool=($logical7415=(scene_lit_1235 < f64(0.07)),$logical7415?true:(($logical7414=(scene_t_1066 > f64(scene_FLASH_950)),$logical7414?(scene_t_1066 < f64((f64(scene_FLASH_950) + f64(0.07)))):false)));let scene_lvl_1247:f64=scene_level_920(scene_t_1066);
shared_glyph_835(scene_p_1224,scene_k_1227,scene_x_1231,scene_y_1243,(scene_hot_1245?WHITE:((scene_lvl_1247 > f64(0.8))?WHITE:$get7416(scene_C_1019,6.0))),(f64(1.0) - f64(scene_gone_1237)),(scene_hot_1245?$get7417(scene_C_1019,6.0):$get7418(scene_C_1019,4.0)));
if((scene_lit_1235 < f64(0.1)))sparkle(scene_p_1224,scene_x_1231,(f64(scene_y_1243) - f64(2.0)),(f64((f64(4.0) * f64(((f64(1.0) - f64((f64(scene_lit_1235) / f64(0.1)))))))) + f64(1.0)),$get7419(scene_C_1019,6.0),$get7420(scene_C_1019,5.0),0.5);
scene_p_1224.glow(scene_x_1231,(f64(scene_y_1243) - f64(2.0)),8.0,$get7421(scene_C_1019,5.0),(f64(((f64(0.3) + f64((f64(0.3) * f64(scene_lvl_1247)))))) * f64(((f64(1.0) - f64(scene_gone_1237))))));
scene_p_1224.glow(scene_x_1231,scene_y0_1233,6.0,$get7422(scene_C_1019,4.0),(f64(0.2) * f64(((f64(1.0) - f64(scene_gone_1237))))));}}}
function scene_column_1249(scene_p_1253:Writer=changetype<Writer>(0)):void{if(($logical7423=(scene_t_1066 < f64((f64(scene_FLASH_950) - f64(0.22)))),$logical7423?true:(scene_t_1066 > f64((f64(scene_BREAK_952) + f64(0.6))))))return;
if((scene_t_1066 < f64(scene_FLASH_950))){let scene_a_1255:f64=smooth((f64(scene_FLASH_950) - f64(0.22)),(f64(scene_FLASH_950) - f64(0.04)),scene_t_1066);let scene_top_1257:f64=(f64(-(((f64(scene_TOP_934) - f64(10.0))))) * f64(ease_outCubic(scene_a_1255)));
{let scene_y_1259:f64=-(1.0);for(;(scene_y_1259 >= f64(scene_top_1257));scene_y_1259--)scene_p_1253.dot(0.0,scene_y_1259,((scene_y_1259 > f64((f64(scene_top_1257) + f64(6.0))))?$get7424(scene_C_1019,6.0):WHITE),(f64(scene_a_1255) * f64(((f64(0.35) + f64((f64(0.65) * f64(((f64(1.0) + f64((f64(scene_y_1259) / f64(scene_TOP_934)))))))))))));}
scene_p_1253.glow(0.0,scene_top_1257,9.0,$get7425(scene_C_1019,6.0),(f64(0.5) * f64(scene_a_1255)));
scene_p_1253.glow(0.0,-(6.0),24.0,$get7426(scene_C_1019,5.0),(f64(0.4) * f64(scene_a_1255)));
return;}
let scene_u_1261:f64=(f64(scene_t_1066) - f64(scene_FLASH_950));let scene_brk_1263:f64=clamp((f64(((f64(scene_t_1066) - f64(scene_BREAK_952)))) / f64(0.45)));let scene_top_1265:f64=(f64(-(scene_TOP_934)) * f64(ease_outExpo(clamp((f64(scene_u_1261) / f64(0.09))))));
let scene_w_1267:f64=((scene_t_1066 < f64(scene_BREAK_952))?(f64(scene_W_936) * f64(((f64(1.0) + f64((f64(0.38) * f64(exp((f64(-(scene_u_1261)) * f64(9.0)))))))))):(f64(scene_W_936) * f64(((f64(1.0) - f64((f64(ease_outCubic(scene_brk_1263)) * f64(0.85))))))));
let scene_fade_1269:f64=(f64(1.0) - f64(smooth((f64(scene_BREAK_952) + f64(0.25)),(f64(scene_BREAK_952) + f64(0.55)),scene_t_1066)));let scene_white_1271:bool=(scene_u_1261 < f64(0.067));
if((scene_fade_1269 <= f64(0.0)))return;
{let scene_y_1273:f64=3.0;for(;(scene_y_1273 >= f64(Math.ceil(scene_top_1265)));scene_y_1273--){let scene_h_1275:f64=-(scene_y_1273);let scene_ww_1277:f64=(f64(scene_w_1267) * f64(((f64(1.0) + f64((f64(0.5) * f64(exp((f64(-(Math.max(0.0,scene_h_1275))) / f64(6.0))))))))));let scene_pulse_1279:f64=((numbers_fract_387((f64((f64(scene_h_1275) * f64(0.022))) - f64((f64(scene_u_1261) * f64(2.6))))) < f64(0.07))?1.0:0.0);
{let scene_x_1281:f64=Math.floor((f64(-(scene_ww_1277)) * f64(1.3)));for(;(scene_x_1281 <= f64(Math.ceil((f64(scene_ww_1277) * f64(1.3)))));scene_x_1281++){let scene_q_1283:f64=(f64(Math.abs((f64(scene_x_1281) + f64(0.5)))) / f64(scene_ww_1277));
if(($logical7427=(scene_brk_1263 > f64(0.0)),$logical7427?((f64((f64(noise2((f64(scene_x_1281) * f64(0.32)),(f64((f64(scene_h_1275) * f64(0.11))) - f64((f64(((f64(scene_t_1066) - f64(scene_BREAK_952)))) * f64(6.0)))),scene_S_1021)) * f64(0.5))) + f64(0.5)) < f64((f64((f64(scene_brk_1263) * f64(1.25))) - f64(0.1)))):false))continue;
let scene_lv_1285:f64=((scene_q_1283 < f64(0.2))?0.0:((scene_q_1283 < f64(0.42))?1.0:((scene_q_1283 < f64(0.66))?2.0:((scene_q_1283 < f64(0.88))?3.0:4.0))));
{const $items7428=scene_strands_1034;for(let $i7429:i32=0;$i7429<$items7428.length;$i7429++){let scene_s_1287:Record3879=$items7428[$i7429];if((Math.abs((f64((f64((f64(((f64(scene_x_1281) + f64(0.5)))) / f64(scene_ww_1277))) - f64(scene_s_1287.v_o))) - f64((f64(0.05) * f64(sin((f64((f64(scene_t_1066) * f64(scene_s_1287.v_f))) + f64((f64(scene_s_1287.v_o) * f64(9.0)))))))))) < f64(scene_s_1287.v_w)))(scene_lv_1285 = Math.max(0.0,(f64(scene_lv_1285) - f64(1.0))));}}
(scene_lv_1285 = (scene_white_1271?0.0:Math.max(0.0,(f64(scene_lv_1285) - f64(scene_pulse_1279)))));
let scene_a_1289:f64=(f64((((scene_q_1283 < f64(0.88))?1.0:(f64(((f64(1.3) - f64(scene_q_1283)))) / f64(0.42))))) * f64(scene_fade_1269));
if((scene_a_1289 <= f64((f64(shared_bayer_844(scene_x_1281,scene_y_1273)) * f64((((scene_q_1283 < f64(0.66))?0.2:1.0)))))))continue;
scene_p_1253.px(scene_x_1281,scene_y_1273,$get7430(scene_COL_1032,scene_lv_1285));}}
if(($logical7431=((f64(i32(i64(scene_h_1275))&i32(i64(7.0)))) == 0.0),$logical7431?(scene_h_1275 < f64((f64((f64(scene_TOP_934) - f64((f64(scene_ww_1277) * f64(2.4))))) - f64(8.0)))):false))scene_p_1253.glow(0.0,scene_y_1273,(f64((f64(scene_ww_1277) * f64(2.4))) + f64(6.0)),$get7432(scene_C_1019,5.0),(f64(0.3) * f64(scene_fade_1269)));}}
{let scene_i_1291:f64=0.0;for(;(scene_i_1291 < f64(6.0));scene_i_1291++){let scene_k_1293:f64=(f64(((f64(scene_t_1066) - f64(((f64((f64(scene_FLASH_950) + f64(0.08))) + f64((f64(scene_i_1291) * f64(0.16))))))))) / f64(0.8));
if(($logical7433=(scene_k_1293 < f64(0.0)),$logical7433?true:(scene_k_1293 > f64(1.0))))continue;
let scene_rx_1295:f64=(f64((f64(scene_w_1267) * f64(1.4))) * f64(((f64(1.0) + f64((f64(scene_k_1293) * f64(0.35)))))));let scene_ry_1297:f64=(f64(scene_rx_1295) * f64(0.3));let scene_yc_1299:f64=(f64(-(3.0)) - f64((f64(ease_outQuad(scene_k_1293)) * f64(120.0))));let scene_n_1301:f64=Math.ceil((f64(scene_rx_1295) * f64(7.0)));
{let scene_j_1303:f64=0.0;for(;(scene_j_1303 < f64(scene_n_1301));scene_j_1303++){let scene_g_1305:f64=(f64(((f64(scene_j_1303) / f64(scene_n_1301)))) * f64(TAU));
scene_p_1253.dot((f64(cos(scene_g_1305)) * f64(scene_rx_1295)),(f64(scene_yc_1299) + f64((f64(sin(scene_g_1305)) * f64(scene_ry_1297)))),((scene_k_1293 < f64(0.3))?WHITE:$get7434(scene_C_1019,6.0)),(f64((f64(((f64(1.0) - f64(scene_k_1293)))) * f64(scene_fade_1269))) * f64((((sin(scene_g_1305) < f64(0.0))?0.6:1.0)))));}}}}
scene_p_1253.glow(0.0,-(4.0),34.0,$get7435(scene_C_1019,6.0),(f64(0.45) * f64(scene_fade_1269)));
scene_p_1253.glow(0.0,-(60.0),70.0,$get7436(scene_C_1019,4.0),(f64(0.25) * f64(scene_fade_1269)));}
function scene_shock_1307(scene_p_1313:Writer=changetype<Writer>(0),$arg1:bool=false):void{scene_far_1314=$arg1;{const $items7437=[[0.0,(f64(scene_R_924) * f64(0.6)),(f64(scene_R_924) * f64(2.0)),6.0,0.5],[0.08,(f64(scene_R_924) * f64(0.4)),(f64(scene_R_924) * f64(1.4)),3.0,0.4]];for(let $i7438:i32=0;$i7438<$items7437.length;$i7438++){const $bind7439:Array<f64>=$items7437[$i7438];let scene_d_1317:f64=$bind7439[0];let scene_r0_1319:f64=$bind7439[1];let scene_r1_1321:f64=$bind7439[2];let scene_th_1323:f64=$bind7439[3];let scene_dur_1325:f64=$bind7439[4];{let scene_k_1327:f64=(f64(((f64((f64(scene_t_1066) - f64(scene_FLASH_950))) - f64(scene_d_1317)))) / f64(scene_dur_1325));
if(($logical7440=(scene_k_1327 < f64(0.0)),$logical7440?true:(scene_k_1327 >= f64(1.0))))continue;
support_band_606(scene_p_1313,0.0,0.0,(f64(scene_r0_1319) + f64((f64(((f64(scene_r1_1321) - f64(scene_r0_1319)))) * f64(ease_outCubic(scene_k_1327))))),scene_SY_932,Math.max(1.0,(f64(scene_th_1323) * f64(((f64(1.0) - f64(scene_k_1327)))))),(f64(1.15) - f64(scene_k_1327)),[$get7441(scene_C_1019,3.0),$get7442(scene_C_1019,5.0),$get7443(scene_C_1019,6.0),WHITE],scene_fn1331,(scene_k_1327 < f64(0.2)));}}}}
function scene_fn1331(scene_g_1332:f64=NaN):bool{return ((sin(scene_g_1332) < f64(0.0)) == scene_far_1314);
return false;}
function scene_fn1336(scene_dt_1337:f64=NaN):void{(scene_t_1066 += scene_dt_1337);
if(($logical7447=($logical7446=(scene_t_1066 > f64($get7444(scene_PEN_940,0.0))),$logical7446?(scene_t_1066 < f64($get7445(scene_STAR_946,1.0))):false),$logical7447?scene_Rg_1023.chance(0.5):false)){let scene_x_1339:f64=NaN;let scene_y_1341:f64=NaN;
if((scene_t_1066 < f64($get7448(scene_PEN_940,1.0)))){let scene_g_1343:f64=(f64((f64(Math.PI) / f64(2.0))) + f64((f64((f64(scene_Rg_1023.sign()) * f64(((f64(((f64(scene_t_1066) - f64($get7449(scene_PEN_940,0.0))))) / f64(((f64($get7450(scene_PEN_940,1.0)) - f64($get7451(scene_PEN_940,0.0)))))))))) * f64(Math.PI))));
(((scene_x_1339 = (f64(cos(scene_g_1343)) * f64(scene_R_924)))) , ((scene_y_1341 = (f64((f64(sin(scene_g_1343)) * f64(scene_R_924))) * f64(scene_SY_932)))));}else if((scene_t_1066 < f64($get7452(scene_INNER_944,1.0)))){let scene_g_1345:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(((f64(scene_t_1066) - f64($get7453(scene_INNER_944,0.0))))) / f64(((f64($get7454(scene_INNER_944,1.0)) - f64($get7455(scene_INNER_944,0.0)))))))) * f64(TAU))));
(((scene_x_1339 = (f64(cos(scene_g_1345)) * f64(scene_RI_928)))) , ((scene_y_1341 = (f64((f64(sin(scene_g_1345)) * f64(scene_RI_928))) * f64(scene_SY_932)))));}else {let scene_e_1347:Record3978|null=($nullish7460=$array7457((scene_edges_1060)!,scene_fn1351)[i32(Math.floor(scene_Rg_1023.next()*$array7458((scene_edges_1060)!,scene_fn1351).length))],($nullish7460==null?$get7459(scene_edges_1060,0.0):$nullish7460));let scene_s_1354:f64=clamp((f64(((f64(scene_t_1066) - f64(scene_e_1347!.v_t0)))) / f64(scene_e_1347!.v_dur)));
(((scene_x_1339 = (f64($get7461(scene_e_1347!.v_p0,0.0)) + f64((f64(((f64($get7462(scene_e_1347!.v_p1,0.0)) - f64($get7463(scene_e_1347!.v_p0,0.0))))) * f64(scene_s_1354)))))) , ((scene_y_1341 = (f64(((f64($get7464(scene_e_1347!.v_p0,1.0)) + f64((f64(((f64($get7465(scene_e_1347!.v_p1,1.0)) - f64($get7466(scene_e_1347!.v_p0,1.0))))) * f64(scene_s_1354)))))) * f64(scene_SY_932)))));}
scene_ps_1025.spawn(7.0,scene_x_1339,(f64(scene_y_1341) - f64(1.0)),scene_Rg_1023.range(-(12.0),12.0),scene_Rg_1023.range(-(30.0),-(8.0)),scene_Rg_1023.range(0.25,0.55),$get7467(scene_C_1019,6.0),1.0);}
if(($logical7470=($logical7469=(scene_t_1066 > f64((f64($get7468(scene_RUNES_948,1.0)) - f64(0.1)))),$logical7469?(scene_t_1066 < f64((f64(scene_FLASH_950) - f64(0.05)))):false),$logical7470?scene_Rg_1023.chance(0.7):false)){let scene_g_1356:f64=scene_Rg_1023.range(0.0,TAU);let scene_D_1358:f64=scene_Rg_1023.range((f64(scene_R_924) * f64(0.7)),(f64(scene_R_924) * f64(1.1)));let scene_T_1360:f64=scene_Rg_1023.range(0.16,0.24);let scene_v_1362:f64=(f64(((f64(scene_D_1358) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1360)))) - f64(1.0)))));
let scene_x_1364:f64=(f64(cos(scene_g_1356)) * f64(scene_D_1358));let scene_y_1366:f64=(f64((f64((f64(sin(scene_g_1356)) * f64(scene_D_1358))) * f64(scene_SY_932))) - f64(1.0));let scene_l_1368:f64=($logical7471=hypot(scene_x_1364,(f64(scene_y_1366) + f64(2.0))),truth($logical7471)?$logical7471:1.0);
scene_ps_1025.spawn(2.0,scene_x_1364,scene_y_1366,(f64(((f64(-(scene_x_1364)) / f64(scene_l_1368)))) * f64(scene_v_1362)),(f64(((f64(((f64(-(2.0)) - f64(scene_y_1366)))) / f64(scene_l_1368)))) * f64(scene_v_1362)),scene_T_1360,(scene_Rg_1023.chance(0.5)?$get7472(scene_C_1019,6.0):$get7473(scene_C_1019,5.0)));}
if(($logical7474=!(scene_flashed_1068),$logical7474?(scene_t_1066 >= f64(scene_FLASH_950)):false)){(scene_flashed_1068 = true);
scene_lights_1030.add(0.0,-(56.0),104.0,$get7475(scene_C_1019,5.0),0.9,0.6);
scene_lights_1030.add(0.0,-(5.0),36.0,WHITE,0.8,0.14);
{let scene_i_1370:f64=0.0;for(;(scene_i_1370 < f64(36.0));scene_i_1370++){let scene_s_1372:f64=scene_Rg_1023.sign();let scene_sp_1374:f64=scene_Rg_1023.range(80.0,175.0);
scene_ps_1025.spawn(0.0,(f64(scene_s_1372) * f64(scene_Rg_1023.range(0.0,(f64(scene_R_924) * f64(0.5))))),-(1.0),(f64(scene_s_1372) * f64(scene_sp_1374)),-(scene_Rg_1023.range(30.0,180.0)),scene_Rg_1023.range(0.25,0.7));}}
{let scene_i_1376:f64=0.0;for(;(scene_i_1376 < f64(26.0));scene_i_1376++)scene_ps_1025.spawn(6.0,scene_Rg_1023.range(-(scene_R_924),scene_R_924),-(scene_Rg_1023.range(1.0,6.0)),scene_Rg_1023.range(-(20.0),20.0),-(scene_Rg_1023.range(40.0,130.0)),scene_Rg_1023.range(0.5,1.1),[WHITE,$get7478(scene_C_1019,6.0),$get7479(scene_C_1019,5.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,$get7480(scene_C_1019,6.0),$get7481(scene_C_1019,5.0)].length))],scene_Rg_1023.range(0.8,2.3));}
{let scene_i_1378:f64=0.0;for(;(scene_i_1378 < f64(34.0));scene_i_1378++){let scene_s_1380:f64=scene_Rg_1023.sign();
scene_ps_1025.spawn(6.0,(f64(scene_s_1380) * f64(scene_Rg_1023.range(0.0,14.0))),-(scene_Rg_1023.range(1.0,4.0)),(f64(scene_s_1380) * f64(scene_Rg_1023.range(50.0,140.0))),-(scene_Rg_1023.range(10.0,90.0)),scene_Rg_1023.range(0.4,0.95),[WHITE,$get7485(scene_C_1019,6.0),$get7486(scene_C_1019,6.0),$get7487(scene_C_1019,5.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,$get7488(scene_C_1019,6.0),$get7489(scene_C_1019,6.0),$get7490(scene_C_1019,5.0)].length))],scene_Rg_1023.range(0.7,2.2));}}}
if(($logical7493=($logical7492=(scene_t_1066 > f64($get7491(scene_RUNES_948,0.0))),$logical7492?(scene_t_1066 < f64((f64(scene_BREAK_952) + f64(0.2)))):false),$logical7493?scene_Rg_1023.chance(0.12):false)){let scene_g_1382:f64=scene_Rg_1023.range(0.0,TAU);let scene_r_1384:f64=[scene_R_924,scene_R2_926,scene_RI_928][i32(Math.floor(scene_Rg_1023.next()*[scene_R_924,scene_R2_926,scene_RI_928].length))];
scene_ps_1025.spawn(6.0,(f64(cos(scene_g_1382)) * f64(scene_r_1384)),(f64((f64((f64(sin(scene_g_1382)) * f64(scene_r_1384))) * f64(scene_SY_932))) - f64(0.5)),0.0,-(scene_Rg_1023.range(2.0,8.0)),scene_Rg_1023.range(0.25,0.45),[WHITE,$get7495(scene_C_1019,6.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,$get7496(scene_C_1019,6.0)].length))],scene_Rg_1023.range(0.8,2.0));}
if(($logical7497=(scene_t_1066 > f64(scene_FLASH_950)),$logical7497?(scene_t_1066 < f64(scene_BREAK_952)):false)){if(scene_Rg_1023.chance(0.5))scene_ps_1025.spawn(6.0,(f64((f64(scene_Rg_1023.range(-(1.0),1.0)) * f64(scene_W_936))) * f64(1.5)),-(scene_Rg_1023.range(0.0,120.0)),scene_Rg_1023.range(-(10.0),10.0),-(scene_Rg_1023.range(30.0,85.0)),scene_Rg_1023.range(0.5,1.1),[WHITE,$get7500(scene_C_1019,6.0),$get7501(scene_C_1019,5.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,$get7502(scene_C_1019,6.0),$get7503(scene_C_1019,5.0)].length))],scene_Rg_1023.range(0.7,2.0));
if(scene_Rg_1023.chance(0.35))scene_ps_1025.spawn(1.0,(f64((f64(scene_Rg_1023.range(-(1.0),1.0)) * f64(scene_W_936))) * f64(0.8)),-(scene_Rg_1023.range(0.0,50.0)),0.0,-(scene_Rg_1023.range(160.0,300.0)),scene_Rg_1023.range(0.2,0.35),(scene_Rg_1023.chance(0.5)?WHITE:$get7504(scene_C_1019,6.0)),0.8);}
if(($logical7505=!(scene_broke_1070),$logical7505?(scene_t_1066 >= f64(scene_BREAK_952)):false)){(scene_broke_1070 = true);
{let scene_i_1386:f64=0.0;for(;(scene_i_1386 < f64(46.0));scene_i_1386++)scene_ps_1025.spawn(6.0,(f64((f64(scene_Rg_1023.range(-(1.0),1.0)) * f64(scene_W_936))) * f64(0.9)),-(scene_Rg_1023.range(2.0,(f64(scene_TOP_934) * f64(0.8)))),scene_Rg_1023.range(-(12.0),12.0),-(scene_Rg_1023.range(8.0,40.0)),scene_Rg_1023.range(0.5,1.15),[WHITE,WHITE,$get7508(scene_C_1019,6.0),$get7509(scene_C_1019,5.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,WHITE,$get7510(scene_C_1019,6.0),$get7511(scene_C_1019,5.0)].length))],scene_Rg_1023.range(0.6,2.4));}}
if(($logical7513=($logical7512=(scene_t_1066 > f64(scene_BREAK_952)),$logical7512?(scene_t_1066 < f64((f64(scene_BREAK_952) + f64(0.4)))):false),$logical7513?scene_Rg_1023.chance(0.8):false)){scene_ps_1025.spawn(6.0,(f64((f64(scene_Rg_1023.range(-(1.0),1.0)) * f64(scene_W_936))) * f64(0.7)),-(scene_Rg_1023.range(2.0,(f64(scene_TOP_934) * f64(0.78)))),scene_Rg_1023.range(-(8.0),8.0),-(scene_Rg_1023.range(10.0,50.0)),scene_Rg_1023.range(0.4,0.9),[WHITE,$get7516(scene_C_1019,6.0),$get7517(scene_C_1019,5.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,$get7518(scene_C_1019,6.0),$get7519(scene_C_1019,5.0)].length))],scene_Rg_1023.range(0.6,1.8));
if(scene_Rg_1023.chance(0.4))scene_ps_1025.spawn(1.0,(f64((f64(scene_Rg_1023.range(-(1.0),1.0)) * f64(scene_W_936))) * f64(0.5)),-(scene_Rg_1023.range(2.0,(f64(scene_TOP_934) * f64(0.7)))),0.0,-(scene_Rg_1023.range(60.0,140.0)),scene_Rg_1023.range(0.2,0.4),$get7520(scene_C_1019,6.0),0.7);}
{let scene_k_1388:f64=0.0;for(;(scene_k_1388 < f64(scene_NRUNE_938));scene_k_1388++)if(($logical7522=!($get7521(scene_out_1072,scene_k_1388)),$logical7522?(scene_t_1066 >= f64(scene_runeOut_1002(scene_k_1388))):false)){(scene_out_1072[i32(scene_k_1388)] = true);
let scene_g_1390:f64=scene_runeAngle_988(scene_k_1388);let scene_x_1392:f64=(f64(cos(scene_g_1390)) * f64(scene_RR_930));let scene_y_1394:f64=(f64((f64((f64(sin(scene_g_1390)) * f64(scene_RR_930))) * f64(scene_SY_932))) - f64(5.0));
{let scene_i_1396:f64=0.0;for(;(scene_i_1396 < f64(4.0));scene_i_1396++)scene_ps_1025.spawn(6.0,(f64(scene_x_1392) + f64(scene_Rg_1023.range(-(2.0),2.0))),(f64(scene_y_1394) + f64(scene_Rg_1023.range(-(2.0),2.0))),scene_Rg_1023.range(-(14.0),14.0),-(scene_Rg_1023.range(10.0,40.0)),scene_Rg_1023.range(0.3,0.55),[WHITE,$get7524(scene_C_1019,6.0)][i32(Math.floor(scene_Rg_1023.next()*[WHITE,$get7525(scene_C_1019,6.0)].length))],scene_Rg_1023.range(0.6,1.6));}}}
scene_ps_1025.update(scene_dt_1337);
scene_lights_1030.update(scene_dt_1337);}
function scene_fn1351(scene_e_1352:Record3978|null=null,$arg1:f64=NaN,$arg2:Array<Record3978|null>=changetype<Array<Record3978|null>>(0)):bool{return ($logical7526=(scene_t_1066 >= f64(scene_e_1352!.v_t0)),$logical7526?(scene_t_1066 < f64((f64(scene_e_1352!.v_t0) + f64(scene_e_1352!.v_dur)))):false);
return false;}
function scene_fn1399(scene_p_1400:Writer=changetype<Writer>(0)):void{let scene_lvl_1402:f64=scene_level_920(scene_t_1066);
if((scene_t_1066 < f64(scene_GONE_954))){let scene_k_1404:f64=(f64(scene_lvl_1402) * f64(smooth($get7527(scene_PEN_940,0.0),(f64($get7528(scene_PEN_940,1.0)) + f64(0.2)),scene_t_1066)));
scene_p_1400.glow(0.0,0.0,(f64(scene_R_924) * f64(1.3)),$get7529(scene_C_1019,4.0),(f64(0.28) * f64(scene_k_1404)));
{const $items7530=[-(1.0),1.0];for(let $i7531:i32=0;$i7531<$items7530.length;$i7531++){let scene_s_1406:f64=$items7530[$i7531];scene_p_1400.glow((f64((f64(scene_s_1406) * f64(scene_R_924))) * f64(0.6)),1.0,(f64(scene_R_924) * f64(0.7)),$get7532(scene_C_1019,5.0),(f64(0.12) * f64(scene_k_1404)));}}}
scene_shock_1307(scene_p_1400,true);
scene_circle_1142(scene_p_1400,true);
scene_runes_1219(scene_p_1400,true);
scene_column_1249(scene_p_1400);
scene_ps_1025.draw(1);}
function scene_fn1409($arg0:Writer=changetype<Writer>(0)):void{scene_p_1410=$arg0;scene_shock_1307(scene_p_1410,false);
scene_circle_1142(scene_p_1410,false);
scene_runes_1219(scene_p_1410,false);
let scene_pen_1412:((a0:f64,a1:f64)=>void)=scene_fn1417;
if(($logical7535=(scene_t_1066 > f64($get7533(scene_PEN_940,0.0))),$logical7535?(scene_t_1066 < f64($get7534(scene_PEN_940,1.0))):false)){const $items7536=[-(1.0),1.0];for(let $i7537:i32=0;$i7537<$items7536.length;$i7537++){let scene_s_1421:f64=$items7536[$i7537];{let scene_g_1423:f64=(f64((f64(Math.PI) / f64(2.0))) + f64((f64((f64(scene_s_1421) * f64(((f64(((f64(scene_t_1066) - f64($get7538(scene_PEN_940,0.0))))) / f64(((f64($get7539(scene_PEN_940,1.0)) - f64($get7540(scene_PEN_940,0.0)))))))))) * f64(Math.PI))));
scene_pen_1412((f64(cos(scene_g_1423)) * f64(scene_R_924)),(f64((f64(sin(scene_g_1423)) * f64(scene_R_924))) * f64(scene_SY_932)));}}}
if(($logical7543=(scene_t_1066 > f64($get7541(scene_INNER_944,0.0))),$logical7543?(scene_t_1066 < f64($get7542(scene_INNER_944,1.0))):false)){let scene_g_1425:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(((f64(scene_t_1066) - f64($get7544(scene_INNER_944,0.0))))) / f64(((f64($get7545(scene_INNER_944,1.0)) - f64($get7546(scene_INNER_944,0.0)))))))) * f64(TAU))));
scene_pen_1412((f64(cos(scene_g_1425)) * f64(scene_RI_928)),(f64((f64(sin(scene_g_1425)) * f64(scene_RI_928))) * f64(scene_SY_932)));}
{const $items7547=scene_edges_1060;for(let $i7548:i32=0;$i7548<$items7547.length;$i7548++){let scene_e_1427:Record3978|null=$items7547[$i7548];if(($logical7549=(scene_t_1066 > f64(scene_e_1427!.v_t0)),$logical7549?(scene_t_1066 < f64((f64(scene_e_1427!.v_t0) + f64(scene_e_1427!.v_dur)))):false)){let scene_s_1429:f64=(f64(((f64(scene_t_1066) - f64(scene_e_1427!.v_t0)))) / f64(scene_e_1427!.v_dur));
scene_pen_1412((f64($get7550(scene_e_1427!.v_p0,0.0)) + f64((f64(((f64($get7551(scene_e_1427!.v_p1,0.0)) - f64($get7552(scene_e_1427!.v_p0,0.0))))) * f64(scene_s_1429)))),(f64(((f64($get7553(scene_e_1427!.v_p0,1.0)) + f64((f64(((f64($get7554(scene_e_1427!.v_p1,1.0)) - f64($get7555(scene_e_1427!.v_p0,1.0))))) * f64(scene_s_1429)))))) * f64(scene_SY_932)));}}}
if(($logical7556=(scene_t_1066 >= f64(scene_FLASH_950)),$logical7556?(scene_t_1066 < f64((f64(scene_FLASH_950) + f64(0.24)))):false)){let scene_a_1431:f64=(f64(((f64(scene_t_1066) - f64(scene_FLASH_950)))) / f64(0.24));
support_flare_604(scene_p_1410,0.0,-(8.0),(f64(34.0) * f64(pow((f64(1.0) - f64(scene_a_1431)),1.5))),(f64(1.0) - f64(scene_a_1431)),scene_C_1019);
scene_p_1410.glow(0.0,-(26.0),56.0,WHITE,(f64(0.5) * f64(((f64(1.0) - f64(scene_a_1431))))));}
scene_ps_1025.draw(0);
scene_lights_1030.draw();}
function scene_fn1417(scene_x_1418:f64=NaN,scene_y_1419:f64=NaN):void{sparkle(scene_p_1410,scene_x_1418,scene_y_1419,2.0,$get7557(scene_C_1019,6.0),$get7558(scene_C_1019,5.0),0.5);
scene_p_1410.glow(scene_x_1418,scene_y_1419,7.0,$get7559(scene_C_1019,6.0),0.45);}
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
let support_PF_612:Record1996=$object7560(1.0,2.0,4.0);
let support_B_614:Record2008=$object7561(0.0,1.0,2.0);
let shared_BAYER_837:Array<f64>=$array7562(([0.0,8.0,2.0,10.0,12.0,4.0,14.0,6.0,3.0,11.0,1.0,9.0,15.0,7.0,13.0,5.0])!,shared_fn841);
let shared_bayer_844:((a0:f64,a1:f64)=>f64)=shared_fn849;
let shared_GLYPHS_896:Array<Array<string>|null>=[[".#.","#.#",".#.",".#.","#.#"],["#.#","#.#",".#.","#.#","#.#"],["##.","#.#","##.","#..","#.."],["#..","#.#","###","#.#","..#"],[".##","#..",".#.","..#","##."],["###",".#.","###",".#.",".#."],["#.#","###","#.#","..#","..#"],[".#.",".##",".#.","##.",".#."]];
let scene_R_924:f64=40.0;let scene_R2_926:f64=35.0;let scene_RI_928:f64=24.0;let scene_RR_930:f64=30.0;let scene_SY_932:f64=0.3;let scene_TOP_934:f64=192.0;let scene_W_936:f64=11.0;let scene_NRUNE_938:f64=8.0;
let scene_PEN_940:Array<f64>=[0.04,0.42];let scene_PEN2_942:Array<f64>=[0.1,0.48];let scene_INNER_944:Array<f64>=[0.3,0.6];let scene_STAR_946:Array<f64>=[0.52,0.88];let scene_RUNES_948:Array<f64>=[0.9,1.3];
let scene_FLASH_950:f64=1.52;let scene_BREAK_952:f64=2.42;let scene_GONE_954:f64=3.45;let scene_END_956:f64=3.9;
let scene_wrap_958:((a0:f64)=>f64)=scene_fn962;
let scene_fromFront_965:((a0:f64)=>f64)=scene_fn969;
let scene_outerAt_972:((a0:f64,a1:Array<f64>)=>f64)=scene_fn977;
let scene_innerAt_981:((a0:f64)=>f64)=scene_fn985;
let scene_runeAngle_988:((a0:f64)=>f64)=scene_fn992;
let scene_runeLit_995:((a0:f64)=>f64)=scene_fn999;
let scene_runeOut_1002:((a0:f64)=>f64)=scene_fn1006;
function $array7290(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7291():Record470{const r=new Record470();return r;}
function $get7293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7294(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7296(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7300(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push7301(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7302():Record511{const r=new Record511();return r;}
function $get7304(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7306(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object7308(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7311(a0:f64):Record1919{const r=new Record1919();r.v_length=a0;return r;}
function $from7313(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7315(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7319(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7324():Record2839{const r=new Record2839();return r;}
function $array7325(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7339(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object7340():Record3529{const r=new Record3529();return r;}
function $object7341(a0:f64,a1:f64):Record3535{const r=new Record3535();r.v_tint=a0;r.v_a=a1;return r;}
function $sprite7342(p:Writer,rows:Array<string>|null,pal:Record3529,x:f64,y:f64,opts:Record3535):void{p.sprite(rows!,[],x,y,(isNaN(opts.v_tint)?NaN:opts.v_tint),(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $object7343():Record3529{const r=new Record3529();return r;}
function $object7344(a0:f64,a1:f64):Record3535{const r=new Record3535();r.v_tint=a0;r.v_a=a1;return r;}
function $object7345():Record3545{const r=new Record3545();return r;}
function $object7346(a0:f64,a1:f64):Record3549{const r=new Record3549();r.v_tint=a0;r.v_a=a1;return r;}
function $sprite7347(p:Writer,rows:Array<string>|null,pal:Record3545,x:f64,y:f64,opts:Record3549):void{p.sprite(rows!,[],x,y,(isNaN(opts.v_tint)?NaN:opts.v_tint),(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $object7348():Record3545{const r=new Record3545();return r;}
function $object7349(a0:f64,a1:f64):Record3549{const r=new Record3549();r.v_tint=a0;r.v_a=a1;return r;}
function $get7350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7353(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7354(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7361(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3824{const r=new Record3824();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get7365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7372(a0:f64):Record3873{const r=new Record3873();r.v_length=a0;return r;}
function $from7374(n:f64,cb:(()=>Record3879)):Array<Record3879>{const out=new Array<Record3879>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $get7378(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7379(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7380(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7384(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7377(a0:Array<f64>|null,a1:Array<f64>|null,a2:f64,a3:f64):Record3978|null{const r=new Record3978();r.v_p0=a0;r.v_p1=a1;r.v_t0=a2;r.v_dur=a3;return r;}
function $object7387(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5435{const r=new Record5435();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object7388(a0:f64,a1:f64,a2:f64):Record3879{const r=new Record3879();r.v_o=a0;r.v_w=a1;r.v_f=a2;return r;}
function $array7389(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array7390(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array7391(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get7392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7397(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7398(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7401(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7402(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7403(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7411(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get7413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7432(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7448(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7449(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7456(a:Array<Record3978|null>,cb:((a0:Record3978|null,a1:f64,a2:Array<Record3978|null>)=>bool)):Array<Record3978|null>{const out=new Array<Record3978|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array7457(a:Array<Record3978|null>,cb:((a0:Record3978|null,a1:f64,a2:Array<Record3978|null>)=>bool)):Array<Record3978|null>{const out=new Array<Record3978|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array7458(a:Array<Record3978|null>,cb:((a0:Record3978|null,a1:f64,a2:Array<Record3978|null>)=>bool)):Array<Record3978|null>{const out=new Array<Record3978|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get7459(a:Array<Record3978|null>,i:f64):Record3978|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7461(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7462(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7463(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7464(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7465(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7466(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7475(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7477(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7478(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7479(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7480(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7481(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7483(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7484(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7485(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7486(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7487(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7490(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7496(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7499(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7501(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7502(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7503(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7510(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7517(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7518(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7519(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7520(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7521(a:Array<bool>,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get7523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7533(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7534(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7550(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7551(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7552(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7553(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7554(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7555(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7557(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7560(a0:f64,a1:f64,a2:f64):Record1996{const r=new Record1996();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7561(a0:f64,a1:f64,a2:f64):Record2008{const r=new Record2008();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array7562(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object7564(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2053|null,a12:f64,a13:f64):Record2053|null{const r=new Record2053();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7566(a:Array<Record2053|null>,i:f64):Record2053|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array7573(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7580():Record2018{const r=new Record2018();return r;}
let savedFx:Record5435=changetype<Record5435>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1432();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_922(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
