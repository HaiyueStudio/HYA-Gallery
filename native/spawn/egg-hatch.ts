// Native port of spawn/egg-hatch; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1824{v_length:f64=NaN;}
class Record2744{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1332{v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:Array<f64>=changetype<Array<f64>>(0);v_speckle:f64=NaN;v_seed:f64=NaN;}
class Record3257{v_x:f64=NaN;v_y:f64=NaN;v_u:f64=NaN;v_v:f64=NaN;v_half:f64=NaN;v_c:f64=NaN;v_lit:f64=NaN;}
class Record3924{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3951{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record4876{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record4135{v_length:f64=NaN;}
class Record4449{v_id:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_r:f64=NaN;v_map:Map<string,Array<f64>|null>=changetype<Map<string,Array<f64>|null>>(0);v_life:f64=NaN;v_max:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_born:f64=NaN;}
class Record1958{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class616{v_list:Array<Record1958|null>=changetype<Array<Record1958|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record3951=$object7525()){(this.v_list = []);
(this.v_ground = ($nullish7526=support_opts_622.v_ground,($nullish7526==null?(support_fn625):$nullish7526)));}
add(support_b_632:Record1958|null=null):void{let support_life_634:f64=($nullish7508=support_b_632!.v_life,(isNaN($nullish7508)?1.0:$nullish7508));
this.v_list.push($object7509(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1958|null=$get7511(this.v_list,support_i_646);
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
if(($logical7513=($logical7512=(support_b_648!.v_g <= f64(0.0)),$logical7512?true:(support_b_648!.v_y < f64(support_floor_650))),$logical7513?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical7514=(support_b_648!.v_bounce > f64(0.0)),$logical7514?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items7515=this.v_list;for(let $i7516:i32=0;$i7516<$items7515.length;$i7516++){let support_b_660:Record1958|null=$items7515[$i7516];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array7518(((($nullish7519=support_b_660!.v_ramp,($nullish7519==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7519))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get7520(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get7521(support_R_670,(f64(support_n_672) - f64(1.0))):$get7522(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get7523(support_R_670,(f64(support_n_672) - f64(3.0))):$get7524(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1901{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1913{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical7254:bool=false;
let $logical7263:f64=NaN;
let $logical7264:f64=NaN;
let $logical7283:bool=false;
let $nullish7291:f64=NaN;
let $nullish7292:f64=NaN;
let $logical7293:bool=false;
let $logical7294:bool=false;
let $logical7295:bool=false;
let $logical7296:bool=false;
let $logical7298:bool=false;
let $logical7300:bool=false;
let $logical7301:bool=false;
let $logical7310:bool=false;
let $logical7311:bool=false;
let $logical7312:bool=false;
let $logical7318:bool=false;
let $logical7319:bool=false;
let $logical7321:bool=false;
let $logical7322:bool=false;
let $logical7365:bool=false;
let $logical7366:bool=false;
let $logical7389:bool=false;
let $logical7400:bool=false;
let $logical7423:bool=false;
let $logical7424:bool=false;
let $logical7425:bool=false;
let $logical7432:bool=false;
let $logical7433:bool=false;
let $logical7436:bool=false;
let $logical7439:bool=false;
let $logical7449:bool=false;
let $logical7450:bool=false;
let $logical7451:bool=false;
let $logical7452:bool=false;
let $logical7461:bool=false;
let $logical7465:Array<f64>|null=null;
let $logical7471:bool=false;
let $logical7473:bool=false;
let $logical7474:Record3257|null=null;
let $logical7476:bool=false;
let $logical7477:bool=false;
let $logical7478:bool=false;
let $logical7484:bool=false;
let $logical7490:bool=false;
let $logical7494:bool=false;
let $logical7497:bool=false;
let $logical7500:bool=false;
let $logical7501:Record3257|null=null;
let $nullish7508:f64=NaN;
let $logical7512:bool=false;
let $logical7513:bool=false;
let $logical7514:bool=false;
let $nullish7517:Array<f64>=changetype<Array<f64>>(0);
let $nullish7519:Array<f64>=changetype<Array<f64>>(0);
let $nullish7526:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_rk_1283:f64=NaN;
let scene_uy_1241:f64=NaN;
let scene_ux_1239:f64=NaN;
let scene_g_1228:f64=NaN;
let scene_sa_1226:f64=NaN;
let scene_ca_1224:f64=NaN;
let scene_st_1220:f64=NaN;
let scene_e_1090:Record3257|null=null;
let scene_mine_1083:Set<string>=changetype<Set<string>>(0);
let scene_cy_1077:f64=NaN;
let scene_cx_1075:f64=NaN;
let scene_bd_1059:f64=NaN;
let scene_best_1057:f64=NaN;
let scene_e_1055:Record3257|null=null;
let scene_e_973:Record3257|null=null;
let scene_s_957:f64=NaN;
let scene_inner_1028:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_angle_1012:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_stage_1005:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_CRUMBLE_1003:f64=NaN;
let scene_done_1001:Array<bool>=changetype<Array<bool>>(0);
let scene_cupV_999:f64=NaN;
let scene_cupA_997:f64=NaN;
let scene_crumbled_995:bool=false;
let scene_popped_993:bool=false;
let scene_t_991:f64=NaN;
let scene_pieces_989:Array<Record4449|null>=changetype<Array<Record4449|null>>(0);
let scene_bits_987:support_Class616=changetype<support_Class616>(0);
let scene_lights_985:Lights=changetype<Lights>(0);
let scene_ps_983:Particles=changetype<Particles>(0);
let scene_near_952:Array<Map<string,f64>|null>=changetype<Array<Map<string,f64>|null>>(0);
let scene_zigAt_945:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_zig_939:Array<f64>=changetype<Array<f64>>(0);
let scene_crack_904:Map<string,f64>=changetype<Map<string,f64>>(0);
let scene_has_881:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_at_877:Map<string,Record3257|null>=changetype<Map<string,Record3257|null>>(0);
let scene_R_870:Rng=changetype<Rng>(0);
let scene_SPK_868:f64=NaN;
let scene_G_866:Array<f64>=changetype<Array<f64>>(0);
let scene_C_864:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical7254=(numbers_t_412 <= f64(numbers_t0_413)),$logical7254?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7255((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object7256()):Array<Array<f64>|null>{const $bind7257:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind7257.v_jag)?0.22:$bind7257.v_jag);let shape_depth_482:f64=(isNaN($bind7257.v_depth)?5.0:$bind7257.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get7258(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind7260:Array<f64>|null=$get7259(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind7260![0];let shape_ay_495:f64=$bind7260![1];const $bind7262:Array<f64>|null=$get7261(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind7262![0];let shape_by_500:f64=$bind7262![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push7266(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical7263=shape_L_506,truth($logical7263)?$logical7263:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical7264=shape_L_506,truth($logical7264)?$logical7264:1.0)))))) * f64(shape_off_508))))],$get7265(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object7267()):Array<Array<Array<f64>|null>>{const $bind7268:Record511=$arg2;let shape_count_518:f64=(isNaN($bind7268.v_count)?3.0:$bind7268.v_count);let shape_len_520:f64=(isNaN($bind7268.v_len)?20.0:$bind7268.v_len);let shape_jag_522:f64=(isNaN($bind7268.v_jag)?0.3:$bind7268.v_jag);let shape_spread_524:f64=(isNaN($bind7268.v_spread)?0.9:$bind7268.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind7270:Array<f64>|null=$get7269(shape_path_516,shape_i_530);let shape_x_533:f64=$bind7270![0];let shape_y_535:f64=$bind7270![1];const $bind7272:Array<f64>|null=$get7271(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind7272![0];let shape_py_540:f64=$bind7272![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object7273(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from7278(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array7280((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get7281(support_R_704,(f64(support_n_706) - f64(2.0))):$get7282(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical7283=(support_r_736 <= f64(0.0)),$logical7283?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array7284((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get7285(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get7286(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get7287(support_R_747,(f64(support_n_749) - f64(3.0))):$get7288(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2744=$object7289()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array7290((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish7291=support_opts_783.v_a,(isNaN($nullish7291)?1.0:$nullish7291));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish7292=support_opts_783.v_glint,(isNaN($nullish7292)?-(1.0):$nullish7292));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical7296=($logical7294=($logical7293=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical7293?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical7294?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical7296?true:(($logical7295=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical7295?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get7297(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical7298=(support_glint_802 >= f64(0.0)),$logical7298?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get7299(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical7301=($logical7300=(support_u_813 >= f64(0.0)),$logical7300?(support_u_813 <= f64(1.0)):false),$logical7301?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_create_833(scene_o_862:Record1332=changetype<Record1332>(0)):Record4876{scene_C_864=fit(scene_o_862.v_palette,6.0);scene_G_866=fit(scene_o_862.v_glow,3.0);scene_SPK_868=hex(scene_o_862.v_speckle);scene_R_870=new Rng(scene_o_862.v_seed);let scene_floor_872:((a0:f64)=>f64)=scene_fn875;
scene_at_877=new Map<string,Record3257|null>();
{const $items7302=scene_EGG_847;for(let $i7303:i32=0;$i7303<$items7302.length;$i7303++){let scene_e_879:Record3257|null=$items7302[$i7303];scene_at_877.set((""+jsString(scene_e_879!.v_x)+","+jsString(scene_e_879!.v_y)+""),scene_e_879);}}
scene_has_881=scene_fn886;
{const $items7305=scene_EGG_847;for(let $i7306:i32=0;$i7306<$items7305.length;$i7306++){let scene_e_890:Record3257|null=$items7305[$i7306];{let scene_nx_892:f64=clamp((f64(scene_e_890!.v_u) / f64(Math.max(0.05,scene_e_890!.v_half))),-(1.0),1.0);let scene_ny_894:f64=(f64(((f64((f64(2.0) * f64(scene_e_890!.v_v))) - f64(1.0)))) * f64(0.9));let scene_nz_896:f64=Math.sqrt(Math.max(0.0,(f64((f64(1.0) - f64((f64(scene_nx_892) * f64(scene_nx_892))))) - f64((f64(scene_ny_894) * f64(scene_ny_894))))));
let scene_d_898:f64=(f64((f64((f64(scene_nx_892) * f64($get7307(scene_LIGHT_845,0.0)))) + f64((f64(scene_ny_894) * f64($get7308(scene_LIGHT_845,1.0)))))) + f64((f64(scene_nz_896) * f64($get7309(scene_LIGHT_845,2.0)))));let scene_edge_900:bool=($logical7312=($logical7311=($logical7310=!(scene_has_881((f64(scene_e_890!.v_x) - f64(1.0)),scene_e_890!.v_y)),$logical7310?true:!(scene_has_881((f64(scene_e_890!.v_x) + f64(1.0)),scene_e_890!.v_y))),$logical7311?true:!(scene_has_881(scene_e_890!.v_x,(f64(scene_e_890!.v_y) - f64(1.0))))),$logical7312?true:!(scene_has_881(scene_e_890!.v_x,(f64(scene_e_890!.v_y) + f64(1.0)))));
let scene_c_902:f64=((scene_d_898 > f64(0.9))?WHITE:((scene_d_898 > f64(0.62))?$get7313(scene_C_864,5.0):((scene_d_898 > f64(0.32))?$get7314(scene_C_864,4.0):((scene_d_898 > f64(0.02))?$get7315(scene_C_864,3.0):((scene_d_898 > f64(-(0.3)))?$get7316(scene_C_864,2.0):$get7317(scene_C_864,1.0))))));
if(($logical7319=($logical7318=scene_edge_900,$logical7318?(scene_nx_892 > f64(0.25)):false),$logical7319?(scene_ny_894 < f64(0.55)):false))(scene_c_902 = $get7320(scene_C_864,3.0));else if(($logical7322=($logical7321=(rand(scene_e_890!.v_x,scene_e_890!.v_y,3.0) < f64(0.08)),$logical7321?(scene_e_890!.v_v > f64(0.12)):false),$logical7322?!(scene_edge_900):false))(scene_c_902 = ((scene_d_898 > f64(0.2))?scene_SPK_868:mix(scene_SPK_868,$get7323(scene_C_864,1.0),0.5)));
(scene_e_890!.v_c = scene_c_902);
(scene_e_890!.v_lit = scene_d_898);}}}
scene_crack_904=new Map<string,f64>();
let scene_walk_906:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)=scene_fn914;
scene_walk_906(2.0,15.0,-(2.2),3.0,0.0);
scene_walk_906(2.0,15.0,0.3,2.0,0.0);
scene_walk_906(-(2.0),13.0,-(0.6),3.0,1.0);
scene_walk_906(-(2.0),13.0,2.7,3.0,1.0);
scene_walk_906(3.0,11.0,1.9,2.0,1.0);
scene_walk_906(2.0,15.0,1.5,2.0,1.0);
scene_zig_939=[];
{let scene_x_941:f64=(f64(-(scene_EW_839)) / f64(2.0));for(;(scene_x_941 < f64((f64(scene_EW_839) / f64(2.0))));scene_x_941++){let scene_y_943:f64=(f64(scene_ZY_843) + f64(((((f64(((f64(scene_x_941) + f64(8.0)))) % f64(3.0)) == 0.0)?1.0:(((f64(((f64(scene_x_941) + f64(8.0)))) % f64(3.0)) == 1.0)?0.0:-(1.0))))));
scene_zig_939.push(scene_y_943);
if(scene_has_881(scene_x_941,scene_y_943))scene_crack_904.set((""+jsString(scene_x_941)+","+jsString(scene_y_943)+""),2.0);}}
scene_zigAt_945=scene_fn949;
scene_near_952=$array7326(([0.0,1.0,2.0])!,scene_fn956);
scene_ps_983=new Particles(scene_R_870,scene_floor_872,[WHITE,$get7331(scene_G_866,2.0),$get7332(scene_G_866,1.0),$get7333(scene_G_866,0.0)],0);scene_lights_985=new Lights();scene_bits_987=new support_Class616($object7334(scene_floor_872));scene_pieces_989=[];
scene_t_991=0.0;scene_popped_993=false;scene_crumbled_995=false;scene_cupA_997=0.0;scene_cupV_999=0.0;
scene_done_1001=[false,false,false];scene_CRUMBLE_1003=(f64(3.1) - f64(0.55));
scene_stage_1005=scene_fn1009;
scene_angle_1012=scene_fn1016;
scene_inner_1028=scene_fn1032;
scene_breakUp_1035
scene_pop_1118
return $object7335(scene_fn1162,scene_fn1201,scene_fn1217);
return changetype<Record4876>(0);}
function scene_fn875($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn886(scene_x_887:f64=NaN,scene_y_888:f64=NaN):bool{return scene_at_877.has((""+jsString(scene_x_887)+","+jsString(scene_y_888)+""));
return false;}
function scene_fn914(scene_x_915:f64=NaN,scene_y_916:f64=NaN,scene_a_917:f64=NaN,scene_len_918:f64=NaN,scene_s_919:f64=NaN):void{let scene_px_921:f64=round(scene_x_915);let scene_py_923:f64=round(scene_y_916);
{let scene_i_925:f64=0.0;for(;(scene_i_925 < f64(scene_len_918));scene_i_925++){let scene_side_927:f64=(f64(((truth((f64(scene_i_925) % f64(2.0)))?1.0:-(1.0)))) * f64(scene_R_870.range(0.6,1.3)));
(scene_a_917 += scene_R_870.range(-(0.25),0.25));
(scene_x_915 += (f64((f64(cos(scene_a_917)) * f64(1.8))) - f64((f64((f64(sin(scene_a_917)) * f64(scene_side_927))) * f64(0.6)))));
(scene_y_916 += (f64((f64(sin(scene_a_917)) * f64(1.8))) + f64((f64((f64(cos(scene_a_917)) * f64(scene_side_927))) * f64(0.6)))));
let scene_nx_929:f64=round(scene_x_915);let scene_ny_931:f64=round(scene_y_916);
{let scene_j_933:f64=1.0;let scene_n_935:f64=Math.max(Math.abs((f64(scene_nx_929) - f64(scene_px_921))),Math.abs((f64(scene_ny_931) - f64(scene_py_923))));for(;(scene_j_933 <= f64(scene_n_935));scene_j_933++){let scene_k_937:string=(""+jsString(round((f64(scene_px_921) + f64((f64(((f64(((f64(scene_nx_929) - f64(scene_px_921)))) * f64(scene_j_933)))) / f64(scene_n_935))))))+","+jsString(round((f64(scene_py_923) + f64((f64(((f64(((f64(scene_ny_931) - f64(scene_py_923)))) * f64(scene_j_933)))) / f64(scene_n_935))))))+"");
if(!(scene_at_877.has(scene_k_937)))return;
if(!(scene_crack_904.has(scene_k_937)))scene_crack_904.set(scene_k_937,scene_s_919);}}
(((scene_px_921 = scene_nx_929)) , ((scene_py_923 = scene_ny_931)));}}}
function scene_fn949(scene_x_950:f64=NaN):f64{return $get7340(scene_zig_939,clamp((f64(scene_x_950) + f64((f64(scene_EW_839) / f64(2.0)))),0.0,(f64(scene_zig_939.length) - f64(1.0))));
return NaN;}
function scene_fn956($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Map<string,f64>|null{scene_s_957=$arg0;let scene_pts_959:Array<Array<f64>>=$array7345(($array7347(($spread7348(scene_crack_904.keys()))!,scene_fn963))!,scene_fn968);let scene_m_971:Map<string,f64>|null=new Map<string,f64>();
{const $items7349=scene_EGG_847;for(let $i7350:i32=0;$i7350<$items7349.length;$i7350++){scene_e_973=$items7349[$i7350];scene_m_971!.set((""+jsString(scene_e_973!.v_x)+","+jsString(scene_e_973!.v_y)+""),$variadic7351($array7352((scene_pts_959)!,scene_fn977)));}}
return scene_m_971;
return null;}
function scene_fn963(scene_k_964:string="",$arg1:f64=NaN,$arg2:Array<string>=changetype<Array<string>>(0)):bool{return ((scene_crack_904.has(scene_k_964)?scene_crack_904.get(scene_k_964):NaN) <= f64(scene_s_957));
return false;}
function scene_fn968(scene_k_969:string="",$arg1:f64=NaN,$arg2:Array<string>=changetype<Array<string>>(0)):Array<f64>{return $array7354((scene_k_969.split(","))!,parseNumber);
return changetype<Array<f64>>(0);}
function scene_fn977($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{const $bind7355:Array<f64>=$arg0;let scene_cx_979:f64=$bind7355[0];let scene_cy_981:f64=$bind7355[1];return hypot((f64(scene_cx_979) - f64(scene_e_973!.v_x)),(f64(scene_cy_981) - f64(scene_e_973!.v_y)));
return NaN;}
function scene_fn1009(scene_t_1010:f64=NaN):f64{return (((scene_t_1010 > f64((f64($get7356($get7357(scene_WOBBLES_835,2.0),0.0)) + f64(0.05))))?3.0:((scene_t_1010 > f64((f64($get7358($get7359(scene_WOBBLES_835,1.0),0.0)) + f64(0.05))))?2.0:((scene_t_1010 > f64((f64($get7360($get7361(scene_WOBBLES_835,0.0),0.0)) + f64(0.05))))?1.0:0.0))));
return NaN;}
function scene_fn1016(scene_t_1017:f64=NaN):f64{let scene_a_1019:f64=0.0;
{const $items7362=scene_WOBBLES_835;for(let $i7363:i32=0;$i7363<$items7362.length;$i7363++){const $bind7364:Array<f64>|null=$items7362[$i7363];let scene_t0_1022:f64=$bind7364![0];let scene_amp_1024:f64=$bind7364![1];{let scene_u_1026:f64=(f64(scene_t_1017) - f64(scene_t0_1022));
if(($logical7365=(scene_u_1026 > f64(0.0)),$logical7365?(scene_u_1026 < f64(0.55)):false))(scene_a_1019 += (f64((f64(scene_amp_1024) * f64(sin((f64(scene_u_1026) * f64(22.0)))))) * f64(exp((f64(-(scene_u_1026)) * f64(5.0))))));}}}
if(($logical7366=(scene_t_1017 > f64((f64(scene_POP_837) - f64(0.14)))),$logical7366?(scene_t_1017 < f64(scene_POP_837)):false))(scene_a_1019 += (f64(0.05) * f64(sin((f64(scene_t_1017) * f64(120.0))))));
return scene_a_1019;
return NaN;}
function scene_fn1032(scene_t_1033:f64=NaN):f64{return (((scene_t_1033 < f64(scene_POP_837))?(f64((f64(scene_stage_1005(scene_t_1033)) / f64(3.0))) + f64((f64((f64(0.25) * f64(Math.max(0.0,sin((f64(scene_t_1033) * f64(9.0))))))) * f64(((f64(scene_stage_1005(scene_t_1033)) / f64(3.0))))))):(f64(1.6) * f64(exp((f64(-(((f64(scene_t_1033) - f64(scene_POP_837))))) * f64(2.6)))))));
return NaN;}
function scene_breakUp_1035(scene_keep_1043:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0),scene_n_1044:f64=NaN,scene_v_1045:((a0:f64,a1:f64)=>Array<f64>)=changetype<((a0:f64,a1:f64)=>Array<f64>)>(0),scene_life_1046:(()=>f64)=changetype<(()=>f64)>(0)):void{let scene_seeds_1048:Array<Array<f64>>=$from7369(scene_n_1044,scene_fn1051);let scene_cells_1053:Map<f64,Array<Record3257|null>|null>=new Map<f64,Array<Record3257|null>|null>();
{const $items7370=scene_EGG_847;for(let $i7371:i32=0;$i7371<$items7370.length;$i7371++){scene_e_1055=$items7370[$i7371];{if(!(scene_keep_1043(scene_e_1055!.v_x,scene_e_1055!.v_y)))continue;
scene_best_1057=0.0;scene_bd_1059=1000000000.0;
$array7372((scene_seeds_1048)!,scene_fn1064);
if(!(scene_cells_1053.has(scene_best_1057)))scene_cells_1053.set(scene_best_1057,[]);
(scene_cells_1053.has(scene_best_1057)?scene_cells_1053.get(scene_best_1057):null)!.push(scene_e_1055);}}}
{const $items7376=scene_cells_1053.values();for(let $i7377:i32=0;$i7377<$items7376.length;$i7377++){let scene_px_1073:Array<Record3257|null>|null=$items7376[$i7377];{scene_cx_1075=0.0;scene_cy_1077=0.0;
{const $items7379=scene_px_1073!;for(let $i7380:i32=0;$i7380<$items7379.length;$i7380++){let scene_e_1079:Record3257|null=$items7379[$i7380];(((scene_cx_1075 += (f64(scene_e_1079!.v_x) + f64(0.5)))) , ((scene_cy_1077 += (f64(scene_e_1079!.v_y) + f64(0.5)))));}}
(((scene_cx_1075 /= scene_px_1073!.length)) , ((scene_cy_1077 /= scene_px_1073!.length)));
let scene_map_1081:Map<string,Array<f64>|null>=new Map<string,Array<f64>|null>();scene_mine_1083=$setfrom7382($array7383((scene_px_1073)!,scene_fn1087));
{const $items7384=scene_px_1073!;for(let $i7385:i32=0;$i7385<$items7384.length;$i7385++){scene_e_1090=$items7384[$i7385];{let scene_edge_1092:bool=$array7386(([[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]])!,scene_fn1096);
let scene_c_1102:f64=(($logical7389=(scene_e_1090!.v_c == $get7387(scene_C_864,1.0)),$logical7389?true:(scene_e_1090!.v_c == $get7388(scene_C_864,2.0)))?$get7390(scene_C_864,3.0):scene_e_1090!.v_c);
scene_map_1081.set((""+jsString(round((f64((f64(scene_e_1090!.v_x) + f64(0.5))) - f64(scene_cx_1075))))+","+jsString(round(-(((f64((f64(scene_e_1090!.v_y) + f64(0.5))) - f64(scene_cy_1077))))))+""),[scene_c_1102,scene_edge_1092]);}}}
let scene_r_1104:f64=(f64($variadic7392($array7393((scene_px_1073)!,scene_fn1108))) + f64(1.0));const $bind7394:Array<f64>=scene_v_1045(scene_cx_1075,scene_cy_1077);let scene_vx_1112:f64=$bind7394[0];let scene_vy_1114:f64=$bind7394[1];let scene_l_1116:f64=scene_life_1046();
scene_pieces_989.push($object7395((f64(scene_pieces_989.length) + f64(1.0)),scene_cx_1075,-(scene_cy_1077),scene_vx_1112,scene_vy_1114,0.0,scene_R_870.range(-(10.0),10.0),scene_r_1104,scene_map_1081,scene_l_1116,scene_l_1116,false,scene_t_991));}}}}
function scene_fn1051():Array<f64>{return [scene_R_870.range((f64((f64(-(scene_EW_839)) / f64(2.0))) + f64(1.0)),(f64((f64(scene_EW_839) / f64(2.0))) - f64(1.0))),scene_R_870.range(0.0,scene_EH_841)];
return changetype<Array<f64>>(0);}
function scene_fn1064($arg0:Array<f64>=changetype<Array<f64>>(0),scene_i_1069:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind7397:Array<f64>=$arg0;let scene_sx_1066:f64=$bind7397[0];let scene_sy_1068:f64=$bind7397[1];let scene_d_1071:f64=hypot((f64(scene_e_1055!.v_x) - f64(scene_sx_1066)),(f64(scene_e_1055!.v_y) - f64(scene_sy_1068)));
if((scene_d_1071 < f64(scene_bd_1059)))(((scene_bd_1059 = scene_d_1071)) , ((scene_best_1057 = scene_i_1069)));}
function scene_fn1087(scene_e_1088:Record3257|null=null,$arg1:f64=NaN,$arg2:Array<Record3257|null>|null=null):string{return (""+jsString(scene_e_1088!.v_x)+","+jsString(scene_e_1088!.v_y)+"");
return "";}
function scene_fn1096($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind7398:Array<f64>=$arg0;let scene_dx_1098:f64=$bind7398[0];let scene_dy_1100:f64=$bind7398[1];return ($logical7400=!(scene_mine_1083.has((""+jsString((f64(scene_e_1090!.v_x) + f64(scene_dx_1098)))+","+jsString((f64(scene_e_1090!.v_y) + f64(scene_dy_1100)))+""))),$logical7400?scene_has_881((f64(scene_e_1090!.v_x) + f64(scene_dx_1098)),(f64(scene_e_1090!.v_y) + f64(scene_dy_1100))):false);
return false;}
function scene_fn1108(scene_e_1109:Record3257|null=null,$arg1:f64=NaN,$arg2:Array<Record3257|null>|null=null):f64{return hypot((f64((f64(scene_e_1109!.v_x) + f64(0.5))) - f64(scene_cx_1075)),(f64((f64(scene_e_1109!.v_y) + f64(0.5))) - f64(scene_cy_1077)));
return NaN;}
function scene_pop_1118():void{(scene_popped_993 = true);
scene_breakUp_1035(scene_fn1126,6.0,scene_fn1132,scene_fn1136);
{let scene_i_1138:f64=0.0;for(;(scene_i_1138 < f64(14.0));scene_i_1138++){let scene_a_1140:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_870.range(-(1.2),1.2)));let scene_sp_1142:f64=scene_R_870.range(70.0,170.0);
scene_bits_987.add($object7401(support_B_614.v_SHARD,scene_R_870.range(-(5.0),5.0),(f64(-(scene_ZY_843)) - f64(scene_R_870.range(0.0,4.0))),(f64(cos(scene_a_1140)) * f64(scene_sp_1142)),(f64(sin(scene_a_1140)) * f64(scene_sp_1142)),0.9,0.6,0.3,scene_R_870.range(0.55,0.85),scene_R_870.range(0.0,TAU),scene_R_870.range(-(20.0),20.0),scene_R_870.range(1.2,2.4),[$get7406(scene_C_864,5.0),$get7407(scene_C_864,5.0),$get7408(scene_C_864,4.0),$get7409(scene_G_866,2.0)][i32(Math.floor(scene_R_870.next()*[$get7410(scene_C_864,5.0),$get7411(scene_C_864,5.0),$get7412(scene_C_864,4.0),$get7413(scene_G_866,2.0)].length))]));}}
{let scene_i_1144:f64=0.0;for(;(scene_i_1144 < f64(12.0));scene_i_1144++){let scene_a_1146:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_870.range(-(1.1),1.1)));let scene_sp_1148:f64=scene_R_870.range(50.0,110.0);
scene_ps_983.spawn(6.0,scene_R_870.range(-(3.0),3.0),(f64(-(scene_ZY_843)) - f64(2.0)),(f64(cos(scene_a_1146)) * f64(scene_sp_1148)),(f64(sin(scene_a_1146)) * f64(scene_sp_1148)),scene_R_870.range(0.4,0.9),[WHITE,$get7416(scene_G_866,2.0),$get7417(scene_G_866,1.0)][i32(Math.floor(scene_R_870.next()*[WHITE,$get7418(scene_G_866,2.0),$get7419(scene_G_866,1.0)].length))],scene_R_870.range(1.0,2.2));}}
{let scene_i_1150:f64=0.0;for(;(scene_i_1150 < f64(10.0));scene_i_1150++){let scene_a_1152:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_870.range(-(1.0),1.0)));let scene_sp_1154:f64=scene_R_870.range(100.0,200.0);
scene_ps_983.spawn(0.0,scene_R_870.range(-(3.0),3.0),(f64(-(scene_ZY_843)) - f64(1.0)),(f64(cos(scene_a_1152)) * f64(scene_sp_1154)),(f64(sin(scene_a_1152)) * f64(scene_sp_1154)),scene_R_870.range(0.2,0.45));}}
{let scene_i_1156:f64=0.0;for(;(scene_i_1156 < f64(4.0));scene_i_1156++){let scene_s_1158:f64=scene_R_870.sign();
scene_ps_983.spawn(5.0,(f64(scene_s_1158) * f64(scene_R_870.range(5.0,8.0))),-(1.0),(f64(scene_s_1158) * f64(scene_R_870.range(25.0,50.0))),-(scene_R_870.range(2.0,6.0)),scene_R_870.range(0.15,0.25),$get7420(scene_C_864,5.0),scene_R_870.range(1.0,1.8));}}
scene_lights_985.add(0.0,(f64(-(scene_ZY_843)) - f64(10.0)),40.0,$get7421(scene_G_866,1.0),0.9,0.55);
scene_lights_985.add(0.0,(f64(-(scene_ZY_843)) - f64(2.0)),18.0,WHITE,0.9,0.12);
(scene_cupV_999 = (f64(scene_R_870.sign()) * f64(3.0)));}
function scene_fn1126(scene_x_1127:f64=NaN,scene_y_1128:f64=NaN):bool{return (scene_y_1128 >= f64(scene_zigAt_945(scene_x_1127)));
return false;}
function scene_fn1132(scene_cx_1133:f64=NaN,$arg1:f64=NaN):Array<f64>{return [(f64((f64(scene_cx_1133) * f64(scene_R_870.range(8.0,13.0)))) + f64(scene_R_870.range(-(14.0),14.0))),-(scene_R_870.range(140.0,210.0))];
return changetype<Array<f64>>(0);}
function scene_fn1136():f64{return scene_R_870.range(0.95,1.15);
return NaN;}
function scene_fn1162(scene_dt_1163:f64=NaN):void{(scene_t_991 += scene_dt_1163);
$array7422((scene_WOBBLES_835)!,scene_fn1168);
if(($logical7423=!(scene_popped_993),$logical7423?(scene_t_991 >= f64(scene_POP_837)):false))scene_pop_1118();
if(($logical7425=($logical7424=scene_popped_993,$logical7424?(scene_t_991 < f64((f64(scene_POP_837) + f64(0.6)))):false),$logical7425?scene_R_870.chance(0.35):false))scene_ps_983.spawn(1.0,scene_R_870.range(-(4.0),4.0),(f64(-(scene_ZY_843)) - f64(1.0)),scene_R_870.range(-(8.0),8.0),-(scene_R_870.range(40.0,80.0)),Math.min(scene_R_870.range(0.4,0.8),(f64((f64(3.1) - f64(0.1))) - f64(scene_t_991))),[$get7428(scene_G_866,2.0),$get7429(scene_G_866,1.0),WHITE][i32(Math.floor(scene_R_870.next()*[$get7430(scene_G_866,2.0),$get7431(scene_G_866,1.0),WHITE].length))],0.7);
if(($logical7433=($logical7432=scene_popped_993,$logical7432?!(scene_crumbled_995):false),$logical7433?(scene_t_991 >= f64(scene_CRUMBLE_1003)):false)){(scene_crumbled_995 = true);
scene_breakUp_1035(scene_fn1180,4.0,scene_fn1186,scene_fn1190);
{let scene_i_1192:f64=0.0;for(;(scene_i_1192 < f64(3.0));scene_i_1192++)scene_ps_983.spawn(5.0,scene_R_870.range(-(6.0),6.0),-(1.0),(f64(scene_R_870.sign()) * f64(scene_R_870.range(10.0,25.0))),-(scene_R_870.range(2.0,6.0)),scene_R_870.range(0.15,0.25),$get7434(scene_C_864,5.0),scene_R_870.range(1.0,1.6));}}
if(scene_popped_993){(scene_cupV_999 += (f64(((f64((f64(-(scene_cupA_997)) * f64(90.0))) - f64((f64(scene_cupV_999) * f64(4.0)))))) * f64(scene_dt_1163)));
(scene_cupA_997 += (f64(scene_cupV_999) * f64(scene_dt_1163)));}
{let scene_i_1194:f64=(f64(scene_pieces_989.length) - f64(1.0));for(;(scene_i_1194 >= f64(0.0));scene_i_1194--){let scene_q_1196:Record4449|null=$get7435(scene_pieces_989,scene_i_1194);
if((((scene_q_1196!.v_life -= scene_dt_1163)) <= f64(0.0))){scene_pieces_989.splice(i32(scene_i_1194),i32(1.0));
continue;}
if(scene_q_1196!.v_rest)continue;
(scene_q_1196!.v_vy += (f64(900.0) * f64(scene_dt_1163)));
(scene_q_1196!.v_vx -= (f64((f64(scene_q_1196!.v_vx) * f64(0.6))) * f64(scene_dt_1163)));
(scene_q_1196!.v_x += (f64(scene_q_1196!.v_vx) * f64(scene_dt_1163)));
(scene_q_1196!.v_y += (f64(scene_q_1196!.v_vy) * f64(scene_dt_1163)));
(scene_q_1196!.v_a += (f64(scene_q_1196!.v_va) * f64(scene_dt_1163)));
let scene_g_1198:f64=(f64(-(scene_q_1196!.v_r)) * f64(0.45));
if(($logical7436=(scene_q_1196!.v_y > f64(scene_g_1198)),$logical7436?(scene_q_1196!.v_vy > f64(0.0)):false)){(scene_q_1196!.v_y = scene_g_1198);
if((scene_q_1196!.v_vy > f64(80.0)))((((scene_q_1196!.v_vy *= -(0.35))) , ((scene_q_1196!.v_vx *= 0.6))) , ((scene_q_1196!.v_va *= 0.5)));else (((scene_q_1196!.v_rest = true)) , ((scene_q_1196!.v_vx = (scene_q_1196!.v_vy = 0.0))));}}}
scene_bits_987.update(scene_dt_1163);
scene_ps_983.update(scene_dt_1163);
scene_lights_985.update(scene_dt_1163);}
function scene_fn1168($arg0:Array<f64>|null=null,scene_i_1171:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):void{const $bind7437:Array<f64>|null=$arg0;let scene_t0_1170:f64=$bind7437![0];if(($logical7439=!($get7438(scene_done_1001,scene_i_1171)),$logical7439?(scene_t_991 >= f64((f64(scene_t0_1170) + f64(0.05)))):false)){(scene_done_1001[i32(scene_i_1171)] = true);
scene_lights_985.add(((scene_i_1171 == 1.0)?-(3.0):2.0),(f64(-(14.0)) + f64(scene_i_1171)),(f64(8.0) + f64((f64(scene_i_1171) * f64(2.0)))),$get7440(scene_G_866,1.0),(f64(0.25) + f64((f64(scene_i_1171) * f64(0.08)))),0.18);
{let scene_j_1173:f64=0.0;for(;(scene_j_1173 < f64((f64(2.0) + f64((f64(scene_i_1171) * f64(2.0))))));scene_j_1173++)scene_ps_983.spawn(6.0,scene_R_870.range(-(5.0),5.0),-(scene_R_870.range(8.0,17.0)),scene_R_870.range(-(20.0),20.0),-(scene_R_870.range(10.0,30.0)),scene_R_870.range(0.25,0.5),[WHITE,$get7442(scene_G_866,2.0)][i32(Math.floor(scene_R_870.next()*[WHITE,$get7443(scene_G_866,2.0)].length))],scene_R_870.range(0.6,1.4));}
{let scene_j_1175:f64=0.0;for(;(scene_j_1175 < f64((f64(scene_i_1171) + f64(1.0))));scene_j_1175++)scene_bits_987.add($object7444(support_B_614.v_SHARD,scene_R_870.range(-(4.0),4.0),-(scene_R_870.range(10.0,16.0)),scene_R_870.range(-(50.0),50.0),-(scene_R_870.range(40.0,90.0)),0.9,0.5,0.3,scene_R_870.range(0.5,0.8),scene_R_870.range(0.0,TAU),scene_R_870.range(-(20.0),20.0),scene_R_870.range(1.0,1.6),$get7445(scene_C_864,4.0)));}
scene_ps_983.spawn(5.0,(f64(scene_R_870.sign()) * f64(scene_R_870.range(5.0,7.0))),-(0.5),(f64(scene_R_870.sign()) * f64(scene_R_870.range(8.0,18.0))),-(scene_R_870.range(1.0,3.0)),scene_R_870.range(0.15,0.25),$get7446(scene_C_864,5.0),scene_R_870.range(0.8,1.4));}}
function scene_fn1180(scene_x_1181:f64=NaN,scene_y_1182:f64=NaN):bool{return (scene_y_1182 < f64(scene_zigAt_945(scene_x_1181)));
return false;}
function scene_fn1186(scene_cx_1187:f64=NaN,$arg1:f64=NaN):Array<f64>{return [(f64(scene_cx_1187) * f64(scene_R_870.range(4.0,8.0))),-(scene_R_870.range(40.0,80.0))];
return changetype<Array<f64>>(0);}
function scene_fn1190():f64{return scene_R_870.range(0.38,0.48);
return NaN;}
function scene_fn1201(scene_p_1202:Writer=changetype<Writer>(0)):void{if(!(scene_crumbled_995)){let scene_sx_1204:f64=(scene_popped_993?0.0:(f64(-(scene_angle_1012(scene_t_991))) * f64(8.0)));let scene_k_1206:f64=(scene_popped_993?(f64(1.0) - f64((f64(smooth(scene_POP_837,scene_CRUMBLE_1003,scene_t_991)) * f64(0.4)))):1.0);
{let scene_y_1208:f64=-(1.0);for(;(scene_y_1208 <= f64(1.0));scene_y_1208++){let scene_x_1210:f64=-(10.0);for(;(scene_x_1210 <= f64(10.0));scene_x_1210++){let scene_d_1212:f64=(f64(pow(((f64(((f64((f64(scene_x_1210) + f64(0.5))) - f64(scene_sx_1204)))) / f64(9.5))),2.0)) + f64(pow(((f64(((f64(scene_y_1208) + f64(0.5)))) / f64(1.8))),2.0)));
if((scene_d_1212 < f64(1.0)))scene_p_1202.blend(scene_x_1210,scene_y_1208,$get7447(scene_C_864,0.0),(f64((f64(0.5) * f64(scene_k_1206))) * f64(((f64(1.0) - f64(scene_d_1212))))));}}}}
let scene_g_1214:f64=scene_inner_1028(scene_t_991);
if((scene_g_1214 > f64(0.05)))scene_p_1202.glow(0.0,-(3.0),22.0,$get7448(scene_G_866,0.0),(f64(0.18) * f64(Math.min(1.2,scene_g_1214))));
scene_ps_983.draw(1);}
function scene_fn1217(scene_p_1218:Writer=changetype<Writer>(0)):void{scene_st_1220=scene_stage_1005(scene_t_991);let scene_a_1222:f64=(scene_popped_993?(f64(scene_cupA_997) * f64(0.03)):scene_angle_1012(scene_t_991));scene_ca_1224=cos(scene_a_1222);scene_sa_1226=sin(scene_a_1222);scene_g_1228=scene_inner_1028(scene_t_991);
if(!(scene_crumbled_995))scene_p_1218.shade(-(12.0),(f64(-(scene_EH_841)) - f64(4.0)),12.0,1.0,scene_fn1234);
let scene_q_1269:f64=(f64(scene_t_991) - f64(scene_POP_837));
if(($logical7451=($logical7450=($logical7449=scene_popped_993,$logical7449?(scene_q_1269 < f64(1.2)):false),$logical7450?!(scene_crumbled_995):false),$logical7451?(scene_g_1228 > f64(0.22)):false)){let scene_k_1271:f64=clamp((f64(scene_q_1269) / f64(1.2)));let scene_oy_1273:f64=(f64(-(scene_ZY_843)) + f64(0.5));let scene_rx_1275:f64=7.0;
{let scene_y_1277:f64=-(2.0);for(;(scene_y_1277 <= f64(2.0));scene_y_1277++){let scene_x_1279:f64=-(scene_rx_1275);for(;(scene_x_1279 <= f64(scene_rx_1275));scene_x_1279++){let scene_d_1281:f64=hypot((f64(((f64(scene_x_1279) + f64(0.5)))) / f64(scene_rx_1275)),(f64(((f64(scene_y_1277) + f64(0.5)))) / f64(2.2)));
if((scene_d_1281 > f64(1.0)))continue;
if(($logical7452=(scene_g_1228 < f64(0.6)),$logical7452?(scene_d_1281 > f64(0.75)):false))continue;
scene_p_1218.px(scene_x_1279,(f64(scene_oy_1273) + f64(scene_y_1277)),((scene_g_1228 > f64(1.0))?(((scene_d_1281 < f64(0.7))?WHITE:$get7453(scene_G_866,2.0))):((scene_g_1228 > f64(0.6))?(((scene_d_1281 < f64(0.5))?$get7454(scene_G_866,2.0):$get7455(scene_G_866,1.0))):((scene_d_1281 < f64(0.45))?$get7456(scene_G_866,1.0):$get7457(scene_G_866,0.0)))));}}}
scene_p_1218.glow(0.0,scene_oy_1273,16.0,$get7458(scene_G_866,1.0),(f64(0.6) * f64(scene_g_1228)));
if((scene_q_1269 < f64(0.65))){scene_rk_1283=(f64(scene_q_1269) / f64(0.65));let scene_L_1285:f64=(f64((f64(36.0) * f64(ease_outCubic(clamp((f64(scene_q_1269) / f64(0.1))))))) * f64(((f64(1.0) - f64((f64(scene_rk_1283) * f64(0.6)))))));
{let scene_i_1287:f64=0.0;for(;(scene_i_1287 < f64(7.0));scene_i_1287++){let scene_an_1289:f64=(f64((f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(scene_i_1287) - f64(3.0)))) * f64(0.24))))) + f64((f64(0.05) * f64(sin((f64((f64(scene_t_991) * f64(6.0))) + f64(scene_i_1287)))))));let scene_len_1291:f64=(f64(scene_L_1285) * f64(((truth((f64(scene_i_1287) % f64(2.0)))?0.65:1.0))));let scene_w_1293:f64=(truth((f64(scene_i_1287) % f64(2.0)))?1.0:2.0);
let scene_x1_1295:f64=(f64(cos(scene_an_1289)) * f64(scene_len_1291));let scene_y1_1297:f64=(f64(scene_oy_1273) + f64((f64(sin(scene_an_1289)) * f64(scene_len_1291))));
{let scene_j_1299:f64=0.0;for(;(scene_j_1299 < f64(scene_w_1293));scene_j_1299++)scene_p_1218.lineBoth((f64((f64(scene_j_1299) * f64(0.8))) - f64(0.4)),(f64(scene_oy_1273) - f64(1.0)),(f64((f64(scene_x1_1295) + f64((f64(scene_j_1299) * f64(0.8))))) - f64(0.4)),scene_y1_1297,scene_fn1303,scene_fn1308);}
scene_p_1218.glowLine(0.0,scene_oy_1273,scene_x1_1295,scene_y1_1297,5.0,$get7459(scene_G_866,1.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_rk_1283))))));}}}
if((scene_q_1269 < f64(0.1)))scene_p_1218.glow(0.0,(f64(scene_oy_1273) - f64(4.0)),30.0,WHITE,(f64(0.6) * f64(((f64(1.0) - f64((f64(scene_q_1269) / f64(0.1))))))));
scene_p_1218.glowLine(0.0,scene_oy_1273,0.0,(f64(scene_oy_1273) - f64(26.0)),8.0,$get7460(scene_G_866,1.0),(f64(0.25) * f64(scene_g_1228)));}
if(($logical7461=!(scene_popped_993),$logical7461?(scene_g_1228 > f64(0.0)):false))scene_p_1218.glow(0.0,(f64(-(scene_EH_841)) * f64(0.55)),(f64(7.0) + f64((f64(2.0) * f64(scene_st_1220)))),$get7462(scene_G_866,1.0),(f64(0.05) * f64(scene_g_1228)));
{const $items7463=scene_pieces_989;for(let $i7464:i32=0;$i7464<$items7463.length;$i7464++){let scene_s_1311:Record4449|null=$items7463[$i7464];{let scene_c2_1313:f64=cos(scene_s_1311!.v_a);let scene_s2_1315:f64=sin(scene_s_1311!.v_a);let scene_f_1317:f64=Math.min(1.0,(f64(scene_s_1311!.v_life) / f64(0.4)));let scene_r_1319:f64=Math.ceil(scene_s_1311!.v_r);let scene_hot_1321:bool=((f64(scene_t_991) - f64(scene_s_1311!.v_born)) < f64(0.35));
{let scene_py_1323:f64=-(scene_r_1319);for(;(scene_py_1323 <= f64(scene_r_1319));scene_py_1323++){let scene_px_1325:f64=-(scene_r_1319);for(;(scene_px_1325 <= f64(scene_r_1319));scene_px_1325++){let scene_ux_1327:f64=round((f64((f64(scene_px_1325) * f64(scene_c2_1313))) + f64((f64(scene_py_1323) * f64(scene_s2_1315)))));let scene_uy_1329:f64=round((f64((f64(-(scene_px_1325)) * f64(scene_s2_1315))) + f64((f64(scene_py_1323) * f64(scene_c2_1313)))));let scene_m_1331:Array<f64>|null=(scene_s_1311!.v_map.has((""+jsString(scene_ux_1327)+","+jsString(scene_uy_1329)+""))?scene_s_1311!.v_map.get((""+jsString(scene_ux_1327)+","+jsString(scene_uy_1329)+"")):null);
if(($logical7465=scene_m_1331,(changetype<usize>($logical7465)!=0)?(rand(scene_ux_1327,scene_uy_1329,scene_s_1311!.v_id) < f64(scene_f_1317)):false))scene_p_1218.px((f64(Math.floor(scene_s_1311!.v_x)) + f64(scene_px_1325)),(f64(Math.floor(scene_s_1311!.v_y)) + f64(scene_py_1323)),(truth($get7466(scene_m_1331,1.0))?((scene_hot_1321?$get7467(scene_G_866,2.0):$get7468(scene_C_864,4.0))):$get7469(scene_m_1331,0.0)));}}}
if(scene_hot_1321)scene_p_1218.glow(scene_s_1311!.v_x,scene_s_1311!.v_y,6.0,$get7470(scene_G_866,1.0),0.3);}}}
scene_bits_987.draw(scene_p_1218);
if(($logical7471=scene_popped_993,$logical7471?(scene_q_1269 < f64(0.9)):false))sparkle(scene_p_1218,-(3.0),(f64(-(scene_ZY_843)) - f64(6.0)),round((f64(4.0) * f64(((f64(1.0) - f64((f64(scene_q_1269) / f64(0.9)))))))),WHITE,$get7472(scene_G_866,1.0),0.4);
scene_ps_983.draw(0);
scene_lights_985.draw();}
function scene_fn1234(scene_x_1235:f64=NaN,scene_y_1236:f64=NaN,scene_out_1237:PaintValue=changetype<PaintValue>(0)):f64{scene_ux_1239=Math.floor((f64((f64(scene_x_1235) * f64(scene_ca_1224))) + f64((f64(scene_y_1236) * f64(scene_sa_1226)))));scene_uy_1241=Math.floor(-(((f64((f64(-(scene_x_1235)) * f64(scene_sa_1226))) + f64((f64(scene_y_1236) * f64(scene_ca_1224)))))));let scene_e_1243:Record3257|null=(scene_at_877.has((""+jsString(scene_ux_1239)+","+jsString(scene_uy_1241)+""))?scene_at_877.get((""+jsString(scene_ux_1239)+","+jsString(scene_uy_1241)+"")):null);
let scene_inside_1245:bool=($logical7474=scene_e_1243,(changetype<usize>($logical7474)!=0)?!((($logical7473=scene_popped_993,$logical7473?(scene_uy_1241 >= f64(scene_zigAt_945(scene_ux_1239))):false))):false);
if(!(scene_inside_1245)){let scene_n_1247:bool=$array7475(([[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]])!,scene_fn1251);
if(($logical7478=scene_n_1247,$logical7478?!((($logical7477=($logical7476=scene_popped_993,$logical7476?(scene_uy_1241 >= f64(scene_zigAt_945(scene_ux_1239))):false),$logical7477?(scene_uy_1241 <= f64((f64(scene_zigAt_945(scene_ux_1239)) + f64(1.0)))):false))):false))(scene_out_1237.c = $get7479(scene_C_864,0.0));
return NaN;}
let scene_cs_1259:f64=(scene_crack_904.has((""+jsString(scene_ux_1239)+","+jsString(scene_uy_1241)+""))?scene_crack_904.get((""+jsString(scene_ux_1239)+","+jsString(scene_uy_1241)+"")):NaN);
if(scene_popped_993){(scene_out_1237.c = ((scene_uy_1241 >= f64((f64(scene_zigAt_945(scene_ux_1239)) - f64(1.0))))?(((scene_g_1228 > f64(0.9))?WHITE:((scene_g_1228 > f64(0.4))?$get7480(scene_G_866,2.0):((scene_g_1228 > f64(0.12))?$get7481(scene_G_866,1.0):$get7482(scene_C_864,4.0))))):scene_e_1243!.v_c));
if((scene_uy_1241 >= f64((f64(scene_zigAt_945(scene_ux_1239)) - f64(1.0)))))(((scene_out_1237.k = (f64(0.25) * f64(scene_g_1228)))) , ((scene_out_1237.l = $get7483(scene_G_866,1.0))));
return NaN;}
if(($logical7484=!isNaN(scene_cs_1259),$logical7484?(scene_cs_1259 < f64(scene_st_1220)):false)){let scene_fresh_1261:bool=((f64(scene_t_991) - f64($get7485($get7486(scene_WOBBLES_835,scene_cs_1259),0.0))) < f64(0.17));
(scene_out_1237.c = (scene_fresh_1261?WHITE:((rand(scene_ux_1239,scene_uy_1241,f64(i32(i64(((f64(scene_t_991) * f64(20.0)))))|i32(i64(0.0)))) < f64((f64(0.25) + f64((f64(0.1) * f64(scene_st_1220))))))?$get7487(scene_G_866,1.0):$get7488(scene_G_866,0.0))));
(scene_out_1237.k = (f64(0.14) + f64((f64(0.06) * f64(scene_st_1220)))));
(scene_out_1237.l = $get7489(scene_G_866,1.0));
return NaN;}
if(($logical7490=((scene_crack_904.has((""+jsString(scene_ux_1239)+","+jsString((f64(scene_uy_1241) + f64(1.0)))+""))?scene_crack_904.get((""+jsString(scene_ux_1239)+","+jsString((f64(scene_uy_1241) + f64(1.0)))+"")):NaN) < f64(scene_st_1220)),$logical7490?true:((scene_crack_904.has((""+jsString((f64(scene_ux_1239) + f64(1.0)))+","+jsString(scene_uy_1241)+""))?scene_crack_904.get((""+jsString((f64(scene_ux_1239) + f64(1.0)))+","+jsString(scene_uy_1241)+"")):NaN) < f64(scene_st_1220)))){(scene_out_1237.c = ((scene_e_1243!.v_lit > f64(0.3))?$get7491(scene_C_864,2.0):$get7492(scene_C_864,1.0)));
return NaN;}
let scene_dn_1263:f64=((scene_st_1220 > f64(0.0))?($get7493(scene_near_952,(f64(scene_st_1220) - f64(1.0)))!.has((""+jsString(scene_ux_1239)+","+jsString(scene_uy_1241)+""))?$get7493(scene_near_952,(f64(scene_st_1220) - f64(1.0)))!.get((""+jsString(scene_ux_1239)+","+jsString(scene_uy_1241)+"")):NaN):9.0);let scene_k_1265:f64=Math.min(1.0,(f64(scene_g_1228) * f64(1.5)));
let scene_base_1267:f64=(($logical7494=(scene_st_1220 > f64(0.0)),$logical7494?(scene_e_1243!.v_c != scene_SPK_868):false)?mix(scene_e_1243!.v_c,$get7495(scene_G_866,0.0),(f64((f64(0.05) * f64(scene_st_1220))) * f64(scene_k_1265))):scene_e_1243!.v_c);
(scene_out_1237.c = ((scene_dn_1263 < f64(1.6))?mix(scene_base_1267,$get7496(scene_G_866,1.0),(f64((((scene_st_1220 >= f64(2.0))?0.32:0.2))) * f64(scene_k_1265))):(($logical7497=(scene_dn_1263 < f64(2.7)),$logical7497?(scene_st_1220 >= f64(2.0)):false)?mix(scene_base_1267,$get7498(scene_G_866,1.0),(f64(0.14) * f64(scene_k_1265))):scene_base_1267)));
return NaN;}
function scene_fn1251($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind7499:Array<f64>=$arg0;let scene_dx_1253:f64=$bind7499[0];let scene_dy_1255:f64=$bind7499[1];let scene_f_1257:Record3257|null=(scene_at_877.has((""+jsString((f64(scene_ux_1239) + f64(scene_dx_1253)))+","+jsString((f64(scene_uy_1241) + f64(scene_dy_1255)))+""))?scene_at_877.get((""+jsString((f64(scene_ux_1239) + f64(scene_dx_1253)))+","+jsString((f64(scene_uy_1241) + f64(scene_dy_1255)))+"")):null);
return ($logical7501=scene_f_1257,(changetype<usize>($logical7501)!=0)?!((($logical7500=scene_popped_993,$logical7500?((f64(scene_uy_1241) + f64(scene_dy_1255)) >= f64(scene_zigAt_945((f64(scene_ux_1239) + f64(scene_dx_1253))))):false))):false);
return false;}
function scene_fn1303(scene_u_1304:f64=NaN):f64{return (((scene_u_1304 < f64(0.3))?WHITE:((scene_u_1304 < f64(0.65))?$get7502(scene_G_866,2.0):$get7503(scene_G_866,1.0))));
return NaN;}
function scene_fn1308(scene_u_1309:f64=NaN):f64{return (f64(((f64(1.0) - f64((f64(scene_u_1309) * f64(scene_u_1309)))))) * f64(((f64(1.1) - f64(scene_rk_1283)))));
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
let support_PF_612:Record1901=$object7504(1.0,2.0,4.0);
let support_B_614:Record1913=$object7505(0.0,1.0,2.0);
let scene_WOBBLES_835:Array<Array<f64>|null>=[[0.3,0.11],[0.85,0.19],[1.4,0.28]];let scene_POP_837:f64=1.98;let scene_EW_839:f64=16.0;let scene_EH_841:f64=20.0;let scene_ZY_843:f64=11.0;
let scene_LIGHT_845:Array<f64>=[-(0.72),0.5,0.48];
let scene_EGG_847:Array<Record3257|null>=[];
{let scene_y_849:f64=0.0;for(;(scene_y_849 < f64(scene_EH_841));scene_y_849++){let scene_x_851:f64=(f64(-(scene_EW_839)) / f64(2.0));for(;(scene_x_851 < f64((f64(scene_EW_839) / f64(2.0))));scene_x_851++){let scene_v_853:f64=(f64(((f64(scene_y_849) + f64(0.5)))) / f64(scene_EH_841));let scene_u_855:f64=(f64(((f64(scene_x_851) + f64(0.5)))) / f64(((f64(scene_EW_839) / f64(2.0)))));let scene_half_857:f64=(f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(((f64((f64(2.0) * f64(scene_v_853))) - f64(1.0))),2.0)))))) * f64(((f64(1.08) - f64((f64(0.22) * f64(scene_v_853)))))));
if((Math.abs(scene_u_855) <= f64(scene_half_857)))scene_EGG_847.push($object7506(scene_x_851,scene_y_849,scene_u_855,scene_v_853,scene_half_857));}}}
function $array7255(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7256():Record470{const r=new Record470();return r;}
function $get7258(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7259(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7261(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7265(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push7266(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7267():Record511{const r=new Record511();return r;}
function $get7269(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7271(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object7273(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7276(a0:f64):Record1824{const r=new Record1824();r.v_length=a0;return r;}
function $from7278(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7280(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7284(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7285(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7287(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7288(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7289():Record2744{const r=new Record2744();return r;}
function $array7290(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7297(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7299(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7313(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7326(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Map<string,f64>|null)):Array<Map<string,f64>|null>{const out=new Array<Map<string,f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get7328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7327(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3924{const r=new Record3924();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get7331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7334(a0:((a0:f64)=>f64)):Record3951{const r=new Record3951();r.v_ground=a0;return r;}
function $object7335(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4876{const r=new Record4876();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get7340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $spread7341(a0:Array<string>):Array<string>{const r=new Array<string>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array7343(a:Array<string>,cb:((a0:string,a1:f64,a2:Array<string>)=>bool)):Array<string>{const out=new Array<string>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $spread7344(a0:Array<string>):Array<string>{const r=new Array<string>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array7345(a:Array<string>,cb:((a0:string,a1:f64,a2:Array<string>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $spread7346(a0:Array<string>):Array<string>{const r=new Array<string>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array7347(a:Array<string>,cb:((a0:string,a1:f64,a2:Array<string>)=>bool)):Array<string>{const out=new Array<string>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $spread7348(a0:Array<string>):Array<string>{const r=new Array<string>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $variadic7351(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $array7352(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array7354(a:Array<string>,cb:((a0:string)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7356(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7357(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7358(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7359(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7360(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7361(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object7367(a0:f64):Record4135{const r=new Record4135();r.v_length=a0;return r;}
function $from7369(n:f64,cb:(()=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $array7372(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array7381(a:Array<Record3257|null>|null,cb:((a0:Record3257|null,a1:f64,a2:Array<Record3257|null>|null)=>string)):Array<string>{const out=new Array<string>();for(let i:i32=0;i<a!.length;i++)out.push(cb(a![i],f64(i),a));return out;}
function $setfrom7382(a:Array<string>):Set<string>{const r=new Set<string>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $array7383(a:Array<Record3257|null>|null,cb:((a0:Record3257|null,a1:f64,a2:Array<Record3257|null>|null)=>string)):Array<string>{const out=new Array<string>();for(let i:i32=0;i<a!.length;i++)out.push(cb(a![i],f64(i),a));return out;}
function $array7386(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get7387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $variadic7392(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $array7393(a:Array<Record3257|null>|null,cb:((a0:Record3257|null,a1:f64,a2:Array<Record3257|null>|null)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a!.length;i++)out.push(cb(a![i],f64(i),a));return out;}
function $object7395(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Map<string,Array<f64>|null>,a9:f64,a10:f64,a11:bool,a12:f64):Record4449|null{const r=new Record4449();r.v_id=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_a=a5;r.v_va=a6;r.v_r=a7;r.v_map=a8;r.v_life=a9;r.v_max=a10;r.v_rest=a11;r.has_v_rest=true;r.v_born=a12;return r;}
function $get7402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7401(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1958|null{const r=new Record1958();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get7414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7422(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get7426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7429(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7435(a:Array<Record4449|null>,i:f64):Record4449|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7438(a:Array<bool>,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get7440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7444(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1958|null{const r=new Record1958();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get7446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7448(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7458(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7466(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7469(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7470(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7475(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get7479(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7480(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7481(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7483(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7485(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7486(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7487(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7493(a:Array<Map<string,f64>|null>,i:f64):Map<string,f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7496(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7502(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7503(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7504(a0:f64,a1:f64,a2:f64):Record1901{const r=new Record1901();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7505(a0:f64,a1:f64,a2:f64):Record1913{const r=new Record1913();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object7506(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3257|null{const r=new Record3257();r.v_x=a0;r.v_y=a1;r.v_u=a2;r.v_v=a3;r.v_half=a4;return r;}
function $object7509(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1958|null,a12:f64,a13:f64):Record1958|null{const r=new Record1958();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7511(a:Array<Record1958|null>,i:f64):Record1958|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array7518(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7520(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7521(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7525():Record3951{const r=new Record3951();return r;}
let savedFx:Record4876=changetype<Record4876>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1332();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_glow=[f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_speckle=PARAM[25];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_833(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
